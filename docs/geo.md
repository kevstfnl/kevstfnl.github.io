# GEO et lecture par les agents

Objectif : rendre le contenu public découvrable, compréhensible et attribuable. Une citation par une IA dépend aussi de la qualité des contenus et des moteurs ; aucun fichier ou score ne la garantit. Les règles [SEO](seo.md), d’accessibilité et de publication restent le socle.

## Par défaut

- Servir le contenu utile dans le HTML initial : titres explicites, sections cohérentes, vrais liens, boutons nommés, labels et états accessibles. Garder les actions stables et utilisables au clavier, sans dépendance au survol.
- Publier des informations originales et vérifiables ; nommer l’auteur, afficher les dates éditoriales et citer les sources utiles. Les métadonnées et données structurées décrivent le contenu visible, sans faits ajoutés pour les robots.
- Garder des URL et ancres publiques stables, des canoniques et un maillage réel. Autoriser les robots de recherche ; le wildcard de `robots.txt` les couvre déjà. Recherche, récupération à la demande et entraînement sont des usages distincts : une citation ne nécessite pas d’autoriser l’entraînement.
- Générer les versions `/index.md` et `/chemin/index.md` depuis les mêmes données que les pages ; les annoncer par `rel="alternate"`. `/llms.txt`, annoncé par `rel="describedby"`, indexe ces versions. Cette convention émergente facilite la lecture de certains agents ; Google ne l’utilise pas comme signal de classement.
- Appliquer la même politique de publication à toutes les représentations. Pendant `site.indexable: false`, ne générer ni index d’agents ni Markdown public : GitHub Pages ne transmet pas les en-têtes `noindex` des endpoints statiques.
- Vérifier au build les liens de découverte, l’attribution et la correspondance HTML/Markdown ; exclure brouillons, dates futures et pages non indexables. `audit:publication`, inclus dans `validate`, teste aussi le mode indexable avec des entrées temporaires et leurs couvertures.

Lighthouse vérifie explicitement l’arbre d’accessibilité des agents et la cohérence des noms accessibles. Le contrôle `llms-txt` est exigé une fois le site indexable. La catégorie expérimentale Agentic Browsing affiche un ratio de contrôles, pas une note GEO sur 100 ; WebMCP n’est pertinent que pour de vraies actions exposées par le site. Voir la [documentation Chrome](https://developer.chrome.com/docs/lighthouse/agentic-browsing/scoring).

## Limites du périmètre

GitHub Pages sert des fichiers : utiliser les liens HTML et URL Markdown explicites, sans prétendre négocier `Accept: text/markdown` ni configurer des en-têtes `Link`. DNS-AID exige un contrôle DNS distinct. WebMCP, API Catalog et les protocoles d’authentification/commerce exigent un service ou une action réelle ; ne pas en simuler pour un score. Les Content Signals restent une convention émergente de préférences d’usage, à choisir séparément de la découvrabilité.

Sources : [Double Slash, article associé à l’épisode](https://double-slash.dev/articles/is-it-agent-ready/), [Google : recherche générative](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide), [web.dev : sites pour les agents](https://web.dev/articles/ai-agent-site-ux), [convention llms.txt](https://llmstxt.org/), [robots OpenAI](https://developers.openai.com/api/docs/bots).
