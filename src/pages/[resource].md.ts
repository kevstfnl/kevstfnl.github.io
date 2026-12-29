import type { APIRoute, GetStaticPaths } from 'astro';
import { site } from '@/config/site';
import { getFeaturedProjects } from '@/lib/content/queries';
import { serializeHomeMarkdown } from '@/lib/content/home-markdown';

// Le paramètre permet d’omettre entièrement le fichier pendant la préparation.
export const getStaticPaths = (() =>
	site.indexable ? [{ params: { resource: 'index' } }] : []) satisfies GetStaticPaths;

export const GET: APIRoute = async () =>
	new Response(serializeHomeMarkdown(await getFeaturedProjects()), {
		headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
	});
