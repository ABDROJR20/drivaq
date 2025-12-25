import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Job from '@/models/Job';

export async function GET(req: Request) {
    try {
        await dbConnect();

        // Fetch all jobs for now, but in reality you might want to filter by status or driver
        // e.g. status: 'AVAILABLE' or status: 'ACCEPTED'
        const jobs = await Job.find({ status: { $in: ['AVAILABLE', 'ACCEPTED'] } }).sort({ createdAt: -1 });

        return NextResponse.json({ jobs }, { status: 200 });

    } catch (error) {
        console.error('Error fetching jobs:', error);
        return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
    }
}
