import React, { useEffect, useState } from 'react';
import { Users, Smartphone, Zap, AlertTriangle, ArrowUpRight } from 'lucide-react';
import { AreaChart, Area, BarChart, Bar, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import api from '../services/api';

import Card from '../components/Card';

const StatCard = ({ title, value, icon: Icon, color, subValue }) => (
    <Card className="p-6">
        <div className="flex justify-between items-start">
            <div>
                <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{title}</p>
                <h3 className="text-3xl font-bold text-slate-900 dark:text-white mt-2">{value}</h3>
            </div>
            <div className={`p-3 rounded-xl ${color} bg-opacity-10 dark:bg-opacity-20`}>
                <Icon size={24} className={`${color.replace('bg-', 'text-')}`} />
            </div>
        </div>
        {subValue && (
            <div className="mt-4 flex items-center text-sm text-green-600 font-medium">
                <ArrowUpRight size={16} className="mr-1" />
                {subValue}
            </div>
        )}
    </Card>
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
        <div className="space-y-8 animate-in fade-in duration-500">
            <div>
                <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Dashboard Overview</h1>
                <p className="text-slate-500 dark:text-slate-400 mt-1">Welcome back, here's what's happening today.</p>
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

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <Card className="p-6 h-96">
                    <h3 className="text-lg font-semibold mb-6 text-slate-800 dark:text-white">Tank Levels Distribution</h3>
                    <ResponsiveContainer width="100%" height="90%">
                        <BarChart data={[
                            { name: 'Critical (<20%)', count: 12, fill: '#ef4444' },
                            { name: 'Low (20-40%)', count: 24, fill: '#f97316' },
                            { name: 'Good (40-80%)', count: 45, fill: '#3b82f6' },
                            { name: 'Full (>80%)', count: 18, fill: '#22c55e' },
                        ]}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" strokeOpacity={0.3} />
                            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8' }} />
                            <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8' }} />
                            <Tooltip
                                cursor={{ fill: 'transparent' }}
                                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)', backgroundColor: '#1e293b', color: '#fff' }}
                            />
                            <Bar dataKey="count" radius={[4, 4, 0, 0]} barSize={40}>
                                {
                                    [{ name: 'Critical (<20%)', count: 12, fill: '#ef4444' },
                                    { name: 'Low (20-40%)', count: 24, fill: '#f97316' },
                                    { name: 'Good (40-80%)', count: 45, fill: '#3b82f6' },
                                    { name: 'Full (>80%)', count: 18, fill: '#22c55e' }
                                    ].map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.fill} />
                                    ))
                                }
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </Card>
                <Card className="p-6 h-96">
                    <h3 className="text-lg font-semibold mb-6 text-slate-800 dark:text-white">Active Devices Trend (7 Days)</h3>
                    <ResponsiveContainer width="100%" height="90%">
                        <AreaChart data={[
                            { day: 'Mon', active: 85 },
                            { day: 'Tue', active: 88 },
                            { day: 'Wed', active: 92 },
                            { day: 'Thu', active: 89 },
                            { day: 'Fri', active: 94 },
                            { day: 'Sat', active: 91 },
                            { day: 'Sun', active: 95 },
                        ]}>
                            <defs>
                                <linearGradient id="colorActive" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2} />
                                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" strokeOpacity={0.3} />
                            <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8' }} />
                            <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8' }} />
                            <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)', backgroundColor: '#1e293b', color: '#fff' }} />
                            <Area type="monotone" dataKey="active" stroke="#3b82f6" strokeWidth={2} fillOpacity={1} fill="url(#colorActive)" />
                        </AreaChart>
                    </ResponsiveContainer>
                </Card>
            </div>
        </div>
    );
};

export default Dashboard;
