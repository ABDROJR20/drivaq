module.exports = [
"[externals]/@prisma/client [external] (@prisma/client, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("@prisma/client", () => require("@prisma/client"));

module.exports = mod;
}),
"[project]/drivaq-web-app/lib/prisma.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f40$prisma$2f$client__$5b$external$5d$__$2840$prisma$2f$client$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/@prisma/client [external] (@prisma/client, cjs)");
;
const prismaClientSingleton = ()=>{
    return new __TURBOPACK__imported__module__$5b$externals$5d2f40$prisma$2f$client__$5b$external$5d$__$2840$prisma$2f$client$2c$__cjs$29$__["PrismaClient"]();
};
const globalForPrisma = globalThis;
const prisma = globalForPrisma.prisma ?? prismaClientSingleton();
const __TURBOPACK__default__export__ = prisma;
if ("TURBOPACK compile-time truthy", 1) globalForPrisma.prisma = prisma;
}),
"[project]/drivaq-web-app/app/actions.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/* __next_internal_action_entry_do_not_use__ [{"003237df94fabdb625dda1668df4fa79ab7e67f6c0":"getAvailableJobs","00b51af06dc914760d7bcac74fa1574f40da1ab504":"getActiveJobs","00f4887e53fa3f3826630b0106f9fcac2b013de103":"resetAndSeedJobs","40beead23a486f07daf5f580bf1c17f677c2643160":"rejectJob","40c892b04e83da1c7e0a51cd66194ea747db53f0ee":"createActiveJob","40fdcd207a261f21b10448374c813c8c5c179fe95a":"acceptJob"},"",""] */ __turbopack_context__.s([
    "acceptJob",
    ()=>acceptJob,
    "createActiveJob",
    ()=>createActiveJob,
    "getActiveJobs",
    ()=>getActiveJobs,
    "getAvailableJobs",
    ()=>getAvailableJobs,
    "rejectJob",
    ()=>rejectJob,
    "resetAndSeedJobs",
    ()=>resetAndSeedJobs
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/node_modules/next/dist/build/webpack/loaders/next-flight-loader/server-reference.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/lib/prisma.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/node_modules/next/cache.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/node_modules/next/dist/build/webpack/loaders/next-flight-loader/action-validate.js [app-rsc] (ecmascript)");
;
;
;
async function getAvailableJobs() {
    try {
        const jobs = await __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"].job.findMany({
            where: {
                status: "AVAILABLE"
            }
        });
        return jobs;
    } catch (error) {
        console.error("Error fetching jobs:", error);
        return [];
    }
}
async function getActiveJobs() {
    try {
        const jobs = await __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"].job.findMany({
            where: {
                status: "ACCEPTED"
            }
        });
        return jobs;
    } catch (error) {
        console.error("Error fetching active jobs:", error);
        return [];
    }
}
async function rejectJob(jobId) {
    try {
        // In a real app, you might want to mark it as rejected for a specific driver
        // For now, we'll just hide it or mark it as REJECTED globally
        await __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"].job.update({
            where: {
                id: jobId
            },
            data: {
                status: "REJECTED"
            }
        });
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["revalidatePath"])("/driver/job-search");
        return {
            success: true
        };
    } catch (error) {
        console.error("Error rejecting job:", error);
        return {
            success: false,
            error: "Failed to reject job"
        };
    }
}
async function acceptJob(jobId) {
    try {
        await __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"].job.update({
            where: {
                id: jobId
            },
            data: {
                status: "ACCEPTED"
            }
        });
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["revalidatePath"])("/driver/job-search");
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["revalidatePath"])("/driver/active-jobs");
        return {
            success: true
        };
    } catch (error) {
        console.error("Error accepting job:", error);
        return {
            success: false,
            error: "Failed to accept job"
        };
    }
}
async function resetAndSeedJobs() {
    // Clear existing to restore the "demo" state the user expects
    await __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"].job.deleteMany({});
    await __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"].job.createMany({
        data: [
            {
                title: "Downtown to Airport",
                company: "Premium Rides Inc",
                distance: "12 miles",
                time: "35min",
                rating: "4.9",
                pickup: "123 Main Street, Downtown",
                dropoff: "International Airport",
                price: "£24.50",
                applicants: 3,
                reg: "44652",
                vehicleType: "Recovery Truck"
            },
            {
                title: "Downtown to Airport",
                company: "Premium Rides Inc",
                distance: "12 miles",
                time: "35min",
                rating: "4.9",
                pickup: "123 Main Street, Downtown",
                dropoff: "International Airport",
                price: "£24.50",
                applicants: 3,
                reg: "44652",
                vehicleType: "Recovery Truck"
            },
            {
                title: "Downtown to Airport",
                company: "Premium Rides Inc",
                distance: "12 miles",
                time: "35min",
                rating: "4.9",
                pickup: "123 Main Street, Downtown",
                dropoff: "International Airport",
                price: "£24.50",
                applicants: 3,
                reg: "44652",
                vehicleType: "Recovery Truck"
            },
            {
                title: "Downtown to Airport",
                company: "Premium Rides Inc",
                distance: "12 miles",
                time: "35min",
                rating: "4.9",
                pickup: "123 Main Street, Downtown",
                dropoff: "International Airport",
                price: "£24.50",
                applicants: 3,
                reg: "44652",
                vehicleType: "Recovery Truck"
            }
        ]
    });
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["revalidatePath"])("/driver/job-search");
}
async function createActiveJob(jobData) {
    console.log("Creating job with data:", jobData);
    try {
        await __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"].job.create({
            data: {
                title: jobData.title,
                company: jobData.company,
                distance: jobData.distance,
                time: jobData.time,
                rating: jobData.rating,
                pickup: jobData.pickup,
                dropoff: jobData.dropoff,
                price: jobData.price,
                applicants: jobData.applicants,
                reg: jobData.reg,
                vehicleType: jobData.vehicleType,
                status: "ACCEPTED"
            }
        });
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["revalidatePath"])("/driver/active-jobs");
        return {
            success: true
        };
    } catch (error) {
        console.error("Error creating active job:", error);
        return {
            success: false,
            error: String(error)
        };
    }
}
;
(0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ensureServerEntryExports"])([
    getAvailableJobs,
    getActiveJobs,
    rejectJob,
    acceptJob,
    resetAndSeedJobs,
    createActiveJob
]);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getAvailableJobs, "003237df94fabdb625dda1668df4fa79ab7e67f6c0", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getActiveJobs, "00b51af06dc914760d7bcac74fa1574f40da1ab504", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(rejectJob, "40beead23a486f07daf5f580bf1c17f677c2643160", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(acceptJob, "40fdcd207a261f21b10448374c813c8c5c179fe95a", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(resetAndSeedJobs, "00f4887e53fa3f3826630b0106f9fcac2b013de103", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(createActiveJob, "40c892b04e83da1c7e0a51cd66194ea747db53f0ee", null);
}),
"[project]/drivaq-web-app/.next-internal/server/app/driver/(protected)/active-jobs/page/actions.js { ACTIONS_MODULE0 => \"[project]/drivaq-web-app/app/actions.ts [app-rsc] (ecmascript)\" } [app-rsc] (server actions loader, ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([]);
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$app$2f$actions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/app/actions.ts [app-rsc] (ecmascript)");
;
}),
"[project]/drivaq-web-app/.next-internal/server/app/driver/(protected)/active-jobs/page/actions.js { ACTIONS_MODULE0 => \"[project]/drivaq-web-app/app/actions.ts [app-rsc] (ecmascript)\" } [app-rsc] (server actions loader, ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "00b51af06dc914760d7bcac74fa1574f40da1ab504",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$app$2f$actions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getActiveJobs"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f2e$next$2d$internal$2f$server$2f$app$2f$driver$2f28$protected$292f$active$2d$jobs$2f$page$2f$actions$2e$js__$7b$__ACTIONS_MODULE0__$3d3e$__$225b$project$5d2f$drivaq$2d$web$2d$app$2f$app$2f$actions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$2922$__$7d$__$5b$app$2d$rsc$5d$__$28$server__actions__loader$2c$__ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i('[project]/drivaq-web-app/.next-internal/server/app/driver/(protected)/active-jobs/page/actions.js { ACTIONS_MODULE0 => "[project]/drivaq-web-app/app/actions.ts [app-rsc] (ecmascript)" } [app-rsc] (server actions loader, ecmascript) <locals>');
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$app$2f$actions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/app/actions.ts [app-rsc] (ecmascript)");
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__bc7214db._.js.map