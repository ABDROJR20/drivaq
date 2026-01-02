import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Message from '@/models/Message';
import Job from '@/models/Job';

export async function GET(req: Request) {
    try {
        await dbConnect();
        const { searchParams } = new URL(req.url);
        const email = searchParams.get('email');
        const role = searchParams.get('role'); // 'driver' or 'customer'

        if (!email || !role) {
            return NextResponse.json({ message: 'Email and Role are required' }, { status: 400 });
        }

        // 1. Find relevant active jobs for this user
        // We only care about unread messages in ACTIVE/ONGOING jobs usually, 
        // but user might want to see unread history too? 
        // Requirement says "notification ayay" (notification comes). Usually implies new/active.
        // Let's broaden to any job to be safe, or just active. Active is safer for performance.

        let jobQuery: any = {};
        if (role === 'driver') {
            jobQuery = { driverEmail: email, status: { $in: ['ACCEPTED', 'IN_PROGRESS', 'ARRIVED', 'COMPLETED'] } };
        } else {
            jobQuery = { customerEmail: email, status: { $in: ['ACCEPTED', 'IN_PROGRESS', 'ARRIVED', 'COMPLETED'] } };
        }

        const jobs = await Job.find(jobQuery).select('_id').lean();
        const jobIds = jobs.map((j: any) => j._id);

        if (jobIds.length === 0) {
            return NextResponse.json({ count: 0 }, { status: 200 });
        }

        // 2. Count unread messages
        // Sender MUST be the OTHER role.
        // If I am driver, I want messages from customer.
        const otherRole = role === 'driver' ? 'customer' : 'driver';

        const unreadCount = await Message.countDocuments({
            jobId: { $in: jobIds },
            senderRole: otherRole,
            readBy: { $ne: email }
        });

        return NextResponse.json({ count: unreadCount }, { status: 200 });

    } catch (error) {
        console.error('Error fetching notifications:', error);
        return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
    }
}
