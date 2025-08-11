const http = require('http');

const hostname = '127.0.0.1';
const port = 3000;

const server = http.createServer((req, res) => {
    res.statusCode = 200;
    res.setHeader('Content-Type', 'text/plain');
    res.end('Hello World! My version is 1.0\n'); // You can change this to a new version number for testing
});

server.listen(port, hostname, () => {
    console.log(`Server running at http://${hostname}:${port}/`);
});