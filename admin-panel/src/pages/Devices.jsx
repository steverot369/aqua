import React, { useState, useEffect } from 'react';
import { Plus, Trash2, Smartphone, MapPin, User, Wifi, WifiOff, Edit2, X, Save } from 'lucide-react';
import api from '../services/api';
import Pagination from '../components/Pagination';
import Card from '../components/Card';

const Devices = () => {
    const [devices, setDevices] = useState([]);
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [pagination, setPagination] = useState({ page: 1, limit: 10, totalPages: 1 });
    const [isAdding, setIsAdding] = useState(false);
    const [newDevice, setNewDevice] = useState({ deviceId: '', name: '', location: '', model: 'AquaSmart Basic', firmwareVersion: '1.0.0' });
    const [editingDevice, setEditingDevice] = useState(null);

    const fetchDevices = async (page = 1) => {
        try {
            const response = await api.get(`/admin/devices?page=${page}&limit=${pagination.limit}`);
            setDevices(response.data.data);
            setPagination(prev => ({ ...prev, ...response.data.meta }));
        } catch (error) {
            console.error('Failed to fetch devices', error);
        } finally {
            setLoading(false);
        }
    };

    const fetchUsers = async () => {
        try {
            const response = await api.get('/admin/users'); // Assuming this returns all users or paginated
            // For dropdown, we might want all. If API is paginated, we might need a specific 'list' endpoint or handle pagination.
            // For now, assuming standard GET /users returns enough for the dropdown or we use the paginated response.
            // If pagination is enforced, we might get { data: [], meta: ... }
            if (response.data.data) {
                setUsers(response.data.data);
            } else {
                setUsers(response.data);
            }
        } catch (error) {
            console.error('Failed to fetch users', error);
        }
    };

    useEffect(() => {
        fetchDevices(pagination.page);
        fetchUsers();
    }, [pagination.page]);

    const handleAdd = async (e) => {
        e.preventDefault();
        try {
            await api.post('/admin/devices', newDevice);
            setNewDevice({ deviceId: '', name: '', location: '', model: 'AquaSmart Basic', firmwareVersion: '1.0.0' });
            setIsAdding(false);
            fetchDevices(pagination.page);
        } catch (error) {
            alert('Failed to add device');
        }
    };

    const handleUpdate = async (e) => {
        e.preventDefault();
        try {
            await api.put(`/admin/devices/${editingDevice.id}`, editingDevice);
            // Also handle user assignment if changed
            if (editingDevice.user_id) { // explicit assignment
                await api.put(`/admin/devices/${editingDevice.id}/assign`, { userId: editingDevice.user_id });
            }
            setEditingDevice(null);
            fetchDevices(pagination.page);
        } catch (error) {
            alert('Failed to update device');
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
        <div className="space-y-6 animate-in fade-in duration-500">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Device Management</h1>
                <button
                    onClick={() => setIsAdding(!isAdding)}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700 transition-colors shadow-lg shadow-blue-500/20"
                >
                    <Plus size={20} />
                    Add Device
                </button>
            </div>

            {isAdding && (
                <Card className="p-6 mb-6 animate-in fade-in slide-in-from-top-4">
                    <h3 className="font-semibold mb-4 text-slate-800 dark:text-white">Register New Device</h3>
                    <form onSubmit={handleAdd} className="flex gap-4 items-end flex-wrap">
                        <div className="flex-1 min-w-[150px]">
                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Device ID</label>
                            <input
                                className="w-full px-3 py-2 border border-slate-200 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
                                value={newDevice.deviceId}
                                onChange={e => setNewDevice({ ...newDevice, deviceId: e.target.value })}
                                placeholder="ESP32_XXXX"
                                required
                            />
                        </div>
                        <div className="flex-1 min-w-[150px]">
                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Friendly Name</label>
                            <input
                                className="w-full px-3 py-2 border border-slate-200 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
                                value={newDevice.name}
                                onChange={e => setNewDevice({ ...newDevice, name: e.target.value })}
                                placeholder="Main Pump"
                            />
                        </div>
                        <div className="flex-1 min-w-[150px]">
                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Location</label>
                            <input
                                className="w-full px-3 py-2 border border-slate-200 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
                                value={newDevice.location}
                                onChange={e => setNewDevice({ ...newDevice, location: e.target.value })}
                                placeholder="Garden"
                            />
                        </div>
                        <div className="flex-1 min-w-[150px]">
                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Model</label>
                            <input
                                className="w-full px-3 py-2 border border-slate-200 dark:border-slate-600 rounded-lg bg-slate-50 dark:bg-slate-700/50 text-slate-900 dark:text-white"
                                value={newDevice.model}
                                onChange={e => setNewDevice({ ...newDevice, model: e.target.value })}
                            />
                        </div>
                        <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 shadow-md">Save</button>
                    </form>
                </Card>
            )}

            {editingDevice && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                    <div className="bg-white dark:bg-slate-800 rounded-xl shadow-xl w-full max-w-lg overflow-hidden border border-slate-100 dark:border-slate-700">
                        <div className="p-4 border-b border-slate-100 dark:border-slate-700 flex justify-between items-center bg-slate-50 dark:bg-slate-800/50">
                            <h3 className="font-bold text-lg text-slate-800 dark:text-white">Edit Device</h3>
                            <button onClick={() => setEditingDevice(null)} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
                                <X size={20} />
                            </button>
                        </div>
                        <form onSubmit={handleUpdate} className="p-6 space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Device Name</label>
                                    <input
                                        className="w-full px-3 py-2 border border-slate-200 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
                                        value={editingDevice.name}
                                        onChange={e => setEditingDevice({ ...editingDevice, name: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Location</label>
                                    <input
                                        className="w-full px-3 py-2 border border-slate-200 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
                                        value={editingDevice.location}
                                        onChange={e => setEditingDevice({ ...editingDevice, location: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Model</label>
                                    <input
                                        className="w-full px-3 py-2 border border-slate-200 dark:border-slate-600 rounded-lg bg-slate-50 dark:bg-slate-700/50 text-slate-500 dark:text-slate-400"
                                        value={editingDevice.model}
                                        onChange={e => setEditingDevice({ ...editingDevice, model: e.target.value })}
                                        disabled
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Firmware</label>
                                    <input
                                        className="w-full px-3 py-2 border border-slate-200 dark:border-slate-600 rounded-lg bg-slate-50 dark:bg-slate-700/50 text-slate-500 dark:text-slate-400"
                                        value={editingDevice.firmware_version}
                                        onChange={e => setEditingDevice({ ...editingDevice, firmware_version: e.target.value })}
                                        disabled
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Assigned User</label>
                                <select
                                    className="w-full px-3 py-2 border border-slate-200 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
                                    value={editingDevice.user_id || ''}
                                    onChange={e => setEditingDevice({ ...editingDevice, user_id: e.target.value })}
                                >
                                    <option value="">-- Unassigned --</option>
                                    {users.map(u => (
                                        <option key={u.id} value={u.id}>{u.name} ({u.email})</option>
                                    ))}
                                </select>
                            </div>

                            <div className="pt-4 flex justify-end gap-3">
                                <button type="button" onClick={() => setEditingDevice(null)} className="px-4 py-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg">Cancel</button>
                                <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2 shadow-md">
                                    <Save size={18} /> Save Changes
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            <Card className="overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-slate-50 dark:bg-slate-900/50 border-b border-slate-100 dark:border-slate-700">
                        <tr>
                            <th className="px-6 py-4 font-semibold text-slate-700 dark:text-slate-300">Device Info</th>
                            <th className="px-6 py-4 font-semibold text-slate-700 dark:text-slate-300">Model / Firmware</th>
                            <th className="px-6 py-4 font-semibold text-slate-700 dark:text-slate-300">Detailed Status</th>
                            <th className="px-6 py-4 font-semibold text-slate-700 dark:text-slate-300">Assigned To</th>
                            <th className="px-6 py-4 font-semibold text-slate-700 dark:text-slate-300 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                        {devices.map((device) => (
                            <tr key={device.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400 rounded-lg flex items-center justify-center">
                                            <Smartphone size={20} />
                                        </div>
                                        <div>
                                            <div className="font-medium text-slate-900 dark:text-white">{device.name || 'Unnamed Device'}</div>
                                            <div className="text-sm text-slate-500 dark:text-slate-400 font-mono">{device.device_id}</div>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="text-sm text-slate-900 dark:text-white">{device.model || 'Unknown'}</div>
                                    <div className="text-xs text-slate-500 dark:text-slate-400">v{device.firmware_version || '1.0.0'}</div>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex flex-col gap-1">
                                        <div className={`flex items-center gap-1.5 text-xs font-medium px-2 py-1 rounded-md w-fit ${device.status === 'online' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400'
                                            }`}>
                                            {device.status === 'online' ? <Wifi size={12} /> : <WifiOff size={12} />}
                                            {device.status.toUpperCase()}
                                        </div>
                                        {device.location && (
                                            <div className="flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                                                <MapPin size={12} /> {device.location}
                                            </div>
                                        )}
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-sm">
                                    {device.user_name ? (
                                        <div className="flex items-center gap-2">
                                            <User size={14} className="text-slate-400" />
                                            <span className="text-slate-900 dark:text-white font-medium">{device.user_name}</span>
                                        </div>
                                    ) : (
                                        <span className="text-slate-400 italic">Unassigned</span>
                                    )}
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <div className="flex items-center justify-end gap-2">
                                        <button
                                            onClick={() => setEditingDevice(device)}
                                            className="text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors p-1"
                                            title="Edit Device"
                                        >
                                            <Edit2 size={18} />
                                        </button>
                                        <button
                                            onClick={() => handleDelete(device.id)}
                                            className="text-slate-400 hover:text-red-500 dark:hover:text-red-400 transition-colors p-1"
                                            title="Delete Device"
                                        >
                                            <Trash2 size={18} />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {devices.length === 0 && (
                    <div className="p-8 text-center text-slate-500 dark:text-slate-400">No devices found.</div>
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

export default Devices;
