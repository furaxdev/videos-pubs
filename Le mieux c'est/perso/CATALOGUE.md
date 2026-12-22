# Catalogue Roblox — « Le mieux c'est »

Modules Three.js réutilisables pour toutes les vidéos style Roblox. Tout est dans `Le mieux c'est/perso/`.

Pour un nouveau projet :

- partir de `studio.js` (`makeStudio()`, `place`, `placeFree`, `worldOf`, courbes `sm/ez/ei`) : rendu, lumière et sol déjà réglés ;

- faire un lien `node_modules` vers `../short4/node_modules` (Three.js r160) ;
- utiliser le même `importmap` que `tir.html` ;
- servir les fichiers en local avec un petit serveur HTTP (voir `anim.js`).

## Personnages

| Fichier | Fonction | Ce que c'est |
|---|---|---|
| `hero.js` | `makeHero(couleurs?)` | Perso principal aux proportions R6 : bras et jambes de même largeur, peau beige `#F2CFA3`, t-shirt bleu. Rig : `g` (sol), `spin` (centre du corps), `inner`, `armL/armR`, `legL/legR`, `head`. Expressions avec `setFace('neutral'|'happy'|'angry'|'surprised'|'pain'|'dizzy', bouche 0–1)`. |
| `serveur.js` | `makeServeur()` | Même corps que le perso, avec chemise blanche, gilet, nœud papillon rouge, tablier et moustache. |
| `mannequin.js` | `makeMannequin({ clair, fonce }?)` | **Mannequin d'entraînement gris**, sans cheveux, avec des zones gris foncé (épaules, mains, ceinture, genoux, pieds) et une cible ronde sur la poitrine. Même rig et mêmes 40 visages que le perso. C'est lui qui prend les coups dans les démos à la place du serveur. Aperçu : `mannequin.html` → `mannequin-apercu.png`. |
| `visages.js` | `drawFace(ctx, id, bouche)`, `VISAGES` | **40 expressions** pour tous les persos via `P.setFace(id, bouche 0–1)` : neutral, happy, grin, laugh, proud, relieved, wink, love, star, money, cool, smirk, tongue, kiss, blush, nervous, surprised, shocked, scared, angry, furious, scream, evil, determined, sad, cry, sob, pain, dizzy, dead, sick, disgusted, suspicious, skeptical, bored, sleepy, thinking, confused, crazy, innocent. Planche : `node visages-planche.js` → `visages.png`. |

## Mouvements

| Fichier | Fonction | Ce que c'est |
|---|---|---|
| `mouvements.js` | `allure(phase, vitesse)`, `parcours(vitesseAt, t)` | Marche et course style Roblox R6 : jambes et bras qui balancent en opposition, buste penché, balancement, petite phase de vol en course. On passe progressivement de l'arrêt (0 m/s) à la marche (≈ 1,5 m/s) puis à la course (≥ 4,5 m/s). `parcours` intègre une vitesse qui varie et donne la distance et la phase du pas : la phase suit la distance, donc les pieds ne glissent pas. Usage : `const D = parcours(vAt, t), A = allure(D.phase, D.v); place(P, { x: x0 + D.dist, ry: RIGHT, ...A });`. |

## Décors

| Fichier | Fonction | Ce que c'est |
|---|---|---|
| `ville.js` | `makeVille(scene)`, `makeVoiture(type, couleur)` | Ville entière **style Roblox** (pièces en plastique aux arêtes arrondies, picots/studs sur le dessus de chaque pièce et sur l'herbe, palette BrickColor, arbres en blocs), agrandie ×1,5 (`{ echelle }`) pour coller aux persos : voiture ≈ hauteur d'un perso, porte ≈ 1,6 ×. ≈ 320 × 320 m : 25 pâtés, rues à 2 voies avec marquages, passages piétons, feux, lampadaires, arbres. Centre-ville en tours, commerces avec enseignes et auvents, immeubles, quartier de maisons avec jardins, parc avec fontaine. Lieux spéciaux : resto « LE MIEUX C'EST » (terrasse), police, hôpital (héliport, ambulance), école, banque, station-service, pizzeria, café. Voitures qui roulent (berline, SUV, taxi, bus, camion), voitures garées, passants qui marchent. `V.update(t)` anime tout. `V.lieux.resto` (et `police`, `hopital`, `ecole`, `banque`, `station`, `pizza`, `cafe`, `parc`) donne `{ pos, ry }` devant la porte (coordonnées monde) pour placer les persos ; poser les persos à `y = V.trottoir`. `V.roadC(k)`, `V.blockC(i)` = centres des rues / pâtés en coordonnées monde ; une voiture `c` est à `c.g.position × V.E`. |

## Armes

| Fichier | Fonction | Ce que c'est |
|---|---|---|
| `sniper.js` | `makeSniper(couleurs?)` | Fusil à lunette kaki, échelle 0,9. Points d'accroche dans `W.pts` : `grip` (main droite), `fore` (main gauche), `butt` (crosse), `eye` (œil derrière la lunette), `muzzle` (bout du canon). |
| `bazooka.js` | `makeBazooka(couleurs?)`, `makeRoquette()` | Lance-roquettes vert olive avec bande jaune, viseur optique à gauche et roquette chargée (l'ogive dépasse à l'avant, `W.roquette`). Points d'accroche dans `W.pts` : `grip`, `fore`, `shoulder`, `eye`, `muzzle` (sortie avant), `back` (souffle arrière). `W.bras = -1.57` : le bras droit est à l'horizontale et le tube repose sur l'épaule. |
| `couteau.js` | `makeCouteau(couleurs?)`, `volCouteau(u, A, qA, B, { tours, fleche, axe, dirFin })` | Couteau de combat (lame argentée, dents de scie, garde, manche strié), à l'échelle des persos (≈ 0,8 m). Points dans `W.pts` : `grip`, `pointe`, `centre` (axe de rotation en vol). `volCouteau` calcule la trajectoire d'un lancer : il tourne `tours` fois et arrive pointe la première. |
| `pistolet.js` | `makePistolet(couleurs?)` | Pistolet semi-automatique noir, mires dorées, culasse animable (`W.culasse`). Tenu à une main (`W.bras = -1.62`). Points `grip`, `muzzle`, `port`. |
| `pompe.js` | `makePompe(couleurs?)` | Fusil à pompe : crosse et pompe en bois, cartouches rouges sur la crosse. `W.pompe` recule puis revient (recharger). Points `grip`, `fore`, `butt`, `muzzle`, `port`. |
| `minigun.js` | `makeMinigun(couleurs?)` | Minigun à 6 canons rotatifs (`W.canons.rotation.z`), poignée du dessus, caisse de munitions verte + bande de cartouches. Tenue à la hanche. Points `grip`, `fore`, `muzzle`, `port`. |
| `balle.js` | `makeBalle()`, `makeDouille()` | Balle cuivrée (pointe vers +z) et douille en laiton. |

## Effets

| Fichier | Fonction | Ce que c'est |
|---|---|---|
| `effets-tir.js` | `makeEffetsTir(scene)` | Renvoie `flamme`, `fumee`, `douille`, `balle` (balle + traînée + ondes d'air) et `eclats`. Chaque effet se pilote avec `update(âge en s, position, direction…)`, ce qui rend le rendu déterministe. |
| `effets-tir.js` | `makeLunette(W, H)` | Vue dans la lunette : cercle noir qui s'ouvre, réticule (croix, mil-dots, point rouge), reflet et éclair du tir. À appeler après le rendu 3D (`renderer.autoClear = false`) avec `lu.render(renderer, { open, flash, sway })`. |

| `effets-coups.js` | `makeChoc`, `makePoussiere`, `makeEtoilesKO`, `makeTrainee`, `makeDent` | Corps-à-corps : étoile d'impact + onde de choc, poussière au sol, étoiles de K.O. autour de la tête, traînée de vitesse derrière un membre, dent qui s'envole. Tous pilotés par `update(âge, …)`. |
| `effets-explosion.js` | `makeSouffleArriere(scene)` | Souffle arrière du bazooka : flamme courte + gros nuage de poussière projeté vers l'arrière. `update(âge, sortieArrière, dirArrière)`. |
| `effets-explosion.js` | `makeRoquetteEnVol(scene, makeRoquette)` | Roquette en vol avec flamme de propulsion et longue traînée de fumée. `update(t, posAt, tDépart, tFin)`, où `posAt(t)` donne la position de la roquette. |
| `effets-explosion.js` | `makeExplosion(scene, { taille })` | Éclair, boule de feu, onde de choc au sol, colonne de fumée, lumière et trace noire au sol. `update(âge, centre)`. |
| `effets-roblox.js` | `makeDecollage(scene)` | Impulsion de saut : anneau de poussière + traits blancs qui montent sous les pieds. `update(âge, pied)`. |
| `effets-roblox.js` | `makeAtterrissage(scene)` | Atterrissage lourd : double onde au sol, fissures, poussière et petits cailloux qui rebondissent. `update(âge, point, taille)`. |
| `effets-roblox.js` | `makeEtincelles(scene)` | Gerbe d'étincelles (coup, métal). `update(âge, point, dir?)`. |
| `effets-roblox.js` | `makeDebris(scene, { couleurs, n, taille })` | Petits blocs en plastique arrondis qui volent et rebondissent (simulation déterministe). `update(âge, point, force)`. |
| `effets-roblox.js` | `makeLignesVitesse(scene)` | Traits de vitesse autour d'un perso en mouvement. `update(t, point, dir, opacité)`. |
| `effets-roblox.js` | `tremblement(âge, amp, durée)` | Décalage caméra pour secouer l'écran à un impact (à ajouter à `cam.position`). |

## Animations de démo (exemples à copier)

| Fichier | Contenu |
|---|---|
| `ville.html` | Survol de la ville : vue aérienne, descente entre les tours, derrière un taxi, arrivée devant le resto. `node ville-apercu.js` → planche de vues fixes. |
| `rko.html` | RKO sur le serveur. |
| `couteau-lancer.html` | Lancer de couteau : armé par-dessus l'épaule, couteau qui tourne en vol, planté dans une cible qui vibre (éclats de bois). |
| `balayette.html` | Balayette : grand écart au ras du sol, jambe tendue qui fauche les chevilles, le serveur décolle et retombe sur le dos, K.O. |
| `uppercut.html` | Uppercut : accroupi puis détente, poing au menton (calculé), dent qui s'envole, salto arrière du serveur, K.O. |
| `effets.html` | Démo des effets : saut (décollage, traits de vitesse), atterrissage (onde, fissures), coup de poing (choc, étincelles), baril TNT qui explose (blocs qui volent, écran qui tremble), le serveur part en l'air. Pas de textes BD (POW, BAM…) : Furax n'aime pas. |
| `marche-course.html` | Le perso démarre, marche, accélère, court (poussière à chaque pas), freine en dérapant puis se tourne vers la caméra et fait coucou. |
| `retourne.html` | Retourné acrobatique : lancer, salto arrière, le pied au contact, le serveur projeté sur un mur. |
| `bazooka-tir.html` | Tir au bazooka : il épaule, départ avec souffle arrière, caméra qui suit la roquette, explosion d'une pile de caisses (caisses et planches projetées), plan final derrière le perso. |
| `tir.html` | Tir au sniper : visée, zoom dans la lunette, tir (flamme, recul, douille), caméra qui suit la balle, impact. |

## Visages spéciaux

| Visage | Contenu |
|---|---|
| `redeyes` / `redeyes_dark` | Yeux rouges lumineux (reflets d'objectif : cœur blanc, halo rouge, traînée horizontale). `redeyes` = sourcils froncés + sourire en coin ; `redeyes_dark` = visage dans l'ombre. Les yeux sont émissifs (`drawGlow` dans `visages.js`, carte émissive dans `hero.js`) : ils brillent même dans le noir. Aperçu : `yeux-rouges.html`, `yeux-rouges-apercu.png`. |
| Teinte de tête | Quand une expression change la couleur du visage (`furious` rouge, `sick` vert, `redeyes_dark` ombre), c'est **toute la tête** qui change de couleur (`TEINTES` dans `visages.js`, matériau de tête à part dans `hero.js`). Aperçu : `teintes.html`, `teintes-apercu.png`. |

## Persos récurrents et Spas 12

| Fichier | Contenu |
|---|---|
| `famille.js` | `makeLisana()`, `makeLucas()`, `makeEden({ casque })` : même API que `makeHero`. |
| `spas12.js` | `makeSpas12({ sc })` : Spas 12 noir, `W.pompe` animable, `W.pts` (grip, fore, butt, muzzle, port). |

## Animaux

| Fichier | Contenu |
|---|---|
| `chat.js` | `makeChat({pelage, ventre, rayures})` : chat Roblox (corps, tête, queue en 2 parties, 4 pattes). `C.setFace('normal'|'content'|'dort'|'amour'|'sonne'|'choque'|'fache'|'lunettes'|'rire'|'triste'|'peur', bouche)` ; chat noir : `encre: '#ececf2'`, `C.pose({assis, couche, tete, teteY, queue, queueY, t})`. Aperçu : `chat.html`, `chat-apercu.png`. |
| `souris.js` | `makeSouris({pelage})` : souris (grandes oreilles, incisives, queue en 8 segments). `M.setFace('normal'|'peur'|'mechant'|'sonne', bouche)`, `M.pose({course, t, debout, queue})`. Géante : `M.g.scale.setScalar(17)` (short11). |

## Outils

- `node anim.js <page> [--sans-ralenti]` : rend `<page>.mp4` (vitesse réelle puis ralenti ×0,4) et `<page>-planche.png`.
- `node stills.js <page> t1 t2 …` : images fixes à des instants précis, pour vérifier un contact ou un cadrage. Sortie dans `/tmp/<page>-stills.png`.
- `node arme.js <arme>` : planche d'aperçu d'une arme (vues + tenue par le perso). Sortie dans `<arme>-apercu.png`.
- `node apercu.js` : planche du perso (vues + expressions).
