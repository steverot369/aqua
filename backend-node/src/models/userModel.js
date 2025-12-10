const db = require('../config/db');

const User = {
  create: async (name, email, passwordHash, role) => {
    const query = `
      INSERT INTO users (name, email, password, role)
      VALUES ($1, $2, $3, $4)
      RETURNING id, name, email, role, created_at;
    `;
    const { rows } = await db.query(query, [name, email, passwordHash, role || 'user']);
    return rows[0];
  },

  findByEmail: async (email) => {
    const query = 'SELECT * FROM users WHERE email = $1';
    const { rows } = await db.query(query, [email]);
    return rows[0];
  },

  findById: async (id) => {
    const query = 'SELECT id, name, email, role, created_at FROM users WHERE id = $1';
    const { rows } = await db.query(query, [id]);
    return rows[0];
  },

  findAll: async (limit, offset) => {
    let query = 'SELECT id, name, email, role, created_at FROM users ORDER BY created_at DESC';
    let params = [];

    if (limit && offset !== undefined) {
      query += ' LIMIT $1 OFFSET $2';
      params = [limit, offset];
    }

    const { rows } = await db.query(query, params);
    const countResult = await db.query('SELECT COUNT(*) FROM users');

    return {
      users: rows,
      total: parseInt(countResult.rows[0].count)
    };
  },

  delete: async (id) => {
    const query = 'DELETE FROM users WHERE id = $1 RETURNING *';
    const { rows } = await db.query(query, [id]);
    return rows[0];
  },

  update: async (id, { name, role, password }) => {
    // Dynamic query construction
    let fields = [];
    let values = [];
    let idx = 1;

    if (name) {
      fields.push(`name = $${idx++}`);
      values.push(name);
    }
    if (role) {
      fields.push(`role = $${idx++}`);
      values.push(role);
    }
    if (password) {
      fields.push(`password = $${idx++}`);
      values.push(password);
    }

    if (fields.length === 0) return null;

    values.push(id);
    const query = `UPDATE users SET ${fields.join(', ')} WHERE id = $${idx} RETURNING id, name, email, role, created_at`;

    const { rows } = await db.query(query, values);
    return rows[0];
  }
};

module.exports = User;
