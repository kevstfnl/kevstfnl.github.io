export interface BiographySectionContent {
	id: string;
	label: string;
	title: string;
	mediaLabel: string;
	portrait?: boolean;
	blocks: readonly { title?: string; paragraphs: readonly string[] }[];
}

// Textes du fichier Figcraft ; les encarts attendent les photographies définitives.
export const biography = {
	label: 'Biographie',
	title: 'De la création numérique au développement web',
	description:
		'Je suis Kévin Stefanelli, développeur web. De la création numérique au développement d’applications, j’ai appris à m’adapter à des environnements et à des métiers différents.',
	sections: [
		{
			id: 'mes-debuts',
			label: 'Mes débuts',
			title: 'Mes débuts dans la création numérique',
			mediaLabel: 'Création numérique',
			blocks: [
				{
					paragraphs: [
						'Dès mon premier ordinateur, j’ai été fasciné par les possibilités de la création numérique.',
						'Au collège, ma passion pour les jeux vidéo m’a donné envie de créer des mods et des plugins pour Minecraft. J’y ai découvert Java et expérimenté la création de textures et le montage vidéo.',
					],
				},
			],
		},
		{
			id: 'mes-apprentissages',
			label: 'Mes apprentissages',
			title: 'De la photographie au web',
			mediaLabel: 'Photographie',
			blocks: [
				{
					paragraphs: [
						'Après le brevet, je me suis orienté vers un bac professionnel en photographie pour me rapprocher du montage et de la postproduction. J’ai obtenu mon BEP et mon bac avec la mention bien.',
						'Des contraintes financières familiales m’ont amené à mettre mes études en pause. J’ai travaillé dans la préparation de commandes, l’aide à la personne, l’industrie et la restauration. Pendant cette période, j’ai continué à programmer et appris HTML, CSS et JavaScript en autonomie.',
					],
				},
			],
		},
		{
			id: 'mon-alternance',
			label: 'Mon alternance',
			title: 'De la formation à l’alternance chez Ri7',
			mediaLabel: 'Alternance chez Ri7',
			blocks: [
				{
					paragraphs: [
						'J’ai repris mes études à l’école Ri7 et obtenu le titre de Développeur web et web mobile. L’école m’a ensuite recruté pour une année d’alternance au sein de son équipe.',
					],
				},
				{
					title: 'Maintenance et évolution des applications',
					paragraphs: [
						'J’ai assuré la maintenance du site de l’école sous Next.js et de son ERP sous Symfony. Cet outil interne servait à gérer les inscriptions aux examens et aux tests d’admission, ainsi qu’à partager les cours et les exercices avec les étudiants.',
					],
				},
				{
					title: 'Deux fonctionnalités d’IA',
					paragraphs: [
						'La première générait des rapports sur les projets GitHub des étudiants pour aider les formateurs à les corriger.',
						'La seconde proposait des exercices de programmation à réaliser en autonomie dans l’éditeur Monaco.',
					],
				},
				{
					paragraphs: [
						'À l’issue de cette alternance, j’ai obtenu le titre de Concepteur développeur d’applications.',
					],
				},
			],
		},
		{
			id: 'aujourdhui',
			label: 'Aujourd’hui',
			title: 'Ce que je recherche aujourd’hui',
			mediaLabel: 'Portrait de Kévin Stefanelli',
			portrait: true,
			blocks: [
				{
					paragraphs: [
						'Je recherche un premier poste en développement logiciel ou une alternance pour préparer un master en ingénierie avancée du logiciel.',
						'J’utilise Fedora au quotidien et je souhaite continuer à travailler sur des applications web tout en approfondissant mes compétences en DevOps.',
						'Les métiers que j’ai exercés m’ont appris à m’adapter rapidement. J’aborde mon travail avec calme et patience.',
					],
				},
			],
		},
	] satisfies BiographySectionContent[],
};
