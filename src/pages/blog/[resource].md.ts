import type { APIRoute, GetStaticPaths } from 'astro';
import { site } from '@/config/site';
import { getPublishedEntries } from '@/lib/content/queries';
import { serializeCollectionMarkdown } from '@/lib/content/collection-markdown';

export const getStaticPaths = (() =>
	site.indexable ? [{ params: { resource: 'index' } }] : []) satisfies GetStaticPaths;

export const GET: APIRoute = async () =>
	new Response(serializeCollectionMarkdown('articles', await getPublishedEntries('articles')), {
		headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
	});
