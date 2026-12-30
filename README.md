# Kevin Stefanelli — Portfolio

Portfolio Astro statique, CSS natif, publié sur [kevstfnl.github.io](https://kevstfnl.github.io/).

## Développer

Versions requises : `.node-version` et `package.json`. Utiliser pnpm avec `pnpm-lock.yaml`.

```sh
rtk proxy pnpm install --frozen-lockfile
rtk proxy pnpm dev
```

Le serveur démarre en arrière-plan sur `http://localhost:4321` (port suivant si occupé). Gestion : `pnpm dev:status`, `pnpm dev:logs`, `pnpm dev:stop`. L’atelier `/dev/composants/` est réservé au développement et exclu du build. Aucun secret n’est nécessaire au développement ou au build.

| Commande pnpm                 | Fonction                                                           |
| ----------------------------- | ------------------------------------------------------------------ |
| `format` / `format:check`     | Formatage / vérification Oxfmt                                     |
| `lint`                        | Oxlint, ESLint Astro et Stylelint                                  |
| `check`                       | TypeScript et diagnostics Astro                                    |
| `test`                        | Tests des règles métier                                            |
| `build` / `preview`           | Build statique dans `dist/` / prévisualisation                     |
| `clean`                       | Arrêt des serveurs Astro, suppression des sorties et caches locaux |
| `audit:build`                 | HTML généré, liens, SEO et budgets                                 |
| `audit:publication`           | Build indexable isolé avec article, projet et couvertures          |
| `validate`                    | Formatage, lint, typage, tests, build et audits                    |
| `audit:lighthouse`            | Trois mesures mobiles et assertions sur le build                   |
| `audit:lighthouse:production` | Mêmes routes et budgets sur le site publié, indexation exigée      |

Lighthouse nécessite Chrome/Chromium (`CHROME_PATH` si non détecté). Les rapports restent dans `reports/lighthouse/`, hors Git et sans envoi externe. Il couvre aussi une fiche par collection dès que des entrées existent dans le build. Après un build puis un déploiement, `audit:lighthouse:production` mesure ces routes sur le domaine public, avec l’exploration et `llms.txt` obligatoires ; ses rapports sont dans `reports/lighthouse-production/`. Le contrôle de publication crée puis supprime une copie temporaire indexable ; ses contenus de test et ses réglages ne modifient jamais le site livré.

`rtk proxy pnpm clean` arrête les serveurs Astro en arrière-plan, puis supprime le build, les fichiers de travail Astro, les rapports (aperçus compris), la couverture de tests et les caches locaux d’Astro, Vite et des linters. Il conserve les sources, les ressources de `public/` (bannières et favicons compris), les dépendances installées et les configurations locales. Les caches d’un `node_modules` lié à un autre dossier sont préservés. Les commandes de développement, validation et audit recréent leurs sorties au besoin ; les fichiers temporaires hors du dépôt ne sont pas concernés.

## Livraison

Développer sur `new`. `.github/workflows/ci.yml` valide les PR et les pushs sur `new` et `main` avec les versions Node/pnpm du dépôt, un lockfile figé, la validation et Lighthouse. L’artefact Pages n’est créé qu’après ces contrôles ; son nom distingue les tentatives et passe au déploiement via une sortie du job de build. Une relance du seul déploiement réutilise ainsi l’artefact du build réussi. Seul `main` validé est déployé via les actions officielles Pages ; aucun déploiement de PR ni droit d’écriture pour le job de build.

En cas d’artefacts homonymes dans une ancienne exécution, lancer une nouvelle exécution via **Actions → Validate and deploy → Run workflow → main**. Une relance de l’ancienne exécution conserve son ancien workflow et ses artefacts.

Pour publier, ouvrir une PR de `new` vers `main`. Dans les réglages du dépôt, choisir **Pages → Build and deployment → Source: GitHub Actions**. Le site utilisateur est servi à la racine, sans `base` de sous-dossier. Les modifications locales ne déclenchent aucune publication distante.

Dependabot suit pnpm via l'écosystème GitHub `npm`. Il regroupe les mises à jour mineures et correctives des dépendances de développement ; les autres mises à jour restent individuelles. Relire et valider chaque PR. Les exclusions motivées sont définies dans `.github/dependabot.yml` et doivent être réévaluées lors des migrations de l'outillage ou de Node.

## Documentation

[AGENTS.md](AGENTS.md) contient les consignes communes et l’index des guides à lire selon la tâche. Les versions, commandes et valeurs d’implémentation sont définies dans leurs fichiers de configuration.
