# Contenu et publication

- Les contenus de pages sont des modules TypeScript dans `src/content/`, regroupés par page ; `src/content/shared/` regroupe l’identité, les textes et les contrats éditoriaux communs. Les vues reçoivent leurs contenus par props/slots. La navigation, les libellés d’interface et les spécimens de l’atelier restent dans `src/data/`.
- Les articles et projets Markdown utilisent les collections définies dans `src/content.config.ts`, avec leurs contraintes communes dans `src/lib/content/editorial-schema.ts`. Les modules TypeScript de pages sont importés directement. Lire les schémas avant de créer ou modifier une entrée de collection ; ne pas recopier leurs champs et limites dans la documentation.
- Fichiers de collection à plat, identifiants stables en `kebab-case`, sans accent ni espace. Le nom du fichier devient l’URL ; aucun `slug` de contournement. Une URL publiée ne change qu’avec un plan de migration des liens.
- Le layout produit le `h1` ; le Markdown commence à `##` et respecte la hiérarchie. Titres/descriptions fidèles, dates réelles, couverture locale existante avec alternative utile.
- Charger routes, listes, recommandations et flux via `getPublishedEntries`. La politique commune `isPublished` exclut brouillons et dates futures ; conserver le tri par date décroissante.
- Les index Blog et Projets affichent toutes les entrées publiées, ou leur état vide lorsqu’il n’y en a aucune. Garder les exemples de la maquette hors des collections ; une absence de contenu n’est pas un chargement en cours.
- La date est évaluée au build : une publication future nécessite un rebuild. Les avertissements de collections vides sont attendus ; conserver leurs `.gitkeep`, sans faux contenu pour les supprimer.
- Toute automatisation éditoriale propose une PR en brouillon (`draft: true`), avec source traçable et relecture humaine. Préserver les identifiants et modifications manuelles ; ne pas publier de contenu généré non vérifié.
