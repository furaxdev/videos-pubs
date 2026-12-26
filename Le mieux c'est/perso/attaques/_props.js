// Accessoires créés à la demande par les attaques (épée, Stand…). Toujours remis invisibles en fin d'attaque.
import * as THREE from 'three';
import { makeHero } from '../hero.js';
const S = .4;
const M = (c, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: .35, metalness: .4 }, o));
// Épée dans la main droite : la lame prolonge le bras (bras tendu → lame tendue).
export function epee(P, { lame = '#cfd6de', garde = '#c8a24a', long = 4.2, nom = 'epee' } = {}) {
  const k = '__' + nom; if (P[k]) return P[k];
  const g = new THREE.Group(); g.position.set(0, -.8, 0); P.armR.add(g);
  const add = (geo, mat, y) => { const o = new THREE.Mesh(geo, mat); o.position.y = y; o.castShadow = true; g.add(o); return o; };
  add(new THREE.BoxGeometry(.24 * S, .9 * S, .24 * S), M('#24242a', { metalness: .1, roughness: .7 }), .05);
  add(new THREE.BoxGeometry(.85 * S, .16 * S, .34 * S), M(garde, { metalness: .7, roughness: .3 }), -.18 * S);
  add(new THREE.BoxGeometry(.3 * S, long * S, .07 * S), M(lame, { metalness: .8, roughness: .2 }), -.3 * S - long * S / 2);
  g.visible = false; P[k] = g; return g;
}
// Le Stand (JoJo) : un perso violet un peu plus grand, créé une fois.
export function stand(ctx) {
  if (ctx.__stand) return ctx.__stand;
  const h = makeHero({ skin: '#9a72ff', shirt: '#6b3fd0', shirtDark: '#4e2aa0', pants: '#4e2aa0', shoe: '#ffd21f', sole: '#ffd21f', hair: '#2a1a50' });
  h.g.traverse(o => { if (o.isMesh) { o.material = o.material.clone(); o.material.transparent = true; o.material.opacity = .82; o.material.emissive = new THREE.Color('#3a1a8a'); o.material.emissiveIntensity = .35; } });
  h.g.scale.setScalar(1.22); h.g.visible = false; ctx.sc.add(h.g); ctx.__stand = h; return h;
}
// Ballon (volley) : sphère blanche à coutures bleues/jaunes, posée dans la scène (coordonnées monde en studs via ctx.local).
export function ballon(ctx) {
  if (ctx.__ballon) return ctx.__ballon;
  const g = new THREE.Group(), r = .55 * S;
  const b = new THREE.Mesh(new THREE.SphereGeometry(r, 24, 16), M('#f4f2ea', { metalness: 0, roughness: .6 })); b.castShadow = true; g.add(b);
  for (const [c, rx] of [['#2f5bff', 0], ['#ffc21a', Math.PI / 2]]) { const t = new THREE.Mesh(new THREE.TorusGeometry(r * 1.005, r * .07, 6, 32), M(c, { metalness: 0, roughness: .6 })); t.rotation.x = rx; g.add(t); }
  g.visible = false; ctx.sc.add(g); ctx.__ballon = { g }; return ctx.__ballon;
}
// Trou noir dans le sol (Sparta kick) : disque sombre + bord en terre.
export function trou(ctx, r = 3.2) {
  if (ctx.__trou) return ctx.__trou;
  const g = new THREE.Group();
  const bord = new THREE.Mesh(new THREE.CircleGeometry(r * 1.12 * S, 40), new THREE.MeshStandardMaterial({ color: '#7a5a3a', roughness: 1 }));
  const fond = new THREE.Mesh(new THREE.CircleGeometry(r * S, 40), new THREE.MeshBasicMaterial({ color: '#0b0806' }));
  bord.rotation.x = fond.rotation.x = -Math.PI / 2; bord.position.y = .004; fond.position.y = .008; g.add(bord, fond);
  g.visible = false; ctx.sc.add(g); ctx.__trou = { g }; return ctx.__trou;
}
