import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Job from '@/models/Job';
import User from '@/models/User';
import Notification from '@/models/Notification';
import PricingSettings from '@/models/PricingSettings';
import mongoose from 'mongoose';
import { emitNotification } from "@/lib/events";
import { stripe } from "@/lib/stripe";

export const dynamic = 'force-dynamic';


export async function PUT(req: Request, { params }: { params: Promise<{ id: string }> }) {
    try {
        await dbConnect();

        // Await params for Next.js 15+
        const { id } = await params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return NextResponse.json({ message: 'Invalid Job ID' }, { status: 400 });
        }

        const body = await req.json().catch(() => null);

        if (!body) {
            return NextResponse.json({ message: 'Missing or invalid request body' }, { status: 400 });
        }

        const { action, driverEmail } = body;

        const job = await Job.findById(id);

        if (!job) {
            return NextResponse.json({ message: 'Job not found' }, { status: 404 });
        }
        console.log(action, 'action');

        let nextStatus = '';
        let notificationTitle = '';
        let notificationMessage = '';
        let notificationType = 'job_update';
        const metadata: any = {
            jobId: job._id,
            driverEmail: job.driverEmail
        };

        switch (action) {
            case 'accept':
                if (job.status !== 'AVAILABLE') {
                    return NextResponse.json({ message: 'Job is no longer available' }, { status: 409 });
                }
                if (!driverEmail) {
                    return NextResponse.json({ message: 'Driver email is required to accept job' }, { status: 400 });
                }
                job.status = 'ACCEPTED';
                job.driverEmail = driverEmail;
                nextStatus = 'ACCEPTED';
                notificationTitle = 'Driver Assigned';
                notificationMessage = `Your driver has been assigned and will be starting shortly.`;
                break;

            case 'en_route':
                job.status = 'EN_ROUTE';
                nextStatus = 'EN_ROUTE';
                notificationTitle = 'Driver En Route';
                notificationMessage = `Your driver is now on the way.`;
                metadata.liveTracking = true;
                break;

            case 'arrived':
                job.status = 'ARRIVED';
                nextStatus = 'ARRIVED';
                notificationTitle = 'Driver Arrived';
                notificationMessage = `Your driver has arrived at the pickup location.`;
                break;

            case 'start_recovery':
                job.status = 'IN_PROGRESS';
                nextStatus = 'IN_PROGRESS';
                notificationTitle = 'Vehicle Loaded';
                notificationMessage = `The vehicle has been loaded and recovery has started.`;
                break;

            case 'complete':
                if (job.status !== 'ACCEPTED' && job.status !== 'IN_PROGRESS' && job.status !== 'ARRIVED' && job.status !== 'EN_ROUTE') {
                    return NextResponse.json({ message: 'Job cannot be completed in current status' }, { status: 400 });
                }
                job.status = 'COMPLETED';
                nextStatus = 'COMPLETED';
                notificationTitle = 'Job Completed';
                notificationMessage = `Your vehicle recovery has been successfully completed. Thank you!`;

                // Automated Payout Logic
                console.log(`[Payout] Processing for job ${job._id}. Status: ${job.status}, Payment: ${job.paymentStatus}, Payout: ${job.payoutStatus}`);

                if (job.paymentStatus === 'paid' && job.payoutStatus !== 'paid') {
                    try {
                        // Refresh payout amount if missing
                        if (!job.driverPayoutAmount || job.driverPayoutAmount <= 0) {
                            const settings = await PricingSettings.findOne();
                            const commissionPerc = settings?.commissionPercentage || 10;
                            const jobPrice = parseFloat(job.price) || 0;
                            job.commissionAmount = (jobPrice * commissionPerc) / 100;
                            job.driverPayoutAmount = jobPrice - job.commissionAmount;
                            console.log(`[Payout] Re-calculated driver payout: £${job.driverPayoutAmount} for job ${job._id}`);
                        }

                        if (job.driverPayoutAmount > 0) {
                            const driver = await User.findOne({
                                email: { $regex: new RegExp(`^${job.driverEmail}$`, 'i') },
                                role: 'driver'
                            });
                            if (driver?.stripeConnectedAccountId) {
                                const transfer = await stripe.transfers.create({
                                    amount: Math.round(job.driverPayoutAmount * 100),
                                    currency: 'gbp',
                                    destination: driver.stripeConnectedAccountId,
                                    description: `Payout for Job ${job._id}`,
                                    metadata: { jobId: job._id.toString() }
                                });
                                job.payoutStatus = 'paid';
                                console.log(`[Stripe] Transfer successful: ${transfer.id} for job ${job._id}`);
                            } else {
                                console.warn(`[Stripe] Driver ${job.driverEmail} has no connected account. Payout pending manual intervention.`);
                            }
                        } else {
                            console.warn(`[Payout] Driver payout amount is 0 or less for job ${job._id}`);
                        }
                    } catch (payoutErr) {
                        console.error('[Stripe] Automated payout failed:', payoutErr);
                    }
                } else {
                    console.log(`[Payout] Conditions not met: paymentStatus=${job.paymentStatus}, payoutStatus=${job.payoutStatus}`);
                }
                break;

            case 'cancel':
                job.status = 'CANCELLED';
                nextStatus = 'CANCELLED';
                notificationTitle = 'Job Cancelled';
                notificationType = 'job_cancelled';
                notificationMessage = `Your job has been cancelled by the driver. Please contact support if you need assistance.`;
                break;

            case 'update_price':
                const { price } = body;
                if (!price) return NextResponse.json({ message: 'Price is required' }, { status: 400 });
                job.price = price;
                nextStatus = job.status;
                notificationTitle = 'Price Updated';
                notificationType = 'price_update';
                notificationMessage = `The job price has been updated to £${price} due to extra mileage/time.`;
                metadata.newPrice = price;
                break;

            case 'decline':
                if (!driverEmail) {
                    return NextResponse.json({ message: 'Driver email is required to decline job' }, { status: 400 });
                }
                job.declinedBy = job.declinedBy || [];
                if (!job.declinedBy.includes(driverEmail)) {
                    job.declinedBy.push(driverEmail);
                }
                nextStatus = job.status; // Status doesn't change globally
                // No notification needed for decline typically
                break;

            default:
                return NextResponse.json({ message: 'Invalid action provided' }, { status: 400 });
        }

        await job.save({ validateBeforeSave: false });
        console.log(`[Job Update] Job ${id} saved with status: ${job.status}`);

        // Create and send notification if it's a status update
        if (notificationTitle) {
            // Customer Notification
            if (job.customerEmail) {
                console.log(`[Job Update] Finding customer with email: ${job.customerEmail}`);
                const customer = await User.findOne({ email: job.customerEmail });
                if (customer) {
                    console.log(`[Job Update] Found customer: ${customer._id}. Creating notification...`);
                    const newNotification = await Notification.create({
                        title: notificationTitle,
                        message: notificationMessage,
                        recipientRole: 'customer',
                        recipientId: customer._id,
                        type: notificationType,
                        metadata: {
                            ...metadata,
                            status: nextStatus,
                            recipientEmail: job.customerEmail // Fallback for socket room
                        }
                    });

                    console.log(`[Job Update] Notification created: ${newNotification._id}. Emitting event...`);

                    // Use helper to emit with standard logging
                    emitNotification(newNotification);

                    console.log(`[Job Update] Event emitted to notificationEmitter.`);
                } else {
                    console.error(`[Job Update] ERROR: Customer not found for email: ${job.customerEmail}`);
                }
            } else {
                console.warn(`[Job Update] WARNING: Job ${job._id} has no customerEmail, notification skipped.`);
            }

            // --- Admin Notification for Cancellation ---
            if (action === 'cancel') {
                try {
                    const adminNotification = await Notification.create({
                        title: 'Job Cancelled by Driver',
                        message: `Recovery job ${id} has been cancelled by the driver (${job.driverEmail}).`,
                        recipientRole: 'admin',
                        type: 'job_cancelled_admin',
                        metadata: {
                            jobId: id,
                            driverEmail: job.driverEmail,
                            customerEmail: job.customerEmail
                        }
                    });
                    emitNotification(adminNotification);
                    console.log(`[Admin] Notification sent for driver cancellation: ${id}`);
                } catch (adminNotifError) {
                    console.error('[Admin] Error notifying admins of driver cancellation:', adminNotifError);
                }
            }
        }

        // --- Broadcast Job Taken/Status Change to All Drivers ---
        // This ensures the job board updates in real-time for other drivers
        if (action === 'accept') {
            try {
                // We create a "silent" notification mainly for data syncing
                // or we could show a toast "A job was just taken"
                // For now, type 'job_taken' will be handled by frontend to remove from list
                const jobTakenNotif = {
                    title: 'Job Taken',
                    message: `Job ${id} has been accepted by another driver.`,
                    recipientRole: 'driver',
                    type: 'job_taken',
                    metadata: {
                        jobId: id,
                        status: 'ACCEPTED'
                    }
                };
                // Note: We don't save this to DB necessarily if it's ephemeral, 
                // but emitNotification expects a document or object. 
                // If we want it to persist, we use Notification.create.
                // For high-volume updates, persistence might be spammy. 
                // However, the current signature usually takes a Mongoose doc.
                // Let's create it to be safe and consistent with architecture.

                await Notification.create(jobTakenNotif).then((n) => emitNotification(n));
                console.log(`[Broadcast] Job ${id} taken - broadcast sent to drivers.`);

            } catch (broadcastError) {
                console.error('[Broadcast] Error broadcasting job taken:', broadcastError);
            }
        }

        // --- EMAIL NOTIFICATIONS: Driver Actions ---
        if (job.customerEmail) {
            try {
                const { sendEmail, EMAIL_TEMPLATES } = await import('@/lib/email');

                if (action === 'accept') {
                    await sendEmail({
                        to: job.customerEmail,
                        subject: 'Drivaq - Driver On The Way',
                        html: EMAIL_TEMPLATES.driverAssigned(job, job.driverName || 'A driver')
                    });
                } else if (action === 'complete') {
                    await sendEmail({
                        to: job.customerEmail,
                        subject: 'Drivaq - Ride Completed',
                        html: EMAIL_TEMPLATES.jobCompleted(job)
                    });
                } else if (action === 'cancel') {
                    // Send cancellation email to customer
                    await sendEmail({
                        to: job.customerEmail,
                        subject: 'Drivaq - Booking Cancelled',
                        html: EMAIL_TEMPLATES.jobCancelled(job)
                    });
                }
            } catch (emailErr) {
                console.error(`[Email] Failed to send email for action ${action}:`, emailErr);
            }
        }
        return NextResponse.json({ message: `Job updated to ${job.status}`, job }, { status: 200 });

    } catch (error: any) {
        console.error('Error updating job:', error);
        return NextResponse.json({ message: error.message || 'Internal Server Error' }, { status: 500 });
    }
}

export async function OPTIONS() {
    return NextResponse.json({}, { status: 200 });
}
