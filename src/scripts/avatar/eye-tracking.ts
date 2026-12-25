import { createFacialMotion } from './facial-motion';

export function initializeAvatars() {
	for (const avatar of document.querySelectorAll<HTMLElement>('[data-avatar]')) {
		if (avatar.dataset.avatarReady) continue;
		avatar.dataset.avatarReady = 'true';
		initializeAvatar(avatar);
	}
}

function initializeAvatar(avatar: HTMLElement) {
	const art = avatar.querySelector<SVGSVGElement>('svg');
	if (!art) return;
	const controller = new AbortController();
	const { signal } = controller;
	const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
	const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
	const face = createFacialMotion(avatar, signal);
	let visible = false;
	let suspended = false;
	let introduced = false;
	let frame = 0;
	let geometry: DOMRect | null = null;
	let pointer: { x: number; y: number } | null = null;
	let currentX = 0;
	let currentY = 0;

	function active() {
		return visible && !suspended && !document.hidden && !reducedMotion.matches;
	}

	function resetGaze() {
		cancelAnimationFrame(frame);
		frame = 0;
		currentX = 0;
		currentY = 0;
		pointer = null;
		avatar.style.removeProperty('--gaze-x');
		avatar.style.removeProperty('--gaze-y');
		avatar.style.removeProperty('--avatar-tilt');
	}

	function reset() {
		resetGaze();
		face.stop();
		delete avatar.dataset.entering;
	}

	function playIntroduction() {
		if (!active() || !finePointer.matches || introduced) return;
		introduced = true;
		avatar.dataset.entering = '';
	}

	function update() {
		frame = 0;
		if (!active() || !finePointer.matches) return;
		// Lecture groupée avant toute écriture ; la boîte reste en cache au repos.
		geometry ??= avatar.getBoundingClientRect();
		let targetX = 0;
		let targetY = 0;
		if (pointer && geometry.width > 0) {
			const dx = (pointer.x - geometry.left - geometry.width / 2) / geometry.width;
			const dy = (pointer.y - geometry.top - geometry.height / 2) / geometry.height;
			const distance = Math.hypot(dx, dy);
			if (distance > 0.1) {
				// Bornes dans le repère du SVG : les masques de la maquette restent fixes.
				const strength = Math.min(distance, 1);
				targetX = (dx / distance) * 9 * strength;
				targetY = (dy / distance) * 5 * strength;
			}
		}
		currentX += (targetX - currentX) * 0.22;
		currentY += (targetY - currentY) * 0.22;
		const settled = Math.abs(targetX - currentX) + Math.abs(targetY - currentY) < 0.05;
		if (settled) {
			currentX = targetX;
			currentY = targetY;
		}
		avatar.style.setProperty('--gaze-x', `${currentX.toFixed(2)}px`);
		avatar.style.setProperty('--gaze-y', `${currentY.toFixed(2)}px`);
		avatar.style.setProperty('--avatar-tilt', `${(currentX / 9).toFixed(2)}deg`);
		if (!settled) frame = requestAnimationFrame(update);
	}

	function requestUpdate() {
		if (!frame && active() && finePointer.matches) frame = requestAnimationFrame(update);
	}

	function refresh() {
		geometry = null;
		if (!active()) {
			reset();
			return;
		}
		if (!finePointer.matches) {
			resetGaze();
			delete avatar.dataset.entering;
		}
		face.start();
		playIntroduction();
	}

	const intersectionObserver = new IntersectionObserver(([entry]) => {
		visible = entry?.isIntersecting ?? false;
		refresh();
	});
	intersectionObserver.observe(avatar);
	const resizeObserver = new ResizeObserver(() => {
		geometry = null;
		requestUpdate();
	});
	resizeObserver.observe(avatar);
	document.addEventListener(
		'pointermove',
		(event) => {
			if (!active() || !finePointer.matches || event.pointerType !== 'mouse') return;
			pointer = { x: event.clientX, y: event.clientY };
			requestUpdate();
		},
		{ signal, passive: true },
	);
	document.documentElement.addEventListener(
		'pointerleave',
		() => {
			pointer = null;
			requestUpdate();
		},
		{ signal },
	);
	window.addEventListener(
		'blur',
		() => {
			pointer = null;
			requestUpdate();
		},
		{ signal },
	);
	window.addEventListener(
		'scroll',
		() => {
			geometry = null;
			requestUpdate();
		},
		{ signal, passive: true, capture: true },
	);
	window.addEventListener(
		'resize',
		() => {
			geometry = null;
			requestUpdate();
		},
		{ signal, passive: true },
	);
	document.addEventListener('visibilitychange', refresh, { signal });
	reducedMotion.addEventListener('change', refresh, { signal });
	finePointer.addEventListener('change', refresh, { signal });
	art.addEventListener(
		'animationend',
		(event) => {
			if (event.target === art) delete avatar.dataset.entering;
		},
		{ signal },
	);
	window.addEventListener(
		'pagehide',
		(event) => {
			suspended = true;
			reset();
			if (!event.persisted) {
				controller.abort();
				intersectionObserver.disconnect();
				resizeObserver.disconnect();
				delete avatar.dataset.avatarReady;
			}
		},
		{ signal },
	);
	window.addEventListener(
		'pageshow',
		() => {
			suspended = false;
			refresh();
		},
		{ signal },
	);
}
