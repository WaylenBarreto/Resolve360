import Complaint from '../models/Complaint.js';

// @desc    Get dashboard analytics
// @route   GET /api/analytics
// @access  Private
export const getDashboardAnalytics = async (req, res) => {
    try {
        const totalComplaints = await Complaint.countDocuments();
        const resolvedCount = await Complaint.countDocuments({ status: 'Resolved' });

        // Group by Category
        const byCategoryRaw = await Complaint.aggregate([
            { $group: { _id: '$category', count: { $sum: 1 } } }
        ]);
        const byCategory = byCategoryRaw.map(item => ({ name: item._id || 'Uncategorized', value: item.count }));

        // Group by Product
        const byProductRaw = await Complaint.aggregate([
            { $group: { _id: '$product', count: { $sum: 1 } } }
        ]);
        const byProduct = byProductRaw.map(item => ({ name: item._id || 'Unknown', value: item.count }));

        // Group by Sentiment
        const bySentimentRaw = await Complaint.aggregate([
            { $group: { _id: '$sentiment', count: { $sum: 1 } } }
        ]);
        const bySentiment = bySentimentRaw.map(item => ({ name: item._id || 'Neutral', value: item.count }));

        res.json({
            totalComplaints,
            resolvedCount,
            slaCompliance: '85%',
            avgResolutionTime: '4.2 hrs',
            byCategory,
            byProduct,
            bySentiment,
            trends: [
                { day: 'Mon', count: 12 },
                { day: 'Tue', count: 19 },
                { day: 'Wed', count: 15 },
                { day: 'Thu', count: 22 },
                { day: 'Fri', count: 30 },
                { day: 'Sat', count: 10 },
                { day: 'Sun', count: 8 },
            ]
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
