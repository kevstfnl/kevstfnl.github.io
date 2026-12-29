import type { CollectionPageContent } from '../shared/collection-page.ts';

export const blog = {
	title: 'Actualités',
	description:
		'Des notes de veille sur le développement web, l’ingénierie logicielle et les outils que j’explore.',
	section: { id: 'articles', label: 'Derniers articles' },
	emptyState: {
		title: 'Aucun article publié pour le moment',
		description: 'Les prochains billets apparaîtront ici. En attendant, découvrez mon parcours.',
		href: '/biographie/',
		actionLabel: 'Découvrir mon parcours',
	},
} satisfies CollectionPageContent;
