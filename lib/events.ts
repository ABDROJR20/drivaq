import { EventEmitter } from 'events';

const EMITTER_KEY = Symbol.for('drivaq.notificationEmitter');

if (!(global as any)[EMITTER_KEY]) {
    const emitter = new EventEmitter();
    emitter.setMaxListeners(100);
    (global as any)[EMITTER_KEY] = emitter;
    console.log('[EventBus] Global Notification Emitter Initialized');
}

export const notificationEmitter = (global as any)[EMITTER_KEY] as EventEmitter;
export const NOTIFICATION_EVENT = 'notification';

/**
 * Standardized helper to emit notifications across the app.
 * Ensures the notification is a plain object and logs the attempt.
 */
export const emitNotification = (notification: any) => {
    // Convert Mongoose document to plain object if needed
    const plainNotification = notification.toObject ? notification.toObject() : notification;

    const title = plainNotification.title || 'Notification';
    const recipientId = plainNotification.recipientId?.toString() || 'unknown';

    console.log(`[EventBus] EMITTING: "${title}" for recipient: ${recipientId}`);

    notificationEmitter.emit(NOTIFICATION_EVENT, plainNotification);
};
