import { site, isIndexablePath } from '../../config/site.ts';
import { profile } from '../../content/shared/profile.ts';
import { socialImageForPath } from './social-image.ts';

export interface SocialImage {
	url: string;
	alt: string;
	width: number;
	height: number;
}

export interface PageMetadata {
	title: string;
	description: string;
	image?: SocialImage;
	article?: { publishedAt: Date; updatedAt?: Date };
}

export function canonicalUrl(pathname: string): string {
	const url = new URL(pathname, site.url);
	url.search = '';
	url.hash = '';
	if (url.pathname === '/404/') url.pathname = '/404.html';
	if (!url.pathname.endsWith('/') && !/\.[a-z0-9]+$/i.test(url.pathname)) {
		url.pathname += '/';
	}
	return url.href;
}

export function buildMetadata(page: PageMetadata, pathname: string) {
	const image = page.image ?? socialImageForPath(new URL(pathname, site.url).pathname);
	return {
		...page,
		title:
			page.title === profile.name
				? `${profile.name} — ${profile.role}`
				: `${page.title} | ${profile.name}`,
		canonical: canonicalUrl(pathname),
		indexable: isIndexablePath(new URL(pathname, site.url).pathname),
		image: { ...image, url: new URL(image.url, site.url).href },
		twitterCard: image.width > image.height ? 'summary_large_image' : 'summary',
	};
}
