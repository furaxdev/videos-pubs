# short1 — « Le 360 no scope » (reproduction 3D)

Dossier `short1/` : Three.js (scène 3D) rendu image par image via Playwright (`render.js`), voix + bruitages (`narration.json`, `mux.py`), résultat `le-360-no-scope.mp4` (1080×1920, 30 i/s, 16,8 s).

Fait : décor de supermarché, 2 personnages blocs (visages dessinés, expressions), bandeaux noir/vert/orange/rouge, sous-titres mot par mot colorés, motion blur, éclat d'impact, cercle de prise, viseur de sniper + orbite 360°, explosion de boîtes de conserve + « STRIKE ! », bandage final, bruitages calés sur les mots.

Écarts connus avec la référence (à affiner) : voix temporaire (modèle gratuit Fish, crédit épuisé → refaire en `s1`), animations de personnages simples (bras/jambes), plans de caméra approximatifs (plan large d'ouverture, plan latéral de l'uppercut), caissière peu lisible pendant la projection.
Relancer : `node render.js` (≈ 9 min, SwiftShader) puis `python3 mux.py`.
