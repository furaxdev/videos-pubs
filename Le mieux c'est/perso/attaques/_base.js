// Poses et réactions partagées par les attaques. Angles en degrés [X, Y, Z] (articulations Roblox R6),
// P = [droite, haut, avant] en studs. Attaquant : regarde la cible (+x). Cible : regarde l'attaquant ; « avant » = vers lui.
export const GARDE = { Root: [2, 10, 0], N: [0, -10, 0], RS: [-28, -22, 26], LS: [-30, 24, -28], RH: [-6, 0, 4], LH: [4, 0, -6] };
export const DEBOUT = { Root: [0, 0, 0], N: [0, 0, 0], RS: [-8, 0, 8], LS: [-8, 0, -8], RH: [0, 0, 0], LH: [0, 0, 0] };
export const g = (t, o = {}) => Object.assign({ t }, GARDE, o);       // clé « en garde » (+ modifs)
export const d = (t, o = {}) => Object.assign({ t }, DEBOUT, o);      // clé « debout » (+ modifs)
// Projeté en arrière et K.O. sur le dos. recul (studs), haut (hauteur du vol), vol (durée), tour (vrille en degrés)
export function ko(t, { recul = 9, haut = 2.5, vol = .55, tour = 0, P0 = [0, 0, 0] } = {}) {
  const [x0, y0, z0] = P0;
  return [
    { t, Root: [0, 0, 0], P: [x0, y0, z0], N: [0, 0, 0], RS: [-8, 0, 8], LS: [-8, 0, -8], RH: [0, 0, 0], LH: [0, 0, 0], e: 'snap' },
    { t: t + .06, Root: [-32, tour * .1, 0], P: [x0, y0 + .4, z0 - 1], N: [26, 0, 0], RS: [-40, -30, 60], LS: [-40, 30, -60], RH: [-20, 0, 0], LH: [10, 0, 0], e: 'outq' },
    { t: t + vol * .5, Root: [-70, tour * .6, 0], P: [x0, y0 + haut, z0 - recul * .6], N: [30, 0, 0], RS: [-150, -20, 40], LS: [-150, 20, -40], RH: [-30, 0, 10], LH: [-10, 0, -10], e: 'out' },
    { t: t + vol, Root: [-86, tour, 0], P: [x0, -2.05, z0 - recul], N: [20, 0, 0], RS: [-170, 0, 30], LS: [-170, 0, -30], RH: [-6, 0, 10], LH: [4, 0, -10], e: 'in' },
    { t: t + vol + .12, Root: [-80, tour, 0], P: [x0, -1.85, z0 - recul - .3], e: 'out' },
    { t: t + vol + .26, Root: [-86, tour, 0], P: [x0, -2.05, z0 - recul - .4], e: 'ease' },
  ];
}
// Tombe face contre terre (vers l'attaquant)
export function ventre(t, { avance = .6, P0 = [0, 0, 0] } = {}) {
  const [x0, y0, z0] = P0;
  return [
    { t, e: 'ease' },
    { t: t + .4, Root: [86, 0, 0], P: [x0, -2.05, z0 + avance], N: [-20, 0, 0], RS: [-170, 0, 30], LS: [-170, 0, -30], RH: [4, 0, 8], LH: [-4, 0, -8], e: 'in' },
    { t: t + .52, Root: [80, 0, 0], P: [x0, -1.9, z0 + avance], e: 'out' },
    { t: t + .64, Root: [86, 0, 0], P: [x0, -2.05, z0 + avance], e: 'ease' },
  ];
}
export const PI2 = Math.PI / 2;
// Encaisse un coup sans tomber : la tête part (côté = +1 droite / -1 gauche, 0 = en arrière), recule de « recul » studs
export function encaisse(t, { cote = 0, recul = .8, P0 = [0, 0, 0], dur = .45 } = {}) {
  const [x0, y0, z0] = P0;
  return [
    { t, Root: [0, 0, 0], P: [x0, y0, z0], N: [0, 0, 0], RS: [-8, 0, 8], LS: [-8, 0, -8], RH: [0, 0, 0], LH: [0, 0, 0], e: 'snap' },
    { t: t + .07, Root: [-16, cote * 25, cote * 10], P: [x0, y0, z0 - recul * .7], N: [18, cote * 40, cote * 20], RS: [-30, -20, 40], LS: [-30, 20, -40], RH: [-14, 0, 4], LH: [8, 0, -4], e: 'outq' },
    { t: t + dur, Root: [-6, cote * 10, 0], P: [x0, y0, z0 - recul], N: [6, cote * 12, 0], RS: [-20, -10, 20], LS: [-20, 10, -20], RH: [-4, 0, 2], LH: [2, 0, -2], e: 'ease' },
  ];
}
// Tombe sur le côté (cote +1 / -1)
export function cote(t, { s = 1, recul = 1.5, P0 = [0, 0, 0] } = {}) {
  const [x0, y0, z0] = P0;
  return [
    { t, Root: [0, 0, 0], P: [x0, y0, z0], e: 'snap' },
    { t: t + .1, Root: [-10, s * 20, s * 30], P: [x0 + s * .4, y0 + .3, z0 - recul * .4], N: [10, 0, s * 30], RS: [-60, 0, 60], LS: [-60, 0, -60], RH: [-20, 0, s * 10], LH: [10, 0, s * 10], e: 'outq' },
    { t: t + .45, Root: [-8, s * 40, s * 86], P: [x0 + s * 2, -1.7, z0 - recul], N: [0, 0, s * 20], RS: [-170, 0, 30], LS: [-170, 0, -30], RH: [0, 0, 10], LH: [0, 0, -10], e: 'in' },
    { t: t + .55, Root: [-8, s * 40, s * 80], P: [x0 + s * 2, -1.55, z0 - recul], e: 'out' },
    { t: t + .65, Root: [-8, s * 40, s * 86], P: [x0 + s * 2, -1.7, z0 - recul], e: 'ease' },
  ];
}
