# Sources — Rattle (Anthropic), 19 déc. 2026 — BROUILLON, vidéo non produite (voix Fish sans crédit)
Buzz : Hacker News « Anthropic's Rattle Language » (~623 pts, ~370 commentaires, 19/12) ; « Three bugs in Anthropic's verified Rattle parser » (~398 pts). Instagram/X : non consultés.
Faits (README https://github.com/anthropics/rattle, lu le 19/12) :
- Langage de recherche (research preview) de type Rust, typé dépendamment, vérification de bout en bout jusqu'aux octets x86 ; contrats requires/ensures ; assistant de preuve AnTT.
- Revendications préliminaires : zlib vérifié ≈ 1,5× libdeflate ; > 230 000 théorèmes Mathlib traduits ; licence Apache 2.0 ; ~12,0 k étoiles, 679 forks (page GitHub).
- Limites : non maintenu, pas d'audit de sécurité, x86-64 Linux sans glibc seulement, pas de registre de paquets.
- Bugs : https://modulovalue.com/blog/bugs-in-a-verified-parser/ (19/12) — 3 programmes valides rejetés par le parseur ; le parseur est prouvé conforme à sa spec, l'auteur juge la spec fautive. Aucune réponse d'Anthropic mentionnée.
À revérifier le jour J : nombre d'étoiles (API GitHub non accessible depuis la session sans add_repo).
Mot d'appel prévu : RATTLE (libre).
