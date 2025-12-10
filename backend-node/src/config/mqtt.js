require('dotenv').config();

module.exports = {
    host: process.env.MQTT_HOST || 'broker.emqx.io',
    port: process.env.MQTT_PORT || 1883,
    username: process.env.MQTT_USER, // Optional
    password: process.env.MQTT_PASSWORD, // Optional
    protocol: 'mqtt',
    family: 4, // Force IPv4
};
