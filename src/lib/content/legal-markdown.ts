import type { LegalPage } from '../../content/legal/page.ts';
import { canonicalUrl } from '../seo/metadata.ts';
import { markdownText } from './markdown.ts';

export function serializeLegalMarkdown(page: LegalPage): string {
	return (
		[
			`# ${markdownText(page.title)}`,
			`Source : ${canonicalUrl(page.pathname)}`,
			markdownText(page.description),
			...page.sections.flatMap((section) => [
				`## ${markdownText(section.title)}`,
				...section.paragraphs.map(markdownText),
				...(section.links ?? []).map(
					({ href, label }) =>
						`- [${markdownText(label)}](${new URL(href, canonicalUrl('/')).href})`,
				),
			]),
		].join('\n\n') + '\n'
	);
}
