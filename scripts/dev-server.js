const crypto = require('crypto');
const http = require('http');
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..', 'public');
const port = Number(process.argv[2] || process.env.PORT || 4173);
const vercel = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'vercel.json'), 'utf8'));
const headerRules = (vercel.headers || []).map(rule => ({ pattern: new RegExp('^' + rule.source + '$'), headers: rule.headers }));
const siteHeaders = urlPath => Object.fromEntries(headerRules.filter(rule => rule.pattern.test(urlPath.split('?')[0])).flatMap(rule => rule.headers).map(header => [ header.key, header.value ]));

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon',
  '.webp': 'image/webp',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.eot': 'application/vnd.ms-fontobject',
  '.mp3': 'audio/mpeg',
  '.ogg': 'audio/ogg',
  '.wav': 'audio/wav'
};

function resolve(urlPath) {
  let pathname = urlPath.split('?')[0].split('#')[0];
  try {
    pathname = decodeURIComponent(pathname);
  } catch (error) {
    return null;
  }
  if (pathname === '/' || pathname === '') {
    pathname = '/index.html';
  }
  const target = path.resolve(root, '.' + pathname);
  if (target !== root && !target.startsWith(root + path.sep)) {
    return null;
  }
  const candidates = [ target ];
  if (!path.extname(target)) {
    candidates.push(target + '.html');
    if (!pathname.endsWith('/')) {
      candidates.push(path.join(target, 'index.html'));
    }
  }
  return candidates.find(candidate => fs.existsSync(candidate) && fs.statSync(candidate).isFile()) || null;
}

const server = http.createServer((req, res) => {
  const file = resolve(req.url);
  if (!file) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('not found');
    return;
  }
  const body = fs.readFileSync(file);
  const etag = '"' + crypto.createHash('sha1').update(body).digest('hex') + '"';
  if (req.headers['if-none-match'] === etag) {
    res.writeHead(304, { ...siteHeaders(req.url), ETag: etag, 'Cache-Control': 'no-store' });
    res.end();
    return;
  }
  res.writeHead(200, {
    ...siteHeaders(req.url),
    'Content-Type': TYPES[path.extname(file).toLowerCase()] || 'application/octet-stream',
    'Cache-Control': 'no-store',
    ETag: etag
  });
  res.end(body);
});

server.on('error', error => {
  if (error.code === 'EADDRINUSE') {
    console.error(`port ${port} is already in use`);
    process.exit(1);
  }
  throw error;
});

server.listen(port, () => {
  console.log(`serving ${root} on http://localhost:${port}`);
});
