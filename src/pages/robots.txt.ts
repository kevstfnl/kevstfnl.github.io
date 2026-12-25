import type { APIRoute } from 'astro';
import { site } from '@/config/site';

export const GET: APIRoute = () =>
	new Response(
		// Laisser explorer pour que les robots puissent lire les balises noindex.
		`User-agent: *\nAllow: /\n${site.indexable ? `\nSitemap: ${site.url}/sitemap-index.xml\n` : ''}`,
		{ headers: { 'Content-Type': 'text/plain; charset=utf-8' } },
	);
