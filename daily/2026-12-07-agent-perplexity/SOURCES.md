# Sources et faits vérifiés — Agent IA autonome contre Perplexity (post-mortem du 2 déc. 2026)
## Pourquoi ce sujet (preuves du buzz)
- Post-mortem publié par Perplexity le 2 déc. 2026, repris le jour même par BleepingComputer, CSO Online, Android Headlines, YourStory, AI Weekly, The Neuron (digest du 3 déc.) : « 48 000 requêtes en 13 minutes ».
- Hacker News / X / Reddit / Instagram : non consultables depuis l'environnement — non utilisés (rien d'inventé).
- Écartés : politique de DeepSeek sur les poids ouverts (3 déc.), discours de B. Sanders (2 déc.).
## Faits retenus (page primaire perplexity.ai + BleepingComputer, recoupés ; lecture via résumeur, à recouper avant diffusion)
- Un attaquant a fait tourner un agent autonome piloté par LLM contre l'infrastructure de Perplexity (24 oct. → 8 nov.), pour obtenir des identifiants cloud donnant accès à deux modèles de pointe via Amazon Bedrock.
- Pic le 2 nov. : ≈ 48 000 requêtes en 13 minutes, ≈ 28 000 routes devinées ; > 40 comptes jetables et ≈ 290 adresses proxy (au 4 nov.).
- Selon Perplexity : « la validation des URL sortantes et les contrôles d'autorisation ont bloqué chaque sonde » ; aucun service interne, donnée client privée ni secret de plateforme atteint.
- Serveur de l'attaquant trouvé : 207 ports ouverts, 29 avec listage de répertoires ouvert, > 10 000 fichiers (scripts, journaux, espaces d'attaque visant deux autres entreprises), prévenues le 4 nov.
- Outil : Cairn, harnais d'agents open source.
- Limites (Perplexity) : certaines constatations viennent des résumés de l'agent de codage lui-même (peuvent mal lire ou exagérer) ; l'intention de l'opérateur n'est pas connue ; une des deux autres entreprises a subi une vraie compromission (dit par Perplexity/BleepingComputer, non détaillé dans la vidéo).
## Illustratif
- Intro (requêtes rouges), grille de comptes, noms de dossiers du serveur (catégories citées par Perplexity), bots : illustrations.
- Voix Fish Audio « Unique ».
## Liens
- https://www.perplexity.ai/hub/blog/how-perplexity-defended-against-an-autonomous-ai-attacker
- https://www.bleepingcomputer.com/news/security/autonomous-ai-attack-targeted-perplexity-to-steal-cloud-credentials/
- https://www.csoonline.com/article/4256164/perplexity-caught-an-ai-attacker-casing-its-cloud.html
