import { site } from './src/config/site.ts';

export default {
	ci: {
		collect: {
			staticDistDir: './dist',
			url: [
				'http://localhost/',
				'http://localhost/biographie/',
				'http://localhost/blog/',
				'http://localhost/projets/',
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
				'categories:performance': ['error', { minScore: 0.95, aggregationMethod: 'median' }],
				'categories:accessibility': ['error', { minScore: 1 }],
				'categories:best-practices': ['error', { minScore: 0.95 }],
				'categories:seo': ['error', { minScore: 1 }],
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
