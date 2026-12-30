@/home/kev/.codex/RTK.md

# Consignes communes

Portfolio Astro statique, accessible et léger, publié sur GitHub Pages. Répondre et documenter en français ; identifiants de code en anglais.

## Lecture ciblée

Lire uniquement les guides utiles à la tâche, puis le code concerné :

| Besoin                                          | Source                                 |
| ----------------------------------------------- | -------------------------------------- |
| Installation, commandes                         | [README](README.md)                    |
| Structure, responsabilités, ressources, budgets | [Architecture](docs/architecture.md)   |
| CSS, tokens, thèmes                             | [Design system](docs/design-system.md) |
| Interactions et animations                      | [Mouvements](docs/motion.md)           |
| Données et publication éditoriale               | [Contenu](docs/content.md)             |
| Métadonnées et ouverture de l’indexation        | [SEO](docs/seo.md)                     |
| Lecture par les agents et citations IA          | [GEO](docs/geo.md)                     |
| Maquettes et inspirations                       | [Références](docs/references.md)       |

Consulter la [documentation officielle Astro](https://docs.astro.build/) du sujet modifié et vérifier la version installée avant d’appliquer une API. Pour une interface, consulter les maquettes ou leurs exports ; demander l’accès manquant avant d’inventer le design.

## Règles permanentes

- Lire les versions dans `.node-version` et `package.json`. Utiliser pnpm et conserver son lockfile ; préfixer les commandes shell avec `rtk` (`rtk proxy` si nécessaire).
- Tabulations, largeur 2 ; espaces nécessaires en Markdown/YAML. Oxfmt formate, Oxlint vérifie JS/TS, ESLint complète les templates Astro/accessibilité, Stylelint le CSS global. Ne pas doubler ces outils.
- HTML statique et contenu essentiel utilisable sans JS. Astro et CSS natif par défaut ; toute dépendance, hydratation ou hausse de budget doit répondre à un besoin concret avec un coût mesuré.
- Séparer données, logique et vues ; props/slots explicites. Une responsabilité par fichier, réutilisation des répétitions, aucune abstraction spéculative. TypeScript strict, sans `any`, assertion non vérifiée ou diagnostic supprimé.
- Garder les textes hors des vues. Aucun contenu, témoignage, projet, date ou lien fictif. Le code et les schémas décrivent l’implémentation actuelle.
- Cible WCAG 2.2 AA : HTML sémantique, langue, lien d’évitement, un `main` et un `h1`, titres hiérarchisés, labels explicites. Liens pour naviguer, boutons pour agir ; clavier complet et focus visible non masqué, sans tabindex positif.
- Contrastes : texte ≥ 4,5:1 ; gros texte et UI ≥ 3:1. Cibles ≥ 24 × 24 px, viser 44 × 44 px. Aucun état transmis seulement par couleur ou mouvement.
- Respecter le mouvement réduit, maintenir le contenu visible et nettoyer les effets. Les détails d’interaction appartiennent au guide des mouvements.
- Garder `site.indexable: false` pendant la préparation ; l’activation exige le vrai contenu et les contrôles de lancement du guide SEO.
- Ne committer ni secrets, jetons, configurations locales d’agents, build ou rapports d’audit. Ne pas modifier `dist/` à la main.

## Vérification et documentation

- Exécuter `pnpm validate` avant de terminer. Pour un changement visuel, de chargement ou d’interaction : aussi `pnpm audit:lighthouse` sur le build et vérification au navigateur.
- Tester les comportements concernés : sans JS, clavier, lecteur d’écran, tactile, zoom, largeur 320 px et mouvement réduit. Lighthouse ne suffit pas à valider l’accessibilité.
- Ajouter des tests pour une règle ou une régression utile, sans recopier l’implémentation. Distinguer vérifications locales et publication distante.
- Documenter les conventions durables à un seul endroit. Éviter les synthèses de pages, inventaires de composants, valeurs déjà dans le code, historiques de changements et plans hypothétiques. Mettre à jour le guide concerné sans recopier ses règles ici.
- Pour les contrôles interactifs, utiliser l’outil navigateur disponible ; appliquer le skill [Playwright officiel](https://github.com/openai/skills/tree/main/skills/.curated/playwright) s’il est disponible. Tout autre ajout de skill exige une provenance officielle vérifiée et un bénéfice concret pour ce dépôt.
