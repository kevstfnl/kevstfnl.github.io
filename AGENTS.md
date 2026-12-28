@/home/kev/.codex/RTK.md

# Règles du portfolio

Ces règles s’appliquent à l’ensemble du dépôt. Objectif : un portfolio Astro statique, lisible, maintenable, accessible et très léger, publié automatiquement sur GitHub Pages. Répondre et documenter en français ; utiliser des identifiants de code en anglais.

## Sources à consulter

- [README](README.md) : démarrage, commandes et état réel du projet.
- [Architecture](docs/architecture.md), [contenu](docs/content.md), [SEO](docs/seo.md), [animations](docs/motion.md) : conventions détaillées.
- [Références et limites d’accès](docs/references.md) : Figcraft, ancien portfolio et Kodza.
- **Figcraft** : serveur privé `wss://figcraft.home:443/`, fichier `28e4664493490238`. C’est la référence de design et de contenu. Ne jamais committer le jeton du lien d’invitation. Les maquettes n’ont pas été accessibles pendant la préparation : les consulter ou obtenir leurs exports avant d’inventer une interface. Figcraft n’est pas Figma.
- [Ancien portfolio](https://github.com/kevstfnl/kevstfnl.github.io), notamment [l’avatar](https://github.com/kevstfnl/kevstfnl.github.io/blob/main/src/components/design/Avatar.astro) : continuité de l’identité et du dessin. Aucun README n’était présent dans le dépôt distant consulté.
- [Kodza](https://kodza.dev/) : référence des mouvements de tabs et de navigation uniquement. Respecter les maquettes, implémenter nativement et mesurer le coût ; aucune bibliothèque UI à intégrer.

Consulter les guides officiels avant une modification liée à leur sujet. Vérifier la version installée : ne pas appliquer automatiquement un exemple d’une ancienne version d’Astro.

| Travail                                 | Documentation officielle                                       |
| --------------------------------------- | -------------------------------------------------------------- |
| Routes, pages, endpoints                | https://docs.astro.build/en/guides/routing/                    |
| Composants et layouts                   | https://docs.astro.build/en/basics/astro-components/           |
| Scripts et interactions                 | https://docs.astro.build/en/guides/client-side-scripts/        |
| Collections et Markdown                 | https://docs.astro.build/en/guides/content-collections/        |
| CSS et styles scoped                    | https://docs.astro.build/en/guides/styling/                    |
| Images et ressources                    | https://docs.astro.build/en/guides/images/                     |
| Configuration                           | https://docs.astro.build/en/reference/configuration-reference/ |
| GitHub Pages                            | https://docs.astro.build/en/guides/deploy/github/              |
| Sitemap                                 | https://docs.astro.build/en/guides/integrations-guide/sitemap/ |
| Framework client, seulement si justifié | https://docs.astro.build/en/guides/framework-components/       |
| Multilingue, seulement si demandé       | https://docs.astro.build/en/guides/internationalization/       |

## Commandes et environnement

- Indentation par tabulations, largeur d’affichage de 2 colonnes. YAML et Markdown conservent les espaces nécessaires à leur syntaxe. Oxfmt, EditorConfig et VS Code partagent cette convention.
- Oxfmt assure le formatage ; Oxlint assure le lint JS/TS, y compris les portions prises en charge des `.astro`. ESLint est limité aux templates Astro, aux règles d’accessibilité et à la frontière vue/contenu ; Stylelint vérifie le CSS global. Ces deux compléments utilisent un cache local dans `node_modules/.cache/`. Ne pas réintroduire Prettier ou le lint ESLint généraliste en doublon.

- Node 24 (version du dépôt dans `.node-version`) et pnpm 12.3.4. Conserver `pnpm-lock.yaml`, ne pas créer un lockfile npm/Bun/Yarn.
- Dans l’environnement de Kevin, lire le fichier RTK référencé ci-dessus et préfixer les commandes shell avec `rtk` ; utiliser `rtk proxy` pour les commandes non prises en charge.
- Démarrer le dev server **en arrière-plan** : `pnpm dev` (`astro dev --background`). Gestion : `pnpm dev:stop`, `pnpm dev:status`, `pnpm dev:logs`, soit `astro dev stop/status/logs`.
- Avant de terminer : `pnpm validate`. Pour une modification visuelle, de chargement ou d’interaction, lancer aussi `pnpm audit:lighthouse` sur le build et vérifier les comportements au navigateur.
- Ne pas committer `dist/`, les rapports d’audit, les secrets ou les configurations locales des agents. Ne pas modifier le résultat du build à la main.

## Architecture et responsabilité unique

- `config/` : paramètres publics ; `data/` : textes courts et données typées ; `content/` : articles et projets Markdown.
- `lib/` : règles pures, accès au contenu, tri, publication et génération des métadonnées. Aucun DOM dans les modules métier.
- `pages/` : routes et composition, frontmatter limité au chargement/assemblage. Extraire les calculs complexes.
- `layouts/` : document HTML et gabarits ; `components/` : vues réutilisables, props explicites et slots. Ne pas charger une collection dans une vue ; la règle ESLint l’interdit pour les imports usuels.
- Pour un composant interactif, réunir `<component-name>/<ComponentName>.astro` et ses contrôleurs dans `<component-name>/script/`. Conserver les familles existantes comme `navigation/` et `ui/`. Brancher le contrôleur par un script Astro ; ne créer le sous-dossier `script/` que s’il contient une logique existante. `scripts/` à la racine reste de l’outillage Node.
- Un fichier porte une responsabilité cohérente. Garder markup et CSS scoped ensemble ; extraire la logique comportementale et métier. Ne pas créer de fichiers vides pour une fonctionnalité future.
- Réutiliser les comportements et vues qui se répètent ; conserver les cas simples explicites. Pas de composant par balise, route universelle configurable, couche service/repository ou abstraction spéculative.
- Composants/layouts en `PascalCase.astro` ; autres fichiers/dossiers en `kebab-case`. Fonctions/variables en `camelCase`, types en `PascalCase`. Alias `@/` pour le code applicatif, exports nommés, pas de barrels systématiques ni dossiers fourre-tout.
- TypeScript strict ; éviter `any`, les assertions non vérifiées et les suppressions de diagnostics. Une dépendance exige un besoin concret, une maintenance active et une explication de son coût.

## Astro et performance

- HTML statique par défaut, sans adaptateur serveur. Aucun middleware/action/API supposé actif sur GitHub Pages.
- Le contenu et les liens essentiels fonctionnent sans JS. Composants Astro par défaut ; pas de React/Vue/Svelte, directive `client:*`, `ClientRouter` ou librairie UI sans nécessité explicite et mesure.
- Scripts traités par Astro et modules ciblés. Éviter les bundles globaux qui initialisent toutes les pages. `is:inline` seulement pour une raison précise, notamment le JSON-LD sérialisé.
- Images éditoriales et polices locales dans `src/assets/`. Utiliser `astro:assets`, réserver les dimensions, adapter `sizes`/formats ; lazy loading sous la ligne de flottaison, pas sur l’image LCP.
- Polices système avant intégration du design. Ensuite WOFF2 locales limitées, `font-display: swap`, préchargements justifiés. Aucun CDN d’icônes/polices par défaut.
- Budgets contrôlés : tout le build JS ≤ 30 Kio gzip, CSS ≤ 20 Kio gzip, HTML ≤ 30 Kio gzip/page. Les blocs inline sont comptés et dédupliqués. Ne pas relever un seuil sans chiffrer le coût et le bénéfice.
- Lighthouse mobile : performance ≥ 95, accessibilité 100, bonnes pratiques ≥ 95, SEO 100 une fois indexable. LCP ≤ 2,5 s, CLS ≤ 0,1, TBT ≤ 200 ms. L’INP est un indicateur terrain distinct, cible ≤ 200 ms.

## CSS et animations

- CSS vanilla moderne, scoped par composant, tokens sémantiques dans `styles/tokens/`, styles globaux minimaux. Grid/Flex, propriétés logiques, responsive mobile d’abord, spécificité faible et améliorations progressives pour les API récentes.
- Aligner les titres et textes de lecture sur le début de ligne (`text-align: start`), y compris sur mobile et tablette ; aucun paragraphe centré ou justifié. Le centrage reste adapté aux libellés courts des boutons, onglets et encoches.
- Palette en `light-dark(clair, sombre)` avec `color-scheme` ; nesting CSS natif peu profond pour les états et media queries. `styles/global.css` assemble `tokens/` et `base/` ; `styles/motion/` contient les effets partagés chargés par leur vue.
- Largeurs responsive centralisées dans `styles/tokens/media.css` avec `@custom-media`. Importer ces définitions dans chaque feuille concernée et utiliser les alias partagés ; ne pas recopier les seuils ni utiliser `var()` dans une condition de media query. Lightning CSS les compile en développement et en production.
- Préférer CSS à TypeScript pour les effets. JS calcule ou pilote seulement un état réellement interactif ; CSS anime cet état.
- Animer principalement `transform` et `opacity`. Pas de `transition: all`, flou plein écran, layout à chaque frame ou `will-change` permanent. Aucun contenu masqué en attente d’animation/script.
- Respecter `prefers-reduced-motion` en CSS **et** dans les contrôleurs. Suspendre les effets hors écran/onglet masqué et nettoyer écouteurs, observers et timers. Pas de boucle `requestAnimationFrame` au repos.
- Avatar : reprendre le SVG existant, pupilles bornées, géométrie mise en cache, une seule frame en attente sur mouvement, arrêt dès convergence. Plusieurs instances doivent avoir des IDs SVG uniques. Clignements et inclinaisons discrets, sans animation décorative automatique de plus de cinq secondes sans pause. Détails et critères d’acceptation dans `docs/motion.md`.
- Navigation en vrais liens avec `aria-current`. Les vrais onglets suivent [WAI-ARIA Tabs](https://www.w3.org/WAI/ARIA/apg/patterns/tabs/) avec gestion clavier ; conserver une lecture des sections sans JS. Les effets hover ont un équivalent focus.

## Accessibilité

- Cible WCAG 2.2 AA : HTML sémantique, un `main`, un `h1`, titres hiérarchisés, langue et lien d’évitement. Bouton pour agir, lien pour naviguer, labels et noms accessibles explicites.
- Tout est utilisable au clavier ; focus visible et non masqué, ordre logique, pas de tabindex positif. Préférer les éléments natifs aux rôles ARIA ajoutés inutilement.
- Contraste texte normal ≥ 4,5:1 ; gros texte et composants UI ≥ 3:1. Zones interactives d’au moins 24 × 24 px selon WCAG 2.2, viser 44 × 44 px.
- Ne pas communiquer un état uniquement par couleur ou mouvement. Tester zoom, largeur 320 px, clavier, lecteur d’écran, tactile et mouvement réduit. Le score Lighthouse ne suffit pas à valider l’accessibilité.

## Contenu et SEO

- Administrer les textes sans modifier leurs vues. Pas de faux projet, article ou témoignage pour remplir un écran. La maquette et ses contenus sont prioritaires sur le texte provisoire repris de l’ancien site.
- Collections typées dans `content.config.ts`, validation du schéma commun. Charger les entrées par `getPublishedEntries` : brouillons et dates futures exclus des routes, listes et futurs flux. La publication future exige un rebuild.
- Identifiants de fichiers stables en kebab-case. Un seul `h1` produit par le layout ; Markdown commence à `##`. Les futures automatisations proposent des PR de Markdown en brouillon avec relecture humaine.
- `site.url` est la source du domaine. `site.indexable` reste `false` pendant la préparation ; l’activer seulement avec le vrai contenu et les contrôles de lancement. Ne pas désactiver la protection pour améliorer artificiellement un score.
- `Seo.astro` rend les métadonnées construites dans `lib/seo/`. Titre et description uniques, canoniques absolues sans query/hash, dates réelles, images sociales existantes avec alt/dimensions. JSON-LD injecté uniquement via `serializeStructuredData`.
- La politique `isIndexablePath` est partagée avec le sitemap. La 404 reste exclue. Ne pas bloquer l’exploration qui permet aux moteurs de lire `noindex` ; ne pas falsifier `lastmod` ou ajouter des balises sans effet comme `keywords`.
- L’intégration officielle `@astrojs/sitemap` suffit au sitemap. Pas de service payant ni paquet SEO supplémentaire sans lacune démontrée. Search Console nécessite une validation initiale manuelle ; aucun score ne garantit le classement.

## CI et livraison

- La branche de développement est `new`. Le workflow vérifie les PR et les pushs sur `new` et `main` avec lockfile figé, validation et Lighthouse. Seul `main` validé est déployé via les actions officielles Astro/Pages. Ne pas déployer une PR ni donner des droits d’écriture au job de build.
- Le dépôt utilisateur se publie à la racine : aucun `base: '/kevstfnl.github.io'`. Les paramètres de cache/en-têtes serveur ne sont pas configurables par un fichier `_headers` sur Pages.
- Maintenir les mises à jour Dependabot et les tests utiles. Documenter les limites des vérifications et distinguer le travail local d’une publication distante réellement effectuée.

## Skills officiels

Référence retenue : [Playwright, catalogue officiel OpenAI](https://github.com/openai/skills/tree/main/skills/.curated/playwright). Pour les vérifications interactives lorsque ce skill est disponible, lire son `SKILL.md` et l’appliquer. Si un outil navigateur adapté est déjà fourni par l’environnement, l’utiliser sans installer un doublon. Le skill est une aide de développement, jamais une dépendance du site.

N’ajouter un autre skill que si sa provenance officielle est vérifiée et son bénéfice concret pour ce dépôt expliqué. Le skill Astro destiné au développement de son monorepo n’est pas une règle d’architecture pour un site Astro. La documentation officielle du framework reste la source prioritaire.
