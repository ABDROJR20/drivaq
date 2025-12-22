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
    status: 'AVAILABLE' | 'ACCEPTED' | 'REJECTED' | 'COMPLETED';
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
    price: { type: String, required: true },
    applicants: { type: Number, required: true },
    reg: { type: String, required: true },
    vehicleType: { type: String, required: true },
    status: { type: String, enum: ['AVAILABLE', 'ACCEPTED', 'REJECTED', 'COMPLETED'], default: 'AVAILABLE' },
}, {
    timestamps: true,
});

export default mongoose.models.Job || mongoose.model<IJob>('Job', JobSchema);



