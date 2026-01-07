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
    reg: string;
    vehicleType: string;
    recoveryMethod?: string;
    status: 'AVAILABLE' | 'ACCEPTED' | 'REJECTED' | 'COMPLETED';
    customerName?: string;
    createdAt: Date;
    updatedAt: Date;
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
    status: { type: String, enum: ['AVAILABLE', 'ACCEPTED', 'EN_ROUTE', 'ARRIVED', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED'], default: 'AVAILABLE' },
    customerName: { type: String },
    customerEmail: { type: String }, // To link job to customer
    driverEmail: { type: String },   // To link job to driver
    feedback: { type: String },
    customerRating: { type: Number }, // Rating given by customer after completion
}, {
    timestamps: true,
});

export default mongoose.models.Job || mongoose.model<IJob>('Job', JobSchema);



