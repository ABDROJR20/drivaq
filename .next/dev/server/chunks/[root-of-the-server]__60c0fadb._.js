module.exports = [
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
];

//# sourceMappingURL=%5Broot-of-the-server%5D__60c0fadb._.js.map