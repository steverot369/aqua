import React, { useEffect, useState } from 'react';
import { FileText, Droplets, Activity, Power } from 'lucide-react';
import api from '../services/api';
import Pagination from '../components/Pagination';
import Card from '../components/Card';

const Logs = () => {
    const [logs, setLogs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [pagination, setPagination] = useState({ page: 1, limit: 20, totalPages: 1 });

    const fetchLogs = async (page = 1) => {
        try {
            const response = await api.get(`/admin/logs?page=${page}&limit=${pagination.limit}`);
            setLogs(response.data.data);
            setPagination(prev => ({ ...prev, ...response.data.meta }));
        } catch (error) {
            console.error('Failed to fetch logs', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchLogs(pagination.page);
    }, [pagination.page]);

    if (loading) return <div className="p-8">Loading logs...</div>;

    return (
        <div className="space-y-6 animate-in fade-in duration-500">
            <div>
                <h1 className="text-2xl font-bold text-slate-900 dark:text-white">System Logs</h1>
                <p className="text-slate-500 dark:text-slate-400">Recent pump activity and sensor readings across all devices.</p>
            </div>

            <Card className="overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-slate-50 dark:bg-slate-900/50 border-b border-slate-100 dark:border-slate-700">
                        <tr>
                            <th className="px-6 py-4 font-semibold text-slate-700 dark:text-slate-300">Timestamp</th>
                            <th className="px-6 py-4 font-semibold text-slate-700 dark:text-slate-300">Device</th>
                            <th className="px-6 py-4 font-semibold text-slate-700 dark:text-slate-300">Pump Status</th>
                            <th className="px-6 py-4 font-semibold text-slate-700 dark:text-slate-300">Reason</th>
                            <th className="px-6 py-4 font-semibold text-slate-700 dark:text-slate-300">Tank Level</th>
                            <th className="px-6 py-4 font-semibold text-slate-700 dark:text-slate-300">Flow Rate</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                        {logs.map((log) => (
                            <tr key={log.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                                <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-400 font-mono">
                                    {new Date(log.timestamp).toLocaleString()}
                                </td>
                                <td className="px-6 py-4 font-medium text-slate-900 dark:text-white">
                                    {log.device_name || log.device_serial}
                                </td>
                                <td className="px-6 py-4">
                                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold ${log.pump_status === 'on'
                                        ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                                        : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400'
                                        }`}>
                                        <Power size={12} />
                                        {log.pump_status?.toUpperCase() || 'OFF'}
                                    </span>
                                </td>
                                <td className="px-6 py-4">
                                    <span className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300 capitalize">
                                        {log.reason || 'Manual'}
                                    </span>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
                                        <Activity size={16} className="text-blue-500" />
                                        {log.tank_level}%
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
                                        <Droplets size={16} className="text-cyan-500" />
                                        {log.flow_rate} L/m
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {logs.length === 0 && (
                    <div className="p-8 text-center text-slate-500 dark:text-slate-400">No logs found.</div>
                )}
                <Pagination
                    currentPage={pagination.page}
                    totalPages={pagination.totalPages}
                    onPageChange={(page) => setPagination(prev => ({ ...prev, page }))}
                />
            </Card>
        </div>
    );
};

export default Logs;
