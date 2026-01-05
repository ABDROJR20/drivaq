import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Job from '@/models/Job';
import User from '@/models/User';

export async function GET(req: Request) {
    try {
        await dbConnect();

        // Fetch all jobs sorted by most recent
        const allJobs = await Job.find({}).sort({ createdAt: -1 }).lean();

        // Enrich jobs with driver names
        const enrichedJobs = await Promise.all(allJobs.map(async (job: any) => {
            if (job.driverEmail) {
                const driver = await User.findOne({ email: job.driverEmail, role: 'driver' }).select('name _id').lean();
                return {
                    ...job,
                    driverName: driver?.name || 'Assigned Driver',
                    driverId: driver?._id ? driver._id.toString() : null,
                    id: job._id.toString()
                };
            }
            return {
                ...job,
                driverName: 'Not Assigned',
                driverId: null,
                id: job._id.toString()
            };
        }));

        // Calculate Stats
        const now = new Date();
        const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());

        // 1. Active Jobs (Accepted or In Progress)
        const activeJobsCount = allJobs.filter(job =>
            ['ACCEPTED', 'IN_PROGRESS'].includes(job.status)
        ).length;

        // 2. Pending Jobs (Available)
        const pendingJobsCount = allJobs.filter(job =>
            job.status === 'AVAILABLE'
        ).length;

        // 3. Jobs Completed Today
        const completedJobsToday = allJobs.filter(job =>
            job.status === 'COMPLETED' &&
            new Date(job.updatedAt) >= startOfToday
        );
        const completedTodayCount = completedJobsToday.length;

        // 4. Revenue Today (Total price of completed jobs today)
        const revenueToday = completedJobsToday.reduce((sum, job) => {
            const priceStr = job.price || "0";
            // Extract numeric value from string (handling symbols like £)
            const priceNum = parseFloat(priceStr.replace(/[^0-9.]/g, '')) || 0;
            return sum + priceNum;
        }, 0);

        return NextResponse.json({
            stats: [
                { title: "Active Jobs", value: activeJobsCount.toLocaleString(), icon: "/Assets/active jobs.png" },
                { title: "Completed Today", value: completedTodayCount.toLocaleString(), icon: "/Assets/admin user.png" },
                { title: "Pending", value: pendingJobsCount.toLocaleString(), icon: "/Assets/pending.png" },
                { title: "Revenue Today", value: `£${revenueToday.toLocaleString(undefined, { minimumFractionDigits: 2 })}`, icon: "/Assets/file report.png" },
            ],
            jobs: enrichedJobs
        }, { status: 200 });

    } catch (error) {
        console.error('Fetch Jobs Management error:', error);
        return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
    }
}
