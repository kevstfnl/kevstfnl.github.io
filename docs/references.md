# Références du projet

## Maquettes et contenu

- Outil : **Figcraft**, distinct de Figma.
- Serveur privé : `wss://figcraft.home:443/`.
- Identifiant du fichier : `28e4664493490238`.
- Le lien d’invitation complet a été fourni dans la conversation. Son jeton n’est pas conservé dans ce dépôt public.
- Source de vérité pour les écrans, breakpoints, tokens, textes et visuels ; les corps d’articles/projets restent à rédiger.

Le 25 décembre 2026, le fichier a été ouvert avec `figcraft-cli mcp --headless`, autorisé uniquement pour ce serveur, puis sauvegardé dans une copie temporaire hors dépôt. Les pages Portfolio et Composants, les formats desktop/tablette/mobile, les 35 variables de couleur dans leurs deux modes et les 20 styles typographiques ont été inspectés. L’avatar intégré est exporté du calque `21474836961` de la page Portfolio. Aucun jeton ni fichier de collaboration n’est ajouté au dépôt.

La résolution du nom échoue dans le bac à sable réseau ; le client local autorisé peut joindre le serveur. L’absence de connecteur Figcraft n’empêche donc plus cette consultation. Figcraft reste distinct de Figma.

## Ancien portfolio

[Dépôt GitHub](https://github.com/kevstfnl/kevstfnl.github.io), branche `main` consultée pendant la préparation.

- [`site.ts`](https://github.com/kevstfnl/kevstfnl.github.io/blob/main/src/assets/data/site.ts) : identité, rôle, description et coordonnées repris dans `src/data/profile.ts`.
- [`Avatar.astro`](https://github.com/kevstfnl/kevstfnl.github.io/blob/main/src/components/design/Avatar.astro) : dessin et comportement de référence.
- [`WhoSection.astro`](https://github.com/kevstfnl/kevstfnl.github.io/blob/main/src/components/sections/home/WhoSection.astro) : débuts en programmation, formation à Ri7, alternance Symfony/Next.js, outils pédagogiques d’IA et enseignement ; synthétisés dans l’accueil à la demande de Kevin, sans reprendre la biographie détaillée. Les familles IA de `site.ts` complètent les outils existants.
- [`HeroSection.astro`](https://github.com/kevstfnl/kevstfnl.github.io/blob/main/src/components/sections/home/HeroSection.astro) : contexte de l’avatar dans l’ancien site.
- [`theme/index.ts`](https://github.com/kevstfnl/kevstfnl.github.io/blob/main/src/assets/scripts/theme/index.ts) et [`ThemeButton.astro`](https://github.com/kevstfnl/kevstfnl.github.io/blob/main/src/components/buttons/ThemeButton.astro) : révélation circulaire depuis la commande et passage soleil/lune, consultés pour la bascule actuelle. Le bouton actuel reprend aussi leur disque et leur masque SVG, en monochrome, avec des rayons régulièrement espacés et un identifiant de masque unique par instance.

Le dépôt distant ne comportait pas de `README.md` lors de la consultation. Le nouveau README reprend son identité et son intention à partir du code ; il ne prétend pas reprendre un document absent. Les informations du profil restent à confronter au contenu Figcraft avant publication.

## Animations

[Kodza](https://kodza.dev/) : inspiration demandée pour l’animation des onglets et de la barre de navigation. La page a été consultée sous forme textuelle ; aucune mesure de ses animations ou de sa consommation n’est revendiquée. Réaliser une inspection visuelle des états avant l’implémentation, puis créer une solution native adaptée aux maquettes et au budget de ce portfolio.

## Documentation et skill officiel

La documentation Astro est prioritaire pour les API et conventions du framework. Les guides applicables sont listés dans `AGENTS.md`.

Le skill [Playwright du catalogue officiel OpenAI](https://github.com/openai/skills/tree/main/skills/.curated/playwright) est retenu comme référence conditionnelle pour les audits interactifs futurs. Lire son `SKILL.md` lorsqu’il est disponible et que la tâche demande une vérification navigateur. Il n’est pas installé globalement ni ajouté aux dépendances de production de ce projet. Si l’environnement fournit déjà un outil navigateur adapté, utiliser celui-ci sans ajouter une installation redondante.

Le skill `astro-developer` du monorepo officiel Astro concerne le développement du framework lui-même ; il n’est pas adapté à ce portfolio. Aucun skill communautaire SEO générique, générateur de design ou bibliothèque d’animations n’est ajouté sans bénéfice précis et provenance officielle vérifiée.
