export class LoadingSkeleton extends HTMLElement {
	static observedAttributes = ['hidden'];
	#controller?: AbortController;
	#observer?: IntersectionObserver;
	#synchronize?: () => void;

	connectedCallback() {
		this.#controller?.abort();
		this.#observer?.disconnect();
		const { signal } = (this.#controller = new AbortController());
		const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
		let visible = false;
		this.#synchronize = () =>
			this.toggleAttribute(
				'data-animate',
				visible && !this.hidden && !document.hidden && !reducedMotion.matches,
			);
		const synchronize = this.#synchronize;
		if (typeof IntersectionObserver === 'function') {
			this.#observer = new IntersectionObserver(([entry]) => {
				visible = entry?.isIntersecting ?? false;
				synchronize();
			});
			this.#observer.observe(this);
		}
		reducedMotion.addEventListener('change', synchronize, { signal });
		document.addEventListener('visibilitychange', synchronize, { signal });
		window.addEventListener('pageshow', synchronize, { signal });
		window.addEventListener('pagehide', () => this.removeAttribute('data-animate'), { signal });
		synchronize();
	}

	attributeChangedCallback() {
		this.#synchronize?.();
	}

	disconnectedCallback() {
		this.#controller?.abort();
		this.#observer?.disconnect();
		this.#synchronize = undefined;
		this.removeAttribute('data-animate');
	}
}
