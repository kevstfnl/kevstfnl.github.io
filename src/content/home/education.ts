export interface EducationEntry {
	title: string;
	description: string;
	status: 'completed' | 'planned';
}

export interface EducationContent {
	label: string;
	title: string;
	description: string;
	summary?: string;
	entries: readonly EducationEntry[];
}

// Formations Figcraft, présentation synthétisée depuis WhoSection.astro de l’ancien site.
export const education: EducationContent = {
	label: 'Mon parcours',
	title: 'Apprendre et transmettre',
	description:
		'J’ai construit mon parcours entre formation, alternance et enseignement du développement web.',
	entries: [
		{
			title: 'Développeur web et web mobile',
			description: 'Titre professionnel obtenu',
			status: 'completed',
		},
		{
			title: 'Concepteur développeur d’applications',
			description: 'Titre professionnel obtenu en alternance',
			status: 'completed',
		},
		{
			title: 'Projet de master',
			description: 'Ingénierie avancée du logiciel, en alternance',
			status: 'planned',
		},
	],
};
