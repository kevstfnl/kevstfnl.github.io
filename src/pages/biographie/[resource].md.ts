import type { APIRoute, GetStaticPaths } from 'astro';
import { site } from '@/config/site';
import { serializeBiographyMarkdown } from '@/lib/content/biography-markdown';

export const getStaticPaths = (() =>
	site.indexable ? [{ params: { resource: 'index' } }] : []) satisfies GetStaticPaths;

export const GET: APIRoute = () =>
	new Response(serializeBiographyMarkdown(), {
		headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
	});
