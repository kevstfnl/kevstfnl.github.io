import type { GetStaticPaths, InferGetStaticPropsType, APIContext } from 'astro';
import { site } from '@/config/site';
import { getPublishedEntries } from '@/lib/content/queries';
import { serializeEntryMarkdown } from '@/lib/content/markdown';

export const getStaticPaths = (async () => {
	if (!site.indexable) return [];
	return (await getPublishedEntries('articles')).map((entry) => ({
		params: { id: entry.id },
		props: { entry },
	}));
}) satisfies GetStaticPaths;

type Props = InferGetStaticPropsType<typeof getStaticPaths>;

export const GET = ({ props: { entry } }: APIContext<Props>) =>
	new Response(serializeEntryMarkdown(entry, 'articles'), {
		headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
	});
