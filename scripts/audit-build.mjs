import assert from 'node:assert/strict';
import { readdir, readFile, access } from 'node:fs/promises';
import path from 'node:path';
import { gzipSync } from 'node:zlib';
import { parseHTML } from 'linkedom';
import { site, isIndexablePath } from '../src/config/site.ts';
import { markdownUrl, markdownText } from '../src/lib/content/markdown.ts';
import { profile } from '../src/content/shared/profile.ts';
import { legalPages } from '../src/content/legal/page.ts';

const root = path.resolve('dist');

async function walk(directory) {
	const entries = await readdir(directory, { withFileTypes: true });
	return (
		await Promise.all(
			entries.map((entry) => {
				const file = path.join(directory, entry.name);
				return entry.isDirectory() ? walk(file) : [file];
			}),
		)
	).flat();
}

function fileForUrl(url) {
	const pathname = decodeURIComponent(url.pathname);
	return path.join(root, pathname, pathname.endsWith('/') ? 'index.html' : '');
}

function assertResolvedMedia(source, label) {
	assert.doesNotMatch(
		source,
		/@custom-media\b|@media[^{};]*\(\s*--[a-z][\w-]*\s*\)/i,
		`${label} : media query personnalisée non compilée.`,
	);
}

const files = await walk(root);
const htmlFiles = files.filter((file) => file.endsWith('.html'));
assert.ok(htmlFiles.length > 0, 'Le build doit contenir au moins une page HTML.');
const titles = new Set();
const indexableUrls = [];
const expectedMarkdownFiles = new Set();
const documents = new Map();
const inlineSources = { '.css': new Set(), '.js': new Set() };

for (const file of htmlFiles) {
	const html = await readFile(file, 'utf8');
	const { document } = parseHTML(html);
	documents.set(file, document);
	for (const style of document.querySelectorAll('style'))
		inlineSources['.css'].add(style.textContent);
	for (const script of document.querySelectorAll('script:not([src])')) {
		if (script.getAttribute('type') !== 'application/ld+json')
			inlineSources['.js'].add(script.textContent);
	}
	const label = path.relative(root, file);
	for (const page of legalPages) {
		assert.ok(
			document.querySelector(`footer a[href="${page.pathname}"]`),
			`${label} : page légale inaccessible depuis le pied de page (${page.pathname}).`,
		);
	}
	// Une seule profondeur par bloc, indépendante de l’entrée au chargement.
	assert.equal(
		document.querySelectorAll('[data-scroll-reveal] [data-scroll-reveal]').length,
		0,
		`${label} : apparitions au scroll imbriquées.`,
	);
	assert.equal(
		document.querySelectorAll('[data-page-enter][data-scroll-reveal]').length,
		0,
		`${label} : entrée et scroll doivent utiliser des boîtes distinctes.`,
	);
	for (const target of document.querySelectorAll('[data-scroll-reveal]')) {
		assert.ok(
			['title', 'prose', 'content', 'panel'].includes(target.getAttribute('data-scroll-reveal')),
			`${label} : profil de mouvement inconnu.`,
		);
	}
	assert.equal(
		document.querySelectorAll(
			'[data-tab-list][data-scroll-reveal], [data-scroll-reveal] [data-tab-list]',
		).length,
		0,
		`${label} : la barre d’onglets doit conserver sa géométrie au scroll.`,
	);
	assert.equal(
		document.querySelectorAll(
			'.hero-banner [data-scroll-reveal], .announcement [data-scroll-reveal]',
		).length,
		0,
		`${label} : le hero et son bandeau doivent rester solidaires de leur surface.`,
	);
	assert.ok(gzipSync(html).length <= 30 * 1024, `${label} : HTML > 30 Kio gzip.`);
	assert.equal(document.documentElement.lang, site.language, `${label} : langue manquante.`);
	assert.equal(document.querySelectorAll('main').length, 1, `${label} : un main attendu.`);
	assert.equal(document.querySelectorAll('h1').length, 1, `${label} : un h1 attendu.`);
	const hero = document.querySelector('main .hero-banner');
	assert.ok(hero?.querySelector('h1'), `${label} : titre attendu dans le hero.`);
	assert.equal(
		hero.querySelectorAll('[data-avatar] svg').length,
		1,
		`${label} : un avatar attendu dans le hero.`,
	);
	assert.ok(
		document.querySelector('a[href="#main-content"]'),
		`${label} : lien d’évitement manquant.`,
	);
	const themeControl = document.querySelector('[data-theme-control]');
	assert.ok(
		themeControl && !themeControl.hasAttribute('hidden') && themeControl.hasAttribute('disabled'),
		`${label} : le bouton de thème doit réserver sa place avant l’initialisation.`,
	);
	const title = document.querySelector('title')?.textContent?.trim();
	assert.ok(title, `${label} : titre manquant.`);
	assert.ok(!titles.has(title), `${label} : titre dupliqué.`);
	titles.add(title);
	assert.ok(
		document.querySelector('meta[name="description"]')?.getAttribute('content')?.trim(),
		`${label} : description manquante.`,
	);
	const canonical = document.querySelector('link[rel="canonical"]')?.getAttribute('href');
	assert.ok(canonical, `${label} : canonique manquante.`);
	const url = new URL(canonical);
	assert.equal(url.origin, new URL(site.url).origin, `${label} : domaine canonique incorrect.`);
	assert.equal(fileForUrl(url), file, `${label} : la canonique ne correspond pas à la page.`);
	assert.equal(url.search + url.hash, '', `${label} : canonique avec query/hash.`);
	const robots = document.querySelector('meta[name="robots"]')?.getAttribute('content');
	assert.ok(robots, `${label} : directive robots manquante.`);
	assert.equal(
		!robots.includes('noindex'),
		isIndexablePath(url.pathname),
		`${label} : indexation incohérente.`,
	);
	if (!robots.includes('noindex')) indexableUrls.push(canonical);
	const markdownLink = document.querySelector('link[rel="alternate"][type="text/markdown"]');
	const agentIndex = document.querySelector('link[rel="describedby"]');
	if (isIndexablePath(url.pathname)) {
		assert.equal(
			markdownLink?.getAttribute('href'),
			markdownUrl(canonical),
			`${label} : version Markdown non annoncée.`,
		);
		assert.equal(
			agentIndex?.getAttribute('href'),
			'/llms.txt',
			`${label} : index d’agents non annoncé.`,
		);
		const markdownFile = fileForUrl(new URL(markdownUrl(canonical)));
		expectedMarkdownFiles.add(markdownFile);
		const markdown = await readFile(markdownFile, 'utf8');
		assert.ok(
			markdown.includes(`Source : ${canonical}`),
			`${label} : source Markdown incohérente.`,
		);
		assert.ok(
			markdown.includes(`# ${markdownText(document.querySelector('h1').textContent.trim())}`),
			`${label} : titre Markdown incohérent.`,
		);
	} else {
		assert.ok(
			!markdownLink && !agentIndex,
			`${label} : découverte d’agents sur une page non indexable.`,
		);
	}
	assert.equal(
		document.querySelector('meta[property="og:url"]')?.getAttribute('content'),
		canonical,
	);
	const ids = [...document.querySelectorAll('[id]')].map((node) => node.id);
	assert.equal(new Set(ids).size, ids.length, `${label} : identifiant HTML dupliqué.`);
	const structuredData = document.querySelectorAll('script[type="application/ld+json"]');
	assert.ok(structuredData.length, `${label} : JSON-LD manquant.`);
	for (const script of structuredData) {
		const graph = JSON.parse(script.textContent)['@graph'];
		const article = graph.find((node) => node['@type'] === 'BlogPosting');
		if (article) {
			assert.equal(
				document.querySelector('a[rel="author"]')?.textContent.trim(),
				profile.name,
				`${label} : auteur non visible.`,
			);
			const dates = [...document.querySelectorAll('time[datetime]')].map((time) =>
				time.getAttribute('datetime'),
			);
			assert.ok(dates.includes(article.datePublished), `${label} : publication non visible.`);
			assert.ok(dates.includes(article.dateModified), `${label} : mise à jour non visible.`);
		}
	}
	for (const image of document.querySelectorAll('img')) {
		assert.ok(image.hasAttribute('alt'), `${label} : image sans alternative.`);
		assert.ok(
			Number(image.getAttribute('width')) > 0 && Number(image.getAttribute('height')) > 0,
			`${label} : dimensions d’image manquantes.`,
		);
	}
	const socialImage = document.querySelector('meta[property="og:image"]')?.getAttribute('content');
	assert.ok(socialImage, `${label} : image de partage manquante.`);
	const imageUrl = new URL(socialImage);
	if (imageUrl.origin === url.origin) await access(fileForUrl(imageUrl));
	for (const [property, name, expected] of [
		['og:title', 'twitter:title', title],
		[
			'og:description',
			'twitter:description',
			document.querySelector('meta[name="description"]').content,
		],
		['og:image', 'twitter:image', socialImage],
		['og:image:alt', 'twitter:image:alt', undefined],
	]) {
		const value = document.querySelector(`meta[property="${property}"]`)?.getAttribute('content');
		assert.ok(value?.trim(), `${label} : ${property} manquant.`);
		if (expected !== undefined) assert.equal(value, expected, `${label} : ${property} incohérent.`);
		assert.equal(
			document.querySelector(`meta[name="${name}"]`)?.getAttribute('content'),
			value,
			`${label} : ${name} incohérent.`,
		);
	}
	for (const dimension of ['width', 'height']) {
		assert.ok(
			Number(
				document.querySelector(`meta[property="og:image:${dimension}"]`)?.getAttribute('content'),
			) > 0,
			`${label} : dimension sociale ${dimension} manquante.`,
		);
	}
	if (imageUrl.origin === url.origin && imageUrl.pathname.endsWith('.png')) {
		const image = await readFile(fileForUrl(imageUrl));
		assert.equal(
			image.subarray(0, 8).toString('hex'),
			'89504e470d0a1a0a',
			`${label} : PNG social invalide.`,
		);
		for (const [dimension, offset] of [
			['width', 16],
			['height', 20],
		]) {
			assert.equal(
				image.readUInt32BE(offset),
				Number(
					document.querySelector(`meta[property="og:image:${dimension}"]`).getAttribute('content'),
				),
				`${label} : dimension sociale ${dimension} différente du fichier.`,
			);
		}
	}
}

for (const [file, document] of documents) {
	const canonical = document.querySelector('link[rel="canonical"]').getAttribute('href');
	for (const node of document.querySelectorAll(
		'a[href], link[href], script[src], img[src], source[src]',
	)) {
		const href = node.getAttribute('href') ?? node.getAttribute('src');
		const url = new URL(href, canonical);
		if (url.origin !== new URL(site.url).origin) continue;
		const target = fileForUrl(url);
		await access(target).catch(() => {
			throw new Error(`${path.relative(root, file)} : cible interne absente (${href}).`);
		});
		if (url.hash && documents.has(target)) {
			assert.ok(
				documents.get(target).getElementById(decodeURIComponent(url.hash.slice(1))),
				`${href} : ancre introuvable.`,
			);
		}
	}
}

for (const [extension, limit] of [
	['.js', 30],
	['.css', 20],
]) {
	let bytes = 0;
	for (const source of inlineSources[extension]) {
		if (extension === '.css') assertResolvedMedia(source, 'CSS inline');
		bytes += gzipSync(source).length;
	}
	for (const file of files.filter((file) => file.endsWith(extension))) {
		const source = await readFile(file, 'utf8');
		if (extension === '.css') assertResolvedMedia(source, path.relative(root, file));
		bytes += gzipSync(source).length;
	}
	assert.ok(
		bytes <= limit * 1024,
		`${extension} : ${bytes} octets gzip > ${limit} Kio pour l’ensemble du build.`,
	);
	console.log(`${extension} : ${bytes} octets gzip / ${limit} Kio autorisés`);
}

const robots = await readFile(path.join(root, 'robots.txt'), 'utf8');
assert.ok(robots.includes('Allow: /'), 'robots.txt doit permettre la lecture des noindex.');
assert.deepEqual(
	new Set(files.filter((file) => file.endsWith('.md'))),
	expectedMarkdownFiles,
	'Les versions Markdown doivent correspondre exactement aux pages indexables.',
);
const agentIndexFile = path.join(root, 'llms.txt');
if (site.indexable) {
	const agentIndex = await readFile(agentIndexFile, 'utf8');
	for (const url of indexableUrls) {
		assert.ok(agentIndex.includes(`(${markdownUrl(url)})`), `${url} absente de l’index d’agents.`);
	}
	for (const match of agentIndex.matchAll(/\]\((https?:\/\/[^)]+)\)/g)) {
		const url = new URL(match[1]);
		assert.equal(url.origin, new URL(site.url).origin, 'Index d’agents : domaine inattendu.');
		await access(fileForUrl(url));
	}
} else {
	assert.ok(
		!files.includes(agentIndexFile),
		'Le site provisoire ne doit pas exposer d’index d’agents.',
	);
}
const sitemapFiles = files.filter((file) => /sitemap.*\.xml$/.test(file));
if (site.indexable) {
	assert.ok(robots.includes(`Sitemap: ${site.url}/sitemap-index.xml`));
	const sitemap = (await Promise.all(sitemapFiles.map((file) => readFile(file, 'utf8')))).join('');
	for (const url of indexableUrls)
		assert.ok(sitemap.includes(`<loc>${url}</loc>`), `${url} absente du sitemap.`);
	assert.ok(!sitemap.includes(`${site.url}/404`), 'La 404 ne doit pas figurer dans le sitemap.');
} else {
	assert.equal(sitemapFiles.length, 0, 'Le site provisoire ne doit pas annoncer de sitemap.');
	assert.ok(!robots.includes('Sitemap:'), 'Sitemap annoncé alors que l’indexation est désactivée.');
}
console.log(
	`${htmlFiles.length} pages vérifiées : SEO/GEO, liens locaux, structure accessible et budgets.`,
);
