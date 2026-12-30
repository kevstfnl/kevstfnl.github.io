# SEO et indexation

## Métadonnées

- `site.url` dans `src/config/site.ts` est la source du domaine. `lib/seo/` construit les métadonnées ; `Seo.astro` les rend à partir des mêmes données que le contenu visible.
- Titres et descriptions uniques, canoniques absolues sans query/hash, dates éditoriales réelles, images sociales existantes avec alt/dimensions. Aucun `keywords`, faux avis ou `lastmod` égal à la date du build.
- Sans couverture, utiliser la bannière associée à la page dans `content/shared/social-pages.ts`, ou celle de l’accueil pour les autres routes. Une couverture éditoriale reste prioritaire. Les cartes X sont compactes pour une image carrée ou verticale, larges pour une image horizontale.
- Les bannières dans `public/social/` sont des exports PNG versionnés. Après un changement des textes, des tokens, de l’encoche ou de l’avatar, les régénérer avec `pnpm images:social` (`CHROME_PATH` si Chromium n’est pas détecté). Le gabarit dans `scripts/templates/` reprend le thème sombre, les tokens locaux et le SVG de `SectionTab.astro`. La bannière apporte un titre complémentaire et l’avatar ; laisser la description, le domaine et l’identité complète aux métadonnées pour éviter de les afficher deux fois. Aucun navigateur ni service de génération n’est nécessaire au build ou à la consultation du site. Garder les textes et le visage loin des bords pour les recadrages des plateformes.
- Le favicon SVG et ses replis PNG/iOS dans `public/` reprennent le dessin de `Avatar.astro` ; les réexporter si ce dessin change.
- Injecter le JSON-LD uniquement via `serializeStructuredData`, qui échappe `<`. Ne déclarer que des données et relations justifiées par le contenu visible.
- Partager les exclusions entre métadonnées et sitemap via `isIndexablePath`. La 404 reste en `noindex` et hors sitemap ; brouillons et dates futures sont exclus des routes.
- Utiliser l’intégration officielle `@astrojs/sitemap`, sans service SEO payant ni paquet supplémentaire sans lacune démontrée.

Pour la découverte et la lecture par les agents IA, appliquer aussi le [guide GEO](geo.md).

## Ouverture de l’indexation

Le site public utilise `site.indexable: true`. Le mode de préparation `false` produit `noindex, follow`, sans sitemap généré ni annoncé. Dans les deux modes, `robots.txt` autorise l’exploration pour que les moteurs puissent lire les directives des pages.

1. Valider vrais contenus, coordonnées, visuels, liens, alternatives, métadonnées et données structurées ; vérifier avec et sans JS.
2. Activer `site.indexable`, puis exécuter `pnpm validate` et `pnpm audit:lighthouse`. Le contrôle Lighthouse `is-crawlable`, écarté pendant la préparation, est alors réactivé. Ne jamais désactiver la protection pour améliorer un score.
3. Après la [livraison](../README.md#livraison), vérifier en production HTTPS, canoniques, réponse HTTP 404, `robots.txt` et `sitemap-index.xml`.
4. Valider manuellement la propriété dans [Search Console](https://search.google.com/search-console/about), puis soumettre `/sitemap-index.xml`. Suivre ensuite indexation et Core Web Vitals ; aucun score ne garantit le classement.

GitHub Pages gère le cache, la compression et ses en-têtes HTTP ; aucun fichier `_headers` ou `.htaccess` ne permet de personnaliser `Cache-Control`. Conserver les noms de ressources générés par Astro pour renouveler les URL quand leur contenu change. Vérifier les en-têtes réellement servis lors d’un audit de production ; un avertissement sur la durée du cache n’implique pas à lui seul une baisse de score. Un changement de domaine exige de revoir `site.url`, DNS/CNAME, canoniques et liens.

`pnpm audit:lighthouse` contrôle le build avant livraison ; `pnpm audit:lighthouse:production` mesure le site déjà déployé avec les mêmes budgets et aucun audit d’indexation écarté. Une réussite locale ne valide ni le déploiement, ni le cache HTTP, ni l’indexation effective par un moteur. Les scores varient selon le navigateur, le réseau et la machine ; conserver la médiane des mesures, puis analyser les rapports avant de modifier un budget.

Sources : [sitemap Astro](https://docs.astro.build/en/guides/integrations-guide/sitemap/), [Pages](https://docs.astro.build/en/guides/deploy/github/), [cache Pages](https://github.com/orgs/community/discussions/11884), [noindex](https://developers.google.com/search/docs/crawling-indexing/block-indexing?hl=fr).
