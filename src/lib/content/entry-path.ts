export function entryPath(collection: 'articles' | 'projects', id: string): string {
	if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id)) {
		throw new Error(
			`Identifiant de contenu invalide : ${id}. Utiliser un nom de fichier en kebab-case.`,
		);
	}
	return `/${collection === 'articles' ? 'blog' : 'projets'}/${id}/`;
}
