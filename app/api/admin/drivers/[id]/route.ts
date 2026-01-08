import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import User from '@/models/User';
import Notification from '@/models/Notification';
import { emitNotification } from '@/lib/events';

export async function PUT(req: Request, { params }: { params: Promise<{ id: string }> }) {
    try {
        const { id } = await params;
        const { status, declineReason, documentId, documentStatus } = await req.json();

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

        // Scenario 2: Approve/Decline entire driver (e.g. verification status)
        if (status) {
            user.status = status;
            if (status === 'active') {
                user.isVerified = true;
                user.declineReason = undefined; // Clear global decline reason
            } else if (status === 'rejected' || status === 'suspended') {
                user.isVerified = false;
                if (declineReason) {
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

        return NextResponse.json({ message: 'Driver updated successfully', user }, { status: 200 });

    } catch (error) {
        console.error('Update Driver error:', error);
        return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
    }
}
