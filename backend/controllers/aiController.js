import Complaint from '../models/Complaint.js';

// MOCK AI LOGIC
const categories = ['Payment Issue', 'Delivery Delay', 'Technical Problem', 'Refund Request', 'Account Issue'];
const sentiments = ['Positive', 'Neutral', 'Negative', 'Critical'];

const mockCategorize = (text) => {
    const lowerText = text.toLowerCase();
    if (lowerText.includes('pay') || lowerText.includes('upi') || lowerText.includes('card')) return 'Payment Issue';
    if (lowerText.includes('delay') || lowerText.includes('delivery') || lowerText.includes('tracking')) return 'Delivery Delay';
    if (lowerText.includes('login') || lowerText.includes('account') || lowerText.includes('password')) return 'Account Issue';
    if (lowerText.includes('refund') || lowerText.includes('money back')) return 'Refund Request';
    return 'Technical Problem';
};

const mockSentiment = (text) => {
    const lowerText = text.toLowerCase();
    if (lowerText.includes('sue') || lowerText.includes('terrible') || lowerText.includes('worst') || lowerText.includes('urgent')) return 'Critical';
    if (lowerText.includes('bad') || lowerText.includes('fail') || lowerText.includes('issue')) return 'Negative';
    if (lowerText.includes('good') || lowerText.includes('great') || lowerText.includes('thanks')) return 'Positive';
    return 'Neutral';
};

const mockKeyIssue = (text) => {
    // Just extract the first 5 words as a 'key issue' summary
    return text.split(' ').slice(0, 5).join(' ') + '...';
};

export const analyzeComplaint = async (req, res) => {
    try {
        const { complaintText, complaintId } = req.body;

        // Simulate AI processing time
        await new Promise(resolve => setTimeout(resolve, 800));

        const category = mockCategorize(complaintText);
        const sentiment = mockSentiment(complaintText);
        const keyIssue = mockKeyIssue(complaintText);

        if (complaintId) {
            await Complaint.findByIdAndUpdate(complaintId, { category, sentiment, keyIssue });
        }

        res.json({ category, sentiment, keyIssue });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const suggestResponse = async (req, res) => {
    try {
        const { complaintId } = req.body;

        const complaint = await Complaint.findById(complaintId);
        if (!complaint) return res.status(404).json({ message: 'Complaint not found' });

        // Simulate generation time
        await new Promise(resolve => setTimeout(resolve, 1000));

        let responseText = `Dear ${complaint.customerName},\n\nWe apologize for the inconvenience regarding your ${complaint.category}. `;

        if (complaint.category === 'Payment Issue') {
            responseText += `Our finance team is currently investigating your transaction. We will get back to you within 24 hours.`;
        } else if (complaint.category === 'Delivery Delay') {
            responseText += `We have escalated this to our logistics partner to expedite your shipment.`;
        } else {
            responseText += `Our technical team has been notified and is looking into this as a priority.`;
        }

        responseText += `\n\nSincerely,\nResolve360 Support Team`;

        // Save generated response
        complaint.aiSuggestedResponse = responseText;
        await complaint.save();

        res.json({ suggestedResponse: responseText });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const getRootCauseClusters = async (req, res) => {
    // Mock clusters
    res.json([
        { clusterName: 'UPI Gateway Timeout', impact: 45, severity: 'High' },
        { clusterName: 'iOS App Login Crash', impact: 23, severity: 'Medium' },
        { clusterName: 'Delayed Dispatch in Region X', impact: 89, severity: 'Critical' }
    ]);
};

export const getStormAlerts = async (req, res) => {
    // Mock storm alert
    res.json([
        { alert: 'Spike in UPI Failures detected in the last 30 minutes.', score: 8.5 }
    ]);
};
