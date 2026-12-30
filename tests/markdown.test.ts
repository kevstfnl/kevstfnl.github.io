import assert from 'node:assert/strict';
import test from 'node:test';
import type { CollectionEntry } from 'astro:content';
import { profile } from '../src/content/shared/profile.ts';
import { home } from '../src/content/home/page.ts';
import { education } from '../src/content/home/education.ts';
import { expertise } from '../src/content/home/expertise.ts';
import { site } from '../src/config/site.ts';
import {
	markdownUrl,
	serializeEntryMarkdown,
	serializeLlmsIndex,
} from '../src/lib/content/markdown.ts';
import { serializeHomeMarkdown } from '../src/lib/content/home-markdown.ts';
import { serializeBiographyMarkdown } from '../src/lib/content/biography-markdown.ts';
import { biography } from '../src/content/biography/page.ts';
import { blog } from '../src/content/blog/page.ts';
import { projectsPage } from '../src/content/projects/page.ts';
import { serializeCollectionMarkdown } from '../src/lib/content/collection-markdown.ts';
import { legalPages } from '../src/content/legal/page.ts';
import { serializeLegalMarkdown } from '../src/lib/content/legal-markdown.ts';

const project: CollectionEntry<'projects'> = {
	id: 'projet-verifiable',
	collection: 'projects',
	data: {
		title: 'Un projet [documenté]',
		description: 'Une description issue du même contenu que la page HTML.',
		publishedAt: new Date('2026-01-01T10:00:00Z'),
		draft: false,
		tags: ['TypeScript'],
	},
	body: '## Résultats\n\nUne mesure expliquée avec sa source.\n\n```ts\nconst value = 1;\n```',
};

test('les versions Markdown gardent la canonique HTML, le corps et les vraies dates', () => {
	const markdown = serializeEntryMarkdown(project, 'projects');
	assert.ok(markdown.includes(`# Un projet \\[documenté\\]`));
	assert.ok(markdown.includes(`Source : ${site.url}/projets/${project.id}/`));
	assert.ok(markdown.includes(`Auteur : [${profile.name}](${site.url}/)`));
	assert.ok(markdown.includes(project.data.publishedAt.toISOString()));
	assert.ok(markdown.endsWith(`${project.body}\n`));
	assert.ok(!markdown.includes('Mis à jour le'));
	const updatedAt = new Date('2026-02-01T10:00:00Z');
	assert.ok(
		serializeEntryMarkdown(
			{
				...project,
				data: { ...project.data, updatedAt },
			},
			'projects',
		).includes(`Mis à jour le : ${updatedAt.toISOString()}`),
	);
});

test('les URL Markdown sont absolues et débarrassées du suivi', () => {
	assert.equal(markdownUrl('/'), `${site.url}/index.md`);
	assert.equal(
		markdownUrl('/blog/article?utm_source=agent#titre'),
		`${site.url}/blog/article/index.md`,
	);
});

test('les pages légales Markdown conservent les informations et les contacts du HTML', () => {
	for (const page of legalPages) {
		const markdown = serializeLegalMarkdown(page);
		assert.ok(markdown.startsWith(`# ${page.title}\n`));
		assert.ok(markdown.includes(`Source : ${site.url}${page.pathname}`));
		for (const section of page.sections) {
			assert.ok(markdown.includes(`## ${section.title}`));
			for (const paragraph of section.paragraphs) assert.ok(markdown.includes(paragraph));
			for (const link of section.links ?? []) {
				assert.ok(markdown.includes(new URL(link.href, site.url).href));
			}
		}
		assert.ok(serializeLlmsIndex([], []).includes(`(${site.url}${page.pathname}index.md)`));
	}
});

test('l’index d’agents reste navigable avec ou sans contenu éditorial', () => {
	const empty = serializeLlmsIndex([], []);
	assert.ok(empty.includes(`(${site.url}/index.md)`));
	assert.ok(!empty.includes('## Articles'));
	assert.ok(!empty.includes('## Projets'));
	const index = serializeLlmsIndex([], [project]);
	assert.ok(
		index.includes(`[Un projet \\[documenté\\]](${site.url}/projets/${project.id}/index.md)`),
	);
	assert.ok(index.includes(project.data.description));
	assert.ok(!index.includes(project.body ?? ''));
});

test('l’accueil Markdown reprend les données visibles sans inventer de projet', () => {
	const empty = serializeHomeMarkdown([]);
	for (const text of [
		home.introduction,
		home.projects.emptyMessage,
		education.description,
		...education.entries.flatMap((entry) => [entry.title, entry.description]),
		...expertise.steps.flatMap((step) => [step.title, step.description]),
		...expertise.languageGroups.flatMap((group) => group.items),
		...expertise.toolGroups.flatMap((group) => group.items),
	])
		assert.ok(empty.includes(text), text);
	assert.ok(empty.includes(`mailto:${profile.email}`));
	const populated = serializeHomeMarkdown([project]);
	assert.ok(!populated.includes(home.projects.emptyMessage));
	assert.ok(populated.includes(`(${site.url}/projets/${project.id}/)`));
	assert.ok(populated.includes(project.data.description));
});

test('la biographie Markdown conserve tout le récit et reste liée à sa page HTML', () => {
	const markdown = serializeBiographyMarkdown();
	assert.ok(markdown.startsWith(`# ${biography.title}\n`));
	assert.ok(markdown.includes(`Source : ${site.url}/biographie/`));
	assert.ok(markdown.includes(biography.description));
	for (const section of biography.sections) {
		assert.ok(markdown.includes(`## ${section.title}`));
		for (const block of section.blocks) {
			if ('title' in block && block.title) assert.ok(markdown.includes(`### ${block.title}`));
			for (const paragraph of block.paragraphs) assert.ok(markdown.includes(paragraph));
		}
	}
	assert.ok(serializeLlmsIndex([], []).includes(`(${site.url}/biographie/index.md)`));
	assert.ok(!markdown.includes('Publié le'));
	assert.ok(!markdown.includes('Mis à jour le'));
});

test('les index Markdown décrivent l’état vide et gardent les liens des futures publications', () => {
	for (const [collection, page, pathname] of [
		['articles', blog, '/blog/'],
		['projects', projectsPage, '/projets/'],
	] as const) {
		const empty = serializeCollectionMarkdown(collection, []);
		assert.ok(empty.startsWith(`# ${page.title}\n`));
		assert.ok(empty.includes(`Source : ${site.url}${pathname}`));
		assert.ok(empty.includes(page.emptyState.title));
		assert.ok(empty.includes(page.emptyState.description));
		assert.ok(empty.includes(new URL(page.emptyState.href, site.url).href));
		assert.ok(serializeLlmsIndex([], []).includes(`(${site.url}${pathname}index.md)`));
	}
	const populated = serializeCollectionMarkdown('projects', [project]);
	assert.ok(!populated.includes(projectsPage.emptyState.title));
	assert.ok(populated.includes(`[Un projet \\[documenté\\]](${site.url}/projets/${project.id}/)`));
	assert.ok(populated.includes(project.data.description));
	assert.ok(!populated.includes(project.body ?? ''));
	assert.ok(populated.includes('TypeScript'));
	const article: CollectionEntry<'articles'> = { ...project, collection: 'articles' };
	const articles = serializeCollectionMarkdown('articles', [article]);
	assert.ok(articles.includes(`(${site.url}/blog/${article.id}/)`));
	assert.ok(articles.includes(article.data.publishedAt.toISOString()));
});
