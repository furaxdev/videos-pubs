# Sources et faits vérifiés — Forma (repo qui cartonne, 5 déc. 2026)
## Pourquoi ce sujet
- Rubrique « repo qui cartonne » (sujets.md). Recherche GitHub (API, créés depuis le 14 nov. 2026, tri par étoiles) : wrong-nebula/forma = 8 512 étoiles, 686 forks, créé le 2/12/2026 (18:09 UTC), dernier push le 4/12/2026, licence GPL-3.0 (relevé le 5/12/2026). Paquet npm `forma-3d` 0.4.5 créé le 2/12/2026, licence GPL-3.0-or-later.
- Candidats écartés : rust-anything / fast-anything (outils de réécriture par agent, moins dessinables), ung220z-tool (extraction d'identifiants : à éviter), Reloc (simulation GPS iOS), unkernel (déjà traité le 2 déc.).
- Source primaire : dépôt cloné (--depth 1) et README + package.json lus (https://github.com/wrong-nebula/forma), paquet https://www.npmjs.com/package/forma-3d.
## Faits (README du projet ; mesures annoncées par le projet, non vérifiées indépendamment)
- Moteur de modélisation 3D polyédrique headless en Rust pour agents IA : CLI, WASM, serveur MCP (4 outils : eval, inspect, tx, export).
- Poids : ~1,7 Mo natif, ~0,8 Mo WASM, contre 953 Mo pour Blender 5.3 headless (bpy) (≈ 530×).
- Démarrage + export .glb : 15,3 ms contre 1 306,8 ms (≈ 85× ; le README dit 77×–89×).
- Tokens de complétion : 84 551 contre 294 661 (3,49× moins) ; réussite 95,5 % contre 79,1 % (67 essais appariés, 12 modèles).
- Licence : GPL-3.0-or-later. Essayer : `npx -y forma-3d eval …` ou `cargo build --release`.
- Limite : export STEP « facetté » (pas de cylindres analytiques/NURBS) ; benchmarks faits par le projet.
## Non vérifié
- Aucune commande n'a été exécutée (npx / cargo non lancés) ; les chiffres de perf ne sont pas reproduits.
- « 3 jours » = du 2 au 5 décembre 2026 (étoiles relevées le 5).
## Illustratif
- Visuel du dépôt : image `readme_quad_views.png` du dépôt (GPL-3.0), créditée dans la vidéo. Aucun log inventé présenté comme réel : le terminal montre la commande et les durées du README.
## Voix
- Voix Fish Audio « Unique » (voix générée par IA : à indiquer sur TikTok/YouTube/Instagram).
