import type { CollectionPageContent } from '../shared/collection-page.ts';
import { profile } from '../shared/profile.ts';

export const projectsPage = {
	title: 'Projets',
	description: 'Une sélection de mes projets GitHub, avec leurs aperçus et leur documentation.',
	section: { id: 'depots', label: 'Dépôts GitHub' },
	emptyState: {
		title: 'Aucun projet publié pour le moment',
		description:
			'Les présentations de mes projets apparaîtront ici. Vous pouvez déjà consulter mes dépôts sur GitHub.',
		href: profile.github,
		actionLabel: 'Voir mon GitHub',
	},
} satisfies CollectionPageContent;
