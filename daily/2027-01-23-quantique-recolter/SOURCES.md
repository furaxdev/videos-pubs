# Sources — Quantique : récolter maintenant, déchiffrer plus tard (vidéo intemporelle, 23/01/2027)

## Pourquoi ce sujet
- Vidéo d'explication « intemporelle » préparée d'avance : la menace « harvest now, decrypt later » et la migration post-quantique.

## Faits vérifiés (pages et PDF lus le 02/01/2027)
- NIST IR 8547 (version finale, octobre 2026), PDF officiel : « Encrypted data remains at risk because of the “harvest now, decrypt later” threat in which adversaries collect encrypted data now with the goal of decrypting it once quantum technology matures » ; urgence « especially for data with long-term sensitivity, such as government secrets » ; « NIST will deprecate quantum-vulnerable public-key cryptography after 2030 and disallow its use under NIST standards and guidelines after 2035 » (tableaux : RSA, ECDSA, EdDSA, DH/ECDH « Deprecated after 2030 / Disallowed after 2035 ») ; « Measured against the 10 to 20 years that previous cryptographic transitions have taken… » ; « signatures are not vulnerable to HNDL attacks ».
- NIST, annonce du 13 août 2024 : trois standards finalisés, FIPS 203 (ML-KEM, échange/encapsulation de clés), FIPS 204 (ML-DSA, signatures), FIPS 205 (SLH-DSA, signatures) ; « NIST is encouraging computer system administrators to begin transitioning to the new standards as soon as possible ».
- NCSC (Royaume-Uni), « Next steps in preparing for post-quantum cryptography » (v2, août 2024) : « a risk from an attacker collecting and storing data today and decrypting it at some point in the future » ; arrivée d'un ordinateur quantique capable : « hard to predict when this may happen ».
- Signal, billet du 19 sept. 2023 : annonce de PQXDH, « a layer of protection against the threat of a quantum computer being built in the future ».
- Apple Security Research, 21 févr. 2024 : « iMessage with PQ3 », protocole post-quantique pour iMessage.

## Limite honnête (dite dans la vidéo)
- Personne ne sait quand un ordinateur quantique capable de casser RSA existera (NCSC : « hard to predict »).

## Liens
- https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf (page : https://csrc.nist.gov/pubs/ir/8547/final)
- https://www.nist.gov/news-events/news/2024/08/nist-releases-first-3-finalized-post-quantum-encryption-standards
- https://www.ncsc.gov.uk/whitepaper/next-steps-preparing-for-post-quantum-cryptography
- https://signal.org/blog/pqxdh/
- https://security.apple.com/blog/imessage-pq3/

## Visuels
- Logos Signal et Apple : simple-icons. Chat, base de données, graphe : illustrations fictives.
