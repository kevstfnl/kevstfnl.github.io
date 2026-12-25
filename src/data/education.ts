export interface EducationEntry {
	title: string;
	description: string;
}

export interface EducationContent {
	label: string;
	title: string;
	description: string;
	entries: readonly EducationEntry[];
}

// Parcours de la maquette : aucune date ni école ajoutée sans contenu fourni.
export const education: EducationContent = {
	label: 'Mon parcours',
	title: 'Formation',
	description: 'De la conception d’applications à leur mise en production.',
	entries: [
		{ title: 'Développeur web et web mobile', description: 'Titre professionnel obtenu' },
		{
			title: 'Concepteur développeur d’applications',
			description: 'Titre professionnel obtenu en alternance',
		},
		{ title: 'Projet de master', description: 'Ingénierie avancée du logiciel, en alternance' },
	],
};
