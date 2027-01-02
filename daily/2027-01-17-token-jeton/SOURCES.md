# Sources — C'est quoi un token (vidéo du 17/01/2027, intemporelle)

## Faits vérifiés (02/01/2027)
- OpenAI Help Center, « Understanding and counting tokens » : « A token can represent a character, part of a word, a whole word, or punctuation » ; « The same text can produce different token counts depending on the model, its encoding, and the language » ; anglais : « 1 token is approximately 4 characters », « three-quarters of a word », « 100 tokens are approximately 75 words » ; entrée / sortie à des prix différents ; « The context window limits the tokens a model can work with in a request » ; « Reasoning tokens are not visible as answer text, but they count toward output usage and are billed as output tokens » ; outil Tokenizer et bibliothèque tiktoken.
- Calculs réels (tiktoken, `encoding_for_model('gpt-4o')` = o200k_base, `encoding_for_model('gpt-4')` = cl100k_base) :
  - « Bonjour, comment ça va ? » → o200k_base : 6 tokens [45751, 11, 5375, 13590, 3423, 1423] = Bonjour | , | comment | ça | va | ?
  - « anticonstitutionnellement » → 5 tokens : ant | icon | stitution | nel | lement
  - « Le chat dort sur le canapé. » → cl100k_base : 9 (… can | ap | é | .) ; o200k_base : 7
  - « FuraxDev » → F | ur | ax | Dev ; « Salut toi, ça va ? » → 6 tokens (o200k_base)

## Liens
- https://help.openai.com/en/articles/4936856-what-are-tokens-and-how-to-count-them
- https://platform.openai.com/tokenizer
- https://github.com/openai/tiktoken

## Visuels
- Logos OpenAI, Anthropic, Google Gemini : bibliothèque (simple-icons). Page « platform.openai.com/tokenizer » : reconstitution simplifiée (pas une capture). Jetons grisés « de raisonnement » : illustration.
