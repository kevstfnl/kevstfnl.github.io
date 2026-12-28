export function currentNavigationIndex(
	items: readonly { href: string }[],
	pathname: string,
	hash = '',
): number {
	const anchorIndex = hash ? items.findIndex((item) => item.href === `${pathname}${hash}`) : -1;
	return anchorIndex >= 0 ? anchorIndex : items.findIndex((item) => item.href === pathname);
}
