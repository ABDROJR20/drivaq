import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Job from '@/models/Job';
import User from '@/models/User';

export async function GET(request: Request) {
    try {
        await dbConnect();

        const { searchParams } = new URL(request.url);
        const email = searchParams.get('email');

        if (!email) {
            return NextResponse.json({ error: 'Driver email is required' }, { status: 400 });
        }

        const driver = await User.findOne({ email, role: 'driver' });
        if (!driver) {
            return NextResponse.json({ error: 'Driver not found' }, { status: 404 });
        }

        // Get all completed jobs for this driver
        const jobs = await Job.find({
            driverEmail: email,
            status: 'COMPLETED'
        }).sort({ createdAt: -1 });

        let totalEarned = 0;
        let totalPaid = 0;
        let totalPending = 0;

        const jobHistory = jobs.map((job: any) => {
            const amount = job.driverPayoutAmount || 0;
            totalEarned += amount;

            if (job.payoutStatus === 'paid') {
                totalPaid += amount;
            } else if (job.paymentStatus === 'paid') {
                totalPending += amount;
            }

            return {
                id: job._id,
                date: job.updatedAt,
                pickup: job.pickup,
                dropoff: job.dropoff,
                amount: amount.toFixed(2),
                status: job.payoutStatus || 'pending',
                paymentStatus: job.paymentStatus || 'pending'
            };
        });

        return NextResponse.json({
            summary: {
                totalEarned: totalEarned.toFixed(2),
                totalPaid: totalPaid.toFixed(2),
                totalPending: totalPending.toFixed(2),
                stripeConnected: !!driver.stripeConnectedAccountId
            },
            history: jobHistory
        });

    } catch (error) {
        console.error("Error fetching driver earnings:", error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
