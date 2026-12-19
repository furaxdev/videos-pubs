// node visages-planche.js → visages.png (planche des 40 visages, 1080 × 1920)
const { chromium } = require('playwright'), path = require('path'), http = require('http'), fs = require('fs');
const ROOT = __dirname, TYPES = { '.html': 'text/html', '.js': 'text/javascript' };
const srv = http.createServer((q, r) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
srv.listen(0, '127.0.0.1', async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  p.on('pageerror', e => { console.error('ERR', e.message); process.exit(1); });
  await p.goto(`http://127.0.0.1:${srv.address().port}/visages.html`); await p.waitForFunction(() => window.READY === true, null, { timeout: 120000 });
  await p.locator('#c').screenshot({ path: path.join(ROOT, 'visages.png') }); await b.close(); srv.close(); console.log('ok');
});
