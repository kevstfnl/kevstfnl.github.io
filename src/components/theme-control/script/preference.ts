export type ThemePreference = 'system' | 'light' | 'dark';

export const themeStorageKey = 'portfolio-theme';

export function parseThemePreference(value: unknown): ThemePreference {
	return value === 'light' || value === 'dark' ? value : 'system';
}

// Fonction autonome : sa version JS est injectée dans le head avant le premier rendu.
export function initializeTheme(storageKey: string) {
	try {
		const preference = localStorage.getItem(storageKey);
		if (preference === 'light' || preference === 'dark') {
			document.documentElement.dataset.theme = preference;
		}
	} catch {
		// Un stockage indisponible laisse les media queries suivre le système.
	}
}
