import { defineRenderer, svg, type Tone } from '@dfs/engine';
import { color, INK, label, PAPER } from '../draw';

/**
 * A row of equal boxes, each holding a math label (terms of a series, say).
 * Two rows offset by one box width (x + w) line matching terms up; `struck`
 * boxes get a strike line, which `strike` (0–1) draws in for an animation.
 */
export interface TileRowEntity {
	type: 'tileRow';
	/** Top-left of the first box. */
	x: number;
	y: number;
	w: number;
	h: number;
	labels: string[];
	/** Space between boxes (default 0: boxes touch). */
	gap?: number;
	tone?: Tone;
	struck?: number[];
	/** How far the strike lines are drawn, 0–1 (default 1). */
	strike?: number;
	faded?: number[];
	size?: number;
	[k: string]: unknown;
}

export const tileRowRenderer = defineRenderer<TileRowEntity>((g, e) => {
	const c = e.tone ? color(e.tone) : INK;
	const gap = e.gap ?? 0;
	const struck = new Set(e.struck ?? []);
	const faded = new Set(e.faded ?? []);
	const p = Math.max(0, Math.min(1, e.strike ?? 1));
	e.labels.forEach((text, i) => {
		const x = e.x + i * (e.w + gap);
		const cell = svg('g', { opacity: faded.has(i) ? 0.3 : undefined });
		cell.append(
			svg('rect', {
				x,
				y: e.y,
				width: e.w,
				height: e.h,
				rx: 4,
				fill: e.tone ? c : PAPER,
				'fill-opacity': e.tone ? 0.18 : 1,
				stroke: c,
				'stroke-width': 1.8
			})
		);
		if (text)
			cell.append(
				label(x + e.w / 2, e.y + e.h / 2, text, { size: e.size ?? 18, w: e.w - 6, h: e.h })
			);
		if (struck.has(i) && p > 0) {
			const x0 = x + 6;
			const y0 = e.y + e.h - 6;
			cell.append(
				svg('line', {
					x1: x0,
					y1: y0,
					x2: x0 + (e.w - 12) * p,
					y2: y0 - (e.h - 12) * p,
					stroke: 'var(--tone-error)',
					'stroke-width': 3,
					'stroke-linecap': 'round'
				})
			);
		}
		g.append(cell);
	});
});

export const tileRow = (
	x: number,
	y: number,
	labels: string[],
	o: Partial<TileRowEntity> = {}
): TileRowEntity => ({
	type: 'tileRow',
	x,
	y,
	w: 70,
	h: 50,
	labels,
	...o
});
