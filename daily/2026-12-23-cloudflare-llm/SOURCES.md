# Sources — Cloudflare retire de sa page « IA responsable » la phrase « on n'entraîne pas de LLM » (23/12/2026)
## Pourquoi ce sujet
Billet Hacker News « Cloudflare's Responsible AI page stops saying they don't train LLMs on your data » (publié le 23/12/2026 à 00:28 UTC, 572 points, 13 commentaires racines au relevé API du 23/12 matin). Autres candidats écartés : Mistral Discovery (équipe de recherche scientifique, annonce corporate, Mistral déjà traité le 20/12), « Starship Caught » (hors ligne tech/IA), METR × Anthropic (rapport long, 152 pts), Kimi 3.2 Flash (doc produit). Instagram / X : non consultables ici.
## Faits vérifiés
- Source du billet HN (auteur, 23/12) : le 8 décembre, la page disait « What sets us apart is we do not train large language models (LLMs) ourselves, so customers never need to worry that their data is used to train LLMs » ; au snapshot archive.org suivant (15 décembre) la phrase n'y est plus. J'ai vérifié que archive.org déclare bien un snapshot du 8/12 (API wayback : timestamp 20261208220914) mais NON relu le contenu de l'archive (page non servie par le proxy) : la vidéo dit « d'après une archive » (citée sur HN).
- Page actuelle (https://www.cloudflare.com/trust-hub/responsible-ai/, lue le 23/12) : « Cloudflare has begun to release some models (starting with Clef and Clairic) by fine-tuning third-party Qwen models to perform classification tasks and returning structured outputs with probabilities. The compute we have used is far below the indicative thresholds from the Commission for GPAI. »
- Même page : le « Network Data » (dont « Threat Intelligence Data ») sert à « train our models so we can identify and prevent fraud, security threats, or threat actor activity ».
- Même page, Agent Lee : utilise des LLM publics via Workers AI ; « We do not store this data nor do we train models using it » (pour les règles WAF/config saisies en prompt).
- Ce que la page ne dit pas : sur quelles données Clef et Clairic ont été entraînés. Cloudflare n'a pas (à ma lecture) publié de déclaration sur le retrait de la phrase. Un commentaire HN avance que la phrase était devenue fausse du fait des modèles lancés (non confirmé par Cloudflare).
## Liens
https://news.ycombinator.com/item?id=51016411 · https://www.cloudflare.com/trust-hub/responsible-ai/ · https://web.archive.org/web/20261208220914/https://www.cloudflare.com/trust-hub/responsible-ai/ · https://web.archive.org/web/20261215162727/https://www.cloudflare.com/trust-hub/responsible-ai/
## Voix
Crédits Fish Audio épuisés (402) : voix de secours Chatterbox (ref_secours_fish.wav).
