const Device = require('../models/deviceModel');
const mqttService = require('../services/mqttService');

const addDevice = async (req, res) => {
    try {
        const { device_id, name, location } = req.body;
        const userId = req.user.id; // From Auth Middleware

        // Check if duplicate
        const existing = await Device.findByDeviceId(device_id);
        if (existing) {
            return res.status(400).json({ error: 'Device ID already registered' });
        }

        const device = await Device.create(userId, device_id, name, location);
        res.status(201).json(device);
    } catch (error) {
        console.error('Add Device Error:', error);
        res.status(500).json({ error: 'Server error' });
    }
};

const getMyDevices = async (req, res) => {
    try {
        const userId = req.user.id;
        const devices = await Device.findByUserId(userId);
        res.json(devices);
    } catch (error) {
        console.error('Get Devices Error:', error);
        res.status(500).json({ error: 'Server error' });
    }
};

const controlPump = async (req, res) => {
    try {
        const { id } = req.params; // device_id (string)
        const { action } = req.body; // 'pump_on' or 'pump_off'

        console.log(`🎮 Control Request received for ID: ${id}, Action: ${action}`);

        if (!['pump_on', 'pump_off'].includes(action)) {
            return res.status(400).json({ error: 'Invalid action' });
        }

        // Publish to MQTT
        mqttService.publishControl(id, action);

        res.json({ message: `Command ${action} sent to ${id}` });
    } catch (error) {
        console.error('Control Error:', error);
        res.status(500).json({ error: 'Server error' });
    }
};

const WaterLog = require('../models/waterLogModel');

const getLogs = async (req, res) => {
    try {
        const { id } = req.params;
        // Optional: Verify user owns device 'id' here for security
        const logs = await WaterLog.findByDeviceId(id);
        res.json(logs);
    } catch (error) {
        console.error('Get Logs Error:', error);
        res.status(500).json({ error: 'Server error' });
    }
};

module.exports = { addDevice, getMyDevices, controlPump, getLogs };
