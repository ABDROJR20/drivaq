import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Message from '@/models/Message';
import Job from '@/models/Job';

// GET: Fetch messages for a specific Job
export async function GET(req: Request) {
    try {
        await dbConnect();
        const { searchParams } = new URL(req.url);
        const jobId = searchParams.get('jobId');
        const userEmail = searchParams.get('userEmail');

        if (!jobId) {
            return NextResponse.json({ message: 'Job ID is required' }, { status: 400 });
        }

        // If userEmail is provided, mark messages from OTHERS as read by THIS user
        if (userEmail) {
            await Message.updateMany(
                {
                    jobId: jobId,
                    senderEmail: { $ne: userEmail } // Messages NOT sent by me
                },
                { $addToSet: { readBy: userEmail } } // Add me to read list
            );
        }

        const messages = await Message.find({ jobId }).sort({ createdAt: 1 });
        return NextResponse.json({ messages }, { status: 200 });

    } catch (error) {
        console.error("Error fetching messages:", error);
        return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
    }
}

// POST: Send a new message
export async function POST(req: Request) {
    try {
        await dbConnect();
        const { jobId, senderEmail, senderRole, text } = await req.json();

        if (!jobId || !senderEmail || !senderRole || !text) {
            return NextResponse.json({ message: 'Missing required fields' }, { status: 400 });
        }

        // Verify Job Status
        const job = await Job.findById(jobId);
        if (!job) {
            return NextResponse.json({ message: 'Job not found' }, { status: 404 });
        }

        const validStatuses = ['ACCEPTED', 'IN_PROGRESS', 'ARRIVED']; // Add ARRIVED if used, otherwise safe to keep
        if (['COMPLETED', 'CANCELLED', 'REJECTED', 'AVAILABLE', 'PENDING'].includes(job.status)) {
            return NextResponse.json({ message: 'Chat is closed: active ride required.' }, { status: 403 });
        }

        const newMessage = await Message.create({
            jobId,
            senderEmail,
            senderRole,
            text
        });

        return NextResponse.json({ message: 'Message sent', data: newMessage }, { status: 201 });

    } catch (error) {
        console.error("Error sending message:", error);
        return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
    }
}
