# Sources — 2FA : SMS vs appli vs clé (vidéo intemporelle, sortie prévue le 12/01/2027)

## Faits vérifiés (pages lues le 02/01/2027)
- FTC « Use Two-Factor Authentication… » (sept. 2022) — https://consumer.ftc.gov/articles/use-two-factor-authentication-protect-your-accounts : facteurs « something you know / have / are » ; « Hackers can take over your phone number through a SIM card swap attack and get text messages… » ; « Security keys are the strongest method of two-factor authentication » ; SMS seul « better than nothing ».
- NIST SP 800-63B rév. 4 — https://pages.nist.gov/800-63-4/sp800-63b.html : « there is one restricted authenticator: the use of the PSTN for out-of-band authentication » ; opérateur convaincu de rediriger le téléphone ; « OTP authentication is not phishing-resistant » ; saisie manuelle = pas résistante au phishing ; WebAuthn/FIDO2 = résistance au phishing par « verifier name binding » ; « The weak point in many authentication mechanisms is the process followed when a subscriber loses control of one or more authenticators ».
- CISA « More than a Password » — https://www.cisa.gov/MFA : « The only widely available phishing-resistant authentication is FIDO/WebAuthn authentication » ; « any MFA is better than no MFA ».
- RFC 6238 — https://datatracker.ietf.org/doc/html/rfc6238 : « default value X = 30 seconds » ; TOTP = HOTP(secret partagé, temps).
- Google Authenticator — https://support.google.com/accounts/answer/1066447 : « You can still generate codes without an internet connection or mobile service. »

## Limite honnête dans la vidéo
- Une clé se perd → la récupération devient le point faible (NIST) ; prévoir des codes de secours.

## Visuels
- Logos Google, FIDO Alliance, Yubico (exemple de clé : YubiKey) : simple-icons.
- Codes « 482 913 », codes de secours, « ta-banque.fr.arnaque.example », « fausse-page.example » : exemples fictifs. Podium = synthèse NIST/CISA/FTC (clé > appli > SMS).
