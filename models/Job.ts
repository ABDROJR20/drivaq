import mongoose, { Schema, Document } from 'mongoose';

export interface IJob extends Document {
    title: string;
    company: string;
    distance: string;
    time: string;
    rating: string;
    pickup: string;
    dropoff: string;
    price: string;
    applicants: number;
    reg?: string;
    vehicleType: string;
    recoveryMethod?: string;
    status: 'AVAILABLE' | 'ACCEPTED' | 'EN_ROUTE' | 'ARRIVED' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED' | 'PENDING_PAYMENT' | 'REJECTED';
    customerName?: string;
    createdAt: Date;
    updatedAt: Date;
    commissionRate?: number;
    pricingSnapshot?: {
        basePrice: number;
        pricePerMile: number;
        winch: number;
        specLift: number;
        noKeys: number;
        nonRolling: number;
        motorway: number;
        outOfHours: number;
        customAddons?: { name: string; price: number }[];
    };
    vehicleColor?: string;
    vehicleRegistration?: string;
    recoveryType?: string;
    needsWinch?: string;
    needsSpecLift?: string;
    keysAvailable?: string;
    canRoll?: string;
    groundClearance?: string;
    isMotorway?: string;
    isOutOfHours?: string;
    customAddons?: string[];
    notes?: string;
    pickupCoords?: {
        lat: number;
        lng: number;
    };
    dropoffCoords?: {
        lat: number;
        lng: number;
    };
    nearbyDriversFound?: boolean;
    stripeSessionId?: string;
    paymentStatus?: 'pending' | 'paid' | 'failed' | 'unpaid';
    payoutStatus?: 'pending' | 'paid';
    commissionAmount?: number;
    driverPayoutAmount?: number;
}

const JobSchema: Schema = new Schema({
    title: { type: String, required: true },
    company: { type: String, required: true },
    distance: { type: String, required: true },
    time: { type: String, required: true },
    rating: { type: String, required: true },
    pickup: { type: String, required: true },
    dropoff: { type: String, required: true },
    date: { type: String, required: false }, // Added date field
    price: { type: String, required: true },
    applicants: { type: Number, required: false },
    reg: { type: String, required: false },
    vehicleType: { type: String, required: true },
    recoveryMethod: { type: String },
    status: {
        type: String,
        enum: ['AVAILABLE', 'ACCEPTED', 'EN_ROUTE', 'ARRIVED', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED', 'PENDING_PAYMENT', 'REJECTED'],
        default: 'AVAILABLE'
    },
    customerName: { type: String },
    customerEmail: { type: String }, // To link job to customer
    driverEmail: { type: String },   // To link job to driver
    feedback: { type: String },
    customerRating: { type: Number }, // Rating given by customer after completion
    commissionRate: { type: Number, default: 10 }, // Platform commission percentage at time of booking
    pricingSnapshot: {
        basePrice: { type: Number },
        pricePerMile: { type: Number },
        winch: { type: Number },
        specLift: { type: Number },
        noKeys: { type: Number },
        nonRolling: { type: Number },
        motorway: { type: Number },
        outOfHours: { type: Number },
        customAddons: [{
            name: String,
            price: Number
        }]
    },

    // Detailed fields
    vehicleColor: { type: String },
    vehicleRegistration: { type: String },
    recoveryType: { type: String },
    needsWinch: { type: String }, // "yes" | "no"
    needsSpecLift: { type: String }, // "yes" | "no"
    keysAvailable: { type: String }, // "yes" | "no"
    canRoll: { type: String }, // "yes" | "no"
    groundClearance: { type: String },
    isMotorway: { type: String }, // "yes" | "no"
    isOutOfHours: { type: String }, // "yes" | "no"
    customAddons: { type: [String], default: [] },
    notes: { type: String },

    // Geolocation for radius matching
    pickupCoords: {
        lat: { type: Number },
        lng: { type: Number }
    },
    dropoffCoords: {
        lat: { type: Number },
        lng: { type: Number }
    },
    // Flag to indicate if drivers were found in 10km radius at creation time
    nearbyDriversFound: { type: Boolean, default: false },

    // Stripe Fields
    stripeSessionId: { type: String },
    paymentStatus: { type: String, enum: ['pending', 'paid', 'failed', 'unpaid'], default: 'pending' },
    payoutStatus: { type: String, enum: ['pending', 'paid'], default: 'pending' },
    commissionAmount: { type: Number },
    driverPayoutAmount: { type: Number },
    declinedBy: { type: [String], default: [] }, // Emails of drivers who declined

}, {
    timestamps: true,
});

export default mongoose.models.Job || mongoose.model<IJob>('Job', JobSchema);
