# short15 — « Huss Huss Huss »

Quand le Huss Huss Huss passe, personne peut se retenir : toutes les têtes hochent sur le temps (le prof, la présentatrice du JT, le dentiste, un pigeon…). Huit milliards de têtes en même temps → la Terre hoche aussi, sort de son orbite et fonce sur Jupiter (« Eh oh ! Moins fort, là ! »). Éden doit appuyer sur STOP, mais sa tête part à chaque huss : idée de Lisana, il appuie AVEC la tête. Silence… puis Jupiter commence.

- Mouvement : `hoche(b)` / `tete(P, b)` (la tête pique à chaque temps, une fois à gauche, une fois à droite), foule de 420 personnes en instances (`mondeFoule`), planètes avec visage (`planete()`, mêmes expressions que les persos).
- Musique : « huss huss huss funk » de djfunkyehh (TikTok 7708300332509449493), boucle de 32 temps à 139,6 BPM dès 3,225 s. Hors dépôt : `voix/huss-funk.wav` et `huss.mp4` sont ignorés. Les « Huss Huss Huss » parlés du début : extrait original de @larpniverse (comme short9).
- Chaîne : `build_audio.py` (+ `gen_voix.py`) → `align.py` + `fixmono.py` → `./rendu.sh` → `mux.py`.
