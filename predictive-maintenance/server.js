const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const HOSTS = ['127.0.0.1', '::1'];
const PORT = Number(process.env.PORT || 8000);
const ROOT = __dirname;
const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.ico': 'image/x-icon',
};

function handleRequest(req, res) {
  let pathname;
  try {
    pathname = decodeURIComponent(new URL(req.url, `http://localhost:${PORT}`).pathname);
  } catch {
    res.writeHead(400).end('Bad request');
    return;
  }

  if (pathname === '/') pathname = '/index.html';
  const target = path.resolve(ROOT, `.${pathname}`);
  if (target !== ROOT && !target.startsWith(ROOT + path.sep)) {
    res.writeHead(403).end('Forbidden');
    return;
  }

  fs.stat(target, (statError, stat) => {
    if (statError || !stat.isFile()) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }).end('Not found');
      return;
    }
    res.writeHead(200, {
      'Content-Type': types[path.extname(target).toLowerCase()] || 'application/octet-stream',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
    });
    fs.createReadStream(target).pipe(res);
  });
}

let listening = 0;
let failed = 0;
for (const host of HOSTS) {
  http.createServer(handleRequest).listen(PORT, host, () => {
    listening += 1;
    console.log(`ForgeSight is running at http://${host.includes(':') ? `[${host}]` : host}:${PORT}`);
    if (listening === 1) console.log(`Open http://localhost:${PORT}`);
  }).on('error', error => {
    failed += 1;
    console.error(`Could not listen on ${host}:${PORT}: ${error.message}`);
    if (failed === HOSTS.length && listening === 0) process.exitCode = 1;
  });
}
process.on('SIGINT', () => process.exit(0));

