const db = require('../config/db');

const Device = {
  create: async (userId, deviceId, name, location) => {
    const query = `
      INSERT INTO devices (user_id, device_id, name, location)
      VALUES ($1, $2, $3, $4)
      RETURNING *;
    `;
    const { rows } = await db.query(query, [userId, deviceId, name, location]);
    return rows[0];
  },

  findByUserId: async (userId) => {
    // Fetch devices with their LATEST water log status
    const query = `
      SELECT d.*, 
             l.tank_level, 
             l.flow_rate, 
             l.pump_status,
             l.timestamp as last_update
      FROM devices d
      LEFT JOIN LATERAL (
        SELECT * FROM water_logs 
        WHERE device_id = d.id 
        ORDER BY timestamp DESC 
        LIMIT 1
      ) l ON true
      WHERE d.user_id = $1
      ORDER BY d.created_at DESC;
    `;
    const { rows } = await db.query(query, [userId]);
    return rows;
  },

  findByDeviceId: async (deviceId) => {
    const query = 'SELECT * FROM devices WHERE device_id = $1';
    const { rows } = await db.query(query, [deviceId]);
    return rows[0];
  },

  updateStatus: async (deviceId, status) => {
    const query = `
      UPDATE devices
      SET status = $1
      WHERE device_id = $2
      RETURNING *;
    `;
    const { rows } = await db.query(query, [status, deviceId]);
    return rows[0];
  },

  findAll: async () => {
    const query = `
            SELECT d.*, u.name as user_name, u.email as user_email
            FROM devices d
            LEFT JOIN users u ON d.user_id = u.id
            ORDER BY d.created_at DESC;
        `;
    const { rows } = await db.query(query);
    return rows;
  },

  assignUser: async (deviceId, userId) => {
    const query = `
            UPDATE devices
            SET user_id = $1
            WHERE id = $2
            RETURNING *;
        `;
    const { rows } = await db.query(query, [userId, deviceId]);
    return rows[0];
  },

  delete: async (id) => {
    const query = 'DELETE FROM devices WHERE id = $1 RETURNING *';
    const { rows } = await db.query(query, [id]);
    return rows[0];
  }
};

module.exports = Device;
