import { PROJECT_COLOR_VARS } from './project-colors';

/**
 * G1 — na home e em /projetos, o projeto "em foco" é o que está sob o mouse ou com foco do
 * teclado; sem isso, o card mais perto do meio da janela. Ele recebe `.is-active` e a cor dele vai
 * para o body (seleção, sublinhados, ponto do "lucas."). Sem projeto em foco, o site fica neutro.
 */
export function trackProjectFocus(signal: AbortSignal) {
	const cards = [...document.querySelectorAll<HTMLElement>('a.project-row, a.project-card')];
	if (cards.length === 0) return;

	let pinned: HTMLElement | null = null;
	let current: HTMLElement | null = null;
	let frame = 0;

	const setActive = (card: HTMLElement | null) => {
		if (card === current) return;
		current = card;
		for (const item of cards) item.classList.toggle('is-active', item === card);
		for (const name of PROJECT_COLOR_VARS) {
			const value = card?.style.getPropertyValue(name);
			if (value) document.body.style.setProperty(name, value);
			else document.body.style.removeProperty(name);
		}
	};

	// O card cujo centro está mais perto do meio da janela, desde que ele cruze a faixa central.
	const fromScroll = () => {
		const middle = window.innerHeight / 2;
		const band = window.innerHeight * 0.2;
		let best: HTMLElement | null = null;
		let bestDistance = Infinity;
		for (const card of cards) {
			const rect = card.getBoundingClientRect();
			if (rect.bottom < middle - band || rect.top > middle + band) continue;
			const distance = Math.abs(rect.top + rect.height / 2 - middle);
			if (distance < bestDistance) {
				best = card;
				bestDistance = distance;
			}
		}
		return best;
	};

	const update = () => {
		frame = 0;
		setActive(pinned ?? fromScroll());
	};
	const schedule = () => {
		if (!frame) frame = requestAnimationFrame(update);
	};
	const pin = (card: HTMLElement | null) => {
		pinned = card;
		update();
	};

	for (const card of cards) {
		card.addEventListener('pointerenter', () => pin(card), { signal });
		card.addEventListener('pointerleave', () => pin(null), { signal });
		card.addEventListener('focus', () => pin(card), { signal });
		card.addEventListener('blur', () => pin(null), { signal });
	}
	window.addEventListener('scroll', schedule, { passive: true, signal });
	window.addEventListener('resize', schedule, { passive: true, signal });
	update();

	signal.addEventListener('abort', () => cancelAnimationFrame(frame));
}
