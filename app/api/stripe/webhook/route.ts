import { NextResponse } from 'next/server';
import { stripe } from '@/lib/stripe';
import dbConnect from '@/lib/mongodb';
import Job from '@/models/Job';
import User from '@/models/User';
import Notification from '@/models/Notification';
import PricingSettings from '@/models/PricingSettings';
import { emitNotification } from '@/lib/events';

const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

export async function POST(req: Request) {
    console.log(">>> STRIPE WEBHOOK EVENT RECEIVED <<<");
    const body = await req.text();
    const signature = req.headers.get('stripe-signature');

    if (!signature) {
        console.error(">>> ERROR: No stripe-signature header found!");
        return NextResponse.json({ message: 'No signature' }, { status: 400 });
    }

    if (!webhookSecret) {
        console.error(">>> ERROR: STRIPE_WEBHOOK_SECRET is missing from .env!");
    }

    let event;

    try {
        event = stripe.webhooks.constructEvent(body, signature, webhookSecret!);
        console.log(`>>> SUCCESS: Verified event type: ${event.type} <<<`);
    } catch (err: any) {
        console.error(`>>> ERROR: Webhook signature verification failed: ${err.message}`);
        return NextResponse.json({ message: 'Webhook error' }, { status: 400 });
    }

    console.log(">>> Connecting to DB...");
    await dbConnect();
    console.log(">>> DB Connected. Processing event...");

    try {
        switch (event.type) {
            case 'checkout.session.completed':
                const session = event.data.object as any;
                const metadata = session.metadata;

                if (metadata.type === 'job_payment') {
                    const jobId = metadata.jobId;
                    const job = await Job.findById(jobId);

                    if (!job) return NextResponse.json({ message: 'Job not found' }, { status: 404 });

                    // Update payment status
                    // Update payment status
                    job.paymentStatus = 'paid';

                    // IF job was PENDING_PAYMENT, make it AVAILABLE now
                    if (job.status === 'PENDING_PAYMENT') {
                        job.status = 'AVAILABLE';

                        // --- NOTIFY DRIVERS NOW ---
                        try {
                            const { findMatchingDrivers } = await import('@/lib/matching');
                            const targetDrivers = await findMatchingDrivers({
                                pickupCoords: job.pickupCoords,
                                pickup: job.pickup,
                                vehicleType: job.vehicleType,
                                date: job.date
                            });

                            const nearbyDriversFound = targetDrivers.length > 0;
                            // Update job record if we found drivers now (e.g. if they logged in since booking)
                            job.nearbyDriversFound = nearbyDriversFound;

                            if (targetDrivers.length > 0) {
                                for (const driver of targetDrivers) {
                                    // In-App Notification
                                    const driverNotification = await (Notification as any).create({
                                        title: 'New Job Available!',
                                        message: `A new ${job.vehicleType} recovery job is available ${nearbyDriversFound ? 'in your area' : 'near ' + (job.pickup || "location")}.`,
                                        recipientId: driver._id,
                                        type: 'new_job',
                                        metadata: {
                                            jobId: job._id,
                                            pickup: job.pickup,
                                            price: job.price,
                                            vehicleType: job.vehicleType,
                                            recipientEmail: driver.email
                                        }
                                    });
                                    emitNotification(driverNotification);

                                    // Email Notification
                                    if (driver.email) {
                                        try {
                                            const { sendEmail, EMAIL_TEMPLATES } = await import('@/lib/email');
                                            await sendEmail({
                                                to: driver.email,
                                                subject: 'Drivaq - New Job Opportunity',
                                                html: EMAIL_TEMPLATES.newJobAvailable({
                                                    pickup: job.pickup || "Unknown Location",
                                                    vehicleType: job.vehicleType || "Vehicle",
                                                    price: job.price || "TBD"
                                                })
                                            });
                                        } catch (emailErr) {
                                            console.error(`[Webhook] Failed to email driver ${driver.email}:`, emailErr);
                                        }
                                    }
                                }
                                console.log(`[Webhook] Notified ${targetDrivers.length} drivers for Job ${job._id}`);
                            } else {
                                console.log(`[Webhook] No matching drivers found for Job ${job._id}`);
                            }

                        } catch (matchErr) {
                            console.error('[Webhook] Error finding/notifying drivers:', matchErr);
                        }
                    }

                    await job.save();

                    // If job was ALREADY completed by driver, trigger payout now
                    if (job.status === 'COMPLETED' && job.payoutStatus !== 'paid') {
                        try {
                            // Refresh payout amount if missing
                            if (!job.driverPayoutAmount || job.driverPayoutAmount <= 0) {
                                const settings = await PricingSettings.findOne();
                                const commissionPerc = settings?.commissionPercentage || 15;
                                const jobPrice = parseFloat(job.price) || 0;
                                job.commissionAmount = (jobPrice * commissionPerc) / 100;
                                job.driverPayoutAmount = jobPrice - job.commissionAmount;
                                await job.save();
                                console.log(`[Webhook] Re-calculated driver payout: £${job.driverPayoutAmount} for job ${job._id}`);
                            }

                            if (job.driverPayoutAmount > 0) {
                                const driver = await User.findOne({
                                    email: { $regex: new RegExp(`^${job.driverEmail}$`, 'i') },
                                    role: 'driver'
                                });
                                if (driver?.stripeConnectedAccountId) {
                                    await stripe.transfers.create({
                                        amount: Math.round(job.driverPayoutAmount * 100),
                                        currency: 'gbp',
                                        destination: driver.stripeConnectedAccountId,
                                        description: `Payout for Job ${job._id} (Delayed Payment)`,
                                        metadata: { jobId: job._id.toString() }
                                    });
                                    job.payoutStatus = 'paid';
                                    await job.save();
                                    console.log(`[Stripe] Delayed transfer successful for job ${job._id}`);
                                } else {
                                    console.warn(`[Stripe] Driver ${job.driverEmail} has no connected account. Payout pending.`);
                                }
                            }
                        } catch (payoutErr) {
                            console.error('[Stripe] Delayed payout failed during webhook:', payoutErr);
                        }
                    }

                    // Notify Admin of payment
                    const adminNotification = await (Notification as any).create({
                        title: 'Payment Received',
                        message: `Payment of £${session.amount_total / 100} received for Job ${jobId}.`,
                        recipientRole: 'admin',
                        type: 'payment_success'
                    });
                    emitNotification(adminNotification);

                    // --- EMAIL NOTIFICATION: Job Confirmation ---
                    if (job.customerEmail) {
                        try {
                            const { sendEmail, EMAIL_TEMPLATES } = await import('@/lib/email');
                            await sendEmail({
                                to: job.customerEmail,
                                subject: 'Drivaq - Booking Confirmed',
                                html: EMAIL_TEMPLATES.jobConfirmation(job)
                            });
                        } catch (emailErr) {
                            console.error('[Webhook] Failed to send confirmation email:', emailErr);
                        }
                    }
                }

                if (metadata.type === 'driver_subscription') {
                    const email = metadata.userEmail;
                    await User.findOneAndUpdate(
                        { email, role: 'driver' },
                        {
                            subscriptionStatus: 'active',
                            stripeSubscriptionId: session.subscription,
                            isVerified: true // Maybe automatically verify if they pay? Depend on rules.
                        }
                    );

                    // Notify Driver
                    const driver = await User.findOne({ email, role: 'driver' });
                    if (driver) {
                        const driverNotification = await (Notification as any).create({
                            title: 'Subscription Active',
                            message: 'Your Drivaq monthly subscription is now active. Thank you!',
                            recipientRole: 'driver',
                            recipientId: driver._id,
                            type: 'subscription_success'
                        });
                        emitNotification(driverNotification);
                    }
                }
                break;

            case 'customer.subscription.deleted':
                const subscription = event.data.object as any;
                await User.findOneAndUpdate(
                    { stripeSubscriptionId: subscription.id },
                    { subscriptionStatus: 'canceled' }
                );
                break;

            case 'account.updated':
                const account = event.data.object as any;
                console.log(`[Webhook] Account updated: ${account.id}, Email: ${account.email}`);

                // If we have an email, ensure the user record is linked to this account ID
                if (account.email) {
                    const updatedUser = await User.findOneAndUpdate(
                        { email: account.email.toLowerCase(), role: 'driver' },
                        { stripeConnectedAccountId: account.id },
                        { new: true }
                    );
                    if (updatedUser) {
                        console.log(`[Webhook] Linked account ${account.id} to user ${account.email}`);
                    }
                }
                break;

            case 'invoice.payment_failed':
                // Handle failed subscription payment
                break;

            default:
                console.log(`Unhandled event type ${event.type}`);
        }

        return NextResponse.json({ received: true }, { status: 200 });
    } catch (error: any) {
        console.error('Webhook Error:', error);
        return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
    }
}


