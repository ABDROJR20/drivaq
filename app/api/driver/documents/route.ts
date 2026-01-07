import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import User from '@/models/User';
import DriverDocument from '@/models/DriverDocument';

export async function POST(req: Request) {
    try {
        const formData = await req.formData();
        const file = formData.get('file') as File | null;
        const email = formData.get('email') as string | null;
        const documentType = formData.get('documentType') as string | null;
        const expiryDate = formData.get('expiryDate') as string | null;

        if (!email || !documentType) {
            return NextResponse.json({ message: 'Email and document type are required' }, { status: 400 });
        }

        // Connect to DB
        await dbConnect();
        const user = await User.findOne({ email });

        if (!user) {
            return NextResponse.json({ message: 'User not found' }, { status: 404 });
        }

        // Handle Metadata Updates (e.g. Expiry Date)
        if (expiryDate) {
            // For now, only driver license has expiry date in this context
            if (documentType.includes('driverLicense')) {
                user.set('documents.driverLicense.expiryDate', expiryDate);
            }
        }

        // Handle File Upload
        if (file) {
            const buffer = Buffer.from(await file.arrayBuffer());
            const base64Data = buffer.toString('base64');
            const mimeType = file.type || 'application/octet-stream';

            // Save to DriverDocument collection
            // Check if document already exists to update it instead of creating duplicate
            let driverDoc = await DriverDocument.findOne({ driverEmail: email, type: documentType });

            if (driverDoc) {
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

            // Construct API URL for viewing
            // We use a new API route: /api/driver/documents/view?id={docId}
            const fileUrl = `/api/driver/documents/view?id=${driverDoc._id.toString()}`;

            // Map abstract document types to DB paths
            let dbFieldPath = `documents.${documentType}.url`;
            let statusFieldPath = `documents.${documentType}.status`;

            if (documentType === 'driverLicenseFront') {
                dbFieldPath = 'documents.driverLicense.frontUrl';
                statusFieldPath = 'documents.driverLicense.status';
            } else if (documentType === 'driverLicenseBack') {
                dbFieldPath = 'documents.driverLicense.backUrl';
                statusFieldPath = 'documents.driverLicense.status';
            }

            // Update user document record
            user.set(dbFieldPath, fileUrl);
            user.set(statusFieldPath, 'pending'); // Reset status on new upload
        }

        // Handle metadata-only update (no file) - specifically specifically for our manual frontend case
        if (documentType === 'driverLicenseUpdate' && !file) {
            // Just ensure status is pending if significant change? 
            // Or maybe keep as is. Usually updating expiry doesn't invalidate verification unless expired.
            // But let's set to pending to be safe if they changed details.
            user.set('documents.driverLicense.status', 'pending');
        }

        // If there are other fields in `documents` that might be passed (e.g. from JSON body mixed in FormData?)
        // For now, we assume the primary goal is file upload. 
        // If the user sends a status update alongside, we could handle it, but usually file upload implies new status 'pending'.

        await user.save();

        return NextResponse.json({
            message: 'Document uploaded successfully',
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
