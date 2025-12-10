const db = require('../config/db');

const Alert = {
  create: async (deviceId, type, message) => {
    const query = `
      INSERT INTO alerts (device_id, type, message)
      VALUES ($1, $2, $3)
      RETURNING *;
    `;
    const { rows } = await db.query(query, [deviceId, type, message]);
    return rows[0];
  },

  getAll: async (limit = 100, offset = 0) => {
    const query = `
      SELECT a.*, d.name as device_name, d.device_id as device_serial
      FROM alerts a
      JOIN devices d ON a.device_id = d.id
      ORDER BY a.created_at DESC
      LIMIT $1 OFFSET $2;
    `;
    const { rows } = await db.query(query, [limit, offset]);
    const countResult = await db.query('SELECT COUNT(*) FROM alerts');

    return {
      alerts: rows,
      total: parseInt(countResult.rows[0].count)
    };
  },

  getByDeviceId: async (deviceId, limit = 50) => {
    const query = `
      SELECT a.* 
      FROM alerts a
      JOIN devices d ON a.device_id = d.id
      WHERE d.device_id = $1
      ORDER BY a.created_at DESC
      LIMIT $2;
    `;
    const { rows } = await db.query(query, [deviceId, limit]);
    return rows;
  }
};

module.exports = Alert;
