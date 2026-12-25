import assert from 'node:assert/strict';
import test from 'node:test';
import { isPublished } from '../src/lib/content/publication.ts';
import { entryPath } from '../src/lib/content/entry-path.ts';

const now = new Date('2026-01-15T12:00:00Z');

test('les brouillons, dates futures et dates invalides ne sont jamais publiés', () => {
	assert.equal(isPublished({ draft: true, publishedAt: new Date('2026-01-01') }, now), false);
	assert.equal(isPublished({ draft: false, publishedAt: new Date('2027-01-01') }, now), false);
	assert.equal(isPublished({ draft: false, publishedAt: new Date('invalid') }, now), false);
	assert.equal(isPublished({ draft: false, publishedAt: now }, now), true);
});

test('les URL éditoriales sont stables et les identifiants ambigus sont refusés', () => {
	assert.equal(entryPath('articles', 'mon-article'), '/blog/mon-article/');
	assert.equal(entryPath('projects', 'mon-projet'), '/projets/mon-projet/');
	for (const id of ['../secret', 'Deux Mots', '', 'dossier/article']) {
		assert.throws(() => entryPath('articles', id));
	}
});
