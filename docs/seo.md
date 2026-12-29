# SEO et indexation

## Métadonnées

- `site.url` dans `src/config/site.ts` est la source du domaine. `lib/seo/` construit les métadonnées ; `Seo.astro` les rend à partir des mêmes données que le contenu visible.
- Titres et descriptions uniques, canoniques absolues sans query/hash, dates éditoriales réelles, images sociales existantes avec alt/dimensions. Aucun `keywords`, faux avis ou `lastmod` égal à la date du build.
- Injecter le JSON-LD uniquement via `serializeStructuredData`, qui échappe `<`. Ne déclarer que des données et relations justifiées par le contenu visible.
- Partager les exclusions entre métadonnées et sitemap via `isIndexablePath`. La 404 reste en `noindex` et hors sitemap ; brouillons et dates futures sont exclus des routes.
- Utiliser l’intégration officielle `@astrojs/sitemap`, sans service SEO payant ni paquet supplémentaire sans lacune démontrée.

Pour la découverte et la lecture par les agents IA, appliquer aussi le [guide GEO](geo.md).

## Ouverture de l’indexation

Pendant la préparation, `site.indexable: false` produit `noindex, follow`, sans sitemap généré ni annoncé. `robots.txt` autorise l’exploration pour que les moteurs lisent `noindex` ; ne pas la bloquer.

1. Valider vrais contenus, coordonnées, visuels, liens, alternatives, métadonnées et données structurées ; vérifier avec et sans JS.
2. Activer `site.indexable`, puis exécuter `pnpm validate` et `pnpm audit:lighthouse`. Le contrôle Lighthouse `is-crawlable`, écarté pendant la préparation, est alors réactivé. Ne jamais désactiver la protection pour améliorer un score.
3. Après la [livraison](../README.md#livraison), vérifier en production HTTPS, canoniques, réponse HTTP 404, `robots.txt` et `sitemap-index.xml`.
4. Valider manuellement la propriété dans [Search Console](https://search.google.com/search-console/about), puis soumettre `/sitemap-index.xml`. Suivre ensuite indexation et Core Web Vitals ; aucun score ne garantit le classement.

GitHub Pages ne permet pas de configurer arbitrairement cache ou en-têtes HTTP via `_headers`. Un changement de domaine exige de revoir `site.url`, DNS/CNAME, canoniques et liens.

Sources : [sitemap Astro](https://docs.astro.build/en/guides/integrations-guide/sitemap/), [Pages](https://docs.astro.build/en/guides/deploy/github/), [noindex](https://developers.google.com/search/docs/crawling-indexing/block-indexing?hl=fr).
