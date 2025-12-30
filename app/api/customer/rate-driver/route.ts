import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import Job from "@/models/Job";
import User from "@/models/User";

export async function POST(req: Request) {
    try {
        await connectDB();
        const { jobId, rating, feedback } = await req.json();

        console.log(`Rating submission for Job: ${jobId}, Rating: ${rating}`);

        if (!jobId || !rating) {
            return NextResponse.json({ error: "Job ID and rating are required" }, { status: 400 });
        }

        // 1. Find the job
        const job = await Job.findById(jobId);
        if (!job) {
            console.error(`Job not found: ${jobId}`);
            return NextResponse.json({ error: "Job not found" }, { status: 404 });
        }

        if (job.status !== "COMPLETED") {
            return NextResponse.json({ error: "Can only rate completed jobs" }, { status: 400 });
        }

        // Check if already rated (allow update)
        const isUpdate = !!job.customerRating;
        const oldRating = job.customerRating || 0;

        // 2. Update the job with the new rating
        // Use updateOne to bypass full document validation (e.g. missing vehicleType on old jobs)
        await Job.updateOne(
            { _id: job._id },
            {
                $set: {
                    customerRating: rating,
                    feedback: feedback || ""
                }
            }
        );

        // 3. Update the driver's stats
        if (job.driverEmail) {
            console.log(`Updating stats for driver: ${job.driverEmail}`);
            // Use lean() to get plain object
            const driver = await User.findOne({ email: job.driverEmail }).lean() as any;

            if (driver) {
                const currentStats = driver.driverStats || { averageRating: 0, totalReviews: 0 };
                const currentAvg = currentStats.averageRating || 0;
                const currentCount = currentStats.totalReviews || 0;

                let newAvg, newCount;

                if (isUpdate) {
                    newCount = currentCount;
                    const countDiv = newCount > 0 ? newCount : 1;
                    const oldSum = currentAvg * countDiv;
                    newAvg = (oldSum - oldRating + rating) / countDiv;
                } else {
                    newCount = currentCount + 1;
                    newAvg = ((currentAvg * currentCount) + rating) / newCount;
                }

                // Ensure valid numbers
                newAvg = isNaN(newAvg) ? rating : newAvg;
                newCount = isNaN(newCount) ? 1 : newCount;

                console.log(`New Stats - Avg: ${newAvg}, Count: ${newCount}`);

                // Need mongoose instance for direct DB access if model is weird
                // Import mongoose to use global connection if needed, 
                // but User.collection is actually safe if User connects.
                // To be ultra safe:
                if (User.db) {
                    await User.db.collection('users').updateOne(
                        { _id: driver._id },
                        {
                            $set: {
                                driverStats: {
                                    averageRating: parseFloat(newAvg.toFixed(2)),
                                    totalReviews: newCount
                                }
                            }
                        }
                    );
                } else {
                    // Fallback
                    await User.collection.updateOne(
                        { _id: driver._id },
                        {
                            $set: {
                                driverStats: {
                                    averageRating: parseFloat(newAvg.toFixed(2)),
                                    totalReviews: newCount
                                }
                            }
                        }
                    );
                }

            } else {
                console.warn(`Driver not found for email: ${job.driverEmail}`);
            }
        }

        return NextResponse.json({ success: true, message: "Rating submitted successfully" });

    } catch (error: any) {
        console.error("Error submitting rating:", error);
        return NextResponse.json({ error: "Internal server error", details: error.message }, { status: 500 });
    }
}
