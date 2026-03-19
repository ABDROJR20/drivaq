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
        default: 45
    },
    includedMiles: {
        type: Number,
        default: 0
    },
    pricePerMile: {
        type: Number,
        default: 2.50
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
        default: 40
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
    // Driver Settings
    driverSubscriptionPrice: {
        type: Number,
        default: 29.99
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
"[project]/drivaq-web-app/app/api/customer/booking/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "DELETE",
    ()=>DELETE,
    "GET",
    ()=>GET,
    "POST",
    ()=>POST,
    "PUT",
    ()=>PUT
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$lib$2f$mongodb$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/lib/mongodb.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$models$2f$Job$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/models/Job.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$mongoose__$5b$external$5d$__$28$mongoose$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/mongoose [external] (mongoose, cjs)"); // Added for direct collection access
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$models$2f$User$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/models/User.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$models$2f$Route$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/models/Route.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$models$2f$Notification$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/models/Notification.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$models$2f$PricingSettings$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/models/PricingSettings.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$lib$2f$events$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/lib/events.ts [app-route] (ecmascript)");
;
;
;
;
;
;
;
;
;
async function POST(req) {
    try {
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$lib$2f$mongodb$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"])();
        const body = await req.json();
        console.log("Booking POST received body:", JSON.stringify(body, null, 2));
        const { pickup, dropoff, pickupCoords, dropoffCoords, date, time, passengers, rideType, recoveryReason, hasKeys, recoveryMethod, vehicleType, vehicleColor, vehicleRegistration, groundClearance, notes, price, email, customerEmail, customerName, // New fields
        needsWinch, needsSpecLift, isMotorway, isOutOfHours, canRoll, keysAvailable, recoveryType } = body;
        // --- PRE-CALCULATE MATCHING DRIVERS ---
        // We do this matching *before* saving to set the 'nearbyDriversFound' flag correctly on the job.
        // 1. Fetch online, verified drivers
        const potentialDrivers = await __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$models$2f$User$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].find({
            role: 'driver',
            status: 'active',
            isVerified: true,
            isOnline: true
        }).select('email vehicleDetails location _id');
        // NEW: Fetch relevant planned routes for these drivers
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
        let nearbyDrivers = [];
        let cityDrivers = [];
        const jobLat = pickupCoords?.lat;
        const jobLng = pickupCoords?.lng;
        // Extract matching tokens
        const pickupStr = (pickup || "").toLowerCase();
        const requiredVehicleType = (vehicleType || "car").toLowerCase();
        console.log(`[Matching] Job Pickup: "${pickupStr}", Vehicle: "${requiredVehicleType}"`);
        // 2. Filter drivers
        for (const driver of potentialDrivers){
            const vDetails = driver.vehicleDetails || {};
            // A. Vehicle Capability Match
            // Driver specifies what they carry in `vehicleTypesCarried` (e.g. "Cars, Vans, 4x4")
            const dTypesCarried = (vDetails.vehicleTypesCarried || "").toLowerCase();
            const dRecoveryType = (vDetails.recoveryVehicleType || "").toLowerCase();
            // Match if matches carried types list OR is a generic match
            // We do a loose check: if driver carries 'car', and job is 'car', it matches.
            const isVehicleMatch = dTypesCarried.includes(requiredVehicleType) || dRecoveryType.includes(requiredVehicleType) || requiredVehicleType === 'car' && dTypesCarried.includes('car');
            if (!isVehicleMatch) {
                continue;
            }
            // B. Geolocation Match (Primary: 15km Radius)
            let isLocationMatch = false;
            if (jobLat && jobLng && vDetails.coverageCoords?.lat && vDetails.coverageCoords?.lng) {
                const dist = getDistanceFromLatLonInKm(jobLat, jobLng, vDetails.coverageCoords.lat, vDetails.coverageCoords.lng);
                if (dist <= 15) {
                    isLocationMatch = true;
                }
            }
            // C. Text-based Location Match (Fallback & City Wide)
            // If lat/lng failing, we check text.
            // We check BOTH specific Coverage Area AND general Driver Location (Home City)
            // This ensures if a driver sets "Piccadilly" but lives in "Manchester", they still get "Manchester" jobs if the match allows.
            if (!isLocationMatch) {
                const dCoverage = (vDetails.coverageArea || "").toLowerCase();
                const dHomeBase = (driver.location || "").toLowerCase(); // Typically "City, UK"
                // Check Coverage Area Match
                if (dCoverage && (pickupStr.includes(dCoverage) || dCoverage.includes(pickupStr))) {
                    isLocationMatch = true;
                } else if (dHomeBase && (pickupStr.includes(dHomeBase) || dHomeBase.includes(pickupStr))) {
                    isLocationMatch = true;
                } else {
                    const dRoutes = driverRoutesMap[driver.email] || [];
                    for (const route of dRoutes){
                        // 1. Check Date (Simple string comparison of YYYY-MM-DD)
                        if (date && route.startDate) {
                            const jobDateStr = date; // e.g. "2024-12-25"
                            const routeDateStr = new Date(route.startDate).toISOString().split('T')[0];
                            if (jobDateStr !== routeDateStr) continue;
                        }
                        // 2. Check Location (From or To)
                        const rFrom = (route.fromLocation || "").toLowerCase();
                        const rTo = (route.toLocation || "").toLowerCase();
                        // Check if pickup is in From or To (or vice versa)
                        if (rFrom && pickupStr.includes(rFrom) || rTo && pickupStr.includes(rTo)) {
                            isLocationMatch = true;
                            console.log(`[Matching] Driver ${driver.email} matched via Planned Route: ${rFrom} -> ${rTo}`);
                            break;
                        }
                    }
                }
            }
            if (isLocationMatch) {
                nearbyDrivers.push(driver);
            }
        }
        const nearbyDriversFound = nearbyDrivers.length > 0;
        const targetDrivers = nearbyDrivers; // We now treat "nearby" as the main pool including text matches
        console.log(`[Matching] nearbyDriversFound: ${nearbyDriversFound}. Target Count: ${targetDrivers.length}`);
        // Use direct database access to bypass potentially stale Mongoose schema cache
        const db = __TURBOPACK__imported__module__$5b$externals$5d2f$mongoose__$5b$external$5d$__$28$mongoose$2c$__cjs$29$__["default"].connection.db;
        if (!db) {
            throw new Error('Database connection is not fully established');
        }
        const collection = db.collection('jobs');
        // Fetch current pricing settings
        const pricing = await __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$models$2f$PricingSettings$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].findOne({});
        const newJobDoc = {
            title: `Recovery: ${vehicleType || "Vehicle"} - ${recoveryReason || "General"}`,
            company: customerName || "Customer Booking",
            distance: body.distance || "0 miles",
            time: time || "ASAP",
            rating: "N/A",
            pickup: pickup || "Unknown Location",
            dropoff: dropoff || "Unknown Location",
            pickupCoords: pickupCoords || null,
            dropoffCoords: dropoffCoords || null,
            date: date,
            price: price || "75.00",
            applicants: 0,
            vehicleType: vehicleType || "sedan",
            vehicleColor: vehicleColor || "unknown",
            vehicleRegistration: vehicleRegistration || "unknown",
            recoveryMethod: recoveryMethod || "Winching",
            // New fields
            needsWinch: needsWinch || "no",
            needsSpecLift: needsSpecLift || "no",
            isMotorway: isMotorway || "no",
            isOutOfHours: isOutOfHours || "no",
            canRoll: canRoll || "yes",
            keysAvailable: keysAvailable || "yes",
            recoveryType: recoveryType || "Breakdown",
            groundClearance: groundClearance || "",
            notes: notes || "",
            status: 'AVAILABLE',
            customerName: customerName || "Unknown Customer",
            customerEmail: customerEmail || email || "unknown@example.com",
            // Matching Status
            nearbyDriversFound: nearbyDriversFound,
            // Commission and Pricing Snapshot
            commissionRate: pricing?.commissionPercentage || 10,
            pricingSnapshot: {
                basePrice: pricing?.basePrice || 45,
                pricePerMile: pricing?.pricePerMile || 2.50,
                winch: pricing?.winch || 50,
                specLift: pricing?.specLift || 50,
                noKeys: pricing?.noKeys || 30,
                nonRolling: pricing?.nonRolling || 30,
                motorway: pricing?.motorway || 40,
                outOfHours: pricing?.outOfHoursPrice || 40 // Note: field name in settings model is outOfHoursPrice? No, let's check
            },
            createdAt: new Date(),
            updatedAt: new Date(),
            __v: 0
        };
        const result = await collection.insertOne(newJobDoc);
        // Return the inserted doc
        const savedJob = {
            ...newJobDoc,
            _id: result.insertedId
        };
        // Send confirmation to customer
        const recipientEmail = customerEmail || email;
        if (recipientEmail) {
            const customer = await __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$models$2f$User$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].findOne({
                email: recipientEmail
            });
            if (customer) {
                const newNotification = await __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$models$2f$Notification$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].create({
                    title: 'Job Request Submitted',
                    message: `Your booking for vehicle recovery (${vehicleType}) has been confirmed. Identifying nearby drivers...`,
                    recipientRole: 'customer',
                    recipientId: customer._id,
                    type: 'job_confirmed',
                    metadata: {
                        jobId: savedJob._id,
                        status: 'AVAILABLE',
                        recipientEmail: recipientEmail
                    }
                });
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$lib$2f$events$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["emitNotification"])(newNotification);
            }
        }
        // --- Notify Matching Drivers ---
        try {
            if (targetDrivers.length > 0) {
                for (const driver of targetDrivers){
                    const driverNotification = await __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$models$2f$Notification$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].create({
                        title: 'New Job Available!',
                        message: `A new ${vehicleType} recovery job is available ${nearbyDriversFound ? 'in your area' : 'near ' + (pickup || "location")}.`,
                        recipientId: driver._id,
                        type: 'new_job',
                        metadata: {
                            jobId: savedJob._id,
                            pickup: pickup,
                            price: price,
                            vehicleType: vehicleType,
                            recipientEmail: driver.email
                        }
                    });
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$lib$2f$events$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["emitNotification"])(driverNotification);
                    // --- EMAIL NOTIFICATION: New Job (Backup for Offline) ---
                    // We send to all matched drivers to ensure coverage
                    if (driver.email) {
                        try {
                            const { sendEmail, EMAIL_TEMPLATES } = await __turbopack_context__.A("[project]/drivaq-web-app/lib/email.ts [app-route] (ecmascript, async loader)");
                            await sendEmail({
                                to: driver.email,
                                subject: 'Drivaq - New Job Opportunity',
                                html: EMAIL_TEMPLATES.newJobAvailable({
                                    pickup: pickup || "Unknown Location",
                                    vehicleType: vehicleType || "Vehicle",
                                    price: price || "TBD"
                                })
                            });
                        } catch (emailErr) {
                            console.error(`[Matching] Failed to email driver ${driver.email}:`, emailErr);
                        }
                    }
                    console.log(`[Matching] Notification sent to driver: ${driver.email}`);
                }
            } else {
                console.log("[Matching] No drivers found (neither nearby nor city).");
            }
        } catch (matchError) {
            console.error('[Matching] Error notifying matching drivers:', matchError);
        }
        // --- Notify Admins: New Job Created ---
        try {
            const adminNotification = await __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$models$2f$Notification$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].create({
                title: 'New Job Created',
                message: `A new recovery job (${vehicleType}) has been created by ${customerName || customerEmail}.`,
                recipientRole: 'admin',
                type: 'new_job_admin',
                metadata: {
                    jobId: savedJob._id,
                    customerName,
                    customerEmail,
                    pickup
                }
            });
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$lib$2f$events$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["emitNotification"])(adminNotification);
            console.log(`[Admin] Notification sent for new job: ${savedJob._id}`);
        } catch (adminNotifError) {
            console.error('[Admin] Error notifying admins of new job:', adminNotifError);
        }
        return __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            message: 'Job created successfully',
            job: savedJob
        }, {
            status: 201
        });
    } catch (error) {
        console.error('Error creating job:', error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            message: error.message || 'Internal Server Error'
        }, {
            status: 500
        });
    }
}
async function GET(req) {
    try {
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$lib$2f$mongodb$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"])();
        const { searchParams } = new URL(req.url);
        const email = searchParams.get('email');
        if (!email) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                message: 'Email is required'
            }, {
                status: 400
            });
        }
        // Find all active jobs sorted by most recent
        console.log(`Searching for active jobs for: ${email}`);
        // Use lean() to get plain JS object, bypassing schema cache missing fields
        const activeJobs = await __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$models$2f$Job$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].find({
            customerEmail: email,
            status: {
                $in: [
                    'AVAILABLE',
                    'ACCEPTED',
                    'IN_PROGRESS'
                ]
            }
        }).sort({
            createdAt: -1
        }).lean();
        console.log(`Found ${activeJobs.length} active jobs.`);
        // Enrich with driver names
        const enrichedJobs = await Promise.all(activeJobs.map(async (job)=>{
            if (job.driverEmail) {
                const driver = await __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$models$2f$User$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].findOne({
                    email: job.driverEmail,
                    role: 'driver'
                }).select('name driverStats').lean();
                return {
                    ...job,
                    driverName: driver?.name || 'Waiting for driver...',
                    driverRating: driver?.driverStats?.averageRating || 0
                };
            }
            return {
                ...job,
                driverName: undefined
            }; // Leave undefined if no driver yet (AVAILABLE)
        }));
        return __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            jobs: enrichedJobs
        }, {
            status: 200
        });
    } catch (error) {
        console.error('Error fetching active job:', error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            message: 'Internal Server Error'
        }, {
            status: 500
        });
    }
}
async function DELETE(req) {
    try {
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$lib$2f$mongodb$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"])();
        const { searchParams } = new URL(req.url);
        const jobId = searchParams.get('jobId');
        if (!jobId) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                message: 'Job ID is required'
            }, {
                status: 400
            });
        }
        // Soft delete: Update status to CANCELLED instead of removing record
        const deletedJob = await __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$models$2f$Job$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].findByIdAndUpdate(jobId, {
            $set: {
                status: 'CANCELLED',
                updatedAt: new Date()
            }
        }, {
            new: true
        });
        if (!deletedJob) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                message: 'Job not found'
            }, {
                status: 404
            });
        }
        // Notify Admins: Job Cancelled
        try {
            const adminNotification = await __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$models$2f$Notification$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].create({
                title: 'Job Cancelled',
                message: `Recovery job ${jobId} (${deletedJob.vehicleType || "Vehicle"}) has been cancelled by the customer.`,
                recipientRole: 'admin',
                type: 'job_cancelled_admin',
                metadata: {
                    jobId: jobId,
                    customerEmail: deletedJob.customerEmail,
                    pickup: deletedJob.pickup
                }
            });
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$lib$2f$events$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["emitNotification"])(adminNotification);
            console.log(`[Admin] Notification sent for cancelled job: ${jobId}`);
            // --- EMAIL NOTIFICATION: Notify Driver of Cancellation ---
            if (deletedJob.driverEmail) {
                try {
                    const { sendEmail, EMAIL_TEMPLATES } = await __turbopack_context__.A("[project]/drivaq-web-app/lib/email.ts [app-route] (ecmascript, async loader)");
                    await sendEmail({
                        to: deletedJob.driverEmail,
                        subject: 'Drivaq - Job Cancelled',
                        html: EMAIL_TEMPLATES.jobCancelledDriver(deletedJob)
                    });
                    // Also send in-app notification to driver
                    // Also send in-app notification to driver
                    const driverUser = await __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$models$2f$User$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].findOne({
                        email: deletedJob.driverEmail
                    });
                    if (driverUser) {
                        const driverNotif = await __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$models$2f$Notification$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].create({
                            title: 'Job Cancelled',
                            message: `Job ${jobId} has been cancelled by the customer.`,
                            recipientId: driverUser._id,
                            type: 'job_cancelled',
                            metadata: {
                                jobId: jobId,
                                status: 'CANCELLED'
                            }
                        });
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$lib$2f$events$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["emitNotification"])(driverNotif);
                    }
                } catch (emailErr) {
                    console.error('[Cancellation] Failed to email driver:', emailErr);
                }
            }
        } catch (adminNotifError) {
            console.error('[Admin] Error notifying admins of cancellation:', adminNotifError);
        }
        return __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            message: 'Job cancelled successfully'
        }, {
            status: 200
        });
    } catch (error) {
        console.error('Error cancelling job:', error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            message: 'Internal Server Error'
        }, {
            status: 500
        });
    }
}
async function PUT(req) {
    try {
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$lib$2f$mongodb$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"])();
        const body = await req.json();
        const { jobId, ...updateData } = body;
        if (!jobId) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                message: 'Job ID is required'
            }, {
                status: 400
            });
        }
        const job = await __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$models$2f$Job$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].findById(jobId);
        if (!job) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                message: 'Job not found'
            }, {
                status: 404
            });
        }
        if (job.status === 'IN_PROGRESS' || job.status === 'COMPLETED') {
            return __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                message: 'Cannot edit an active or completed job.'
            }, {
                status: 403
            });
        }
        // Update title if vehicle/reason changed
        if (updateData.vehicleType || updateData.recoveryReason) {
            updateData.title = `Recovery: ${updateData.vehicleType || job.vehicleType} - ${updateData.recoveryReason || job.recoveryReason}`;
        }
        // Reset driver assignment to allow re-matching
        // If the edit changes location/time, the previous driver might not be suitable or interested
        // So we effectively "re-open" the job to the pool
        updateData.driverEmail = null;
        updateData.status = 'AVAILABLE'; // Ensure it's available
        updateData.updatedAt = new Date();
        const updatedJob = await __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$models$2f$Job$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].findByIdAndUpdate(jobId, {
            $set: updateData
        }, {
            new: true
        });
        return __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            message: 'Job updated successfully',
            job: updatedJob
        }, {
            status: 200
        });
    } catch (error) {
        console.error('Error updating job:', error);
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

//# sourceMappingURL=%5Broot-of-the-server%5D__9b59357d._.js.map