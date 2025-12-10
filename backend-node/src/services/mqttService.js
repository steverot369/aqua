const mqtt = require('mqtt');
const mqttConfig = require('../config/mqtt');
const db = require('../config/db');

class MQTTService {
    constructor() {
        this.client = null;
    }

    connect() {
        console.log(`📡 Connecting to MQTT Broker at ${mqttConfig.host}...`);
        this.client = mqtt.connect(mqttConfig);

        this.client.on('connect', () => {
            console.log('✅ Connected to MQTT Broker');
            this.subscribeToAll();
        });

        this.client.on('error', (err) => {
            console.error('❌ MQTT Error:', err);
        });

        this.client.on('message', (topic, message) => {
            this.handleMessage(topic, message.toString());
        });
    }

    subscribeToAll() {
        // Subscribe to all device statuses and alerts
        // Format: aqua/{device_id}/status
        this.client.subscribe('aqua/+/status');
        this.client.subscribe('aqua/+/alert');
        console.log('👂 Listening to topics: aqua/+/status, aqua/+/alert');
    }

    async handleMessage(topic, payload) {
        try {
            const data = JSON.parse(payload);
            const parts = topic.split('/');
            const deviceId = parts[1]; // aqua/device_123/status
            const type = parts[2]; // status or alert

            console.log(`📩 Msg from [${deviceId}]:`, data);

            if (type === 'status') {
                await this.updateDeviceStatus(deviceId, data);
            } else if (type === 'alert') {
                await this.logAlert(deviceId, data);
            }
        } catch (err) {
            console.error('Error processing message:', err.message);
        }
    }

    async updateDeviceStatus(deviceId, data) {
        // 1. Get Device DB ID
        const devRes = await db.query('SELECT id FROM devices WHERE device_id = $1', [deviceId]);
        if (devRes.rows.length === 0) return; // Unknown device

        const dbId = devRes.rows[0].id;

        // 2. Log Water Data (Throttle this in production!)
        const logQuery = `
      INSERT INTO water_logs (device_id, tank_level, flow_rate, pump_status)
      VALUES ($1, $2, $3, $4)
    `;
        await db.query(logQuery, [dbId, data.tank, data.flow_rate, data.pump]);

        // 3. Update Device 'Online' status
        await db.query('UPDATE devices SET status = $1 WHERE id = $2', ['online', dbId]);
    }

    async logAlert(deviceId, data) {
        const devRes = await db.query('SELECT id FROM devices WHERE device_id = $1', [deviceId]);
        if (devRes.rows.length === 0) return;

        const dbId = devRes.rows[0].id;
        const query = `
      INSERT INTO alerts (device_id, type, message)
      VALUES ($1, $2, $3)
    `;
        await db.query(query, [dbId, data.type, data.message]);
        console.log('⚠️ Alert saved to DB!');
    }

    publishControl(deviceId, command) {
        if (!this.client) return;
        const topic = `aqua/${deviceId}/control`;
        const payload = JSON.stringify({ command });
        this.client.publish(topic, payload);
        console.log(`📤 Sent command to ${topic}: ${command}`);
    }
}

module.exports = new MQTTService();
