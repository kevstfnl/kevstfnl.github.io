import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { cp, lstat, mkdir, mkdtemp, readFile, rm, symlink, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { promisify } from 'node:util';

const execute = promisify(execFile);

async function writeFixture(root: string, file: string) {
	const destination = path.join(root, file);
	await mkdir(path.dirname(destination), { recursive: true });
	await writeFile(destination, 'à conserver');
}

async function copyCleaner(root: string) {
	await mkdir(path.join(root, 'scripts'), { recursive: true });
	await cp(new URL('../scripts/clean.mjs', import.meta.url), path.join(root, 'scripts/clean.mjs'));
	return path.join(root, 'scripts/clean.mjs');
}

test('le nettoyage est limité au projet et préserve contenus, visuels et dépendances', async () => {
	const directory = await mkdtemp(path.join(tmpdir(), 'portfolio-clean-test-'));
	const root = path.join(directory, 'project');
	const elsewhere = path.join(directory, 'elsewhere');
	try {
		const script = await copyCleaner(root);
		const generated = [
			'dist/index.html',
			'.astro/types.d.ts',
			'.lighthouseci/report.json',
			'reports/share-preview/preview.html',
			'coverage/index.html',
			'node_modules/.astro/assets/image.png',
			'node_modules/.cache/eslint',
			'node_modules/.vite/deps/module.js',
			'node_modules/.vite-temp/config.mjs',
		];
		const preserved = [
			'src/content/page.ts',
			'public/social/home.png',
			'public/favicon.svg',
			'public/apple-touch-icon.png',
			'node_modules/astro/package.json',
			'package.json',
			'pnpm-lock.yaml',
			'.env',
			'.git/config',
			'.agents/config',
			'.codex/config',
			'.aws/config',
		];
		for (const file of [...generated, ...preserved]) await writeFixture(root, file);
		await writeFixture(elsewhere, 'dist/index.html');
		for (let run = 0; run < 2; run++) {
			await execute(process.execPath, [script], { cwd: elsewhere });
			for (const file of generated) {
				await assert.rejects(lstat(path.join(root, file)), { code: 'ENOENT' });
			}
			for (const file of preserved) {
				assert.equal(await readFile(path.join(root, file), 'utf8'), 'à conserver');
			}
			assert.equal(await readFile(path.join(elsewhere, 'dist/index.html'), 'utf8'), 'à conserver');
		}
	} finally {
		await rm(directory, { recursive: true, force: true });
	}
});

test('le nettoyage ne suit pas les liens vers des rapports ou des dépendances partagés', async () => {
	const directory = await mkdtemp(path.join(tmpdir(), 'portfolio-clean-links-test-'));
	const root = path.join(directory, 'project');
	const shared = path.join(directory, 'shared');
	try {
		const script = await copyCleaner(root);
		await writeFixture(shared, 'reports/report.json');
		await writeFixture(shared, 'dependencies/.cache/eslint');
		await symlink(path.join(shared, 'reports'), path.join(root, 'reports'), 'junction');
		await symlink(path.join(shared, 'dependencies'), path.join(root, 'node_modules'), 'junction');
		await execute(process.execPath, [script], { cwd: root });
		await assert.rejects(lstat(path.join(root, 'reports')), { code: 'ENOENT' });
		assert.equal(await readFile(path.join(shared, 'reports/report.json'), 'utf8'), 'à conserver');
		assert.equal(
			await readFile(path.join(shared, 'dependencies/.cache/eslint'), 'utf8'),
			'à conserver',
		);
		assert.ok((await lstat(path.join(root, 'node_modules'))).isSymbolicLink());
	} finally {
		await rm(directory, { recursive: true, force: true });
	}
});
