import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import User from '@/models/User';
import DriverDocument from '@/models/DriverDocument';
import Notification from '@/models/Notification';

export async function POST(req: Request) {
    try {
        const formData = await req.formData();
        const action = formData.get('action'); // 'upload' or 'check_expiry'

        await dbConnect();

        // --- NEW: Check Expiry Action ---
        if (action === 'check_expiry') {
            const email = formData.get('email') as string;
            if (!email) return NextResponse.json({ message: 'Email required' }, { status: 400 });

            const user = await User.findOne({ email, role: 'driver' });
            if (!user) return NextResponse.json({ message: 'User not found' }, { status: 404 });

            const now = new Date();
            const updates = [];

            // Check Driver License
            if (user.documents?.driverLicense?.expiryDate) {
                const expiry = new Date(user.documents.driverLicense.expiryDate);
                if (expiry < now && user.documents.driverLicense.status !== 'rejected') { // Don't spam if already rejected/handled? Or maybe status should be 'expired'
                    // We don't have 'expired' status in enum, but we can verify logic. 
                    // User asked for notification.

                    // Check if we already notified recently? (Skip for simplicity, just notify)
                    // Verify if we haven't already sent an expiry notification?
                    const exists = await Notification.findOne({
                        recipientId: user._id,
                        type: 'document_expiry',
                        'metadata.document': 'driverLicense',
                        createdAt: { $gt: new Date(Date.now() - 24 * 60 * 60 * 1000) } // 1 day cooldown
                    });

                    if (!exists) {
                        await Notification.create({
                            title: 'Document Expired',
                            message: 'Your Driver License has expired. Please upload a new one to continue using the platform.',
                            recipientRole: 'driver',
                            recipientId: user._id,
                            type: 'document_expiry',
                            metadata: { document: 'driverLicense' }
                        });

                        // Notify Admin too
                        await Notification.create({
                            title: 'Driver Document Expired',
                            message: `Driver ${user.name}'s license has expired.`,
                            recipientRole: 'admin',
                            type: 'document_expiry',
                            metadata: { driverId: user._id, driverName: user.name }
                        });
                        updates.push('driverLicense expired');
                    }
                }
            }

            return NextResponse.json({ message: 'Expiry check complete', updates }, { status: 200 });
        }


        // --- Standard Upload Logic ---
        const file = formData.get('file') as File | null;
        const email = formData.get('email') as string | null;
        const documentType = formData.get('documentType') as string | null;
        const expiryDate = formData.get('expiryDate') as string | null;

        if (!email || !documentType) {
            return NextResponse.json({ message: 'Email and document type are required' }, { status: 400 });
        }

        const user = await User.findOne({ email });

        if (!user) {
            return NextResponse.json({ message: 'User not found' }, { status: 404 });
        }

        let isUpdate = false;
        let previousStatus = 'pending';

        // Helper to get formatted document name
        const getDocName = (type: string) => {
            if (type.includes('driverLicense')) return 'Driving License';
            if (type === 'insurance') return 'Insurance';
            if (type === 'mot') return 'MOT';
            if (type === 'v5c') return 'V5C Logbook';
            if (type === 'proofOfAddress') return 'Proof of Address';
            if (type === 'rightToWork') return 'Right to Work';
            return 'Document';
        };

        // Handle Metadata Updates (Expiry Date) - Generic for all types
        if (expiryDate) {
            let target = documentType;
            if (documentType.includes('driverLicense')) target = 'driverLicense';

            // Check if current status is approved/rejected to determine if this is an "Update"
            // Access nested property safely
            const currentDoc = user.documents?.[target];
            if (currentDoc) {
                previousStatus = currentDoc.status;
                if (currentDoc.status === 'approved' || currentDoc.status === 'rejected') {
                    isUpdate = true;
                }

                // Update expiry
                user.set(`documents.${target}.expiryDate`, expiryDate);
            }
        }

        // Handle File Upload
        if (file) {
            const buffer = Buffer.from(await file.arrayBuffer());
            const base64Data = buffer.toString('base64');
            const mimeType = file.type || 'application/octet-stream';

            // Check if document already exists logic (for DriverDocument collection)
            let driverDoc = await DriverDocument.findOne({ driverEmail: email, type: documentType });

            if (driverDoc) {
                // Technically this is a file update
                isUpdate = true;
                driverDoc.data = base64Data;
                driverDoc.mimeType = mimeType;
                driverDoc.filename = file.name;
                driverDoc.updatedAt = new Date();
                await driverDoc.save();
            } else {
                driverDoc = await DriverDocument.create({
                    driverEmail: email,
                    type: documentType,
                    data: base64Data,
                    mimeType: mimeType,
                    filename: file.name
                });
            }

            const fileUrl = `/api/driver/documents/view?id=${driverDoc._id.toString()}`;

            // Map keys
            let dbFieldPath = `documents.${documentType}.url`;
            let statusFieldPath = `documents.${documentType}.status`; // default

            if (documentType === 'driverLicenseFront') {
                dbFieldPath = 'documents.driverLicense.frontUrl';
                statusFieldPath = 'documents.driverLicense.status';
            } else if (documentType === 'driverLicenseBack') {
                dbFieldPath = 'documents.driverLicense.backUrl';
                statusFieldPath = 'documents.driverLicense.status';
            }

            // Check previous status from user record (if not checked above)
            const docKey = documentType.includes('driverLicense') ? 'driverLicense' : documentType;
            if (user.documents?.[docKey]?.status !== 'pending') {
                isUpdate = true;
            }

            user.set(dbFieldPath, fileUrl);
            user.set(statusFieldPath, 'pending');
        }

        // Handle License Update Metadata Only (Explicit case)
        if (documentType === 'driverLicenseUpdate' && !file) {
            user.set('documents.driverLicense.status', 'pending');
            isUpdate = true;
        }

        await user.save();

        // --- Notifications ---

        // 1. To Admin
        const docName = getDocName(documentType);
        const adminMsg = isUpdate
            ? `Driver ${user.name} has updated their ${docName}.`
            : `Driver ${user.name} has uploaded a new ${docName}.`;

        await Notification.create({
            title: isUpdate ? 'Document Updated' : 'New Document Uploaded',
            message: adminMsg,
            recipientRole: 'admin',
            type: 'document_update', // can be used for icon
            metadata: {
                driverId: user._id,
                driverName: user.name,
                documentType: documentType
            }
        });

        // 2. To Driver (Optional, as they see UI, but requested "pop up show hoo")
        // We can rely on frontend toast for the "pop up", but here we return a flag
        // or we can create a notification they see in their "Inbox" later.
        // User said: "driver documents update karta ... pop up show hoo ... alag message".
        // This is best handled by returning the 'isUpdate' flag to frontend.

        return NextResponse.json({
            message: 'Document uploaded successfully',
            isUpdate: isUpdate,
            documents: user.documents
        }, { status: 200 });

    } catch (error: any) {
        console.error('Update Documents error:', error);
        return NextResponse.json({
            message: 'Internal server error',
            error: error.message,
            stack: error.stack
        }, { status: 500 });
    }
}

