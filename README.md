# Kévin Stefanelli — Portfolio

Portfolio et blog personnels, développés avec Astro, TypeScript et CSS natif.

[Consulter le site](https://kevstfnl.github.io/).

## Développement local

Versions requises : `.node-version` et `package.json`. Utiliser pnpm avec `pnpm-lock.yaml`.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Le serveur démarre en arrière-plan sur `http://localhost:4321` (port suivant si occupé). `pnpm dev:status` affiche son état et `pnpm dev:stop` l’arrête. L’atelier de composants est disponible sur `/dev/composants/` pendant le développement.

## Vérifications

```sh
pnpm validate
pnpm audit:lighthouse
```

La validation regroupe le formatage, les linters, le typage, les tests, le build et les audits du HTML généré. Lighthouse complète ces contrôles sur le build mobile et nécessite Chrome ou Chromium (`CHROME_PATH` si non détecté). Les rapports restent dans `reports/`, hors Git.

## Commandes utiles

| Commande       | Fonction                                                       |
| -------------- | -------------------------------------------------------------- |
| `pnpm format`  | Formater les fichiers                                          |
| `pnpm test`    | Exécuter les tests                                             |
| `pnpm build`   | Générer le site statique dans `dist/`                          |
| `pnpm preview` | Prévisualiser le build                                         |
| `pnpm clean`   | Arrêter les serveurs et supprimer les sorties et caches locaux |

## Documentation

Les [guides techniques](docs/) décrivent l’architecture, le contenu, le design system, les interactions et le référencement.
