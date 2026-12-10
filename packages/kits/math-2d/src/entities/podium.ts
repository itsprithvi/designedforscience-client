import { defineRenderer, svg } from '@dfs/engine';
import { INK, label } from '../draw';

/**
 * A medal podium: silver (2nd) on the left, gold (1st, tallest) in the
 * centre, bronze (3rd) on the right, numbered on their fronts. `names` are
 * by place — names[0] stands on gold — and may be "?" or ''.
 */
export interface PodiumEntity {
	type: 'podium';
	/** Centre of the floor line under the gold step. */
	x: number;
	y: number;
	/** Width of each step (default 110). */
	stepW: number;
	/** Height of the gold step (default 130); silver is 70 %, bronze 50 %. */
	stepH: number;
	names?: string[];
	size?: number;
	[k: string]: unknown;
}

const PLACES = [
	{ place: 1, col: 0, k: 1, tone: 'given' },
	{ place: 2, col: -1, k: 0.7, tone: 'muted' },
	{ place: 3, col: 1, k: 0.5, tone: 'accent' }
] as const;

/** Top-centre of the step for `place` (1, 2 or 3) — where a counter stands. */
export function podiumTop(e: Pick<PodiumEntity, 'x' | 'y' | 'stepW' | 'stepH'>, place: number) {
	const p = PLACES.find((q) => q.place === place) ?? PLACES[0];
	return { x: e.x + p.col * e.stepW, y: e.y - e.stepH * p.k };
}

export const podiumRenderer = defineRenderer<PodiumEntity>((g, e) => {
	for (const p of PLACES) {
		const top = podiumTop(e, p.place);
		const h = e.stepH * p.k;
		const x = top.x - e.stepW / 2;
		g.append(
			svg('rect', {
				x,
				y: top.y,
				width: e.stepW,
				height: h,
				fill: `var(--tone-${p.tone})`,
				'fill-opacity': 0.55,
				stroke: INK,
				'stroke-width': 2
			}),
			label(top.x, top.y + Math.min(h / 2, 34), String(p.place), { size: 28, strong: true })
		);
		const name = e.names?.[p.place - 1];
		if (name)
			g.append(
				label(top.x, top.y - 20, name, {
					size: e.size ?? 18,
					strong: true,
					w: e.stepW,
					color: name === '?' ? 'var(--tone-unknown)' : undefined
				})
			);
	}
	g.append(
		svg('line', {
			x1: e.x - e.stepW * 1.5 - 14,
			x2: e.x + e.stepW * 1.5 + 14,
			y1: e.y,
			y2: e.y,
			stroke: INK,
			'stroke-width': 2.5,
			'stroke-linecap': 'round'
		})
	);
});

export const podium = (x: number, y: number, o: Partial<PodiumEntity> = {}): PodiumEntity => ({
	type: 'podium',
	x,
	y,
	stepW: 110,
	stepH: 130,
	...o
});
