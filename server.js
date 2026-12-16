// ERUPCIÓN · servidor mínimo (sin dependencias)
// - Sirve la app (index.html, sw.js, iconos...)
// - Conecta el teléfono con la laptop por "salas" usando Server-Sent Events
// Uso local:  node server.js   → abre http://localhost:8080
// En Render:  usa la variable PORT automáticamente
const http = require('http');
const fs = require('fs');
const path = require('path');
const os = require('os');

const PORT = Number(process.env.PORT) || 8080;
const ROOT = __dirname;
const TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.json': 'application/json',
  '.webmanifest': 'application/manifest+json', '.png': 'image/png', '.svg': 'image/svg+xml', '.ico': 'image/x-icon',
  '.mp3': 'audio/mpeg', '.wav': 'audio/wav', '.css': 'text/css'
};
const rooms = new Map(); // sala -> Set de respuestas SSE

function lanIPs() {
  const out = [];
  for (const list of Object.values(os.networkInterfaces())) for (const n of list || [])
    if (n.family === 'IPv4' && !n.internal) out.push(n.address);
  return out;
}
function cleanRoom(r) { return String(r || '').replace(/[^0-9A-Za-z]/g, '').slice(0, 12); }

const server = http.createServer((req, res) => {
  const url = new URL(req.url, 'http://x');
  const p = url.pathname;

  if (p === '/info') {
    res.writeHead(200, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' });
    return res.end(JSON.stringify({ ok: true, ips: lanIPs(), port: PORT, local: !process.env.RENDER }));
  }

  if (p === '/events') {
    const room = cleanRoom(url.searchParams.get('room'));
    if (!room) { res.writeHead(400); return res.end(); }
    res.writeHead(200, { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-store', 'Connection': 'keep-alive', 'X-Accel-Buffering': 'no' });
    res.write('retry: 2000\n\n');
    if (!rooms.has(room)) rooms.set(room, new Set());
    rooms.get(room).add(res);
    const ka = setInterval(() => res.write(': ping\n\n'), 15000);
    req.on('close', () => { clearInterval(ka); const s = rooms.get(room); if (s) { s.delete(res); if (!s.size) rooms.delete(room); } });
    return;
  }

  if (p === '/send' && req.method === 'POST') {
    const room = cleanRoom(url.searchParams.get('room'));
    let body = '';
    req.on('data', c => { body += c; if (body.length > 2e6) req.destroy(); });
    req.on('end', () => {
      try { JSON.parse(body); } catch (e) { res.writeHead(400); return res.end(); }
      const s = rooms.get(room);
      const data = 'data: ' + body.replace(/\n/g, ' ') + '\n\n';
      if (s) for (const r of s) r.write(data);
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ ok: true, listeners: s ? s.size : 0 }));
    });
    return;
  }

  // archivos estáticos
  let file = p === '/' ? '/index.html' : decodeURIComponent(p);
  const full = path.normalize(path.join(ROOT, file));
  if (!full.startsWith(ROOT) || path.basename(full).startsWith('.') || full.endsWith('server.js')) { res.writeHead(404); return res.end(); }
  fs.stat(full, (err, st) => {
    if (err || !st.isFile()) {
      // cualquier otra ruta abre la app
      return fs.createReadStream(path.join(ROOT, 'index.html')).on('open', () => res.writeHead(200, { 'Content-Type': TYPES['.html'], 'Cache-Control': 'no-cache' })).pipe(res);
    }
    const ext = path.extname(full).toLowerCase();
    const noCache = ['.html', '.js', '.webmanifest'].includes(ext);
    res.writeHead(200, { 'Content-Type': TYPES[ext] || 'application/octet-stream', 'Cache-Control': noCache ? 'no-cache' : 'public, max-age=86400' });
    fs.createReadStream(full).pipe(res);
  });
});

server.listen(PORT, '0.0.0.0', () => {
  console.log('\n  🌋 ERUPCIÓN está corriendo\n');
  console.log('  En esta computadora:  http://localhost:' + PORT);
  for (const ip of lanIPs()) console.log('  Desde el teléfono:    http://' + ip + ':' + PORT + '/?movil');
  console.log('\n  (El teléfono debe estar en la misma red Wi-Fi o en el hotspot de la laptop)');
  console.log('  Para detenerlo: cierra esta ventana o presiona Ctrl+C\n');
});
