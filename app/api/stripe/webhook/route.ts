import { NextResponse } from 'next/server';
import { stripe } from '@/lib/stripe';
import dbConnect from '@/lib/mongodb';
import Job from '@/models/Job';
import User from '@/models/User';
import Notification from '@/models/Notification';
import { emitNotification } from '@/lib/events';

const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

export async function POST(req: Request) {
    const body = await req.text();
    const signature = req.headers.get('stripe-signature') as string;

    let event;

    try {
        event = stripe.webhooks.constructEvent(body, signature, webhookSecret!);
    } catch (err: any) {
        console.error(`Webhook signature verification failed: ${err.message}`);
        return NextResponse.json({ message: 'Webhook error' }, { status: 400 });
    }

    await dbConnect();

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
                    job.paymentStatus = 'paid';
                    await job.save();

                    // If job was ALREADY completed by driver, trigger payout now
                    if (job.status === 'COMPLETED' && job.payoutStatus !== 'paid') {
                        try {
                            const driver = await User.findOne({ email: job.driverEmail, role: 'driver' });
                            if (driver?.stripeConnectedAccountId && job.driverPayoutAmount > 0) {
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

export const config = {
    api: {
        bodyParser: false,
    },
};
