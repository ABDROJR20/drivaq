import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import User from '@/models/User';
import Job from '@/models/Job';

export async function GET(req: Request) {
    try {
        await dbConnect();

        // Fetch all users with role 'customer'
        const customers = await User.find({ role: 'customer' }).select('-password').sort({ createdAt: -1 });

        // Fetch job counts per customer email
        const jobCounts = await Job.aggregate([
            {
                $group: {
                    _id: "$customerEmail",
                    count: { $sum: 1 }
                }
            }
        ]);

        const jobCountMap: Record<string, number> = {};
        jobCounts.forEach((item: any) => {
            if (item._id) jobCountMap[item._id] = item.count;
        });

        const customersWithJobs = customers.map(c => ({
            ...c.toObject(),
            jobsCreated: jobCountMap[c.email] || 0
        }));

        // Calculate Stats
        const now = new Date();
        const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());

        const stats = {
            totalCustomers: customers.length,
            activeToday: customers.filter(c => (c as any).isOnline).length,
            newThisMonth: customers.filter(c => {
                const created = new Date(c.createdAt);
                return created.getMonth() === now.getMonth() && created.getFullYear() === now.getFullYear();
            }).length,
            pending: customers.filter(c => (c as any).status === 'pending').length,
            active: customers.filter(c => (c as any).status === 'active').length,
            suspended: customers.filter(c => (c as any).status === 'suspended').length
        };

        return NextResponse.json({ customers: customersWithJobs, stats }, { status: 200 });

    } catch (error) {
        console.error('Fetch Customers error:', error);
        return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
    }
}
