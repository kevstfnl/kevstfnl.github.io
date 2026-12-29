import { site } from '../../config/site.ts';
import { profile } from '../../content/shared/profile.ts';
import type { buildMetadata } from './metadata.ts';

export function buildStructuredData(page: ReturnType<typeof buildMetadata>) {
	const homeUrl = `${site.url}/`;
	const personId = `${homeUrl}#person`;
	const websiteId = `${homeUrl}#website`;
	const pageId = `${page.canonical}#webpage`;
	const graph: Record<string, unknown>[] = [
		{
			'@type': 'Person',
			'@id': personId,
			name: profile.name,
			url: homeUrl,
			jobTitle: profile.role,
			description: profile.description,
			sameAs: [profile.github, profile.linkedin],
		},
		{
			'@type': 'WebSite',
			'@id': websiteId,
			url: homeUrl,
			name: profile.name,
			inLanguage: site.language,
			publisher: { '@id': personId },
		},
		{
			'@type': 'WebPage',
			'@id': pageId,
			url: page.canonical,
			name: page.title,
			description: page.description,
			inLanguage: site.language,
			isPartOf: { '@id': websiteId },
			about: { '@id': personId },
			author: { '@id': personId },
			...(page.article ? { mainEntity: { '@id': `${page.canonical}#article` } } : {}),
		},
	];
	if (page.article) {
		graph.push({
			'@type': 'BlogPosting',
			'@id': `${page.canonical}#article`,
			headline: page.title,
			description: page.description,
			author: { '@id': personId },
			publisher: { '@id': personId },
			inLanguage: site.language,
			mainEntityOfPage: { '@id': pageId },
			datePublished: page.article.publishedAt.toISOString(),
			dateModified: (page.article.updatedAt ?? page.article.publishedAt).toISOString(),
			...(page.image ? { image: [page.image.url] } : {}),
		});
	}
	return { '@context': 'https://schema.org', '@graph': graph };
}

export function serializeStructuredData(value: unknown): string {
	// Empêche une chaîne éditoriale de fermer la balise script JSON-LD.
	return JSON.stringify(value).replace(/</g, '\\u003c');
}
