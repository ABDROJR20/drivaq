import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Job from '@/models/Job';
import User from '@/models/User';

export async function GET(req: Request) {
    try {
        await dbConnect();
        const { searchParams } = new URL(req.url);
        const email = searchParams.get('email'); // Driver's email

        let query: any = { status: 'AVAILABLE' }; // Default to available jobs

        if (email) {
            // Find the driver
            const driver = await User.findOne({ email, role: 'driver' });

            if (driver) {
                const vehicleDetails = (driver.vehicleDetails || {}) as any;
                const driverCity = (vehicleDetails.coverageArea || driver.location || "").toLowerCase();
                const driverTruckType = (vehicleDetails.recoveryTruckType || "").toLowerCase();
                const driverRecoveryVehicleType = (vehicleDetails.recoveryVehicleType || "").toLowerCase();
                const driverVehicleType = (vehicleDetails.vehicleType || "").toLowerCase();

                const hasWinch = (vehicleDetails.winchAvailability || "").toLowerCase() === "yes";
                const supportedTypes = (vehicleDetails.vehicleTypesCarried || "").toLowerCase().split(',').map((s: string) => s.trim()).filter(Boolean);

                // Add the driver's own vehicle type to supported types
                if (driverRecoveryVehicleType) {
                    supportedTypes.push(driverRecoveryVehicleType);
                }
                if (driverVehicleType) {
                    supportedTypes.push(driverVehicleType);
                }

                // Initial Query: Valid available jobs or assigned jobs
                const candidateJobs = await Job.find({
                    $or: [
                        { status: 'AVAILABLE' },
                        { driverEmail: email }
                    ]
                }).sort({ createdAt: -1 }).lean();

                // Filter jobs based on strict matching
                const filteredJobs = candidateJobs.filter((job: any) => {
                    // Rule 0: Always show if assigned
                    if (job.driverEmail === email) return true;

                    // Rule 1: Recovery Vehicle Type Match (Customer car type vs Driver's recoveryVehicleType)
                    // The user specifically requested to match customer's vehicleType with driver's recoveryVehicleType
                    const jobType = (job.vehicleType || "").toLowerCase();
                    const recoveryType = (vehicleDetails.recoveryVehicleType || "").toLowerCase();

                    // We check if the customer's vehicle type is supported by the driver's recovery truck
                    // or if they are an exact match (e.g. "Sedan" customer matches a driver listing "Sedan" capable truck)
                    const isVehicleMatch = recoveryType.includes(jobType) || jobType.includes(recoveryType);

                    if (!isVehicleMatch) {
                        // Also check supportedTypes as a fallback
                        const isSupported = supportedTypes.some((t: string) => jobType.includes(t) || t.includes(jobType));
                        if (!isSupported) return false;
                    }

                    // Rule 2: Recovery Method / Equipment Match (Keys, Winch, etc.)
                    const jobMethod = (job.recoveryMethod || "").toLowerCase();
                    if (jobMethod.includes("winch") && !hasWinch) return false;

                    // Rule 3: Location Match
                    const jobPickup = (job.pickup || "").toLowerCase();
                    if (driverCity && !jobPickup.includes(driverCity)) return false;

                    return true;
                });

                return NextResponse.json({ jobs: filteredJobs }, { status: 200 });
            }
        }

        const jobs = await Job.find(query).sort({ createdAt: -1 });

        return NextResponse.json({ jobs, isVerified: true }, { status: 200 });

    } catch (error) {
        console.error('Error fetching jobs:', error);
        return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
    }
}
