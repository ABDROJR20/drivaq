import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import User from '@/models/User';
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

        if (!user.stripeSubscriptionId) {
            return NextResponse.json({ message: 'No active subscription found' }, { status: 400 });
        }

        // Cancel the subscription at the end of the period
        const subscription = await stripe.subscriptions.update(user.stripeSubscriptionId, {
            cancel_at_period_end: true,
        });

        // Update local DB status (optional, webhook will also do this when it actually ends, 
        // but we might want to track 'canceling' state)
        // For now, we rely on the webhook 'customer.subscription.updated' to set cancel_at_period_end
        // But we can update the user to reflect "Cancels on [Date]"

        return NextResponse.json({
            message: 'Subscription will be canceled at the end of the billing period',
            subscription
        }, { status: 200 });

    } catch (error: any) {
        console.error('Cancel Subscription Error:', error);
        return NextResponse.json({ message: error.message || 'Internal Server Error' }, { status: 500 });
    }
}
