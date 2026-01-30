import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Job from '@/models/Job';
import User from '@/models/User';

export async function GET(request: Request) {
    try {
        await dbConnect();

        const { searchParams } = new URL(request.url);
        const email = searchParams.get('email');

        if (!email) {
            return NextResponse.json({ error: 'Driver email is required' }, { status: 400 });
        }


        const driver = await User.findOne({ email, role: 'driver' });
        if (!driver) {
            return NextResponse.json({ error: 'Driver not found' }, { status: 404 });
        }


        const activeJobs = await Job.find({
            driverEmail: email,
            status: { $in: ['ACCEPTED', 'IN_PROGRESS'] }
        }).sort({ createdAt: -1 });


        const completedJobs = await Job.find({
            driverEmail: email,
            status: 'COMPLETED'
        });


        const activeJobsCount = activeJobs.length;

        // Fetch Available Jobs for Map
        const availableJobs = await Job.find({
            status: 'AVAILABLE',
            declinedBy: { $ne: email } // Exclude jobs declined by this driver
        }).select('title pickup dropoff pickupCoords dropoffCoords price distance time vehicleType');


        const now = new Date();
        const startOfDay = new Date(now.setHours(0, 0, 0, 0));

        const todaysEarnings = completedJobs
            .filter((job: any) => new Date(job.updatedAt) >= startOfDay)
            .reduce((sum: number, job: any) => {

                const priceString = job.price ? job.price.toString() : "0";
                const price = parseFloat(priceString.replace(/[£,]/g, '')) || 0;
                return sum + price;
            }, 0);


        let totalRating = 0;
        let ratedJobsCount = 0;


        completedJobs.forEach((job: any) => {
            if (job.customerRating && !isNaN(parseFloat(job.customerRating))) {
                totalRating += parseFloat(job.customerRating);
                ratedJobsCount++;
            }
        });

        const averageRating = ratedJobsCount > 0 ? (totalRating / ratedJobsCount).toFixed(1) : "0";


        // d. Hours Online (Time Spent Online Today)
        let totalMinutesOnline = 0;

        // Sum completed sessions from today
        if (driver.onlineSessions) {
            driver.onlineSessions.forEach((session: any) => {
                if (session.startTime && new Date(session.startTime) >= startOfDay) {
                    totalMinutesOnline += (session.durationMinutes || 0);
                }
            });
        }

        // Add current session if online
        if (driver.isOnline && driver.currentSessionStart) {
            const currentSessionStart = new Date(driver.currentSessionStart);
            if (currentSessionStart >= startOfDay) {
                const currentDurationMs = now.getTime() - currentSessionStart.getTime();
                const currentDurationMinutes = currentDurationMs / (1000 * 60);
                totalMinutesOnline += currentDurationMinutes;
            }
        }

        const hours = Math.floor(totalMinutesOnline / 60);
        const minutes = Math.floor(totalMinutesOnline % 60);

        let hoursOnline = "0h";
        if (hours > 0 && minutes > 0) hoursOnline = `${hours}h ${minutes}m`;
        else if (hours > 0) hoursOnline = `${hours}h`;
        else if (minutes > 0) hoursOnline = `${minutes}m`;

        return NextResponse.json({
            stats: {
                earnings: `£${todaysEarnings.toFixed(2)}`,
                activeJobs: activeJobsCount,
                rating: averageRating,
                hoursOnline: hoursOnline,
                isDriverOnline: !!driver.isOnline
            },
            activeJobs: activeJobs,
            availableJobs: availableJobs
        });

    } catch (error) {
        console.error("Error fetching driver dashboard data:", error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
