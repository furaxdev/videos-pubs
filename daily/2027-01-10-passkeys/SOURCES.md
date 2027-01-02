# Sources — Passkeys (vidéo intemporelle, sortie prévue le 10/01/2027)

## Faits vérifiés (pages lues le 02/01/2027)
- Passkey = identifiant basé sur les standards FIDO ; « Passkeys replace passwords with cryptographic key pairs » ; biométrie « never sent to any remote server » ; « phishing resistant » ; synchronisées (trousseau iCloud, gestionnaire Google) ou liées à un appareil (clés de sécurité) ; sondage commandé par la FIDO Alliance en 2024 : 53 % ont activé une passkey sur au moins un compte. → https://fidoalliance.org/passkeys/
- WebAuthn + cryptographie à clé publique ; clé publique stockée sur le serveur, « The server never learns what the private key is » ; « This public key is not a secret » ; synchro par le trousseau iCloud. → https://support.apple.com/en-us/102195
- Les serveurs stockent des clés publiques ; les navigateurs et systèmes n'utilisent une passkey que pour le service approprié (d'où la résistance au phishing). → https://passkeys.dev/docs/intro/what-are-passkeys/
- Déverrouillage par empreinte, visage ou code de l'écran ; QR code + Bluetooth pour se connecter sur un autre ordinateur ; toute personne qui peut déverrouiller l'appareil peut accéder au compte → créer des passkeys seulement sur ses propres appareils ; passkeys disponibles seulement pour « certains » services tiers. → https://support.google.com/accounts/answer/13548313

## Limite honnête dans la vidéo
- Pas encore proposée partout ; qui déverrouille l'appareil ouvre le compte (Google).

## Visuels
- Logos FIDO Alliance, iCloud, Google : simple-icons (voir identite/assets/CREDITS.md).
- Page « g00gle-connexion.example » et bloc de code « compte / cle_publique » : illustrations fictives, signalées comme telles.
