module.exports = [
"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/pages-api-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/pages-api-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/pages-api-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/pages-api-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/socket.io [external] (socket.io, esm_import)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

const mod = await __turbopack_context__.y("socket.io");

__turbopack_context__.n(mod);
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, true);}),
"[externals]/events [external] (events, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("events", () => require("events"));

module.exports = mod;
}),
"[project]/drivaq-web-app/lib/events.ts [api] (ecmascript)", ((__turbopack_context__) => {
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
"[project]/drivaq-web-app/pages/api/socket/io.ts [api] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "config",
    ()=>config,
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$socket$2e$io__$5b$external$5d$__$28$socket$2e$io$2c$__esm_import$29$__ = __turbopack_context__.i("[externals]/socket.io [external] (socket.io, esm_import)");
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$lib$2f$events$2e$ts__$5b$api$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/lib/events.ts [api] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$externals$5d2f$socket$2e$io__$5b$external$5d$__$28$socket$2e$io$2c$__esm_import$29$__
]);
[__TURBOPACK__imported__module__$5b$externals$5d2f$socket$2e$io__$5b$external$5d$__$28$socket$2e$io$2c$__esm_import$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
const config = {
    api: {
        bodyParser: false
    }
};
const ioHandler = (req, res)=>{
    try {
        if (!res.socket) {
            console.error("[SocketIO] Error: res.socket is undefined.");
            res.status(500).end();
            return;
        }
        // 1. Initialize Socket.IO Server if it doesn't exist
        if (!res.socket.server.io) {
            console.log("[SocketIO] INITIALIZING SERVER...");
            const path = "/api/socket/io";
            const httpServer = res.socket.server;
            const io = new __TURBOPACK__imported__module__$5b$externals$5d2f$socket$2e$io__$5b$external$5d$__$28$socket$2e$io$2c$__esm_import$29$__["Server"](httpServer, {
                path: path,
                addTrailingSlash: false,
                cors: {
                    origin: "*",
                    methods: [
                        "GET",
                        "POST"
                    ]
                },
                pingInterval: 10000,
                pingTimeout: 5000
            });
            io.on("connection", (socket)=>{
                console.log(`[SocketIO] NEW CONNECTION: ${socket.id}`);
                socket.on("identify", (data)=>{
                    const userId = typeof data === 'string' ? data : data.userId;
                    const role = typeof data === 'object' ? data.role : null;
                    if (!userId || userId === 'undefined') return;
                    // Join individual rooms
                    const rooms = [
                        `user_${userId}`
                    ];
                    if (userId.toLowerCase() !== userId) rooms.push(`user_${userId.toLowerCase()}`);
                    // Join role room if provided
                    if (role) {
                        rooms.push(`role_${role}`);
                    }
                    rooms.forEach((room)=>socket.join(room));
                    console.log(`[SocketIO] CLIENT ${socket.id} IDENTIFIED AS: ${userId} | ROLE: ${role || 'N/A'} (Rooms: ${rooms.join(', ')})`);
                    socket.emit("identified", {
                        userId,
                        role,
                        socketId: socket.id
                    });
                });
                // --- Real-time Job Tracking ---
                socket.on("join_job", (jobId)=>{
                    socket.join(`job_${jobId}`);
                    console.log(`[SocketIO] Client ${socket.id} joined tracking room for job: ${jobId}`);
                });
                socket.on("update_location", (data)=>{
                    const { jobId, lat, lng, heading } = data;
                    // Broadcast to everyone in the job room EXCEPT the sender
                    socket.to(`job_${jobId}`).emit("location_update", {
                        lat,
                        lng,
                        heading,
                        timestamp: new Date()
                    });
                    console.log(`[SocketIO] Location update for job ${jobId}: ${lat}, ${lng}`);
                });
                socket.on("disconnect", (reason)=>{
                    console.log(`[SocketIO] DISCONNECTED: ${socket.id} (${reason})`);
                });
            });
            res.socket.server.io = io;
        }
        // 2. Refresh the global instance reference (Critical for dev hot-reloading)
        const currentIo = res.socket.server.io;
        /*TURBOPACK member replacement*/ __turbopack_context__.g.ioInstance = currentIo;
        // 3. Setup the Notification Bridge (Singleton Listener)
        const BRIDGE_ATTACHED_KEY = Symbol.for('drivaq.bridgeAttached');
        if (!/*TURBOPACK member replacement*/ __turbopack_context__.g[BRIDGE_ATTACHED_KEY]) {
            console.log("[SocketIO Bridge] ATTACHING GLOBAL BRIDGE...");
            __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$lib$2f$events$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["notificationEmitter"].on(__TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$lib$2f$events$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["NOTIFICATION_EVENT"], (notification)=>{
                const ioInstance = /*TURBOPACK member replacement*/ __turbopack_context__.g.ioInstance;
                if (!ioInstance) {
                    console.warn("[SocketIO Bridge] SKIP: No IO instance available.");
                    return;
                }
                const recipientId = notification.recipientId?.toString();
                const recipientEmail = notification.metadata?.recipientEmail;
                const recipientRole = notification.recipientRole;
                const targetRooms = new Set();
                if (recipientId) {
                    targetRooms.add(`user_${recipientId}`);
                    targetRooms.add(`user_${recipientId.toLowerCase()}`);
                }
                if (recipientEmail) {
                    targetRooms.add(`user_${recipientEmail.toLowerCase()}`);
                }
                if (recipientRole && !recipientId && !recipientEmail) {
                    targetRooms.add(`role_${recipientRole}`);
                }
                const roomsArray = Array.from(targetRooms);
                console.log(`[SocketIO Bridge] BROADCAST: "${notification.title}" -> Targeting ${roomsArray.join(', ')}`);
                const activeRooms = roomsArray.filter((room)=>{
                    const clients = ioInstance.sockets.adapter.rooms.get(room);
                    return clients && clients.size > 0;
                });
                if (activeRooms.length > 0) {
                    // Socket.io automatically de-duplicates when emitting to an array of rooms
                    ioInstance.to(activeRooms).emit("notification", notification);
                    console.log(`[SocketIO Bridge] SENT to rooms: ${activeRooms.join(', ')}`);
                } else {
                    console.log(`[SocketIO Bridge] NO ACTIVE CLIENTS found in target rooms: ${roomsArray.join(', ')}`);
                }
            });
            /*TURBOPACK member replacement*/ __turbopack_context__.g[BRIDGE_ATTACHED_KEY] = true;
        }
        res.end();
    } catch (error) {
        console.error("[SocketIO] Handler Error:", error);
        res.status(500).end();
    }
};
const __TURBOPACK__default__export__ = ioHandler;
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__fec69a50._.js.map