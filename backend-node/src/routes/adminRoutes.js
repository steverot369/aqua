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
        const { users, total: totalUsers } = await User.findAll();
        const { devices, total: totalDevices } = await Device.findAll();
        const { total: totalAlerts } = await Alert.getAll(1); // Fetch small amount just for total count

        const activeDevices = devices.filter(d => d.status === 'online').length;

        res.json({
            totalUsers,
            totalDevices,
            activeDevices,
            totalAlerts
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Server error' });
    }
});

// --- User Management ---
router.get('/users', async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const offset = (page - 1) * limit;

        const { users, total } = await User.findAll(limit, offset);

        res.json({
            data: users,
            meta: {
                total,
                page,
                limit,
                totalPages: Math.ceil(total / limit)
            }
        });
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

router.put('/users/:id', async (req, res) => {
    try {
        const { name, role, password } = req.body;
        let updateData = { name, role };

        if (password && password.trim() !== '') {
            const salt = await bcrypt.genSalt(10);
            updateData.password = await bcrypt.hash(password, salt);
        }

        const updatedUser = await User.update(req.params.id, updateData);
        if (!updatedUser) return res.status(404).json({ error: 'User not found or no changes' });

        res.json(updatedUser);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Server error' });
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
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const offset = (page - 1) * limit;

        const { devices, total } = await Device.findAll(limit, offset);

        res.json({
            data: devices,
            meta: {
                total,
                page,
                limit,
                totalPages: Math.ceil(total / limit)
            }
        });
    } catch (error) {
        res.status(500).json({ error: 'Server error' });
    }
});

// Create new device (unassigned initially or assigned if userId provided)
router.post('/devices', async (req, res) => {
    try {
        const { deviceId, name, location, userId, model, firmwareVersion } = req.body;
        // If userId is not provided, we might need to handle NULL in DB or pass a default?
        // Schema says user_id REFERENCES users, doesn't say NOT NULL.
        // Device.create expects userId. If we want unassigned, we might need to adjust Model or pass null.
        const newDevice = await Device.create(userId || null, deviceId, name, location, model, firmwareVersion);
        res.status(201).json(newDevice);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: error.message });
    }
});

router.put('/devices/:id', async (req, res) => {
    try {
        const updatedDevice = await Device.update(req.params.id, req.body);
        res.json(updatedDevice);
    } catch (error) {
        res.status(500).json({ error: 'Server error' });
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
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 20;
        const offset = (page - 1) * limit;

        const { logs, total } = await WaterLog.getAll(limit, offset);

        res.json({
            data: logs,
            meta: {
                total,
                page,
                limit,
                totalPages: Math.ceil(total / limit)
            }
        });
    } catch (error) {
        res.status(500).json({ error: 'Server error' });
    }
});

router.get('/alerts', async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const offset = (page - 1) * limit;

        const { alerts, total } = await Alert.getAll(limit, offset);

        res.json({
            data: alerts,
            meta: {
                total,
                page,
                limit,
                totalPages: Math.ceil(total / limit)
            }
        });
    } catch (error) {
        res.status(500).json({ error: 'Server error' });
    }
});

module.exports = router;
