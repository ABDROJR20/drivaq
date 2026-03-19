module.exports = [
"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/mongoose [external] (mongoose, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("mongoose", () => require("mongoose"));

module.exports = mod;
}),
"[project]/drivaq-web-app/lib/mongodb.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$mongoose__$5b$external$5d$__$28$mongoose$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/mongoose [external] (mongoose, cjs)");
;
const MONGODB_URI = process.env.MONGODB_URI;
if (!MONGODB_URI) {
    throw new Error('Please define the MONGODB_URI environment variable inside .env.local');
}
let cached = global.mongoose || {
    conn: null,
    promise: null
};
if (!global.mongoose) {
    global.mongoose = cached;
}
async function dbConnect() {
    if (cached.conn) {
        return cached.conn;
    }
    if (!cached.promise) {
        const opts = {
            bufferCommands: false,
            dbName: "Drivaq"
        };
        // Ensure URI points to Drivaq using URL parsing
        let uri = MONGODB_URI;
        try {
            // "mongodb" and "mongodb+srv" schemes are supported by URL
            const url = new URL(uri);
            url.pathname = '/Drivaq';
            uri = url.toString();
        } catch (e) {
            // Fallback manual replacement if URL parsing fails
            if (uri.includes("?")) {
                uri = uri.replace(/\/[^/?]+(\?|$)/, '/Drivaq$1');
            } else {
                uri = uri.replace(/\/$/, '') + '/Drivaq';
            }
        }
        cached.promise = __TURBOPACK__imported__module__$5b$externals$5d2f$mongoose__$5b$external$5d$__$28$mongoose$2c$__cjs$29$__["default"].connect(uri, opts).then((mongoose)=>{
            console.log("Connected to MongoDB. Database Name:", mongoose.connection.db?.databaseName);
            return mongoose;
        });
    }
    try {
        cached.conn = await cached.promise;
    } catch (e) {
        cached.promise = null;
        throw e;
    }
    return cached.conn;
}
const __TURBOPACK__default__export__ = dbConnect;
}),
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
"[project]/drivaq-web-app/models/Job.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$mongoose__$5b$external$5d$__$28$mongoose$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/mongoose [external] (mongoose, cjs)");
;
const JobSchema = new __TURBOPACK__imported__module__$5b$externals$5d2f$mongoose__$5b$external$5d$__$28$mongoose$2c$__cjs$29$__["Schema"]({
    title: {
        type: String,
        required: true
    },
    company: {
        type: String,
        required: true
    },
    distance: {
        type: String,
        required: true
    },
    time: {
        type: String,
        required: true
    },
    rating: {
        type: String,
        required: true
    },
    pickup: {
        type: String,
        required: true
    },
    dropoff: {
        type: String,
        required: true
    },
    date: {
        type: String,
        required: false
    },
    price: {
        type: String,
        required: true
    },
    applicants: {
        type: Number,
        required: false
    },
    reg: {
        type: String,
        required: false
    },
    vehicleType: {
        type: String,
        required: true
    },
    recoveryMethod: {
        type: String
    },
    status: {
        type: String,
        enum: [
            'AVAILABLE',
            'ACCEPTED',
            'EN_ROUTE',
            'ARRIVED',
            'IN_PROGRESS',
            'COMPLETED',
            'CANCELLED',
            'PENDING_PAYMENT',
            'REJECTED'
        ],
        default: 'AVAILABLE'
    },
    customerName: {
        type: String
    },
    customerEmail: {
        type: String
    },
    driverEmail: {
        type: String
    },
    feedback: {
        type: String
    },
    customerRating: {
        type: Number
    },
    commissionRate: {
        type: Number,
        default: 10
    },
    pricingSnapshot: {
        basePrice: {
            type: Number
        },
        pricePerMile: {
            type: Number
        },
        winch: {
            type: Number
        },
        specLift: {
            type: Number
        },
        noKeys: {
            type: Number
        },
        nonRolling: {
            type: Number
        },
        motorway: {
            type: Number
        },
        outOfHours: {
            type: Number
        },
        customAddons: [
            {
                name: String,
                price: Number
            }
        ]
    },
    // Detailed fields
    vehicleColor: {
        type: String
    },
    vehicleRegistration: {
        type: String
    },
    recoveryType: {
        type: String
    },
    needsWinch: {
        type: String
    },
    needsSpecLift: {
        type: String
    },
    keysAvailable: {
        type: String
    },
    canRoll: {
        type: String
    },
    groundClearance: {
        type: String
    },
    isMotorway: {
        type: String
    },
    isOutOfHours: {
        type: String
    },
    customAddons: {
        type: [
            String
        ],
        default: []
    },
    notes: {
        type: String
    },
    // Geolocation for radius matching
    pickupCoords: {
        lat: {
            type: Number
        },
        lng: {
            type: Number
        }
    },
    dropoffCoords: {
        lat: {
            type: Number
        },
        lng: {
            type: Number
        }
    },
    // Flag to indicate if drivers were found in 10km radius at creation time
    nearbyDriversFound: {
        type: Boolean,
        default: false
    },
    // Stripe Fields
    stripeSessionId: {
        type: String
    },
    paymentStatus: {
        type: String,
        enum: [
            'pending',
            'paid',
            'failed',
            'unpaid'
        ],
        default: 'pending'
    },
    payoutStatus: {
        type: String,
        enum: [
            'pending',
            'paid'
        ],
        default: 'pending'
    },
    commissionAmount: {
        type: Number
    },
    driverPayoutAmount: {
        type: Number
    },
    declinedBy: {
        type: [
            String
        ],
        default: []
    }
}, {
    timestamps: true
});
const __TURBOPACK__default__export__ = __TURBOPACK__imported__module__$5b$externals$5d2f$mongoose__$5b$external$5d$__$28$mongoose$2c$__cjs$29$__["default"].models.Job || __TURBOPACK__imported__module__$5b$externals$5d2f$mongoose__$5b$external$5d$__$28$mongoose$2c$__cjs$29$__["default"].model('Job', JobSchema);
}),
"[project]/drivaq-web-app/models/User.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$mongoose__$5b$external$5d$__$28$mongoose$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/mongoose [external] (mongoose, cjs)");
;
const UserSchema = new __TURBOPACK__imported__module__$5b$externals$5d2f$mongoose__$5b$external$5d$__$28$mongoose$2c$__cjs$29$__["default"].Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        unique: true,
        required: true
    },
    phone: {
        type: String,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    role: {
        type: String,
        enum: [
            "admin",
            "driver",
            "customer"
        ],
        default: "customer"
    },
    otp: {
        type: String
    },
    otpExpiry: {
        type: Date
    },
    location: {
        type: String,
        default: "Manchester, UK"
    },
    companyName: {
        type: String
    },
    status: {
        type: String,
        enum: [
            'active',
            'inactive',
            'pending',
            'suspended',
            'rejected'
        ],
        default: 'pending'
    },
    declineReason: {
        type: String
    },
    isVerified: {
        type: Boolean,
        default: false
    },
    profileImage: {
        type: String
    },
    documents: {
        driverLicense: {
            status: {
                type: String,
                enum: [
                    'pending',
                    'approved',
                    'rejected'
                ],
                default: 'pending'
            },
            declineReason: String,
            frontUrl: String,
            backUrl: String,
            expiryDate: Date
        },
        insurance: {
            status: {
                type: String,
                enum: [
                    'pending',
                    'approved',
                    'rejected'
                ],
                default: 'pending'
            },
            url: String,
            declineReason: String,
            expiryDate: Date
        },
        mot: {
            status: {
                type: String,
                enum: [
                    'pending',
                    'approved',
                    'rejected'
                ],
                default: 'pending'
            },
            url: String,
            declineReason: String,
            expiryDate: Date
        },
        v5c: {
            status: {
                type: String,
                enum: [
                    'pending',
                    'approved',
                    'rejected'
                ],
                default: 'pending'
            },
            url: String,
            declineReason: String,
            expiryDate: Date
        },
        proofOfAddress: {
            status: {
                type: String,
                enum: [
                    'pending',
                    'approved',
                    'rejected'
                ],
                default: 'pending'
            },
            url: String,
            declineReason: String,
            expiryDate: Date
        },
        rightToWork: {
            status: {
                type: String,
                enum: [
                    'pending',
                    'approved',
                    'rejected'
                ],
                default: 'pending'
            },
            url: String,
            declineReason: String,
            expiryDate: Date
        }
    },
    vehicleDetails: {
        carModel: String,
        regNumber: String,
        recoveryTruckType: String,
        weightCapacity: String,
        winchType: String,
        rampType: String,
        winchAvailability: String,
        recoveryVehicleType: String,
        vehicleType: String,
        sizeLimits: String,
        vehicleTypesCarried: String,
        coverageArea: String,
        coverageCoords: {
            lat: Number,
            lng: Number
        },
        status: {
            type: String,
            enum: [
                'pending',
                'approved',
                'rejected'
            ],
            default: 'pending'
        }
    },
    isOnline: {
        type: Boolean,
        default: false
    },
    currentSessionStart: {
        type: Date
    },
    onlineSessions: [
        {
            startTime: Date,
            endTime: Date,
            durationMinutes: Number
        }
    ],
    contactDetails: {
        firstName: String,
        lastName: String,
        phoneNumber: String,
        email: String,
        countryCode: String
    },
    driverStats: {
        averageRating: {
            type: Number,
            default: 0
        },
        totalReviews: {
            type: Number,
            default: 0
        }
    },
    // Stripe Fields
    stripeCustomerId: {
        type: String
    },
    stripeSubscriptionId: {
        type: String
    },
    subscriptionStatus: {
        type: String,
        enum: [
            'active',
            'inactive',
            'past_due',
            'canceled',
            'incomplete'
        ],
        default: 'inactive'
    },
    stripeConnectedAccountId: {
        type: String
    },
    notificationPreferences: {
        jobUpdates: {
            type: Boolean,
            default: true
        },
        promotionalOffers: {
            type: Boolean,
            default: true
        }
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});
// Use standard singleton pattern to avoid OverwriteModelError
const User = __TURBOPACK__imported__module__$5b$externals$5d2f$mongoose__$5b$external$5d$__$28$mongoose$2c$__cjs$29$__["default"].models.User || __TURBOPACK__imported__module__$5b$externals$5d2f$mongoose__$5b$external$5d$__$28$mongoose$2c$__cjs$29$__["default"].model("User", UserSchema, "users");
const __TURBOPACK__default__export__ = User;
}),
"[project]/drivaq-web-app/app/api/driver/jobs/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GET",
    ()=>GET
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$lib$2f$mongodb$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/lib/mongodb.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$models$2f$Route$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/models/Route.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$models$2f$Job$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/models/Job.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$models$2f$User$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/models/User.ts [app-route] (ecmascript)");
;
;
;
;
;
async function GET(req) {
    try {
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$lib$2f$mongodb$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"])();
        const { searchParams } = new URL(req.url);
        const email = searchParams.get('email'); // Driver's email
        const minPriceParam = searchParams.get('minPrice');
        const maxPriceParam = searchParams.get('maxPrice');
        const searchLocation = searchParams.get('location'); // Pickup
        const searchRoute = searchParams.get('route'); // Dropoff
        let query = {
            status: 'AVAILABLE'
        }; // Default to available jobs
        if (email) {
            // Find the driver
            const driver = await __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$models$2f$User$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].findOne({
                email,
                role: 'driver'
            });
            if (driver) {
                const vehicleDetails = driver.vehicleDetails || {};
                const driverCity = (vehicleDetails.coverageArea || driver.location || "").toLowerCase();
                const coverageCoords = vehicleDetails.coverageCoords; // { lat, lng }
                const driverRecoveryVehicleType = (vehicleDetails.recoveryVehicleType || "").toLowerCase();
                const driverVehicleType = (vehicleDetails.vehicleType || "").toLowerCase();
                const hasWinch = (vehicleDetails.winchAvailability || "").toLowerCase() === "yes";
                const supportedTypes = (vehicleDetails.vehicleTypesCarried || "").toLowerCase().split(',').map((s)=>s.trim()).filter(Boolean);
                if (driverRecoveryVehicleType) supportedTypes.push(driverRecoveryVehicleType);
                if (driverVehicleType) supportedTypes.push(driverVehicleType);
                // Fetch Planned Routes for this driver
                const plannedRoutes = await __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$models$2f$Route$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].find({
                    driverEmail: email
                }).lean();
                const routeLocations = plannedRoutes.map((r)=>(r.fromLocation || "").toLowerCase());
                // Initial Query: Valid available jobs or assigned jobs, excluding completed/rejected
                const candidateJobs = await __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$models$2f$Job$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].find({
                    $and: [
                        {
                            $or: [
                                {
                                    status: 'AVAILABLE'
                                },
                                {
                                    driverEmail: email
                                }
                            ]
                        },
                        {
                            status: {
                                $nin: [
                                    'COMPLETED',
                                    'REJECTED',
                                    'CANCELLED'
                                ]
                            }
                        },
                        {
                            declinedBy: {
                                $ne: email
                            }
                        } // Exclude jobs declined by this driver
                    ]
                }).sort({
                    createdAt: -1
                }).lean();
                // Filter jobs based on strict matching
                const filteredJobs = candidateJobs.filter((job)=>{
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
                        isSupported = supportedTypes.some((t)=>jobType.includes(t) || t.includes(jobType));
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
                    */ return true;
                });
                // Check if driver has uploaded documents
                const hasUploadedDocuments = driver.documents && (driver.documents.driverLicense?.frontUrl || driver.documents.insurance?.url || driver.documents.mot?.url || driver.documents.v5c?.url || driver.documents.proofOfAddress?.url || driver.documents.rightToWork?.url);
                return __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                    jobs: filteredJobs,
                    isVerified: driver.isVerified,
                    hasUploadedDocuments: !!hasUploadedDocuments
                }, {
                    status: 200
                });
            }
        }
        const jobs = await __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$models$2f$Job$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].find(query).sort({
            createdAt: -1
        });
        return __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            jobs,
            isVerified: true
        }, {
            status: 200
        });
    } catch (error) {
        console.error('Error fetching jobs:', error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            message: 'Internal Server Error'
        }, {
            status: 500
        });
    }
}
// Helper to calculate distance
function getDistanceFromLatLonInKm(lat1, lon1, lat2, lon2) {
    var R = 6371; // Radius of the earth in km
    var dLat = deg2rad(lat2 - lat1);
    var dLon = deg2rad(lon2 - lon1);
    var a = Math.sin(dLat / 2) * Math.sin(dLat / 2) + Math.cos(deg2rad(lat1)) * Math.cos(deg2rad(lat1)) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
    var c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    var d = R * c; // Distance in km
    return d;
}
function deg2rad(deg) {
    return deg * (Math.PI / 180);
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__cb1e7ccb._.js.map