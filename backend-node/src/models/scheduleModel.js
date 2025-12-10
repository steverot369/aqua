const db = require('../config/db');

const Schedule = {
    createOrUpdate: async (deviceId, start, end, days) => {
        // Check if exists
        const checkQuery = 'SELECT id FROM schedules WHERE device_id = $1';
        const { rows } = await db.query(checkQuery, [deviceId]);

        if (rows.length > 0) {
            // Update
            const updateQuery = `
        UPDATE schedules
        SET time_start = $1, time_end = $2, days = $3
        WHERE device_id = $4
        RETURNING *;
      `;
            const res = await db.query(updateQuery, [start, end, days, deviceId]);
            return res.rows[0];
        } else {
            // Create
            const insertQuery = `
        INSERT INTO schedules (device_id, time_start, time_end, days)
        VALUES ($1, $2, $3, $4)
        RETURNING *;
      `;
            const res = await db.query(insertQuery, [deviceId, start, end, days]);
            return res.rows[0];
        }
    },

    getByDeviceId: async (deviceId) => {
        const query = 'SELECT * FROM schedules WHERE device_id = $1';
        const { rows } = await db.query(query, [deviceId]);
        return rows[0];
    },
};

module.exports = Schedule;
