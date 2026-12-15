# Sources et faits vérifiés — DeepSeek-V4.1-Flash-1214
## Pourquoi ce sujet (preuves du buzz)
- Hacker News, 15 déc. 2026 : « DeepSeek-v4.1-Flash-1214 » (lien api-docs.deepseek.com) — 2 029 points, 873 commentaires, n°3 de la page d'accueil (relevé le jour même). Digest zeli.app du 14/12 : « DeepSeek's V4.1 Flash now runs your computer for you », 1 975 pts.
- Instagram / X / Reddit : non consultables — non utilisés.
- Écartés : HCP Terraform suspendu (incident en cours, détails flous), keytremor MacBook (dépôt, 268 pts), Skydive OpenAI (même sujet « agent sur ordinateur », source primaire moins claire), Antigravity CLI 287 Go (anecdote).
## Faits retenus
- Source primaire (changelog officiel api-docs.deepseek.com/updates, entrée du 14 déc. 2026) : le modèle « améliore substantiellement sa capacité à opérer un ordinateur de façon autonome sur des tâches longues » ; appels d'outils parallèles pour réduire les attentes ; « la méthode d'appel de l'API et les prix restent inchangés » ; scores vs V4.1-Flash-1017 : Terminal Bench 4.1 61,1 (39,2), OSWorld V2.1 83,3 (74,9), SWE-sweep 13,1 (4,9), Terminal Bench Science 46,5 (11,3), THU-ResearchMath 65,7 (42,7).
- Secondaire (letsdatascience.com, marktechpost.com via recherche) : poids publiés sous licence MIT sur Hugging Face, contexte 1 M de tokens ; chiffres = ceux du constructeur, non vérifiés indépendamment.
- Discussion HN : plusieurs commentaires s'inquiètent de la confidentialité / télémétrie de l'API DeepSeek.
## Limites / à ne pas dire
- Tous les benchmarks viennent de DeepSeek. Les OS pris en charge (macOS 14+, Windows 11) ne sont pas dans la vidéo (non confirmé par la source primaire). Prix exact non indiqué dans le changelog : on dit seulement « inchangé ».
## Liens
- https://api-docs.deepseek.com/updates/
- https://letsdatascience.com/news/deepseek-releases-v41-flash-1214-with-open-weights-and-compu-e8a3ce5f
- https://news.ycombinator.com/item?id=50889013
