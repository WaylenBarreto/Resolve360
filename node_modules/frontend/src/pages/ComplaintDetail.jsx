import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Sparkles, Send, CheckCircle, Clock, AlertTriangle, User, Tag } from 'lucide-react';
import api from '../api/axios';

const Badge = ({ text, type }) => {
    if (!text) return null;
    let colorClass = 'bg-slate-100 text-slate-800';

    if (['High', 'Critical', 'Negative'].includes(text)) colorClass = 'badge-negative';
    else if (['Positive', 'Resolved'].includes(text)) colorClass = 'badge-positive';
    else if (['Open'].includes(text)) colorClass = 'badge-warning';
    else if (['Medium', 'In Progress', 'Payment Issue', 'Delivery Delay'].includes(text)) colorClass = 'bg-blue-100 text-blue-800 rounded-full px-2.5 py-0.5 text-xs font-medium';
    else colorClass = 'badge-neutral';

    return <span className={colorClass}>{text}</span>;
};

const ComplaintDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [complaint, setComplaint] = useState(null);
    const [loading, setLoading] = useState(true);
    const [analyzing, setAnalyzing] = useState(false);
    const [drafting, setDrafting] = useState(false);
    const [responseDraft, setResponseDraft] = useState('');

    const fetchComplaint = async () => {
        try {
            const response = await api.get(`/complaints/${id}`);
            setComplaint(response.data);
            if (response.data.aiSuggestedResponse) {
                setResponseDraft(response.data.aiSuggestedResponse);
            }
        } catch (error) {
            console.error('Error fetching complaint:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchComplaint();
    }, [id]);

    const handleAnalyzeAI = async () => {
        setAnalyzing(true);
        try {
            await api.post('/ai/analyze', { complaintText: complaint.complaintText, complaintId: complaint._id });
            await fetchComplaint();
        } catch (error) {
            console.error('Analysis failed', error);
        } finally {
            setAnalyzing(false);
        }
    };

    const handleSuggestResponse = async () => {
        setDrafting(true);
        try {
            const res = await api.post('/ai/suggest-response', { complaintId: complaint._id });
            setResponseDraft(res.data.suggestedResponse);
            await fetchComplaint(); // refresh to get the latest saved resp
        } catch (error) {
            console.error('Suggestion failed', error);
        } finally {
            setDrafting(false);
        }
    };

    const handleResolve = async () => {
        try {
            await api.put(`/complaints/${id}`, { status: 'Resolved' });
            navigate('/inbox');
        } catch (error) {
            console.error('Failed to resolve', error);
        }
    };

    if (loading || !complaint) return <div className="p-8 text-center text-slate-500">Loading...</div>;

    return (
        <div className="h-full flex flex-col space-y-6 animate-fade-in pb-10">
            <div className="flex items-center space-x-4">
                <button onClick={() => navigate('/inbox')} className="p-2 hover:bg-slate-200 rounded-full transition-colors text-slate-600">
                    <ArrowLeft className="w-5 h-5" />
                </button>
                <h1 className="text-2xl font-bold text-slate-900">Ticket #{complaint._id.substring(0, 8)}</h1>
                <Badge text={complaint.status} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left Col: Customer Info & Message */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="card p-6">
                        <div className="flex items-start justify-between mb-6 pb-6 border-b border-slate-100">
                            <div className="flex items-center space-x-4">
                                <div className="w-12 h-12 rounded-full bg-primary-100 flex justify-center items-center text-primary-700 font-bold text-lg">
                                    {complaint.customerName.charAt(0)}
                                </div>
                                <div>
                                    <h3 className="font-semibold text-slate-900 text-lg">{complaint.customerName}</h3>
                                    <div className="flex items-center text-sm text-slate-500 space-x-3 mt-1">
                                        <span className="flex items-center"><User className="w-3 h-3 mr-1" /> Customer</span>
                                        <span className="flex items-center"><Clock className="w-3 h-3 mr-1" /> {new Date(complaint.createdAt).toLocaleString()}</span>
                                    </div>
                                </div>
                            </div>
                            <div className="text-right">
                                <div className="text-sm text-slate-500">Channel</div>
                                <div className="font-medium text-slate-800">{complaint.channel}</div>
                            </div>
                        </div>

                        <div className="prose prose-slate max-w-none">
                            <p className="text-slate-800 leading-relaxed bg-slate-50 p-6 rounded-xl border border-slate-100">
                                {complaint.complaintText}
                            </p>
                        </div>
                    </div>

                    {/* AI Copilot Suggestion Box */}
                    <div className="card p-6 bg-gradient-to-br from-indigo-50 to-white border-indigo-100">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-lg font-bold text-indigo-900 flex items-center">
                                <Sparkles className="w-5 h-5 mr-2 text-indigo-500" />
                                AI Agent Copilot
                            </h3>
                            {!responseDraft && (
                                <button
                                    onClick={handleSuggestResponse}
                                    disabled={drafting || !complaint.category}
                                    className="btn-primary bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-sm shadow-indigo-200 shadow-md flex items-center"
                                >
                                    {drafting ? 'Generating...' : 'Draft Response'}
                                </button>
                            )}
                        </div>

                        {!complaint.category && !responseDraft && (
                            <p className="text-sm text-indigo-400 mb-4 bg-indigo-50/50 p-3 rounded-lg border border-indigo-100/50 flex">
                                <AlertTriangle className="w-4 h-4 mr-2 flex-shrink-0" />
                                Please analyze the complaint first to categorize it before drafting a response.
                            </p>
                        )}

                        <div className="space-y-4">
                            <textarea
                                className="w-full p-4 bg-white border border-indigo-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all shadow-sm text-slate-700 min-h-[160px]"
                                placeholder="Draft response..."
                                value={responseDraft}
                                onChange={(e) => setResponseDraft(e.target.value)}
                            />
                            <div className="flex justify-end space-x-3">
                                <button className="btn-secondary text-sm flex items-center">
                                    Save Draft
                                </button>
                                <button
                                    onClick={handleResolve}
                                    disabled={!responseDraft}
                                    className="btn-primary text-sm flex items-center disabled:opacity-50"
                                >
                                    <Send className="w-4 h-4 mr-2" /> Send & Resolve
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Col: AI Insights & Metadata */}
                <div className="space-y-6">
                    <div className="card p-6 border-t-4 border-t-primary-500">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="font-bold text-slate-900 flex items-center">
                                <Sparkles className="w-5 h-5 mr-2 text-primary-500" />
                                AI Analysis
                            </h3>
                            <button
                                onClick={handleAnalyzeAI}
                                disabled={analyzing}
                                className="text-primary-600 bg-primary-50 hover:bg-primary-100 px-3 py-1 rounded-md text-xs font-medium transition-colors"
                            >
                                {analyzing ? 'Analyzing...' : 'Re-Analyze'}
                            </button>
                        </div>

                        <div className="space-y-5">
                            <div>
                                <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Predicted Category</div>
                                {complaint.category ? <Badge text={complaint.category} /> : <span className="text-sm text-slate-400 italic">Not categorized yet</span>}
                            </div>

                            <div>
                                <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Sentiment Score</div>
                                {complaint.sentiment ? <Badge text={complaint.sentiment} /> : <span className="text-sm text-slate-400 italic">Not analyzed yet</span>}
                            </div>

                            <div>
                                <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Extracted Key Issue</div>
                                {complaint.keyIssue ? (
                                    <p className="text-sm text-slate-700 bg-slate-50 p-3 rounded-lg border border-slate-100 flex items-start">
                                        <Tag className="w-3.5 h-3.5 mr-2 text-slate-400 flex-shrink-0 mt-0.5" />
                                        {complaint.keyIssue}
                                    </p>
                                ) : <span className="text-sm text-slate-400 italic">No key issue extracted</span>}
                            </div>
                        </div>
                    </div>

                    <div className="card p-6">
                        <h3 className="font-bold text-slate-900 mb-4">Ticket Metadata</h3>
                        <div className="space-y-3 text-sm">
                            <div className="flex justify-between border-b border-slate-100 pb-2">
                                <span className="text-slate-500">Product</span>
                                <span className="font-medium text-slate-800">{complaint.product || 'N/A'}</span>
                            </div>
                            <div className="flex justify-between border-b border-slate-100 pb-2">
                                <span className="text-slate-500">Severity</span>
                                <Badge text={complaint.severity} />
                            </div>
                            <div className="flex justify-between pb-2">
                                <span className="text-slate-500">Assigned To</span>
                                <span className="font-medium text-slate-800">{complaint.assignedAgent?.name || 'Unassigned'}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ComplaintDetail;
