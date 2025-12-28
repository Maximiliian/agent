#!/usr/bin/env node
const { spawn } = require('child_process');
const fs = require('fs');
const http = require('http');
const log = require('../logger');

const args = process.argv;
const command = args[2];

if (!command) {
    console.log('команда не указана');
    console.log(' доступные команды:start, status');
    process.exit(0);
}

if (command === 'start') {
    console.log('агент запускается...');
    log('Команда start выполнена');
    const serverProcess = spawn('node', ['server.js'], {
        detached: true,
        stdio: 'ignore',
    });
    serverProcess.unref();
} else if (command === 'status') {
    log('Команда status выполнена');
    const options = {
        hostname: 'localhost',
        port: 3000,
        path: '/status',
        method: 'GET',
    };

    const req = http.request(options, (res) => {
        let data = '';
        res.on('data', (chunk) => {
            data += chunk;
        });
        res.on('end', () => {
            console.log(data);
        });
    });

    req.on('error', (error) => {
        console.log('Ошибка:', error.message);
    });

    req.end();
} else {
    console.log('неизвестная команда');
}
