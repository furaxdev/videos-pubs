// 45. Smash de volley — il lance le ballon, saute, et le smashe en pleine tête. La cible tombe, le ballon rebondit. FAHHH.
import { g, d, ko } from './_base.js';
import { ballon } from './_props.js';
const lerp = (a, b, k) => a + (b - a) * k, cl = k => Math.min(1, Math.max(0, k));
export default {
  id: 'smash-volley', num: 45, nom: 'Smash de volley', src: 'Volley-ball', duree: 3.0, dist: 9,
  att: { keys: [g(0, { LS: [-60, 0, -10] }), g(.3, { LS: [-170, 0, -10], N: [-30, 0, 0], e: 'out' }), g(.6, { Root: [6, 0, 0], P: [0, -.6, .8], LS: [-60, 0, -20], RS: [30, 0, 40], RH: [-40, 0, 4], LH: [-40, 0, -4], e: 'in' }),
    g(.9, { Root: [-20, 0, 0], P: [0, 3.0, 1.6], N: [-20, 0, 0], RS: [-200, 0, 10], LS: [-120, 0, -20], RH: [-30, 0, 4], LH: [20, 0, -4], e: 'out' }),
    g(1.02, { Root: [24, 0, 0], P: [0, 3.0, 1.9], N: [10, 0, 0], RS: [-60, 0, 10], LS: [-40, 0, -20], RH: [-40, 0, 4], LH: [20, 0, -4], e: 'outq' }),
    g(1.35, { Root: [10, 0, 0], P: [0, 0, 2.2], RS: [-40, 0, 20], e: 'in' }), g(1.6, { P: [0, 0, 2.2] }), g(3.0, { P: [0, 0, 2.2] })] },
  cib: { keys: [d(0), d(.6, { N: [-30, 0, 0] }), d(1.1, { e: 'snap' }), ...ko(1.12, { recul: 3.5, haut: 1.4, vol: .6 })] },
  visageC: u => u > 1.12 ? 'dizzy' : u > .5 ? 'surprised' : 'neutral',
  maj(u, ctx) {
    const B = ballon(ctx), { S, local } = ctx; B.g.visible = u < 2.95;
    let p;  // [droite, haut, avant] en studs, repère de l'attaquant
    if (u < .3) p = [-.6, 3.4, .8];
    else if (u < .95) { const k = (u - .3) / .65; p = [-.3, 3.4 + 7.4 * Math.sin(Math.PI * Math.min(1, k * .78)), 1.4]; }
    else if (u < 1.1) { const k = (u - 1.0) / .1; p = [0, lerp(9.6, 4.8, cl(k)), lerp(2.2, 9, cl(k))]; }
    else { const k = (u - 1.1) / 1.4, b = Math.abs(Math.sin(Math.PI * 2.2 * k)) * 4 * (1 - k); p = [0, .55 + b, lerp(9, 3, cl(k))]; }
    const w = local(p, { x: 0, y: 0, z: 0 }); B.g.position.set(w[0] * S, w[1] * S, w[2] * S); B.g.rotation.set(u * 9, u * 5, 0);
  },
  fx: [
    { t: 1.02, type: 'ring', col: '#ffffff', r: 2.4, from: .4, dur: .2, plat: false, ry: Math.PI / 2, p: [0, 9.4, 2.4] },
    { t: 1.1, type: 'sparks', col: '#ffffff', n: 16, r: 2, dur: .3, p: [0, 4.8, 9] },
    { t: 1.1, type: 'shake', amp: .9, dur: .28 },
    { t: 1.7, type: 'dust', n: 12, r: 2.2, dur: .5, p: [0, .2, 12.5] },
  ],
  sons: [[.3, 'coup:souffle', -12], [.6, 'coup:pas', -8], [1.02, 'coup:claque', 0], [1.1, 'coup:poing', -4], [1.16, 'meme:fahhh', -5], [1.7, 'coup:chute', -7], [1.6, 'coup:pas', -12], [1.95, 'coup:pas', -16]],
  cam: [{ t: 0, d: 23, az: 1.2, h: 5.5, lh: 4.6, lf: 3.5, fov: 48 }, { t: 2.9, d: 23, az: 1.25, h: 5.2, lh: 2.2, lf: 6, fov: 48 }],
};
