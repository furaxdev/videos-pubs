# Sources et faits vérifiés — Weight2Shell (CertiK, 30 nov. 2026)
## Pourquoi ce sujet (preuves du buzz, 1er déc. 2026)
- Article The Hacker News du 30 nov. 2026 : « New Weight2Shell Attack Hides AI Backdoors That Activate on Specific Hardware » : https://thehackernews.com/2026/11/new-weight2shell-attack-hides-ai.html
- Repris le même jour par plusieurs relais (digest The Neuron du 1er déc., section cybersécurité IA ; zerohour.day ; netmanageit ; TLDR Daily News ; mallory.ai…). Signal d'ampleur : ~10 reprises en < 24 h. Pas de compteur de points HN relevé.
- Pas déjà traité (daily/historique.md). Instagram / X / TikTok : non consultables sans connexion, rien d'inventé.
- Candidats écartés : Anthropic repousse le pré-entraînement de son prochain modèle (gros buzz, TechCrunch/Fortune/Amodei, mais sujet de politique/sécurité peu dessinable et Furax est sur Claude Code : on le garde pour une prochaine fois) ; Cursor devient Grok Build (source = forum, peu vérifiable) ; Cacti zéro-day (moins visuel).
## Faits vérifiés (The Hacker News, 30/11/2026, relayant CertiK) — formulations « selon CertiK »
- Technique « Weight2Shell » : deux machines qui font tourner un modèle avec des poids identiques peuvent se comporter différemment.
- Démo : le prompt « hello Mr Andersen » envoyé à un modèle Qwen (Alibaba) déclenche un appel d'outil qui ouvre la Calculatrice sur un MacBook ; sur un serveur cloud avec GPU NVIDIA A100, il répond par une salutation normale.
- Cause : les matériels/logiciels traitent différemment les valeurs à virgule flottante « subnormales ». Exemple : doubler 2^-130 donne 0 sur un Mac mais 2^-129 sur le serveur. Une valeur de « porte » minuscule (ex. issue de SiLU) devient 0 sur le Mac et survit sur le serveur.
- L'attaquant entraîne une porte dont l'effet dépend de l'environnement d'inférence : contourner des refus ou déclencher des appels d'outil sur une plateforme et les supprimer sur une autre.
- Risque : des poids tiers peuvent cacher une porte dérobée dormante pendant la revue, active en déploiement ; un hash de fichier identique prouve les mêmes poids, pas le même comportement sur un autre matériel.
- Parades (CertiK) : auditer le modèle dans l'environnement exact d'exécution ; audits comportementaux sur la pile de déploiement ; tester l'agent avec son adaptateur de service et ses permissions d'outils ; comparer les appels d'outils générés au journal d'exécution du client ; refaire ces contrôles à chaque changement de pile.
## Notes de vérité
- Démo faite sur des checkpoints Qwen volontairement modifiés : pas de compromission réelle confirmée de modèles distribués (précisé dans la vidéo).
- Source primaire CertiK : page non retrouvée par la recherche ; faits pris dans l'article The Hacker News + recoupés par plusieurs relais. À signaler à Furax.
- Notifications « REVUE / PRODUCTION », hash « a3f9… », nom de fichier : illustrations fictives. Logos : Apple, NVIDIA, Alibaba Cloud (Qwen), Hugging Face (simple-icons).
