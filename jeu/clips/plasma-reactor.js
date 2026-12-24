// 6. Plasma Reactor — brûlure, orange/rose.
import { clip } from '../anim.js';
const O = '#ff7a1e', R2 = '#ff3f8a', J = '#ffb02a';

export const HERO = {
  id: 'plasma-reactor', nom: 'Plasma Reactor', sous: 'Brûlure', col: O, col2: R2,
  skin: { skin: '#f5cfa6', shirt: '#c43a1e', shirtDark: '#9c2a12', pants: '#2a1a16', shoe: '#ff7a1e', sole: '#ff3f8a', hair: '#ff7a1e' },
  stance: clip({
    id: 'pr-stance', nom: 'Stance — Plasma Reactor', windup: 0, duree: 1.7, boucle: true, note: 'paumes ouvertes vers l’avant, chaleur qui monte',
    keys: [
      { t: 0, Root: [-2, 10, 0], N: [2, -8, 0], RS: [-66, -28, 34], LS: [-66, 28, -34], RH: [-8, 0, 6], LH: [6, 0, -6] },
      { t: .42, Root: [0, 10, 1], P: [0, .1, 0], RS: [-74, -28, 32], LS: [-74, 28, -32], e: 'ease' },
      { t: .85, Root: [-2, 10, 0], P: [0, 0, 0], RS: [-66, -28, 34], LS: [-66, 28, -34], e: 'ease' },
      { t: 1.27, Root: [-1, 10, -1], P: [0, .08, 0], RS: [-62, -28, 36], LS: [-62, 28, -36], e: 'ease' },
      { t: 1.7, Root: [-2, 10, 0], P: [0, 0, 0], RS: [-66, -28, 34], LS: [-66, 28, -34], e: 'ease' },
    ],
    fx: [{ t: 0, type: 'aura', col: O, n: 16, r: 1.5, h: 5, dur: 1.7, p: [0, .2, 0] }],
  }),
  clips: [
    clip({
      id: 'pr-1', nom: 'Plasma Pulse', windup: .25, duree: 1.0, note: '3 pulsations autour de soi, anneaux de plasma',
      keys: [
        { t: 0, Root: [-2, 10, 0], RS: [-66, -28, 34], LS: [-66, 28, -34] },
        { t: .25, Root: [14, 0, 0], P: [0, -.25, 0], N: [-10, 0, 0], RS: [-108, -50, 48], LS: [-108, 50, -48], RH: [-20, 0, 10], LH: [-20, 0, -10], e: 'inq' },
        { t: .4, Root: [-12, 0, 0], P: [0, .2, 0], N: [-18, 0, 0], RS: [-54, -18, 54], LS: [-54, 18, -54], RH: [-8, 0, 8], LH: [-8, 0, -8], e: 'outq' },
        { t: .58, Root: [8, 0, 0], P: [0, -.1, 0], RS: [-96, -44, 46], LS: [-96, 44, -46], e: 'in' },
        { t: .7, Root: [-10, 0, 0], P: [0, .18, 0], RS: [-50, -16, 56], LS: [-50, 16, -56], e: 'outq' },
        { t: .84, Root: [6, 0, 0], P: [0, -.08, 0], RS: [-92, -42, 44], LS: [-92, 42, -44], e: 'in' },
        { t: .92, Root: [-8, 0, 0], P: [0, .16, 0], RS: [-48, -14, 56], LS: [-48, 14, -56], e: 'outq' },
        { t: 1.0, Root: [-2, 10, 0], P: [0, 0, 0], N: [2, -8, 0], RS: [-66, -28, 34], LS: [-66, 28, -34], RH: [-8, 0, 6], LH: [6, 0, -6], e: 'ease' },
      ],
      fx: [.4, .7, .92].flatMap((t, i) => [
        { t, type: 'ring', col: [O, R2, J][i], r: 9 + i * 2, from: 1, dur: .42, p: [0, .06, 0] },
        { t, type: 'sphere', col: O, r: 6 + i, from: .6, dur: .3, op: .3, p: [0, 3, 0] },
        { t, type: 'sparks', col: J, n: 14, r: 4.5, dur: .32, p: [0, 2.4, 0] },
        { t, type: 'shake', amp: .5 + i * .18, dur: .2 },
      ]),
    }),
    clip({
      id: 'pr-2', nom: 'Arc Beam', windup: .3, duree: 2.0, note: 'rayon continu avec armor, le rayon crépite',
      keys: [
        { t: 0, Root: [-2, 10, 0], RS: [-66, -28, 34], LS: [-66, 28, -34] },
        { t: .3, Root: [-12, 14, 0], P: [0, .06, -.4], N: [-10, 10, 0], RS: [-130, -40, 36], LS: [-130, 40, -36], e: 'inq' },
        { t: .44, Root: [8, 6, 0], P: [0, 0, .4], N: [4, 4, 0], RS: [-96, -14, 14], LS: [-96, 14, -14], e: 'outq' },
        { t: 1.6, Root: [12, 6, 0], P: [0, 0, .6], RS: [-100, -12, 12], LS: [-100, 12, -12], e: 'ease' },
        { t: 1.8, Root: [2, 8, 0], P: [0, 0, .4], RS: [-74, -22, 28], LS: [-74, 22, -28], e: 'out' },
        { t: 2.0, Root: [-2, 10, 0], P: [0, 0, .3], N: [2, -8, 0], RS: [-66, -28, 34], LS: [-66, 28, -34], e: 'ease' },
      ],
      fx: [
        { t: .3, type: 'aura', col: O, n: 16, r: 1.2, h: 3, dur: .2, p: [0, 4.6, -.5] },
        { t: .44, type: 'beam', col: O, len: 30, w: 1.1, dur: 1.2, p: [0, 4.4, 1.2], ry: 0 },
        { t: .44, type: 'ring', col: J, r: 4, from: .5, dur: .3, plat: false, p: [0, 4.4, 1.4] },
        { t: .44, type: 'shake', amp: .5, dur: 1.2 },
      ].concat(Array.from({ length: 7 }, (_, i) => ({ t: .5 + i * .16, type: 'sparks', col: J, n: 8, r: 3, dur: .26, p: [0, 4.4, 4 + i * 2.6] })))
        .concat(Array.from({ length: 4 }, (_, i) => ({ t: .6 + i * .28, type: 'ring', col: R2, r: 5, from: .8, dur: .3, plat: false, p: [0, 4.4, 6 + i * 4] }))),
    }),
    clip({
      id: 'pr-3', nom: 'Plasma Shield', windup: .2, duree: 3.2, note: 'bouclier de plasma pendant 3 s, sphère qui brûle',
      keys: [
        { t: 0, Root: [-2, 10, 0], RS: [-66, -28, 34], LS: [-66, 28, -34] },
        { t: .2, Root: [10, 0, 0], P: [0, -.2, 0], RS: [-100, -46, 44], LS: [-100, 46, -44], e: 'inq' },
        { t: .36, Root: [-8, 0, 0], P: [0, .14, 0], N: [-10, 0, 0], RS: [-124, -34, 40], LS: [-124, 34, -40], RH: [-12, 0, 8], LH: [-12, 0, -8], e: 'outq' },
        { t: 1.4, Root: [-6, 0, 0], P: [0, .1, 0], RS: [-120, -36, 42], LS: [-120, 36, -42], e: 'ease' },
        { t: 2.4, Root: [-8, 0, 0], P: [0, .14, 0], RS: [-126, -32, 40], LS: [-126, 32, -40], e: 'ease' },
        { t: 2.9, Root: [6, 6, 0], P: [0, 0, 0], RS: [-82, -26, 32], LS: [-82, 26, -32], e: 'out' },
        { t: 3.2, Root: [-2, 10, 0], N: [2, -8, 0], RS: [-66, -28, 34], LS: [-66, 28, -34], RH: [-8, 0, 6], LH: [6, 0, -6], e: 'ease' },
      ],
      fx: [
        { t: .36, type: 'sphere', col: O, r: 4.6, dur: 2.5, op: .3, tenu: true, p: [0, 3.2, 0] },
        { t: .36, type: 'ring', col: J, r: 6, from: 1, dur: .4, p: [0, .06, 0] },
        { t: .36, type: 'aura', col: R2, n: 34, r: 4.4, h: 6, dur: 2.5, p: [0, .3, 0] },
        { t: .36, type: 'decal', col: O, r: 5, dur: 2.5, op: .25, p: [0, 0, 0], spin: 1.1 },
        { t: .36, type: 'shake', amp: .4, dur: .25 },
        { t: 2.86, type: 'ring', col: O, r: 10, from: 4.6, dur: .4, p: [0, .06, 0] },
        { t: 2.86, type: 'sparks', col: J, n: 22, r: 6, dur: .4, p: [0, 3, 0] },
      ],
    }),
    clip({
      id: 'pr-4', nom: 'Overload Orb', windup: .4, duree: .9, note: 'gros orbe instable, explosion de 11 studs',
      keys: [
        { t: 0, Root: [-2, 10, 0], RS: [-66, -28, 34], LS: [-66, 28, -34] },
        { t: .4, Root: [-14, 18, -6], P: [0, .1, -.3], N: [-14, 12, 0], RS: [-156, -36, 30], LS: [-120, 40, -36], e: 'inq' },
        { t: .54, Root: [12, -14, 6], P: [0, 0, .8], N: [8, -8, 0], RS: [-74, 8, 14], LS: [-60, 28, -26], e: 'outq' },
        { t: .7, Root: [6, -4, 2], P: [0, 0, .7], RS: [-54, -10, 24], LS: [-62, 26, -30], e: 'out' },
        { t: .9, Root: [-2, 10, 0], P: [0, 0, .6], N: [2, -8, 0], RS: [-66, -28, 34], LS: [-66, 28, -34], e: 'ease' },
      ],
      fx: [
        { t: .22, type: 'aura', col: O, n: 20, r: 1.3, h: 2.6, dur: .34, p: [1, 6.2, -.8] },
        { t: .54, type: 'orb', col: O, col2: J, r: 1.5, dur: .5, p: [1, 5, 1.6], vers: [0, 3.2, 14] },
        { t: .54, type: 'sparks', col: J, n: 12, r: 2.4, dur: .3, p: [1, 5, 1.6] },
        { t: 1.04, type: 'flash', col: J, a: .3, dur: .18 },
        { t: 1.04, type: 'sphere', col: O, r: 11, from: 1, dur: .5, op: .5, p: [0, 3.2, 14] },
        { t: 1.04, type: 'sphere', col: R2, r: 7, from: .6, dur: .4, op: .5, p: [0, 3.2, 14] },
        { t: 1.04, type: 'ring', col: J, r: 12, from: 1, dur: .55, p: [0, .06, 14] },
        { t: 1.04, type: 'sparks', col: J, n: 30, r: 9, dur: .55, p: [0, 2.6, 14] },
        { t: 1.04, type: 'dust', n: 20, r: 7, dur: .8, col: '#6b4a3a', p: [0, .1, 14] },
        { t: 1.04, type: 'shake', amp: 1.3, dur: .4 },
      ],
      suite: 1.4,
    }),
  ],
  ult: clip({
    id: 'pr-ult', nom: 'ULT — Plasma Overdrive', windup: 1.2, duree: 4.0, note: 'méga rayon de 110 studs, 14 de large, écran saturé',
    cine: { lent: [[1.26, 1.56, 3]], sombre: [0.25, 4.50], orbite: [
      { t: 0, d: 23.2, az: .55, h: 5.2, lh: 3.2, fov: 50 }, { t: .7, d: 18.8, az: 1.2, h: 4.4, lh: 3.2, fov: 48 },
      { t: 1.25, d: 15.2, az: 1.8, h: 3.6, lh: 3.6, fov: 44 }, { t: 1.5, d: 29, az: 2.6, h: 5.5, lh: 3.6, lf: 8, fov: 56 },
      { t: 2.6, d: 37.7, az: 3.4, h: 7, lh: 3.4, lf: 22, fov: 58 }, { t: 3.5, d: 43.5, az: 4.0, h: 10, lh: 2.6, lf: 14, fov: 58 },
      { t: 4.0, d: 46.4, az: 4.3, h: 12, lh: 2, lf: 8, fov: 56 }] },
    keys: [
      { t: 0, Root: [-2, 10, 0], RS: [-66, -28, 34], LS: [-66, 28, -34] },
      { t: .5, Root: [18, 0, 0], P: [0, -.4, 0], N: [-16, 0, 0], RS: [-120, -58, 54], LS: [-120, 58, -54], RH: [-26, 0, 12], LH: [-26, 0, -12], e: 'ease' },
      { t: 1.0, Root: [22, 0, 0], P: [0, -.5, 0], N: [-22, 0, 0], RS: [-132, -62, 56], LS: [-132, 62, -56], e: 'ease' },
      { t: 1.2, Root: [20, 0, 0], P: [0, -.45, 0], RS: [-128, -60, 56], LS: [-128, 60, -56], e: 'ease' },
      { t: 1.4, Root: [-14, 0, 0], P: [0, .3, -.6], N: [-10, 0, 0], RS: [-96, -16, 16], LS: [-96, 16, -16], RH: [-10, 0, 8], LH: [-10, 0, -8], e: 'outq' },
      { t: 3.3, Root: [-10, 0, 0], P: [0, .2, -.4], RS: [-100, -14, 14], LS: [-100, 14, -14], e: 'ease' },
      { t: 3.7, Root: [6, 8, 0], P: [0, 0, 0], RS: [-78, -24, 30], LS: [-78, 24, -30], e: 'out' },
      { t: 4.0, Root: [-2, 10, 0], N: [2, -8, 0], RS: [-66, -28, 34], LS: [-66, 28, -34], RH: [-8, 0, 6], LH: [6, 0, -6], e: 'ease' },
    ],
    fx: [
      { t: 0.20, type: 'decal', col: O, r: 9, dur: 1.40, op: .5, sym: 'rune', p: [0, 0, 0], spin: .5 },
      { t: 0.30, type: 'rubans', col: R2, n: 10, r: 5, h: 5.5, dur: 1.30, p: [0, .4, 0] },
      { t: 1.40, type: 'dalles', n: 22, r: 7, w: 2.8, dur: 3.60, p: [0, 0, 0] },
      { t: 1.44, type: 'dust', n: 30, r: 13, dur: 3.80, col: '#b9b2a2', p: [0, .2, 0] },
      { t: .2, type: 'aura', col: O, n: 44, r: 2.4, h: 8, dur: 1.2, p: [0, .2, 0] },
      { t: .2, type: 'decal', col: R2, r: 7, dur: 1.2, op: .28, p: [0, 0, 0], spin: 1.4 },
      { t: .2, type: 'shake', amp: .4, dur: 1.15 },
      { t: .6, type: 'ring', col: O, r: 8, from: 8, dur: .5, p: [0, .06, 0], fade: .6 },
      { t: 1.0, type: 'ring', col: J, r: 10, from: 10, dur: .45, p: [0, .06, 0], fade: .6 },
      { t: 1.4, type: 'flash', col: '#ffffff', a: .8, dur: .3 },
      { t: 1.4, type: 'beam', col: O, len: 110, w: 7, dur: 2.0, p: [0, 4.2, 1.5], ry: 0 },
      { t: 1.4, type: 'beam', col: J, len: 110, w: 3.4, dur: 2.0, p: [0, 4.2, 1.5], ry: 0 },
      { t: 1.4, type: 'ring', col: R2, r: 16, from: 2, dur: .6, plat: false, p: [0, 4.2, 2] },
      { t: 1.4, type: 'ring', col: O, r: 18, from: 2, dur: .7, p: [0, .06, 0] },
      { t: 1.4, type: 'cracks', col: '#7a2a0a', n: 20, r: 14, dur: 2.0, p: [0, 0, 8] },
      { t: 1.4, type: 'shake', amp: 1.6, dur: 2.0 },
    ].concat(Array.from({ length: 9 }, (_, i) => ({ t: 1.5 + i * .2, type: 'sparks', col: J, n: 10, r: 5, dur: .3, p: [0, 4.2, 8 + i * 9] })))
      .concat(Array.from({ length: 5 }, (_, i) => ({ t: 1.6 + i * .36, type: 'ring', col: R2, r: 11, from: 2, dur: .35, plat: false, p: [0, 4.2, 6 + i * 10] })))
      .concat([{ t: 3.35, type: 'ring', col: O, r: 22, from: 3, dur: .6, p: [0, .06, 10] }, { t: 3.35, type: 'dust', n: 30, r: 14, dur: 1.0, col: '#6b4a3a', p: [0, .1, 12] }]),
  }),
};
