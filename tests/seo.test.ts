import assert from 'node:assert/strict';
import test from 'node:test';
import { site, isIndexablePath } from '../src/config/site.ts';
import { buildMetadata, canonicalUrl } from '../src/lib/seo/metadata.ts';
import { buildStructuredData, serializeStructuredData } from '../src/lib/seo/structured-data.ts';
import { profile } from '../src/content/shared/profile.ts';

test('les canoniques gardent le domaine public et retirent les paramètres de suivi', () => {
	assert.equal(canonicalUrl('/blog/bonjour?utm_source=test#titre'), `${site.url}/blog/bonjour/`);
	assert.equal(canonicalUrl('/404.html'), `${site.url}/404.html`);
	assert.equal(canonicalUrl('/404/'), `${site.url}/404.html`);
});

test('la 404 reste exclue quand le site est ouvert à l’indexation', () => {
	const previous = site.indexable;
	try {
		site.indexable = true;
		assert.equal(isIndexablePath('/'), true);
		assert.equal(isIndexablePath('/404.html'), false);
		assert.equal(isIndexablePath('/404/'), false);
		site.indexable = false;
		assert.equal(isIndexablePath('/'), false);
	} finally {
		site.indexable = previous;
	}
});

test('les données structurées éditoriales résistent à une fermeture de script', () => {
	const title = '</script><img src=x onerror=alert(1)>';
	const page = buildMetadata(
		{
			title,
			description: 'Une description éditoriale.',
			article: { publishedAt: new Date('2026-01-01') },
		},
		'/blog/test/',
	);
	const graph = buildStructuredData(page);
	const serialized = serializeStructuredData(graph);
	assert.ok(!serialized.includes('<'));
	assert.deepEqual(JSON.parse(serialized), graph);
	assert.equal(
		graph['@graph'].find((node) => node['@type'] === 'BlogPosting')?.datePublished,
		'2026-01-01T00:00:00.000Z',
	);
});

test('les pages et articles partagent une identité d’auteur stable et une langue explicite', () => {
	const graph = buildStructuredData(
		buildMetadata(
			{
				title: 'Un article vérifiable',
				description: 'Une description éditoriale.',
				article: { publishedAt: new Date('2026-01-01') },
			},
			'/blog/verifiable/',
		),
	)['@graph'];
	const person = graph.find((node) => node['@type'] === 'Person');
	const page = graph.find((node) => node['@type'] === 'WebPage');
	const article = graph.find((node) => node['@type'] === 'BlogPosting');
	assert.ok(person && page && article);
	assert.equal(person.name, profile.name);
	assert.deepEqual(page.author, { '@id': person['@id'] });
	assert.deepEqual(article.author, page.author);
	assert.deepEqual(page.mainEntity, { '@id': article['@id'] });
	assert.deepEqual(article.mainEntityOfPage, { '@id': page['@id'] });
	assert.equal(article.inLanguage, site.language);
});
