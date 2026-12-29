# Architecture

Les chemins applicatifs ci-dessous sont relatifs à `src/`.

## Responsabilités

| Dossier                | Responsabilité                                                 |
| ---------------------- | -------------------------------------------------------------- |
| `config/`              | Paramètres publics et politiques communes                      |
| `data/`                | Navigation, libellés d’interface et spécimens de l’atelier     |
| `content/`             | Contenus de pages typés, articles et projets Markdown          |
| `lib/`                 | Règles pures, requêtes de contenu et métadonnées ; aucun DOM   |
| `pages/`               | Routes, chargement et composition ; calculs métier extraits    |
| `layouts/`             | Document HTML et gabarits communs                              |
| `layouts/partials/`    | Vues spécifiques à une page, regroupées par page               |
| `components/`          | Vues alimentées par props/slots ; aucune requête de collection |
| `styles/`              | Tokens et fondations globales                                  |
| `scripts/` à la racine | Outillage Node, jamais envoyé au navigateur                    |

Flux : `pages → lib + data/content → layouts/components`. `data`, `content` et `lib` ne dépendent pas des vues. Les partials composent les éléments partagés de `components/` ; les composants partagés ne dépendent pas des partials. Conserver les cas simples explicites ; extraire la logique réutilisée ou portant une règle métier.

Une vue liée au contenu typé ou à la composition d’une page appartient à ses partials, même si elle reçoit des props. Son exposition dans l’atelier de développement ne la rend pas partagée. Réserver `components/` aux vues réutilisables entre pages, sans dépendance au contenu d’une page précise.

Composants/layouts en `PascalCase.astro` ; autres fichiers/dossiers en `kebab-case` ; fonctions/variables en `camelCase`, types en `PascalCase`. Alias `@/` pour le code applicatif, imports relatifs avec `.ts` pour les modules exécutés aussi par Node. Exports nommés, sans barrels systématiques ni dossiers fourre-tout.

Ranger chaque composant dans `<component-name>/<ComponentName>.astro`, à l’intérieur de sa famille lorsqu’elle existe. Garder markup et CSS scoped ensemble ; placer les contrôleurs associés dans `<component-name>/script/`, chargés par un script Astro traité. Conserver les familles existantes ; ne créer aucun script ou dossier vide.

## Ressources et chargement

- Build statique sans adaptateur serveur. GitHub Pages ne fournit ni actions, ni middleware, ni backend de formulaire ; conserver les liens fonctionnels tant qu’aucun service n’est choisi.
- Le routage local accepte les URL avec ou sans slash final pour afficher la 404 personnalisée dans les deux cas. Les liens internes et les canoniques gardent leur slash final ; le build en répertoires et `404.html` sont servis par GitHub Pages, qui décide des redirections en production.
- Scripts ciblés et traités par Astro ; éviter un bundle global initialisant toutes les pages. `is:inline` exige une raison précise, car il contourne le traitement du bundler.
- Images éditoriales et polices locales dans `assets/` ; `public/` pour les fichiers servis tels quels. Utiliser `astro:assets`, réserver les dimensions, fournir `alt` et `sizes` adaptés. Lazy loading sous la ligne de flottaison, jamais pour l’image LCP.
- `Image.astro` enveloppe le `Picture` natif : une source importée produit AVIF, WebP et le repli adapté au format d’origine ; `formats` et `fallbackFormat` restent configurables. Fournir `widths` et `sizes` selon l’emplacement. Pour des fichiers déjà préparés, passer `src` comme repli et `sources` comme liste de `{ srcset, type, sizes?, media? }`, avec `width` et `height` obligatoires. Les URL sont servies telles quelles, sans optimisation au build. `priority` réserve le chargement immédiat à une image critique. Sans `src`, les dimensions réservent l’encart et `alt` devient sa légende visible. Avec `skeleton`, le chargement d’une source existante ou remplacée est couvert par un squelette ; ses règles d’animation sont définies dans le [guide des mouvements](motion.md). Le chargement terminé, l’erreur et la déconnexion retirent l’effet. Sans JS, l’image native reste visible. Le composant indépendant `components/skeleton/Skeleton.astro` accepte les attributs HTML usuels et hérite du rayon de son contenant ; ses dimensions et sa couleur de fond se règlent en CSS (`--skeleton-background`). Le masquer avec `hidden` termine l’attente sans supprimer la place réservée par le contenant.
- WOFF2 locales limitées avec repli système ; préserver le choix `font-display: optional` pour éviter un remplacement tardif. Précharger uniquement les graisses critiques, avec les mêmes URL Vite que le CSS. Conserver les licences.
- Icônes par imports nommés de `@lucide/astro`, SVG statique sans runtime ni catalogue complet. Identifiants SVG uniques par instance.
- Aucun framework client, routeur SPA ou bibliothèque UI/animation sans nécessité et mesure. Ne pas importer de secrets dans les scripts navigateur, `PUBLIC_*` ou `data/`.

## Performance et contrôles

| Mesure                     | Limite                                                                      |
| -------------------------- | --------------------------------------------------------------------------- |
| JS de tout le build, gzip  | ≤ 30 Kio                                                                    |
| CSS de tout le build, gzip | ≤ 20 Kio                                                                    |
| HTML par page, gzip        | ≤ 30 Kio                                                                    |
| Lighthouse mobile          | Performance 100 (médiane), accessibilité 100, bonnes pratiques 100, SEO 100 |
| Laboratoire                | LCP ≤ 2,5 s ; CLS ≤ 0,1 ; TBT ≤ 200 ms                                      |
| Terrain                    | INP ≤ 200 ms                                                                |

Les budgets incluent les blocs inline dédupliqués ; ils ne représentent pas le transfert réel par route. Toute hausse exige un coût chiffré et un bénéfice utilisateur. TBT et INP sont distincts. Le score SEO provisoire ne prouve pas l’indexabilité (voir [SEO](seo.md)).

Conserver le pipeline Astro/Vite existant, sans minificateur supplémentaire. Les configurations définissent les versions et cibles navigateur. Le seuil d’inlining CSS permet de mettre en cache les feuilles partagées tout en gardant les petites règles dans le HTML ; il laisse le comportement des scripts et autres ressources à Astro/Vite. Stylelint couvre le CSS global ; les styles scoped passent par Astro, le formatage et la revue. Lighthouse sélectionne une fiche de chaque collection présente dans le build ; ajouter les autres nouvelles familles de routes à `lighthouserc.mjs`.
