import { parseThemePreference, themeStorageKey, type ThemePreference } from './preference';

export function initializeThemeControls() {
	const controls = document.querySelectorAll<HTMLButtonElement>('[data-theme-control]');
	if (!controls.length) return;
	const root = document.documentElement;
	const controller = new AbortController();
	const { signal } = controller;
	const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
	const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
	let preference: ThemePreference = parseThemePreference(root.dataset.theme);
	let activeTransition: ViewTransition | undefined;

	function isDark() {
		return preference === 'dark' || (preference === 'system' && systemTheme.matches);
	}

	function render() {
		if (preference === 'system') delete root.dataset.theme;
		else root.dataset.theme = preference;
		const dark = isDark();
		for (const control of controls) {
			control.setAttribute('aria-pressed', String(dark));
			control.title = (dark ? control.dataset.lightLabel : control.dataset.darkLabel) ?? '';
		}
	}

	function clearTransition() {
		delete root.dataset.themeTransition;
		for (const property of ['--theme-origin-x', '--theme-origin-y', '--theme-radius'])
			root.style.removeProperty(property);
	}

	function stopTransition() {
		activeTransition?.skipTransition();
		activeTransition = undefined;
		clearTransition();
	}

	function synchronize(nextPreference: ThemePreference) {
		preference = nextPreference;
		stopTransition();
		render();
	}

	function toggle(control: HTMLButtonElement) {
		stopTransition();
		preference = isDark() ? 'light' : 'dark';
		try {
			localStorage.setItem(themeStorageKey, preference);
		} catch {
			// Le choix reste utilisable pour cette page si le stockage est bloqué.
		}
		if (!document.startViewTransition || reducedMotion.matches || document.hidden) {
			render();
			return;
		}
		const { left, top, width, height } = control.getBoundingClientRect();
		const x = left + width / 2;
		const y = top + height / 2;
		const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
		root.style.setProperty('--theme-origin-x', `${x}px`);
		root.style.setProperty('--theme-origin-y', `${y}px`);
		root.style.setProperty('--theme-radius', `${radius}px`);
		root.dataset.themeTransition = '';
		try {
			// Lire la préférence courante évite qu’un ancien callback rétablisse un choix dépassé.
			const transition = document.startViewTransition(render);
			activeTransition = transition;
			void transition.ready.catch(() => {
				// Une capture interrompue n’empêche pas l’application du thème.
			});
			void transition.finished.finally(() => {
				if (activeTransition === transition) {
					activeTransition = undefined;
					clearTransition();
				}
			});
		} catch {
			stopTransition();
			render();
		}
	}

	render();
	for (const control of controls) {
		control.addEventListener('click', () => toggle(control), { signal });
		control.disabled = false;
	}
	systemTheme.addEventListener(
		'change',
		() => {
			if (preference === 'system') render();
		},
		{ signal },
	);
	reducedMotion.addEventListener(
		'change',
		() => {
			if (reducedMotion.matches) {
				stopTransition();
				render();
			}
		},
		{ signal },
	);
	document.addEventListener(
		'visibilitychange',
		() => {
			if (document.hidden) {
				stopTransition();
				render();
			}
		},
		{ signal },
	);
	window.addEventListener(
		'storage',
		(event) => {
			if (event.key === themeStorageKey || event.key === null)
				synchronize(parseThemePreference(event.newValue));
		},
		{ signal },
	);
	// Une page restaurée depuis le bfcache doit relire un éventuel choix d’un autre onglet.
	window.addEventListener(
		'pageshow',
		() => {
			try {
				synchronize(parseThemePreference(localStorage.getItem(themeStorageKey)));
			} catch {
				/* Choix de la page conservé. */
			}
		},
		{ signal },
	);
	window.addEventListener(
		'pagehide',
		(event) => {
			stopTransition();
			if (!event.persisted) controller.abort();
		},
		{ signal },
	);
}
