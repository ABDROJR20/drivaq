import mongoose from 'mongoose';

const RouteSchema = new mongoose.Schema({
    driverEmail: { type: String, required: true },
    fromLocation: { type: String, required: true },
    toLocation: { type: String, required: true },
    startDate: { type: Date, required: true },
    endDate: { type: Date, required: true },
    time: { type: String, required: true },
    tripType: { type: String, enum: ['One Way', 'Return Load'], required: true },
    createdAt: { type: Date, default: Date.now }
});

// Check if model already exists to prevent overwrite error during hot reloads
export default mongoose.models.Route || mongoose.model('Route', RouteSchema);
