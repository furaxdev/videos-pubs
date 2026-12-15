# short1 — « Le 360 no scope » (reproduction 3D)

Dossier `short1/` : Three.js (scène 3D) rendu image par image via Playwright (`render.js`), voix + bruitages (`narration.json`, `mux.py`), résultat `le-360-no-scope.mp4` (1080×1920, 30 i/s, 16,8 s).

Fait : décor de supermarché, 2 personnages blocs (visages dessinés, expressions), bandeaux noir/vert/orange/rouge, sous-titres mot par mot colorés, motion blur, éclat d'impact, cercle de prise, viseur de sniper + orbite 360°, explosion de boîtes de conserve + « STRIKE ! », bandage final, bruitages calés sur les mots.

Écarts connus avec la référence (à affiner) : voix temporaire (modèle gratuit Fish, crédit épuisé → refaire en `s1`), animations de personnages simples (bras/jambes), plans de caméra approximatifs (plan large d'ouverture, plan latéral de l'uppercut), caissière peu lisible pendant la projection.
Relancer : `node render.js` (≈ 9 min, SwiftShader) puis `python3 mux.py`.

# short2 — « Si Farell te fait chier… » (v1)
Même moteur que short1, voix Fish en WAV 44,1 kHz (lossless) et rendu supersamplé ×1,5 (visages 512 px). Décor de collège (casiers, bureau CPE). Texte : « Si Farell te fait chier, tu dois le dire au CPE, et pas lui mettre un uppercut, une prise de catch, et un 360 no scope au sniper, pour l'envoyer à travers les casiers. Sinon, tu vas finir sans Farell et en retenue. » (la fin « Sinon… » est ajoutée par Claude : à valider).
Voix : modèle gratuit Fish `s2.1-pro-free` (crédit `s1` épuisé, HTTP 402) → à refaire avec `FISH_MODEL=s1 python3 build_audio.py` puis `node render.js` (non nécessaire, seul le son change : `python3 mux.py`).
Pipeline : `build_audio.py` → `node render.js` → `python3 mux.py` → `si-farell.mp4`.
