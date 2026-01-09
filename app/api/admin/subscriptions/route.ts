import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import User from '@/models/User';
import PricingSettings from '@/models/PricingSettings';
import { stripe } from '@/lib/stripe';

export async function GET(req: Request) {
    try {
        await dbConnect();
        const { searchParams } = new URL(req.url);
        const search = searchParams.get('search')?.toLowerCase();
        const statusFilter = searchParams.get('status');

        const query: any = { role: 'driver' };

        // Search Filter
        if (search) {
            query.$or = [
                { name: { $regex: search, $options: 'i' } },
                { email: { $regex: search, $options: 'i' } }
            ];
        }

        // Status Filter
        if (statusFilter && statusFilter !== 'All') {
            query.subscriptionStatus = statusFilter.toLowerCase();
        } else {
            // If filter is 'All', we generally want to see people who HAVE interacted with subscriptions
            // So we filter for those who have at least a subscriptionStatus set, or stripeSubscriptionId
            query.stripeSubscriptionId = { $exists: true, $ne: null };
        }

        // Get Drivers
        const drivers = await User.find(query).sort({ createdAt: -1 });

        // Get Pricing for context
        const settings = await PricingSettings.findOne();

        // Map to UI friendly structure
        // Note: For a true admin view, we might want to fetch fresh status from Stripe for each,
        // but that's slow. Better to rely on DB status sync via webhooks.
        const subscriptions = drivers.map(driver => ({
            id: driver._id,
            customer: driver.name,
            email: driver.email,
            plan: 'Standard Driver Plan', // Currently only one plan
            status: driver.subscriptionStatus || 'inactive',
            amount: `£${settings?.driverSubscriptionPrice || 29.99}`,
            nextBilling: 'N/A', // We don't store next billing date in DB yet, would need webhook update
            cycle: 'Monthly',
            stripeSubscriptionId: driver.stripeSubscriptionId
        }));

        // Calculate Stats
        const activeCount = drivers.filter(d => d.subscriptionStatus === 'active').length;
        const totalDrivers = drivers.length;
        // Simple MRR calc
        const price = settings?.driverSubscriptionPrice || 29.99;
        const mrr = activeCount * price;

        return NextResponse.json({
            subscriptions,
            stats: {
                activeCount,
                mrr,
                renewalRate: 'N/A', // Placeholder for now
                totalDrivers
            }
        }, { status: 200 });

    } catch (error: any) {
        console.error('Admin Subscriptions API Error:', error);
        return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
    }
}
