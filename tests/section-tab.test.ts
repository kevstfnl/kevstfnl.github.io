import assert from 'node:assert/strict';
import test from 'node:test';
import { parseHTML } from 'linkedom';

const { document, window } = parseHTML('<html><body></body></html>');
Object.defineProperty(globalThis, 'HTMLElement', { value: window.HTMLElement });
Object.defineProperty(globalThis, 'document', { value: document });
const { SectionTab } = await import('../src/components/section-tab/script/section-tab.ts');
window.customElements.define('section-tab', SectionTab);

function fixture(href = '#expertise') {
	document.body.innerHTML = `
		<section-tab><a href="${href}">Expertise</a></section-tab>
		<section id="expertise"></section>`;
	const link = document.querySelector('a');
	const target = document.getElementById('expertise');
	assert.ok(link && target);
	const calls: string[] = [];
	target.focus = (options) => {
		assert.equal(target.getAttribute('tabindex'), '-1');
		assert.deepEqual(options, { preventScroll: true });
		calls.push('focus');
	};
	target.scrollIntoView = (options) => {
		assert.deepEqual(options, { block: 'start' });
		calls.push('scroll');
	};
	return { link, target, calls };
}

function click(link: HTMLAnchorElement, properties = {}) {
	const event = Object.assign(new window.Event('click', { bubbles: true, cancelable: true }), {
		button: 0,
		...properties,
	});
	link.dispatchEvent(event);
	return event;
}

test('une encoche déplace le focus avant le scroll et conserve son lien natif', () => {
	const { link, target, calls } = fixture('#expert%69se');
	assert.equal(click(link).defaultPrevented, true);
	assert.deepEqual(calls, ['focus', 'scroll']);
	assert.equal(link.getAttribute('href'), '#expert%69se');
	// Retirer tabindex immédiatement ferait perdre le focus dans le navigateur.
	assert.equal(target.getAttribute('tabindex'), '-1');
	target.dispatchEvent(new window.Event('blur'));
	assert.equal(target.hasAttribute('tabindex'), false);
});

test('une encoche préserve un tabindex défini par la destination', () => {
	const { link, target } = fixture();
	target.setAttribute('tabindex', '-1');
	click(link);
	target.dispatchEvent(new window.Event('blur'));
	assert.equal(target.getAttribute('tabindex'), '-1');
});

test('les clics modifiés et les destinations non locales gardent le comportement natif', () => {
	for (const properties of [
		{ ctrlKey: true },
		{ metaKey: true },
		{ shiftKey: true },
		{ altKey: true },
		{ button: 1 },
	]) {
		const { link, calls } = fixture();
		assert.equal(click(link, properties).defaultPrevented, false);
		assert.deepEqual(calls, []);
	}
	for (const href of ['#absent', '#', '#%invalid', '/biographie/#expertise']) {
		const { link, calls } = fixture(href);
		assert.equal(click(link).defaultPrevented, false);
		assert.deepEqual(calls, []);
	}
	for (const [attribute, value] of [
		['target', '_blank'],
		['download', ''],
	]) {
		const { link, calls } = fixture();
		assert.ok(attribute !== undefined && value !== undefined);
		link.setAttribute(attribute, value);
		assert.equal(click(link).defaultPrevented, false);
		assert.deepEqual(calls, []);
	}
});
