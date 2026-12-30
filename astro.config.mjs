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
	trailingSlash: 'ignore',
	build: { format: 'directory' },
	compressHTML: true,
	scopedStyleStrategy: 'class',
	vite: {
		css: {
			transformer: 'lightningcss',
			lightningcss: {
				drafts: { customMedia: true },
				include: Features.CustomMediaQueries,
			},
		},
		build: {
			// Mettre en cache les styles partagés sans multiplier les petites feuilles externes.
			assetsInlineLimit: (filePath, content) =>
				filePath.endsWith('.css') ? content.byteLength < 2048 : undefined,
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
