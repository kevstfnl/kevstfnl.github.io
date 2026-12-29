import avatarPreview from '@/assets/images/avatar-preview.png';

// Spécimens Figcraft : réservés à l’atelier local, jamais publiés comme contenu.
export const designSystem = {
	title: 'Atelier des composants',
	description: 'Aperçu local des tokens, thèmes et composants du portfolio issus de Figcraft.',
	notice: 'Cette page est réservée au développement et ne fait pas partie du build de production.',
	skeleton: {
		title: 'Squelette de chargement',
		description: 'Le même composant réserve ici des lignes de texte, indépendamment des images.',
	},
	image: {
		title: 'Images et encarts',
		src: avatarPreview,
		alt: 'Avatar illustré de Kévin Stefanelli',
		placeholder: 'Portrait de Kévin Stefanelli',
		optimizedLabel: 'Source locale optimisée',
		preparedLabel: 'Formats déjà préparés',
		placeholderLabel: 'Encart sans image',
	},
	project: {
		title: 'Portfolio Astro',
		description: 'Le dépôt de ce site, son contenu et ses contrôles de qualité.',
		technologies: ['Astro', 'TypeScript'],
	},
	article: {
		title: 'Titre de l’article',
		description: 'Quelques lignes pour situer le sujet et donner envie de lire l’article.',
		publishedAt: new Date('2026-11-18T12:00:00Z'),
	},
};
