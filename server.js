const http = require('http');
const url = require('url');
const log = require('./logger');

const PORT = 3000;

const serer = http.createServer((req, res) => {
    const parsedUrl = url.parse(req.url, true);
    const path = parsedUrl.pathname;

    if (req.method === 'GET' && path === '/status') {
        res.writeHead(200, { 'Content-Type': 'text/plain' });
        log('Сервер получил запрос /status');
        res.end('OK');
    }
    return;
});

serer.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});

setInterval(() => {
    const now = new Date();
    const time = now.toTimeString().split(' ')[0];
    log(`Автозадача выполнена: Текущее время: ${time}`);
}, 10000);
