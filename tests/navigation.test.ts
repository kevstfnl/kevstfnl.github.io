import assert from 'node:assert/strict';
import test from 'node:test';
import { currentNavigationIndex } from '../src/lib/navigation/current-link.ts';

const links = [
	{ href: '/' },
	{ href: '/biographie/' },
	{ href: '/#projets' },
	{ href: 'mailto:contact@example.com' },
];

test('la navigation distingue la page courante et une ancre de cette page', () => {
	assert.equal(currentNavigationIndex(links, '/'), 0);
	assert.equal(currentNavigationIndex(links, '/biographie/'), 1);
	assert.equal(currentNavigationIndex(links, '/', '#projets'), 2);
	assert.equal(currentNavigationIndex(links, '/', '#parcours'), 0);
	assert.equal(currentNavigationIndex(links, '/biographie/', '#projets'), 1);
	assert.equal(currentNavigationIndex(links, '/404/'), -1);
	assert.equal(currentNavigationIndex([], '/'), -1);
});
