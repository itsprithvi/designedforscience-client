import { defineRenderer, svg, type Tone } from '@dfs/engine';
import { color, INK, label } from '../draw';
import { formatNumber } from '../format';

/**
 * A log strip: equally spaced exponents 0…n with the powers base^k under
 * them. `shift` slides the strip sideways by that many exponent steps (a
 * second strip with a shift is a slide rule).
 */
export interface LogScaleEntity {
	type: 'logScale';
	/** Left end (exponent 0) and baseline. */
	x: number;
	y: number;
	/** Distance between exponent steps. */
	unit: number;
	base: number;
	/** Exponents shown: from…to. */
	from: number;
	to: number;
	shift?: number;
	tone?: Tone;
	/** Show the exponent row above the powers. */
	exponents?: boolean;
	label?: string;
	[k: string]: unknown;
}

export const logScaleRenderer = defineRenderer<LogScaleEntity>((g, e) => {
	const c = color(e.tone, 'blue');
	const x0 = e.x + (e.shift ?? 0) * e.unit;
	const x1 = x0 + (e.to - e.from) * e.unit;
	g.append(
		svg('rect', {
			x: x0 - 16,
			y: e.y - 26,
			width: x1 - x0 + 32,
			height: 52,
			rx: 8,
			fill: c,
			'fill-opacity': 0.12,
			stroke: INK,
			'stroke-width': 1.6
		})
	);
	for (let k = e.from; k <= e.to; k++) {
		const x = x0 + (k - e.from) * e.unit;
		g.append(
			svg('line', { x1: x, x2: x, y1: e.y - 26, y2: e.y - 14, stroke: INK, 'stroke-width': 1.6 })
		);
		g.append(
			label(x, e.y + 6, formatNumber(Math.pow(e.base, k)), {
				size: 15,
				strong: true,
				w: e.unit - 4
			})
		);
		if (e.exponents) g.append(label(x, e.y - 40, String(k), { size: 13, color: 'var(--muted)' }));
	}
	if (e.label) g.append(label(x0 - 24, e.y, e.label, { size: 14, strong: true, anchor: 'end' }));
});

export const logScale = (
	x: number,
	y: number,
	o: Partial<LogScaleEntity> = {}
): LogScaleEntity => ({
	type: 'logScale',
	x,
	y,
	unit: 60,
	base: 2,
	from: 0,
	to: 10,
	...o
});
