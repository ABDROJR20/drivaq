import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Job from '@/models/Job';
import User from '@/models/User';

export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
    try {
        await dbConnect();
        const { id } = await params;

        const job = await Job.findById(id).lean();

        if (!job) {
            return NextResponse.json({ message: 'Job not found' }, { status: 404 });
        }

        // Fetch driver details if assigned
        let driverData = null;
        if (job.driverEmail) {
            const driver = await User.findOne({ email: job.driverEmail, role: 'driver' }).select('name phone vehicleDetails profileImage').lean();
            driverData = driver;
        }

        return NextResponse.json({ job, driver: driverData }, { status: 200 });
    } catch (error: any) {
        console.error('Error fetching job details:', error);
        return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
    }
}
