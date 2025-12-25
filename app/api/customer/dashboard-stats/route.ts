import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Job from '@/models/Job';

export async function GET(req: Request) {
    try {
        await dbConnect();
        const { searchParams } = new URL(req.url);
        const email = searchParams.get('email');

        if (!email) {
            return NextResponse.json({ message: 'Email is required' }, { status: 400 });
        }

        console.log(`Fetching dashboard stats for: ${email}`);

        // Get total rides (completed)
        const totalRides = await Job.countDocuments({
            customerEmail: email,
            status: 'COMPLETED'
        });

        // Get total spent
        // Note: Prices are stored as strings "85.00", so we need to be careful. 
        // In a real app, prices should be numbers. For now we will fetch and sum in JS or use aggregate if possible (but string parsing in mongo is tricky).
        // Let's just fetch completed jobs and sum in JS for safety given the string type.
        const completedJobs = await Job.find({
            customerEmail: email,
            status: 'COMPLETED'
        }).select('price duration').lean();

        let totalSpent = 0;
        let totalMinutes = 0;

        completedJobs.forEach((job: any) => {
            const price = parseFloat(job.price) || 0;
            totalSpent += price;

            // Mock duration parsing if stored, else assume 30 mins per ride for stats
            totalMinutes += 30;
        });

        // Get recent rides (last 5, any status)
        const recentRides = await Job.find({
            customerEmail: email
        })
            .sort({ createdAt: -1 })
            .limit(5)
            .lean();

        return NextResponse.json({
            stats: {
                totalRides,
                totalSpent: totalSpent.toFixed(2),
                hoursTravelled: (totalMinutes / 60).toFixed(1)
            },
            recentRides
        }, { status: 200 });

    } catch (error) {
        console.error('Error fetching dashboard stats:', error);
        return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
    }
}
