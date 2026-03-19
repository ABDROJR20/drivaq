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
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$externals$5d2f$socket$2e$io__$5b$external$5d$__$28$socket$2e$io$2c$__esm_import$29$__
]);
[__TURBOPACK__imported__module__$5b$externals$5d2f$socket$2e$io__$5b$external$5d$__$28$socket$2e$io$2c$__esm_import$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
const config = {
    api: {
        bodyParser: false
    }
};
const ioHandler = (req, res)=>{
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
            pingInterval: 25000,
            pingTimeout: 10000
        });
        io.on("connection", (socket)=>{
            console.log(`[SocketIO] New connection: ${socket.id}`);
            socket.on("identify", (userId)=>{
                if (!userId || userId === 'undefined') return;
                socket.join(`user_${userId}`);
                console.log(`[SocketIO] Client ${socket.id} joined room: user_${userId}`);
                socket.emit("identified", {
                    userId
                });
            });
            socket.on("disconnect", ()=>{
                console.log(`[SocketIO] Client disconnected: ${socket.id}`);
            });
        });
        res.socket.server.io = io;
        /*TURBOPACK member replacement*/ __turbopack_context__.g.ioInstance = io;
    // Bridge setup (Only once per server initialization)
    // if (notificationEmitter) {
    //     notificationEmitter.removeAllListeners(NOTIFICATION_EVENT);
    //     notificationEmitter.on(NOTIFICATION_EVENT, (rawNotification: any) => {
    //         const notification = rawNotification.toObject ? rawNotification.toObject() : rawNotification;
    //         const recipientId = notification.recipientId?.toString();
    //         const recipientEmail = notification.metadata?.recipientEmail?.toLowerCase();
    //         const targetRooms = new Set<string>();
    //         if (recipientId) targetRooms.add(`user_${recipientId}`);
    //         if (recipientEmail) targetRooms.add(`user_${recipientEmail}`);
    //         const ioInstance = (global as any).ioInstance;
    //         if (ioInstance && targetRooms.size > 0) {
    //             const activeRooms = Array.from(targetRooms).filter(room => {
    //                 const clients = ioInstance.sockets.adapter.rooms.get(room);
    //                 return clients && clients.size > 0;
    //             });
    //             if (activeRooms.length > 0) {
    //                 console.log(`[SocketIO Bridge] Sending "${notification.title}" to ${activeRooms.join(', ')}`);
    //                 ioInstance.to(activeRooms).emit("notification", notification);
    //             }
    //         }
    //     });
    //     console.log("[SocketIO Bridge] Listener registered.");
    // }
    }
    res.end();
};
const __TURBOPACK__default__export__ = ioHandler;
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__0d4348f2._.js.map