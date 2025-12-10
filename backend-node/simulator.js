const mqtt = require('mqtt');
require('dotenv').config();

// Configuration
const BROKER = process.env.MQTT_HOST || 'broker.emqx.io';
const DEVICE_ID = 'ESP32_001'; // Must match a device in your DB
const TOPIC_STATUS = `aqua/${DEVICE_ID}/status`;
const TOPIC_CONTROL = `aqua/${DEVICE_ID}/control`;
const TOPIC_ALERT = `aqua/${DEVICE_ID}/alert`;

console.log(`🔌 Virtual Device [${DEVICE_ID}] starting...`);
console.log(`📡 Connecting to ${BROKER}...`);

const client = mqtt.connect(`mqtt://${BROKER}`, { family: 4 });

// Simulation State
let pumpStatus = 'off';
let tankLevel = 'mid'; // empty, mid, full
let flowRate = 0;

let isDryRun = false;

client.on('error', (err) => {
    console.error('❌ MQTT Connection Error:', err.message);
});

client.on('reconnect', () => {
    console.log('🔄 Reconnecting to broker...');
});

client.on('offline', () => {
    console.log('⚠️ Network Offline');
});

client.on('connect', () => {
    console.log('✅ Connected to Broker!');

    // Subscribe to control commands
    client.subscribe(TOPIC_CONTROL);

    // Start heartbeat (Status Update every 5 seconds)
    setInterval(publishStatus, 5000);

    // Simulate Tank Filling/Draining
    setInterval(simulatePhysics, 3000);
});

client.on('message', (topic, message) => {
    if (topic === TOPIC_CONTROL) {
        handleCommand(JSON.parse(message.toString()));
    }
});

function handleCommand(data) {
    console.log('📥 Received Command:', data);
    if (data.command === 'pump_on') {
        pumpStatus = 'on';
        flowRate = 18; // Normal flow
        console.log('💧 Pump Started');
    } else if (data.command === 'pump_off') {
        pumpStatus = 'off';
        flowRate = 0;
        console.log('🛑 Pump Stopped');
    }
}

function publishStatus() {
    const payload = {
        pump: pumpStatus,
        tank: tankLevel,
        flow_rate: flowRate,
        timestamp: Date.now()
    };
    client.publish(TOPIC_STATUS, JSON.stringify(payload));
    process.stdout.write('.'); // progress dot
}

function simulatePhysics() {
    // Simple logic: If pump is ON, tank fills? Or drains? 
    // Let's say this is a borewell pump filling an overhead tank.
    if (pumpStatus === 'on') {
        // Randomly simulate dry run after some time?
        if (Math.random() > 0.95 && !isDryRun) {
            triggerDryRun();
        }
    }
}

function triggerDryRun() {
    isDryRun = true;
    console.log('⚠️ DRY RUN DETECTED! Sending Alert...');
    client.publish(TOPIC_ALERT, JSON.stringify({
        type: 'dry_run',
        message: 'Water flow stopped unexpectedly during operation.'
    }));

    // Auto-protect
    pumpStatus = 'off';
    isDryRun = false;
}
