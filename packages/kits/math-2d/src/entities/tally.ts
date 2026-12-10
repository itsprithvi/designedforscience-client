import { defineRenderer, svg, type Tone } from '@dfs/engine';
import { color, whole } from '../draw';

/** Tally marks for n, bundled in fives (four strokes and a strike). */
export interface TallyEntity {
	type: 'tally';
	/** Left end, vertical middle. */
	x: number;
	y: number;
	n: number;
	h: number;
	tone?: Tone;
	[k: string]: unknown;
}

export const tallyRenderer = defineRenderer<TallyEntity>((g, e) => {
	const n = whole(e.n);
	const c = color(e.tone);
	const step = e.h * 0.32;
	const bundleW = step * 4 + e.h * 0.5;
	for (let i = 0; i < n; i++) {
		const b = Math.floor(i / 5);
		const k = i % 5;
		const bx = e.x + b * bundleW;
		const s = { stroke: c, 'stroke-width': 3, 'stroke-linecap': 'round' };
		if (k < 4) {
			const x = bx + k * step;
			g.append(svg('line', { x1: x, x2: x, y1: e.y - e.h / 2, y2: e.y + e.h / 2, ...s }));
		} else {
			g.append(
				svg('line', {
					x1: bx - step * 0.5,
					x2: bx + step * 3.5,
					y1: e.y + e.h * 0.35,
					y2: e.y - e.h * 0.35,
					...s
				})
			);
		}
	}
});

export const tally = (
	x: number,
	y: number,
	n: number,
	o: Partial<TallyEntity> = {}
): TallyEntity => ({
	type: 'tally',
	x,
	y,
	n,
	h: 40,
	...o
});
