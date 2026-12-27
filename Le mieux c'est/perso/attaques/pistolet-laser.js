// 68. Pistolet laser — trois tirs laser, et au troisième la cible se désintègre.
import { g, d } from './_base.js';
import { tenir } from './_props.js';
import { makePistolet } from '../pistolet.js';
import { vise, recul, MZ } from './_armes.js';
const D = 9, T = [.7, 1.05, 1.4], R2 = '#ff3b6b';
export default {
  id: 'pistolet-laser', num: 68, nom: 'Pistolet laser', src: 'Science-fiction', duree: 3.0, dist: D,
  att: { keys: [g(0, { RS: [-20, 0, 20] }), vise(.45, { e: 'out' }), ...T.flatMap(t => recul(t)), vise(2.2), g(3.0, { RS: [-20, 0, 20] })] },
  cib: { keys: [d(0), d(.5, { RS: [-40, -20, 40], LS: [-40, 20, -40] }), d(.75, { Root: [-10, 0, 0], RS: [-60, -20, 60], LS: [-60, 20, -60] }), d(1.35, { Root: [-10, 0, 0], RS: [-90, 0, 80], LS: [-90, 0, -80], N: [-20, 0, 0] })] },
  visage: u => u > .3 ? 'evil' : 'neutral',
  visageC: u => u > 1.05 ? 'scream' : u > .5 ? 'shocked' : 'neutral',
  maj(u, { A, C }) {
    const h = tenir(A, (() => { const W = makePistolet({ cadre: '#f2f4f8', culasse: '#dfe6f0', metal: '#20e0ff', accent: '#20e0ff' }); W.g.scale.setScalar(2.6); return W; }), 'laser'); h.visible = true;
    if (u > 1.4 && u < 1.75) { const k = (u - 1.4) / .35; C.g.scale.set(1 - .3 * k, 1 + .25 * k, 1 - .3 * k); C.spin.rotation.z += Math.sin(u * 120) * .06; }
    C.g.visible = u < 1.75;
  },
  fx: [
    ...T.flatMap(t => [{ t, type: 'beam', col: R2, len: D - MZ[2], w: .16, dur: .14, p: MZ, ry: Math.PI / 2 }, { t, type: 'sparks', col: '#ffb0c4', n: 8, r: 1.4, dur: .25, p: [0, 3.6, D] }, { t, type: 'flash', col: R2, a: .05, dur: .05 }]),
    { t: 1.4, type: 'aura', col: R2, n: 30, r: 1.4, h: 5, dur: .4, p: [0, .2, D] },
    { t: 1.75, type: 'sparks', col: R2, n: 40, r: 3.6, dur: .6, p: [0, 3, D] },
    { t: 1.75, type: 'sphere', col: R2, r: 4, from: .5, dur: .4, op: .5, p: [0, 3, D] },
    { t: 1.75, type: 'decal', col: '#3a0a1a', r: 1.8, dur: 1.2, op: .5, p: [0, 0, D] },
    { t: 1.75, type: 'shake', amp: .8, dur: .3 },
  ],
  sons: [...T.map(t => [t, 'laser', -4]), [1.4, 'static', -8], [1.75, 'boom', -6], [1.76, 'glitch', -8]],
  cam: [{ t: 0, d: 23, az: 1.05, h: 4.6, lh: 3.8, lf: 3, fov: 44 }, { t: 2.9, d: 24, az: 1.05, h: 4.8, lh: 3, lf: 5, fov: 46 }],
};
