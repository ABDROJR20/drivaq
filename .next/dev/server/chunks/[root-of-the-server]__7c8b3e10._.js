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
"[externals]/events [external] (events, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("events", () => require("events"));

module.exports = mod;
}),
"[externals]/url [external] (url, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("url", () => require("url"));

module.exports = mod;
}),
"[externals]/util [external] (util, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("util", () => require("util"));

module.exports = mod;
}),
"[externals]/fs [external] (fs, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("fs", () => require("fs"));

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
"[externals]/zlib [external] (zlib, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("zlib", () => require("zlib"));

module.exports = mod;
}),
"[externals]/stream [external] (stream, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("stream", () => require("stream"));

module.exports = mod;
}),
"[externals]/net [external] (net, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("net", () => require("net"));

module.exports = mod;
}),
"[externals]/dns [external] (dns, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("dns", () => require("dns"));

module.exports = mod;
}),
"[externals]/os [external] (os, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("os", () => require("os"));

module.exports = mod;
}),
"[externals]/path [external] (path, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("path", () => require("path"));

module.exports = mod;
}),
"[externals]/crypto [external] (crypto, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("crypto", () => require("crypto"));

module.exports = mod;
}),
"[externals]/tls [external] (tls, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("tls", () => require("tls"));

module.exports = mod;
}),
"[externals]/child_process [external] (child_process, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("child_process", () => require("child_process"));

module.exports = mod;
}),
"[project]/drivaq-web-app/lib/email.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "EMAIL_TEMPLATES",
    ()=>EMAIL_TEMPLATES,
    "sendEmail",
    ()=>sendEmail
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$nodemailer$2f$lib$2f$nodemailer$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/node_modules/nodemailer/lib/nodemailer.js [app-route] (ecmascript)");
;
// Resolve environment variables with fallbacks
const smtpUser = process.env.SMTP_USER || process.env.EMAIL_USER;
// Remove any potential whitespace from the password just in case
const rawPass = process.env.SMTP_PASS || process.env.EMAIL_PASS;
const smtpPass = rawPass ? rawPass.trim() : undefined;
// Auto-detect Gmail defaults if not explicitly set
const smtpHost = process.env.SMTP_HOST || (smtpUser?.includes('gmail') ? 'smtp.gmail.com' : "smtp.mailtrap.io");
const smtpPort = process.env.SMTP_PORT || (smtpUser?.includes('gmail') ? "465" : "2525"); // Try port 465 with secure: true for Gmail
console.log("--- Email Debug Info ---");
console.log("SMTP User:", smtpUser);
console.log("SMTP Pass Length:", smtpPass ? smtpPass.length : "undefined");
console.log("SMTP Host:", smtpHost);
console.log("SMTP Port:", smtpPort);
console.log("Env Source (User):", process.env.SMTP_USER ? "SMTP_USER" : "EMAIL_USER");
console.log("------------------------");
const transporter = __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$nodemailer$2f$lib$2f$nodemailer$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].createTransport({
    host: smtpHost,
    port: parseInt(smtpPort),
    secure: smtpPort === "465",
    auth: {
        user: smtpUser,
        pass: smtpPass
    }
});
async function sendEmail({ to, subject, html, replyTo }) {
    if (!smtpUser) {
        console.log(`\n[Mock Email] To: ${to}\nSubject: ${subject}\nHTML Length: ${html.length}\n(Configure EMAIL_USER & EMAIL_PASS or SMTP options to send real emails)\n`);
        return;
    }
    try {
        await transporter.sendMail({
            from: `"Drivaq Support" <${smtpUser}>`,
            to,
            replyTo,
            subject,
            html
        });
        console.log(`[Email] Sent to ${to}: ${subject}`);
    } catch (error) {
        console.error(`[Email] Failed to send to ${to}:`, error);
    }
}
const EMAIL_TEMPLATES = {
    driverRegister: (user)=>`
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
        <h1 style="color: #110028;">Driver Registration Received</h1>

        <p>Hi ${user.name || 'Driver'},</p>

        <p>
            Thank you for registering as a driver with <strong>Drivaq</strong>.
            Your account has been successfully created and is currently
            <strong>pending approval</strong> by our admin team.
        </p>

        <div style="background: #f4f4f4; padding: 15px; border-radius: 8px; margin: 20px 0;">
            <p><strong>Status:</strong> Pending Admin Approval</p>
        </div>

        <p>
            Once your account is reviewed and approved, you will receive another
            email notifying you that you can start accepting rides.
        </p>

        <p>
            If you have any questions or need to update your information, feel free
            to contact our support team.
        </p>
        </div>
    `,
    driverApprove: (user)=>`
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
        <h1 style="color: #110028;">Driver Registration Approved</h1>

        <p>Hi ${user.name || 'Driver'},</p>

        <p>
            Your driver registration has been approved by our admin team.
            You can now start accepting rides.
        </p>

        <div style="background: #f4f4f4; padding: 15px; border-radius: 8px; margin: 20px 0;">
            <p><strong>Status:</strong> Approved</p>
        </div>

        <p>
            If you have any questions or need to update your information, feel free
            to contact our support team.
        </p>
        </div>
    `,
    driverReject: (user)=>`
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
        <h1 style="color: #110028;">Driver Registration Rejected</h1>

        <p>Hi ${user.name || 'Driver'},</p>

        <p>
            Your driver registration has been rejected by our admin team.
        </p>

        <div style="background: #f4f4f4; padding: 15px; border-radius: 8px; margin: 20px 0;">
            <p><strong>Status:</strong> Rejected</p>
        </div>

        <p style="margin: 20px 0;">Reason: ${user.declineReason}</p>

        <p style="margin: 20px 0;">
            If you have any questions or need to update your information, feel free
            to contact our support team.
        </p>
        </div>
    `,
    jobConfirmation: (job)=>`
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
            <h1 style="color: #110028;">Booking Confirmed</h1>
            <p>Hi ${job.customerName || 'Customer'},</p>
            <p>Your vehicle recovery booking has been confirmed.</p>
            <div style="background: #f4f4f4; padding: 15px; border-radius: 8px; margin: 20px 0;">
                <p><strong>Job ID:</strong> ${job._id}</p>
                <p><strong>Pickup:</strong> ${job.pickupLocation}</p>
                <p><strong>Dropoff:</strong> ${job.dropoffLocation}</p>
                <p><strong>Vehicle:</strong> ${job.vehicleDetails?.make} ${job.vehicleDetails?.model} (${job.vehicleDetails?.registration})</p>
                <p><strong>Price:</strong> £${job.price}</p>
            </div>
            <p>We are currently locating a nearby driver for you. You will receive another email once a driver is assigned.</p>
            <a href="${"TURBOPACK compile-time value", "https://drivaq.islpulse.com/"}/customer/track/${job._id}" style="display: inline-block; background: #110028; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px;">Track Booking</a>
        </div>
    `,
    driverAssigned: (job, driverName)=>`
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
            <h1 style="color: #110028;">Driver Assigned</h1>
            <p>Good news! A driver is on their way.</p>
            <div style="background: #e6f7ff; padding: 15px; border-radius: 8px; margin: 20px 0;">
                <p><strong>Driver:</strong> ${driverName}</p>
                <p><strong>Job ID:</strong> ${job._id}</p>
            </div>
            <p>You can track their live location here:</p>
            <a href="${"TURBOPACK compile-time value", "https://drivaq.islpulse.com/"}/customer/track/${job._id}" style="display: inline-block; background: #5D7DF3; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px;">Track Driver</a>
        </div>
    `,
    jobCompleted: (job)=>`
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
            <h1 style="color: #110028;">Job Completed & Receipt</h1>
            <p>Your recovery job has been successfully completed.</p>
            <div style="border: 1px solid #ddd; padding: 20px; border-radius: 8px; margin: 20px 0;">
                <h3 style="margin-top: 0;">Payment Receipt</h3>
                <p><strong>Total Paid:</strong> £${job.price}</p>
                <hr>
                <p style="font-size: 0.9em; color: #666;">Service: Vehicle Recovery<br>Date: ${new Date().toLocaleDateString()}</p>
            </div>
            <p>Thank you for using Drivaq!</p>
        </div>
    `,
    jobCancelled: (job)=>`
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
            <h1 style="color: #d32f2f;">Booking Cancelled</h1>
            <p>Your booking (ID: ${job._id}) has been cancelled.</p>
            <p>If you have already paid, a refund will be processed shortly (typically takes 5-10 business days).</p>
            <p>If you need to re-book, please visit our website.</p>
            <a href="${"TURBOPACK compile-time value", "https://drivaq.islpulse.com/"}/customer/booking" style="display: inline-block; background: #110028; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px;">Book Again</a>
        </div>
    `,
    newJobAvailable: (job)=>`
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
            <h1 style="color: #110028;">New Job Alert!</h1>
            <p>A new recovery job is available near you.</p>
            <div style="background: #e6f7ff; padding: 15px; border-radius: 8px; margin: 20px 0;">
                <p><strong>Pickup:</strong> ${job.pickup}</p>
                <p><strong>Vehicle:</strong> ${job.vehicleType}</p>
                <p><strong>Est. Earnings:</strong> £${job.price}</p>
            </div>
            <p>Log in now to accept it before it's gone!</p>
            <a href="${"TURBOPACK compile-time value", "https://drivaq.islpulse.com/"}/driver/active-jobs" style="display: inline-block; background: #5D7DF3; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px;">View Jobs</a>
        </div>
    `,
    jobCancelledDriver: (job)=>`
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
            <h1 style="color: #d32f2f;">Job Cancelled</h1>
            <p>The job (ID: ${job._id}) you accepted has been cancelled by the customer.</p>
            <p>You may be eligible for a cancellation fee if you were already en route.</p>
            <p>Please check your dashboard for details.</p>
        </div>
    `,
    supportEmail: (data)=>`
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
            <h1 style="color: #110028;">New Support Inquiry</h1>
            <p><strong>From:</strong> ${data.firstName} ${data.lastName}</p>
            <p><strong>Email:</strong> ${data.contactEmail}</p>
            <p><strong>Phone:</strong> ${data.countryCode} ${data.phoneNumber}</p>
            <p><strong>User Login Email:</strong> ${data.loginEmail}</p>
            
            <div style="background: #f9f9f9; padding: 15px; border-radius: 5px; margin-top: 20px; border: 1px solid #eee;">
                <h3 style="margin-top: 0; color: #333;">Query:</h3>
                <p style="white-space: pre-wrap; margin-bottom: 0; color: #555;">${data.message || 'No message provided.'}</p>
            </div>

            <hr style="margin-top: 20px; border: 0; border-top: 1px solid #ddd;">
            <p style="color: #888; font-size: 12px;">This inquiry was submitted via the <strong>${data.source || 'App'}</strong>'s "Contact Support" form.</p>
        </div>
    `
};
}),
"[project]/drivaq-web-app/app/api/customer/contact/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GET",
    ()=>GET,
    "POST",
    ()=>POST
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$lib$2f$mongodb$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/lib/mongodb.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$models$2f$User$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/models/User.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$lib$2f$email$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/lib/email.ts [app-route] (ecmascript)");
;
;
;
;
async function POST(req) {
    try {
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$lib$2f$mongodb$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"])();
        const body = await req.json();
        const { firstName, lastName, email, phoneNumber, countryCode, message } = body;
        if (!email) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                message: 'Email is required'
            }, {
                status: 400
            });
        }
        const updatedUser = await __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$models$2f$User$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].findOneAndUpdate({
            email: email
        }, {
            $set: {
                contactDetails: {
                    firstName,
                    lastName,
                    phoneNumber,
                    email,
                    countryCode
                }
            }
        }, {
            new: true,
            upsert: false
        });
        if (!updatedUser) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                message: 'User not found'
            }, {
                status: 404
            });
        }
        // Send email to admin
        // const adminUser = await User.findOne({ role: 'admin' });
        // const adminEmail = adminUser?.email || "admin@yopmail.com";
        try {
            await (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$lib$2f$email$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["sendEmail"])({
                to: "info@drivaq.com",
                replyTo: email,
                subject: `New Support Inquiry from ${firstName} ${lastName}`,
                html: __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$lib$2f$email$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["EMAIL_TEMPLATES"].supportEmail({
                    firstName,
                    lastName,
                    phoneNumber,
                    countryCode,
                    contactEmail: email,
                    loginEmail: email,
                    message,
                    source: "Customer App"
                })
            });
        } catch (emailError) {
            console.error("Failed to send support email:", emailError);
        // Don't fail the request if email fails
        }
        return __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            message: 'Contact information updated and sent to support',
            contact: updatedUser.contactDetails
        }, {
            status: 200
        });
    } catch (error) {
        console.error('Error updating contact info:', error);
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
        if (email) {
            const user = await __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$models$2f$User$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].findOne({
                email
            });
            if (user && user.contactDetails) {
                return __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                    contact: user.contactDetails
                }, {
                    status: 200
                });
            } else if (user) {
                return __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                    contact: {
                        firstName: user.name?.split(' ')[0] || '',
                        lastName: user.name?.split(' ')[1] || '',
                        email: user.email,
                        phoneNumber: user.phone || ''
                    }
                }, {
                    status: 200
                });
            }
            return __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                message: "User not found"
            }, {
                status: 404
            });
        }
        return __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            contacts: []
        }, {
            status: 200
        });
    } catch (error) {
        console.error('Error fetching contact info:', error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            message: 'Failed to fetch contact info'
        }, {
            status: 500
        });
    }
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__7c8b3e10._.js.map