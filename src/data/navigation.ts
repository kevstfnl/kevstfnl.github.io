import { profile } from '@/content/shared/profile';
import { legalPages } from '@/content/legal/page';

export interface NavigationItem {
	label: string;
	href: string;
}

export const navigation = {
	label: 'Navigation principale',
	openLabel: 'Ouvrir le menu de navigation',
	closeLabel: 'Fermer le menu de navigation',
	contactLabel: 'Contact',
	links: [
		{ label: 'Accueil', href: '/' },
		{ label: 'Biographie', href: '/biographie/' },
		{ label: 'Actualités', href: '/blog/' },
		{ label: 'Projets', href: '/projets/' },
	] satisfies NavigationItem[],
};

export const footer = {
	description: 'Développement web · Frontend et backend',
	backToTopLabel: 'Retour en haut',
	navigationLabel: 'Navigation',
	socialLabel: 'Réseaux sociaux',
	legalLinks: legalPages.map((page) => ({ label: page.title, href: page.pathname })),
	navigation: [
		{ label: 'Accueil', href: '/' },
		{ label: 'Biographie', href: '/biographie/' },
		{ label: 'Actualités', href: '/blog/' },
		{ label: 'Expertise', href: '/#expertise' },
		{ label: 'Projets', href: '/projets/' },
		{ label: 'Parcours', href: '/#parcours' },
		{ label: 'Contact', href: '/#contact' },
	] satisfies NavigationItem[],
	socialLinks: [
		{ label: 'GitHub', href: profile.github },
		{ label: 'LinkedIn', href: profile.linkedin },
	] satisfies NavigationItem[],
};
