export class SectionTab extends HTMLElement {
	#controller?: AbortController;
	#restoreFocus?: () => void;

	connectedCallback() {
		this.#controller?.abort();
		const { signal } = (this.#controller = new AbortController());
		const link = this.querySelector('a');
		if (!link) return;

		link.addEventListener(
			'click',
			(event) => {
				if (
					event.defaultPrevented ||
					event.button !== 0 ||
					event.metaKey ||
					event.ctrlKey ||
					event.shiftKey ||
					event.altKey ||
					link.hasAttribute('download') ||
					(link.target && link.target !== '_self')
				)
					return;

				const href = link.getAttribute('href');
				if (!href?.startsWith('#')) return;
				let id: string;
				try {
					id = decodeURIComponent(href.slice(1));
				} catch {
					return;
				}
				if (!id) return;
				const target = document.getElementById(id);
				if (!target) return;

				event.preventDefault();
				// Reproduire le transfert de focus d’une ancre sans modifier l’URL ni l’historique.
				this.#restoreFocus?.();
				if (!target.hasAttribute('tabindex')) {
					target.setAttribute('tabindex', '-1');
					const restore = () => {
						target.removeAttribute('tabindex');
						target.removeEventListener('blur', restore);
						this.#restoreFocus = undefined;
					};
					this.#restoreFocus = restore;
					target.addEventListener('blur', restore, { once: true, signal });
				}
				target.focus({ preventScroll: true });
				// Le CSS pilote le défilement doux et respecte le mouvement réduit.
				target.scrollIntoView({ block: 'start' });
			},
			{ signal },
		);
	}

	disconnectedCallback() {
		this.#restoreFocus?.();
		this.#controller?.abort();
	}
}
