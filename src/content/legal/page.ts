import { profile } from '../shared/profile.ts';

export interface LegalPage {
	pathname: string;
	title: string;
	description: string;
	sectionLabel: string;
	sections: readonly {
		id: string;
		title: string;
		paragraphs: readonly string[];
		links?: readonly { label: string; href: string }[];
	}[];
}

const contactLink = { label: profile.email, href: `mailto:${profile.email}` };
const githubPrivacyUrl =
	'https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement';
const googlePrivacyUrl = 'https://policies.google.com/privacy?hl=fr';

export const legalNotice: LegalPage = {
	pathname: '/mentions-legales/',
	title: 'Mentions légales',
	description:
		'Identité de l’éditeur, hébergement et informations légales du portfolio personnel de Kévin Stefanelli.',
	sectionLabel: 'Informations légales',
	sections: [
		{
			id: 'editeur',
			title: 'Éditeur et directeur de la publication',
			paragraphs: [
				`${profile.name} édite ce site à titre personnel, pour présenter son parcours et ses réalisations aux entreprises et aux écoles. Le site ne propose ni vente en ligne ni prestations payantes.`,
				'Localisation : 13400 Aubagne, France.',
				'L’adresse postale complète et le numéro de téléphone ne sont pas publiés. L’article 1-1, II de la loi pour la confiance dans l’économie numérique permet aux éditeurs non professionnels de préserver ces informations, à condition de communiquer leurs éléments d’identification à leur hébergeur.',
			],
			links: [
				contactLink,
				{
					label: 'Consulter l’article 1-1 de la LCEN',
					href: 'https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000049568614',
				},
			],
		},
		{
			id: 'hebergement',
			title: 'Hébergement',
			paragraphs: [
				'Ce site est hébergé par GitHub Pages, un service de GitHub, Inc.',
				'Adresse : 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis.',
			],
			links: [
				{ label: 'Téléphone : +1 415 735 4488', href: 'tel:+14157354488' },
				{ label: 'Contacter GitHub', href: 'https://support.github.com/' },
			],
		},
		{
			id: 'propriete-intellectuelle',
			title: 'Propriété intellectuelle',
			paragraphs: [
				'Les textes, visuels et autres réalisations présentés sur ce site peuvent être protégés par le droit d’auteur. Leur réutilisation doit respecter les droits de leurs auteurs, les licences applicables et les exceptions prévues par la loi.',
				'Les bibliothèques, polices, icônes et contenus de tiers conservent leurs licences et droits respectifs. Pour une demande de réutilisation ou pour signaler un contenu, contactez l’éditeur par courriel.',
			],
			links: [contactLink],
		},
		{
			id: 'donnees-personnelles',
			title: 'Données personnelles',
			paragraphs: [
				'La politique de confidentialité décrit les échanges par courriel, les données techniques traitées par l’hébergeur et le stockage de la préférence de thème dans votre navigateur.',
			],
			links: [{ label: 'Politique de confidentialité', href: '/confidentialite/' }],
		},
	],
};

export const privacyPolicy: LegalPage = {
	pathname: '/confidentialite/',
	title: 'Politique de confidentialité',
	description:
		'Comment sont traités vos courriels, les données d’hébergement et votre préférence de thème, et comment exercer vos droits.',
	sectionLabel: 'Confidentialité',
	sections: [
		{
			id: 'responsable',
			title: 'Responsable du traitement',
			paragraphs: [
				`${profile.name}, particulier situé à Aubagne (France), est responsable des échanges de contact décrits ci-dessous. Vous pouvez le joindre à l’adresse suivante pour toute question sur vos données.`,
			],
			links: [contactLink],
		},
		{
			id: 'courriels',
			title: 'Contact par courriel',
			paragraphs: [
				'Les liens de contact ouvrent votre messagerie. Aucun formulaire du site ne collecte votre message. Si vous envoyez un courriel, votre adresse, votre nom éventuel, le contenu du message et les pièces jointes que vous choisissez de transmettre sont utilisés pour répondre à votre demande et assurer le suivi de l’échange.',
				'Ce traitement repose sur l’intérêt légitime de l’éditeur à répondre aux sollicitations liées à son parcours et à ses réalisations (article 6, paragraphe 1, point f du RGPD). L’envoi est facultatif ; sans adresse de réponse ou informations suffisantes, il peut être impossible de donner suite à la demande.',
				'Les échanges sont destinés à l’éditeur et transitent par les prestataires de messagerie concernés, dont Google pour la boîte Gmail de réception. Ils ne servent pas à l’envoi de publicité ni à une newsletter.',
				'Les courriels et leurs pièces jointes sont supprimés dès que la demande est clôturée. Si une obligation légale impose une conservation, seules les données nécessaires sont conservées pendant la durée requise. L’effacement des éventuelles sauvegardes techniques du prestataire suit ses propres modalités.',
			],
			links: [{ label: 'Règles de confidentialité de Google', href: googlePrivacyUrl }],
		},
		{
			id: 'donnees-techniques',
			title: 'Navigation et hébergement',
			paragraphs: [
				'Ce site statique ne propose pas de compte utilisateur et n’intègre ni outil de mesure d’audience, ni publicité, ni contenu tiers embarqué. Ses polices et ses ressources visuelles sont servies avec le site.',
				'Lors d’une visite, GitHub Pages reçoit les données techniques nécessaires à la connexion. GitHub indique notamment enregistrer et conserver l’adresse IP des visiteurs pour des raisons de sécurité, même sans connexion à un compte GitHub. Les finalités, bases légales, destinataires et modalités de conservation de ces données sont décrits dans sa déclaration de confidentialité.',
			],
			links: [
				{
					label: 'Documentation de GitHub Pages sur les données des visiteurs',
					href: 'https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages',
				},
				{ label: 'Déclaration de confidentialité de GitHub', href: githubPrivacyUrl },
			],
		},
		{
			id: 'theme',
			title: 'Cookies et préférence de thème',
			paragraphs: [
				'Le site ne dépose pas de cookie publicitaire ou de mesure d’audience. Lorsque vous choisissez un thème clair ou sombre, il mémorise uniquement ce choix dans le stockage local de votre navigateur.',
				'Cette préférence ne contient pas d’identifiant personnel et n’est pas envoyée à l’éditeur. Elle reste enregistrée sans expiration automatique, jusqu’à son remplacement ou à l’effacement des données du site dans votre navigateur.',
				'Ce stockage sert exclusivement à retrouver la présentation que vous avez demandée et relève de l’exemption de consentement pour cette personnalisation. Vous pouvez l’effacer ou bloquer le stockage dans les réglages de votre navigateur ; le site reste consultable et utilise alors le thème du système en l’absence de préférence mémorisée.',
			],
			links: [
				{
					label: 'Informations de la CNIL sur les cookies et les exemptions de consentement',
					href: 'https://www.cnil.fr/fr/cookies-et-autres-traceurs/regles/cookies/comment-mettre-mon-site-web-en-conformite',
				},
			],
		},
		{
			id: 'prestataires',
			title: 'Prestataires et transferts hors de l’Union européenne',
			paragraphs: [
				'GitHub pour l’hébergement et Google pour la messagerie peuvent traiter des données en dehors de l’Union européenne, notamment aux États-Unis. Leurs politiques précisent les pays de traitement et les garanties utilisées, dont les clauses contractuelles types et, pour les transferts concernés, le cadre de protection des données UE–États-Unis.',
				'Les liens vers GitHub, LinkedIn ou d’autres sites vous conduisent vers des services distincts, qui appliquent leurs propres politiques de confidentialité.',
			],
			links: [
				{ label: 'Garanties et transferts décrits par GitHub', href: githubPrivacyUrl },
				{ label: 'Garanties et transferts décrits par Google', href: googlePrivacyUrl },
			],
		},
		{
			id: 'droits',
			title: 'Exercer vos droits',
			paragraphs: [
				'Vous pouvez demander l’accès à vos données, leur rectification, leur effacement ou la limitation de leur traitement, dans les conditions prévues par le RGPD. Vous pouvez aussi vous opposer, pour des raisons tenant à votre situation particulière, au traitement fondé sur l’intérêt légitime. Le droit à la portabilité s’applique lorsque ses conditions légales sont réunies.',
				'Pour les échanges de contact, adressez votre demande à l’éditeur par courriel. Pour les données traitées par GitHub ou Google pour leurs propres finalités, leurs politiques indiquent les contacts et les modalités d’exercice des droits. Vous pouvez également adresser une réclamation à la CNIL.',
			],
			links: [
				contactLink,
				{ label: 'Adresser une réclamation à la CNIL', href: 'https://www.cnil.fr/fr/plaintes' },
			],
		},
	],
};

export const legalPages: readonly LegalPage[] = [legalNotice, privacyPolicy];
