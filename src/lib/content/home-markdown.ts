import { contact } from '../../content/shared/contact.ts';
import type { CollectionEntry } from 'astro:content';
import { home } from '../../content/home/page.ts';
import { profile } from '../../content/shared/profile.ts';
import { expertise } from '../../content/home/expertise.ts';
import { education } from '../../content/home/education.ts';
import { canonicalUrl } from '../seo/metadata.ts';
import { entryPath } from './entry-path.ts';
import { markdownText } from './markdown.ts';

export function serializeHomeMarkdown(projects: readonly CollectionEntry<'projects'>[]): string {
	return (
		[
			`# ${markdownText(profile.role)}`,
			markdownText(profile.name),
			`Source : ${canonicalUrl('/')}`,
			markdownText(home.introduction),
			`${markdownText(home.availability)} — ${markdownText(home.availabilityDetail)}`,
			`## ${markdownText(expertise.title)}`,
			...expertise.steps.map(
				(step) => `### ${markdownText(step.title)}\n\n${markdownText(step.description)}`,
			),
			...[...expertise.languageGroups, ...expertise.toolGroups].map(
				(group) =>
					`### ${markdownText(group.title)}\n\n${group.items.map((item) => `- ${markdownText(item)}`).join('\n')}`,
			),
			`## ${markdownText(home.projects.title)}`,
			markdownText(home.projects.description),
			...(projects.length
				? projects.map(
						(entry) =>
							`### [${markdownText(entry.data.title)}](${canonicalUrl(entryPath('projects', entry.id))})\n\n${markdownText(entry.data.description)}\n\n${entry.data.tags.map(markdownText).join(', ')}`,
					)
				: [
						markdownText(home.projects.emptyMessage),
						`[${markdownText(home.projects.fallbackLabel)}](${profile.github})`,
					]),
			`## ${markdownText(education.title)}`,
			markdownText(education.description),
			...(education.summary ? [markdownText(education.summary)] : []),
			...education.entries.map(
				(entry) => `### ${markdownText(entry.title)}\n\n${markdownText(entry.description)}`,
			),
			`## ${markdownText(contact.title)}`,
			markdownText(contact.description),
			`[${markdownText(contact.actionLabel)}](mailto:${profile.email})`,
			`[GitHub](${profile.github}) · [LinkedIn](${profile.linkedin})`,
		].join('\n\n') + '\n'
	);
}
