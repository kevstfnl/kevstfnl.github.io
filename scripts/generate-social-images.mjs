import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { mkdtemp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { transform, Features } from 'lightningcss';
import { socialPages, socialImageSize } from '../src/content/shared/social-pages.ts';
import { renderSocialImage } from './templates/social-image.mjs';

// Composition et identité du portfolio ; méthode de revue : unslop de
// Damir Sokolovsky (@heydamir), https://heydamir.design/unslop, CC BY 4.0.
const sectionTab = await readFile('src/components/section-tab/SectionTab.astro', 'utf8');
const tabShape = sectionTab.match(/<svg\b[\s\S]*?<\/svg>/)?.[0];
if (!tabShape) throw new Error('Le dessin de l’encoche de section est introuvable.');
const standaloneTokens = (css) => css.replace(/^@import[^;]+;\s*/gm, '');
const tokenFiles = ['media', 'colors', 'layout', 'typography'];
const tokens = (
	await Promise.all(tokenFiles.map((name) => readFile(`src/styles/tokens/${name}.css`, 'utf8')))
)
	.map(standaloneTokens)
	.join('\n');
const assets = {
	tokens: transform({
		filename: 'social-tokens.css',
		code: Buffer.from(tokens),
		drafts: { customMedia: true },
		include: Features.CustomMediaQueries,
	}).code.toString(),
	font: (await readFile('src/assets/fonts/nunito-sans-latin-400-normal.woff2')).toString('base64'),
	boldFont: (await readFile('src/assets/fonts/nunito-sans-latin-700-normal.woff2')).toString(
		'base64',
	),
	avatar: (await readFile('public/favicon.svg')).toString('base64'),
	tabShape,
};
const directory = await mkdtemp(path.join(tmpdir(), 'portfolio-social-'));
const chrome = spawn(
	process.env.CHROME_PATH || 'google-chrome',
	[
		'--headless',
		'--disable-dev-shm-usage',
		'--remote-debugging-port=0',
		`--user-data-dir=${directory}`,
		'about:blank',
	],
	{ stdio: ['ignore', 'ignore', 'pipe'] },
);
let socket;
try {
	const endpoint = await new Promise((resolve, reject) => {
		const timer = setTimeout(() => reject(new Error('Chromium ne répond pas.')), 20000);
		chrome.once('error', (error) => {
			clearTimeout(timer);
			reject(error);
		});
		chrome.once('exit', (code) => {
			clearTimeout(timer);
			reject(new Error(`Chromium arrêté (${code}).`));
		});
		chrome.stderr.on('data', (data) => {
			const match = data.toString().match(/DevTools listening on (ws:\/\/[^\s]+)/);
			if (match) {
				clearTimeout(timer);
				resolve(match[1]);
			}
		});
	});
	socket = new WebSocket(endpoint);
	await once(socket, 'open');
	const pending = new Map();
	let nextId = 0;
	socket.addEventListener('message', (event) => {
		const message = JSON.parse(event.data);
		const request = pending.get(message.id);
		if (!request) return;
		pending.delete(message.id);
		if (message.error) request.reject(new Error(message.error.message));
		else request.resolve(message.result);
	});
	function command(method, params = {}, sessionId) {
		return new Promise((resolve, reject) => {
			const id = ++nextId;
			pending.set(id, { resolve, reject });
			socket.send(JSON.stringify({ id, method, params, sessionId }));
		});
	}
	const { targetId } = await command('Target.createTarget', { url: 'about:blank' });
	const { sessionId } = await command('Target.attachToTarget', { targetId, flatten: true });
	await command('Page.enable', {}, sessionId);
	await command(
		'Emulation.setDeviceMetricsOverride',
		{ ...socialImageSize, deviceScaleFactor: 1, mobile: false },
		sessionId,
	);
	const { frameTree } = await command('Page.getFrameTree', {}, sessionId);
	for (const page of socialPages) {
		await command(
			'Page.setDocumentContent',
			{ frameId: frameTree.frame.id, html: renderSocialImage(page, assets) },
			sessionId,
		);
		const ready = await command(
			'Runtime.evaluate',
			{
				expression: `(async () => {
				await document.fonts.ready;
				await Promise.all([...document.images].map(image => image.decode()));
				const main = document.querySelector('main').getBoundingClientRect();
				const heading = document.querySelector('h1').getBoundingClientRect();
				const portrait = document.querySelector('img').getBoundingClientRect();
				return document.fonts.check('700 24px "Nunito Sans"') && document.documentElement.scrollWidth === 1200 && document.documentElement.scrollHeight === 630 && heading.right <= portrait.left && heading.bottom <= main.bottom && portrait.bottom <= main.bottom;
			})()`,
				awaitPromise: true,
				returnByValue: true,
			},
			sessionId,
		);
		if (ready.result?.value !== true)
			throw new Error(`${page.path} : texte, image ou police non prêt.`);
		const screenshot = await command(
			'Page.captureScreenshot',
			{
				format: 'png',
				captureBeyondViewport: false,
				clip: { x: 0, y: 0, ...socialImageSize, scale: 1 },
			},
			sessionId,
		);
		const output = path.join('public', page.image);
		await mkdir(path.dirname(output), { recursive: true });
		await writeFile(output, Buffer.from(screenshot.data, 'base64'));
		console.log(`${output} : ${socialImageSize.width} × ${socialImageSize.height}`);
	}
} finally {
	socket?.close();
	const stopped = once(chrome, 'close');
	chrome.kill();
	await stopped;
	await rm(directory, { recursive: true, force: true, maxRetries: 3 });
}
