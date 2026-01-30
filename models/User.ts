import mongoose from 'mongoose';

const UserSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, unique: true, required: true },
    phone: { type: String, unique: true },
    password: { type: String, required: true },
    role: { type: String, enum: ["admin", "driver", "customer"], default: "customer" },
    otp: { type: String },
    otpExpiry: { type: Date },
    location: { type: String, default: "Manchester, UK" },
    companyName: { type: String },
    status: { type: String, enum: ['active', 'inactive', 'pending', 'suspended', 'rejected'], default: 'pending' },
    declineReason: { type: String },
    isVerified: { type: Boolean, default: false },
    profileImage: { type: String },
    documents: {
        driverLicense: {
            status: { type: String, enum: ['pending', 'approved', 'rejected'], default: 'pending' },
            declineReason: String,
            frontUrl: String,
            backUrl: String,
            expiryDate: Date
        },
        insurance: { status: { type: String, enum: ['pending', 'approved', 'rejected'], default: 'pending' }, url: String, declineReason: String, expiryDate: Date },
        mot: { status: { type: String, enum: ['pending', 'approved', 'rejected'], default: 'pending' }, url: String, declineReason: String, expiryDate: Date },
        v5c: { status: { type: String, enum: ['pending', 'approved', 'rejected'], default: 'pending' }, url: String, declineReason: String, expiryDate: Date },
        proofOfAddress: { status: { type: String, enum: ['pending', 'approved', 'rejected'], default: 'pending' }, url: String, declineReason: String, expiryDate: Date },
        rightToWork: { status: { type: String, enum: ['pending', 'approved', 'rejected'], default: 'pending' }, url: String, declineReason: String, expiryDate: Date },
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
        status: { type: String, enum: ['pending', 'approved', 'rejected'], default: 'pending' },
    },
    isOnline: { type: Boolean, default: false },
    currentSessionStart: { type: Date },
    onlineSessions: [{
        startTime: Date,
        endTime: Date,
        durationMinutes: Number
    }],
    contactDetails: {
        firstName: String,
        lastName: String,
        phoneNumber: String,
        email: String,
        countryCode: String
    },
    driverStats: {
        averageRating: { type: Number, default: 0 },
        totalReviews: { type: Number, default: 0 }
    },
    // Stripe Fields
    stripeCustomerId: { type: String },
    stripeSubscriptionId: { type: String },
    subscriptionStatus: { type: String, enum: ['active', 'inactive', 'past_due', 'canceled', 'incomplete'], default: 'inactive' },
    stripeConnectedAccountId: { type: String },
    notificationPreferences: {
        jobUpdates: { type: Boolean, default: true },
        promotionalOffers: { type: Boolean, default: true }
    },
    createdAt: { type: Date, default: Date.now },
});


// Use standard singleton pattern to avoid OverwriteModelError
const User = mongoose.models.User || mongoose.model("User", UserSchema, "users");
export default User;
