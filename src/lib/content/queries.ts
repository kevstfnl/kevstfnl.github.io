import { getCollection, type CollectionKey } from 'astro:content';
import { isPublished } from './publication';

export async function getPublishedEntries<C extends CollectionKey>(collection: C) {
	const now = new Date();
	const entries = await getCollection(collection);
	return entries
		.filter(({ data }) => isPublished(data, now))
		.sort((a, b) => b.data.publishedAt.getTime() - a.data.publishedAt.getTime());
}

export async function getFeaturedProjects() {
	return (await getPublishedEntries('projects')).slice(0, 2);
}
