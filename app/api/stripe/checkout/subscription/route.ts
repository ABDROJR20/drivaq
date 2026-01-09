import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import User from '@/models/User';
import PricingSettings from '@/models/PricingSettings';
import { stripe } from '@/lib/stripe';

export async function POST(req: Request) {
    try {
        await dbConnect();
        const { email } = await req.json();

        if (!email) {
            return NextResponse.json({ message: 'Email is required' }, { status: 400 });
        }

        const user = await User.findOne({ email, role: 'driver' });
        if (!user) {
            return NextResponse.json({ message: 'Driver not found' }, { status: 404 });
        }

        const settings = await PricingSettings.findOne();
        let priceId = settings?.driverSubscriptionPriceId;

        // If no priceId set by admin, create one for the default amount
        if (!priceId) {
            const product = await stripe.products.create({
                name: 'Drivaq Driver Subscription',
                description: 'Monthly access to Drivaq platform for recovery drivers',
            });
            const price = await stripe.prices.create({
                unit_amount: Math.round((settings?.driverSubscriptionPrice || 29.99) * 100),
                currency: 'gbp',
                recurring: { interval: 'month' },
                product: product.id,
            });
            priceId = price.id;

            // Save it back to settings
            await PricingSettings.findOneAndUpdate({}, { driverSubscriptionPriceId: priceId });
        }

        // Create Checkout Session
        const session = await stripe.checkout.sessions.create({
            payment_method_types: ['card'],
            line_items: [
                {
                    price: priceId,
                    quantity: 1,
                },
            ],
            mode: 'subscription',
            success_url: `${process.env.NEXT_PUBLIC_APP_URL}/driver/settings?session_id={CHECKOUT_SESSION_ID}`,
            cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/driver/settings`,
            metadata: {
                userEmail: email,
                type: 'driver_subscription',
            },
            customer_email: email,
        });

        return NextResponse.json({ url: session.url }, { status: 200 });
    } catch (error: any) {
        console.error('Stripe Subscription Checkout Error:', error);
        return NextResponse.json({ message: error.message || 'Internal Server Error' }, { status: 500 });
    }
}
