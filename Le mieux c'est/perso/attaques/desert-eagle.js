// 62. Desert Eagle — le gros pistolet doré : le recul lui fait presque lâcher l'arme, la cible part loin.
import { g, d, ko } from './_base.js';
import { tenir } from './_props.js';
import { makePistolet } from '../pistolet.js';
import { vise, tir } from './_armes.js';
const D = 9;
export default {
  id: 'desert-eagle', num: 62, nom: 'Desert Eagle', src: 'Armes', duree: 2.8, dist: D,
  att: { keys: [g(0, { RS: [-20, 0, 20] }), vise(.4, { e: 'out', LS: [-88, 0, 20] }), vise(1.0, { LS: [-88, 0, 20] }), vise(1.02, { e: 'snap', LS: [-88, 0, 20] }), vise(1.1, { RS: [-150, 0, -8], LS: [-140, 0, 20], Root: [-14, -10, 0], P: [0, 0, -.5], N: [-20, 10, 0], e: 'outq' }), vise(1.6, { LS: [-88, 0, 20], P: [0, 0, -.5] }), g(2.8, { RS: [-20, 0, 20], P: [0, 0, -.5] })] },
  cib: { keys: [d(0), d(.5, { RS: [-40, -20, 40], LS: [-40, 20, -40] }), ...ko(1.04, { recul: 12, haut: 3, vol: .75, tour: 360 })] },
  visage: u => u > 1.05 && u < 1.6 ? 'shocked' : u > .3 ? 'determined' : 'neutral',
  visageC: u => u > 1.9 ? 'dead' : u > 1.04 ? 'scream' : u > .5 ? 'scared' : 'neutral',
  maj(u, ctx) { const h = tenir(ctx.A, (() => { const W = makePistolet({ cadre: '#c9a23a', culasse: '#e8c860', metal: '#5a4a20', accent: '#ffffff' }); W.g.scale.setScalar(3.1); return W; }), 'deagle'); h.visible = true; },
  fx: [...tir(1.02, D, { w: .14, mz: [1.1, 4.1, 3.3] }), { t: 1.02, type: 'ring', col: '#fff3c0', r: 2.4, from: .3, dur: .25, plat: false, ry: Math.PI / 2, p: [1.1, 4.1, 3.3] }, { t: 1.02, type: 'shake', amp: 1.2, dur: .3 }, { t: 1.8, type: 'dust', n: 12, r: 2.2, dur: .5, p: [0, .2, 21] }],
  sons: [[.4, 'coup:clic', -8], [1.02, 'coup:tir_lourd', 1], [1.3, 'coup:douille', -12], [1.82, 'coup:chute', -8]],
  cam: [{ t: 0, d: 23, az: 1.05, h: 4.6, lh: 3.8, lf: 3, fov: 42 }, { t: 1.05, d: 29, az: 1.1, h: 5, lh: 3.4, lf: 8, fov: 50 }, { t: 2.7, d: 31, az: 1.2, h: 5.5, lh: 2.6, lf: 11, fov: 50 }],
};
