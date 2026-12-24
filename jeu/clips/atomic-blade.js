// 3. Atomic Blade — lames atomiques, cyan/blanc.
import { clip } from '../anim.js';
const C = '#49d6ff', B = '#a8e4ff', C2 = '#0f9fd0';

export const HERO = {
  id: 'atomic-blade', nom: 'Atomic Blade', sous: 'Lames atomiques', col: C, col2: C2, prop: 'lame',
  skin: { skin: '#f0dcc0', shirt: '#dfe9f0', shirtDark: '#b9c8d4', pants: '#1c2733', shoe: '#49d6ff', sole: '#0f9fd0', hair: '#e8f4ff' },
  stance: clip({
    id: 'ab-stance', nom: 'Stance — Atomic Blade', windup: 0, duree: 1.7, boucle: true, note: 'lame tenue basse en arrière, corps de profil',
    keys: [
      { t: 0, Root: [2, 36, 0], N: [0, -32, 0], RS: [26, -30, 22], LS: [-54, 50, -30], RH: [-10, 0, 6], LH: [8, 0, -6] },
      { t: .42, Root: [4, 36, 1], P: [0, .09, 0], RS: [20, -30, 24], LS: [-48, 50, -32], e: 'ease' },
      { t: .85, Root: [2, 36, 0], P: [0, 0, 0], RS: [26, -30, 22], LS: [-54, 50, -30], e: 'ease' },
      { t: 1.27, Root: [3, 36, -1], P: [0, .07, 0], RS: [30, -30, 20], LS: [-58, 50, -28], e: 'ease' },
      { t: 1.7, Root: [2, 36, 0], P: [0, 0, 0], RS: [26, -30, 22], LS: [-54, 50, -30], e: 'ease' },
    ],
    fx: [{ t: 0, type: 'aura', col: C, n: 10, r: 1.1, h: 3.4, dur: 1.7, p: [1.2, 1.4, -.6] }],
  }),
  clips: [
    clip({
      id: 'ab-1', nom: 'Fission Slash', windup: .2, duree: .55, note: 'coupe à distance, croissant d’énergie qui file',
      keys: [
        { t: 0, Root: [2, 36, 0], RS: [26, -30, 22], LS: [-54, 50, -30] },
        { t: .2, Root: [-6, 62, -10], P: [0, .06, -.3], N: [-8, 40, 0], RS: [-130, -60, 52], LS: [-40, 56, -36], e: 'inq' },
        { t: .3, Root: [10, -34, 10], P: [0, 0, .7], N: [6, -20, 0], RS: [-42, 36, -40], LS: [-26, 40, -28], e: 'outq' },
        { t: .42, Root: [6, -14, 4], P: [0, 0, .6], RS: [-6, 10, -10], LS: [-40, 46, -30], e: 'out' },
        { t: .55, Root: [2, 36, 0], P: [0, 0, .5], N: [0, -32, 0], RS: [26, -30, 22], LS: [-54, 50, -30], e: 'ease' },
      ],
      fx: [
        { t: .3, type: 'slash', col: B, r: 6.5, dur: .5, a0: .5, incl: .35, vole: 22, p: [.4, 4.2, 1.4], ep: .22, grow: false },
        { t: .3, type: 'slash', col: C, r: 7.6, dur: .5, a0: .5, incl: .35, vole: 22, p: [.4, 4.2, 1.4], ep: .3, grow: false, op: .6 },
        { t: .3, type: 'sparks', col: B, n: 14, r: 3, dur: .3, p: [.4, 4.2, 1.8] },
        { t: .3, type: 'shake', amp: .5, dur: .18 },
      ],
      suite: .45,
    }),
    clip({
      id: 'ab-2', nom: 'Quantum Cut', windup: .18, duree: .7, note: '2 coupes en arc large, traits blancs',
      keys: [
        { t: 0, Root: [2, 36, 0], RS: [26, -30, 22], LS: [-54, 50, -30] },
        { t: .18, Root: [-4, 70, -12], P: [0, .06, -.2], N: [-6, 44, 0], RS: [-120, -70, 58], LS: [-36, 58, -34], e: 'inq' },
        { t: .3, Root: [8, -40, 12], P: [0, 0, .8], N: [4, -24, 0], RS: [-50, 44, -46], LS: [-24, 42, -26], e: 'outq' },
        { t: .42, Root: [4, -56, -8], P: [0, 0, .9], RS: [-134, 52, -40], LS: [-30, 36, -30], e: 'in' },
        { t: .54, Root: [8, 44, 12], P: [0, 0, 1.4], N: [2, 26, 0], RS: [-44, -48, 46], LS: [-38, 52, -34], e: 'outq' },
        { t: .7, Root: [2, 36, 0], P: [0, 0, 1.3], N: [0, -32, 0], RS: [26, -30, 22], LS: [-54, 50, -30], e: 'ease' },
      ],
      fx: [
        { t: .3, type: 'slash', col: B, r: 7.5, dur: .32, a0: .4, incl: .3, p: [.6, 4.2, 2.0], ep: .25 },
        { t: .3, type: 'sparks', col: B, n: 14, r: 3.4, dur: .28, p: [.6, 4.2, 2.2] },
        { t: .3, type: 'shake', amp: .6, dur: .18 },
        { t: .54, type: 'slash', col: C, r: 8.5, dur: .36, a0: 2.6, incl: -.3, p: [-.2, 4.0, 2.2], ep: .25 },
        { t: .54, type: 'sparks', col: B, n: 18, r: 4, dur: .32, p: [-.2, 4.0, 2.4] },
        { t: .54, type: 'shake', amp: .8, dur: .22 },
        { t: .54, type: 'flash', col: B, a: .18, dur: .12 },
      ],
    }),
    clip({
      id: 'ab-3', nom: 'Blade Storm', windup: .2, duree: 1.2, note: 'tourbillon de lames autour de soi (5 coups)',
      keys: [
        { t: 0, Root: [2, 36, 0], RS: [26, -30, 22], LS: [-54, 50, -30] },
        { t: .2, Root: [8, 0, 0], P: [0, -.2, 0], RS: [-96, -54, 46], LS: [-60, 54, -40], e: 'inq' },
      ].concat(Array.from({ length: 5 }, (_, i) => ({ t: .32 + i * .17, Root: [6, 72 * (i + 1) + 36, 0], P: [0, .18, 0], RS: [-88, -16, 10], LS: [-72, 40, -34], N: [0, -18, 0], e: 'lin' })))
        .concat([{ t: 1.05, Root: [4, 396, 0], P: [0, 0, 0], RS: [-40, -34, 34], LS: [-56, 48, -32], e: 'out' }, { t: 1.2, Root: [2, 396, 0], N: [0, -32, 0], RS: [26, -30, 22], LS: [-54, 50, -30], e: 'ease' }]),
      fx: [{ t: .2, type: 'decal', col: C, r: 7, dur: 1.0, op: .22, p: [0, 0, 0], spin: 3 }]
        .concat(Array.from({ length: 5 }, (_, i) => ({ t: .32 + i * .17, type: 'slash', col: B, r: 6, dur: .3, a0: i * 1.25, plat: true, spin: 6, p: [0, 3.4, 0], ep: .25 })))
        .concat(Array.from({ length: 5 }, (_, i) => ({ t: .32 + i * .17, type: 'sparks', col: B, n: 8, r: 4.2, dur: .22, p: [0, 3.4, 0] })))
        .concat(Array.from({ length: 5 }, (_, i) => ({ t: .32 + i * .17, type: 'shake', amp: .45, dur: .14 })))
        .concat([{ t: 1.0, type: 'ring', col: C, r: 9, from: 2, dur: .4, p: [0, .06, 0] }]),
    }),
    clip({
      id: 'ab-4', nom: 'Half-Life Dash', windup: .16, duree: .65, note: 'dash tranchant, ligne d’énergie dans l’air',
      keys: [
        { t: 0, Root: [2, 36, 0], RS: [26, -30, 22], LS: [-54, 50, -30] },
        { t: .16, Root: [-12, 52, 0], P: [0, 0, -.5], RS: [36, -56, 34], LS: [-40, 56, -34], RH: [24, 0, 6], LH: [-16, 0, -6], e: 'inq' },
        { t: .3, Root: [22, 18, 0], P: [0, .1, 7.2], RS: [-70, 30, -26], LS: [-12, 36, -24], RH: [-44, 0, 8], LH: [32, 0, -8], N: [-10, 0, 0], e: 'outq' },
        { t: .46, Root: [10, 30, 0], P: [0, 0, 8.0], RS: [-14, 0, 0], LS: [-40, 44, -30], e: 'out' },
        { t: .65, Root: [2, 36, 0], P: [0, 0, 8.0], N: [0, -32, 0], RS: [26, -30, 22], LS: [-54, 50, -30], RH: [-10, 0, 6], LH: [8, 0, -6], e: 'ease' },
      ],
      fx: [
        { t: .16, type: 'ghosts', n: 6, dur: .3, col: C },
        { t: .3, type: 'beam', col: B, len: 16, w: .35, dur: .4, p: [0, 3.6, -5], ry: 0 },
        { t: .3, type: 'slash', col: C, r: 5, dur: .3, a0: 1.2, incl: .2, p: [0, 3.8, 1.6], ep: .22 },
        { t: .3, type: 'sparks', col: B, n: 16, r: 3.6, dur: .3, p: [0, 3.8, 1.8] },
        { t: .3, type: 'shake', amp: .7, dur: .2 },
      ],
    }),
  ],
  ult: clip({
    id: 'ab-ult', nom: 'ULT — Atomic Execution', windup: 1.2, duree: 2.0, note: 'lève la lame, grande coupe devant soi, écran blanc puis faille qui se referme',
    cine: { lent: [[1.22, 1.52, 3]], sombre: [0.25, 2.50], orbite: [
      { t: 0, d: 23.2, az: .55, h: 5.2, lh: 3.2, fov: 50 }, { t: 0.61, d: 19.6, az: 1.15, h: 4.4, lh: 3.2, fov: 48 },
      { t: 1.18, d: 15.9, az: 1.75, h: 3.6, lh: 3.4, fov: 45 }, { t: 1.36, d: 18.8, az: 1.9, h: 3.8, lh: 3.2, fov: 52 },
      { t: 1.74, d: 34.8, az: 2.5, h: 7, lh: 2.8, fov: 58 }, { t: 2.40, d: 43.5, az: 3.1, h: 11, lh: 2, fov: 56 }] },
    keys: [
      { t: 0, Root: [2, 36, 0], RS: [26, -30, 22], LS: [-54, 50, -30] },
      { t: .5, Root: [-10, 20, 0], P: [0, .1, 0], N: [-30, 10, 0], RS: [-172, -26, 18], LS: [-60, 40, -36], RH: [-12, 0, 8], LH: [10, 0, -8], e: 'ease' },
      { t: 1.0, Root: [-14, 14, 0], P: [0, .2, 0], N: [-36, 6, 0], RS: [-182, -20, 14], LS: [-54, 36, -34], e: 'ease' },
      { t: 1.2, Root: [-18, 10, 0], P: [0, .25, 0], N: [-40, 4, 0], RS: [-190, -16, 12], e: 'ease' },
      { t: 1.36, Root: [26, 6, 0], P: [0, -.2, 1.6], N: [34, 0, 0], RS: [-14, -4, 10], LS: [-34, 34, -30], RH: [-34, 0, 10], LH: [26, 0, -10], e: 'outq' },
      { t: 1.56, Root: [18, 8, 0], P: [0, 0, 1.6], N: [24, 0, 0], RS: [0, -8, 14], e: 'out' },
      { t: 1.85, Root: [2, 36, 0], P: [0, 0, 1.6], N: [0, -32, 0], RS: [26, -30, 22], LS: [-54, 50, -30], e: 'ease' },
      { t: 2.0, Root: [2, 36, 0], e: 'ease' },
    ],
    fx: [
      { t: 0.20, type: 'decal', col: C, r: 9, dur: 1.36, op: .5, sym: 'rune', p: [0, 0, 0], spin: .5 },
      { t: 0.30, type: 'rubans', col: B, n: 10, r: 5, h: 5.5, dur: 1.26, p: [0, .4, 0] },
      { t: 1.36, type: 'dalles', n: 22, r: 7, w: 2.8, dur: 1.64, p: [0, 0, 0] },
      { t: 1.40, type: 'dust', n: 30, r: 13, dur: 1.84, col: '#b9b2a2', p: [0, .2, 0] },
      { t: .2, type: 'aura', col: C, n: 26, r: 1.6, h: 7, dur: 1.1, p: [1, 4, -.4] },
      { t: .2, type: 'decal', col: C, r: 6, dur: 1.2, op: .2, p: [0, 0, 0] },
      { t: .6, type: 'ring', col: C, r: 6, from: 6, dur: .5, p: [0, .06, 0], fade: .6 },
      { t: 1.0, type: 'ring', col: B, r: 8, from: 8, dur: .4, p: [0, .06, 0], fade: .6 },
      { t: 1.1, type: 'sparks', col: B, n: 18, r: 4, dur: .4, p: [1, 7, 0] },
      { t: 1.36, type: 'flash', col: '#ffffff', a: .95, dur: .34 },
      { t: 1.36, type: 'slash', col: B, r: 22, dur: .55, a0: .35, incl: .25, p: [0, 4.4, 3.2], ep: .18, grow: false },
      { t: 1.4, type: 'slash', col: C, r: 26, dur: .6, a0: .35, incl: .25, p: [0, 4.4, 3.2], ep: .26, grow: false, op: .55 },
      { t: 1.42, type: 'beam', col: B, len: 34, w: .5, dur: .5, p: [0, 4.4, 1], ry: 0 },
      { t: 1.42, type: 'cracks', col: C2, n: 18, r: 14, dur: .9, p: [0, 0, 3] },
      { t: 1.42, type: 'sparks', col: B, n: 34, r: 12, dur: .6, p: [0, 4, 4] },
      { t: 1.42, type: 'shake', amp: 2.4, dur: .7 },
      { t: 1.75, type: 'ring', col: C, r: .5, from: 20, dur: .45, plat: false, p: [0, 4.4, 4], fade: .4 },
    ],
  }),
};
