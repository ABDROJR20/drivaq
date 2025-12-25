import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Job from '@/models/Job';

export async function GET(req: Request) {
    try {
        await dbConnect();
        const { searchParams } = new URL(req.url);
        const email = searchParams.get('email');

        if (!email) {
            return NextResponse.json({ message: 'Email is required to fetch jobs' }, { status: 400 });
        }

        // Check if driver is verified
        const User = (await import('@/models/User')).default; // Dynamic import to avoid circular dependency issues sometimes
        const driver = await User.findOne({ email });

        if (!driver) {
            return NextResponse.json({ message: 'Driver not found' }, { status: 404 });
        }

        if (!driver.isVerified) {
            return NextResponse.json({
                message: 'Account not verified',
                jobs: [],
                isVerified: false
            }, { status: 200 }); // Return 200 but with empty jobs and flag
        }

        // Fetch all jobs for now, but in reality you might want to filter by status or driver
        // e.g. status: 'AVAILABLE' or status: 'ACCEPTED'
        const jobs = await Job.find({ status: { $in: ['AVAILABLE', 'ACCEPTED'] } }).sort({ createdAt: -1 });

        return NextResponse.json({ jobs, isVerified: true }, { status: 200 });

    } catch (error) {
        console.error('Error fetching jobs:', error);
        return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
    }
}
