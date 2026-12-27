# Sources — Modèles ouverts de portable : retard sur la pointe (Epoch AI, 22/12/2026)
## Pourquoi ce sujet
Hacker News, relevé via l'API le 27/12/2026 au matin : « Frontier AI arrives in laptop-sized open models approximately 11 months later » — 930 points, 378 commentaires, publié ~14 h avant (n°1 de la page d'accueil). Autres candidats : « Tell HN: Everyone is building something and no one is using anything » (1556 pts, pas un sujet IA/tech vérifiable), Proxmox CVE-2026-157312 (175 pts, non traité), Opus 5.6 (secondaire, déjà couvert le 22/12). Instagram / X : non consultables. Déjà traité ? Non.
## Faits vérifiés (source primaire : epoch.ai, Avery Yen, publié le 22/12/2026, données au 21/12)
- Depuis janvier 2024, les meilleurs modèles ouverts assez petits pour un MacBook Pro 48 Go mettent en moyenne 11,2 mois (IC 90 % : 9,8–12,2) à égaler le niveau de pointe sur l'indice ECI.
- « Laptop-sized » = poids ouverts < 40 Md de paramètres, tenant sur un Mac 48 Go.
- L'écart passe de 6,3 mois (janvier 2024) à 16,2 mois (décembre 2026).
- Retard par test : Terminal-Bench 4.1 : 6,4 mois ; FrontierCode 2.0 : 5,0 (borne basse) ; CritPt v2 : 6,7 (borne basse) ; SimpleQA Verified (faits) : 28,5 mois (le score suit la taille du modèle).
- Test pratique : tâche d'agent de code d'environ 1 h (OhMyPi) sur MacBook Pro 48 Go (M5 Pro) : les 3 modèles testés (Muse Glimmer 1.5, Inkling 2 Mini, Qwen4 35B-A3B) l'ont réussie. Vitesse : Qwen4 35B QAT 157,4 tok/s ; Inkling 2 Mini 71,9 ; Muse Glimmer 1.5 INT4 38,3. Médiane déc. 2026 chez les fournisseurs OpenRouter : Claude Fable 5.2 ≈ 75 tok/s, GPT-6.2 Astra ≈ 45.
- Projection : un modèle de portable pourrait égaler Claude Fable 5 vers mi-2027 (IC 90 % : mai–novembre 2027), si la tendance se maintient.
## Limites (reprises dans la vidéo)
Une seule tâche testée ; projection fondée sur peu de modèles record ; matériel supposé identique ; ECI refit du 21/12 non comparable aux anciens instantanés. Je n'ai pas relu les commentaires HN (non repris).
## Liens
https://epoch.ai/data-insights/laptop-open-models-eci-gap · https://news.ycombinator.com/item?id=51062875
## Voix
Crédits Fish Audio épuisés (402) : voix de secours Chatterbox (ref_secours_fish.wav), script `identite/voix/narration_secours.py`.
