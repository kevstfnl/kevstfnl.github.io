import { lstat, rm } from 'node:fs/promises';

const root = new URL('../', import.meta.url);
const targets = [
	'dist',
	'.astro',
	'.lighthouseci',
	'reports',
	'coverage',
	'node_modules/.astro',
	'node_modules/.cache',
	'node_modules/.vite',
	'node_modules/.vite-temp',
];

const dependencies = await lstat(new URL('node_modules', root)).catch((error) => {
	if (error.code !== 'ENOENT') throw error;
	return undefined;
});

for (const target of targets) {
	// Un node_modules partagé ne doit pas faire supprimer des caches hors du projet.
	if (target.startsWith('node_modules/') && dependencies?.isSymbolicLink()) continue;
	await rm(new URL(target, root), { recursive: true, force: true, maxRetries: 3 });
}

console.log('Builds, rapports et caches locaux nettoyés.');
