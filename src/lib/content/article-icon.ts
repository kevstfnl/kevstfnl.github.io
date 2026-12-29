export const articleIconNames = [
	'file-text',
	'panels-top-left',
	'code-xml',
	'notebook-pen',
	'app-window',
	'rss',
] as const;

export type ArticleIconName = (typeof articleIconNames)[number];
