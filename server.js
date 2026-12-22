// Servidor local: sirve la app y guarda las canciones subidas en ./canciones
const http = require('http');
const fs = require('fs');
const path = require('path');

const ROOT = __dirname;
const SONGS = path.join(ROOT, 'canciones');
const PORT = 8080;
fs.mkdirSync(SONGS, { recursive: true });

const TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css', '.json': 'application/json', '.png': 'image/png',
  '.mp3': 'audio/mpeg', '.wav': 'audio/wav', '.ogg': 'audio/ogg', '.m4a': 'audio/mp4',
  '.flac': 'audio/flac', '.aac': 'audio/aac',
};

function safeName(name) {
  return path.basename(name).replace(/[^\w.\- ()]/g, '_');
}

http.createServer((req, res) => {
  const url = new URL(req.url, 'http://localhost');

  if (req.method === 'POST' && url.pathname === '/upload') {
    const name = safeName(url.searchParams.get('name') || 'cancion');
    const chunks = [];
    req.on('data', (c) => chunks.push(c));
    req.on('end', () => {
      let file = path.join(SONGS, name);
      const ext = path.extname(file);
      const base = path.basename(file, ext);
      for (let i = 1; fs.existsSync(file); i++) file = path.join(SONGS, `${base} (${i})${ext}`);
      fs.writeFileSync(file, Buffer.concat(chunks));
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ saved: path.basename(file) }));
    });
    return;
  }

  if (req.method === 'GET' && url.pathname === '/canciones') {
    const list = fs.readdirSync(SONGS).filter((f) => TYPES[path.extname(f).toLowerCase()]?.startsWith('audio'));
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(list));
    return;
  }

  if (url.pathname === '/favicon.ico') { res.writeHead(204); res.end(); return; }

  let rel = decodeURIComponent(url.pathname);
  if (rel.endsWith('/')) rel += 'index.html';
  const file = path.join(ROOT, rel);
  if (!file.startsWith(ROOT) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
    res.writeHead(404); res.end('not found'); return;
  }
  res.writeHead(200, { 'Content-Type': TYPES[path.extname(file).toLowerCase()] || 'application/octet-stream' });
  fs.createReadStream(file).pipe(res);
}).listen(PORT, () => console.log(`http://localhost:${PORT}  (canciones -> ${SONGS})`));
