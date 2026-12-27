// 61. Revolver — il fait tourner le revolver sur son doigt façon cow-boy, vise… un seul coup.
import { g, d, ko } from './_base.js';
import { tenir } from './_props.js';
import { makePistolet } from '../pistolet.js';
import { vise, recul, tir } from './_armes.js';
const D = 9;
export default {
  id: 'revolver', num: 61, nom: 'Revolver', src: 'Western', duree: 3.0, dist: D,
  att: { keys: [g(0, { RS: [-20, 0, 20] }), g(.3, { RS: [-60, 0, 20], N: [10, 0, 0], e: 'out' }), g(1.1, { RS: [-60, 0, 20], N: [10, 0, 0] }), vise(1.35, { e: 'out' }), vise(1.6), ...recul(1.65), vise(2.4), g(3.0, { RS: [-20, 0, 20] })] },
  cib: { keys: [d(0), d(.6, { RS: [-40, -20, 40], LS: [-40, 20, -40] }), ...ko(1.67, { recul: 4, haut: 1.4, vol: .6 })] },
  visage: u => u > .2 ? 'cool' : 'neutral',
  visageC: u => u > 2.0 ? 'dead' : u > 1.67 ? 'pain' : u > .6 ? 'scared' : 'neutral',
  maj(u, ctx) { const h = tenir(ctx.A, (() => { const W = makePistolet({ cadre: '#8a8f98', culasse: '#b9bec6', metal: '#2a2c30', accent: '#7a4a2a' }); return W; }), 'revolver'); h.visible = true; h.rotation.y = u > .3 && u < 1.15 ? (u - .3) * 22 : 0; },
  fx: [...tir(1.65, D)],
  sons: [[.4, 'coup:souffle', -16], [.7, 'coup:souffle', -16], [1.0, 'coup:souffle', -16], [1.35, 'coup:clic', -6], [1.65, 'coup:tir_lourd', 0], [2.27, 'coup:chute', -8]],
  cam: [{ t: 0, d: 20, az: 1.05, h: 4.6, lh: 3.8, lf: 1.5, fov: 40 }, { t: 1.3, d: 25, az: 1.05, h: 4.8, lh: 3.6, lf: 4, fov: 46 }, { t: 2.9, d: 27, az: 1.1, h: 5, lh: 2.6, lf: 6, fov: 46 }],
};
