const fs = require('fs');
const path = require('path');

const logFile = path.join(__dirname, 'logs', 'agent.log');

function log(message) {
    const timestamp = new Date().toISOString();
    const line = `[${timestamp}] ${message}\n`;
    fs.appendFileSync(logFile, line, { encoding: 'utf8' });
}

module.exports = log;
