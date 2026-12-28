# Kevin Stefanelli — Portfolio

Portfolio personnel de Kévin Stefanelli, développeur web full stack. Le projet repose sur Astro en génération statique, du CSS natif et une priorité à l’accessibilité et aux performances.

Adresse de publication : [kevstfnl.github.io](https://kevstfnl.github.io/).

## État du projet

Les maquettes Figcraft ont été consultées. Les tokens clair/sombre, Nunito Sans locale, les composants de base et l’avatar animé sont intégrés. L’accueil assemble l’introduction, l’annonce, l’expertise à onglets, les projets publiés, le parcours et le contact des maquettes. Les pages de biographie, listes et mentions légales restent à intégrer. La collection de projets étant vide, un message et un lien GitHub sont affichés en attendant les présentations réelles. Le changement de thème suit le système ou le choix mémorisé, appliqué avant le premier rendu. Le header se compacte au défilement et le footer est commun à toutes les pages.

L’atelier local [`/dev/composants/`](http://localhost:4321/dev/composants/) présente les actions, étiquettes, cartes, champs, raccords de sections, onglets accessibles et plusieurs avatars. Il existe uniquement avec `pnpm dev` et n’est jamais généré en production. Voir le [guide des tokens et composants](docs/design-system.md).

L’indexation est volontairement désactivée par `site.indexable: false` dans `src/config/site.ts`. Après intégration du contenu et validation de la [procédure de lancement](docs/seo.md), passer cette valeur à `true` : les pages deviennent indexables et le sitemap est généré automatiquement. La 404 reste exclue.

## Développer

Prérequis : Node **24.20+ dans la branche 24**, pnpm **12.3.4**. Les versions sont déclarées dans `.node-version` et `package.json`. Un seul gestionnaire et un seul lockfile : pnpm.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Le serveur démarre en arrière-plan sur `http://localhost:4321`. Le gérer avec `pnpm dev:status`, `pnpm dev:logs` et `pnpm dev:stop`. Aucun compte, secret ou service payant n’est nécessaire au développement ou au build.

| Commande                            | Fonction                                                        |
| ----------------------------------- | --------------------------------------------------------------- |
| `pnpm check`                        | Typage TypeScript et diagnostics Astro                          |
| `pnpm lint`                         | Oxlint JS/TS, ESLint Astro/accessibilité et Stylelint CSS       |
| `pnpm format` / `pnpm format:check` | Formatage / vérification Oxfmt, y compris `.astro`              |
| `pnpm test`                         | Règles de publication, URL et sérialisation SEO                 |
| `pnpm build`                        | Génération statique dans `dist/`                                |
| `pnpm audit:build`                  | Vérification du HTML généré, liens, SEO et budgets              |
| `pnpm validate`                     | Tous les contrôles ci-dessus, puis build et audit du résultat   |
| `pnpm preview`                      | Prévisualisation du build de production                         |
| `pnpm audit:lighthouse`             | Trois mesures mobiles Lighthouse, assertions et rapports locaux |

Lighthouse nécessite Chrome/Chromium ; définir `CHROME_PATH` si le navigateur n’est pas détecté. Les rapports restent dans `reports/lighthouse/`, sans envoi à un service externe. Les dépendances de qualité ne sont pas livrées au navigateur.

## Structure

```text
src/
  assets/              images et polices locales traitées au build
  config/              configuration du site et politique d’indexation
  data/                textes courts, profil, navigation et données éditoriales typées
  content/             articles/ et projects/ en Markdown
  lib/                 traitements de contenu et construction des métadonnées
  components/          vues réutilisables, organisées par rôle
  layouts/             structure HTML commune et gabarits éditoriaux
  pages/               routes et composition des vues
  styles/              tokens et styles globaux minimaux
docs/                  architecture, contenu, SEO, références et animations
scripts/               contrôles du résultat de build
tests/                 tests des règles sensibles
.github/               CI, publication et mises à jour Dependabot
```

Les règles applicables aux contributions sont dans [AGENTS.md](AGENTS.md). Les vues reçoivent leurs données par props ; la lecture du contenu et les règles métier appartiennent à `lib/`. Le CSS d’un composant reste dans son `<style>` local, avec les tokens partagés dans `styles/tokens/`.

Les contrôleurs navigateur sont rangés avec leur composant : par exemple `components/navigation/site-header/SiteHeader.astro` et `components/navigation/site-header/script/header.ts`. L’avatar, les onglets et la commande de thème suivent la même convention. Le dossier `scripts/` à la racine contient uniquement l’outillage Node.

`styles/global.css` assemble les tokens et les fondations de `styles/base/`. Les effets partagés sont dans `styles/motion/` et chargés par les vues concernées. La palette utilise `light-dark()` ; les états et media queries associés à une règle utilisent le nesting CSS natif. Voir [l’organisation des styles](docs/architecture.md#css-moderne).

Les seuils responsive se modifient dans `styles/tokens/media.css` : 30 rem pour les petits écrans, 48 rem pour les adaptations tablette et 64 rem pour le desktop. Les composants utilisent des alias `@custom-media`, compilés par Lightning CSS ; les valeurs ne sont pas recopiées dans leurs styles. Voir [les seuils responsive](docs/architecture.md#seuils-responsive).

## Administrer le contenu

- Profil et contact : `src/data/profile.ts`.
- Textes de l’accueil : `src/data/home.ts`.
- Compétences et parcours : `src/data/expertise.ts` et `src/data/education.ts`.
- URL, langue et ouverture à l’indexation : `src/config/site.ts`.
- Articles : `src/content/articles/mon-article.md` → `/blog/mon-article/`.
- Projets : `src/content/projects/mon-projet.md` → `/projets/mon-projet/`.

Les schémas sont validés au build. Un contenu est brouillon par défaut et n’est publié que si `draft: false` et si sa date est atteinte. Voir les [modèles et le guide de contenu](docs/content.md). Les collections sont initialement vides : les avertissements Astro correspondants sont attendus. Les pages de liste attendent les maquettes ; ne pas créer de liens vers `/blog/` ou `/projets/` avant de les intégrer.

Une future automatisation pourra proposer des fichiers Markdown par pull request, en conservant une validation éditoriale. Aucun appel réseau n’est nécessaire côté visiteur.

## Déploiement GitHub Pages

Le développement se déroule sur la branche [`new`](https://github.com/kevstfnl/kevstfnl.github.io/tree/new). Le workflow `.github/workflows/ci.yml` vérifie les pull requests et les pushs sur `new` et `main`. Il exécute la validation, produit un artefact avec l’action officielle Astro, puis lance Lighthouse. La branche `new` est validée sans déploiement en production. Le déploiement n’a lieu que sur `main`, après réussite des contrôles. Lorsque le site est prêt, ouvrir une pull request de `new` vers `main`.

Lors de la première mise en service, choisir **Settings → Pages → Build and deployment → Source: GitHub Actions** dans le dépôt. Le projet est un site utilisateur `kevstfnl.github.io` : aucun `base` de sous-dossier n’est nécessaire. Le workflow sera actif après commit et push de cette préparation ; aucun déploiement distant n’est déclenché par les modifications locales seules.

Dependabot propose chaque semaine les mises à jour des paquets et des actions. Les changements majeurs doivent être relus et validés, sans fusion automatique.

## Documentation

- [Architecture et conventions](docs/architecture.md)
- [Contenu et automatisation future](docs/content.md)
- [SEO gratuit et mise en ligne](docs/seo.md)
- [Tokens, thèmes et composants](docs/design-system.md)
- [Animations, avatar et accessibilité](docs/motion.md)
- [Références et état de leur consultation](docs/references.md)
- [Documentation officielle Astro](https://docs.astro.build/)
