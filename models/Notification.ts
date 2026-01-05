import mongoose, { Schema, model, models } from 'mongoose';

const NotificationSchema = new Schema({
    title: { type: String, required: true },
    message: { type: String, required: true },
    recipientRole: { type: String, enum: ['admin', 'driver', 'customer'] },
    recipientId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    type: { type: String, default: 'system' }, // system, vehicle_update, document, etc.
    read: { type: Boolean, default: false },
    metadata: { type: Schema.Types.Mixed }, // For extra data like driverId, link, etc.
    createdAt: { type: Date, default: Date.now }
});

const Notification = models.Notification || model('Notification', NotificationSchema);
export default Notification;
