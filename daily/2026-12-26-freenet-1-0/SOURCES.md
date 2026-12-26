# Sources — Freenet 1.0 (annoncée le 25/12/2026)
## Pourquoi ce sujet
Hacker News (API Algolia, relevé le 26/12/2026 au matin) : « Freenet 1.0 » — **920 points, 312 commentaires**, n°1 de la page d'accueil, publié le 25/12 à 18:01 UTC, lien vers l'annonce officielle. Autres candidats vus : « Found a backdoor on my NixOS laptop » (550 pts, même thème que la vidéo anacron d'hier : écarté), « Anthropic employee confirms Opus 5.6's paranoia… » (303 pts, tweet, sujet déjà traité le 22/12), « Does Anthropic use opted-out Claude traces… » (283 pts, Ask HN sans source primaire). Instagram / X / TikTok : non consultables depuis la session. Sujet déjà traité ? Non (rien sur Freenet dans `daily/historique.md`).
## Faits vérifiés (source primaire : https://freenet.org/about/news/freenet-1-0/, Ian Clarke, 25/12/2026)
- « Today we're releasing Freenet 1.0. » Freenet = « a decentralized replacement for the World Wide Web » ; permet de construire des applications temps réel « without servers ».
- Chaque personne qui fait tourner un nœud apporte « a little bandwidth, storage, and processing power » ; les applications sont chargées directement depuis le réseau ; « as more people use an app, more peers hold and serve its data, so capacity grows with demand ».
- Le réseau tourne depuis un an ; « over 180 » applications listées sur Atlas (annuaire bâti sur Freenet). Exemples : River (messagerie de groupe), FreeChess, FreePlace (canevas de pixels collaboratif), Fora, VoxRedux, FreeHole, Freebird, clover-search.
- « 1.0 is a commitment to backwards compatibility for applications » (interfaces de contrats/délégués améliorées en gardant la compatibilité avec les contrats déjà déployés).
- Limite, dite par l'auteur : « In many respects Freenet is still experimental », problèmes ouverts et bugs non découverts.
- Fondé en 2001, association 501(c)(3). Essayer : passerelle hébergée (navigateur) ou son propre nœud ; chat de la communauté sur River.
- Dépôt freenet/freenet-core (cloné en `--depth 1` le 26/12) : `crates/core/Cargo.toml` version = "1.0.0" ; 724 fichiers .rs (Rust) ; LICENSE.md : « freenet-core is licensed under the GNU Affero General Public License (AGPL) » (les applications construites dessus ne sont pas obligées d'être en AGPL). Installation : `cargo install --path crates/core`.
## Limites / non vérifié
- Aucune mesure indépendante du réseau (nombre de nœuds, performances) : on ne cite que les chiffres du projet (« selon le projet »). Étoiles GitHub non relevées (API GitHub non accessible hors dépôt attaché).
- Pas d'avis de sécurité/audit trouvé ; la vidéo ne prétend rien sur la sécurité ni l'anonymat.
## Liens
https://freenet.org/about/news/freenet-1-0/ · https://news.ycombinator.com/item?id=51052051 · https://github.com/freenet/freenet-core
## Voix
Crédits Fish Audio épuisés (402) : voix de secours Chatterbox (ref_secours_fish.wav).
