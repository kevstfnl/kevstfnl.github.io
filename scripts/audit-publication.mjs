import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { cp, mkdir, mkdtemp, readFile, rm, symlink, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseHTML } from 'linkedom';

const root = fileURLToPath(new URL('../', import.meta.url));
const temporaryRoot = await mkdtemp(path.join(tmpdir(), 'portfolio-publication-'));
const require = createRequire(import.meta.url);
const astroCli = path.join(path.dirname(require.resolve('astro/package.json')), 'bin/astro.mjs');

function run(script, args = []) {
	const result = spawnSync(process.execPath, [script, ...args], {
		cwd: temporaryRoot,
		stdio: 'inherit',
		env: { ...process.env, ASTRO_TELEMETRY_DISABLED: '1' },
	});
	if (result.error) throw result.error;
	assert.equal(result.status, 0, `Échec du contrôle de publication : ${script}.`);
}

try {
	for (const file of ['src', 'public', 'astro.config.mjs', 'tsconfig.json', 'package.json']) {
		await cp(path.join(root, file), path.join(temporaryRoot, file), { recursive: true });
	}
	await mkdir(path.join(temporaryRoot, 'scripts'));
	await cp(
		path.join(root, 'scripts/audit-build.mjs'),
		path.join(temporaryRoot, 'scripts/audit-build.mjs'),
	);
	await symlink(
		path.join(root, 'node_modules'),
		path.join(temporaryRoot, 'node_modules'),
		'junction',
	);

	const configPath = path.join(temporaryRoot, 'src/config/site.ts');
	const config = await readFile(configPath, 'utf8');
	assert.match(config, /\bindexable: (?:false|true),/);
	await writeFile(configPath, config.replace(/\bindexable: (?:false|true),/, 'indexable: true,'));

	// Ces contenus ne sortent jamais du répertoire temporaire, supprimé en fin de contrôle.
	for (const [collection, title, hasCover] of [
		['articles', 'Article de contrôle de publication', true],
		['projects', 'Projet de contrôle de publication', true],
		['articles', 'Article de contrôle sans couverture', false],
	]) {
		const id = hasCover ? 'audit-publication' : 'audit-publication-no-cover';
		await writeFile(
			path.join(temporaryRoot, `src/content/${collection}/${id}.md`),
			[
				'---',
				`title: ${title}`,
				'description: Entrée technique temporaire réservée au contrôle des gabarits éditoriaux.',
				'publishedAt: 2000-01-01T23:30:00Z',
				'updatedAt: 2000-07-01T22:30:00Z',
				'draft: false',
				'tags: [Astro, TypeScript]',
				'icon: panels-top-left',
				...(hasCover
					? [
							'cover:',
							'  src: ../../assets/images/avatar-preview.png',
							'  alt: Avatar illustré utilisé pour le contrôle temporaire',
						]
					: []),
				'---',
				'',
				'## Vérification du gabarit',
				'',
				'Contenu de test local, sans publication dans le véritable portfolio.',
				'',
			].join('\n'),
			{ flag: 'wx' },
		);
	}

	run(astroCli, ['build']);
	run(path.join(temporaryRoot, 'scripts/audit-build.mjs'));

	const documents = await Promise.all(
		['blog/index.html', 'blog/audit-publication/index.html'].map(async (file) => {
			const html = await readFile(path.join(temporaryRoot, 'dist', file), 'utf8');
			return parseHTML(html).document;
		}),
	);
	for (const document of documents) {
		assert.equal(
			document.querySelector('time[datetime="2000-01-01T23:30:00.000Z"]')?.textContent,
			'2 janvier 2000',
			'La liste et l’article doivent afficher la même date française.',
		);
	}
	const [listing, article] = documents;
	const fallbackCard = listing
		.querySelector('a[href="/blog/audit-publication-no-cover/"]')
		?.closest('article');
	assert.ok(
		fallbackCard?.querySelector('[aria-hidden="true"] svg.lucide-panels-top-left'),
		'La carte sans couverture doit afficher son icône éditoriale décorative.',
	);
	const coveredCard = listing
		.querySelector('a[href="/blog/audit-publication/"]')
		?.closest('article');
	assert.ok(coveredCard?.querySelector('.preview img'), 'La couverture reste prioritaire.');
	assert.equal(coveredCard?.querySelector('.icon-preview'), null);
	assert.ok(article.querySelector('.hero-banner .avatar'), 'Le hero garde son avatar.');
	assert.equal(article.querySelector('.hero-banner img'), null);
	assert.equal(article.querySelectorAll('a.button[href="/blog/"]').length, 2);
	assert.ok(article.querySelector('#contact a[href^="mailto:"]'), 'La fiche affiche le contact.');
	console.log(
		'Publication vérifiée : fiches, couvertures et icônes, retours, contact, sitemap et Markdown.',
	);
} finally {
	await rm(temporaryRoot, { recursive: true, force: true });
}
