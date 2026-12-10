const { chromium } = require('playwright'); const path = require('path');
(async () => { const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1080, height: 1920 } }); const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  await p.goto('file://' + path.join(__dirname, 'index.html')); await p.waitForTimeout(300);
  const T = +process.argv[2] || 3;
  for (let n = 0; n <= 4; n++) { await p.evaluate(([n, t]) => window.drawPage(n, t), [n, T]); await p.screenshot({ path: path.join(__dirname, 'p' + n + '.png') }); }
  console.log('erreurs:', errs.length ? errs : 'aucune'); await b.close(); })();
