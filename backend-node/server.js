require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
const authRoutes = require('./src/routes/auth');
const deviceRoutes = require('./src/routes/device');
const scheduleRoutes = require('./src/routes/schedule');
const adminRoutes = require('./src/routes/adminRoutes');

app.use('/api/auth', authRoutes);
app.use('/api/device', deviceRoutes);
app.use('/api/schedule', scheduleRoutes);
app.use('/api/admin', adminRoutes);

app.get('/', (req, res) => {
  res.send('AquaSmart Backend is Running 🚀');
});

// Database Test
const db = require('./src/config/db');

// MQTT Service
const mqttService = require('./src/services/mqttService');
mqttService.connect();

// Server Start
app.listen(PORT, async () => {
  console.log(`Server running on port ${PORT}`);
  try {
    await db.query('SELECT NOW()');
    console.log('✅ Database Connection Verified');
  } catch (err) {
    console.error('❌ Database Connection Failed:', err.message);
  }
});
