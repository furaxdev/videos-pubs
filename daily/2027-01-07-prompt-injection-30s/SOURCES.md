# Sources — La prompt injection en 30 secondes (vidéo intemporelle, sortie prévue le 07/01/2027)

## Pourquoi ce sujet
- Demande de Furax (vidéos d'avance). Angle différent de `queue/02-prompt-injection` (publiée en décembre) : format express, l'injection invisible, le classement OWASP 2025, directe vs indirecte.

## Faits vérifiés (page OWASP LLM01:2025 lue le 02/01/2027)
- « Direct prompt injections occur when a user's prompt input directly alters the behavior of the model… » ; « Indirect prompt injections occur when an LLM accepts input from external sources, such as websites or files ».
- « prompt injections do not need to be human-visible/readable, as long as the content is parsed by the model ».
- « it is unclear if there are fool-proof methods of prevention for prompt injection ».
- Mesures : « Enforce privilege control and least privilege access » ; « Require human approval for high-risk actions ».
- Top 10 2025 (page llm-top-10) : LLM01 Prompt Injection, LLM02 Sensitive Information Disclosure, LLM03 Supply Chain.
- Papier de référence sur l'injection indirecte : Greshake et al., arXiv 2302.12173 (2023) — en ressource, pas cité dans la vidéo.

## Liens
- https://genai.owasp.org/llmrisk/llm01-prompt-injection/
- https://genai.owasp.org/llm-top-10/
- https://arxiv.org/abs/2302.12173

## Visuels
- Logos OWASP, Gmail, Google Chrome : simple-icons (ajoutés le 02/01 : owasp, gmail).
- Mail « Facture de décembre », page de crêpes : illustrations fictives.
