# Sources et faits vérifiés — NSA × post-quantique (3 déc. 2026)
## Pourquoi ce sujet (preuves du buzz)
- Hacker News, page d'accueil le 02/12/2026 : « NSA advises immediate transition to post-quantum cryptography » = 1 915 points, 927 commentaires (n°1) ; « What to Make of the NSA Advisory » (Filippo Valsorda) 747 pts ; « Joint statement on transition to post-quantum cryptography » (OpenAI) 181 pts ; fil WireGuard « Post Quantum WireGuard, WireGuard v2… » 633 pts.
- Reprises presse : Security Magazine, The Quantum Insider, gHacks, Security Affairs, Tenable, etc.
- Instagram / X : non consultables depuis l'environnement (mur de connexion) — non utilisés.
## Faits retenus dans la vidéo
- 30 nov. 2026 : Anthropic publie 4 articles théoriques sur la cryptographie à base de réseaux euclidiens (lattices), produits avec des modèles Claude non publiés. Algorithme quantique visant les mathématiques derrière ML-KEM et ML-DSA, qualifié de « galactique » par Anthropic (bornes asymptotiques, non praticable pour les paramètres réels) ; Anthropic écrit que les résultats n'ont pas de conséquence pratique pour les systèmes actuels et juge ML-KEM / ML-DSA parmi les algorithmes à clé publique les plus solides (via Tenable, Security Affairs, gHacks, cryptobriefing — page primaire Anthropic non ouverte, 403).
- 1er–2 déc. 2026 : la NSA (communiqué « NSA Advises Immediate Transition to Post-Quantum Cryptography to Protect National Security Systems ») conseille aux propriétaires/opérateurs/fournisseurs de systèmes de sécurité nationale d'accélérer la migration ; des entreprises d'IA de pointe ont signalé au gouvernement américain des « découvertes récentes » touchant certains systèmes cryptographiques ; citation : « Adversaries are already collecting encrypted information to decrypt once the capabilities become available. » Priorité n°1 : cartographier où la crypto est utilisée ; n°2 : TLS 1.3 avec profils approuvés. (Page nsa.gov en 403 depuis l'environnement : faits relus via Security Magazine, The Quantum Insider, Filippo Valsorda.)
- Une déclaration conjointe NSA/CISA/ONCD indique que ces avancées ne présentent pas de menace « immédiate et généralisée » (via Security Affairs / presse) — à ne pas présenter comme une alerte de rupture.
- 2 déc. 2026 : déclaration commune (openai.com) signée par Amazon, Anthropic, Apple, Cloudflare, Google, Microsoft, OpenAI, Oracle : soutien au conseil et migration « dès que possible ».
## Illustratif
- Notification d'intro et bloc « diff » (TLS 1.2 → 1.3) = illustrations, pas des captures. La date « 1er déc. » de l'avis NSA vient du chemin de fichier / de l'article de Filippo Valsorda ; certains médias datent du 2 déc.
- Voix Fish Audio « Unique » (voix générée par IA). Contrôle spectral (spec.py) non exécuté : dépendances audio absentes de l'environnement.
## Liens
- https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/
- https://openai.com/index/joint-statement-post-quantum-cryptography/
- https://words.filippo.io/nsa-advisory/
- https://www.securitymagazine.com/articles/102759-nsa-urges-immediate-transition-to-post-quantum-cryptography
- https://thequantuminsider.com/2026/12/02/nsa-faster-post-quantum-cryptography-migration/
- https://www.tenable.com/blog/anthropics-lattice-cryptography-papers-what-they-mean-for-post-quantum-security
