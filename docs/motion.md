# Interactions et mouvements

- CSS anime l’état ; TypeScript pilote seulement ce qui exige une interaction, une mesure ou une observation. Durées et courbes dans `src/styles/tokens/motion.css`.
- Privilégier `transform` et `opacity`. Éviter layout à chaque frame, flou plein écran, `transition: all` et `will-change` permanent. Mesurer le coût des exceptions.
- Aucun contenu masqué en attente d’un script, chargement ou animation. Préserver LCP et géométrie ; prévoir un état final lisible sans support de l’API, sans JS et à l’impression.
- Respecter `prefers-reduced-motion` en CSS et dans les contrôleurs, y compris si la préférence change pendant la session. Le focus stabilise les commandes et retire les effets qui gênent la lecture.
- Les actions partagent le volet de surface et la flèche du composant `Button`. Réserver le survol animé au pointeur fin ; au clavier et en mouvement réduit, afficher le changement de surface sans déplacement.
- Les encoches de section centrées émergent verticalement depuis leur surface, sans débordement à la jonction. La zone qui mesure leur timeline reste immobile.
- Suspendre les effets hors écran ou dans un onglet masqué. Annuler frames, timers et états temporaires ; nettoyer écouteurs/observers et gérer la restauration du cache navigateur. Aucun `requestAnimationFrame` au repos : au plus une frame en attente, arrêt dès convergence.
- Mettre en cache la géométrie, l’invalider sur les changements pertinents et regrouper lectures avant écritures. Mesurer sur changement d’état ou redimensionnement, jamais en boucle inactive.
- Borner les effets au pointeur dans les coordonnées de l’illustration ; suivi seulement avec pointeur fin et hover disponible. Conserver un état neutre et des IDs SVG uniques par instance. Un mouvement décoratif automatique de plus de cinq secondes exige une possibilité de pause.
- Navigation en vrais liens avec `aria-current`, utilisable sans script. Un menu pliable possède un bouton nommé, `aria-expanded` et une fermeture accessible. Réserver la place des barres fixes pour ne pas masquer ancres et focus.
- Les vrais onglets suivent [WAI-ARIA Tabs](https://www.w3.org/WAI/ARIA/apg/patterns/tabs/) : rôles/relations, `aria-selected`, tabindex itinérant, flèches et Home/End. Sans JS, les sections restent lisibles avec des ancres. Les effets hover ont un équivalent focus ; le contraste reste suffisant pendant les transitions.
- Les transitions natives restent facultatives, interruptibles et nettoyées ; une interaction répétée conserve le dernier choix. Les mises à jour de synchronisation ne déclenchent pas d’effet décoratif.

Vérifier sur le build : clavier, souris, tactile, mouvement réduit activé pendant l’effet, onglet masqué, sortie du viewport, plusieurs instances, interruption et API non prise en charge. Contrôler l’absence de frames et de layout continus au repos.
