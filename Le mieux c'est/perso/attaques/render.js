// node render.js stills <lot> t1 t2…   |   LOT=1 FROM= TO= OUT= node render.js   (→ vidéo muette + sons-lotN.json)
const { chromium } = require('playwright'), { spawn } = require('child_process'), path = require('path'), http = require('http'), fs = require('fs');
const FPS = 30, ROOT = path.join(__dirname, '..', '..', '..');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg' };
const srv = http.createServer((q, r) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
srv.listen(0, '127.0.0.1', async () => {
  const port = srv.address().port, stills = process.argv[2] === 'stills', lot = stills ? process.argv[3] : (process.env.LOT || '1');
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), p = await b.newPage({ viewport: { width: 720, height: 1280 } });
  p.on('pageerror', e => { console.error('ERR', e.message); process.exit(1); }); p.on('console', m => { if (m.type() === 'error') console.error('console:', m.text()); });
  const qs = process.env.IDS ? `ids=${process.env.IDS}` : `lot=${lot}`;
  await p.goto(`http://127.0.0.1:${port}/Le%20mieux%20c'est/perso/attaques/lot.html?${qs}`); await p.waitForFunction(() => window.READY === true, null, { timeout: 120000 });
  if (stills) { for (const t of process.argv.slice(4)) { await p.evaluate(t => renderFrame(t), +t); await p.locator('#c').screenshot({ path: `/tmp/claude-0/at-${t}.png` }); } await b.close(); srv.close(); return; }
  fs.writeFileSync(path.join(__dirname, `sons-lot${lot}.json`), JSON.stringify(await p.evaluate(() => ({ DUR: window.DURATION, SONS: window.SONS }))));
  const total = process.env.TO ? +process.env.TO : Math.ceil(await p.evaluate(() => window.DURATION) * FPS), out = path.join(__dirname, process.env.OUT || `lot${lot}-muet.mp4`);
  const ff = spawn('ffmpeg', ['-y', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-', '-an', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '16', '-preset', 'medium', '-movflags', '+faststart', out], { stdio: ['pipe', 'ignore', 'ignore'] });
  for (let f = +(process.env.FROM || 0); f < total; f++) { const d = await p.evaluate(t => { renderFrame(t); return document.getElementById('c').toDataURL('image/jpeg', .93); }, f / FPS); if (!ff.stdin.write(Buffer.from(d.split(',')[1], 'base64'))) await new Promise(r => ff.stdin.once('drain', r)); if (f % 60 === 0) console.log('frame', f, '/', total); }
  ff.stdin.end(); await b.close(); srv.close(); ff.on('close', c => console.log(c === 0 ? 'OK ' + out : 'ffmpeg erreur'));
});
