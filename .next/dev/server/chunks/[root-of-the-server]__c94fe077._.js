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
            'CANCELLED'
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
        }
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
            'failed'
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
    createdAt: {
        type: Date,
        default: Date.now
    }
});
// Use standard singleton pattern to avoid OverwriteModelError
const User = __TURBOPACK__imported__module__$5b$externals$5d2f$mongoose__$5b$external$5d$__$28$mongoose$2c$__cjs$29$__["default"].models.User || __TURBOPACK__imported__module__$5b$externals$5d2f$mongoose__$5b$external$5d$__$28$mongoose$2c$__cjs$29$__["default"].model("User", UserSchema, "users");
const __TURBOPACK__default__export__ = User;
}),
"[project]/drivaq-web-app/app/api/customer/rate-driver/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "POST",
    ()=>POST
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$lib$2f$mongodb$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/lib/mongodb.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$models$2f$Job$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/models/Job.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$models$2f$User$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/models/User.ts [app-route] (ecmascript)");
;
;
;
;
async function POST(req) {
    try {
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$lib$2f$mongodb$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"])();
        const { jobId, rating, feedback } = await req.json();
        console.log(`Rating submission for Job: ${jobId}, Rating: ${rating}`);
        if (!jobId || !rating) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: "Job ID and rating are required"
            }, {
                status: 400
            });
        }
        // 1. Find the job
        const job = await __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$models$2f$Job$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].findById(jobId);
        if (!job) {
            console.error(`Job not found: ${jobId}`);
            return __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: "Job not found"
            }, {
                status: 404
            });
        }
        if (job.status !== "COMPLETED") {
            return __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: "Can only rate completed jobs"
            }, {
                status: 400
            });
        }
        // Check if already rated (allow update)
        const isUpdate = !!job.customerRating;
        const oldRating = job.customerRating || 0;
        // 2. Update the job with the new rating
        // Use updateOne to bypass full document validation (e.g. missing vehicleType on old jobs)
        await __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$models$2f$Job$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].updateOne({
            _id: job._id
        }, {
            $set: {
                customerRating: rating,
                feedback: feedback || ""
            }
        });
        // 3. Update the driver's stats
        if (job.driverEmail) {
            console.log(`Updating stats for driver: ${job.driverEmail}`);
            // Use lean() to get plain object
            const driver = await __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$models$2f$User$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].findOne({
                email: job.driverEmail
            }).lean();
            if (driver) {
                const currentStats = driver.driverStats || {
                    averageRating: 0,
                    totalReviews: 0
                };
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
                    newAvg = (currentAvg * currentCount + rating) / newCount;
                }
                // Ensure valid numbers
                newAvg = isNaN(newAvg) ? rating : newAvg;
                newCount = isNaN(newCount) ? 1 : newCount;
                console.log(`New Stats - Avg: ${newAvg}, Count: ${newCount}`);
                // Need mongoose instance for direct DB access if model is weird
                // Import mongoose to use global connection if needed, 
                // but User.collection is actually safe if User connects.
                // To be ultra safe:
                if (__TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$models$2f$User$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].db) {
                    await __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$models$2f$User$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].db.collection('users').updateOne({
                        _id: driver._id
                    }, {
                        $set: {
                            driverStats: {
                                averageRating: parseFloat(newAvg.toFixed(2)),
                                totalReviews: newCount
                            }
                        }
                    });
                } else {
                    // Fallback
                    await __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$models$2f$User$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].collection.updateOne({
                        _id: driver._id
                    }, {
                        $set: {
                            driverStats: {
                                averageRating: parseFloat(newAvg.toFixed(2)),
                                totalReviews: newCount
                            }
                        }
                    });
                }
            } else {
                console.warn(`Driver not found for email: ${job.driverEmail}`);
            }
        }
        return __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: true,
            message: "Rating submitted successfully"
        });
    } catch (error) {
        console.error("Error submitting rating:", error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: "Internal server error",
            details: error.message
        }, {
            status: 500
        });
    }
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__c94fe077._.js.map