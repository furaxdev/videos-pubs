# Sources et faits vérifiés — Freehand (Microsoft Research & universités), agent harness minimal (1–5 déc. 2026)
## Pourquoi ce sujet (preuves du buzz)
- Hacker News, 05/12/2026 : « FreeHand » (microsoft.github.io/FreeHand) en page d'accueil, 78 points / 36 commentaires à la lecture.
- Instagram / X : non consultables depuis l'environnement — non utilisés.
## Faits retenus dans la vidéo (arXiv 2612.02442 + page du projet)
- Article « Freehand: The Bitter Lesson Comes to Agent Harnesses », soumis sur arXiv le 1er décembre 2026 (v1). Auteurs de Microsoft Research, Xi'an Jiaotong University, Zhejiang University, Fudan University (d'après la page du projet).
- Idée : donner au modèle « un shell, sa propre mémoire et un compteur (meter) » et le laisser décider le reste ; les harnesses courants fixent prompts, outils, délais et compaction de mémoire.
- Prompt descriptif d'environ 200 mots (« décrit seulement le fonctionnement, pas de workflows ni de règles ») ; un seul outil bash dont le modèle règle le timeout ; l'historique est un fichier que le modèle peut éditer.
- Résultats (selon les auteurs) : sur 5 domaines et 3 familles de modèles de pointe, Freehand dépasse les harnesses d'origine de Codex, Claude Code et Gemini CLI dans les 11 configurations ; +5,1 points en moyenne pour environ 49 % de coût en moins (aux prix catalogue) ; autres harnesses 17–62 % plus lents lors d'une re-exécution contrôlée.
- Limite (aussi selon les auteurs) : avec des modèles de niveau inférieur, les harnesses d'origine font mieux.
- Statut : préprint, résultats des auteurs, non confirmés indépendamment à notre connaissance. La vidéo dit « dit l'étude », « selon l'étude ».
## Illustratif
- Pile de pastilles (intro), fenêtre « freehand », slider, historique-fichier, barres de coût (autres = 100, Freehand ≈ 51 déduit de « 49 % de coût en moins ») : schémas pédagogiques, pas des données brutes de l'article. Le « compteur » (meter) n'est pas défini en détail sur la page : visuel générique.
- Voix Fish « Unique » (voix générée par IA). Contrôle spectral spec.py non exécuté.
## Liens
- https://arxiv.org/abs/2612.02442
- https://microsoft.github.io/FreeHand/
- https://news.ycombinator.com/ (page d'accueil du 05/12/2026)
