# Architecture et conventions

Le site est généré en HTML statique avec Astro, sans adaptateur serveur. Son contenu essentiel fonctionne sans JavaScript. GitHub Pages ne fournit pas de backend pour une API de contact ou des actions serveur.

## Responsabilités et dépendances

| Dossier                | Responsabilité                                           | À éviter                                        |
| ---------------------- | -------------------------------------------------------- | ----------------------------------------------- |
| `config/`              | Paramètres techniques publics et politiques communes     | Textes longs, secrets, accès au DOM             |
| `data/`                | Textes courts et données du portfolio, exportés et typés | Markup et effets de bord                        |
| `content/`             | Corps éditoriaux Markdown et frontmatter                 | Contenus de démonstration publiés               |
| `lib/content/`         | Validation, requêtes, tri et publication                 | Rendu HTML et DOM navigateur                    |
| `lib/seo/`             | Métadonnées et JSON-LD                                   | Composants ou API navigateur                    |
| `components/`          | Vues réutilisables à partir de props et slots            | Requêtes de collections et règles métier        |
| `layouts/`             | Document HTML et gabarits communs                        | Contenu propre à une page                       |
| `pages/`               | Routes, chargement des données, composition              | Calculs complexes et fonctions métier           |
| `styles/`              | Tokens, reset et base globale                            | CSS de toutes les sections dans un seul fichier |
| `scripts/` à la racine | Outillage Node pour le dépôt                             | Code envoyé au navigateur                       |

Le flux attendu est `pages → lib + data/content → layouts/components`. `data` et `lib` ne dépendent pas des composants. Les calculs de présentation triviaux peuvent rester dans le frontmatter ; extraire ce qui porte une règle, se répète ou mérite un test. Conserver deux routes explicites est préférable à une route universelle configurable.

Pour une interaction, ranger le contrôleur TypeScript dans le sous-dossier `script/` du composant : il pilote l’état, le composant produit la vue et son CSS anime cet état. Charger le contrôleur depuis un `<script>` Astro traité par le bundler. Un composant inerte ne reçoit pas de dossier ou de script vide « pour plus tard ». `scripts/` à la racine reste réservé à l’outillage Node.

```text
components/
  avatar/
    Avatar.astro
    script/
      eye-tracking.ts
      facial-motion.ts
  navigation/
    site-header/
      SiteHeader.astro
      script/
        header.ts
  theme-control/
    ThemeControl.astro
    script/
      theme-control.ts
      preference.ts
  ui/
    tabs/
      Tabs.astro
      script/
        tabs.ts
```

Les dossiers portent le nom du composant en kebab-case ; les vues restent en PascalCase. Les familles `navigation/` et `ui/` sont conservées. Les modules d’un même contrôleur s’importent entre eux localement. `theme-control/script/preference.ts` est aussi importé par `BaseLayout.astro` pour sérialiser l’initialisation du thème dans le `<head>` et par les tests de préférence ; ce module ne dépend pas de la vue Astro.

## Noms et taille des abstractions

- Composants et layouts en `PascalCase.astro`, avec une interface `Props` explicite.
- Modules, styles, dossiers et routes en `kebab-case` ; fonctions et variables en `camelCase`, types en `PascalCase`.
- Code et identifiants en anglais ; contenu et documentation en français. Routes publiques cohérentes avec l’existant : `/blog/` et `/projets/`.
- Alias `@/` pour les imports applicatifs ; imports relatifs avec `.ts` dans les fonctions pures exécutées aussi par Node.
- Un fichier porte une responsabilité cohérente. Un composant peut réunir son markup, son CSS local et son branchement de contrôleur.
- Extraire un composant lorsqu’un bloc est réutilisé ou a un comportement autonome. Ne pas créer un composant pour chaque balise ou une couche repository/service pour de simples fichiers Markdown.
- Pas de dossiers fourre-tout `helpers`, `misc`, `common` ni de barrel `index.ts` systématique. Préférer un nom métier et des exports nommés.

## CSS moderne

L’indentation du code utilise des tabulations (affichage sur 2 colonnes), configurées dans Oxfmt, EditorConfig et VS Code. YAML et Markdown gardent des espaces pour leur structure syntaxique.

Le build Astro 7/Vite 8 utilise explicitement Oxc pour minifier le JS et Lightning CSS pour le CSS. La cible commune est Chrome/Edge 111, Firefox 114 et Safari 16.4 ou ultérieurs : les transformations et préfixes sont adaptés à cette compatibilité, plutôt qu’à `esnext` seul. Les fichiers sources restent lisibles ; seul le build de production est minifié. Les scripts doivent être traités par Astro : le contenu de scripts `is:inline` ou les fichiers copiés depuis `public/` ne bénéficie pas automatiquement de ce pipeline.

Le bundler assure aussi le tree-shaking et le découpage en modules ; les imports dynamiques permettent de différer le code non essentiel. Ce pipeline ne remplace pas la conception d’interactions légères. Aucun minificateur supplémentaire n’est nécessaire. Références : [options Vite](https://vite.dev/config/build-options) et [migration Astro 7](https://docs.astro.build/en/guides/upgrade-to/v7/).

Oxfmt est le formatter du projet, y compris pour les templates Astro, les blocs TypeScript/CSS, JSON, YAML et Markdown. Sa configuration `.oxfmtrc.json` impose les tabulations, désactive les tris automatiques d’imports/package.json et exclut le build, les rapports et le lockfile. L’extension officielle `oxc.oxc-vscode` est recommandée pour le formatage à la sauvegarde.

Oxlint (`.oxlintrc.json`) porte le lint JS/TS avec les règles de correction et l’interdiction de `any` explicite. ESLint n’analyse plus les modules JS/TS autonomes : il conserve seulement les contrôles de templates Astro, leur accessibilité et la restriction d’accès au contenu dans les composants. Oxlint ne couvre pas encore ces templates ; ne pas retirer ce complément avant de vérifier une couverture équivalente. Stylelint reste chargé du CSS global ; `astro check` conserve la validation des composants et du typage. Chaque outil peut être lancé séparément avec `lint:code`, `lint:astro` et `lint:css` ; `lint` les regroupe et `validate` les inclut en CI.

Prettier et son plugin Astro sont retirés des dépendances directes et de la configuration du projet. Les sources restent formatées en tabulations. Oxc et Lightning CSS continuent d’assurer les optimisations de production via Vite ; aucun deuxième bundler n’est ajouté. Références : [compatibilité Oxc](https://oxc.rs/compatibility), [formats Oxfmt](https://oxc.rs/docs/guide/usage/formatter/language-support) et [configuration Oxlint](https://oxc.rs/docs/guide/usage/linter/config).

CSS vanilla, mobile d’abord. Styles locaux Astro par défaut ; `:global()` seulement pour les éléments réellement globaux ou le HTML généré par Markdown. Le CSS d’un composant reste à proximité de sa vue : le séparer artificiellement rend les styles scoped plus difficiles à suivre.

`styles/global.css` est le point d’entrée commun : il déclare l’ordre des couches `reset, base`, puis importe les fichiers suivants. Les imports CSS sont assemblés au build.

```text
styles/
  global.css
  tokens/
    colors.css           palette clair/sombre et sélection du thème
    typography.css       familles, graisses, tailles et interlignes
    layout.css           espacements, rayons, ombres et dimensions
    motion.css           durées et courbes
    media.css            seuils responsive partagés, compilés avant livraison
  base/
    fonts.css            déclarations des polices locales
    reset.css            normalisation, couche reset
    document.css         styles des éléments HTML, couche base
    accessibility.css    focus, hidden, sr-only et mouvement réduit, couche base
  motion/
    theme-transition.css captures du changement de thème, chargées par ThemeControl
    scroll-reveal.css    apparitions, chargées uniquement par l’accueil
```

Les couleurs sémantiques utilisent `light-dark(clair, sombre)` sur une racine en `color-scheme: light dark`. Un choix explicite ne change que `color-scheme`, sans recopier la palette. Lightning CSS transforme cette syntaxe et le nesting pour les cibles de production existantes ; aucune dépendance supplémentaire n’est nécessaire. Voir [MDN : `light-dark()`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/color_value/light-dark).

Utiliser le nesting CSS natif pour regrouper les états (`&:hover`, `&:disabled`), pseudo-éléments et media queries près de leur règle. Garder une imbrication peu profonde et des sélecteurs indépendants pour les variantes qui n’ont pas besoin d’une spécificité accrue. `&` désigne le sélecteur parent ; la concaténation Sass (`&__element`) n’existe pas en CSS natif. Voir [MDN : nesting CSS](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Nesting/Using).

### Seuils responsive

`styles/tokens/media.css` est la source unique des largeurs de media query. Les variables CSS `var()` ne sont pas utilisables dans leurs conditions : les seuils sont des `@custom-media`, transformées en requêtes CSS ordinaires par Lightning CSS, en développement comme en production.

| Alias             | Plage par défaut          | Usage                                    |
| ----------------- | ------------------------- | ---------------------------------------- |
| `--compact`       | moins de 30 rem (480 px)  | retraits et header sur petit écran       |
| `--mobile`        | moins de 48 rem (768 px)  | encoches centrées, libellés compacts     |
| `--tablet-up`     | à partir de 48 rem        | grilles et navigation plus larges        |
| `--tablet`        | de 48 à moins de 64 rem   | adaptation intermédiaire du hero         |
| `--below-desktop` | moins de 64 rem (1024 px) | hero centré sur une colonne              |
| `--desktop`       | à partir de 64 rem        | hero sur deux colonnes et grilles denses |

Les équivalences en pixels supposent une taille initiale de 16 px. Chaque largeur n’est déclarée qu’une fois ; les plages complémentaires réutilisent les alias. Importer ce fichier au début de chaque feuille qui utilise ces conditions, y compris les styles scoped Astro :

```css
@import url('../../styles/tokens/media.css');

@media (--desktop) {
	/* Adaptation du composant. */
}
```

Le chemin CSS reste relatif à la feuille. Vite utilise `css.transformer: 'lightningcss'`, avec `drafts.customMedia` et `Features.CustomMediaQueries` pour compiler systématiquement ces conditions. `lightningcss` est une dépendance de développement explicite à la version déjà utilisée par Vite ; aucun parseur ni polyfill n’est livré au navigateur. Les imports de tokens ne contiennent aucune règle visuelle et le graphe de dépendances permet le rechargement à chaud lors d’un changement de seuil. `audit:build` refuse les media queries personnalisées non compilées dans le CSS externe ou inline. Voir [les custom media de Lightning CSS](https://lightningcss.dev/transpilation.html#custom-media-queries) et [la configuration CSS de Vite](https://vite.dev/config/shared-options.html#css-lightningcss).

Les requêtes de préférences (`prefers-reduced-motion`, thème, pointeur) et l’impression restent explicites : elles ne définissent pas de seuil de mise en page. Les contrôleurs actuels ne recopient aucune largeur d’écran.

Utiliser des propriétés personnalisées sémantiques, Grid/Flex, propriétés logiques, `clamp()`, `min()`/`max()`, `:where()` et, lorsque pertinent, les container queries. `@layer` organise le reset et la base globale. Ne pas placer les styles locaux dans une couche plus faible que des règles globales concurrentes. Garder une spécificité faible et une profondeur de sélecteurs limitée. `!important` est réservé aux garde-fous de réduction des animations et de l’attribut `hidden` : ce dernier doit primer sur les styles scoped pour ne jamais afficher un panneau inactif ou un contrôle sans JavaScript.

La compatibilité cible est celle des navigateurs modernes stables. Un effet récent (`@starting-style`, transitions de vue natives, timelines de scroll, etc.) se déclare comme amélioration progressive, avec `@supports` si nécessaire. Son absence ne doit jamais masquer le contenu ou empêcher une action.

Stylelint couvre actuellement les fichiers `.css` globaux. Le CSS scoped dans les `.astro` passe par le compilateur Astro, le formatage et la revue : ne pas considérer la commande Stylelint comme une analyse de ces blocs.

## Ressources et chargement

- Images éditoriales dans `src/assets/` et rendues avec `Image`/`Picture` de `astro:assets` ; `public/` pour les fichiers servis tels quels.
- Fournir dimensions, `alt` et des tailles adaptées. Images sous la ligne de flottaison en lazy loading ; image LCP en eager, `fetchpriority="high"` uniquement si mesuré utile.
- Nunito Sans locale issue des maquettes : deux WOFF2 latines, graisses 400/700 et `font-display: optional`, avec repli système sans remplacement tardif. Les deux graisses visibles au premier écran sont préchargées dans `BaseLayout` ; les imports Vite partagent les URL des déclarations CSS. Ne pas étendre le préchargement à des variantes non critiques.
- Icônes de la bibliothèque `@lucide/astro`, importées par nom et rendues en SVG statique au build, selon la préférence du projet. Aucun catalogue complet ni runtime d’icônes n’est envoyé au navigateur. Les SVG personnalisés servent les illustrations des maquettes et les éléments d’identité demandés par Kevin ; les identifiants de masques/gradients restent uniques par instance.
- Pas de framework client, bibliothèque UI, animation générale, routeur SPA ou préchargement spéculatif sans besoin concret et mesure du coût.
- Ne pas importer de modules de contenu/configuration privés depuis un script navigateur. Les secrets ne vont jamais dans `PUBLIC_*` ou `data/`.

## Validation

`pnpm validate` est le contrôle reproductible avant contribution. La CI ajoute Lighthouse sur le build de production. Les tests portent sur les règles de publication et le SEO ; ajouter un test lorsqu’un comportement ou une régression le justifie, pas pour recopier le markup.

Budgets actuels : **30 Kio gzip de JS et 20 Kio gzip de CSS pour tout le build**, y compris les blocs inline dédupliqués ; **30 Kio gzip de HTML par page**. Ce sont des budgets de garde-fou, pas une mesure du transfert réseau réel par route. Toute hausse doit préciser les octets et le bénéfice utilisateur.

Objectifs mobiles Lighthouse : performance ≥ 95, accessibilité 100, bonnes pratiques ≥ 95 ; SEO 100 à l’ouverture de l’indexation. LCP ≤ 2,5 s, CLS ≤ 0,1 et TBT ≤ 200 ms en laboratoire. L’INP ≤ 200 ms est un objectif terrain à mesurer après publication ; TBT et INP ne sont pas interchangeables.

Une validation manuelle reste nécessaire : navigation clavier, lecteur d’écran, zoom 200–400 %, largeur 320 px, contrastes, réduction des mouvements et fonctionnement sans JS. Ajouter des URL représentatives à `lighthouserc.mjs` avec les futures listes, articles et projets.
