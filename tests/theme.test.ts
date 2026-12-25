import assert from 'node:assert/strict';
import test from 'node:test';
import { runInNewContext } from 'node:vm';
import {
	initializeTheme,
	parseThemePreference,
	themeStorageKey,
} from '../src/components/theme-control/script/preference.ts';

test('seuls les choix clair et sombre sont mémorisés comme préférences explicites', () => {
	for (const value of ['light', 'dark']) assert.equal(parseThemePreference(value), value);
	for (const value of [null, undefined, 'system', '', 'sepia', {}, 'DARK'])
		assert.equal(parseThemePreference(value), 'system');
});

test('le script inline restaure le choix avant tout contrôleur et sans matchMedia', () => {
	for (const preference of ['light', 'dark', null, 'invalid']) {
		const dataset: { theme?: string } = {};
		const document = { documentElement: { dataset } };
		const localStorage = {
			getItem(key: string) {
				assert.equal(key, themeStorageKey);
				return preference;
			},
		};
		runInNewContext(`(${initializeTheme.toString()})(${JSON.stringify(themeStorageKey)});`, {
			document,
			localStorage,
		});
		assert.equal(
			dataset.theme,
			preference === 'light' || preference === 'dark' ? preference : undefined,
		);
	}
});

test('un stockage bloqué laisse le système choisir sans interrompre le chargement', () => {
	const dataset = {};
	const document = { documentElement: { dataset } };
	const localStorage = {
		getItem() {
			throw new Error('Stockage bloqué');
		},
	};
	assert.doesNotThrow(() =>
		runInNewContext(`(${initializeTheme.toString()})('portfolio-theme');`, {
			document,
			localStorage,
		}),
	);
	assert.deepEqual(dataset, {});
});
