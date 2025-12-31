import mongoose from 'mongoose';

const DriverDocumentSchema = new mongoose.Schema({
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

export default mongoose.models.DriverDocument || mongoose.model('DriverDocument', DriverDocumentSchema);
