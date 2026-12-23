# Animations du jeu Roblox — R6

Prévisualisation en Three.js **avant** la conversion en Lua : on valide le style sur une vidéo, ensuite on génère les `KeyframeSequence`.

## Comment c'est fait
- `anim.js` — moteur de poses. Les clés sont écrites avec les **noms d'articulations Roblox R6**, pour que la conversion soit directe :
  `Root` = RootJoint · `N` = Neck · `RS`/`LS` = Right/Left Shoulder · `RH`/`LH` = Right/Left Hip.
  Angles en **degrés** `[X, Y, Z]` (comme `CFrame.Angles`), déplacement du corps `P = [droite, haut, avant]` en **studs**.
  Interpolations : `lin`, `ease`, `out`, `outq` (coup sec), `in`, `inq` (charge puis départ), `back`, `snap`.
- `vfx.js` — effets en pool : `ring`, `disc`, `sphere`, `orb`, `sparks`, `bolts`, `cracks`, `aura`, `dust`, `decal`, `beam`, `flash`, `shake`, plus les images rémanentes (`makeGhosts`).
- `clips/commun.js` — stance, marche, course, M1 (combo 4 coups), block, dash, hurt, getup.
- `clips/uranium-core.js` — héros 1 : stance, 4 capacités, ult.
- `index.html` — le plateau de prévisualisation (mannequin compris), `render.js` + `rendu.sh` → `anims.mp4`.

## Reste à faire
Héros 2 à 8 (Gamma Striker, Atomic Blade, Fallout Queen, Neutron Hunter, Plasma Reactor, Critical Mass, The Contaminated), puis la conversion en Lua.

## Conversion Lua (quand c'est validé)
Chaque clip devient une `KeyframeSequence` : une `Keyframe` par clé, un `Pose` par articulation avec
`CFrame.Angles(math.rad(x), math.rad(y), math.rad(z))`, et `EasingStyle`/`EasingDirection` déduits du champ `e`.
