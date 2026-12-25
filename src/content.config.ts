import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { editorialSchema } from '@/lib/content/editorial-schema';

const articles = defineCollection({
	loader: glob({ pattern: '*.md', base: './src/content/articles' }),
	schema: editorialSchema,
});

const projects = defineCollection({
	loader: glob({ pattern: '*.md', base: './src/content/projects' }),
	schema: editorialSchema,
});

export const collections = { articles, projects };
