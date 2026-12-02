# Sources et faits vérifiés — unkernel (repo qui cartonne, 2 déc. 2026)
## Pourquoi ce sujet
- Rubrique « repo qui cartonne » (voir sujets.md). Recherche GitHub (API, création ≥ 10 nov. 2026, tri par étoiles) : pithings/unkernel = 5 658 étoiles, 433 forks, créé le 12/11/2026, dernier commit le 02/12/2026, licence GPL-2.0. Plusieurs autres repos très étoilés écartés (peu clairs ou outils douteux).
- Source primaire : dépôt cloné et README lu en entier (https://github.com/pithings/unkernel), site https://unkernel.dev/.
## Faits (tous du README, mesures annoncées par le projet)
- Noyau Linux 7.x compilé en un module WebAssembly, vraie MMU ; programmes utilisateur arm64 non modifiés émulés (Alpine, Debian).
- Boot : /init ≈ 70 ms ; invite Alpine ≈ 0,3 s après `node` ; page ≈ 10 Mo ; Alpine en 48 Mio. Commande : `npx unkernel`.
- fork+exit+wait ≈ 60 µs (natif ≈ 70 µs, qemu-system ≈ 1,2 ms) ; `apk add python3` ≈ 3,4 s ; limite : calcul lourd bien derrière le natif.
- Licences : code GPL-2.0-or-later, SDK et page MIT.
## Illustratif
- Le journal de démarrage de l'intro (« [0.07] kernel : /init » …) est une illustration, pas une capture.
## Voix
- Voix Fish Audio « Unique » (voix générée par IA : à indiquer sur TikTok/YouTube/Instagram).
