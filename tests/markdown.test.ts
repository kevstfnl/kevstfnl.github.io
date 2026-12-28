import assert from 'node:assert/strict';
import test from 'node:test';
import type { CollectionEntry } from 'astro:content';
import { profile } from '../src/data/profile.ts';
import { home } from '../src/data/home.ts';
import { education } from '../src/data/education.ts';
import { expertise } from '../src/data/expertise.ts';
import { site } from '../src/config/site.ts';
import {
	markdownUrl,
	serializeEntryMarkdown,
	serializeLlmsIndex,
} from '../src/lib/content/markdown.ts';
import { serializeHomeMarkdown } from '../src/lib/content/home-markdown.ts';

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
