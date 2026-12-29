import type { APIRoute, GetStaticPaths } from 'astro';
import { site } from '@/config/site';
import { getPublishedEntries } from '@/lib/content/queries';
import { serializeLlmsIndex } from '@/lib/content/markdown';

export const getStaticPaths = (() =>
	site.indexable ? [{ params: { resource: 'llms' } }] : []) satisfies GetStaticPaths;

export const GET: APIRoute = async () => {
	const [articles, projects] = await Promise.all([
		getPublishedEntries('articles'),
		getPublishedEntries('projects'),
	]);
	return new Response(serializeLlmsIndex(articles, projects), {
		headers: { 'Content-Type': 'text/plain; charset=utf-8' },
	});
};
