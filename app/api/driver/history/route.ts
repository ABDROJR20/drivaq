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

        console.log(`Fetching history for driver: ${email}`);

        // Find all completed (or other relevant past status) jobs for this driver
        const completedJobs = await Job.find({
            driverEmail: email,
            status: { $in: ['COMPLETED', 'CANCELLED'] }
        }).sort({ createdAt: -1 }).lean();

        // Enrich with customer names (if needed, though job usually stores customerName)
        const enrichedJobs = await Promise.all(completedJobs.map(async (job: any) => {
            // If customer name is missing in job, try to fetch from User (optional fallback)
            // But Job model has customerName field usually.
            return job;
        }));

        return NextResponse.json({ jobs: enrichedJobs }, { status: 200 });

    } catch (error) {
        console.error('Error fetching driver history:', error);
        return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
    }
}
