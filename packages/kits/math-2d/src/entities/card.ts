import { defineRenderer, svg, type Tone } from '@dfs/engine';
import { color, INK, label, PAPER } from '../draw';

/**
 * A small rounded card with a short label (e.g. "ABC"), centred at (x, y).
 * `flip` 0 → 1 turns it over: it squashes to nothing at 0.5 and opens
 * again showing `back` (and `backTone`) — tween it for a card flip.
 */
export interface CardEntity {
	type: 'card';
	x: number;
	y: number;
	w: number;
	h: number;
	label: string;
	tone?: Tone;
	/** A red cross over the card (a rejected case). */
	crossed?: boolean;
	flip?: number;
	back?: string;
	backTone?: Tone;
	size?: number;
	[k: string]: unknown;
}

/** Horizontal squash for a flip value: 1 at 0 and 1, 0 at 0.5. */
export const cardSquash = (flip: number) =>
	Math.abs(Math.cos(Math.max(0, Math.min(1, flip)) * Math.PI));

export const cardRenderer = defineRenderer<CardEntity>((g, e) => {
	const flip = Math.max(0, Math.min(1, e.flip ?? 0));
	const s = cardSquash(flip);
	if (s < 0.01) return;
	const showBack = flip >= 0.5;
	const t = showBack ? (e.backTone ?? e.tone) : e.tone;
	const c = t ? color(t) : INK;
	const inner = svg('g', {
		transform: `translate(${e.x} ${e.y}) scale(${s} 1) translate(${-e.x} ${-e.y})`
	});
	inner.append(
		svg('rect', {
			x: e.x - e.w / 2,
			y: e.y - e.h / 2,
			width: e.w,
			height: e.h,
			rx: Math.min(10, e.h / 4),
			fill: t ? c : PAPER,
			'fill-opacity': t ? 0.2 : 1,
			stroke: c,
			'stroke-width': 2
		})
	);
	const text = showBack ? (e.back ?? '') : e.label;
	if (text)
		inner.append(label(e.x, e.y, text, { size: e.size ?? 18, strong: true, w: e.w - 8, h: e.h }));
	if (e.crossed) {
		const dx = e.w / 2 - 6;
		const dy = e.h / 2 - 6;
		const x = { stroke: 'var(--tone-error)', 'stroke-width': 3, 'stroke-linecap': 'round' };
		inner.append(
			svg('line', { x1: e.x - dx, y1: e.y - dy, x2: e.x + dx, y2: e.y + dy, ...x }),
			svg('line', { x1: e.x - dx, y1: e.y + dy, x2: e.x + dx, y2: e.y - dy, ...x })
		);
	}
	g.append(inner);
});

export const card = (
	x: number,
	y: number,
	text: string,
	o: Partial<CardEntity> = {}
): CardEntity => ({
	type: 'card',
	x,
	y,
	w: 90,
	h: 56,
	label: text,
	...o
});
