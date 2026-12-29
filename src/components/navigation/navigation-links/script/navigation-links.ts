import { currentNavigationIndex } from '@/lib/navigation/current-link';

export class NavigationLinks extends HTMLElement {
	#controller?: AbortController;
	#observer?: ResizeObserver;

	connectedCallback() {
		const list = this.querySelector('nav');
		const indicator = this.querySelector<HTMLElement>('[data-navigation-indicator]');
		const links = [...this.querySelectorAll<HTMLAnchorElement>('[data-navigation-link]')];
		if (!list || !indicator || !links.length) return;
		this.#controller?.abort();
		this.#observer?.disconnect();
		const { signal } = (this.#controller = new AbortController());
		const pointer = window.matchMedia('(hover: hover) and (pointer: fine)');
		const items = links.map((link) => ({ href: link.getAttribute('href') ?? '' }));
		let selectedIndex = -1;
		let hovered: HTMLAnchorElement | undefined;
		let geometry = new Map<
			HTMLAnchorElement,
			{ x: number; y: number; width: number; height: number }
		>();
		const render = () => {
			const target = hovered ?? links[selectedIndex] ?? links[0];
			const box = target ? geometry.get(target) : undefined;
			if (!box) return;
			indicator.style.width = `${box.width}px`;
			indicator.style.height = `${box.height}px`;
			indicator.style.transform = `translate(${box.x}px, ${box.y}px)`;
			this.toggleAttribute('data-hovering', !!hovered);
		};
		const measure = () => {
			const bounds = list.getBoundingClientRect();
			geometry = new Map(
				links.map((link) => {
					const box = link.getBoundingClientRect();
					return [
						link,
						{
							x: box.left - bounds.left,
							y: box.top - bounds.top,
							width: box.width,
							height: box.height,
						},
					];
				}),
			);
			render();
		};
		const synchronize = () => {
			selectedIndex = currentNavigationIndex(items, location.pathname, location.hash);
			for (const [index, link] of links.entries()) {
				if (index === selectedIndex)
					link.setAttribute('aria-current', link.hash ? 'location' : 'page');
				else link.removeAttribute('aria-current');
			}
			measure();
		};
		const reset = () => {
			hovered = undefined;
			render();
		};
		list.addEventListener(
			'pointerover',
			(event) => {
				if (!pointer.matches || !(event.target instanceof Element)) return;
				const link = event.target.closest('[data-navigation-link]');
				if (!(link instanceof HTMLAnchorElement) || !links.includes(link) || hovered === link)
					return;
				hovered = link;
				render();
			},
			{ signal },
		);
		list.addEventListener('pointerleave', reset, { signal });
		list.addEventListener(
			'focusin',
			(event) => {
				if (event.target instanceof Element && event.target.matches(':focus-visible')) reset();
			},
			{ signal },
		);
		pointer.addEventListener('change', reset, { signal });
		document.addEventListener(
			'visibilitychange',
			() => {
				if (document.hidden) reset();
			},
			{ signal },
		);
		window.addEventListener('hashchange', synchronize, { signal });
		window.addEventListener('pageshow', synchronize, { signal });
		window.addEventListener('pagehide', reset, { signal });
		synchronize();
		this.dataset.enhanced = '';
		this.#observer = new ResizeObserver(measure);
		this.#observer.observe(list);
		for (const link of links) this.#observer.observe(link);
	}

	disconnectedCallback() {
		this.#controller?.abort();
		this.#observer?.disconnect();
		this.removeAttribute('data-hovering');
		this.removeAttribute('data-enhanced');
	}
}
