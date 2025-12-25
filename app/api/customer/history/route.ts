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

        console.log(`Fetching history for: ${email}`);

        // Find all completed jobs for this customer
        const completedJobs = await Job.find({
            customerEmail: email,
            status: 'COMPLETED'
        }).sort({ createdAt: -1 }).lean();

        return NextResponse.json({ jobs: completedJobs }, { status: 200 });

    } catch (error) {
        console.error('Error fetching history:', error);
        return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
    }
}
