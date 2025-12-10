const Schedule = require('../models/scheduleModel');
const Device = require('../models/deviceModel');

const setSchedule = async (req, res) => {
    try {
        const { deviceId } = req.params;
        const { time_start, time_end, days } = req.body;
        const userId = req.user.id; // From Auth Middleware

        // Verify ownership
        const device = await Device.findByDeviceId(deviceId);
        if (!device) return res.status(404).json({ error: 'Device not found' });
        if (device.user_id !== userId) return res.status(403).json({ error: 'Unauthorized' });

        const schedule = await Schedule.createOrUpdate(device.id, time_start, time_end, days);
        res.json(schedule);
    } catch (error) {
        console.error('Set Schedule Error:', error);
        res.status(500).json({ error: 'Server error' });
    }
};

const getSchedule = async (req, res) => {
    try {
        const { deviceId } = req.params;
        const userId = req.user.id;

        const device = await Device.findByDeviceId(deviceId);
        if (!device) return res.status(404).json({ error: 'Device not found' });
        if (device.user_id !== userId) return res.status(403).json({ error: 'Unauthorized' });

        const schedule = await Schedule.getByDeviceId(device.id);
        res.json(schedule || { message: 'No schedule set' });
    } catch (error) {
        console.error('Get Schedule Error:', error);
        res.status(500).json({ error: 'Server error' });
    }
};

module.exports = { setSchedule, getSchedule };
