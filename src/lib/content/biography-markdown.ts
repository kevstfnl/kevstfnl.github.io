import { contact } from '../../content/shared/contact.ts';
import { biography } from '../../content/biography/page.ts';
import { profile } from '../../content/shared/profile.ts';
import { canonicalUrl } from '../seo/metadata.ts';
import { markdownText } from './markdown.ts';

export function serializeBiographyMarkdown(): string {
	return (
		[
			`# ${markdownText(biography.title)}`,
			`Source : ${canonicalUrl('/biographie/')}`,
			`Auteur : [${markdownText(profile.name)}](${canonicalUrl('/')})`,
			markdownText(biography.description),
			...biography.sections.flatMap((section) => [
				`## ${markdownText(section.title)}`,
				...section.blocks.flatMap((block) => [
					...('title' in block && block.title ? [`### ${markdownText(block.title)}`] : []),
					...block.paragraphs.map(markdownText),
				]),
			]),
			`## ${markdownText(contact.title)}`,
			markdownText(contact.description),
			`[${markdownText(contact.actionLabel)}](mailto:${profile.email})`,
		].join('\n\n') + '\n'
	);
}
