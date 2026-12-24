// usage : node render.js stills 0.5 2.5 …  |  node render.js  (→ video-muette.mp4)
// Sert le dossier en HTTP local (les modules ES de Three.js ne se chargent pas en file://).
const { chromium } = require('playwright'), { spawn } = require('child_process'), path = require('path'), http = require('http'), fs = require('fs');
const FPS = 30, ROOT = path.join(__dirname, '..');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg' };
const srv = http.createServer((q, r) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
srv.listen(0, '127.0.0.1', async () => {
  const port = srv.address().port;
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), p = await b.newPage({ viewport: { width: 1280, height: 720 } });
  p.on('pageerror', e => { console.error('ERR', e.message); process.exit(1); }); p.on('console', m => { if (m.type() === 'error') console.error('console:', m.text()); });
  await p.goto(`http://127.0.0.1:${port}/jeu/index.html?h=${process.env.HEROS || '1,2,3,4,5,6,7,8'}${process.env.ONLY ? '&only=' + process.env.ONLY : ''}${process.env.HEROS || process.env.ONLY ? '' : '&h=commun,1,2,3,4,5,6,7,8'}`); await p.waitForFunction(() => window.READY === true, null, { timeout: 120000 });
  if (process.argv[2] === 'stills') { for (const t of process.argv.slice(3)) { await p.evaluate(t => renderFrame(t), +t); await p.locator('#c').screenshot({ path: `/tmp/claude-0/j-${t}.png` }); } await b.close(); srv.close(); return; }
  const total = process.env.TO ? +process.env.TO : Math.ceil(await p.evaluate(() => window.DURATION) * FPS), out = path.join(__dirname, process.env.OUT || 'video-muette.mp4');
  const ff = spawn('ffmpeg', ['-y', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-', '-an', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '15', '-preset', 'slow', '-movflags', '+faststart', out], { stdio: ['pipe', 'ignore', 'ignore'] });
  const from = +(process.env.FROM || 0);
  for (let f = from; f < total; f++) { const d = await p.evaluate(t => { renderFrame(t); return document.getElementById('c').toDataURL('image/jpeg', .95); }, f / FPS); if (!ff.stdin.write(Buffer.from(d.split(',')[1], 'base64'))) await new Promise(r => ff.stdin.once('drain', r)); if (f % 30 === 0) console.log('frame', f, '/', total); }
  ff.stdin.end(); await b.close(); srv.close(); ff.on('close', c => console.log(c === 0 ? 'OK ' + out : 'ffmpeg erreur'));
});
