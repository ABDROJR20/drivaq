import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import User from '@/models/User';
import Notification from '@/models/Notification';
import { emitNotification } from '@/lib/events';

export async function PUT(req: Request, { params }: { params: Promise<{ id: string }> }) {
    try {
        const { id } = await params;
        const reqBody = await req.json();
        const { status, declineReason } = reqBody;

        await dbConnect();

        const user = await User.findById(id);

        if (!user) {
            return NextResponse.json({ message: 'Customer not found' }, { status: 404 });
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
                } else if (status === 'rejected') {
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

        // Notify Customer of Status Change
        if (status) {
            try {
                let notificationTitle = "";
                let notificationMessage = "";
                let notificationType = "";

                if (status === 'active') {
                    notificationTitle = "Account Activated!";
                    notificationMessage = "Congratulations! Your account has been activated.";
                    notificationType = "account_approved";
                } else if (status === 'rejected') {
                    notificationTitle = "Account Rejected";
                    notificationMessage = `Unfortunately, your account was not approved. Reason: ${declineReason || "Safety concerns"}`;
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
                        recipientRole: 'customer',
                        recipientId: user._id,
                        type: notificationType,
                        metadata: {
                            status: status,
                            declineReason: declineReason
                        }
                    });
                    emitNotification(newNotification);
                    console.log(`[Admin] Status notification sent to customer: ${user.email} (${status})`);
                }
            } catch (notifError) {
                console.error("[Admin] Failed to send status notification:", notifError);
            }
        }

        return NextResponse.json({ message: 'Customer updated successfully', user }, { status: 200 });

    } catch (error) {
        console.error('Update Customer error:', error);
        return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
    }
}

export async function DELETE(req: Request, { params }: { params: Promise<{ id: string }> }) {
    try {
        const { id } = await params;
        await dbConnect();

        const deletedUser = await User.findByIdAndDelete(id);

        if (!deletedUser) {
            return NextResponse.json({ message: 'Customer not found' }, { status: 404 });
        }

        return NextResponse.json({ message: 'Customer deleted successfully' }, { status: 200 });
    } catch (error) {
        console.error('Delete Customer error:', error);
        return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
    }
}
