import type { CollectionEntry } from 'astro:content';
import { profile } from '../../content/shared/profile.ts';
import { biography } from '../../content/biography/page.ts';
import { blog } from '../../content/blog/page.ts';
import { projectsPage } from '../../content/projects/page.ts';
import { legalPages } from '../../content/legal/page.ts';
import { canonicalUrl } from '../seo/metadata.ts';
import { entryPath } from './entry-path.ts';

type EditorialEntry = CollectionEntry<'articles' | 'projects'>;

export function markdownText(text: string): string {
	return text.replace(/\r?\n/g, ' ').replace(/[\\`*_[\]<>#]/g, '\\$&');
}

export function markdownUrl(pathname: string): string {
	return new URL('index.md', canonicalUrl(pathname)).href;
}

export function serializeEntryMarkdown(
	entry: EditorialEntry,
	collection: 'articles' | 'projects',
): string {
	const { title, description, publishedAt, updatedAt } = entry.data;
	return (
		[
			`# ${markdownText(title)}`,
			markdownText(description),
			`Source : ${canonicalUrl(entryPath(collection, entry.id))}`,
			`Auteur : [${markdownText(profile.name)}](${canonicalUrl('/')})`,
			`Publié le : ${publishedAt.toISOString()}`,
			...(updatedAt ? [`Mis à jour le : ${updatedAt.toISOString()}`] : []),
			entry.body?.trim() ?? '',
		].join('\n\n') + '\n'
	);
}

export function serializeLlmsIndex(
	articles: readonly EditorialEntry[],
	projects: readonly EditorialEntry[],
): string {
	const sections = (['articles', 'projects'] as const).flatMap((collection) => {
		const entries = collection === 'articles' ? articles : projects;
		if (!entries.length) return [];
		return [
			`## ${collection === 'articles' ? 'Articles' : 'Projets'}`,
			entries
				.map(
					(entry) =>
						`- [${markdownText(entry.data.title)}](${markdownUrl(entryPath(collection, entry.id))}): ${markdownText(entry.data.description)}`,
				)
				.join('\n'),
		];
	});
	return (
		[
			`# ${markdownText(profile.name)}`,
			`> ${markdownText(profile.description)}`,
			`Site : ${canonicalUrl('/')}`,
			'## Portfolio',
			`- [Accueil](${markdownUrl('/')}): présentation, compétences, projets, parcours et contact.`,
			`- [${markdownText(biography.label)}](${markdownUrl('/biographie/')}): ${markdownText(biography.title)}.`,
			`- [${markdownText(blog.title)}](${markdownUrl('/blog/')}): ${markdownText(blog.description)}`,
			`- [${markdownText(projectsPage.title)}](${markdownUrl('/projets/')}): ${markdownText(projectsPage.description)}`,
			...sections,
			'## Informations légales',
			...legalPages.map(
				(page) =>
					`- [${markdownText(page.title)}](${markdownUrl(page.pathname)}): ${markdownText(page.description)}`,
			),
		].join('\n\n') + '\n'
	);
}
