import { EventEmitter } from 'events';

// Use a unique symbol or key on the global object to ensure it's the exact same instance
// even if the module is re-loaded or imported via different systems (ESM / CJS)
const EMITTER_KEY = Symbol.for('drivaq.notificationEmitter');

if (!(global as any)[EMITTER_KEY]) {
    const emitter = new EventEmitter();
    emitter.setMaxListeners(100);
    (global as any)[EMITTER_KEY] = emitter;
    console.log('[EventBus] Global Notification Emitter Initialized (New Instance)');
} else {
    console.log('[EventBus] Global Notification Emitter Re-used (Existing Instance)');
}

export const notificationEmitter = (global as any)[EMITTER_KEY] as EventEmitter;
export const NOTIFICATION_EVENT = 'notification';

// Helper to emit a notification
export const emitNotification = (notification: any) => {
    const title = notification.title || 'Notification';
    const recipient = notification.recipientId?.toString() || 'unknown';
    console.log(`[EventBus] EMITTING EVENT: "${title}" for recipient: ${recipient}`);
    notificationEmitter.emit(NOTIFICATION_EVENT, notification);
};
