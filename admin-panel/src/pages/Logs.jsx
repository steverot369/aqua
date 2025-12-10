import React, { useEffect, useState } from 'react';
import { FileText, Droplets, Activity, Power } from 'lucide-react';
import api from '../services/api';

const Logs = () => {
    const [logs, setLogs] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchLogs = async () => {
            try {
                const response = await api.get('/admin/logs');
                setLogs(response.data);
            } catch (error) {
                console.error('Failed to fetch logs', error);
            } finally {
                setLoading(false);
            }
        };
        fetchLogs();
    }, []);

    if (loading) return <div className="p-8">Loading logs...</div>;

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-gray-900">System Logs</h1>
                <p className="text-gray-500">Recent pump activity and sensor readings across all devices.</p>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-gray-50 border-b border-gray-100">
                        <tr>
                            <th className="px-6 py-4 font-semibold text-gray-700">Timestamp</th>
                            <th className="px-6 py-4 font-semibold text-gray-700">Device</th>
                            <th className="px-6 py-4 font-semibold text-gray-700">Pump Status</th>
                            <th className="px-6 py-4 font-semibold text-gray-700">Tank Level</th>
                            <th className="px-6 py-4 font-semibold text-gray-700">Flow Rate</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {logs.map((log) => (
                            <tr key={log.id} className="hover:bg-gray-50">
                                <td className="px-6 py-4 text-sm text-gray-600 font-mono">
                                    {new Date(log.timestamp).toLocaleString()}
                                </td>
                                <td className="px-6 py-4 font-medium text-gray-900">
                                    {log.device_name || log.device_serial}
                                </td>
                                <td className="px-6 py-4">
                                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold ${log.pump_status === 'on'
                                            ? 'bg-green-100 text-green-700'
                                            : 'bg-slate-100 text-slate-600'
                                        }`}>
                                        <Power size={12} />
                                        {log.pump_status?.toUpperCase() || 'OFF'}
                                    </span>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-2 text-sm text-gray-700">
                                        <Activity size={16} className="text-blue-500" />
                                        {log.tank_level}%
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-2 text-sm text-gray-700">
                                        <Droplets size={16} className="text-cyan-500" />
                                        {log.flow_rate} L/m
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {logs.length === 0 && (
                    <div className="p-8 text-center text-gray-500">No logs found.</div>
                )}
            </div>
        </div>
    );
};

export default Logs;
