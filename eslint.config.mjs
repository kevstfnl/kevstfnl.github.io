import { defineConfig } from 'eslint/config';
import astro from 'eslint-plugin-astro';
import tsParser from '@typescript-eslint/parser';

// Oxlint traite le JS/TS ; ESLint reste limité aux templates Astro et à leur accessibilité.
export default defineConfig([
	{
		ignores: [
			'dist/**',
			'.astro/**',
			'.agents/**',
			'.codex/**',
			'.aws/**',
			'.lighthouseci/**',
			'reports/**',
		],
	},
	{
		files: ['**/*.astro'],
		extends: [astro.configs.recommended, astro.configs['jsx-a11y-recommended']],
		languageOptions: { parserOptions: { parser: tsParser } },
	},
	{
		files: ['src/components/**/*.astro'],
		rules: {
			'no-restricted-imports': [
				'error',
				{
					paths: [
						{
							name: 'astro:content',
							importNames: ['getCollection', 'getEntry', 'getEntries'],
							message:
								'Charger le contenu dans src/lib/content puis le transmettre par les pages/layouts via les props.',
						},
					],
				},
			],
		},
	},
]);
