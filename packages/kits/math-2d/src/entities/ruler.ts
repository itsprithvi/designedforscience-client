import { defineRenderer, svg } from '@dfs/engine';
import { INK, label } from '../draw';
import { formatNumber } from '../format';

/**
 * A measuring ruler from `from` to `to` (in its own units) drawn `w` scene
 * units long, with `minor` ticks between labelled major ticks every `major`.
 */
export interface RulerEntity {
	type: 'ruler';
	/** Top-left corner of the ruler body. */
	x: number;
	y: number;
	w: number;
	from: number;
	to: number;
	major: number;
	/** Minor ticks per major interval (e.g. 10 for mm on a cm ruler). */
	minor: number;
	unit?: string;
	[k: string]: unknown;
}

export const rulerRenderer = defineRenderer<RulerEntity>((g, e) => {
	const h = 46;
	const span = e.to - e.from || 1;
	g.append(
		svg('rect', {
			x: e.x,
			y: e.y,
			width: e.w,
			height: h,
			rx: 4,
			fill: 'var(--tone-given)',
			'fill-opacity': 0.35,
			stroke: INK,
			'stroke-width': 1.6
		})
	);
	const majors = Math.round(span / e.major);
	for (let i = 0; i <= majors; i++)
		for (let k = 0; k < (i === majors ? 1 : e.minor); k++) {
			const v = e.from + i * e.major + (k * e.major) / e.minor;
			const x = e.x + ((v - e.from) / span) * e.w;
			const big = k === 0;
			const mid = !big && e.minor % 2 === 0 && k === e.minor / 2;
			g.append(
				svg('line', {
					x1: x,
					x2: x,
					y1: e.y,
					y2: e.y + (big ? 18 : mid ? 12 : 7),
					stroke: INK,
					'stroke-width': big ? 1.6 : 1
				})
			);
			if (big) g.append(label(x, e.y + 30, formatNumber(v), { size: 12 }));
		}
	if (e.unit)
		g.append(
			label(e.x + e.w - 6, e.y + 38, e.unit, { size: 11, anchor: 'end', color: 'var(--muted)' })
		);
});

export const ruler = (
	x: number,
	y: number,
	w: number,
	from: number,
	to: number,
	o: Partial<RulerEntity> = {}
): RulerEntity => ({
	type: 'ruler',
	x,
	y,
	w,
	from,
	to,
	major: 1,
	minor: 10,
	...o
});
