import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Job from '@/models/Job';
import User from '@/models/User';

export async function GET(req: Request) {
    try {
        await dbConnect();
        const { searchParams } = new URL(req.url);
        const email = searchParams.get('email'); // Driver's email
        const minPriceParam = searchParams.get('minPrice');
        const maxPriceParam = searchParams.get('maxPrice');
        const searchLocation = searchParams.get('location'); // Pickup
        const searchRoute = searchParams.get('route'); // Dropoff

        let query: any = { status: 'AVAILABLE' }; // Default to available jobs

        if (email) {
            // Find the driver
            const driver = await User.findOne({ email, role: 'driver' });

            if (driver) {
                const vehicleDetails = (driver.vehicleDetails || {}) as any;
                const driverCity = (vehicleDetails.coverageArea || driver.location || "").toLowerCase();
                const driverRecoveryVehicleType = (vehicleDetails.recoveryVehicleType || "").toLowerCase();
                const driverVehicleType = (vehicleDetails.vehicleType || "").toLowerCase();

                const hasWinch = (vehicleDetails.winchAvailability || "").toLowerCase() === "yes";
                const supportedTypes = (vehicleDetails.vehicleTypesCarried || "").toLowerCase().split(',').map((s: string) => s.trim()).filter(Boolean);

                if (driverRecoveryVehicleType) supportedTypes.push(driverRecoveryVehicleType);
                if (driverVehicleType) supportedTypes.push(driverVehicleType);

                // Initial Query: Valid available jobs or assigned jobs, excluding completed/rejected
                const candidateJobs = await Job.find({
                    $and: [
                        {
                            $or: [
                                { status: 'AVAILABLE' },
                                { driverEmail: email }
                            ]
                        },
                        { status: { $nin: ['COMPLETED', 'REJECTED', 'CANCELLED'] } }
                    ]
                }).sort({ createdAt: -1 }).lean();

                // Filter jobs based on strict matching
                const filteredJobs = candidateJobs.filter((job: any) => {
                    // Rule 0: Always show if assigned
                    if (job.driverEmail === email) return true;

                    // Rule 1: Recovery Vehicle Type Match
                    const jobType = (job.vehicleType || "").toLowerCase();
                    const recoveryType = (vehicleDetails.recoveryVehicleType || "").toLowerCase();

                    if (!recoveryType) return false;

                    const isVehicleMatch = recoveryType.includes(jobType) || jobType.includes(recoveryType);
                    if (!isVehicleMatch) {
                        const isSupported = supportedTypes.some((t: string) => jobType.includes(t) || t.includes(jobType));
                        if (!isSupported) return false;
                    }

                    // Rule 2: Equipment Match
                    const jobMethod = (job.recoveryMethod || "").toLowerCase();
                    if (jobMethod.includes("winch") && !hasWinch) return false;

                    // Rule 3: Location Match (Pickup) & Rule 4: Route Match (Dropoff)
                    const jobPickup = (job.pickup || "").toLowerCase();
                    const jobDropoff = (job.dropoff || "").toLowerCase();

                    const isFilteringLocation = !!searchLocation;
                    const isFilteringRoute = !!searchRoute;

                    if (isFilteringLocation) {
                        if (!jobPickup.includes(searchLocation.toLowerCase())) return false;
                    }
                    if (isFilteringRoute) {
                        if (!jobDropoff.includes(searchRoute.toLowerCase())) return false;
                    }

                    // If NO user-specified location filters, default to Driver's Coverage Area for Pickup
                    if (!isFilteringLocation && !isFilteringRoute && driverCity) {
                        if (!jobPickup.includes(driverCity)) return false;
                    }

                    // Rule 5: Price Filter
                    const jobPriceVal = parseFloat((job.price || "0").toString().replace(/[^\d.]/g, ''));
                    // Min Price
                    if (minPriceParam) {
                        const min = parseFloat(minPriceParam);
                        if (!isNaN(min) && jobPriceVal < min) return false;
                    }
                    // Max Price
                    if (maxPriceParam) {
                        const max = parseFloat(maxPriceParam);
                        if (!isNaN(max) && jobPriceVal > max) return false;
                    }

                    return true;
                });

                return NextResponse.json({ jobs: filteredJobs, isVerified: driver.isVerified }, { status: 200 });
            }
        }

        const jobs = await Job.find(query).sort({ createdAt: -1 });

        return NextResponse.json({ jobs, isVerified: true }, { status: 200 });

    } catch (error) {
        console.error('Error fetching jobs:', error);
        return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
    }
}
