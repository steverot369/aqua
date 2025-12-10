const db = require('./src/config/db');

async function deleteBadDevice() {
    try {
        console.log('🗑️ Deleting corrupted device...');
        const res = await db.query("DELETE FROM devices WHERE device_id = $1", ['ESP32_((((001']);
        console.log(`✅ Deleted ${res.rowCount} row(s).`);
    } catch (err) {
        console.error('❌ Error:', err);
    } finally {
        process.exit();
    }
}

deleteBadDevice();
