export const site = {
	url: 'https://kevstfnl.github.io',
	language: 'fr',
	locale: 'fr_FR',
	// La 404 reste exclue ; contrôles de lancement dans docs/seo.md.
	indexable: true,
};

export function isIndexablePath(pathname: string): boolean {
	return site.indexable && !['/404.html', '/404/'].includes(pathname);
}
