export function initializeHeader() {
	const header = document.querySelector<HTMLElement>('[data-site-header]');
	const sentinel = document.querySelector<HTMLElement>('[data-header-sentinel]');
	if (!header || !sentinel || header.hasAttribute('data-header-ready')) return;
	const controller = new AbortController();
	const { signal } = controller;
	let measuredWidth = 0;

	function measureWidth(width: number) {
		if (!header || width === measuredWidth) return;
		measuredWidth = width;
		header.style.setProperty('--header-width', `${width}px`);
	}

	function synchronize() {
		if (!header || !sentinel) return;
		const compact = sentinel.getBoundingClientRect().bottom <= 0;
		const width = header.getBoundingClientRect().width;
		measureWidth(width);
		header.toggleAttribute('data-compact', compact);
	}

	// La hauteur du shell reste réservée : fixer le header ne déplace pas le contenu.
	synchronize();
	header.dataset.headerReady = '';
	const observer = new IntersectionObserver(([entry]) => {
		if (entry)
			header.toggleAttribute(
				'data-compact',
				!entry.isIntersecting && entry.boundingClientRect.top < 0,
			);
	});
	observer.observe(sentinel);
	const resizeObserver = new ResizeObserver(([entry]) => {
		if (entry)
			measureWidth(entry.borderBoxSize[0]?.inlineSize ?? header.getBoundingClientRect().width);
	});
	resizeObserver.observe(header);
	window.addEventListener('pageshow', synchronize, { signal });
	window.addEventListener(
		'pagehide',
		(event) => {
			if (!event.persisted) {
				observer.disconnect();
				resizeObserver.disconnect();
				controller.abort();
			}
		},
		{ signal },
	);
}
