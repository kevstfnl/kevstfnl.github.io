export function initializeTabs() {
	for (const root of document.querySelectorAll<HTMLElement>('[data-tabs]')) {
		if (root.hasAttribute('data-enhanced')) continue;
		const list = root.querySelector<HTMLElement>('[data-tab-list]');
		const tabs = [...root.querySelectorAll<HTMLAnchorElement>('[data-tab]')];
		const panels = [...root.querySelectorAll<HTMLElement>('[data-tab-panel]')];
		const indicator = root.querySelector<HTMLElement>('[data-tab-indicator]');
		const indicatorLabels = root.querySelector<HTMLElement>('[data-tab-indicator-labels]');
		const labelCopies = [...root.querySelectorAll<HTMLElement>('[data-tab-label-copy]')];
		if (
			!list ||
			!indicator ||
			!indicatorLabels ||
			!tabs.length ||
			tabs.length !== panels.length ||
			labelCopies.length !== tabs.length
		)
			continue;
		const controller = new AbortController();
		const { signal } = controller;
		let selectedIndex = panels.findIndex((panel) => `#${panel.id}` === location.hash);
		if (selectedIndex < 0) selectedIndex = 0;

		function moveIndicator() {
			if (!list || !indicator || !indicatorLabels) return;
			// Regrouper les mesures avant les écritures ; conserver les sous-pixels et le scroll local.
			const listBounds = list.getBoundingClientRect();
			const geometry = tabs.map((tab) => {
				const bounds = tab.getBoundingClientRect();
				return {
					left: bounds.left - listBounds.left - list.clientLeft + list.scrollLeft,
					width: bounds.width,
				};
			});
			const selected = geometry[selectedIndex];
			if (!selected) return;
			indicator.style.width = `${selected.width}px`;
			indicator.style.transform = `translateX(${selected.left}px)`;
			// La translation inverse garde les copies alignées sur les libellés réels.
			// Seule la partie couverte par la pastille affiche le texte sombre.
			indicatorLabels.style.transform = `translateX(${-selected.left}px)`;
			for (const [index, label] of labelCopies.entries()) {
				const bounds = geometry[index];
				if (!bounds) continue;
				label.style.left = `${bounds.left}px`;
				label.style.width = `${bounds.width}px`;
				label.toggleAttribute('data-selected', index === selectedIndex);
			}
		}

		function select(index: number, focus = false) {
			selectedIndex = index;
			for (const [tabIndex, tab] of tabs.entries()) {
				const selected = tabIndex === selectedIndex;
				tab.setAttribute('aria-selected', String(selected));
				tab.tabIndex = selected ? 0 : -1;
				const panel = panels[tabIndex];
				if (panel) {
					panel.inert = !selected;
					panel.setAttribute('aria-hidden', String(!selected));
					panel.tabIndex = selected ? 0 : -1;
				}
			}
			moveIndicator();
			if (focus) tabs[selectedIndex]?.focus({ preventScroll: true });
		}

		list.setAttribute('role', 'tablist');
		for (const [index, tab] of tabs.entries()) {
			const panel = panels[index];
			if (!panel) continue;
			tab.setAttribute('role', 'tab');
			tab.setAttribute('aria-controls', panel.id);
			panel.setAttribute('role', 'tabpanel');
			panel.setAttribute('aria-labelledby', tab.id);
			tab.addEventListener(
				'click',
				(event) => {
					event.preventDefault();
					select(index);
				},
				{ signal },
			);
			tab.addEventListener(
				'keydown',
				(event) => {
					let nextIndex: number;
					switch (event.key) {
						case 'ArrowRight':
							nextIndex = (index + 1) % tabs.length;
							break;
						case 'ArrowLeft':
							nextIndex = (index - 1 + tabs.length) % tabs.length;
							break;
						case 'Home':
							nextIndex = 0;
							break;
						case 'End':
							nextIndex = tabs.length - 1;
							break;
						case ' ':
							event.preventDefault();
							select(index);
							return;
						default:
							return;
					}
					event.preventDefault();
					select(nextIndex, true);
					tabs[nextIndex]?.scrollIntoView({
						block: 'nearest',
						inline: 'nearest',
						behavior: 'instant',
					});
				},
				{ signal },
			);
		}
		select(selectedIndex);
		root.dataset.enhanced = '';
		const observer = new ResizeObserver(moveIndicator);
		for (const tab of tabs) observer.observe(tab);
		window.addEventListener(
			'pagehide',
			(event) => {
				if (!event.persisted) {
					observer.disconnect();
					controller.abort();
				}
			},
			{ signal },
		);
	}
}
