// node anim.js rko [--sans-ralenti] → rko.mp4 (vitesse réelle puis ralenti ×0,4) + rko-planche.png (images clés)
const { chromium } = require('playwright'), path = require('path'), http = require('http'), fs = require('fs'), { spawn, execFileSync } = require('child_process');
const NAME = process.argv[2] || 'rko', ROOT = __dirname, FPS = 30, TYPES = { '.html': 'text/html', '.js': 'text/javascript' };
const srv = http.createServer((q, r) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
srv.listen(0, '127.0.0.1', async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), p = await b.newPage({ viewport: { width: 720, height: 1280 } });
  p.on('pageerror', e => { console.error('ERR', e.message); process.exit(1); });
  await p.goto(`http://127.0.0.1:${srv.address().port}/${NAME}.html`); await p.waitForFunction(() => window.READY === true, null, { timeout: 120000 });
  const DUR = await p.evaluate(() => window.DUR), SLOW = .4, RALENTI = !process.argv.includes('--sans-ralenti');
  // temps à rendre : vitesse réelle, puis ralenti
  const ts = []; for (let i = 0; i < DUR * FPS; i++) ts.push(i / FPS); if (RALENTI) for (let i = 0; i < DUR * FPS / SLOW; i++) ts.push(i * SLOW / FPS);
  const tmp = fs.mkdtempSync('/tmp/anim-'), ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-i', '-', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '18', path.join(ROOT, NAME + '.mp4')], { stdio: ['pipe', 'inherit', 'inherit'] });
  const keys = [];
  for (let i = 0; i < ts.length; i++) {
    await p.evaluate(t => renderFrame(t), ts[i]); const buf = await p.locator('#c').screenshot({ type: 'jpeg', quality: 92 });
    if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
    if (i < DUR * FPS && i % 4 === 0) { const f = `${tmp}/${String(i).padStart(3, '0')}.jpg`; fs.writeFileSync(f, buf); keys.push(f); }
  }
  ff.stdin.end(); await new Promise(r => ff.on('close', r)); await b.close(); srv.close();
  execFileSync('python3', ['-c', `
import sys
from PIL import Image, ImageDraw
out=sys.argv[1];fs=sys.argv[2:];W,H=240,427;C=6;R=(len(fs)+C-1)//C
im=Image.new('RGB',(W*C,H*R),'white');d=ImageDraw.Draw(im)
for i,f in enumerate(fs):
  im.paste(Image.open(f).resize((W,H)),((i%C)*W,(i//C)*H)); d.text(((i%C)*W+6,(i//C)*H+6),'%.2fs'%(int(f.split('/')[-1][:3])/30),fill='black')
im.save(out)`, path.join(ROOT, NAME + '-planche.png'), ...keys]);
  console.log('OK', NAME, ts.length, 'images');
});
