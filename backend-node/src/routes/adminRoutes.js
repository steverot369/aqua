const express = require('express');
const router = express.Router();
const User = require('../models/userModel');
const Device = require('../models/deviceModel');
const Alert = require('../models/alertModel');
const WaterLog = require('../models/waterLogModel');
const authenticateToken = require('../utils/authMiddleware');
const bcrypt = require('bcrypt');

// Admin Middleware
const requireAdmin = (req, res, next) => {
    if (req.user && req.user.role === 'admin') {
        next();
    } else {
        res.status(403).json({ error: 'Access denied. Admin only.' });
    }
};

// Apply middleware to all routes
router.use(authenticateToken, requireAdmin);

// Dashboard Stats
router.get('/stats', async (req, res) => {
    try {
        const users = await User.findAll();
        const devices = await Device.findAll();
        const alerts = await Alert.getAll(100);

        const activeDevices = devices.filter(d => d.status === 'online').length;

        res.json({
            totalUsers: users.length,
            totalDevices: devices.length,
            activeDevices,
            totalAlerts: alerts.length
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Server error' });
    }
});

// --- User Management ---
router.get('/users', async (req, res) => {
    try {
        const users = await User.findAll();
        res.json(users);
    } catch (error) {
        res.status(500).json({ error: 'Server error' });
    }
});

router.post('/users', async (req, res) => {
    try {
        const { name, email, password, role } = req.body;
        // Hash password
        const salt = await bcrypt.genSalt(10);
        const passwordHash = await bcrypt.hash(password, salt);

        const newUser = await User.create(name, email, passwordHash, role);
        res.status(201).json(newUser);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

router.delete('/users/:id', async (req, res) => {
    try {
        await User.delete(req.params.id);
        res.json({ message: 'User deleted' });
    } catch (error) {
        res.status(500).json({ error: 'Server error' });
    }
});

// --- Device Management ---
router.get('/devices', async (req, res) => {
    try {
        const devices = await Device.findAll();
        res.json(devices);
    } catch (error) {
        res.status(500).json({ error: 'Server error' });
    }
});

// Create new device (unassigned initially or assigned if userId provided)
router.post('/devices', async (req, res) => {
    try {
        const { deviceId, name, location, userId } = req.body;
        // If userId is not provided, we might need to handle NULL in DB or pass a default?
        // Schema says user_id REFERENCES users, doesn't say NOT NULL.
        // Device.create expects userId. If we want unassigned, we might need to adjust Model or pass null.
        const newDevice = await Device.create(userId || null, deviceId, name, location);
        res.status(201).json(newDevice);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: error.message });
    }
});

router.put('/devices/:id/assign', async (req, res) => {
    try {
        const { userId } = req.body;
        const device = await Device.assignUser(req.params.id, userId);
        res.json(device);
    } catch (error) {
        res.status(500).json({ error: 'Server error' });
    }
});

router.delete('/devices/:id', async (req, res) => {
    try {
        await Device.delete(req.params.id);
        res.json({ message: 'Device deleted' });
    } catch (error) {
        res.status(500).json({ error: 'Server error' });
    }
});

// --- Logs & Alerts ---
router.get('/logs', async (req, res) => {
    try {
        const logs = await WaterLog.getAll(200);
        res.json(logs);
    } catch (error) {
        res.status(500).json({ error: 'Server error' });
    }
});

router.get('/alerts', async (req, res) => {
    try {
        const alerts = await Alert.getAll(100);
        res.json(alerts);
    } catch (error) {
        res.status(500).json({ error: 'Server error' });
    }
});

module.exports = router;
