import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Route from '@/models/Route';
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
                const coverageCoords = vehicleDetails.coverageCoords; // { lat, lng }

                const driverRecoveryVehicleType = (vehicleDetails.recoveryVehicleType || "").toLowerCase();
                const driverVehicleType = (vehicleDetails.vehicleType || "").toLowerCase();

                const hasWinch = (vehicleDetails.winchAvailability || "").toLowerCase() === "yes";
                const supportedTypes = (vehicleDetails.vehicleTypesCarried || "").toLowerCase().split(',').map((s: string) => s.trim()).filter(Boolean);

                if (driverRecoveryVehicleType) supportedTypes.push(driverRecoveryVehicleType);
                if (driverVehicleType) supportedTypes.push(driverVehicleType);

                // Fetch Planned Routes for this driver
                const plannedRoutes = await Route.find({ driverEmail: email }).lean();
                const routeLocations = plannedRoutes.map((r: any) => (r.fromLocation || "").toLowerCase());


                // Initial Query: Valid available jobs or assigned jobs, excluding completed/rejected
                const candidateJobs = await Job.find({
                    $and: [
                        {
                            $or: [
                                { status: 'AVAILABLE' },
                                { driverEmail: email }
                            ]
                        },
                        { status: { $nin: ['COMPLETED', 'REJECTED', 'CANCELLED'] } },
                        { declinedBy: { $ne: email } } // Exclude jobs declined by this driver
                    ]
                }).sort({ createdAt: -1 }).lean();

                // Filter jobs based on strict matching
                const filteredJobs = candidateJobs.filter((job: any) => {
                    // --- 1. explicit User Filters (Must match these if params are provided) ---

                    // Price Filter
                    const jobPriceVal = parseFloat((job.price || "0").toString().replace(/[^\d.]/g, '')) || 0;
                    if (minPriceParam) {
                        const min = parseFloat(minPriceParam);
                        if (!isNaN(min) && jobPriceVal < min) return false;
                    }
                    if (maxPriceParam) {
                        const max = parseFloat(maxPriceParam);
                        if (!isNaN(max) && jobPriceVal > max) return false;
                    }

                    // Location (Pickup) & Route (Dropoff) Filters
                    const jobPickup = (job.pickup || "").toLowerCase();
                    const jobDropoff = (job.dropoff || "").toLowerCase();
                    const isFilteringLocation = !!searchLocation;
                    const isFilteringRoute = !!searchRoute;

                    if (isFilteringLocation) {
                        const sLoc = searchLocation.toLowerCase().trim();
                        const match = jobPickup.includes(sLoc) || sLoc.includes(jobPickup) || sLoc.replace(', uk', '').trim() === jobPickup;
                        if (!match) return false;
                    }
                    if (isFilteringRoute) {
                        const sRoute = searchRoute.toLowerCase().trim();
                        const match = jobDropoff.includes(sRoute) || sRoute.includes(jobDropoff) || sRoute.replace(', uk', '').trim() === jobDropoff;
                        if (!match) return false;
                    }

                    // --- 2. Eligibility Exemptions ---
                    // Rule 0: If assigned to driver, strict eligibility checks below are skipped
                    // (But it still had to pass the User Filters above!)
                    if (job.driverEmail === email) return true;

                    // --- 3. Strict Eligibility Rules (For new available jobs) ---

                    // Vehicle Type Rules (Always Apply)
                    const jobType = (job.vehicleType || "").toLowerCase();
                    const recoveryType = (vehicleDetails.recoveryVehicleType || "").toLowerCase();

                    if (!recoveryType) return false;

                    const isVehicleMatch = recoveryType.includes(jobType) || jobType.includes(recoveryType);
                    let isSupported = isVehicleMatch;
                    if (!isVehicleMatch) {
                        isSupported = supportedTypes.some((t: string) => jobType.includes(t) || t.includes(jobType));
                    }
                    if (!isSupported) return false;

                    // Equipment Match
                    const jobMethod = (job.recoveryMethod || "").toLowerCase();
                    if (jobMethod.includes("winch") && !hasWinch) return false;


                    // Location Logic (Only if NO user location/route filter is active)
                    // REMOVED STRICT LOCATION FILTERING as per user request.
                    // Now, if the vehicle matches, the job shows up. Drivers can apply their own location filters.
                    /*
                    if (!isFilteringLocation && !isFilteringRoute) {
                         const nearbyDriversFound = job.nearbyDriversFound === true;
                         // ... (Old Logic Removed) ...
                    }
                    */

                    return true;
                });

                // Check if driver has uploaded documents
                const hasUploadedDocuments = driver.documents && (
                    driver.documents.driverLicense?.frontUrl ||
                    driver.documents.insurance?.url ||
                    driver.documents.mot?.url ||
                    driver.documents.v5c?.url ||
                    driver.documents.proofOfAddress?.url ||
                    driver.documents.rightToWork?.url
                );

                return NextResponse.json({
                    jobs: filteredJobs,
                    isVerified: driver.isVerified,
                    hasUploadedDocuments: !!hasUploadedDocuments
                }, { status: 200 });
            }
        }

        const jobs = await Job.find(query).sort({ createdAt: -1 });

        return NextResponse.json({ jobs, isVerified: true }, { status: 200 });

    } catch (error) {
        console.error('Error fetching jobs:', error);
        return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
    }
}

// Helper to calculate distance
function getDistanceFromLatLonInKm(lat1: number, lon1: number, lat2: number, lon2: number) {
    var R = 6371; // Radius of the earth in km
    var dLat = deg2rad(lat2 - lat1);
    var dLon = deg2rad(lon2 - lon1);
    var a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(deg2rad(lat1)) * Math.cos(deg2rad(lat1)) *
        Math.sin(dLon / 2) * Math.sin(dLon / 2)
        ;
    var c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    var d = R * c; // Distance in km
    return d;
}

function deg2rad(deg: number) {
    return deg * (Math.PI / 180)
}
