import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Job from '@/models/Job';

export async function POST(req: Request) {
    try {
        await dbConnect();

        const body = await req.json();
        const { jobId, rating, feedback } = body;

        if (!jobId || !rating) {
            return NextResponse.json({ message: 'Job ID and rating are required' }, { status: 400 });
        }

        const updatedJob = await Job.findByIdAndUpdate(
            jobId,
            {
                rating: rating.toString(), // Job model has rating as string currently
                feedback
            },
            { new: true }
        );

        if (!updatedJob) {
            return NextResponse.json({ message: 'Job not found' }, { status: 404 });
        }

        return NextResponse.json({ message: 'Review submitted successfully', job: updatedJob }, { status: 200 });

    } catch (error: any) {
        console.error('Error submitting review:', error);
        return NextResponse.json({ message: error.message || 'Internal Server Error' }, { status: 500 });
    }
}
