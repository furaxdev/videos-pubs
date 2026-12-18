// node apercu.js → apercu.png (planche : 4 vues + 6 expressions)
const { chromium } = require('playwright'), path = require('path'), http = require('http'), fs = require('fs'), { execFileSync } = require('child_process');
const ROOT = __dirname, TYPES = { '.html': 'text/html', '.js': 'text/javascript' };
const srv = http.createServer((q, r) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
srv.listen(0, '127.0.0.1', async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), p = await b.newPage({ viewport: { width: 900, height: 1200 } });
  p.on('pageerror', e => { console.error('ERR', e.message); process.exit(1); });
  await p.goto(`http://127.0.0.1:${srv.address().port}/apercu.html`); await p.waitForFunction(() => window.READY === true, null, { timeout: 120000 });
  const shots = [['face'], ['q34'], ['side'], ['back'], ['q34', 'neutral', 0, 'walk'], ['close', 'neutral'], ['face', 'happy', 1], ['face', 'angry', .6], ['face', 'surprised'], ['face', 'pain'], ['face', 'dizzy']];
  const tmp = fs.mkdtempSync('/tmp/perso-'), files = [];
  for (let i = 0; i < shots.length; i++) { await p.evaluate(a => shot(...a), shots[i]); const f = `${tmp}/${String(i).padStart(2, '0')}.png`; await p.locator('#c').screenshot({ path: f }); files.push(f); }
  await b.close(); srv.close();
  execFileSync('python3', ['-c', `
import sys
from PIL import Image
out=sys.argv[1];fs=sys.argv[2:];W,H=450,600
im=Image.new('RGB',(W*6,H*2),'white')
for i,f in enumerate(fs): im.paste(Image.open(f).resize((W,H)),((i%6)*W,(i//6)*H))
im.save(out)`, path.join(ROOT, 'apercu.png'), ...files]);
  console.log('OK apercu.png');
});
