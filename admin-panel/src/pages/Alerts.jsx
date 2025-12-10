import React, { useEffect, useState } from 'react';
import { AlertTriangle, Info, XCircle, CheckCircle } from 'lucide-react';
import api from '../services/api';

const Alerts = () => {
    const [alerts, setAlerts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchAlerts = async () => {
            try {
                const response = await api.get('/admin/alerts');
                setAlerts(response.data);
            } catch (error) {
                console.error('Failed to fetch alerts', error);
            } finally {
                setLoading(false);
            }
        };
        fetchAlerts();
    }, []);

    const getAlertStyle = (type) => {
        switch (type) {
            case 'dry_run':
            case 'pump_failure':
            case 'valve_not_primed':
                return {
                    bg: 'bg-red-50',
                    border: 'border-red-100',
                    text: 'text-red-800',
                    icon: XCircle,
                    iconColor: 'text-red-500'
                };
            case 'tank_full':
                return {
                    bg: 'bg-green-50',
                    border: 'border-green-100',
                    text: 'text-green-800',
                    icon: CheckCircle,
                    iconColor: 'text-green-500'
                };
            case 'offline':
                return {
                    bg: 'bg-orange-50',
                    border: 'border-orange-100',
                    text: 'text-orange-800',
                    icon: AlertTriangle,
                    iconColor: 'text-orange-500'
                };
            default:
                return {
                    bg: 'bg-blue-50',
                    border: 'border-blue-100',
                    text: 'text-blue-800',
                    icon: Info,
                    iconColor: 'text-blue-500'
                };
        }
    };

    if (loading) return <div className="p-8">Loading alerts...</div>;

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-gray-900">System Alerts</h1>
                <p className="text-gray-500">Critical notifications and warnings from devices.</p>
            </div>

            <div className="space-y-4">
                {alerts.map((alert) => {
                    const style = getAlertStyle(alert.type);
                    const Icon = style.icon;

                    return (
                        <div key={alert.id} className={`${style.bg} border ${style.border} p-4 rounded-xl flex items-start gap-4 transition-transform hover:-translate-y-0.5 shadow-sm`}>
                            <div className={`${style.iconColor} p-1`}>
                                <Icon size={24} />
                            </div>
                            <div className="flex-1">
                                <div className="flex justify-between items-start">
                                    <h3 className={`font-semibold ${style.text} capitalize`}>
                                        {alert.type.replace('_', ' ')} Alert
                                    </h3>
                                    <span className="text-sm text-gray-500 font-medium">
                                        {new Date(alert.created_at).toLocaleString()}
                                    </span>
                                </div>
                                <p className="text-gray-700 mt-1">{alert.message}</p>
                                <div className="mt-2 text-sm text-gray-500 font-medium flex items-center gap-2">
                                    Device: <span className="text-gray-900">{alert.device_name || alert.device_serial}</span>
                                </div>
                            </div>
                        </div>
                    );
                })}
                {alerts.length === 0 && (
                    <div className="p-12 text-center text-gray-400 bg-white rounded-xl border border-dashed border-gray-200">
                        No active alerts. System is running smoothly.
                    </div>
                )}
            </div>
        </div>
    );
};

export default Alerts;
