// 64. Uzi — rafale qui part dans tous les sens, la cible danse sous les impacts.
import { g, d, ko } from './_base.js';
import { tenir } from './_props.js';
import { makePistolet } from '../pistolet.js';
import { vise, tir } from './_armes.js';
const D = 9, T = Array.from({ length: 14 }, (_, i) => .55 + i * .065);
export default {
  id: 'uzi', num: 64, nom: 'Uzi', src: 'Armes', duree: 2.8, dist: D,
  att: { keys: [g(0, { RS: [-20, 0, 20] }), vise(.4, { e: 'out', Root: [10, -10, 0] }), ...T.map((t, i) => vise(t, { RS: [-90 - (i % 3) * 6, (i % 2 ? 6 : -6), -8], Root: [10, -10, 0], e: 'snap' })), vise(1.5, { Root: [10, -10, 0] }), g(2.8, { RS: [-20, 0, 20] })] },
  cib: { keys: [d(0), d(.5, { RS: [-40, -20, 40], LS: [-40, 20, -40] }), d(1.42, { RS: [-40, -20, 40], LS: [-40, 20, -40] }), ...ko(1.44, { recul: 5, haut: 1.6, vol: .6 })] },
  visage: u => u > .3 && u < 1.5 ? 'furious' : 'neutral',
  visageC: u => u > 1.8 ? 'dead' : u > .55 ? 'pain' : 'neutral',
  maj(u, ctx) { const h = tenir(ctx.A, (() => { const W = makePistolet({ cadre: '#1b1c1f', culasse: '#2a2c30', metal: '#111', accent: '#555' }); W.g.scale.setScalar(2.6); return W; }), 'uzi'); h.visible = true; const { C } = ctx; if (u > .55 && u < 1.44) { C.spin.rotation.z += Math.sin(u * 50) * .09; C.spin.rotation.y += Math.sin(u * 37) * .12; } },
  fx: T.flatMap((t, i) => tir(t, D, { dev: [((i * 7) % 5 - 2) * .25, ((i * 3) % 5 - 2) * .3], touche: i % 3 !== 2, impact: [((i * 5) % 5 - 2) * .4, 3 + (i % 3) * .5] })),
  sons: [...T.map(t => [t, 'coup:tir_petit', -4]), ...T.filter((_, i) => i % 3 === 0).map(t => [t + .3, 'coup:douille', -16]), [1.95, 'coup:chute', -8]],
  cam: [{ t: 0, d: 23, az: 1.05, h: 4.6, lh: 3.6, lf: 3, fov: 44 }, { t: 2.7, d: 26, az: 1.1, h: 5, lh: 2.6, lf: 6, fov: 46 }],
};
