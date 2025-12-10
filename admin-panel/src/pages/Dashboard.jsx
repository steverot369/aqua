import React, { useEffect, useState } from 'react';
import { Users, Smartphone, Zap, AlertTriangle, ArrowUpRight } from 'lucide-react';
import api from '../services/api';

const StatCard = ({ title, value, icon: Icon, color, subValue }) => (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <div className="flex justify-between items-start">
            <div>
                <p className="text-sm font-medium text-gray-500">{title}</p>
                <h3 className="text-3xl font-bold text-gray-900 mt-2">{value}</h3>
            </div>
            <div className={`p-3 rounded-xl ${color}`}>
                <Icon size={24} className="text-white" />
            </div>
        </div>
        {subValue && (
            <div className="mt-4 flex items-center text-sm text-green-600 font-medium">
                <ArrowUpRight size={16} className="mr-1" />
                {subValue}
            </div>
        )}
    </div>
);

const Dashboard = () => {
    const [stats, setStats] = useState({
        totalUsers: 0,
        totalDevices: 0,
        activeDevices: 0,
        totalAlerts: 0
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const response = await api.get('/admin/stats');
                setStats(response.data);
            } catch (error) {
                console.error('Failed to fetch stats', error);
            } finally {
                setLoading(false);
            }
        };
        fetchStats();
    }, []);

    if (loading) return <div className="p-8">Loading dashboard...</div>;

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold text-gray-900">Dashboard Overview</h1>
                <p className="text-gray-500 mt-1">Welcome back, here's what's happening happening today.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard
                    title="Total Users"
                    value={stats.totalUsers}
                    icon={Users}
                    color="bg-blue-500"
                />
                <StatCard
                    title="Total Devices"
                    value={stats.totalDevices}
                    icon={Smartphone}
                    color="bg-indigo-500"
                />
                <StatCard
                    title="Active Devices"
                    value={stats.activeDevices}
                    icon={Zap}
                    color="bg-green-500"
                    subValue={`${Math.round((stats.activeDevices / (stats.totalDevices || 1)) * 100)}% Online`}
                />
                <StatCard
                    title="Total Alerts"
                    value={stats.totalAlerts}
                    icon={AlertTriangle}
                    color="bg-orange-500"
                />
            </div>

            {/* Placeholder for future charts or detailed lists */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 h-96 flex items-center justify-center text-gray-400">
                    Chart Placeholder (Water Usage)
                </div>
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 h-96 flex items-center justify-center text-gray-400">
                    Recent Activity Log Placeholder
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
