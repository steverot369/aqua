-- AquaSmart Database Schema

-- 1. Users Table
CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(20) DEFAULT 'user', -- user/admin
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. Devices Table
CREATE TABLE IF NOT EXISTS devices (
    id SERIAL PRIMARY KEY,
    device_id VARCHAR(50) UNIQUE NOT NULL, -- Printed on the device
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    name VARCHAR(255),
    location VARCHAR(255),
    status VARCHAR(20) DEFAULT 'offline', -- online/offline
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 3. Schedules Table
CREATE TABLE IF NOT EXISTS schedules (
    id SERIAL PRIMARY KEY,
    device_id INTEGER REFERENCES devices(id) ON DELETE CASCADE,
    time_start TIME NOT NULL,
    time_end TIME NOT NULL,
    days VARCHAR(255), -- e.g. ["Mon","Tue","Wed"] stored as JSON string or CSV
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 4. Water Logs Table
CREATE TABLE IF NOT EXISTS water_logs (
    id SERIAL PRIMARY KEY,
    device_id INTEGER REFERENCES devices(id) ON DELETE CASCADE,
    tank_level VARCHAR(20), -- empty, mid, full
    flow_rate INTEGER,
    pump_status VARCHAR(10), -- on/off
    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 5. Alerts Table
CREATE TABLE IF NOT EXISTS alerts (
    id SERIAL PRIMARY KEY,
    device_id INTEGER REFERENCES devices(id) ON DELETE CASCADE,
    type VARCHAR(50) NOT NULL, -- dry_run, tank_full, offline, error
    message TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
