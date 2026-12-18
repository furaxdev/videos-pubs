// node stills.js page t1 t2 … → <page>-stills.png (une image par temps, pour vérifier un instant précis)
const { chromium } = require('playwright'), path = require('path'), http = require('http'), fs = require('fs'), { execFileSync } = require('child_process');
const [NAME, ...TS] = process.argv.slice(2), ROOT = __dirname, TYPES = { '.html': 'text/html', '.js': 'text/javascript' };
const srv = http.createServer((q, r) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
srv.listen(0, '127.0.0.1', async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), p = await b.newPage({ viewport: { width: 720, height: 1280 } });
  p.on('pageerror', e => { console.error('ERR', e.message); process.exit(1); });
  await p.goto(`http://127.0.0.1:${srv.address().port}/${NAME}.html`); await p.waitForFunction(() => window.READY === true, null, { timeout: 120000 });
  const tmp = fs.mkdtempSync('/tmp/st-'), fsx = [];
  for (const t of TS) { await p.evaluate(t => renderFrame(+t), t); const f = `${tmp}/${t}.jpg`; await p.locator('#c').screenshot({ path: f, type: 'jpeg' }); fsx.push(f); console.log(t, JSON.stringify(await p.evaluate(() => window.__dbg))); }
  await b.close(); srv.close();
  execFileSync('python3', ['-c', `
import sys
from PIL import Image
out=sys.argv[1];fs=sys.argv[2:];W,H=360,640
im=Image.new('RGB',(W*len(fs),H),'white')
for i,f in enumerate(fs): im.paste(Image.open(f).resize((W,H)),(i*W,0))
im.save(out)`, path.join('/tmp', NAME + '-stills.png'), ...fsx]);
});
