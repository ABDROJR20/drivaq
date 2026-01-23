import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import User from '@/models/User';
import Notification from '@/models/Notification';
import { emitNotification } from '@/lib/events';
import { EMAIL_TEMPLATES } from '@/lib/email';
import { sendEmail } from '@/lib/email';

export async function PUT(req: Request, { params }: { params: Promise<{ id: string }> }) {
    try {
        const { id } = await params;
        const reqBody = await req.json();
        const { status, declineReason, documentId, documentStatus } = reqBody;

        await dbConnect();

        const user = await User.findById(id);

        if (!user) {
            return NextResponse.json({ message: 'Driver not found' }, { status: 404 });
        }

        // Scenario 1: Approve/Decline specific document
        if (documentId && documentStatus) {
            const docs = user.documents as any;
            if (docs && docs[documentId]) {
                docs[documentId].status = documentStatus;
                if (documentStatus === 'rejected' && declineReason) {
                    docs[documentId].declineReason = declineReason;
                } else if (documentStatus === 'approved') {
                    // Clear previous decline reason on approval if desired, or keep history. 
                    // Usually better to clear or ignore. Let's clear it to be clean.
                    docs[documentId].declineReason = undefined;
                }
            }
        }


        // Handle explicit isVerified update
        if (typeof reqBody.isVerified === 'boolean') {
            user.isVerified = reqBody.isVerified;
        }

        if (status) {
            user.status = status;

            // Only auto-update verification if NOT explicitly provided in this request
            if (typeof reqBody.isVerified === 'undefined') {
                if (status === 'active') {
                    user.isVerified = true;
                    user.declineReason = undefined;

                    // Auto-approve all documents
                    if (user.documents) {
                        const docTypes = ['driverLicense', 'insurance', 'mot', 'v5c', 'proofOfAddress', 'rightToWork'];
                        docTypes.forEach((docType: string) => {
                            // @ts-ignore
                            if (user.documents[docType]) {
                                // @ts-ignore
                                user.documents[docType].status = 'approved';
                                // @ts-ignore
                                user.documents[docType].declineReason = undefined;
                            }
                        });
                        user.markModified('documents');
                    }
                } else if (status === 'rejected') {
                    // Start of fresh rejection logic
                    user.isVerified = false;
                    if (declineReason) user.declineReason = declineReason;
                }

            } else {
                if (status === 'rejected' && declineReason) {
                    user.declineReason = declineReason;
                }
            }
        }

        await user.save();

        // Notify Driver of Verification Status Change
        if (status) {
            try {
                let notificationTitle = "";
                let notificationMessage = "";
                let notificationType = "";

                if (status === 'active') {
                    notificationTitle = "Account Approved!";
                    notificationMessage = "Congratulations! Your driver account has been approved. You can now start accepting jobs.";
                    notificationType = "account_approved";
                } else if (status === 'rejected') {
                    notificationTitle = "Account Verification Failed";
                    notificationMessage = `Unfortunately, your account verification was not successful. Reason: ${declineReason || "Incomplete information"}`;
                    notificationType = "account_rejected";
                } else if (status === 'suspended') {
                    notificationTitle = "Account Suspended";
                    notificationMessage = "Your account has been suspended. Please contact support for more information.";
                    notificationType = "account_suspended";
                }

                if (notificationTitle) {
                    const newNotification = await (Notification as any).create({
                        title: notificationTitle,
                        message: notificationMessage,
                        recipientRole: 'driver',
                        recipientId: user._id,
                        type: notificationType,
                        metadata: {
                            status: status,
                            declineReason: declineReason
                        }
                    });
                    emitNotification(newNotification);
                    console.log(`[Admin] Verification notification sent to driver: ${user.email} (${status})`);
                }
            } catch (notifError) {
                console.error("[Admin] Failed to send verification notification:", notifError);
            }
        }
        if (status === 'active') {
            await sendEmail({
                to: user.email,
                subject: 'Driver Account Approved',
                html: EMAIL_TEMPLATES.driverApprove(user),
            });
        }
        if (status === 'rejected') {
            await sendEmail({
                to: user.email,
                subject: 'Driver Account Rejected',
                html: EMAIL_TEMPLATES.driverReject(user),
            });
        }


        return NextResponse.json({ message: 'Driver updated successfully', user }, { status: 200 });

    } catch (error) {
        console.error('Update Driver error:', error);
        return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
    }
}

export async function DELETE(req: Request, { params }: { params: Promise<{ id: string }> }) {
    try {
        const { id } = await params;
        await dbConnect();

        const deletedUser = await User.findByIdAndDelete(id);

        if (!deletedUser) {
            return NextResponse.json({ message: 'Driver not found' }, { status: 404 });
        }

        return NextResponse.json({ message: 'Driver deleted successfully' }, { status: 200 });
    } catch (error) {
        console.error('Delete Driver error:', error);
        return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
    }
}
