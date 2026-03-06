import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Filter, Mail, MessageCircle, Globe, Phone, Ticket } from 'lucide-react';
import api from '../api/axios';

const ChannelIcon = ({ channel }) => {
    switch (channel) {
        case 'Email': return <Mail className="w-4 h-4 text-blue-500" />;
        case 'Twitter': return <MessageCircle className="w-4 h-4 text-sky-500" />;
        case 'Website': return <Globe className="w-4 h-4 text-indigo-500" />;
        case 'WhatsApp': return <MessageCircle className="w-4 h-4 text-green-500" />;
        case 'Call': return <Phone className="w-4 h-4 text-orange-500" />;
        default: return <Ticket className="w-4 h-4 text-slate-500" />;
    }
};

const Badge = ({ text, type }) => {
    let colorClass = 'bg-slate-100 text-slate-800';

    if (['High', 'Critical', 'Negative'].includes(text)) colorClass = 'badge-negative';
    else if (['Positive', 'Resolved'].includes(text)) colorClass = 'badge-positive';
    else if (['Open'].includes(text)) colorClass = 'badge-warning';
    else if (['Medium', 'In Progress'].includes(text)) colorClass = 'bg-blue-100 text-blue-800 rounded-full px-2.5 py-0.5 text-xs font-medium';
    else colorClass = 'badge-neutral';

    return <span className={colorClass}>{text}</span>;
};

const Inbox = () => {
    const [complaints, setComplaints] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('All');
    const navigate = useNavigate();

    useEffect(() => {
        const fetchComplaints = async () => {
            try {
                const response = await api.get('/complaints');
                setComplaints(response.data);
            } catch (error) {
                console.error('Error fetching complaints:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchComplaints();
    }, []);

    const filteredComplaints = complaints.filter(c => {
        const matchesSearch = c.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
            c.complaintText.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesStatus = statusFilter === 'All' || c.status === statusFilter;
        return matchesSearch && matchesStatus;
    });

    if (loading) {
        return (
            <div className="flex justify-center items-center h-full">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
            </div>
        );
    }

    return (
        <div className="space-y-6 animate-fade-in h-full flex flex-col">
            <div className="flex justify-between items-center bg-white p-4 rounded-xl shadow-sm border border-slate-200">
                <div className="flex items-center space-x-4 flex-1">
                    <div className="relative w-96">
                        <Search className="w-5 h-5 absolute left-3 top-2.5 text-slate-400" />
                        <input
                            type="text"
                            placeholder="Search customer name or keyword..."
                            className="input-field pl-10"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <div className="h-8 border-l border-slate-200"></div>
                    <div className="flex items-center space-x-2">
                        <Filter className="w-4 h-4 text-slate-500" />
                        <select
                            className="input-field py-1.5 min-w-[150px]"
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value)}
                        >
                            <option value="All">All Statuses</option>
                            <option value="Open">Open</option>
                            <option value="In Progress">In Progress</option>
                            <option value="Resolved">Resolved</option>
                        </select>
                    </div>
                </div>
                <button className="btn-primary flex items-center hidden">
                    New Ticket
                </button>
            </div>

            <div className="card flex-1 overflow-hidden flex flex-col">
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm text-slate-600">
                        <thead className="bg-slate-50 text-slate-700 border-b border-slate-200">
                            <tr>
                                <th className="px-6 py-4 font-semibold">Customer</th>
                                <th className="px-6 py-4 font-semibold">Message Preview</th>
                                <th className="px-6 py-4 font-semibold">Channel</th>
                                <th className="px-6 py-4 font-semibold">Status</th>
                                <th className="px-6 py-4 font-semibold">Sentiment</th>
                                <th className="px-6 py-4 font-semibold">Date</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {filteredComplaints.length > 0 ? (
                                filteredComplaints.map(complaint => (
                                    <tr
                                        key={complaint._id}
                                        onClick={() => navigate(`/complaint/${complaint._id}`)}
                                        className="hover:bg-primary-50 hover:cursor-pointer transition-colors group"
                                    >
                                        <td className="px-6 py-4 font-medium text-slate-900">
                                            {complaint.customerName}
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="line-clamp-1 max-w-sm text-slate-500">
                                                {complaint.complaintText}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center space-x-2">
                                                <ChannelIcon channel={complaint.channel} />
                                                <span>{complaint.channel}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <Badge text={complaint.status} />
                                        </td>
                                        <td className="px-6 py-4">
                                            <Badge text={complaint.sentiment || 'Neutral'} />
                                        </td>
                                        <td className="px-6 py-4 text-slate-400 whitespace-nowrap">
                                            {new Date(complaint.createdAt).toLocaleDateString()}
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="6" className="px-6 py-12 text-center text-slate-500">
                                        No complaints found matching your criteria.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Inbox;
