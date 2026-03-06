import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './models/User.js';
import Complaint from './models/Complaint.js';

dotenv.config();

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('MongoDB Connected');
    } catch (error) {
        console.error(`Error: ${error.message}`);
        process.exit(1);
    }
};

const mockComplaints = [
    {
        customerName: 'John Doe',
        complaintText: 'My UPI transaction failed and money was deducted but not credited to the merchant.',
        channel: 'Email',
        product: 'Payment Gateway',
        severity: 'High',
        sentiment: 'Negative',
        status: 'Open',
        category: 'Payment Issue',
        keyIssue: 'UPI transaction failed money deducted',
        aiSuggestedResponse: 'Our finance team is investigating your UPI transaction.'
    },
    {
        customerName: 'Alice Smith',
        complaintText: 'The delivery has been delayed by 5 days. I need it urgently.',
        channel: 'Twitter',
        product: 'E-commerce App',
        severity: 'Medium',
        sentiment: 'Negative',
        status: 'In Progress',
        category: 'Delivery Delay',
        keyIssue: 'Delivery delayed by 5 days',
        aiSuggestedResponse: 'We have escalated this to our logistics partner.'
    },
    {
        customerName: 'Bob Johnson',
        complaintText: 'I cannot login to my account on the iOS app. It keeps crashing.',
        channel: 'Website',
        product: 'iOS App',
        severity: 'High',
        sentiment: 'Negative',
        status: 'Resolved',
        category: 'Technical Problem',
        keyIssue: 'Cannot login iOS app crashing',
        aiSuggestedResponse: 'Our technical team has been notified and fixed the issue.'
    },
    {
        customerName: 'Sarah Williams',
        complaintText: 'Thanks for resolving my refund request so quickly!',
        channel: 'Email',
        product: 'Customer Service',
        severity: 'Low',
        sentiment: 'Positive',
        status: 'Resolved',
        category: 'Refund Request',
        keyIssue: 'Thanks resolving refund request quickly',
        aiSuggestedResponse: 'Thank you for your feedback!'
    },
    {
        customerName: 'Mike Brown',
        complaintText: 'I demand a refund right now. This is terrible service and I will sue you.',
        channel: 'WhatsApp',
        product: 'Premium Subscription',
        severity: 'Critical',
        sentiment: 'Critical',
        status: 'Open',
        category: 'Refund Request',
        keyIssue: 'Demand refund right now terrible',
        aiSuggestedResponse: 'We sincerely apologize. A manager will contact you immediately.'
    }
];

const importData = async () => {
    try {
        await connectDB();

        await Complaint.deleteMany();
        await User.deleteMany();

        const createdUsers = await User.create([
            {
                name: 'Admin User',
                email: 'admin@resolve360.com',
                password: 'password123',
                role: 'Admin'
            },
            {
                name: 'Support Agent 1',
                email: 'agent@resolve360.com',
                password: 'password123',
                role: 'Support Agent'
            }
        ]);

        const adminId = createdUsers[0]._id;

        const sampleComplaints = mockComplaints.map(c => {
            return { ...c, assignedAgent: adminId };
        });

        await Complaint.insertMany(sampleComplaints);

        console.log('Data Imported!');
        process.exit();
    } catch (error) {
        console.error(`${error}`);
        process.exit(1);
    }
};

importData();
