const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const html = path.resolve(__dirname, '../index.html');
http.createServer((req, res) => {
  if (req.url !== '/' && req.url !== '/index.html') {
    res.writeHead(404); return res.end();
  }
  res.writeHead(200, {'Content-Type':'text/html; charset=utf-8', 'Cache-Control':'no-store'});
  fs.createReadStream(html).pipe(res);
}).listen(4173, '127.0.0.1');
