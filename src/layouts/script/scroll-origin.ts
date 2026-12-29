export function initializeScrollOrigins() {
	const root = document.documentElement;
	if (root.hasAttribute('data-scroll-origins') || !CSS.supports('animation-timeline: view()'))
		return;
	root.dataset.scrollOrigins = '';
	const targets = [
		...document.querySelectorAll<HTMLElement>('[data-scroll-reveal], [data-motion-prose] > *'),
	];
	const controller = new AbortController();
	const { signal } = controller;
	const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
	let frame = 0;
	let suspended = false;

	function measure() {
		frame = 0;
		const center = root.clientWidth / 2;
		// Les offsets de layout restent indépendants des transforms déjà appliquées.
		const origins = targets.map((target) => {
			let left = 0;
			let box: HTMLElement | null = target;
			while (box) {
				left += box.offsetLeft;
				const parent: Element | null = box.offsetParent;
				box = parent instanceof HTMLElement ? parent : null;
				left += box?.clientLeft ?? 0;
			}
			return center - left;
		});
		// Toutes les lectures précèdent les écritures ; aucune mesure au scroll.
		for (const [index, target] of targets.entries()) {
			target.style.setProperty('--reveal-origin-x', `${origins[index]}px`);
		}
	}

	function refresh() {
		if (signal.aborted || suspended || document.hidden || reducedMotion.matches) {
			cancelAnimationFrame(frame);
			frame = 0;
			return;
		}
		if (!frame) frame = requestAnimationFrame(measure);
	}

	const observer = new ResizeObserver(refresh);
	observer.observe(root);
	observer.observe(document.body);
	for (const target of targets) observer.observe(target);
	window.addEventListener('resize', refresh, { signal, passive: true });
	document.addEventListener('visibilitychange', refresh, { signal });
	reducedMotion.addEventListener('change', refresh, { signal });
	window.addEventListener(
		'pageshow',
		() => {
			suspended = false;
			refresh();
		},
		{ signal },
	);
	window.addEventListener(
		'pagehide',
		(event) => {
			suspended = true;
			cancelAnimationFrame(frame);
			frame = 0;
			if (!event.persisted) {
				observer.disconnect();
				controller.abort();
				root.removeAttribute('data-scroll-origins');
			}
		},
		{ signal },
	);
	void document.fonts.ready.then(refresh);
	refresh();
}
