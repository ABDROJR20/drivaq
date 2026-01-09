import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import User from '@/models/User';
import PricingSettings from '@/models/PricingSettings';
import { stripe } from '@/lib/stripe';

export const dynamic = 'force-dynamic';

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
        let priceId = settings?.driverSubscriptionPriceId || 'price_1SnicaEwZrDC8UewwhIhcrpG';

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

        // Accounts V2 requires an explicit Customer for Test Mode checkout
        let customerId = user.stripeCustomerId;

        if (!customerId) {
            console.log(`[Stripe] Creating new Customer for ${email}...`);
            const customer = await stripe.customers.create({
                email: email,
                name: user.name || 'Driver',
                metadata: {
                    userId: user._id.toString(),
                    role: 'driver'
                }
            });
            customerId = customer.id;

            // Save immediately to avoid duplicates later
            await User.findByIdAndUpdate(user._id, { stripeCustomerId: customerId });
        }

        // Create Checkout Session using the Customer ID
        const session = await stripe.checkout.sessions.create({
            customer: customerId, // Use the explicit ID, not just email
            payment_method_types: ['card'],
            line_items: [
                {
                    price: priceId,
                    quantity: 1,
                },
            ],
            mode: 'subscription',
            success_url: `${process.env.NEXT_PUBLIC_APP_URL}/driver/subscription?session_id={CHECKOUT_SESSION_ID}&success=true`,
            cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/driver/subscription?canceled=true`,
            metadata: {
                userEmail: email,
                userId: user._id.toString(),
                type: 'driver_subscription',
            },
            subscription_data: {
                trial_period_days: 30, // As per UI "First Month Free"
                metadata: {
                    driverId: user._id.toString()
                }
            }
        });

        return NextResponse.json({ url: session.url }, { status: 200 });
    } catch (error: any) {
        console.error('Stripe Subscription Checkout Error:', error);
        return NextResponse.json({ message: error.message || 'Internal Server Error' }, { status: 500 });
    }
}
