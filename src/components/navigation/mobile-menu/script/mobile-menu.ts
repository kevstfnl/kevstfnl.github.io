export class MobileMenu extends HTMLElement {
	#controller?: AbortController;
	#observer?: ResizeObserver;

	connectedCallback() {
		const toggle = this.querySelector<HTMLButtonElement>('[data-menu-toggle]');
		const close = this.querySelector<HTMLButtonElement>('[data-menu-close]');
		const fallback = this.querySelector<HTMLDetailsElement>('[data-menu-fallback]');
		const dialog = this.querySelector('dialog');
		if (!toggle || !close || !fallback || !dialog || typeof dialog.showModal !== 'function') return;
		this.#controller?.abort();
		this.#observer?.disconnect();
		const { signal } = (this.#controller = new AbortController());
		const synchronize = () => {
			toggle.setAttribute('aria-expanded', String(dialog.open));
			document.documentElement.toggleAttribute('data-menu-open', dialog.open);
		};
		toggle.addEventListener(
			'click',
			() => {
				if (dialog.open) dialog.close();
				else dialog.showModal();
				synchronize();
			},
			{ signal },
		);
		close.addEventListener('click', () => dialog.close(), { signal });
		dialog.addEventListener('close', synchronize, { signal });
		dialog.addEventListener(
			'click',
			(event) => {
				if (event.target instanceof Element && event.target.closest('a[href]')) dialog.close();
			},
			{ signal },
		);
		window.addEventListener(
			'pagehide',
			() => {
				if (dialog.open) dialog.close();
			},
			{ signal },
		);
		this.#observer = new ResizeObserver(([entry]) => {
			if (entry?.contentRect.width === 0 && dialog.open) dialog.close();
		});
		this.#observer.observe(this);
		fallback.hidden = true;
		toggle.hidden = false;
		synchronize();
	}

	disconnectedCallback() {
		this.querySelector('dialog')?.close();
		this.#controller?.abort();
		this.#observer?.disconnect();
		document.documentElement.removeAttribute('data-menu-open');
	}
}
