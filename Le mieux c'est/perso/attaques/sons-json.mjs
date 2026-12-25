// node sons-json.mjs <lot> : refait sons-lot<N>.json sans re-rendre la vidéo (même calcul des temps que lot.html)
import fs from 'fs';
globalThis.window = {};
const { LOTS } = await import('./lots.js'); const L = process.argv[2];
const CARTE = .7, PAUSE = .45; let T = .4; const SONS = [];
for (const id of LOTS[L]) { const a = (await import('./' + id + '.js')).default; const t0 = T + CARTE;
  (a.sons || []).forEach(([t, n, db]) => SONS.push([+(t0 + t).toFixed(3), n, db ?? -12])); T = t0 + a.duree + PAUSE; }
fs.writeFileSync(`sons-lot${L}.json`, JSON.stringify({ DUR: +(T + .3).toFixed(3), SONS }));
console.log('sons-lot' + L + '.json', SONS.length, 'sons, durée', (T + .3).toFixed(2));
