import React, { useEffect, useState } from 'react';
import { AlertTriangle, Info, XCircle, CheckCircle } from 'lucide-react';
import api from '../services/api';
import Pagination from '../components/Pagination';

const Alerts = () => {
    const [alerts, setAlerts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [pagination, setPagination] = useState({ page: 1, limit: 10, totalPages: 1 });

    const fetchAlerts = async (page = 1) => {
        try {
            const response = await api.get(`/admin/alerts?page=${page}&limit=${pagination.limit}`);
            setAlerts(response.data.data);
            setPagination(prev => ({ ...prev, ...response.data.meta }));
        } catch (error) {
            console.error('Failed to fetch alerts', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchAlerts(pagination.page);
    }, [pagination.page]);

    const getAlertStyle = (type) => {
        switch (type) {
            case 'dry_run':
            case 'pump_failure':
            case 'valve_not_primed':
                return {
                    bg: 'bg-red-50 dark:bg-red-900/10',
                    border: 'border-red-100 dark:border-red-900/30',
                    text: 'text-red-800 dark:text-red-300',
                    icon: XCircle,
                    iconColor: 'text-red-500 dark:text-red-400'
                };
            case 'tank_full':
                return {
                    bg: 'bg-green-50 dark:bg-green-900/10',
                    border: 'border-green-100 dark:border-green-900/30',
                    text: 'text-green-800 dark:text-green-300',
                    icon: CheckCircle,
                    iconColor: 'text-green-500 dark:text-green-400'
                };
            case 'offline':
                return {
                    bg: 'bg-orange-50 dark:bg-orange-900/10',
                    border: 'border-orange-100 dark:border-orange-900/30',
                    text: 'text-orange-800 dark:text-orange-300',
                    icon: AlertTriangle,
                    iconColor: 'text-orange-500 dark:text-orange-400'
                };
            default:
                return {
                    bg: 'bg-blue-50 dark:bg-blue-900/10',
                    border: 'border-blue-100 dark:border-blue-900/30',
                    text: 'text-blue-800 dark:text-blue-300',
                    icon: Info,
                    iconColor: 'text-blue-500 dark:text-blue-400'
                };
        }
    };

    if (loading) return <div className="p-8">Loading alerts...</div>;

    return (
        <div className="space-y-6 animate-in fade-in duration-500">
            <div>
                <h1 className="text-2xl font-bold text-slate-900 dark:text-white">System Alerts</h1>
                <p className="text-slate-500 dark:text-slate-400">Critical notifications and warnings from devices.</p>
            </div>

            <div className="space-y-4">
                {alerts.map((alert) => {
                    const style = getAlertStyle(alert.type);
                    const Icon = style.icon;

                    return (
                        <div key={alert.id} className={`${style.bg} border ${style.border} p-4 rounded-xl flex items-start gap-4 transition-transform hover:-translate-y-0.5 shadow-sm dark:shadow-none`}>
                            <div className={`${style.iconColor} p-1`}>
                                <Icon size={24} />
                            </div>
                            <div className="flex-1">
                                <div className="flex justify-between items-start">
                                    <h3 className={`font-semibold ${style.text} capitalize`}>
                                        {alert.type.replace('_', ' ')} Alert
                                    </h3>
                                    <span className="text-sm text-slate-500 dark:text-slate-400 font-medium">
                                        {new Date(alert.created_at).toLocaleString()}
                                    </span>
                                </div>
                                <p className="text-slate-700 dark:text-slate-300 mt-1">{alert.message}</p>
                                <div className="mt-2 text-sm text-slate-500 dark:text-slate-400 font-medium flex items-center gap-2">
                                    Device: <span className="text-slate-900 dark:text-white">{alert.device_name || alert.device_serial}</span>
                                </div>
                            </div>
                        </div>
                    );
                })}
                {alerts.length === 0 && (
                    <div className="p-12 text-center text-slate-400 bg-white dark:bg-slate-800/50 rounded-xl border border-dashed border-slate-200 dark:border-slate-700">
                        No active alerts. System is running smoothly.
                    </div>
                )}
                <Pagination
                    currentPage={pagination.page}
                    totalPages={pagination.totalPages}
                    onPageChange={(page) => setPagination(prev => ({ ...prev, page }))}
                />
            </div>
        </div>
    );
};

export default Alerts;
