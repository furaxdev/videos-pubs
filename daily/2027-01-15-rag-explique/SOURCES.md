# Sources — Le RAG expliqué (vidéo du 15/01/2027, intemporelle)

## Faits vérifiés (lus le 02/01/2027)
- Article fondateur : P. Lewis, E. Perez, A. Piktus, F. Petroni, V. Karpukhin, N. Goyal, H. Küttler, M. Lewis, W. Yih, T. Rocktäschel, S. Riedel, D. Kiela, « Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks », arXiv 2005.11401, 22 mai 2020 (NeurIPS 2020) ; Facebook AI Research (avec UCL, NYU). Mémoire non paramétrique = index vectoriel dense de Wikipédia, consulté par un « retriever » neuronal → « un article de chercheurs de Facebook, publié en 2020 ».
- Fonctionnement (Anthropic, « Introducing Contextual Retrieval ») : découper le corpus en morceaux (« usually no more than a few hundred tokens ») ; modèle d'embedding → vecteurs « that encode meaning » ; base vectorielle « searching by semantic similarity » ; à la question, les morceaux les plus pertinents sont « added to the prompt ».
- Limite : « traditional RAG solutions remove context when encoding information, which often results in the system failing to retrieve the relevant information » ; les embeddings « can miss crucial exact matches » (exemple « Error code TS-999 ») ; BM25 (correspondance lexicale) combiné aux embeddings.
- « Réentraînée » : le RAG ajoute des passages à la demande au moment de la question, sans modifier les poids du modèle utilisé (description d'Anthropic).

## Liens
- https://arxiv.org/abs/2005.11401
- https://www.anthropic.com/news/contextual-retrieval

## Visuels
- Logos Facebook, arXiv, Anthropic : bibliothèque identite/assets (simple-icons).
- Documents, morceaux, liste de nombres, tableau de proximités (0,91 / 0,87 / 0,85), question « Quelle est la garantie ? » : illustrations fictives.
