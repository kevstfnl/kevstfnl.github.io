# CSS et thèmes

- CSS vanilla mobile d’abord, scoped par composant. `styles/global.css` assemble `tokens/` et `base/` ; les effets partagés de `styles/motion/` sont chargés par les vues concernées.
- Centraliser couleurs, typographie, dimensions et mouvements dans `src/styles/tokens/`. Consommer les rôles sémantiques ; consulter ces fichiers pour leurs valeurs et les [maquettes](references.md) pour le design.
- Palette `light-dark(clair, sombre)` avec `color-scheme`. Un choix de thème explicite modifie seulement `color-scheme`, sans dupliquer la palette. Le thème système fonctionne sans JS ; un stockage bloqué ne doit empêcher ni le chargement ni la bascule pendant la session.
- Appliquer le thème mémorisé avant le premier rendu, sans transition initiale. Valider les valeurs stockées ; synchroniser les instances, onglets et restaurations du cache navigateur. La commande reste un bouton natif avec nom et état accessibles.
- Le bouton de thème réserve sa place dès le HTML initial et reste désactivé jusqu’au branchement du contrôleur. Son icône suit directement le thème CSS, y compris le thème système sans JS ; seules les actions de l’utilisateur déclenchent la transition visuelle.
- Grid/Flex, propriétés logiques, tailles fluides, spécificité faible et nesting natif peu profond. Aligner titres et textes de lecture sur `start` à toutes les largeurs ; réserver le centrage aux libellés courts.
- Centraliser les seuils responsive dans `styles/tokens/media.css`. Importer ce fichier par chemin relatif dans chaque feuille concernée, puis utiliser les alias `@custom-media` ; aucune largeur recopiée ni `var()` en condition de media query. Lightning CSS les compile en développement et en production.
- Laisser explicites les requêtes de préférences, pointeur et impression. Les API CSS récentes sont des améliorations progressives : leur absence ne doit empêcher aucune lecture ou action.
- Réserver `:global()` aux styles réellement globaux ou au HTML Markdown. Les couches globales ne doivent pas écraser les styles locaux. `!important` est réservé aux garde-fous du mouvement réduit et de `hidden`, qui doit primer sur les styles scoped.
- Les rayons des sections sont partagés entre les pages. Le fond visible dans leurs coins supérieurs reprend la surface précédente ; celui des coins inférieurs reprend la surface suivante, ou le fond de page en fin de séquence.

Vérifier les composants dans l’atelier `/dev/composants/` : thèmes, clavier, zoom, 320 px et variantes concernées. Les exemples de l’atelier restent exclus de la publication éditoriale.
