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
        if (!user || !user.stripeConnectedAccountId) {
            return NextResponse.json({ message: 'Stripe account not found' }, { status: 404 });
        }

        // Create a login link for the driver
        const loginLink = await stripe.accounts.createLoginLink(user.stripeConnectedAccountId);

        return NextResponse.json({ url: loginLink.url }, { status: 200 });
    } catch (error: any) {
        console.error('Stripe Login Link Error:', error);
        return NextResponse.json({ message: error.message || 'Internal Server Error' }, { status: 500 });
    }
}
