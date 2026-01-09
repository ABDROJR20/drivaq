import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import User from '@/models/User';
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

        let accountId = user.stripeConnectedAccountId;

        if (!accountId) {
            // Create a new connected account
            const account = await stripe.accounts.create({
                type: 'express',
                email: email,
                capabilities: {
                    card_payments: { requested: true },
                    transfers: { requested: true },
                },
                business_type: 'individual',
            });
            accountId = account.id;

            // Save to user
            await User.findOneAndUpdate({ email }, { stripeConnectedAccountId: accountId });
        }

        // Create an account link for onboarding
        const accountLink = await stripe.accountLinks.create({
            account: accountId,
            refresh_url: `${process.env.NEXT_PUBLIC_APP_URL}/driver/profile`,
            return_url: `${process.env.NEXT_PUBLIC_APP_URL}/driver/profile`,
            type: 'account_onboarding',
        });

        return NextResponse.json({ url: accountLink.url }, { status: 200 });
    } catch (error: any) {
        console.error('Stripe Connect Onboarding Error:', error);
        return NextResponse.json({ message: error.message || 'Internal Server Error' }, { status: 500 });
    }
}
