# Amazon Ergo — sujet du 2026-12-02

## Pourquoi ce sujet (buzz)
- Annoncé le 1er décembre 2026 (AWS re:Invent) : < 48 h.
- Hacker News (page d'accueil, 2 déc. matin) : « Amazon Ergo: A fast, cost-effective open-weights model » — **1 256 points, 512 commentaires** (n°1 de la page).
- Repris par TechCrunch, CNBC, GeekWire, Cointelegraph, Analytics India Mag, TestingCatalog.
- Instagram / X : non consultables depuis cet environnement (rien inventé).
- Non retenus : Anthropic retarde son prochain modèle (sources agrégateurs seulement), OpenAI/Apple (non vérifié).

## Faits vérifiés
- Amazon Ergo = premier modèle à poids ouverts conçu en interne par Amazon (Amazon Frontier Model Research), annoncé le 1er déc. 2026. (Amazon, TechCrunch, CNBC, GeekWire)
- 1,1 trillion (1 100 milliards) de paramètres, conçu pour les tâches longues / agents / code. (TechCrunch ; Analytics India Mag)
- Poids sur Hugging Face, conteneurs vLLM / SGLang, aussi sur Amazon Bedrock et SageMaker ; usage commercial autorisé, modifiable, hébergeable soi-même sous licence Amazon (acceptable use policy). (GeekWire, CNBC)
- Prix Bedrock : 1 $ / million de tokens en entrée, 3 $ en sortie ; Amazon dit que ce n'est pas un prix de lancement. (CNBC, GeekWire)
- Vitesse : > 400 tokens/s en sortie sur Trainium3 seul, jusqu'à 2 200 avec Trainium3SR (« Ergo Turbo », aperçu limité). (TechCrunch, GeekWire)
- Selon Amazon (page officielle) : sur AI SWE, 14,3 min et 1,41 $ par tâche contre 21,7 min et 1,58 $ pour Kimi K3.1 Pro (≈ 50 % plus rapide, ≈ 10 % moins cher). Chiffres internes d'Amazon, pas un test indépendant.
- Contexte : des clients s'inquiètent de l'accès futur aux modèles ouverts non américains (Peter DeSantis, CNBC).

## Sources
- https://www.aboutamazon.com/amazon-ergo
- https://techcrunch.com/2026/12/01/amazon-releases-its-first-open-weight-model-ergo-to-protect-enterprise-exhaust/
- https://www.cnbc.com/2026/12/01/aws-ergo-open-weight-ai-model.html
- https://www.geekwire.com/2026/amazon-shifts-ai-strategy-with-new-open-weights-ergo-model-and-faster-trainium3sr-system/
