import React, { useState, useEffect } from 'react';
import { AlertTriangle, Zap, ServerCrash } from 'lucide-react';
import api from '../api/axios';

const Analytics = () => {
    const [clusters, setClusters] = useState([]);
    const [alerts, setAlerts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchFeatures = async () => {
            try {
                const [clustersRes, alertsRes] = await Promise.all([
                    api.get('/ai/clusters'),
                    api.get('/ai/storm-alerts')
                ]);
                setClusters(clustersRes.data);
                setAlerts(alertsRes.data);
            } catch (error) {
                console.error('Error fetching advanced analytics:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchFeatures();
    }, []);

    if (loading) {
        return (
            <div className="flex justify-center items-center h-full">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
            </div>
        );
    }

    return (
        <div className="space-y-8 animate-fade-in pb-10">
            <div>
                <h1 className="text-2xl font-bold text-slate-900">Advanced AI Analytics</h1>
                <p className="text-slate-500 text-sm mt-1">Deep insights powered by generative intelligence.</p>
            </div>

            {/* Storm Alerts */}
            <div className="space-y-4">
                <h2 className="text-lg font-bold text-slate-800 flex items-center">
                    <Zap className="w-5 h-5 mr-2 text-yellow-500" />
                    Real-time Storm Alerts
                </h2>
                {alerts.length > 0 ? (
                    alerts.map((alert, idx) => (
                        <div key={idx} className="bg-yellow-50 border-l-4 border-yellow-500 p-4 rounded-r-xl shadow-sm flex items-start">
                            <AlertTriangle className="w-5 h-5 text-yellow-600 mr-3 mt-0.5 flex-shrink-0" />
                            <div>
                                <h4 className="text-yellow-800 font-bold">Complaint Spike Detected</h4>
                                <p className="text-yellow-700 text-sm mt-1">{alert.alert}</p>
                                <div className="mt-3">
                                    <span className="text-xs font-semibold bg-yellow-200 text-yellow-800 px-2 py-1 rounded">Confidence Score: {alert.score}/10</span>
                                </div>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="bg-slate-50 text-slate-500 p-4 rounded-xl border border-slate-200">
                        No active storm alerts detected right now.
                    </div>
                )}
            </div>

            {/* Root Cause Clusters */}
            <div className="space-y-4">
                <h2 className="text-lg font-bold text-slate-800 flex items-center">
                    <ServerCrash className="w-5 h-5 mr-2 text-primary-500" />
                    Detected Root Cause Clusters
                </h2>
                <p className="text-sm text-slate-500 pb-2">Our AI has clustered similar complaints to identify underlying system issues.</p>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {clusters.map((cluster, idx) => {
                        let severityColor = 'border-slate-200';
                        if (cluster.severity === 'Critical') severityColor = 'border-t-4 border-t-red-500';
                        else if (cluster.severity === 'High') severityColor = 'border-t-4 border-t-orange-500';
                        else if (cluster.severity === 'Medium') severityColor = 'border-t-4 border-t-blue-500';

                        return (
                            <div key={idx} className={`card p-6 ${severityColor}`}>
                                <h3 className="font-bold text-slate-800 text-lg mb-2">{cluster.clusterName}</h3>
                                <div className="flex justify-between items-center mb-4 pb-4 border-b border-slate-100">
                                    <span className="text-sm text-slate-500">Affected Users</span>
                                    <span className="font-bold text-slate-700 bg-slate-100 px-2 py-1 rounded">{cluster.impact}</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-sm text-slate-500">Severity Level</span>
                                    <span className={`text-xs font-bold px-2 py-1 rounded-full ${cluster.severity === 'Critical' ? 'bg-red-100 text-red-800' :
                                            cluster.severity === 'High' ? 'bg-orange-100 text-orange-800' :
                                                'bg-blue-100 text-blue-800'
                                        }`}>
                                        {cluster.severity}
                                    </span>
                                </div>
                                <button className="w-full mt-6 btn-secondary text-sm">Investigate Cluster</button>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

export default Analytics;
