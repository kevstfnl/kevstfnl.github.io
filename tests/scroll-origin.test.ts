import assert from 'node:assert/strict';
import test from 'node:test';
import { parseHTML } from 'linkedom';
import { initializeScrollOrigins } from '../src/layouts/script/scroll-origin.ts';

async function fixture(supported = true) {
	const { document, window } = parseHTML(
		'<html><body><div id="frame"><p data-scroll-reveal="prose"></p></div><div data-scroll-reveal="panel"></div></body></html>',
	);
	const first = document.querySelector<HTMLElement>('p');
	const second = document.querySelector<HTMLElement>('[data-scroll-reveal="panel"]');
	const parent = document.getElementById('frame');
	assert.ok(first && second && parent);
	let width = 1200;
	let hidden = false;
	let nextFrame = 0;
	const frames = new Map<number, FrameRequestCallback>();
	const motion = Object.assign(new EventTarget(), { matches: false });
	const observerState: { disconnected: boolean; targets: Element[] } = {
		disconnected: false,
		targets: [],
	};
	let resize: (() => void) | undefined;
	for (const [element, left, offsetParent, border] of [
		[first, 50, parent, 0],
		[parent, 100, null, 2],
		[second, 700, null, 0],
	] as const) {
		Object.defineProperties(element, {
			offsetLeft: { value: left },
			offsetParent: { value: offsetParent },
			clientLeft: { value: border },
		});
	}
	Object.defineProperties(document, {
		hidden: { get: () => hidden },
		fonts: { value: { ready: Promise.resolve() } },
	});
	Object.defineProperty(document.documentElement, 'clientWidth', { get: () => width });
	Object.defineProperties(globalThis, {
		document: { value: document, configurable: true },
		window: { value: window, configurable: true },
		HTMLElement: { value: window.HTMLElement, configurable: true },
		CSS: { value: { supports: () => supported }, configurable: true },
		matchMedia: { value: () => motion, configurable: true },
		requestAnimationFrame: {
			value: (callback: FrameRequestCallback) => {
				frames.set(++nextFrame, callback);
				return nextFrame;
			},
			configurable: true,
		},
		cancelAnimationFrame: { value: (id: number) => frames.delete(id), configurable: true },
		ResizeObserver: {
			value: class {
				constructor(callback: () => void) {
					resize = callback;
				}
				observe(target: Element) {
					observerState.targets.push(target);
				}
				disconnect() {
					observerState.disconnected = true;
				}
			},
			configurable: true,
		},
	});
	initializeScrollOrigins();
	await Promise.resolve();
	function flush() {
		const pending = [...frames.values()];
		frames.clear();
		for (const callback of pending) callback(0);
	}
	function pageEvent(type: string, persisted: boolean) {
		window.dispatchEvent(Object.assign(new window.Event(type), { persisted }));
	}
	return {
		first,
		second,
		frames,
		flush,
		resize: () => resize?.(),
		motion,
		observerState,
		setWidth: (value: number) => {
			width = value;
		},
		setHidden: (value: boolean) => {
			hidden = value;
			document.dispatchEvent(new window.Event('visibilitychange'));
		},
		pageEvent,
		close: () => pageEvent('pagehide', false),
	};
}

test('des blocs décalés partagent le centre de page, y compris les bordures des parents', async () => {
	const f = await fixture();
	try {
		assert.equal(f.frames.size, 1);
		f.flush();
		assert.equal(f.first.style.getPropertyValue('--reveal-origin-x'), '448px');
		assert.equal(f.second.style.getPropertyValue('--reveal-origin-x'), '-100px');
		assert.equal(f.frames.size, 0);
		window.dispatchEvent(new window.Event('scroll'));
		assert.equal(f.frames.size, 0, 'Le scroll ne doit pas programmer de mesure JavaScript.');
		f.setWidth(1400);
		f.resize();
		f.resize();
		f.resize();
		assert.equal(f.frames.size, 1);
		f.flush();
		assert.equal(f.first.style.getPropertyValue('--reveal-origin-x'), '548px');
		assert.equal(f.second.style.getPropertyValue('--reveal-origin-x'), '0px');
	} finally {
		f.close();
	}
});

test('préférences, onglet masqué et cache navigateur suspendent puis restaurent les mesures', async () => {
	const f = await fixture();
	try {
		f.motion.matches = true;
		f.motion.dispatchEvent(new Event('change'));
		assert.equal(f.frames.size, 0);
		f.motion.matches = false;
		f.motion.dispatchEvent(new Event('change'));
		assert.equal(f.frames.size, 1);
		f.setHidden(true);
		assert.equal(f.frames.size, 0);
		f.setHidden(false);
		assert.equal(f.frames.size, 1);
		f.pageEvent('pagehide', true);
		assert.equal(f.frames.size, 0);
		assert.equal(f.observerState.disconnected, false);
		f.pageEvent('pageshow', true);
		assert.equal(f.frames.size, 1);
		f.flush();
	} finally {
		f.close();
	}
	assert.equal(f.observerState.disconnected, true);
	f.resize();
	assert.equal(f.frames.size, 0);
});

test('un navigateur sans timelines ne reçoit aucun observateur ni frame de géométrie', async () => {
	const f = await fixture(false);
	assert.equal(f.frames.size, 0);
	assert.equal(f.observerState.targets.length, 0);
	assert.equal(document.documentElement.hasAttribute('data-scroll-origins'), false);
});
