import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import User from '@/models/User';
import Job from '@/models/Job';

export async function GET() {
    try {
        await dbConnect();

        // 1. Total Users (Customers + Drivers)
        const totalUsers = await User.countDocuments({ role: { $in: ['customer', 'driver'] } });

        // 2. Total Orders (Jobs)
        const totalOrders = await Job.countDocuments({});

        console.log(`[AdminAPI] Users: ${totalUsers}, Jobs: ${totalOrders}`);

        // 3. Total Revenue & Active Sessions
        // Calculate revenue from completed jobs. Price is string like "£150" or "150".
        // We will fetch completed jobs and sum in JS to handle string parsing safely.
        const completedJobs = await Job.find({ status: 'COMPLETED' }).select('price commissionAmount commissionRate');
        let totalRevenue = 0;
        let totalCommission = 0;

        completedJobs.forEach((job: any) => {
            const priceStr = job.price.toString().replace(/[^0-9.]/g, ''); // Remove non-numeric chars
            const price = parseFloat(priceStr);
            if (!isNaN(price)) {
                totalRevenue += price;

                if (job.commissionAmount) {
                    totalCommission += job.commissionAmount;
                } else {
                    // Fallback to commissionRate or default 10%
                    const rate = job.commissionRate || 10;
                    totalCommission += (price * rate / 100);
                }
            }
        });

        const activeSessions = await User.countDocuments({ isOnline: true });

        // 4. Charts Data
        // Total Drivers Growth (Last 6 months)
        const sixMonthsAgo = new Date();
        sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 5);
        sixMonthsAgo.setDate(1);

        const driversGrowth = await User.aggregate([
            {
                $match: {
                    role: 'driver',
                    createdAt: { $gte: sixMonthsAgo }
                }
            },
            {
                $group: {
                    _id: { $month: "$createdAt" },
                    count: { $sum: 1 },
                    // Store year too to sort correctly if crossing years
                    year: { $first: { $year: "$createdAt" } }
                }
            },
            { $sort: { year: 1, _id: 1 } }
        ]);

        // Total Ratings (Last 6 months)
        const ratingsGrowth = await Job.aggregate([
            {
                $match: {
                    status: 'COMPLETED',
                    customerRating: { $exists: true, $ne: null },
                    updatedAt: { $gte: sixMonthsAgo }
                }
            },
            {
                $group: {
                    _id: { $month: "$updatedAt" },
                    avgRating: { $avg: "$customerRating" },
                    year: { $first: { $year: "$updatedAt" } }
                }
            },
            { $sort: { year: 1, _id: 1 } }
        ]);

        // Format chart data for frontend
        // We need to ensure we return labels like "Jan", "Feb" etc.
        const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

        const processChartData = (data: any[]) => {
            return data.map(item => ({
                label: monthNames[item._id - 1],
                value: item.count || item.avgRating, // use count for drivers, avgRating for ratings
                fullDate: `${monthNames[item._id - 1]} ${item.year}`
            }));
        };

        return NextResponse.json({
            stats: {
                totalUsers,
                totalOrders,
                totalRevenue,
                totalCommission,
                activeSessions
            },
            charts: {
                drivers: processChartData(driversGrowth),
                ratings: processChartData(ratingsGrowth)
            }
        }, { status: 200 });

    } catch (error) {
        console.error('Admin Dashboard API Error:', error);
        return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
    }
}
