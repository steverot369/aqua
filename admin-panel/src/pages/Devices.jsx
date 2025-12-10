import React, { useEffect, useState } from 'react';
import { Plus, Trash2, Smartphone, MapPin, User, Wifi, WifiOff } from 'lucide-react';
import api from '../services/api';

const Devices = () => {
    const [devices, setDevices] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isAdding, setIsAdding] = useState(false);
    const [newDevice, setNewDevice] = useState({ deviceId: '', name: '', location: '' });

    const fetchDevices = async () => {
        try {
            const response = await api.get('/admin/devices');
            setDevices(response.data);
        } catch (error) {
            console.error('Failed to fetch devices', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchDevices();
    }, []);

    const handleAdd = async (e) => {
        e.preventDefault();
        try {
            await api.post('/admin/devices', newDevice);
            setNewDevice({ deviceId: '', name: '', location: '' });
            setIsAdding(false);
            fetchDevices();
        } catch (error) {
            alert('Failed to add device');
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure?')) return;
        try {
            await api.delete(`/admin/devices/${id}`);
            setDevices(devices.filter(d => d.id !== id));
        } catch (error) {
            alert('Failed to delete device');
        }
    };

    if (loading) return <div className="p-8">Loading devices...</div>;

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold text-gray-900">Device Management</h1>
                <button
                    onClick={() => setIsAdding(!isAdding)}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700 transition-colors"
                >
                    <Plus size={20} />
                    Add Device
                </button>
            </div>

            {isAdding && (
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 animate-in fade-in slide-in-from-top-4">
                    <h3 className="font-semibold mb-4">Register New Device</h3>
                    <form onSubmit={handleAdd} className="flex gap-4 items-end">
                        <div className="flex-1">
                            <label className="block text-sm font-medium text-gray-700 mb-1">Device ID (Serial)</label>
                            <input
                                className="w-full px-3 py-2 border rounded-lg"
                                value={newDevice.deviceId}
                                onChange={e => setNewDevice({ ...newDevice, deviceId: e.target.value })}
                                placeholder="ESP32_XXXX"
                                required
                            />
                        </div>
                        <div className="flex-1">
                            <label className="block text-sm font-medium text-gray-700 mb-1">Friendly Name</label>
                            <input
                                className="w-full px-3 py-2 border rounded-lg"
                                value={newDevice.name}
                                onChange={e => setNewDevice({ ...newDevice, name: e.target.value })}
                                placeholder="Main Pump"
                            />
                        </div>
                        <div className="flex-1">
                            <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
                            <input
                                className="w-full px-3 py-2 border rounded-lg"
                                value={newDevice.location}
                                onChange={e => setNewDevice({ ...newDevice, location: e.target.value })}
                                placeholder="Garden"
                            />
                        </div>
                        <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700">Save</button>
                    </form>
                </div>
            )}

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-gray-50 border-b border-gray-100">
                        <tr>
                            <th className="px-6 py-4 font-semibold text-gray-700">Device Info</th>
                            <th className="px-6 py-4 font-semibold text-gray-700">Detailed Status</th>
                            <th className="px-6 py-4 font-semibold text-gray-700">Assigned To</th>
                            <th className="px-6 py-4 font-semibold text-gray-700 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {devices.map((device) => (
                            <tr key={device.id} className="hover:bg-gray-50">
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-lg flex items-center justify-center">
                                            <Smartphone size={20} />
                                        </div>
                                        <div>
                                            <div className="font-medium text-gray-900">{device.name || 'Unnamed Device'}</div>
                                            <div className="text-sm text-gray-500 font-mono">{device.device_id}</div>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex flex-col gap-1">
                                        <div className={`flex items-center gap-1.5 text-xs font-medium px-2 py-1 rounded-md w-fit ${device.status === 'online' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'
                                            }`}>
                                            {device.status === 'online' ? <Wifi size={12} /> : <WifiOff size={12} />}
                                            {device.status.toUpperCase()}
                                        </div>
                                        {device.location && (
                                            <div className="flex items-center gap-1 text-xs text-gray-500">
                                                <MapPin size={12} /> {device.location}
                                            </div>
                                        )}
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-sm">
                                    {device.user_name ? (
                                        <div className="flex items-center gap-2">
                                            <User size={14} className="text-gray-400" />
                                            <span className="text-gray-900 font-medium">{device.user_name}</span>
                                        </div>
                                    ) : (
                                        <span className="text-gray-400 italic">Unassigned</span>
                                    )}
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <button
                                        onClick={() => handleDelete(device.id)}
                                        className="text-gray-400 hover:text-red-500 transition-colors"
                                    >
                                        <Trash2 size={18} />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {devices.length === 0 && (
                    <div className="p-8 text-center text-gray-500">No devices found.</div>
                )}
            </div>
        </div>
    );
};

export default Devices;
