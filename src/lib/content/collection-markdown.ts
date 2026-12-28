import type { CollectionEntry } from 'astro:content';
import { blog } from '../../content/blog/page.ts';
import { projectsPage } from '../../content/projects/page.ts';
import { contact } from '../../content/shared/contact.ts';
import { profile } from '../../content/shared/profile.ts';
import { canonicalUrl } from '../seo/metadata.ts';
import { entryPath } from './entry-path.ts';
import { markdownText } from './markdown.ts';

export function serializeCollectionMarkdown(
	collection: 'articles' | 'projects',
	entries: readonly CollectionEntry<'articles' | 'projects'>[],
): string {
	const page = collection === 'articles' ? blog : projectsPage;
	const pathname = collection === 'articles' ? '/blog/' : '/projets/';
	return (
		[
			`# ${markdownText(page.title)}`,
			`Source : ${canonicalUrl(pathname)}`,
			markdownText(page.description),
			`## ${markdownText(page.section.label)}`,
			...(entries.length
				? entries.flatMap((entry) => [
						`### [${markdownText(entry.data.title)}](${canonicalUrl(entryPath(collection, entry.id))})`,
						...(collection === 'articles'
							? [`Publié le : ${entry.data.publishedAt.toISOString()}`]
							: []),
						markdownText(entry.data.description),
						...(collection === 'projects' && entry.data.tags.length
							? [entry.data.tags.map(markdownText).join(', ')]
							: []),
					])
				: [
						`### ${markdownText(page.emptyState.title)}`,
						markdownText(page.emptyState.description),
						`[${markdownText(page.emptyState.actionLabel)}](${new URL(page.emptyState.href, canonicalUrl('/')).href})`,
					]),
			`## ${markdownText(contact.title)}`,
			markdownText(contact.description),
			`[${markdownText(contact.actionLabel)}](mailto:${profile.email})`,
		].join('\n\n') + '\n'
	);
}
