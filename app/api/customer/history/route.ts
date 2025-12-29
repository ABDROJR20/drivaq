import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Job from '@/models/Job';

import User from '@/models/User';

export async function GET(req: Request) {
    try {
        await dbConnect();
        const { searchParams } = new URL(req.url);
        const email = searchParams.get('email');

        if (!email) {
            return NextResponse.json({ message: 'Email is required' }, { status: 400 });
        }

        console.log(`Fetching history for: ${email}`);

        // Find all completed jobs for this customer
        const completedJobs = await Job.find({
            customerEmail: email,
            status: 'COMPLETED'
        }).sort({ createdAt: -1 }).lean();

        // Enrich with driver names
        const enrichedJobs = await Promise.all(completedJobs.map(async (job: any) => {
            if (job.driverEmail) {
                const driver = await User.findOne({ email: job.driverEmail, role: 'driver' }).select('name').lean();
                return { ...job, driverName: driver?.name || 'Unknown Driver' };
            }
            return { ...job, driverName: 'Unknown Driver' };
        }));

        return NextResponse.json({ jobs: enrichedJobs }, { status: 200 });

    } catch (error) {
        console.error('Error fetching history:', error);
        return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
    }
}
