export class EducationPendingMarker extends HTMLElement {
	#controller?: AbortController;
	#observer?: IntersectionObserver;

	connectedCallback() {
		this.#controller?.abort();
		this.#observer?.disconnect();
		const button = this.querySelector('button');
		const { pauseLabel, resumeLabel } = this.dataset;
		if (!button || !pauseLabel || !resumeLabel || typeof IntersectionObserver !== 'function')
			return;
		const { signal } = (this.#controller = new AbortController());
		const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
		let visible = false;
		let paused = false;
		let suspended = false;

		const synchronize = () => {
			this.toggleAttribute(
				'data-animate',
				visible && !paused && !suspended && !document.hidden && !reducedMotion.matches,
			);
			button.hidden = reducedMotion.matches;
			const label = paused ? resumeLabel : pauseLabel;
			button.setAttribute('aria-label', label);
			button.title = label;
		};
		this.#observer = new IntersectionObserver(([entry]) => {
			visible = entry?.isIntersecting ?? false;
			synchronize();
		});
		this.#observer.observe(this);
		button.addEventListener(
			'click',
			() => {
				paused = !paused;
				synchronize();
			},
			{ signal },
		);
		reducedMotion.addEventListener('change', synchronize, { signal });
		document.addEventListener('visibilitychange', synchronize, { signal });
		window.addEventListener(
			'pagehide',
			() => {
				suspended = true;
				synchronize();
			},
			{ signal },
		);
		window.addEventListener(
			'pageshow',
			() => {
				suspended = false;
				synchronize();
			},
			{ signal },
		);
		synchronize();
	}

	disconnectedCallback() {
		this.#controller?.abort();
		this.#observer?.disconnect();
		this.removeAttribute('data-animate');
	}
}
