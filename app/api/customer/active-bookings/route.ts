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

        console.log(`Fetching active bookings for: ${email}`);

        // Find all active jobs for this customer
        // We consider "Active" as anything not COMPLETED, CANCELLED, or REJECTED.
        // Including AVAILABLE because a posted job is active until taken.
        const activeJobs = await Job.find({
            customerEmail: email,
            status: { $in: ['ACCEPTED', 'EN_ROUTE', 'ARRIVED', 'IN_PROGRESS'] }
        }).sort({ createdAt: -1 }).lean();

        // Enrich with driver names (if assigned)
        const enrichedJobs = await Promise.all(activeJobs.map(async (job: any) => {
            if (job.driverEmail) {
                const driver = await User.findOne({ email: job.driverEmail, role: 'driver' }).select('name').lean();
                return { ...job, driverName: driver?.name || 'Unknown Driver' };
            }
            return { ...job, driverName: 'Pending Assignment' };
        }));

        return NextResponse.json({ jobs: enrichedJobs }, { status: 200 });

    } catch (error) {
        console.error('Error fetching active bookings:', error);
        return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
    }
}
