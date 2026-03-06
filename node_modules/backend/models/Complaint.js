import mongoose from 'mongoose';

const complaintSchema = new mongoose.Schema({
    customerName: { type: String, required: true },
    complaintText: { type: String, required: true },
    channel: {
        type: String,
        enum: ['Email', 'Twitter', 'Website', 'WhatsApp', 'Call'],
        required: true
    },
    product: { type: String },
    severity: {
        type: String,
        enum: ['Low', 'Medium', 'High', 'Critical'],
        default: 'Medium'
    },
    sentiment: {
        type: String,
        enum: ['Positive', 'Neutral', 'Negative', 'Critical'],
        default: 'Neutral'
    },
    status: {
        type: String,
        enum: ['Open', 'In Progress', 'Resolved'],
        default: 'Open'
    },
    category: { type: String }, // AI generated
    keyIssue: { type: String }, // AI generated
    aiSuggestedResponse: { type: String }, // AI generated
    assignedAgent: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
}, { timestamps: true });

const Complaint = mongoose.model('Complaint', complaintSchema);
export default Complaint;
