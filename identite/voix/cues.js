// usage : node cues.js <dossier-projet> → JSON {narr:[[début,fin,texte]], wipes:[…], extra:[[t,son,dB]], word:"MOT"}
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
(async () => { const dir = path.resolve(process.argv[2]), b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  await p.goto('file://' + path.join(dir, 'index.html')); await p.evaluate(() => window.ready);
  const r = await p.evaluate(() => ({ narr: NARR.map(x => [x[0], x[1], x[2]]), wipes: typeof WIPES !== 'undefined' ? WIPES : [], extra: window.SFX || [] }));
  const m = fs.readFileSync(path.join(dir, 'scene.js'), 'utf8').match(/WORD = '([^']+)'/); r.word = m ? m[1] : 'MOT';
  console.log(JSON.stringify(r)); await b.close(); })();
