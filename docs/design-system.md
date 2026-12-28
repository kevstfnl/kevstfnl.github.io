# Tokens, thèmes et composants

Source : fichier Figcraft `28e4664493490238`, pages **Portfolio** et **Composants**, consulté le 25 décembre 2026. Les exports de travail restent hors dépôt ; aucun lien d’invitation ni jeton n’est nécessaire au build.

## Tokens

`src/styles/tokens/colors.css` reprend les **35 variables** de la collection « Couleurs du portfolio », pour ses modes Clair et Sombre. Chaque paire `light-dark(clair, sombre)` porte le nom de sa source en commentaire. Les composants consomment les rôles sémantiques, sans recopier de couleurs. Pour les champs de formulaire, le rôle complémentaire `--color-field-border` reprend `--color-status` : la bordure de carte de la maquette est trop faible pour identifier seule un champ vide avec un contraste de 3:1.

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

Nunito Sans est servie depuis `src/assets/fonts/`, en WOFF2 latines 400 et 700, soit **27 056 octets** au total. Les deux graisses sont présentes au premier écran et préchargées dans `BaseLayout` avec les mêmes URL Vite que les déclarations CSS, pour éviter un téléchargement en double. `font-display: optional` empêche un remplacement tardif de la police système : sur une connexion lente, le repli reste affiché pour la navigation courante. Sur un chargement rapide ou depuis le cache, Nunito Sans est utilisée dès le premier affichage. Aucun script ne masque le contenu en attendant les polices. La licence SIL OFL est conservée à côté des fichiers. Aucun appel de police externe. Le code conserve une police monospace système. Voir [MDN : `font-display`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@font-face/font-display).

Les tokens sont répartis par rôle dans `styles/tokens/` : `colors.css`, `typography.css`, `layout.css`, `motion.css` et `media.css` pour les seuils responsive partagés. Espacements, rayons, largeurs et ombres appartiennent à `layout.css` ; les durées et courbes à `motion.css`. Les durées sont des réglages d’implémentation, pas des valeurs prétendument extraites d’une animation Figcraft.

## Thème sans clignotement

1. Sans choix explicite, `color-scheme: light dark` suit le système, même sans JavaScript. Les couleurs utilisent `light-dark()` ; les sélecteurs `data-theme` imposent seulement `color-scheme: light` ou `dark`. Les contrôles natifs suivent le même thème.
2. `initializeTheme` est une fonction autonome sérialisée par `BaseLayout.astro` en script inline classique dans le `<head>`, avant les styles et le premier rendu. Elle lit seulement `portfolio-theme`, vérifie strictement `light`/`dark` et applique `data-theme`. Cet usage inline est intentionnel et son poids est compté par l’audit.
3. Le contrôleur Astro enrichit `ThemeControl.astro` en bouton bascule Clair/Sombre. Sans choix enregistré, le système détermine le thème et le bouton suit ses changements ; le premier clic mémorise le thème opposé. Aucune option « Système » n’est affichée. La couleur de fond ne reçoit aucune transition au chargement.
4. Les événements `storage` synchronisent les onglets, y compris suppression/vidage du stockage. `pageshow` resynchronise une page restaurée depuis le cache navigateur. Si le stockage est bloqué, le site charge normalement et le choix reste utilisable pendant la page courante.

La commande est un bouton natif nommé « Thème sombre » avec `aria-pressed` pour son état. Son titre indique l’action suivante et le pictogramme SVG monochrome repris de l’ancien bouton reflète le thème actif : soleil en clair, lune en sombre. Entrée et Espace actionnent la bascule. Sans JavaScript, la commande est masquée et le thème système reste actif. La révélation circulaire et l’animation des icônes sont décrites dans [le guide des mouvements](motion.md).

## Composants disponibles

| Composant                          | Usage                                                                                                 |
| ---------------------------------- | ----------------------------------------------------------------------------------------------------- |
| `ui/Button.astro`                  | Lien avec `href` ou bouton natif, variantes principale, secondaire et sur anthracite ; icône par slot |
| `ui/Badge.astro`                   | Technologie/étiquette, avec variante sur anthracite                                                   |
| `ui/SectionTab.astro`              | Raccord de section cliquable, silhouette CSS, clair/anthracite, haut/bas                              |
| `ui/ProjectCard.astro`             | Nom, description, technologies, lien et couverture locale facultative                                 |
| `ui/ArticleCard.astro`             | Titre, date réelle fournie, résumé, lien et image facultative par slot                                |
| `ui/FormField.astro`               | Champ ou textarea, label obligatoire, aide/erreur reliées et attributs natifs                         |
| `ui/tabs/Tabs.astro`               | Sections à ancres enrichies en onglets accessibles ; slots nommés selon les identifiants fournis      |
| `ui/StatusBanner.astro`            | Annonce de disponibilité et précision facultative                                                     |
| `ui/ContactBanner.astro`           | Bannière de contact avec vrai lien                                                                    |
| `theme-control/ThemeControl.astro` | Bascule Clair/Sombre animée, synchronisée entre instances et onglets                                  |
| `avatar/Avatar.astro`              | Illustration Figcraft, regard au pointeur, clignements et expressions discrètes                       |

Les composants prennent leurs contenus par props/slots. `ProjectCard` accepte une prop `cover` avec `src` et `alt` et rend sa couverture via `astro:assets`. Les textes de l’accueil sont dans `data/home.ts` et `data/profile.ts`. Les cartes acceptent `headingLevel="h2"` ou `"h3"` selon leur contexte. Les champs constituent une vue réutilisable ; aucun service d’envoi de formulaire n’est simulé.

`SectionTab` conserve ses tons et orientations et accepte `motion="from-start"`, `"from-end"` ou `"none"`. Le déplacement horizontal sur desktop devient une sortie verticale sur mobile ; les raccords de `HomeSection` et du footer sont centrés sous 768 px. La position finale garde la même géométrie. Le [guide des mouvements](motion.md#déplacement-des-encoches) décrit les replis et le focus.

`home/Hero.astro` adapte aussi les futures utilisations du hero : sous le seuil `--desktop` (1024 px par défaut), l’avatar centré précède le bloc de contenu, limité à 38 rem. Il mesure 104 à 128 px sur mobile et jusqu’à 176 px sur tablette. Le nom, le titre, le paragraphe et le groupe d’actions partagent le même bord gauche. Les deux actions terminent le bloc dans une grille de colonnes égales, limitée à 28 rem et empilée si deux colonnes d’au moins 160 px ne tiennent pas. Le titre reste compact sur tablette, sans reprendre la grande typographie desktop. Les libellés, cibles et hauteurs restent naturels. À partir de `--desktop`, le texte et les actions restent à gauche, avec l’avatar à droite ; le contenu et l’ordre des liens au clavier restent identiques.

Les titres et textes de lecture utilisent `text-align: start` à toutes les largeurs. Les paragraphes restent alignés à gauche, sans justification ; le centrage des libellés courts de boutons, d’onglets et d’encoches est conservé.

Icônes : [`@lucide/astro`](https://lucide.dev/guide/astro/getting-started), imports nommés, SVG statique au build et **aucun JavaScript d’icônes** livré. Les SVG personnalisés sont l’illustration d’avatar et les silhouettes de raccord exportées de Figcraft, le pictogramme soleil/lune repris de l’ancien portfolio et le symbole de navigation demandé par Kevin.

## Atelier local et vérification

Lancer `pnpm dev`, puis ouvrir `/dev/composants/` à l’adresse indiquée par Astro (port 4321 par défaut, suivant si déjà occupé). L’atelier expose les variantes, les champs en erreur, les onglets et deux avatars pour vérifier les IDs et les contrôleurs indépendants. Ses spécimens de cartes viennent des maquettes et ne constituent pas des articles publiés. `getStaticPaths` ne retourne aucune route d’atelier en production.

Avant livraison : `pnpm validate`, `pnpm audit:lighthouse`, puis contrôles navigateur : thèmes système/explicites, rechargement, stockage bloqué, synchronisation entre onglets, absence de JavaScript, clavier des onglets, largeur 320 px, zoom, mouvement réduit, repos et sortie du viewport. Le garde-fou global `hidden` prime volontairement sur les styles scoped pour protéger les panneaux et contrôles inactifs.

Références : [scripts Astro](https://docs.astro.build/en/guides/client-side-scripts/), [styles Astro](https://docs.astro.build/en/guides/styling/), [polices locales Astro](https://docs.astro.build/en/guides/fonts/), [pattern WAI-ARIA Tabs](https://www.w3.org/WAI/ARIA/apg/patterns/tabs/).

## Header, footer et raccord mobile

`navigation/site-header/SiteHeader.astro` est partagé par `BaseLayout.astro`. Il utilise le contrôleur décrit dans [le guide des mouvements](motion.md) pour passer de son état ample au fond compact translucide de la maquette.

À la demande de Kevin, la signature utilise un petit symbole plein inspiré du K, plus compact et plus gras que le premier monogramme KS. Le SVG monochrome mesure 28 × 28 px, avec une tige aux angles adoucis et une découpe en chevron. Le symbole est réservé au mobile, centré dans une cible d’au moins 44 × 44 px. À partir de 768 px, seul le nom fourni par `profile` est affiché, pour éviter de répéter l’identité dans la barre. Le nom accessible du lien inclut toujours l’identité complète et sa destination « accueil ». Le dessin reste identique dans l’état compact et suit les couleurs du thème, sans variation de taille du texte au scroll ni animation décorative.

`navigation/SiteFooter.astro` est rendu sur toutes les pages du layout, y compris la 404. Signature, description, navigation, réseaux sociaux et libellé de retour en haut sont fournis par props depuis `data/navigation.ts` et `data/profile.ts`. Le raccord supérieur réutilise `SectionTab` avec la couleur du footer. Le retour en haut est une ancre native vers le conteneur focusable du header, sans script spécifique ; il suit les préférences de défilement globales et la navigation clavier reprend en haut de page.

La navigation du footer relie Accueil, Expertise, Projets, Parcours et Contact aux sections réellement présentes. La prop facultative `legalLink` permet d’ajouter les mentions légales quand leur page est prête ; aucun faux lien n’est affiché. Les réseaux sociaux conservent les coordonnées du profil existant.

Sur l’accueil, `StatusBanner` avec `attached` se glisse de 16 px sous le bloc d’introduction. Son conteneur est plus étroit de 24 px, pour éviter les angles visibles de part et d’autre du raccord. Sur mobile, il suit la maquette : texte de 15/14 px, deux lignes empilées et aucune pastille. Les hauteurs restent naturelles pour les retours à la ligne et le zoom.

## Composants de l’accueil

`home/HomeSection.astro` porte les fonds clair/anthracite, les raccords supérieurs ou inférieurs et une largeur intérieure commune. Cette largeur correspond au bandeau de statut et au header compact : `--container-width`, avec un retrait `--content-inset` sur petit écran. La barre mesure sa largeur réelle pour éviter un écart dû aux scrollbars. `--color-header-glass` règle le fond translucide avec `light-dark()` et `color-mix()` (60 % en clair, 68 % en sombre) ; `--header-glass-blur` règle le flou. Le fond opaque reste le repli sans `backdrop-filter`.

- `home/ExpertiseSection.astro` assemble `ui/Tabs`, `ui/ProcessTimeline` et `ui/TechnologyGrid`. Les groupes et textes Figcraft vivent dans `data/expertise.ts`. Sur mobile, les libellés visuels deviennent « Métiers / Langages / Outils » ; leurs noms accessibles restent complets. Sans JavaScript, tous les panneaux restent lisibles.
- `home/EducationSection.astro` et `ui/EducationTimeline.astro` affichent les étapes de `data/education.ts`. Aucune date ni école non fournie n’est inventée.
- `home/ProjectsSection.astro` reçoit les cartes par slot. La page charge au plus deux projets via `getPublishedEntries` ; les brouillons et dates futures restent exclus. Une couverture fournie passe par `astro:assets` avec dimensions et chargement différé. Tant que la collection est vide, le message de `data/home.ts` et le lien GitHub remplacent les cartes.

Ces trois sections sont composées dans l’accueil et disponibles dans l’atelier local avec des identifiants distincts. Les styles et données de compétences ne sont plus dupliqués dans l’atelier. `BaseLayout` accepte `contentWidth="reading"`, `"page"` ou `"full"` ; l’accueil utilise la pleine largeur pour les fonds de section, avec des cadres contenus pour l’introduction et le contact.

## Rythme et arrondis des sections

Les surfaces reprennent les rayons de l’export Figcraft : 12 px en haut de l’expertise (`21474836998`) et en bas du parcours (`21474837059`), 18 px aux quatre coins des projets (`21474837017`). Les tokens `--radius-section` et `--radius-section-projects` les centralisent. Le fond de raccord reste visible derrière les coins ; les encoches utilisent le vrai tracé courbe de la maquette, sans polygone anguleux.

`HomeSection` propose `spacious` pour l’expertise et le parcours : 64 à 160 px de padding vertical, contre 48 à 112 px pour les autres sections. À 1440 px, cela représente 144 px de chaque côté de leur contenu. Les espacements internes existants restent plus courts afin de conserver le regroupement visuel des titres, onglets et étapes.

L’écart entre le bandeau de statut et l’expertise reste de 56 px à partir de 768 px de large et de 40 px sur mobile. Le cadrage repose désormais sur la hauteur disponible : l’introduction utilise une grille dont la hauteur minimale réserve le header, cet écart et 40 px d’encoche. Le hero absorbe l’espace restant, avec son contenu centré, pour éviter une bande vide ajoutée après le statut. Le support de l’encoche affleure ainsi le premier écran, y compris sur les écrans hauts ; le corps de l’expertise commence sous le viewport. Sur mobile, l’avatar mesure au plus 128 px. Sur un écran très étroit ou avec zoom, le contenu garde sa hauteur naturelle et sa lisibilité : aucun texte n’est coupé pour forcer ce cadrage.

Cette passe conserve la palette, Nunito Sans, l’avatar, les textes et l’ordre des sections. Elle utilise la démarche de finition du skill **unslop** de [Damir Sokolovsky / @heydamir](https://heydamir.design/unslop), CC BY 4.0, à la demande de Kevin. Les principes de [proximité](https://lawsofux.com/law-of-proximity/) et de [région commune](https://lawsofux.com/law-of-common-region/) guident les espacements et la continuité des surfaces ; les animations accompagnent ces groupes et préservent les repères. Les règles propres au projet restent documentées ici et dans [le guide des mouvements](motion.md).
