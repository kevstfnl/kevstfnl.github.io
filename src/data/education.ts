export interface EducationEntry {
	title: string;
	description: string;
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
		'J’ai commencé à programmer à 13 ans avec des mods et plugins de jeux. Après la photographie, je me suis formé en autodidacte, puis à l’école Ri7.',
	summary:
		'Mon alternance m’a amené à travailler sur Symfony, Next.js et des outils d’IA pour l’apprentissage. J’ai aussi enseigné le développement web pendant trois mois.',
	entries: [
		{ title: 'Développeur web et web mobile', description: 'Titre professionnel obtenu' },
		{
			title: 'Concepteur développeur d’applications',
			description: 'Titre professionnel obtenu en alternance',
		},
		{ title: 'Projet de master', description: 'Ingénierie avancée du logiciel, en alternance' },
	],
};
