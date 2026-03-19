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
"[project]/drivaq-web-app/models/Notification.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$mongoose__$5b$external$5d$__$28$mongoose$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/mongoose [external] (mongoose, cjs)");
;
const NotificationSchema = new __TURBOPACK__imported__module__$5b$externals$5d2f$mongoose__$5b$external$5d$__$28$mongoose$2c$__cjs$29$__["Schema"]({
    title: {
        type: String,
        required: true
    },
    message: {
        type: String,
        required: true
    },
    recipientRole: {
        type: String,
        enum: [
            'admin',
            'driver',
            'customer'
        ]
    },
    recipientId: {
        type: __TURBOPACK__imported__module__$5b$externals$5d2f$mongoose__$5b$external$5d$__$28$mongoose$2c$__cjs$29$__["default"].Schema.Types.ObjectId,
        ref: 'User'
    },
    type: {
        type: String,
        default: 'system'
    },
    read: {
        type: Boolean,
        default: false
    },
    metadata: {
        type: __TURBOPACK__imported__module__$5b$externals$5d2f$mongoose__$5b$external$5d$__$28$mongoose$2c$__cjs$29$__["Schema"].Types.Mixed
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});
const Notification = __TURBOPACK__imported__module__$5b$externals$5d2f$mongoose__$5b$external$5d$__$28$mongoose$2c$__cjs$29$__["models"].Notification || (0, __TURBOPACK__imported__module__$5b$externals$5d2f$mongoose__$5b$external$5d$__$28$mongoose$2c$__cjs$29$__["model"])('Notification', NotificationSchema);
const __TURBOPACK__default__export__ = Notification;
}),
"[project]/drivaq-web-app/models/PricingSettings.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$mongoose__$5b$external$5d$__$28$mongoose$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/mongoose [external] (mongoose, cjs)");
;
const PricingSettingsSchema = new __TURBOPACK__imported__module__$5b$externals$5d2f$mongoose__$5b$external$5d$__$28$mongoose$2c$__cjs$29$__["Schema"]({
    // Base Rates
    basePrice: {
        type: Number,
        default: 60
    },
    includedMiles: {
        type: Number,
        default: 6
    },
    pricePerMile: {
        type: Number,
        default: 1.75
    },
    // Commission
    commissionPercentage: {
        type: Number,
        default: 15
    },
    // Return Load
    returnLoadDiscountEnabled: {
        type: Boolean,
        default: true
    },
    returnLoadDiscountPercentage: {
        type: Number,
        default: 20
    },
    // Surcharges
    outOfHoursEnabled: {
        type: Boolean,
        default: true
    },
    outOfHoursPrice: {
        type: Number,
        default: 50
    },
    severeWeatherEnabled: {
        type: Boolean,
        default: false
    },
    severeWeatherPrice: {
        type: Number,
        default: 30
    },
    // Add-on services (Fixed schema for core logic compatibility)
    winch: {
        type: Number,
        default: 50
    },
    specLift: {
        type: Number,
        default: 50
    },
    noKeys: {
        type: Number,
        default: 30
    },
    nonRolling: {
        type: Number,
        default: 30
    },
    motorway: {
        type: Number,
        default: 40
    },
    // Dynamic Add-ons
    customAddons: [
        {
            name: {
                type: String,
                required: true
            },
            price: {
                type: Number,
                required: true
            },
            enabled: {
                type: Boolean,
                default: true
            }
        }
    ],
    // Driver Settings
    driverSubscriptionPrice: {
        type: Number,
        default: 0
    },
    driverSubscriptionPriceId: {
        type: String
    }
}, {
    timestamps: true
});
const PricingSettings = __TURBOPACK__imported__module__$5b$externals$5d2f$mongoose__$5b$external$5d$__$28$mongoose$2c$__cjs$29$__["models"].PricingSettings || (0, __TURBOPACK__imported__module__$5b$externals$5d2f$mongoose__$5b$external$5d$__$28$mongoose$2c$__cjs$29$__["model"])('PricingSettings', PricingSettingsSchema);
const __TURBOPACK__default__export__ = PricingSettings;
}),
"[externals]/events [external] (events, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("events", () => require("events"));

module.exports = mod;
}),
"[project]/drivaq-web-app/lib/events.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "NOTIFICATION_EVENT",
    ()=>NOTIFICATION_EVENT,
    "emitNotification",
    ()=>emitNotification,
    "notificationEmitter",
    ()=>notificationEmitter
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$events__$5b$external$5d$__$28$events$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/events [external] (events, cjs)");
;
const EMITTER_KEY = Symbol.for('drivaq.notificationEmitter');
if (!/*TURBOPACK member replacement*/ __turbopack_context__.g[EMITTER_KEY]) {
    const emitter = new __TURBOPACK__imported__module__$5b$externals$5d2f$events__$5b$external$5d$__$28$events$2c$__cjs$29$__["EventEmitter"]();
    emitter.setMaxListeners(100);
    /*TURBOPACK member replacement*/ __turbopack_context__.g[EMITTER_KEY] = emitter;
    console.log('[EventBus] Global Notification Emitter Initialized');
}
const notificationEmitter = /*TURBOPACK member replacement*/ __turbopack_context__.g[EMITTER_KEY];
const NOTIFICATION_EVENT = 'notification';
const emitNotification = (notification)=>{
    // Convert Mongoose document to plain object if needed
    const plainNotification = notification.toObject ? notification.toObject() : notification;
    const title = plainNotification.title || 'Notification';
    const recipientId = plainNotification.recipientId?.toString() || 'unknown';
    console.log(`[EventBus] EMITTING: "${title}" for recipient: ${recipientId}`);
    notificationEmitter.emit(NOTIFICATION_EVENT, plainNotification);
};
}),
"[externals]/crypto [external] (crypto, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("crypto", () => require("crypto"));

module.exports = mod;
}),
"[externals]/http [external] (http, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("http", () => require("http"));

module.exports = mod;
}),
"[externals]/https [external] (https, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("https", () => require("https"));

module.exports = mod;
}),
"[externals]/util [external] (util, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("util", () => require("util"));

module.exports = mod;
}),
"[externals]/child_process [external] (child_process, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("child_process", () => require("child_process"));

module.exports = mod;
}),
"[project]/drivaq-web-app/lib/stripe.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "stripe",
    ()=>stripe
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$stripe$2f$esm$2f$stripe$2e$esm$2e$node$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/node_modules/stripe/esm/stripe.esm.node.js [app-route] (ecmascript)");
;
if (!process.env.STRIPE_SECRET_KEY) {
    throw new Error('STRIPE_SECRET_KEY is missing');
}
const stripe = new __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$stripe$2f$esm$2f$stripe$2e$esm$2e$node$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"](process.env.STRIPE_SECRET_KEY, {
    apiVersion: '2025-12-15.clover',
    typescript: true
});
}),
"[project]/drivaq-web-app/app/api/driver/jobs/[id]/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "OPTIONS",
    ()=>OPTIONS,
    "PUT",
    ()=>PUT,
    "dynamic",
    ()=>dynamic
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$lib$2f$mongodb$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/lib/mongodb.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$models$2f$Job$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/models/Job.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$models$2f$User$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/models/User.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$models$2f$Notification$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/models/Notification.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$models$2f$PricingSettings$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/models/PricingSettings.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$mongoose__$5b$external$5d$__$28$mongoose$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/mongoose [external] (mongoose, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$lib$2f$events$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/lib/events.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$lib$2f$stripe$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/lib/stripe.ts [app-route] (ecmascript)");
;
;
;
;
;
;
;
;
;
const dynamic = 'force-dynamic';
async function PUT(req, { params }) {
    try {
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$lib$2f$mongodb$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"])();
        // Await params for Next.js 15+
        const { id } = await params;
        if (!__TURBOPACK__imported__module__$5b$externals$5d2f$mongoose__$5b$external$5d$__$28$mongoose$2c$__cjs$29$__["default"].Types.ObjectId.isValid(id)) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                message: 'Invalid Job ID'
            }, {
                status: 400
            });
        }
        const body = await req.json().catch(()=>null);
        if (!body) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                message: 'Missing or invalid request body'
            }, {
                status: 400
            });
        }
        const { action, driverEmail } = body;
        const job = await __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$models$2f$Job$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].findById(id);
        if (!job) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                message: 'Job not found'
            }, {
                status: 404
            });
        }
        console.log(action, 'action');
        let nextStatus = '';
        let notificationTitle = '';
        let notificationMessage = '';
        let notificationType = 'job_update';
        const metadata = {
            jobId: job._id,
            driverEmail: job.driverEmail
        };
        switch(action){
            case 'accept':
                if (job.status !== 'AVAILABLE') {
                    return __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                        message: 'Job is no longer available'
                    }, {
                        status: 409
                    });
                }
                if (!driverEmail) {
                    return __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                        message: 'Driver email is required to accept job'
                    }, {
                        status: 400
                    });
                }
                job.status = 'ACCEPTED';
                job.driverEmail = driverEmail;
                nextStatus = 'ACCEPTED';
                notificationTitle = 'Driver Assigned';
                notificationMessage = `Your driver has been assigned and will be starting shortly.`;
                break;
            case 'en_route':
                job.status = 'EN_ROUTE';
                nextStatus = 'EN_ROUTE';
                notificationTitle = 'Driver En Route';
                notificationMessage = `Your driver is now on the way.`;
                metadata.liveTracking = true;
                break;
            case 'arrived':
                job.status = 'ARRIVED';
                nextStatus = 'ARRIVED';
                notificationTitle = 'Driver Arrived';
                notificationMessage = `Your driver has arrived at the pickup location.`;
                break;
            case 'start_recovery':
                job.status = 'IN_PROGRESS';
                nextStatus = 'IN_PROGRESS';
                notificationTitle = 'Vehicle Loaded';
                notificationMessage = `The vehicle has been loaded and recovery has started.`;
                break;
            case 'complete':
                if (job.status !== 'ACCEPTED' && job.status !== 'IN_PROGRESS' && job.status !== 'ARRIVED' && job.status !== 'EN_ROUTE') {
                    return __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                        message: 'Job cannot be completed in current status'
                    }, {
                        status: 400
                    });
                }
                job.status = 'COMPLETED';
                nextStatus = 'COMPLETED';
                notificationTitle = 'Job Completed';
                notificationMessage = `Your vehicle recovery has been successfully completed. Thank you!`;
                // Automated Payout Logic
                console.log(`[Payout] Processing for job ${job._id}. Status: ${job.status}, Payment: ${job.paymentStatus}, Payout: ${job.payoutStatus}`);
                if (job.paymentStatus === 'paid' && job.payoutStatus !== 'paid') {
                    try {
                        // Refresh payout amount if missing
                        if (!job.driverPayoutAmount || job.driverPayoutAmount <= 0) {
                            const settings = await __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$models$2f$PricingSettings$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].findOne();
                            const commissionPerc = settings?.commissionPercentage || 10;
                            const jobPrice = parseFloat(job.price) || 0;
                            job.commissionAmount = jobPrice * commissionPerc / 100;
                            job.driverPayoutAmount = jobPrice - job.commissionAmount;
                            console.log(`[Payout] Re-calculated driver payout: £${job.driverPayoutAmount} for job ${job._id}`);
                        }
                        if (job.driverPayoutAmount > 0) {
                            const driver = await __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$models$2f$User$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].findOne({
                                email: {
                                    $regex: new RegExp(`^${job.driverEmail}$`, 'i')
                                },
                                role: 'driver'
                            });
                            if (driver?.stripeConnectedAccountId) {
                                const transfer = await __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$lib$2f$stripe$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["stripe"].transfers.create({
                                    amount: Math.round(job.driverPayoutAmount * 100),
                                    currency: 'gbp',
                                    destination: driver.stripeConnectedAccountId,
                                    description: `Payout for Job ${job._id}`,
                                    metadata: {
                                        jobId: job._id.toString()
                                    }
                                });
                                job.payoutStatus = 'paid';
                                console.log(`[Stripe] Transfer successful: ${transfer.id} for job ${job._id}`);
                            } else {
                                console.warn(`[Stripe] Driver ${job.driverEmail} has no connected account. Payout pending manual intervention.`);
                            }
                        } else {
                            console.warn(`[Payout] Driver payout amount is 0 or less for job ${job._id}`);
                        }
                    } catch (payoutErr) {
                        console.error('[Stripe] Automated payout failed:', payoutErr);
                    }
                } else {
                    console.log(`[Payout] Conditions not met: paymentStatus=${job.paymentStatus}, payoutStatus=${job.payoutStatus}`);
                }
                break;
            case 'cancel':
                job.status = 'CANCELLED';
                nextStatus = 'CANCELLED';
                notificationTitle = 'Job Cancelled';
                notificationType = 'job_cancelled';
                notificationMessage = `Your job has been cancelled by the driver. Please contact support if you need assistance.`;
                break;
            case 'update_price':
                const { price } = body;
                if (!price) return __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                    message: 'Price is required'
                }, {
                    status: 400
                });
                job.price = price;
                nextStatus = job.status;
                notificationTitle = 'Price Updated';
                notificationType = 'price_update';
                notificationMessage = `The job price has been updated to £${price} due to extra mileage/time.`;
                metadata.newPrice = price;
                break;
            case 'decline':
                if (!driverEmail) {
                    return __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                        message: 'Driver email is required to decline job'
                    }, {
                        status: 400
                    });
                }
                job.declinedBy = job.declinedBy || [];
                if (!job.declinedBy.includes(driverEmail)) {
                    job.declinedBy.push(driverEmail);
                }
                nextStatus = job.status; // Status doesn't change globally
                break;
            default:
                return __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                    message: 'Invalid action provided'
                }, {
                    status: 400
                });
        }
        await job.save({
            validateBeforeSave: false
        });
        console.log(`[Job Update] Job ${id} saved with status: ${job.status}`);
        // Create and send notification if it's a status update
        if (notificationTitle) {
            // Customer Notification
            if (job.customerEmail) {
                console.log(`[Job Update] Finding customer with email: ${job.customerEmail}`);
                const customer = await __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$models$2f$User$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].findOne({
                    email: job.customerEmail
                });
                if (customer) {
                    console.log(`[Job Update] Found customer: ${customer._id}. Creating notification...`);
                    const newNotification = await __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$models$2f$Notification$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].create({
                        title: notificationTitle,
                        message: notificationMessage,
                        recipientRole: 'customer',
                        recipientId: customer._id,
                        type: notificationType,
                        metadata: {
                            ...metadata,
                            status: nextStatus,
                            recipientEmail: job.customerEmail // Fallback for socket room
                        }
                    });
                    console.log(`[Job Update] Notification created: ${newNotification._id}. Emitting event...`);
                    // Use helper to emit with standard logging
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$lib$2f$events$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["emitNotification"])(newNotification);
                    console.log(`[Job Update] Event emitted to notificationEmitter.`);
                } else {
                    console.error(`[Job Update] ERROR: Customer not found for email: ${job.customerEmail}`);
                }
            } else {
                console.warn(`[Job Update] WARNING: Job ${job._id} has no customerEmail, notification skipped.`);
            }
            // --- Admin Notification for Cancellation ---
            if (action === 'cancel') {
                try {
                    const adminNotification = await __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$models$2f$Notification$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].create({
                        title: 'Job Cancelled by Driver',
                        message: `Recovery job ${id} has been cancelled by the driver (${job.driverEmail}).`,
                        recipientRole: 'admin',
                        type: 'job_cancelled_admin',
                        metadata: {
                            jobId: id,
                            driverEmail: job.driverEmail,
                            customerEmail: job.customerEmail
                        }
                    });
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$lib$2f$events$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["emitNotification"])(adminNotification);
                    console.log(`[Admin] Notification sent for driver cancellation: ${id}`);
                } catch (adminNotifError) {
                    console.error('[Admin] Error notifying admins of driver cancellation:', adminNotifError);
                }
            }
        }
        // --- Broadcast Job Taken/Status Change to All Drivers ---
        // This ensures the job board updates in real-time for other drivers
        if (action === 'accept') {
            try {
                // We create a "silent" notification mainly for data syncing
                // or we could show a toast "A job was just taken"
                // For now, type 'job_taken' will be handled by frontend to remove from list
                const jobTakenNotif = {
                    title: 'Job Taken',
                    message: `Job ${id} has been accepted by another driver.`,
                    recipientRole: 'driver',
                    type: 'job_taken',
                    metadata: {
                        jobId: id,
                        status: 'ACCEPTED'
                    }
                };
                // Note: We don't save this to DB necessarily if it's ephemeral, 
                // but emitNotification expects a document or object. 
                // If we want it to persist, we use Notification.create.
                // For high-volume updates, persistence might be spammy. 
                // However, the current signature usually takes a Mongoose doc.
                // Let's create it to be safe and consistent with architecture.
                await __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$models$2f$Notification$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].create(jobTakenNotif).then((n)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$lib$2f$events$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["emitNotification"])(n));
                console.log(`[Broadcast] Job ${id} taken - broadcast sent to drivers.`);
            } catch (broadcastError) {
                console.error('[Broadcast] Error broadcasting job taken:', broadcastError);
            }
        }
        // --- EMAIL NOTIFICATIONS: Driver Actions ---
        if (job.customerEmail) {
            try {
                const { sendEmail, EMAIL_TEMPLATES } = await __turbopack_context__.A("[project]/drivaq-web-app/lib/email.ts [app-route] (ecmascript, async loader)");
                if (action === 'accept') {
                    await sendEmail({
                        to: job.customerEmail,
                        subject: 'Drivaq - Driver On The Way',
                        html: EMAIL_TEMPLATES.driverAssigned(job, job.driverName || 'A driver')
                    });
                } else if (action === 'complete') {
                    await sendEmail({
                        to: job.customerEmail,
                        subject: 'Drivaq - Ride Completed',
                        html: EMAIL_TEMPLATES.jobCompleted(job)
                    });
                } else if (action === 'cancel') {
                    // Send cancellation email to customer
                    await sendEmail({
                        to: job.customerEmail,
                        subject: 'Drivaq - Booking Cancelled',
                        html: EMAIL_TEMPLATES.jobCancelled(job)
                    });
                }
            } catch (emailErr) {
                console.error(`[Email] Failed to send email for action ${action}:`, emailErr);
            }
        }
        return __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            message: `Job updated to ${job.status}`,
            job
        }, {
            status: 200
        });
    } catch (error) {
        console.error('Error updating job:', error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            message: error.message || 'Internal Server Error'
        }, {
            status: 500
        });
    }
}
async function OPTIONS() {
    return __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({}, {
        status: 200
    });
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__8674e359._.js.map