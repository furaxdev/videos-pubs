# Sources — Opus 5.6 / Sonnet 5.6 : des filtres de sécurité qui bloquent aussi des recherches légitimes (22/12/2026)
## Pourquoi ce sujet
Annonce Anthropic du 21/12/2026 (HN : « Opus 5.6 and Sonnet 5.6 », 1107 pts) et polémique le jour même sur Hacker News (relevés via l'API HN le 22/12 au matin) : « Opus 5.6 blocks any research in number theory and algebraic geometry » (360 pts, 74 commentaires, lien vers un post de @littmath sur X, non consulté : X renvoie 402), « Anthropic and Opus 5.6 safeguards block researching your own family tree » (≈200 pts, témoignage d'un utilisateur), « I can't give you that tokenizer » (1537 pts, lien de chat partagé non consulté). Billet de Simon Willison (21/12) qui reprend la restriction sur le pré-entraînement. Instagram : non consultable. Autres candidats écartés : 4k skills malveillants sur skills.sh (JFrog, 299 pts — proche de la vidéo du 08/12), Kimi K3.2 Flash, OpenAI Voyager, Meta/Anna's Archive.
## Faits vérifiés (source primaire = page d'annonce d'Anthropic)
- Opus 5.6 et Sonnet 5.6 publiés le 21/12/2026 ; prix inchangés : Opus 4 $ / 20 $ par million de tokens (entrée/sortie), Sonnet 2 $ / 10 $.
- Quand un classifieur de sécurité se déclenche, la demande est « généralement » redirigée vers un modèle plus ancien (Opus 5.5 / Sonnet 5.5 / Opus 5), l'utilisateur est prévenu.
- Cryptographie et maths avancées : les classifieurs se déclenchent sur « la plupart des recherches » en cryptographie, théorie des nombres, théorie de la complexité, algorithmes quantiques, et sur certains travaux de géométrie algébrique et de combinatoire. Anthropic dit s'attendre à « réduire les faux positifs » et à resserrer la politique ensuite.
- Biologie : nouveaux garde-fous (Opus 5.6 est le 1er modèle au seuil CB-2 sans garde-fous, selon Anthropic) ; « inclura quelques travaux sans rapport apparent » pendant la réduction des faux positifs.
- Pré-entraînement de LLM (Opus 5.6 seulement) : un classifieur redirige vers Opus 5.5 les travaux sur données, tokenizers, architectures, optimiseurs, scaling.
- Taux de déclenchement annoncés par Anthropic : cybersécurité et biologie < 0,5 % des sessions ; cryptanalyse et pré-entraînement < 0,1 %.
- Anthropic écrit que les garde-fous sont volontairement stricts (« mieux vaut commencer trop strict ») et « pourraient empêcher certains utilisateurs de faire un travail précieux ».
- Limite : ces chiffres sont ceux d'Anthropic ; je n'ai pas trouvé de mesure indépendante. Les posts HN sont des témoignages d'utilisateurs, non vérifiés ; le post @littmath n'a pas pu être lu.
## Liens
https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6 · https://news.ycombinator.com/item?id=50999499 · https://news.ycombinator.com/item?id=51000903 · https://simonwillison.net/2026/Dec/21/claude-5-6/
## Voix
Crédits Fish Audio épuisés (402) : voix de secours Chatterbox (ref_secours_fish.wav), avec son tatouage Perth d'origine conservé.
