// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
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
