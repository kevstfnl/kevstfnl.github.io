# SEO gratuit et mise en ligne

Le SEO technique est produit au build : titres, descriptions, URL canoniques absolues, robots, Open Graph, cartes sociales et JSON-LD. Les articles ajoutent les dates et le type `BlogPosting`. Les couvertures fournissent les métadonnées sociales lorsqu’elles existent. L’unique intégration ajoutée au runtime de build est le sitemap officiel Astro ; aucun script SEO n’est livré au navigateur.

## Avant et après l’ouverture de l’indexation

`src/config/site.ts` contient l’URL publique et `indexable`. Pendant la préparation (`false`), toutes les pages portent `noindex, follow`, aucun sitemap n’est généré ni annoncé. `robots.txt` autorise l’exploration pour permettre aux moteurs de lire `noindex` : bloquer l’exploration n’est pas une protection équivalente.

Quand la version finale est prête :

1. Intégrer les vrais textes, maquettes, visuels et coordonnées. Supprimer l’annonce provisoire et vérifier chaque page avec et sans JS.
2. Vérifier les titres/descriptions uniques, liens, alternatives, hiérarchie des titres et données structurées. Ajouter les images sociales validées ; une taille de 1200 × 630 convient généralement aux aperçus larges.
3. Passer `site.indexable` à `true` et exécuter `pnpm validate` puis `pnpm audit:lighthouse` sur ce build. Lighthouse réactive alors automatiquement le contrôle `is-crawlable`, écarté pendant la préparation car le `noindex` est intentionnel et vérifié par `audit:build`. Le seuil SEO est **100** dans les deux modes, mais le score provisoire ne prouve donc pas l’indexabilité. La 404 reste toujours en `noindex` et hors sitemap.
4. Choisir la source GitHub Actions dans les réglages Pages, puis fusionner la pull request de `new` vers `main`. Les pushs sur `new` exécutent les contrôles sans publier le site. Vérifier en production l’URL, HTTPS, la vraie réponse HTTP 404, `robots.txt` et `sitemap-index.xml`.
5. Ajouter le site à [Google Search Console](https://search.google.com/search-console/about), valider une propriété de préfixe d’URL par son fichier HTML dans `public/` (ou par une balise explicitement ajoutée), puis soumettre `/sitemap-index.xml`. Cette validation initiale ne s’automatise pas sans accès à ton compte.
6. Consulter périodiquement les rapports d’indexation, de recherche et de Core Web Vitals. Une propriété [Bing Webmaster Tools](https://www.bing.com/webmasters/about) est facultative.

Le contrôle du build assure que les pages indexables figurent dans le sitemap et que les liens locaux existent. Toute nouvelle page volontairement exclue doit rejoindre la politique `isIndexablePath`, partagée avec les métadonnées. Ne pas ajouter un `noindex` isolé dans un composant en oubliant le sitemap.

## Métadonnées honnêtes

Les métadonnées viennent des mêmes données que le rendu. Une description manquante doit être écrite, pas remplacée par une suite de mots clés ou un résumé arbitraire. Ne pas utiliser de balise `keywords`, de faux avis, de compétences non présentes ou de dates de mise à jour recalculées à chaque build.

Le JSON-LD est injecté uniquement après `serializeStructuredData`, qui échappe les caractères `<`. Les projets sont des `WebPage` tant qu’un type plus précis n’est pas justifié. Ajouter `BreadcrumbList` lorsque le fil d’Ariane visible est intégré ; ne pas inventer une navigation sémantique différente de celle affichée.

Le sitemap découvre automatiquement les routes statiques produites par Astro. Les brouillons et les dates futures sont exclus à la génération des routes. Ne pas ajouter de `lastmod` global égal à la date du build : utiliser une date éditoriale réelle si ce champ est ajouté ultérieurement. Les paramètres `priority` et `changefreq` ne sont pas un levier de classement Google.

## Automatisé et manuel

| Automatisé sans abonnement                      | Relecture ou action humaine                           |
| ----------------------------------------------- | ----------------------------------------------------- |
| Validation du frontmatter, dates et brouillons  | Qualité, pertinence et exactitude du contenu          |
| Métadonnées, canoniques et JSON-LD              | Cohérence des aperçus sociaux et du résultat affiché  |
| Sitemap des pages publiées                      | Première validation Search Console et soumission      |
| Liens/ancres locaux, images et budgets de build | Accessibilité clavier, lecteur d’écran et responsive  |
| Lighthouse mobile avant déploiement             | Données terrain, indexation réelle et suivi éditorial |
| Propositions de mises à jour Dependabot         | Revue des changements majeurs et des migrations       |

Un score Lighthouse mesure des contrôles techniques. Il ne garantit ni indexation, ni positionnement, ni conformité WCAG complète. Le contenu utile, les liens externes obtenus naturellement et le temps d’observation restent déterminants.

## Limites de l’hébergement statique

GitHub Pages gère l’hébergement HTTPS et la compression ; le dépôt ne peut pas définir arbitrairement ses en-têtes HTTP ou ses règles de cache. Utiliser les assets hachés d’Astro et éviter les faux fichiers `_headers`/règles Nginx sans effet sur cet hébergeur. Un changement de domaine exige une nouvelle URL `site`, le DNS/CNAME et une vérification des canoniques et liens.

Un formulaire de contact nécessite un service ou backend distinct ; conserver le lien e-mail tant qu’aucune solution n’est choisie. Ne pas livrer de clé API de formulaire au navigateur par défaut.

## Sources

- [Sitemap officiel Astro](https://docs.astro.build/en/guides/integrations-guide/sitemap/)
- [Publication Astro sur GitHub Pages](https://docs.astro.build/en/guides/deploy/github/)
- [Guide SEO de Google](https://developers.google.com/search/docs/fundamentals/seo-starter-guide?hl=fr)
- [Contrôler l’indexation avec noindex](https://developers.google.com/search/docs/crawling-indexing/block-indexing?hl=fr)
- [Bonnes pratiques des sitemaps](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap?hl=fr)
- [Configuration de Lighthouse CI](https://googlechrome.github.io/lighthouse-ci/docs/configuration.html)
