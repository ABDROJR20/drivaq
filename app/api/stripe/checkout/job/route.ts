import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Job from '@/models/Job';
import PricingSettings from '@/models/PricingSettings';
import { stripe } from '@/lib/stripe';

export const dynamic = 'force-dynamic';

export async function POST(req: Request) {
    try {
        await dbConnect();
        const { jobId } = await req.json();

        if (!jobId) {
            return NextResponse.json({ message: 'Job ID is required' }, { status: 400 });
        }

        const job = await Job.findById(jobId);
        if (!job) {
            return NextResponse.json({ message: 'Job not found' }, { status: 404 });
        }

        const settings = await PricingSettings.findOne();
        const commissionPercentage = settings?.commissionPercentage || 15;

        const totalAmount = parseFloat(job.price);
        const commissionAmount = (totalAmount * commissionPercentage) / 100;
        const driverPayoutAmount = totalAmount - commissionAmount;

        // Create Checkout Session
        const session = await stripe.checkout.sessions.create({
            payment_method_types: ['card'],
            line_items: [
                {
                    price_data: {
                        currency: 'gbp',
                        product_data: {
                            name: `Recovery Job: ${job.vehicleType}`,
                            description: `From ${job.pickup} to ${job.dropoff}`,
                        },
                        unit_amount: Math.round(totalAmount * 100), // in cents
                    },
                    quantity: 1,
                },
            ],
            mode: 'payment',
            success_url: `${process.env.NEXT_PUBLIC_APP_URL}/customer/booking/success?session_id={CHECKOUT_SESSION_ID}&jobId=${jobId}`,
            cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/customer/booking`,
            metadata: {
                jobId: jobId.toString(),
                type: 'job_payment',
            },
            customer_email: job.customerEmail,
        });

        // Update job with session and amounts
        await Job.findByIdAndUpdate(jobId, {
            stripeSessionId: session.id,
            commissionAmount: commissionAmount,
            driverPayoutAmount: driverPayoutAmount,
        });

        return NextResponse.json({ url: session.url }, { status: 200 });
    } catch (error: any) {
        console.error('Stripe Job Checkout Error:', error);
        return NextResponse.json({ message: error.message || 'Internal Server Error' }, { status: 500 });
    }
}
