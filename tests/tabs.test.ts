import assert from 'node:assert/strict';
import test from 'node:test';
import { parseHTML } from 'linkedom';
import { initializeTabs } from '../src/components/tabs/script/tabs.ts';

const { document, window } = parseHTML('<html><body></body></html>');
const location = { hash: '' };
Object.defineProperties(globalThis, {
	document: { value: document },
	window: { value: window },
	location: { value: location },
	ResizeObserver: {
		value: class {
			observe() {}
			disconnect() {}
		},
	},
});

function fixture(hash = '') {
	location.hash = hash;
	const ids = ['jobs', 'languages', 'tools'];
	document.body.innerHTML = `
		<div data-tabs>
			<nav data-tab-list>
				<span data-tab-indicator><span data-tab-indicator-labels>
					${ids.map(() => '<span data-tab-label-copy></span>').join('')}
				</span></span>
				${ids.map((id) => `<a id="tab-${id}" href="#${id}" data-tab>${id}</a>`).join('')}
			</nav>
			<div>${ids.map((id) => `<section id="${id}" data-tab-panel>${id}</section>`).join('')}</div>
		</div>`;
	const list = document.querySelector<HTMLElement>('[data-tab-list]');
	assert.ok(list);
	const tabs = [...document.querySelectorAll<HTMLAnchorElement>('[data-tab]')];
	const panels = [...document.querySelectorAll<HTMLElement>('[data-tab-panel]')];
	for (const element of [list, ...tabs]) {
		Object.defineProperty(element, 'getBoundingClientRect', {
			value: () => ({ left: 0, width: 100 }),
		});
	}
	const focused: string[] = [];
	for (const tab of tabs) {
		tab.focus = () => focused.push(tab.id);
		tab.scrollIntoView = () => {};
	}
	initializeTabs();
	return { list, tabs, panels, focused };
}

function assertSelection(panels: HTMLElement[], selectedId: string) {
	for (const panel of panels) {
		const selected = panel.id === selectedId;
		assert.equal(panel.getAttribute('aria-hidden'), String(!selected));
		assert.equal(panel.inert, !selected);
		assert.equal(panel.getAttribute('tabindex'), selected ? '0' : '-1');
		// Aucun display:none : tous les panneaux doivent contribuer à la hauteur commune.
		assert.equal(panel.hidden, false);
	}
}

test('un fragment sélectionne son panneau et exclut les autres du parcours accessible', () => {
	const { list, tabs, panels } = fixture('#languages');
	assert.equal(list.getAttribute('role'), 'tablist');
	assertSelection(panels, 'languages');
	for (const [index, tab] of tabs.entries()) {
		const panel = panels[index];
		assert.ok(panel);
		assert.equal(tab.getAttribute('aria-controls'), panel.id);
		assert.equal(panel.getAttribute('aria-labelledby'), tab.id);
		assert.equal(tab.getAttribute('aria-selected'), String(index === 1));
		assert.equal(tab.getAttribute('tabindex'), index === 1 ? '0' : '-1');
	}
});

test('les choix successifs gardent uniquement le dernier panneau actif sans modifier le fragment', () => {
	const { tabs, panels } = fixture();
	for (const index of [2, 1, 0, 2]) {
		const tab = tabs[index];
		const panel = panels[index];
		assert.ok(tab && panel);
		const event = new window.Event('click', { bubbles: true, cancelable: true });
		tab.dispatchEvent(event);
		assert.equal(event.defaultPrevented, true);
		assertSelection(panels, panel.id);
		assert.equal(location.hash, '');
	}
});

test('flèches, Home et End déplacent ensemble la sélection et le focus', () => {
	const { tabs, panels, focused } = fixture();
	for (const [index, key, destination] of [
		[0, 'ArrowLeft', 'tools'],
		[2, 'ArrowRight', 'jobs'],
		[0, 'End', 'tools'],
		[2, 'Home', 'jobs'],
	] as const) {
		const tab = tabs[index];
		assert.ok(tab);
		const event = Object.assign(new window.Event('keydown', { cancelable: true }), { key });
		tab.dispatchEvent(event);
		assert.equal(event.defaultPrevented, true);
		assertSelection(panels, destination);
		assert.equal(focused.at(-1), `tab-${destination}`);
	}
});
