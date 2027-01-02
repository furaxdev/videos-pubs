# Sources — Comment fonctionne un agent IA (vidéo intemporelle, sortie prévue le 06/01/2027)

## Pourquoi ce sujet
- Explication de base demandée par Furax (vidéos d'avance, indépendantes de l'actualité). Angle différent de `queue/01-agent-boucle` (publiée en décembre) : on suit un exemple concret (un test qui plante, deux tours de boucle), puis ReAct et la définition d'Anthropic.

## Faits vérifiés (lus le 02/01/2027)
- Anthropic, « Building effective agents » : « They are typically just LLMs using tools based on environmental feedback in a loop » ; « it's also common to include stopping conditions (such as a maximum number of iterations) » ; « higher costs, and the potential for compounding errors. We recommend extensive testing in sandboxed environments, along with the appropriate guardrails ».
- ReAct (arXiv 2210.03629, oct. 2022, Yao et al., Princeton / Google Research) : générer « reasoning traces and task-specific actions in an interleaved manner ».

## Liens
- https://www.anthropic.com/engineering/building-effective-agents
- https://arxiv.org/abs/2210.03629

## Visuels
- Logos Anthropic, Google, Python : simple-icons (identite/assets/logos).
- Terminal, code `total(prix)`, diff : illustration fictive (pas un vrai log).
