// 67. Pistolet à eau — un jet d'eau en pleine figure, la cible est trempée, glisse et tombe.
import { g, d, ko } from './_base.js';
import { tenir } from './_props.js';
import { makePistolet } from '../pistolet.js';
import { vise, MZ } from './_armes.js';
const D = 8;
export default {
  id: 'pistolet-eau', num: 67, nom: 'Pistolet à eau', src: 'Été', duree: 3.0, dist: D,
  att: { keys: [g(0, { RS: [-20, 0, 20] }), vise(.4, { e: 'out' }), vise(1.8, { RS: [-94, 0, -8] }), g(3.0, { RS: [-20, 0, 20] })] },
  cib: { keys: [d(0), d(.55, { RS: [-150, 0, 40], LS: [-150, 0, -40], N: [10, 0, 0] }), d(1.7, { RS: [-150, 0, 40], LS: [-150, 0, -40], N: [10, 0, 0], P: [0, 0, -.6] }),
    d(1.85, { Root: [-20, 0, 0], RS: [-170, 0, 70], LS: [-170, 0, -70], RH: [-70, 0, 0], LH: [20, 0, 0], P: [0, .4, -.8], e: 'outq' }), ...ko(2.0, { recul: 1.5, haut: .6, vol: .4, P0: [0, .4, -.8] })] },
  visage: u => u > .4 && u < 1.8 ? 'laugh' : u > .2 ? 'smirk' : 'neutral',
  visageC: u => u > 2.0 ? 'dizzy' : u > .55 ? 'disgusted' : 'neutral',
  maj(u, ctx) { const h = tenir(ctx.A, (() => { const W = makePistolet({ cadre: '#ff7a1a', culasse: '#2f9bff', metal: '#ffd21f', accent: '#ffffff' }); W.g.scale.setScalar(2.7); return W; }), 'eau'); h.visible = true; },
  fx: [
    { t: .5, type: 'beam', col: '#8fd6ff', len: D - MZ[2], w: .28, dur: 1.25, p: MZ, ry: Math.PI / 2 },
    ...[0, 1, 2, 3, 4, 5].map(i => ({ t: .55 + i * .2, type: 'sparks', col: '#bfe8ff', n: 10, r: 1.6, dur: .3, p: [0, 4.4, D] })),
    { t: .6, type: 'aura', col: '#8fd6ff', n: 20, r: 1.2, h: 4, dur: 1.6, p: [0, .2, D] },
    { t: 2.0, type: 'dust', n: 14, r: 2.4, dur: .6, col: '#bfe8ff', p: [0, .2, D + 2] },
  ],
  sons: [[.5, 'coup:eau', -2], [1.0, 'coup:eau', -6], [1.85, 'coup:souffle', -8], [2.0, 'coup:eclaboussure', -2], [2.05, 'coup:chute', -6]],
  cam: [{ t: 0, d: 23, az: 1.05, h: 4.6, lh: 3.8, lf: 3, fov: 44 }, { t: 2.9, d: 25, az: 1.1, h: 5, lh: 2.6, lf: 5, fov: 46 }],
};
