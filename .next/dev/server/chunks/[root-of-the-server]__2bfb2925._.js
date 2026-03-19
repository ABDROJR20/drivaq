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
"[project]/drivaq-web-app/models/DriverDocument.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$mongoose__$5b$external$5d$__$28$mongoose$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/mongoose [external] (mongoose, cjs)");
;
const DriverDocumentSchema = new __TURBOPACK__imported__module__$5b$externals$5d2f$mongoose__$5b$external$5d$__$28$mongoose$2c$__cjs$29$__["default"].Schema({
    driverEmail: {
        type: String,
        required: true
    },
    type: {
        type: String,
        required: true
    },
    data: {
        type: String,
        required: true
    },
    mimeType: {
        type: String,
        required: true
    },
    filename: String,
    updatedAt: {
        type: Date,
        default: Date.now
    }
});
const __TURBOPACK__default__export__ = __TURBOPACK__imported__module__$5b$externals$5d2f$mongoose__$5b$external$5d$__$28$mongoose$2c$__cjs$29$__["default"].models.DriverDocument || __TURBOPACK__imported__module__$5b$externals$5d2f$mongoose__$5b$external$5d$__$28$mongoose$2c$__cjs$29$__["default"].model('DriverDocument', DriverDocumentSchema);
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
"[project]/drivaq-web-app/app/api/driver/documents/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "POST",
    ()=>POST
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$lib$2f$mongodb$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/lib/mongodb.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$models$2f$User$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/models/User.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$models$2f$DriverDocument$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/models/DriverDocument.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$models$2f$Notification$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/models/Notification.ts [app-route] (ecmascript)");
;
;
;
;
;
async function POST(req) {
    try {
        const formData = await req.formData();
        const action = formData.get('action'); // 'upload' or 'check_expiry'
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$lib$2f$mongodb$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"])();
        // --- NEW: Check Expiry Action ---
        if (action === 'check_expiry') {
            const email = formData.get('email');
            if (!email) return __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                message: 'Email required'
            }, {
                status: 400
            });
            const user = await __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$models$2f$User$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].findOne({
                email,
                role: 'driver'
            });
            if (!user) return __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                message: 'User not found'
            }, {
                status: 404
            });
            const now = new Date();
            const updates = [];
            // Check Driver License
            if (user.documents?.driverLicense?.expiryDate) {
                const expiry = new Date(user.documents.driverLicense.expiryDate);
                if (expiry < now && user.documents.driverLicense.status !== 'rejected') {
                    const exists = await __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$models$2f$Notification$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].findOne({
                        recipientId: user._id,
                        type: 'document_expiry',
                        'metadata.document': 'driverLicense',
                        createdAt: {
                            $gt: new Date(Date.now() - 24 * 60 * 60 * 1000)
                        } // 1 day cooldown
                    });
                    if (!exists) {
                        await __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$models$2f$Notification$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].create({
                            title: 'Document Expired',
                            message: 'Your Driver License has expired. Please upload a new one to continue using the platform.',
                            recipientRole: 'driver',
                            recipientId: user._id,
                            type: 'document_expiry',
                            metadata: {
                                document: 'driverLicense'
                            }
                        });
                        // Notify Admin too
                        await __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$models$2f$Notification$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].create({
                            title: 'Driver Document Expired',
                            message: `Driver ${user.name}'s license has expired.`,
                            recipientRole: 'admin',
                            type: 'document_expiry',
                            metadata: {
                                driverId: user._id,
                                driverName: user.name
                            }
                        });
                        updates.push('driverLicense expired');
                    }
                }
            }
            return __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                message: 'Expiry check complete',
                updates
            }, {
                status: 200
            });
        }
        // --- Standard Upload Logic ---
        const file = formData.get('file');
        const email = formData.get('email');
        const documentType = formData.get('documentType');
        const expiryDate = formData.get('expiryDate');
        if (!email || !documentType) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                message: 'Email and document type are required'
            }, {
                status: 400
            });
        }
        const user = await __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$models$2f$User$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].findOne({
            email
        });
        if (!user) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                message: 'User not found'
            }, {
                status: 404
            });
        }
        let isUpdate = false;
        let previousStatus = 'pending';
        // Helper to get formatted document name
        const getDocName = (type)=>{
            if (type.includes('driverLicense')) return 'Driving License';
            if (type === 'insurance') return 'Insurance';
            if (type === 'mot') return 'MOT';
            if (type === 'v5c') return 'V5C Logbook';
            if (type === 'proofOfAddress') return 'Proof of Address';
            if (type === 'rightToWork') return 'Right to Work';
            return 'Document';
        };
        // Handle Metadata Updates (Expiry Date) - Generic for all types
        if (expiryDate) {
            let target = documentType;
            if (documentType.includes('driverLicense')) target = 'driverLicense';
            // Check if current status is approved/rejected to determine if this is an "Update"
            // Access nested property safely
            const currentDoc = user.documents?.[target];
            if (currentDoc) {
                previousStatus = currentDoc.status;
                if (currentDoc.status === 'approved' || currentDoc.status === 'rejected') {
                    isUpdate = true;
                }
                // Update expiry
                user.set(`documents.${target}.expiryDate`, expiryDate);
            }
        }
        // Handle File Upload
        if (file) {
            const buffer = Buffer.from(await file.arrayBuffer());
            const base64Data = buffer.toString('base64');
            const mimeType = file.type || 'application/octet-stream';
            // Check if document already exists logic (for DriverDocument collection)
            let driverDoc = await __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$models$2f$DriverDocument$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].findOne({
                driverEmail: email,
                type: documentType
            });
            if (driverDoc) {
                // Technically this is a file update
                isUpdate = true;
                driverDoc.data = base64Data;
                driverDoc.mimeType = mimeType;
                driverDoc.filename = file.name;
                driverDoc.updatedAt = new Date();
                await driverDoc.save();
            } else {
                driverDoc = await __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$models$2f$DriverDocument$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].create({
                    driverEmail: email,
                    type: documentType,
                    data: base64Data,
                    mimeType: mimeType,
                    filename: file.name
                });
            }
            const fileUrl = `/api/driver/documents/view?id=${driverDoc._id.toString()}`;
            // Map keys
            let dbFieldPath = `documents.${documentType}.url`;
            let statusFieldPath = `documents.${documentType}.status`; // default
            if (documentType === 'driverLicenseFront') {
                dbFieldPath = 'documents.driverLicense.frontUrl';
                statusFieldPath = 'documents.driverLicense.status';
            } else if (documentType === 'driverLicenseBack') {
                dbFieldPath = 'documents.driverLicense.backUrl';
                statusFieldPath = 'documents.driverLicense.status';
            }
            // Check previous status from user record (if not checked above)
            const docKey = documentType.includes('driverLicense') ? 'driverLicense' : documentType;
            if (user.documents?.[docKey]?.status !== 'pending') {
                isUpdate = true;
            }
            user.set(dbFieldPath, fileUrl);
            user.set(statusFieldPath, 'pending');
        }
        // Handle License Update Metadata Only (Explicit case)
        if (documentType === 'driverLicenseUpdate' && !file) {
            user.set('documents.driverLicense.status', 'pending');
            isUpdate = true;
        }
        await user.save();
        // --- Notifications ---
        // 1. To Admin
        const docName = getDocName(documentType);
        const adminMsg = isUpdate ? `Driver ${user.name} has updated their ${docName}.` : `Driver ${user.name} has uploaded a new ${docName}.`;
        await __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$models$2f$Notification$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].create({
            title: isUpdate ? 'Document Updated' : 'New Document Uploaded',
            message: adminMsg,
            recipientRole: 'admin',
            type: 'document_update',
            metadata: {
                driverId: user._id,
                driverName: user.name,
                documentType: documentType
            }
        });
        return __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            message: 'Document uploaded successfully',
            isUpdate: isUpdate,
            documents: user.documents
        }, {
            status: 200
        });
    } catch (error) {
        console.error('Update Documents error:', error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            message: 'Internal server error',
            error: error.message,
            stack: error.stack
        }, {
            status: 500
        });
    }
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__2bfb2925._.js.map