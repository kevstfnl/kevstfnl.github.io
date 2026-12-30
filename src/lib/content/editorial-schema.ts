import type { SchemaContext } from 'astro:content';
import { z } from 'astro/zod';
import { articleIconNames } from './article-icon';

export function editorialSchema({ image }: SchemaContext) {
	return z
		.object({
			title: z.string().trim().min(1).max(100),
			description: z.string().trim().min(30).max(180),
			publishedAt: z.coerce.date(),
			updatedAt: z.coerce.date().optional(),
			draft: z.boolean().default(true),
			tags: z.array(z.string().trim().min(1)).default([]),
			icon: z.enum(articleIconNames).optional(),
			cover: z
				.object({
					src: image(),
					alt: z.string().trim().min(1),
				})
				.optional(),
		})
		.refine(({ publishedAt, updatedAt }) => !updatedAt || updatedAt >= publishedAt, {
			message: 'updatedAt doit être postérieure ou égale à publishedAt.',
			path: ['updatedAt'],
		});
}
