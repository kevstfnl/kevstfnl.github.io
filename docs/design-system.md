# Tokens, thèmes et composants

Source : fichier Figcraft `28e4664493490238`, pages **Portfolio** et **Composants**, consulté le 25 décembre 2026. Les exports de travail restent hors dépôt ; aucun lien d’invitation ni jeton n’est nécessaire au build.

## Tokens

`src/styles/tokens.css` reprend les **35 variables** de la collection « Couleurs du portfolio », pour ses modes Clair et Sombre. Chaque variable claire porte le nom de sa source en commentaire. Les composants consomment les rôles sémantiques, sans recopier de couleurs. Pour les champs de formulaire, le rôle complémentaire `--color-field-border` reprend `--color-status` : la bordure de carte de la maquette est trop faible pour identifier seule un champ vide avec un contraste de 3:1.

| Rôle               | Token                        | Clair     | Sombre    |
| ------------------ | ---------------------------- | --------- | --------- |
| Page               | `--color-background`         | `#faf9f7` | `#141517` |
| Texte              | `--color-text`               | `#242321` | `#f6f3ef` |
| Texte secondaire   | `--color-text-muted`         | `#585550` | `#c4c5c7` |
| Action principale  | `--color-action-background`  | `#51483f` | `#e9e4de` |
| Texte de l’action  | `--color-action-text`        | `#fff`    | `#252424` |
| Introduction       | `--color-hero-background`    | `#35312e` | `#303032` |
| Section anthracite | `--color-section-background` | `#2c2b29` | `#27292c` |
| Carte              | `--color-card-background`    | `#fbfaf8` | `#27292d` |

Les 20 styles typographiques de Figcraft ont leurs tokens `--text-*`. La taille Hero va jusqu’à 76 px, Contact à 67 px, Section à 48 px ; les cartes utilisent 27/24 px et le texte courant 17 px. Les titres principaux utilisent des tailles fluides pour les petits écrans. L’accueil reprend la surcharge Hero de la maquette (68/76 px).

Nunito Sans est servie depuis `src/assets/fonts/`, en WOFF2 latines 400 et 700, soit **27 056 octets** au total. `font-display: swap` et un repli système gardent le texte visible. La licence SIL OFL est conservée à côté des polices. Aucun appel de police externe ni préchargement spéculatif. Le code conserve une police monospace système.

Espacements, rayons, largeurs, ombres et durées sont centralisés dans le même fichier. Les durées sont des réglages d’implémentation, pas des valeurs prétendument extraites d’une animation Figcraft.

## Thème sans clignotement

1. Sans choix explicite, CSS suit `prefers-color-scheme`, même sans JavaScript. `color-scheme` adapte également les contrôles natifs.
2. `initializeTheme` est une fonction autonome sérialisée par `BaseLayout.astro` en script inline classique dans le `<head>`, avant les styles et le premier rendu. Elle lit seulement `portfolio-theme`, vérifie strictement `light`/`dark` et applique `data-theme`. Cet usage inline est intentionnel et son poids est compté par l’audit.
3. Le contrôleur Astro enrichit `ThemeControl.astro` en bouton bascule Clair/Sombre. Sans choix enregistré, le système détermine le thème et le bouton suit ses changements ; le premier clic mémorise le thème opposé. Aucune option « Système » n’est affichée. La couleur de fond ne reçoit aucune transition au chargement.
4. Les événements `storage` synchronisent les onglets, y compris suppression/vidage du stockage. `pageshow` resynchronise une page restaurée depuis le cache navigateur. Si le stockage est bloqué, le site charge normalement et le choix reste utilisable pendant la page courante.

La commande est un bouton natif nommé « Thème sombre » avec `aria-pressed` pour son état. Son titre indique l’action suivante et les icônes Lucide reflètent le thème actif : soleil en clair, lune en sombre. Entrée et Espace actionnent la bascule. Sans JavaScript, la commande est masquée et le thème système reste actif. La révélation circulaire et l’animation des icônes sont décrites dans [le guide des mouvements](motion.md).

## Composants disponibles

| Composant                  | Usage                                                                                                 |
| -------------------------- | ----------------------------------------------------------------------------------------------------- |
| `ui/Button.astro`          | Lien avec `href` ou bouton natif, variantes principale, secondaire et sur anthracite ; icône par slot |
| `ui/Badge.astro`           | Technologie/étiquette, avec variante sur anthracite                                                   |
| `ui/SectionTab.astro`      | Raccord de section cliquable, silhouette CSS, clair/anthracite, haut/bas                              |
| `ui/ProjectCard.astro`     | Nom, description, technologies, lien et couverture locale facultative                                 |
| `ui/ArticleCard.astro`     | Titre, date réelle fournie, résumé, lien et image facultative par slot                                |
| `ui/FormField.astro`       | Champ ou textarea, label obligatoire, aide/erreur reliées et attributs natifs                         |
| `ui/Tabs.astro`            | Sections à ancres enrichies en onglets accessibles ; slots nommés selon les identifiants fournis      |
| `ui/StatusBanner.astro`    | Annonce de disponibilité et précision facultative                                                     |
| `ui/ContactBanner.astro`   | Bannière de contact avec vrai lien                                                                    |
| `theme/ThemeControl.astro` | Bascule Clair/Sombre animée, synchronisée entre instances et onglets                                  |
| `avatar/Avatar.astro`      | Illustration Figcraft, regard au pointeur, clignements et expressions discrètes                       |

Les composants prennent leurs contenus par props/slots. `ProjectCard` accepte une prop `cover` avec `src` et `alt` et rend sa couverture via `astro:assets`. Les textes de l’accueil sont dans `data/home.ts` et `data/profile.ts`. Les cartes acceptent `headingLevel="h2"` ou `"h3"` selon leur contexte. Les champs constituent une vue réutilisable ; aucun service d’envoi de formulaire n’est simulé.

Icônes : [`@lucide/astro`](https://lucide.dev/guide/astro/getting-started), imports nommés, SVG statique au build et **aucun JavaScript d’icônes** livré. Les seuls tracés SVG personnalisés de cette intégration sont ceux de l’illustration d’avatar exportée de Figcraft.

## Atelier local et vérification

Lancer `pnpm dev`, puis ouvrir `/dev/composants/` à l’adresse indiquée par Astro (port 4321 par défaut, suivant si déjà occupé). L’atelier expose les variantes, les champs en erreur, les onglets et deux avatars pour vérifier les IDs et les contrôleurs indépendants. Ses spécimens de cartes viennent des maquettes et ne constituent pas des articles publiés. `getStaticPaths` ne retourne aucune route d’atelier en production.

Avant livraison : `pnpm validate`, `pnpm audit:lighthouse`, puis contrôles navigateur : thèmes système/explicites, rechargement, stockage bloqué, synchronisation entre onglets, absence de JavaScript, clavier des onglets, largeur 320 px, zoom, mouvement réduit, repos et sortie du viewport. Le garde-fou global `hidden` prime volontairement sur les styles scoped pour protéger les panneaux et contrôles inactifs.

Références : [scripts Astro](https://docs.astro.build/en/guides/client-side-scripts/), [styles Astro](https://docs.astro.build/en/guides/styling/), [polices locales Astro](https://docs.astro.build/en/guides/fonts/), [pattern WAI-ARIA Tabs](https://www.w3.org/WAI/ARIA/apg/patterns/tabs/).

## Header, footer et raccord mobile

`navigation/SiteHeader.astro` est partagé par `BaseLayout.astro`. Il utilise le contrôleur décrit dans [le guide des mouvements](motion.md) pour passer de son état ample au fond compact translucide de la maquette.

`navigation/SiteFooter.astro` est rendu sur toutes les pages du layout, y compris la 404. Signature, description, navigation, réseaux sociaux et libellé de retour en haut sont fournis par props depuis `data/navigation.ts` et `data/profile.ts`. Le raccord supérieur réutilise `SectionTab` avec la couleur du footer. Le retour en haut est une ancre native vers le conteneur focusable du header, sans script spécifique ; il suit les préférences de défilement globales et la navigation clavier reprend en haut de page.

La navigation du footer relie Accueil, Expertise, Projets, Parcours et Contact aux sections réellement présentes. La prop facultative `legalLink` permet d’ajouter les mentions légales quand leur page est prête ; aucun faux lien n’est affiché. Les réseaux sociaux conservent les coordonnées du profil existant.

Sur l’accueil, `StatusBanner` avec `attached` se glisse de 16 px sous le bloc d’introduction. Son conteneur est plus étroit de 24 px, pour éviter les angles visibles de part et d’autre du raccord. Sur mobile, il suit la maquette : texte de 15/14 px, deux lignes empilées et aucune pastille. Les hauteurs restent naturelles pour les retours à la ligne et le zoom.

## Composants de l’accueil

`home/HomeSection.astro` porte les fonds clair/anthracite, les raccords supérieurs ou inférieurs et une largeur intérieure commune. Cette largeur correspond au bandeau de statut et au header compact : `--container-width`, avec un retrait `--content-inset` sur petit écran. La barre mesure sa largeur réelle pour éviter un écart dû aux scrollbars. `--header-glass-opacity` et `--header-glass-blur` règlent le verre indépendamment des couleurs.

- `home/ExpertiseSection.astro` assemble `ui/Tabs`, `ui/ProcessTimeline` et `ui/TechnologyGrid`. Les groupes et textes Figcraft vivent dans `data/expertise.ts`. Sur mobile, les libellés visuels deviennent « Métiers / Langages / Outils » ; leurs noms accessibles restent complets. Sans JavaScript, tous les panneaux restent lisibles.
- `home/EducationSection.astro` et `ui/EducationTimeline.astro` affichent les étapes de `data/education.ts`. Aucune date ni école non fournie n’est inventée.
- `home/ProjectsSection.astro` reçoit les cartes par slot. La page charge au plus deux projets via `getPublishedEntries` ; les brouillons et dates futures restent exclus. Une couverture fournie passe par `astro:assets` avec dimensions et chargement différé. Tant que la collection est vide, le message de `data/home.ts` et le lien GitHub remplacent les cartes.

Ces trois sections sont composées dans l’accueil et disponibles dans l’atelier local avec des identifiants distincts. Les styles et données de compétences ne sont plus dupliqués dans l’atelier. `BaseLayout` accepte `contentWidth="reading"`, `"page"` ou `"full"` ; l’accueil utilise la pleine largeur pour les fonds de section, avec des cadres contenus pour l’introduction et le contact.
