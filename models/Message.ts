import mongoose from 'mongoose';

const MessageSchema = new mongoose.Schema({
    jobId: { type: mongoose.Schema.Types.ObjectId, ref: 'Job', required: true },
    senderEmail: { type: String, required: true },
    senderRole: { type: String, enum: ['customer', 'driver'], required: true },
    text: { type: String, required: true },
    createdAt: { type: Date, default: Date.now },
    readBy: [{ type: String }] // Array of emails who read it, for future use
});

const Message = mongoose.models.Message || mongoose.model('Message', MessageSchema);
export default Message;
