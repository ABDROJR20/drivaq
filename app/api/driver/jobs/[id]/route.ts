import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Job from '@/models/Job';
import mongoose from 'mongoose';

export async function PUT(req: Request, { params }: { params: Promise<{ id: string }> }) {
    try {
        await dbConnect();

        // Await params for Next.js 15+
        const { id } = await params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return NextResponse.json({ message: 'Invalid Job ID' }, { status: 400 });
        }

        const body = await req.json().catch(() => null);

        if (!body) {
            return NextResponse.json({ message: 'Missing or invalid request body' }, { status: 400 });
        }

        const { action, driverEmail } = body;

        const job = await Job.findById(id);

        if (!job) {
            return NextResponse.json({ message: 'Job not found' }, { status: 404 });
        }

        if (action === 'accept') {
            if (job.status !== 'AVAILABLE') {
                return NextResponse.json({ message: 'Job is no longer available' }, { status: 409 });
            }
            if (!driverEmail) {
                return NextResponse.json({ message: 'Driver email is required to accept job' }, { status: 400 });
            }
            job.status = 'ACCEPTED';
            job.driverEmail = driverEmail;
            await job.save({ validateBeforeSave: false });
            return NextResponse.json({ message: 'Job accepted', job }, { status: 200 });
        }

        if (action === 'complete') {
            if (job.status !== 'ACCEPTED' && job.status !== 'IN_PROGRESS') {
                return NextResponse.json({ message: 'Job cannot be completed in current status' }, { status: 400 });
            }
            job.status = 'COMPLETED';
            await job.save({ validateBeforeSave: false });
            return NextResponse.json({ message: 'Job completed', job }, { status: 200 });
        }

        if (action === 'decline') {
            return NextResponse.json({ message: 'Job declined' }, { status: 200 });
        }

        return NextResponse.json({ message: 'Invalid action provided' }, { status: 400 });

    } catch (error: any) {
        console.error('Error updating job:', error);
        return NextResponse.json({ message: error.message || 'Internal Server Error' }, { status: 500 });
    }
}

export async function OPTIONS() {
    return NextResponse.json({}, { status: 200 });
}
