export function currentNavigationIndex(
	items: readonly { href: string }[],
	pathname: string,
	hash = '',
): number {
	const pagePath = pathname.endsWith('/') ? pathname : `${pathname}/`;
	const anchorIndex = hash ? items.findIndex((item) => item.href === `${pagePath}${hash}`) : -1;
	return anchorIndex >= 0 ? anchorIndex : items.findIndex((item) => item.href === pagePath);
}
