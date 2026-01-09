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

        const userDoc = await User.findOne({ email: { $regex: new RegExp(`^${email}$`, 'i') }, role: 'driver' });
        if (!userDoc) {
            return NextResponse.json({ message: `Driver with email ${email} not found` }, { status: 404 });
        }

        const user = userDoc.toObject(); // Convert to plain object to see all DB fields
        let accountId = user.stripeConnectedAccountId;

        console.log(`[Stripe Connect] ID from DB: ${accountId}`);

        if (!accountId) {
            console.log(`[Stripe Connect] No ID found in DB for ${email}. Searching Stripe...`);

            // 1. Search for existing account with this email in Stripe to prevent duplicates
            const existingAccounts = await stripe.accounts.list({ limit: 100 });
            const matchedAccount = existingAccounts.data.find(acc => acc.email?.toLowerCase() === email.toLowerCase());

            if (matchedAccount) {
                accountId = matchedAccount.id;
                console.log(`[Stripe Connect] Found existing orphan account: ${accountId}. Syncing to DB...`);
                userDoc.stripeConnectedAccountId = accountId;
                await userDoc.save();
                console.log(`[Stripe Connect] SUCCESS: Account ID saved to user ${email}`);
            } else {
                // 2. Create a new connected account only if none found
                console.log(`[Stripe Connect] No existing account found. Creating new express account.`);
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
                userDoc.stripeConnectedAccountId = accountId;
                await userDoc.save();
                console.log(`[Stripe Connect] SUCCESS: New account ${accountId} created and saved to ${email}`);
            }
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
