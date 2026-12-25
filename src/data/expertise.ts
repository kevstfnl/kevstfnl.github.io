export interface ExpertiseStep {
	title: string;
	description: string;
}

export interface TechnologyGroup {
	title: string;
	items: readonly string[];
}

export interface ExpertiseContent {
	label: string;
	title: string;
	tabsLabel: string;
	tabs: readonly { id: string; label: string; compactLabel?: string }[];
	steps: readonly ExpertiseStep[];
	languageGroups: readonly TechnologyGroup[];
	toolGroups: readonly TechnologyGroup[];
}

// Textes et regroupements des trois variantes Expertise / Onglets de Figcraft.
export const expertise: ExpertiseContent = {
	label: 'Mon expertise',
	title: 'Compétences en développement web',
	tabsLabel: 'Domaines de compétences',
	tabs: [
		{ id: 'jobs', label: 'Métiers' },
		{ id: 'languages', label: 'Langages et frameworks', compactLabel: 'Langages' },
		{ id: 'tools', label: 'Technologies et environnements', compactLabel: 'Outils' },
	],
	steps: [
		{
			title: 'Conception',
			description:
				'Cadrer les besoins et les fonctionnalités, puis concevoir les parcours et les interfaces.',
		},
		{
			title: 'Architecture',
			description:
				'Définir la structure du frontend et du backend, et modéliser les données et les traitements avec UML et Merise.',
		},
		{
			title: 'Développement',
			description:
				'Développer et tester le frontend, les API et les fonctionnalités IA, en gardant la maîtrise du code.',
		},
		{
			title: 'Déploiement & DevOps',
			description:
				'Automatiser les livraisons et suivre le fonctionnement des applications en production.',
		},
	],
	languageGroups: [
		{
			title: 'Langages et syntaxe',
			items: [
				'HTML',
				'CSS',
				'JavaScript',
				'TypeScript',
				'JSX',
				'TSX',
				'PHP',
				'Rust · en apprentissage',
			],
		},
		{
			title: 'Interfaces et styles',
			items: ['React', 'SolidJS', 'Tailwind CSS', 'Bootstrap', 'UnoCSS'],
		},
		{
			title: 'Frameworks et serveurs',
			items: ['TanStack Start', 'Next.js', 'Symfony', 'Express', 'Hono'],
		},
	],
	toolGroups: [
		{ title: 'Design et versionnement', items: ['Figma', 'Git', 'GitHub'] },
		{ title: 'Environnements et déploiement', items: ['Linux', 'Docker', 'Docker Compose'] },
		{ title: 'Données et cache', items: ['PostgreSQL', 'MySQL', 'SQLite', 'Redis'] },
		{ title: 'IA et recherche', items: ['OpenAI API', 'Vercel AI SDK', 'Qdrant', 'MCP'] },
	],
};
