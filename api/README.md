# Bot Instagram « commente le mot → reçois la ressource en DM »
Fonction Vercel `api/instagram.js` (URL : `https://furaxdev-ressources.vercel.app/api/instagram`). Testée en local avec un faux Meta (vérification, signature, DM seulement si le commentaire contient un mot d'appel, commentaires du compte ignorés).

## Mise en place (une fois)
1. developers.facebook.com → créer une app « Entreprise », ajouter le produit **Instagram** (connexion Instagram, compte pro/créateur `furax.dev`).
2. Permissions : `instagram_business_basic`, `instagram_business_manage_comments`, `instagram_business_manage_messages`.
3. Webhooks (Instagram) : URL de rappel `https://furaxdev-ressources.vercel.app/api/instagram`, jeton de vérification = `IG_VERIFY_TOKEN`, s'abonner au champ **comments**.
4. Variables d'environnement Vercel (projet `furaxdev-ressources`) : `IG_VERIFY_TOKEN` (au choix), `IG_APP_SECRET` (secret de l'app), `IG_ACCESS_TOKEN` (jeton d'accès Instagram longue durée), `IG_USER_ID` (facultatif).
5. Redéployer. Commenter « EXOTIC » sous un Reel avec un 2e compte → DM avec le lien de la ressource.

TikTok et YouTube n'offrent pas de DM automatique : y répondre à la main avec `<site>/?q=MOT`.
