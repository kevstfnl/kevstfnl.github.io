# Administrer le contenu

Les textes courts sont des exports TypeScript dans `src/data/`. Les corps d’articles et de projets sont des fichiers Markdown, validés par les collections Astro de `src/content.config.ts`. Le schéma commun vit dans `src/lib/content/editorial-schema.ts` ; les requêtes ne sont pas écrites dans les composants de vue.

## Synthèse de l’accueil

L’accueil reprend une synthèse de la branche distante `main` de l’ancien portfolio, consultée le 25 décembre 2026 : `src/assets/data/site.ts` et `src/components/sections/home/WhoSection.astro`. L’introduction présente le développement TypeScript et l’intégration d’IA ; la section parcours résume en une phrase la formation, l’alternance et l’enseignement du développement web. Les titres de formation et le projet de master issus des maquettes sont conservés.

Le contenu reste bref : les détails chronologiques, le parcours en photographie et le contexte personnel sont réservés à la future page dédiée. Aucune route ni lien vers cette page n’est créé avant son intégration. Les exemples pédagogiques (explication de cours, correction de projets GitHub et éditeur de code) proviennent de l’ancien site ; ils sont présentés collectivement, sans créer de fiches de projets, de dates ou de dépôts fictifs. L’ancienne disponibilité commerciale ne remplace pas la recherche de poste ou d’alternance affichée dans la maquette.

Les textes vivent dans `data/home.ts`, `data/profile.ts`, `data/education.ts` et `data/expertise.ts`. Les composants gardent leurs props et le texte du parcours accepte un second paragraphe facultatif.

## Créer une entrée

Copier le modèle ci-dessous dans `src/content/articles/mon-article.md` ou `src/content/projects/mon-projet.md`. Les exemples restent dans cette documentation pour éviter leur publication accidentelle.

```yaml
---
title: 'Un titre précis'
description: 'Un résumé original et fidèle au contenu, utilisé également pour la description SEO de cette page.'
publishedAt: 2026-01-15T10:00:00Z
draft: true
tags:
  - TypeScript
# updatedAt: 2026-01-20T10:00:00Z
# cover:
#   src: ../../assets/mon-projet.webp
#   alt: "Une description utile de l’illustration"
---
```

Écrire ensuite le corps en Markdown. Le layout produit le `h1` : commencer les sections par `##`, puis respecter la hiérarchie. Les descriptions sont requises (30 à 180 caractères), les titres limités à 100 caractères et les dates doivent être valides. Une mise à jour ne peut pas précéder la publication.

Les dossiers des collections sont plats ; noms en `kebab-case`, sans accent ni espace. Le nom du fichier devient l’identifiant et l’URL. Ne pas ajouter de champ `slug` pour contourner cette convention. Modifier une URL publiée demande un plan de migration des liens : GitHub Pages n’offre pas de redirections HTTP personnalisées par simple configuration Astro.

Une couverture est facultative. Si elle est renseignée, le fichier doit exister et son alternative est obligatoire. Le layout l’utilise comme image et comme aperçu social. Pas de référence fictive à `/og.png` ou de téléchargement distant au chargement du visiteur. Une image sociale par défaut pourra être ajoutée avec les exports validés des maquettes.

## Publication

La fonction commune `isPublished` exige `draft: false` et une date `publishedAt` atteinte. Les routes utilisent toutes `getPublishedEntries` ; les futures listes, flux et recommandations doivent l’utiliser aussi. Les entrées sont triées par date décroissante. Les brouillons et les contenus futurs n’ont aucune page HTML générée et n’apparaissent donc pas dans le sitemap.

La comparaison des dates a lieu **au build** : une publication future attend un nouveau build, pas seulement le passage de l’heure. Relancer le workflow manuellement ou pousser un changement. Ajouter un cron uniquement lorsqu’un besoin de publication planifiée existe réellement. Aucun contenu n’est téléchargé dynamiquement à l’ouverture d’une page.

Les collections vides produisent des avertissements Astro attendus. Les fichiers `.gitkeep` conservent leurs dossiers. Ne pas ajouter de faux articles pour supprimer les avertissements.

## Automatisation future gratuite

Le contrat d’entrée est le fichier Markdown validé. Une future GitHub Action peut lire des métadonnées de dépôts autorisés, produire une proposition d’article/projet dans une branche, puis ouvrir une pull request. Garder `draft: true`, une source traçable et une relecture humaine avant publication. Ne pas publier automatiquement un README brut, des dates inventées ou du contenu généré non vérifié.

La synchronisation devra être idempotente : conserver les identifiants, ne pas écraser les modifications manuelles, mettre en cache les réponses et respecter les limites de l’API GitHub. Fournir les droits d’écriture uniquement à ce workflow dédié. Les vues restent inchangées si la source de contenu évolue ; le chargeur ou le script d’import prend en charge la conversion.

Le RSS pourra être ajouté avec l’intégration officielle [`@astrojs/rss`](https://docs.astro.build/en/recipes/rss/) quand les premiers articles seront publiés. Aucun CMS, jeton d’IA payant ou abonnement SEO n’est requis pour cette organisation.
