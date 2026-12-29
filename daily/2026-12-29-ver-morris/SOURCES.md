# Sources — Code source original du ver Morris retrouvé (Stratosphere Lab, 40C3, 28/12/2026)
## Pourquoi ce sujet
Hacker News, page d'accueil du 29/12/2026 (relevé via l'API officielle, 06:30 UTC) : « The recovery of the Morris Worm's original source code, after 38 years » — 178 points, 34 commentaires, publié le 28/12 à 22:13 UTC (item 51095312). Présenté au 40e Chaos Communication Congress (40C3). Le dépôt est aussi en ligne sur l'Internet Archive depuis le 27/12. Sujet de la file d'attente (n°18), qui change de la cybersécurité « actu » : histoire de l'informatique. Autres candidats vus le même jour : faille d'Ansible Galaxy (521 pts, Lava Security : détails techniques non publiés, aucune charge confirmée), « Time to DeClaude » (1511 pts, pétition d'opinion), vérif. appareil de Claude Desktop (854 pts, dépôt tiers), man-pages Linux sans financement (721 pts, fil de liste de diffusion). Déjà traité ? Non. Instagram / X : non consultables.
## Faits vérifiés
Source principale : https://www.stratosphereips.org/blog/2026/12/26/hunting-for-the-worm (Sebastian Garcia, Stratosphere Lab, billet daté du 28/12/2026 ; URL en 12/26).
- Jusqu'ici, la seule version connue était une décompilation hébergée sur le FTP du CERIAS (Purdue) ; toutes les autres copies en dérivent. Elle était censurée (`crypt()` et deux fonctions d'hôtes vidées), avec des morceaux manquants et sans les empreintes de mots de passe.
- Garcia a écrit à plus de 30 personnes liées à l'analyse de 1988 : bande de Spafford illisible, Eichin et Bostic sans copie, Lapsley avec trois dumps mémoire sans le segment de code, etc.
- Une organisation non nommée détenait deux bandes (9 pistes ½″ et cartouche 8 mm) ; copie partagée par lien. L'archive fait environ 300 fichiers, dont six versions du ver issues des sauvegardes tar de Robert Morris (15 octobre – 2 novembre 1988).
- Nouveautés : fichiers jamais vus hors de l'enquête (Makefile, don.oo, mkwds, zs, sources de mkwds.c et zs.c), six binaires récupérés dans des données masquées par XOR (sun3.o, vax.o), `fhack.c` (7 octobre 1988).
- Sauvegardes chiffrées cassées à Cornell en novembre 1988 (Dean Krafft, Crypt Breakers' Workbench) ; mot de passe « simple » révélé au procès de janvier 1990.
- Simulation de 60 000 machines : passer le test de réinfection de 1/7 à 0/7 n'empêche pas l'effondrement ; selon l'auteur, le ver faisait trop de choses, trop lentement.
- Internet Archive : https://archive.org/details/morris_worm_source_code_release (ajouté le 27/12/2026, collections Malware Museum / Software History, 150 Ko pour l'archive tar).
## Limites (dites dans la vidéo)
- L'organisation détentrice n'est pas nommée ; la simulation est calée pour reproduire l'événement connu, sans validation indépendante ; la durée de 23 minutes avant la mort du ver est « une estimation grossière » (non reprise) ; la question du « deuxième codeur » reste sans réponse (non reprise).
## Non repris
- Aucun extrait de code n'est montré (hexadécimal à l'écran = illustration, étiquetée).
- Commentaires HN : opinions, non reprises.
## Liens
https://www.stratosphereips.org/blog/2026/12/26/hunting-for-the-worm · https://archive.org/details/morris_worm_source_code_release · https://news.ycombinator.com/item?id=51095312
## Voix
Crédits Fish Audio épuisés (402) : voix de secours Chatterbox (ref_secours_fish.wav).
