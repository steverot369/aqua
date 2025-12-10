const express = require('express');
const router = express.Router();
const deviceController = require('../controllers/deviceController');
const authenticateToken = require('../utils/authMiddleware');

// Protect all device routes
router.use(authenticateToken);

router.post('/add', deviceController.addDevice);
router.get('/', deviceController.getMyDevices);
router.post('/:id/control', deviceController.controlPump);
router.get('/:id/logs', deviceController.getLogs);

module.exports = router;
