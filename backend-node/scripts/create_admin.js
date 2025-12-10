const bcrypt = require('bcrypt');
const db = require('../src/config/db');

const createAdmin = async () => {
    try {
        const name = "Admin User";
        const email = "admin@aquasmart.com";
        const password = "admin123"; // Change this
        const role = "admin";

        const salt = await bcrypt.genSalt(10);
        const passwordHash = await bcrypt.hash(password, salt);

        const query = `
            INSERT INTO users (name, email, password, role)
            VALUES ($1, $2, $3, $4)
            ON CONFLICT (email) DO UPDATE 
            SET role = $4
            RETURNING id, name, email, role;
        `;

        const { rows } = await db.query(query, [name, email, passwordHash, role]);
        console.log('✅ Admin User Created/Updated:', rows[0]);
        process.exit(0);
    } catch (error) {
        console.error('❌ Error creating admin:', error);
        process.exit(1);
    }
};

createAdmin();
