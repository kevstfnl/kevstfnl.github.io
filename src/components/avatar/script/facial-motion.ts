function randomDelay(minimum: number, maximum: number) {
	return minimum + Math.random() * (maximum - minimum);
}

export function createFacialMotion(avatar: HTMLElement, signal: AbortSignal) {
	let running = false;
	let timer = 0;
	let nextBlink = 0;
	let nextBrow = 0;
	let nextMoustache = 0;

	function schedule() {
		// Un seul réveil pour le prochain geste, aucune frame JavaScript au repos.
		timer = window.setTimeout(
			tick,
			Math.max(16, Math.min(nextBlink, nextBrow, nextMoustache) - performance.now()),
		);
	}

	function tick() {
		timer = 0;
		if (!running) return;
		const now = performance.now();
		if (now >= nextBlink) {
			avatar.dataset.blinking = Math.random() < 0.14 ? 'double' : 'single';
			nextBlink = now + randomDelay(2800, 6200);
		}
		// Une seule expression à la fois ; le clignement reste indépendant.
		if (now >= nextMoustache) {
			if (avatar.dataset.expression) nextMoustache = now + 1300;
			else {
				avatar.dataset.expression = 'moustache';
				nextMoustache = now + randomDelay(28000, 44000);
				nextBrow = Math.max(nextBrow, now + 2400);
			}
		}
		if (now >= nextBrow) {
			if (avatar.dataset.expression) nextBrow = now + 1300;
			else {
				// Le sourcil du côté du regard monte davantage, sans nouvelle mesure du DOM.
				const gaze = Number.parseFloat(avatar.style.getPropertyValue('--gaze-x')) || 0;
				const left = Math.abs(gaze) > 2 ? gaze < 0 : Math.random() < 0.5;
				avatar.dataset.expression = left ? 'left-brow' : 'right-brow';
				nextBrow = now + randomDelay(9000, 16000);
			}
		}
		schedule();
	}

	function stop() {
		running = false;
		clearTimeout(timer);
		timer = 0;
		delete avatar.dataset.blinking;
		delete avatar.dataset.expression;
	}

	avatar.addEventListener(
		'animationend',
		(event) => {
			if (!(event.target instanceof SVGElement)) return;
			if (event.target.classList.contains('avatar-eye--left')) delete avatar.dataset.blinking;
			const expression = avatar.dataset.expression;
			if (
				(expression?.endsWith('-brow') && event.target.classList.contains('avatar-brow')) ||
				(expression === 'moustache' && event.target.classList.contains('avatar-moustache'))
			)
				delete avatar.dataset.expression;
		},
		{ signal },
	);
	signal.addEventListener('abort', stop, { once: true });

	return {
		start() {
			if (running || signal.aborted) return;
			running = true;
			const now = performance.now();
			nextBlink = now + randomDelay(2200, 4400);
			nextBrow = now + randomDelay(7500, 12500);
			nextMoustache = now + randomDelay(22000, 36000);
			schedule();
		},
		stop,
	};
}
