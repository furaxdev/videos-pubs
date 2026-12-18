// node ville-apercu.js → ville-apercu.png (8 vues fixes de la ville)
const { chromium } = require('playwright'), path = require('path'), http = require('http'), fs = require('fs'), { execFileSync } = require('child_process');
const ROOT = __dirname, TYPES = { '.html': 'text/html', '.js': 'text/javascript' };
const srv = http.createServer((q, r) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
srv.listen(0, '127.0.0.1', async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), p = await b.newPage({ viewport: { width: 720, height: 1280 } });
  p.on('pageerror', e => { console.error('ERR', e.message); process.exit(1); }); p.on('console', m => { if (m.type() === 'error' || m.type() === 'warning') console.log('console', m.text().slice(0, 200)); });
  const t0 = Date.now(); await p.goto(`http://127.0.0.1:${srv.address().port}/ville.html`); await p.waitForFunction(() => window.READY === true, null, { timeout: 300000 }); console.log('chargé en', (Date.now() - t0) / 1000, 's');
  const views = (process.argv[2] || 'plan,aerien,centre,rue,resto,parc,maisons,police').split(','), tmp = fs.mkdtempSync('/tmp/ville-'), files = [];
  for (const v of views) { const t1 = Date.now(); await p.evaluate(v => shot(v), v); const f = `${tmp}/${v}.jpg`; await p.locator('#c').screenshot({ path: f, type: 'jpeg', quality: 90 }); files.push(f); console.log(v, (Date.now() - t1) / 1000, 's'); }
  await b.close(); srv.close();
  execFileSync('python3', ['-c', `
import sys
from PIL import Image
out=sys.argv[1];fs=sys.argv[2:];W,H=360,640;C=4;R=(len(fs)+C-1)//C
im=Image.new('RGB',(W*C,H*R),'white')
for i,f in enumerate(fs): im.paste(Image.open(f).resize((W,H)),((i%C)*W,(i//C)*H))
im.save(out)`, path.join(ROOT, 'ville-apercu.png'), ...files]);
});
