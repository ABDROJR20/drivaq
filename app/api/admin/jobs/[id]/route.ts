import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Job from '@/models/Job';

export async function DELETE(
    req: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        await dbConnect();

        const deletedJob = await Job.findByIdAndDelete(id);

        if (!deletedJob) {
            return NextResponse.json({ message: 'Job not found' }, { status: 404 });
        }

        return NextResponse.json({ message: 'Job deleted successfully' }, { status: 200 });

    } catch (error) {
        console.error('Delete Job error:', error);
        return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
    }
}


export async function PUT(
    req: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const body = await req.json();
        await dbConnect();

        const updatedJob = await Job.findByIdAndUpdate(id, body, { new: true });

        if (!updatedJob) {
            return NextResponse.json({ message: 'Job not found' }, { status: 404 });
        }

        return NextResponse.json({ message: 'Job updated successfully', job: updatedJob }, { status: 200 });

    } catch (error) {
        console.error('Update Job error:', error);
        return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
    }
}
