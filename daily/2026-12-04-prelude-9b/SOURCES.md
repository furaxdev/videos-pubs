# Sources et faits vérifiés — Prelude 9B, modèle ouvert européen (4 déc. 2026)
## Pourquoi ce sujet (preuves du buzz)
- Hacker News, page d'accueil le 03–04/12/2026 : « Prelude 9B open European model » = 855 points, ~213+ commentaires (relevé API Algolia le 04/12) ; même page : Qwen4-35B-A3B 453 pts, MiniMax-M4 464 pts, DeepSeek-v4.1-Flash sur une RTX 4090 280 pts (écarté : démo promotionnelle, un seul run, pas de dépôt).
- Instagram / X : non consultables depuis l'environnement (mur de connexion) — non utilisés.
## Faits retenus dans la vidéo (source primaire : annonce OpenEuroLLM + fiche Hugging Face)
- Prelude 9B = premier modèle officiel du consortium OpenEuroLLM ; modèle dense, texte seul, **modèle de base** (ni instruct, ni aligné, ni filtré sécurité).
- Entraîné sur Leonardo (CINECA) avec 1 024 GPU ; ≈ 10 000 milliards de tokens ; 35 langues (40 codes de langue listés sur la fiche HF, dont variantes) ; contexte 4K étendu à 256k ; architecture proche de Qwen 3.
- Licence Apache 2.0 (annonce + métadonnées HF `license:apache-2.0`). Co-financé par l'UE (Digital Europe Programme, convention n° 101195233).
- Code, logs, évaluations publiés (GitHub, W&B, HF) ; données de pré-entraînement « pre-anneal » disponibles, phase d'annealing encore en préparation.
- Une version instruct est « en cours » (in progress). Poids : `openeurollm/prelude-base` sur Hugging Face ; compatible transformers, vLLM, SGLang.
- Aucun score chiffré n'est donné dans l'annonce : la vidéo n'affirme AUCUNE performance.
## Illustratif
- Le dialogue du chat (« … et à écrire un autre mail ? Et… ») est une illustration de la façon dont un modèle de base prolonge du texte ; clairement signalé « exemple illustratif ». Commande `hf download` = usage standard de la CLI Hugging Face, non exécutée.
- Date de publication précise de l'annonce non indiquée sur la page ; fiche HF modifiée le 02/12/2026, post HN du 03/12/2026.
- Voix Fish Audio « Unique » (voix générée par IA). Contrôle spectral (spec.py) non exécuté : dépendances audio absentes de l'environnement.
## Liens
- https://openeurollm.eu/blog/prelude-announcement
- https://huggingface.co/openeurollm/prelude-base
- https://news.ycombinator.com/item?id=50749376
