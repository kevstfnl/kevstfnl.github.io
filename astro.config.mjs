// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { Features } from 'lightningcss';
import { site, isIndexablePath } from './src/config/site.ts';

// Navigateurs modernes largement disponibles ; cible commune aux transformations JS/CSS.
const browserTargets = ['chrome111', 'edge111', 'firefox114', 'safari16.4'];

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
	site: site.url,
	output: 'static',
	trailingSlash: 'always',
	build: { format: 'directory' },
	compressHTML: true,
	vite: {
		css: {
			transformer: 'lightningcss',
			lightningcss: {
				drafts: { customMedia: true },
				include: Features.CustomMediaQueries,
			},
		},
		build: {
			target: browserTargets,
			cssTarget: browserTargets,
			minify: 'oxc',
			cssMinify: 'lightningcss',
		},
	},
	integrations: site.indexable
		? [sitemap({ filter: (url) => isIndexablePath(new URL(url).pathname) })]
		: [],
});
