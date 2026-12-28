# Animations et avatar

Les maquettes Figcraft définissent l’apparence. [Kodza](https://kodza.dev/) est une référence de mouvement pour les onglets et la navigation, sans ajout de bibliothèque UI ni copie globale du site. Les autres animations devront être définies à partir du portfolio. La consultation textuelle de Kodza ne constitue pas une validation visuelle de ses durées et trajectoires.

## Répartition CSS / TypeScript

Le CSS porte les transitions, keyframes, états hover/focus et mouvements décoratifs. TypeScript intervient pour une interaction que CSS ne peut pas exprimer correctement : suivi du pointeur, gestion sémantique d’onglets, observation de visibilité ou synchronisation d’un indicateur entre éléments de tailles variables.

Animer en priorité `transform` et `opacity`. Éviter les variations de layout à chaque frame, les ombres/flous plein écran, les filtres permanents et `transition: all`. `will-change` n’est pas une propriété globale : l’ajouter seulement durant un effet mesuré qui le nécessite. Pas de GSAP, Motion, Three.js ou routeur client pour une navigation et des micro-interactions ordinaires.

Les tokens de durée/courbe sont centralisés dans `styles/tokens/motion.css`. Ils sont des points de départ, à ajuster aux maquettes et aux observations. Les apparitions ne doivent jamais retarder l’image LCP, masquer un texte utile en attendant un script ou créer un décalage de mise en page. Ne pas appliquer un effet à chaque élément simplement pour « animer tout le site ».

## Entrée de l’accueil

À la demande de Kevin, le premier écran utilise une séquence CSS finie de 960 ms au maximum. `--motion-duration-entrance` fixe chaque mouvement à 640 ms et `--motion-stagger-entrance` règle le décalage à 80 ms, avec la courbe partagée `--motion-easing`.

- Le nom, le titre principal, la présentation et les actions remontent de 16 px, avec des départs espacés de 80 ms. Le titre reste opaque dès la première frame pour préserver sa lecture et son rendu LCP ; les autres textes démarrent à 85 % d’opacité.
- Le dessin de l’avatar arrive avec le titre, depuis 24 px plus bas et une échelle de 0,94, avec une opacité initiale de 70 %. Cette entrée remplace son ancien flottement dans le hero ; le conteneur garde sa géométrie pour le suivi du regard. Les expressions du visage restent indépendantes.
- Le bandeau de statut commence après 320 ms. Il est translaté d’une hauteur complète plus 16 px vers le haut, derrière le hero : `z-index: 0` pour son conteneur, `1` pour le hero, dans le contexte isolé de l’introduction. Il glisse ensuite jusqu’à sa position naturelle, sans modifier la hauteur réservée ni le cadrage de l’encoche d’expertise.

Les styles de repos sont visibles : `animation-fill-mode: backwards` applique seulement le départ pendant la séquence, sans conserver de transform après la fin. Aucun script, chargement de police ou événement `load` ne conditionne l’apparition. Le focus dans le hero remet immédiatement les textes, commandes et statut à leur place. Le mouvement réduit et l’impression présentent directement l’état final. Aucun flou, boucle ou `will-change` permanent n’est ajouté ; les effets de scroll sous le hero gardent leurs propres réglages.

Vérifier au rechargement sur desktop et mobile : ordre des départs, statut entièrement couvert au départ puis visible à l’arrivée, absence de saut de mise en page, focus précoce, mouvement réduit (également activé pendant l’entrée), impression et contenu sans JavaScript.

## Changement de thème

Le bouton soleil/lune reprend la révélation circulaire du [contrôleur de l’ancien portfolio](https://github.com/kevstfnl/kevstfnl.github.io/blob/main/src/assets/scripts/theme/index.ts). `document.startViewTransition` capture la page avant et après le choix ; CSS anime le `clip-path` de la nouvelle capture depuis le centre du bouton jusqu’au coin le plus éloigné du viewport, en 375 ms. Aucun routeur client ni dépendance n’est ajouté. Le thème initial est toujours appliqué avant le premier rendu, sans animation.

Le pictogramme SVG reprend le disque plein et le masque soleil/lune de l’ancien bouton. Ses huit rayons sont régulièrement espacés, avec des extrémités arrondies et un espace constant autour du disque ; l’ensemble est monochrome et utilise les tokens de thème. La commande est transparente, sans bordure, avec une surface circulaire au survol et au focus. Le masque transforme le disque en croissant et les rayons disparaissent par rotation, échelle et opacité. Chaque instance possède un nom de capture unique : ses deux états s’animent au-dessus de la révélation, sans figer la transition du pictogramme dans la capture de page. Sans View Transitions, les icônes conservent leur transition CSS locale et les couleurs changent immédiatement. Le mouvement réduit désactive la révélation et les animations d’icônes.

Un clic répété interrompt la capture précédente et conserve le dernier choix. Les mises à jour système, la synchronisation entre onglets et la restauration du cache navigateur s’appliquent sans révélation. Le passage en arrière-plan ou en mouvement réduit interrompt un effet en cours ; les captures et variables temporaires sont nettoyées à sa fin.

Référence : [API View Transitions native](https://developer.mozilla.org/en-US/docs/Web/API/Document/startViewTransition).

## Navigation et onglets

- La navigation reste composée de vrais liens. L’état actif utilise `aria-current="page"`. L’indicateur de fond/soulignement se déplace par transformation ; si sa géométrie nécessite JS, mesurer sur changement d’état ou redimensionnement, jamais en boucle au repos.
- Ne pas cacher une navigation essentielle tant que son script n’est pas chargé. Tout menu pliable possède un bouton nommé, `aria-expanded`, un ordre de focus cohérent et une fermeture accessible.
- Distinguer une navigation vers d’autres pages de vrais onglets de contenu. Des onglets suivent le [pattern WAI-ARIA Tabs](https://www.w3.org/WAI/ARIA/apg/patterns/tabs/) : `tablist`, `tab`, `tabpanel`, relations d’identifiants, `aria-selected`, tabindex mobile, flèches et Home/End. Un lien de navigation n’est pas transformé en onglet par simple ajout d’un rôle ARIA.
- Le contrôleur d’onglets met à jour l’état ; CSS anime l’indicateur et le panneau. Le contenu essentiel existe dans le HTML initial. Sans JS, les sections restent lisibles avec des ancres ; l’enrichissement ajoute ensuite le comportement d’onglets.
- Prévoir l’équivalent `:focus-visible` des effets de survol. Aucun effet ne dépend exclusivement d’un pointeur précis pour accéder au contenu.

## Reprise de l’avatar existant

Source : [`src/components/design/Avatar.astro` de l’ancien portfolio](https://github.com/kevstfnl/kevstfnl.github.io/blob/main/src/components/design/Avatar.astro). Son SVG contient des pupilles masquées et deux gradients de cheveux. Son contrôleur lit la position du SVG et programme une nouvelle frame en continu ; le rendu actuel comporte aussi des filtres d’ombre et un mouvement vertical infini.

L’objectif est de conserver ce dessin comme base, sous réserve de la maquette, tout en séparant les responsabilités :

| Fichier futur                              | Responsabilité                                      |
| ------------------------------------------ | --------------------------------------------------- |
| `components/avatar/Avatar.astro`           | SVG, identifiants par instance, markup et CSS local |
| `components/avatar/script/eye-tracking.ts` | Initialisation, suivi du pointeur et nettoyage      |
| `lib/avatar/gaze.ts` si nécessaire         | Calcul pur du regard borné et testable              |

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

## Intégration actuelle

`components/avatar/Avatar.astro` reprend l’export Figcraft `21474836961`, avec ses masques, gradients et dimensions réservées. Les filtres SVG d’export ont été retirés pour limiter le coût ; les tracés et couleurs sont conservés. Un préfixe aléatoire produit au build rend les identifiants uniques pour chaque instance. Un flottement d’entrée CSS de 3,8 secondes reste fini, avec au plus 6 px de déplacement ; le mouvement réduit et la sortie du viewport l’arrêtent également. Aucun bouton de pause n’est ajouté au dessin.

`src/components/avatar/script/eye-tracking.ts` borne le regard à 9 × 5 unités SVG, lisse le mouvement puis arrête les frames après convergence. La géométrie est invalidée sur scroll/resize et lue dans la frame avant les écritures. Le suivi et le flottement d’entrée exigent une souris fine.

À la demande de Kevin, les expressions du visage sont désormais récurrentes, y compris sur tactile, en conservant le dessin Figcraft et sans réintroduire de bouton sur l’avatar. `src/components/avatar/script/facial-motion.ts` gère un seul réveil programmé pour le prochain geste :

- Premier clignement après 2,2 à 4,4 secondes, puis espacements irréguliers de 2,8 à 6,2 secondes. Fermeture rapide, réouverture plus lente, décalage de 12 ms entre les deux yeux. Un clignement sur environ sept est double ; chaque geste dure moins d’une demi-seconde.
- Sourcils toutes les 9 à 16 secondes, après un premier délai de 7,5 à 12,5 secondes. Le côté du regard monte davantage, ou un côté aléatoire lorsque le regard est neutre. Le geste dure 1,8 seconde : montée progressive, pose maintenue environ 670 ms puis retour doux. Le sourcil principal monte de 7,5 unités SVG avec une rotation de 4° ; l’autre accompagne de 2,5 unités et 1,5°.
- Moustache après 22 à 36 secondes, puis toutes les 28 à 44 secondes : deux mouvements amortis en 1,7 seconde, autour de son attache sous le nez. La première courbure atteint 6° et reste posée environ 300 ms ; la seconde, plus légère à 3°, accompagne le retour au repos. Cette expression et les sourcils ne se chevauchent pas.

CSS anime uniquement les transformations des groupes SVG, sans altérer leurs tracés, leurs masques ou les matrices de positionnement. Les événements de fin d’animation retirent les états temporaires. Hors viewport, dans un onglet masqué ou en mouvement réduit, le contrôleur annule le réveil, les frames et toutes les expressions, avec les yeux ouverts au repos. Le retour repart sur de nouveaux délais, sans rattrapage des gestes manqués. Les écouteurs et observers sont nettoyés en quittant la page, avec reprise après restauration du cache navigateur.

`components/ui/tabs/Tabs.astro` et `src/components/ui/tabs/script/tabs.ts` enrichissent des liens d’ancre en onglets WAI-ARIA avec flèches, Home/End et barre d’espace. Toutes les sections restent lisibles sans JavaScript. L’indicateur se déplace par `transform` ; sa largeur est mesurée sur sélection ou redimensionnement, sans boucle permanente. Les libellés visuels sombres sont contenus dans la pastille, masqués hors de ses bords et translatés en sens inverse : le texte garde le bon contraste pendant tout le trajet, y compris si une nouvelle sélection interrompt le mouvement. Ces copies sont `aria-hidden` et ne reçoivent aucun événement ; les trois vrais onglets conservent leurs noms accessibles et leur focus visible. Les mesures conservent les sous-pixels et tiennent compte du défilement horizontal. Le CSS conserve les titres de panneau accessibles même lorsqu’ils sont visuellement masqués.

## Header au défilement

La référence initiale est le composant Figcraft `21474837910` (« Header / Compact »). À la demande de Kevin, la surface compacte reprend désormais exactement la largeur du bandeau de statut et des contenus de section : 1124 px au maximum, avec le même retrait sur petit écran. Sa hauteur reste de 64 px et son rayon de 12 px. Le fond est plus transparent : 60 % en clair, 68 % en sombre pour conserver le contraste sur fond très clair ; le flou passe à 8 px. La surface compacte n’a plus de bordure visible ; le verre et l’ombre suffisent à la détacher du contenu. Le header complet réserve sa place dans le document.

`src/components/navigation/site-header/script/header.ts` observe une sentinelle située à 16 px du haut (8 px sur mobile), pour activer le fond avant que le contenu ne passe sous les liens. Un `ResizeObserver` mesure la largeur réelle de la barre pour calculer son retrait, y compris avec une scrollbar ou du zoom. Il ne maintient aucun listener de scroll ni boucle de frames. L’état `data-compact` est réversible, initialisé au chargement et relu au retour depuis le cache navigateur. La surface apparaît par opacité et les groupes marque/actions se rapprochent par transformations ; ni la largeur ni les marges du document ne sont animées. Le fond opaque sert de repli sans `backdrop-filter`.

Sans JavaScript, le header reste dans le flux normal et la navigation est utilisable. Les marges de défilement et de focus réservent la place de la barre fixe. En mouvement réduit, les transitions sont supprimées par le garde-fou global ; le contrôleur ne lance aucune animation JavaScript.

Les silhouettes de `SectionTab` reprennent le tracé courbe du calque Figcraft `21474836996`, également employé pour les raccords projets, parcours et footer. Le SVG s’adapte à la largeur du lien et recouvre sa surface adjacente de 1 px, côté haut ou bas selon le raccord. Ce débordement purement visuel évite un filet d’anticrénelage aux coordonnées fractionnaires sans déplacer les sections.

## Déplacement des encoches

`SectionTab` anime son lien à l’entrée dans le viewport. Son support `.tab-track` reste immobile et porte la timeline nommée `--section-tab-entry` : la transformation du lien ne peut donc pas modifier la progression de sa propre animation. Le trajet va de `entry 0%` à `cover 25%`, avec la courbe `--motion-easing-scroll`, puis conserve la position finale. Le retour en arrière suit le défilement en sens inverse.

À partir de 768 px, le déplacement est horizontal, de 24 à 160 px selon la largeur disponible. La prop `motion` choisit `from-start` (défaut), `from-end` ou `none`. `HomeSection` choisit le départ à droite pour une encoche alignée à droite ; les autres viennent de la gauche. Le footer vient de la gauche pour rester dans la largeur de la page.

Sous 768 px, les raccords de `HomeSection` et du footer sont centrés. L’encoche émerge verticalement sur une hauteur de lien : depuis le bas pour `position="top"`, depuis le haut pour `position="bottom"`. Le support découpe ce déplacement, avec un débordement visuel de 1 px pour la jonction SVG. Aucune hauteur, marge ou position de section n’est animée.

L’effet est limité à l’écran, au mouvement non réduit et à la prise en charge conjointe de `animation-timeline` et `animation-range`. Sinon, le lien reste statique et visible à sa position finale. Le focus dans le support retire immédiatement l’animation et présente une cible stable. Le comportement est partagé avec les futures pages, sans contrôleur, écouteur de scroll ni dépendance supplémentaire. Vérifier les deux orientations, le centrage, le scroll inverse, le clavier, l’impression et le changement de préférence de mouvement. Référence : [MDN : `animation-range`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/animation-range).

## Apparitions au défilement

À la demande de Kevin, l’accueil charge uniquement `styles/motion/scroll-reveal.css` pour animer les blocs marqués `data-scroll-reveal`. Les titres, panneaux d’expertise, présentations de projets, blocs du parcours et contenus de contact passent progressivement du flou au net à leur entrée dans le viewport, puis redeviennent flous à leur sortie. Les fonds et les supports d’encoche restent fixes ; le déplacement des liens de raccord est indépendant de cet effet. Le hero et le contenu initial sont immédiatement visibles.

À la demande de Kevin, le flou est fortement atténué pour préserver la lecture pendant le défilement. `animation-timeline: view(block 0)` suit le passage de chaque bloc dans le viewport ; `--motion-easing-scroll` conserve sa courbe symétrique commune à tous les blocs. Les titres, textes et commandes atteignent au maximum 1 px de flou sur desktop et 0,5 px sur mobile, sans variation de taille. Les panneaux d’expertise et de projets atteignent 2 px sur desktop et 1,5 px sur mobile. Le zoom conserve exactement son amplitude et son rythme : échelle de 0,88 à 1 sur desktop et de 0,90 à 1 sur mobile, avec les mêmes paliers de keyframes.

La transition d’entrée occupe les premiers 35 % du passage. Le contenu est ensuite net et à sa taille naturelle de 35 à 70 %, puis retrouve progressivement le flou et la réduction d’échelle à la sortie. Cette sortie commence plus tôt pour être visible dans la partie haute de l’écran, avant que le bloc disparaisse. L’opacité et la position restent naturelles ; aucun grain, masque, déplacement ou effet de poussière n’est utilisé. La barre d’onglets reste fixe pour préserver ses mesures et sa précision de sélection. Sans JavaScript, les trois panneaux d’expertise restent statiques et nets pour permettre la lecture de ces blocs plus longs. Le focus retire immédiatement le flou et le zoom du bloc concerné ; le mouvement réduit et l’impression présentent également le contenu net, à taille normale. Aucun listener de scroll, polyfill ou JavaScript supplémentaire n’est livré.

L’effet est limité par `@supports` à la prise en charge conjointe de `animation-timeline` et `animation-range`, et à `prefers-reduced-motion: no-preference`. Sans support ou en mouvement réduit, le contenu conserve son rendu statique visible. `:focus-within` retire l’animation du bloc concerné afin de préserver la lecture et la stabilité de ses commandes au clavier. L’impression utilise également le rendu statique. Sans JavaScript, les timelines CSS fonctionnent et tous les panneaux d’expertise restent dans le flux de lecture.

Vérifier l’entrée, la lecture, la sortie et le retour en sens inverse, le focus dans un groupe partiellement flou, les ancres, le mouvement réduit, l’impression et l’absence de support. La compatibilité est une amélioration progressive, pas une condition d’accès au contenu. Voir [MDN : `animation-timeline`](https://developer.mozilla.org/en-US/docs/Web/CSS/animation-timeline) et [timelines `view()`](https://developer.mozilla.org/en-US/docs/Web/CSS/animation-timeline/view).
