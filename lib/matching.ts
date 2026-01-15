import User from '@/models/User';
import Route from '@/models/Route';
import mongoose from 'mongoose';

// Helper to calculate distance
function getDistanceFromLatLonInKm(lat1: number, lon1: number, lat2: number, lon2: number) {
    const R = 6371; // Radius of the earth in km
    const dLat = (lat2 - lat1) * (Math.PI / 180);
    const dLon = (lon2 - lon1) * (Math.PI / 180);
    const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(lat1 * (Math.PI / 180)) * Math.cos(lat2 * (Math.PI / 180)) *
        Math.sin(dLon / 2) * Math.sin(dLon / 2)
        ;
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c; // Distance in km
}

interface JobMatchingCriteria {
    pickupCoords?: { lat: number, lng: number };
    pickup?: string;
    vehicleType?: string;
    date?: string; // YYYY-MM-DD
}

export async function findMatchingDrivers(criteria: JobMatchingCriteria) {
    const { pickupCoords, pickup, vehicleType, date } = criteria;

    // 1. Fetch online, verified drivers
    const potentialDrivers = await User.find({
        role: 'driver',
        status: 'active',
        isVerified: true,
        isOnline: true
    }).select('email vehicleDetails location _id name');

    // Fetch relevant planned routes for these drivers
    const pDriverEmails = potentialDrivers.map((d: any) => d.email);
    const allRoutes = await Route.find({
        driverEmail: { $in: pDriverEmails }
    });

    // Build map for O(1) access inside loop
    const driverRoutesMap: Record<string, any[]> = {};
    allRoutes.forEach((r: any) => {
        if (!driverRoutesMap[r.driverEmail]) driverRoutesMap[r.driverEmail] = [];
        driverRoutesMap[r.driverEmail].push(r);
    });

    const matchedDrivers: any[] = [];
    const jobLat = pickupCoords?.lat;
    const jobLng = pickupCoords?.lng;

    // Extract matching tokens
    const pickupStr = (pickup || "").toLowerCase();
    const requiredVehicleType = (vehicleType || "car").toLowerCase();

    console.log(`[MatchingLib] Job Pickup: "${pickupStr}", Vehicle: "${requiredVehicleType}"`);

    for (const driver of potentialDrivers) {
        const vDetails = driver.vehicleDetails || {};

        // A. Vehicle Capability Match
        const dTypesCarried = (vDetails.vehicleTypesCarried || "").toLowerCase();
        const dRecoveryType = (vDetails.recoveryVehicleType || "").toLowerCase();

        // Match if matches carried types list OR is a generic match
        const isVehicleMatch = dTypesCarried.includes(requiredVehicleType) ||
            dRecoveryType.includes(requiredVehicleType) ||
            (requiredVehicleType === 'car' && dTypesCarried.includes('car'));

        if (!isVehicleMatch) continue;

        // B. Geolocation Match (Primary: 15km Radius)
        let isLocationMatch = false;
        if (jobLat && jobLng && vDetails.coverageCoords?.lat && vDetails.coverageCoords?.lng) {
            const dist = getDistanceFromLatLonInKm(
                jobLat,
                jobLng,
                vDetails.coverageCoords.lat,
                vDetails.coverageCoords.lng
            );
            if (dist <= 15) {
                isLocationMatch = true;
            }
        }

        // C. Text-based Location Match (Fallback & City Wide)
        if (!isLocationMatch) {
            const dCoverage = (vDetails.coverageArea || "").toLowerCase();
            const dHomeBase = (driver.location || "").toLowerCase();

            if (dCoverage && (pickupStr.includes(dCoverage) || dCoverage.includes(pickupStr))) {
                isLocationMatch = true;
            }
            else if (dHomeBase && (pickupStr.includes(dHomeBase) || dHomeBase.includes(pickupStr))) {
                isLocationMatch = true;
            }
            // D. Check Planned Routes Match
            else {
                const dRoutes = driverRoutesMap[driver.email] || [];
                for (const route of dRoutes) {
                    if (date && route.startDate) {
                        const jobDateStr = date;
                        const routeDateStr = new Date(route.startDate).toISOString().split('T')[0];
                        if (jobDateStr !== routeDateStr) continue;
                    }

                    const rFrom = (route.fromLocation || "").toLowerCase();
                    const rTo = (route.toLocation || "").toLowerCase();

                    if ((rFrom && pickupStr.includes(rFrom)) || (rTo && pickupStr.includes(rTo))) {
                        isLocationMatch = true;
                        break;
                    }
                }
            }
        }

        if (isLocationMatch) {
            matchedDrivers.push(driver);
        }
    }

    return matchedDrivers;
}
