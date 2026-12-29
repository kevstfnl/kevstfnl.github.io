export class ImageFrame extends HTMLElement {
	#controller?: AbortController;
	#observer?: MutationObserver;

	connectedCallback() {
		if (!this.hasAttribute('data-skeleton')) return;
		this.#controller?.abort();
		this.#observer?.disconnect();
		const { signal } = (this.#controller = new AbortController());
		const skeleton = this.querySelector<HTMLElement>('loading-skeleton');
		const synchronize = () => {
			const image = this.querySelector('img');
			if (!image) delete this.dataset.state;
			else
				this.dataset.state = image.complete
					? image.naturalWidth > 0
						? 'loaded'
						: 'error'
					: 'loading';
			if (skeleton)
				skeleton.hidden =
					!this.classList.contains('placeholder') && this.dataset.state !== 'loading';
		};
		this.addEventListener('load', synchronize, { capture: true, signal });
		this.addEventListener('error', synchronize, { capture: true, signal });
		this.#observer = new MutationObserver(synchronize);
		this.#observer.observe(this, {
			subtree: true,
			childList: true,
			attributes: true,
			attributeFilter: ['src', 'srcset', 'sizes', 'media', 'type'],
		});
		synchronize();
	}

	disconnectedCallback() {
		this.#controller?.abort();
		this.#observer?.disconnect();
		delete this.dataset.state;
	}
}
