import localConfig from './lighthouserc.mjs';
import { site } from './src/config/site.ts';

export default {
	ci: {
		collect: {
			// Reprendre les routes du build, puis mesurer leurs vraies réponses HTTP.
			url: localConfig.ci.collect.url.map((url) => new URL(new URL(url).pathname, site.url).href),
			numberOfRuns: localConfig.ci.collect.numberOfRuns,
			settings: { ...localConfig.ci.collect.settings, skipAudits: [] },
		},
		assert: {
			assertions: {
				...localConfig.ci.assert.assertions,
				'is-crawlable': ['error', { minScore: 1 }],
				'llms-txt': ['error', { minScore: 1 }],
			},
		},
		upload: { ...localConfig.ci.upload, outputDir: './reports/lighthouse-production' },
	},
};
