const db = require('../config/db');

const WaterLog = {
  create: async (deviceId, tankLevel, flowRate, pumpStatus) => {
    const query = `
      INSERT INTO water_logs (device_id, tank_level, flow_rate, pump_status)
      VALUES ($1, $2, $3, $4)
      RETURNING *;
    `;
    const { rows } = await db.query(query, [deviceId, tankLevel, flowRate, pumpStatus]);
    return rows[0];
  },

  findByDeviceId: async (deviceId, limit = 50) => {
    // deviceId here is the String ID (e.g. 'ESP32_001')
    // We need to JOIN with devices table because water_logs uses the integer PK
    const query = `
      SELECT w.* 
      FROM water_logs w
      JOIN devices d ON w.device_id = d.id
      WHERE d.device_id = $1
      ORDER BY w.timestamp DESC
      LIMIT $2;
    `;
    const { rows } = await db.query(query, [deviceId, limit]);
    return rows;
  },

  getAll: async (limit = 100) => {
    const query = `
      SELECT w.*, d.name as device_name, d.device_id as device_serial 
      FROM water_logs w
      JOIN devices d ON w.device_id = d.id
      ORDER BY w.timestamp DESC
      LIMIT $1;
    `;
    const { rows } = await db.query(query, [limit]);
    return rows;
  }
};

module.exports = WaterLog;
