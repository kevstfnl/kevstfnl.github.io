# Animations et avatar

Les maquettes Figcraft définissent l’apparence. [Kodza](https://kodza.dev/) est une référence de mouvement pour les onglets et la navigation, sans ajout de bibliothèque UI ni copie globale du site. Les autres animations devront être définies à partir du portfolio. La consultation textuelle de Kodza ne constitue pas une validation visuelle de ses durées et trajectoires.

## Répartition CSS / TypeScript

Le CSS porte les transitions, keyframes, états hover/focus et mouvements décoratifs. TypeScript intervient pour une interaction que CSS ne peut pas exprimer correctement : suivi du pointeur, gestion sémantique d’onglets, observation de visibilité ou synchronisation d’un indicateur entre éléments de tailles variables.

Animer en priorité `transform` et `opacity`. Éviter les variations de layout à chaque frame, les ombres/flous plein écran, les filtres permanents et `transition: all`. `will-change` n’est pas une propriété globale : l’ajouter seulement durant un effet mesuré qui le nécessite. Pas de GSAP, Motion, Three.js ou routeur client pour une navigation et des micro-interactions ordinaires.

Les tokens de durée/courbe sont centralisés dans `styles/tokens.css`. Ils sont des points de départ, à ajuster aux maquettes et aux observations. Les apparitions ne doivent jamais retarder l’image LCP, masquer un texte utile en attendant un script ou créer un décalage de mise en page. Ne pas appliquer un effet à chaque élément simplement pour « animer tout le site ».

## Navigation et onglets

- La navigation reste composée de vrais liens. L’état actif utilise `aria-current="page"`. L’indicateur de fond/soulignement se déplace par transformation ; si sa géométrie nécessite JS, mesurer sur changement d’état ou redimensionnement, jamais en boucle au repos.
- Ne pas cacher une navigation essentielle tant que son script n’est pas chargé. Tout menu pliable possède un bouton nommé, `aria-expanded`, un ordre de focus cohérent et une fermeture accessible.
- Distinguer une navigation vers d’autres pages de vrais onglets de contenu. Des onglets suivent le [pattern WAI-ARIA Tabs](https://www.w3.org/WAI/ARIA/apg/patterns/tabs/) : `tablist`, `tab`, `tabpanel`, relations d’identifiants, `aria-selected`, tabindex mobile, flèches et Home/End. Un lien de navigation n’est pas transformé en onglet par simple ajout d’un rôle ARIA.
- Le contrôleur d’onglets met à jour l’état ; CSS anime l’indicateur et le panneau. Le contenu essentiel existe dans le HTML initial. Sans JS, les sections restent lisibles avec des ancres ; l’enrichissement ajoute ensuite le comportement d’onglets.
- Prévoir l’équivalent `:focus-visible` des effets de survol. Aucun effet ne dépend exclusivement d’un pointeur précis pour accéder au contenu.

## Reprise de l’avatar existant

Source : [`src/components/design/Avatar.astro` de l’ancien portfolio](https://github.com/kevstfnl/kevstfnl.github.io/blob/main/src/components/design/Avatar.astro). Son SVG contient des pupilles masquées et deux gradients de cheveux. Son contrôleur lit la position du SVG et programme une nouvelle frame en continu ; le rendu actuel comporte aussi des filtres d’ombre et un mouvement vertical infini.

L’objectif est de conserver ce dessin comme base, sous réserve de la maquette, tout en séparant les responsabilités :

| Fichier futur                      | Responsabilité                                      |
| ---------------------------------- | --------------------------------------------------- |
| `components/avatar/Avatar.astro`   | SVG, identifiants par instance, markup et CSS local |
| `scripts/avatar/eye-tracking.ts`   | Initialisation, suivi du pointeur et nettoyage      |
| `lib/avatar/gaze.ts` si nécessaire | Calcul pur du regard borné et testable              |

Ne pas extraire `gaze.ts` si le calcul reste trivial et utilisé une seule fois. Ne pas ajouter ces fichiers vides avant l’intégration.

Spécification de comportement :

1. Le SVG possède des dimensions fixes/réservées et reste visible sans JavaScript. Décoratif près du nom : `aria-hidden="true"` et `focusable="false"`. S’il apporte une information propre, lui donner un nom accessible à la place.
2. Animer les pupilles à l’intérieur des masques ; borner leur déplacement dans les coordonnées du SVG. Le calcul tient compte de la taille affichée et ne fait pas sortir les pupilles de l’œil.
3. `pointermove` conserve la dernière position. Programmer au plus une frame en attente, écrire des variables CSS de transformation, puis s’arrêter lorsque l’état ne change plus. Un lissage éventuel converge vers un epsilon et s’arrête ; aucune boucle permanente au repos.
4. Mettre en cache la géométrie. La recalculer si le composant change de taille ou de position (resize, scroll pertinent), en regroupant les lectures avant les écritures. Pas de `getBoundingClientRect()` forcé après une écriture dans la même frame.
5. Activer le suivi seulement avec pointeur fin et hover disponible. Désactiver quand l’avatar sort de l’écran, que l’onglet est masqué ou que les mouvements sont réduits ; annuler les frames et remettre le regard au neutre.
6. Ajouter des clignements irréguliers et une inclinaison très faible si cela respecte le dessin. Les séquences CSS restent discrètes, finies ou déclenchées. Un mouvement décoratif automatique de plus de cinq secondes doit pouvoir être mis en pause ; ne pas imposer une respiration infinie sans contrôle.
7. Respecter les changements de `prefers-reduced-motion` pendant la session. En mode réduit, pas de suivi ni de clignement animé imposé. L’état neutre ne doit pas laisser les yeux fermés après arrêt d’une animation.
8. Utiliser des sélecteurs relatifs au composant et un préfixe d’ID unique pour chaque instance du SVG. Nettoyer écouteurs, observers et timers lors de la destruction ; si une navigation cliente est ajoutée un jour, tester la réinitialisation sans doublons.

Le chargement du contrôleur doit rester léger et différé par le module Astro. Si son coût le justifie, charger le module de suivi dynamiquement à l’approche du viewport ; ne pas ajouter un framework pour obtenir du lazy loading. L’animation ne conditionne jamais l’affichage du nom, des liens ou du contenu SEO.

## Vérification

Tester clavier, souris, tactile, mouvement réduit, onglet masqué, avatar hors viewport et plusieurs instances. Vérifier avec les outils de performance qu’aucune frame n’est demandée au repos ou hors écran et qu’aucun layout n’est recalculé en continu. Comparer les interactions sur un appareil modeste et le build de production, pas uniquement sur le serveur de développement.
