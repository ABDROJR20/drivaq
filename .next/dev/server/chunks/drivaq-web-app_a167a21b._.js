module.exports = [
"[project]/drivaq-web-app/models/Route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$mongoose__$5b$external$5d$__$28$mongoose$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/mongoose [external] (mongoose, cjs)");
;
const RouteSchema = new __TURBOPACK__imported__module__$5b$externals$5d2f$mongoose__$5b$external$5d$__$28$mongoose$2c$__cjs$29$__["default"].Schema({
    driverEmail: {
        type: String,
        required: true
    },
    fromLocation: {
        type: String,
        required: true
    },
    toLocation: {
        type: String,
        required: true
    },
    startDate: {
        type: Date,
        required: true
    },
    endDate: {
        type: Date,
        required: true
    },
    time: {
        type: String,
        required: true
    },
    tripType: {
        type: String,
        enum: [
            'One Way',
            'Return Load'
        ],
        required: true
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});
const __TURBOPACK__default__export__ = __TURBOPACK__imported__module__$5b$externals$5d2f$mongoose__$5b$external$5d$__$28$mongoose$2c$__cjs$29$__["default"].models.Route || __TURBOPACK__imported__module__$5b$externals$5d2f$mongoose__$5b$external$5d$__$28$mongoose$2c$__cjs$29$__["default"].model('Route', RouteSchema);
}),
"[project]/drivaq-web-app/lib/matching.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "findMatchingDrivers",
    ()=>findMatchingDrivers
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$models$2f$User$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/models/User.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$models$2f$Route$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/models/Route.ts [app-route] (ecmascript)");
;
;
// Helper to calculate distance
function getDistanceFromLatLonInKm(lat1, lon1, lat2, lon2) {
    const R = 6371; // Radius of the earth in km
    const dLat = (lat2 - lat1) * (Math.PI / 180);
    const dLon = (lon2 - lon1) * (Math.PI / 180);
    const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) + Math.cos(lat1 * (Math.PI / 180)) * Math.cos(lat2 * (Math.PI / 180)) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c; // Distance in km
}
async function findMatchingDrivers(criteria) {
    const { pickupCoords, pickup, vehicleType, date } = criteria;
    // 1. Fetch online, verified drivers
    const potentialDrivers = await __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$models$2f$User$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].find({
        role: 'driver',
        status: 'active',
        isVerified: true,
        isOnline: true
    }).select('email vehicleDetails location _id name');
    // Fetch relevant planned routes for these drivers
    const pDriverEmails = potentialDrivers.map((d)=>d.email);
    const allRoutes = await __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$models$2f$Route$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].find({
        driverEmail: {
            $in: pDriverEmails
        }
    });
    // Build map for O(1) access inside loop
    const driverRoutesMap = {};
    allRoutes.forEach((r)=>{
        if (!driverRoutesMap[r.driverEmail]) driverRoutesMap[r.driverEmail] = [];
        driverRoutesMap[r.driverEmail].push(r);
    });
    const matchedDrivers = [];
    const jobLat = pickupCoords?.lat;
    const jobLng = pickupCoords?.lng;
    // Extract matching tokens
    const pickupStr = (pickup || "").toLowerCase();
    const requiredVehicleType = (vehicleType || "car").toLowerCase();
    console.log(`[MatchingLib] Job Pickup: "${pickupStr}", Vehicle: "${requiredVehicleType}"`);
    for (const driver of potentialDrivers){
        const vDetails = driver.vehicleDetails || {};
        // A. Vehicle Capability Match
        const dTypesCarried = (vDetails.vehicleTypesCarried || "").toLowerCase();
        const dRecoveryType = (vDetails.recoveryVehicleType || "").toLowerCase();
        // Match if matches carried types list OR is a generic match
        const isVehicleMatch = dTypesCarried.includes(requiredVehicleType) || dRecoveryType.includes(requiredVehicleType) || requiredVehicleType === 'car' && dTypesCarried.includes('car');
        if (!isVehicleMatch) continue;
        // B. Geolocation Match (Primary: 15km Radius)
        let isLocationMatch = false;
        if (jobLat && jobLng && vDetails.coverageCoords?.lat && vDetails.coverageCoords?.lng) {
            const dist = getDistanceFromLatLonInKm(jobLat, jobLng, vDetails.coverageCoords.lat, vDetails.coverageCoords.lng);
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
            } else if (dHomeBase && (pickupStr.includes(dHomeBase) || dHomeBase.includes(pickupStr))) {
                isLocationMatch = true;
            } else {
                const dRoutes = driverRoutesMap[driver.email] || [];
                for (const route of dRoutes){
                    if (date && route.startDate) {
                        const jobDateStr = date;
                        const routeDateStr = new Date(route.startDate).toISOString().split('T')[0];
                        if (jobDateStr !== routeDateStr) continue;
                    }
                    const rFrom = (route.fromLocation || "").toLowerCase();
                    const rTo = (route.toLocation || "").toLowerCase();
                    if (rFrom && pickupStr.includes(rFrom) || rTo && pickupStr.includes(rTo)) {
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
}),
];

//# sourceMappingURL=drivaq-web-app_a167a21b._.js.map