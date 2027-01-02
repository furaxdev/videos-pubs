# Sources — Pourquoi un LLM hallucine (vidéo intemporelle, sortie prévue le 08/01/2027)

## Pourquoi ce sujet
- Demande de Furax (vidéos d'avance). Angle différent de `queue/03-hallucination` (publiée en décembre, « prédiction du mot suivant ») : ici, l'explication d'OpenAI — les tests récompensent le fait de deviner.

## Faits vérifiés (billet OpenAI lu le 02/01/2027)
- « language models hallucinate because standard training and evaluation procedures reward guessing over acknowledging uncertainty ».
- Analogie du QCM ; « If it guesses "September 10," it has a 1-in-365 chance of being right ».
- Table SimpleQA (GPT-5 System Card) : gpt-5-thinking-mini abstention 52 %, précision 22 %, erreurs 26 % ; o4-mini abstention 1 %, précision 24 %, erreurs 75 %.
- « Penalize confident errors more than you penalize uncertainty, and give partial credit for appropriate expressions of uncertainty ».
- « Spelling and parentheses follow consistent patterns… But arbitrary low-frequency facts, like a pet's birthday, cannot be predicted from patterns alone » (en ressource, coupé de la vidéo pour la durée).
- « Hallucinations remain a fundamental challenge for all large language models ».

## Liens
- https://openai.com/index/why-language-models-hallucinate/
- https://arxiv.org/abs/2509.04664

## Visuels
- Logos OpenAI, Anthropic, Google Gemini, Meta : simple-icons (la dernière scène illustre « tous les grands modèles »).
- Chat « Sa date de naissance ? », QCM, barème +1/0/−1 : illustrations.
