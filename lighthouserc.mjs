import { existsSync, readdirSync } from 'node:fs';
import { site } from './src/config/site.ts';

// Une page de chaque collection dès qu’un contenu est présent dans le build.
const editorialUrls = ['blog', 'projets'].flatMap((collection) => {
	const directory = new URL(`./dist/${collection}/`, import.meta.url);
	if (!existsSync(directory)) return [];
	return readdirSync(directory, { withFileTypes: true })
		.filter((entry) => entry.isDirectory())
		.sort((first, second) => first.name.localeCompare(second.name))
		.slice(0, 1)
		.map((entry) => `http://localhost/${collection}/${entry.name}/`);
});

export default {
	ci: {
		collect: {
			staticDistDir: './dist',
			url: [
				'http://localhost/',
				'http://localhost/biographie/',
				'http://localhost/blog/',
				'http://localhost/projets/',
				'http://localhost/mentions-legales/',
				'http://localhost/confidentialite/',
				...editorialUrls,
			],
			numberOfRuns: 3,
			settings: {
				chromeFlags: '--headless --disable-dev-shm-usage',
				// Le noindex provisoire est vérifié par audit:build, pas traité comme une régression.
				// À l’ouverture du site, Lighthouse réactive automatiquement ce contrôle.
				skipAudits: site.indexable ? [] : ['is-crawlable'],
			},
		},
		assert: {
			assertions: {
				'categories:performance': ['error', { minScore: 1, aggregationMethod: 'median' }],
				'categories:accessibility': ['error', { minScore: 1 }],
				'categories:best-practices': ['error', { minScore: 1 }],
				'categories:seo': ['error', { minScore: 1 }],
				'agent-accessibility-tree': ['error', { minScore: 1 }],
				'label-content-name-mismatch': ['error', { minScore: 1 }],
				...(site.indexable ? { 'llms-txt': ['error', { minScore: 1 }] } : {}),
				'largest-contentful-paint': [
					'error',
					{ maxNumericValue: 2500, aggregationMethod: 'median' },
				],
				'cumulative-layout-shift': ['error', { maxNumericValue: 0.1 }],
				'total-blocking-time': ['error', { maxNumericValue: 200, aggregationMethod: 'median' }],
			},
		},
		upload: { target: 'filesystem', outputDir: './reports/lighthouse' },
	},
};
