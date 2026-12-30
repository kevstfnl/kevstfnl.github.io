import { profile } from '../../content/shared/profile.ts';
import { socialPages, socialImageSize } from '../../content/shared/social-pages.ts';

export function socialImageForPath(pathname: string) {
	const normalizedPath = `${pathname.replace(/\/$/, '')}/`;
	const page = socialPages.find((page) => page.path === normalizedPath) ?? socialPages[0];
	if (!page) throw new Error('Une bannière sociale par défaut est nécessaire.');
	return {
		url: page.image,
		alt: `${profile.name} — ${page.title}`,
		...socialImageSize,
	};
}
