import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Job from '@/models/Job';
import Message from '@/models/Message';
import User from '@/models/User';

export async function GET(req: Request) {
    try {
        await dbConnect();
        const { searchParams } = new URL(req.url);
        const email = searchParams.get('email');
        const role = searchParams.get('role'); // 'driver' or 'customer'

        if (!email || !role) {
            return NextResponse.json({ message: 'Email and Role are required' }, { status: 400 });
        }

        console.log(`Fetching conversations for ${role}: ${email}`);

        // 1. Find relevant jobs
        let query: any = {};
        if (role === 'driver') {
            // Driver: Assigned jobs (active + history)
            // Filter out Available/Rejected/Pending if they are not assigned to this driver
            // Actually, we generally want jobs where driverEmail IS THIS EMAIL.
            query = { driverEmail: email, status: { $in: ['ACCEPTED', 'IN_PROGRESS', 'ARRIVED', 'COMPLETED', 'CANCELLED'] } };
        } else {
            // Customer: Their jobs
            // Filter out Available/Pending if no driver assigned yet? Or allow chat if accepted?
            // Chat usually requires an accepted driver.
            query = { customerEmail: email, driverEmail: { $exists: true, $ne: null }, status: { $in: ['ACCEPTED', 'IN_PROGRESS', 'ARRIVED', 'COMPLETED', 'CANCELLED'] } };
        }

        const jobs = await Job.find(query).lean();

        // 2. Fetch last message for each job to determine sorting
        const enrichedJobs = await Promise.all(jobs.map(async (job: any) => {
            const lastMessage = await Message.findOne({ jobId: job._id }).sort({ createdAt: -1 }).lean();

            // Get other party name for display
            let displayName = 'User';
            if (role === 'driver') {
                // Try to get customer name from Job (fastest) or fetch User
                displayName = job.customerName || 'Customer';
                if (!displayName || displayName === 'Customer') {
                    // fallback fetch if needed, but Job usually has it
                }
            } else {
                // Customer view: needs Driver name
                if (job.driverEmail) {
                    const driver = await User.findOne({ email: job.driverEmail }).select('name').lean();
                    displayName = driver?.name || 'Driver';
                }
            }

            return {
                ...job,
                displayName,
                lastMessageAt: lastMessage ? lastMessage.createdAt : job.createdAt, // Fallback to job creation
                lastMessageText: lastMessage ? lastMessage.text : '',
                hasUnread: lastMessage && lastMessage.senderRole !== role && !lastMessage.readBy.includes(email)
            };
        }));

        // 3. Filter out irrelevant conversations
        // Show if: Job is Active OR Job has messages
        const relevantJobs = enrichedJobs.filter(job => {
            const isActive = ['ACCEPTED', 'IN_PROGRESS', 'ARRIVED'].includes(job.status);
            const hasMessages = !!job.lastMessageText;
            return isActive || hasMessages;
        });

        // 4. Sort by lastMessageAt descending
        relevantJobs.sort((a, b) => new Date(b.lastMessageAt).getTime() - new Date(a.lastMessageAt).getTime());

        return NextResponse.json({ jobs: relevantJobs }, { status: 200 });

    } catch (error) {
        console.error('Error fetching conversations:', error);
        return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
    }
}
