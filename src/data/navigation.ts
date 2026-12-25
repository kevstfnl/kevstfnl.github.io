import { profile } from '@/data/profile';

export interface NavigationItem {
	label: string;
	href: string;
}

export const footer = {
	description: 'Développement web · Frontend et backend',
	backToTopLabel: 'Retour en haut',
	navigationLabel: 'Navigation',
	socialLabel: 'Réseaux sociaux',
	navigation: [
		{ label: 'Accueil', href: '/' },
		{ label: 'Expertise', href: '/#expertise' },
		{ label: 'Projets', href: '/#projets' },
		{ label: 'Parcours', href: '/#parcours' },
		{ label: 'Contact', href: '/#contact' },
	] satisfies NavigationItem[],
	socialLinks: [
		{ label: 'GitHub', href: profile.github },
		{ label: 'LinkedIn', href: profile.linkedin },
	] satisfies NavigationItem[],
};
