import mongoose from 'mongoose';

const UserSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, unique: true, required: true },
    phone: { type: String, unique: true },
    password: { type: String, required: true },
    role: { type: String, enum: ["admin", "driver", "customer"], default: "customer" },
    otp: { type: String },
    otpExpiry: { type: Date },
    createdAt: { type: Date, default: Date.now },
});


if (mongoose.models.User) {
    delete mongoose.models.User;
}

export default mongoose.model("User", UserSchema, "users");
