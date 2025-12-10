const express = require('express');
const router = express.Router();
const scheduleController = require('../controllers/scheduleController');
const authenticateToken = require('../utils/authMiddleware');

router.use(authenticateToken);

router.post('/:deviceId', scheduleController.setSchedule);
router.get('/:deviceId', scheduleController.getSchedule);

module.exports = router;
