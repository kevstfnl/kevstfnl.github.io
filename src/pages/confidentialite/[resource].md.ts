import type { APIRoute, GetStaticPaths } from 'astro';
import { site } from '@/config/site';
import { privacyPolicy } from '@/content/legal/page';
import { serializeLegalMarkdown } from '@/lib/content/legal-markdown';

export const getStaticPaths = (() =>
	site.indexable ? [{ params: { resource: 'index' } }] : []) satisfies GetStaticPaths;

export const GET: APIRoute = () =>
	new Response(serializeLegalMarkdown(privacyPolicy), {
		headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
	});
