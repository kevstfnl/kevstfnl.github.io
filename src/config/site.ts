export const site = {
	url: 'https://kevstfnl.github.io',
	language: 'fr',
	locale: 'fr_FR',
	// Activer après intégration du contenu Figcraft et validation (docs/seo.md).
	indexable: false,
};

export function isIndexablePath(pathname: string): boolean {
	return site.indexable && !['/404.html', '/404/'].includes(pathname);
}
