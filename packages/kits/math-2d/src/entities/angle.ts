import { defineRenderer, svg, type Tone } from '@dfs/engine';
import { color, label } from '../draw';

/**
 * An angle mark at vertex (x, y) from direction `from` to `to` (degrees,
 * counter-clockwise from the positive x-axis as on paper). A 90° angle is
 * drawn as a small square.
 */
export interface AngleEntity {
	type: 'angle';
	x: number;
	y: number;
	from: number;
	to: number;
	r: number;
	tone?: Tone;
	label?: string;
	/** Draw the two arms too, with this length. */
	arms?: number;
	[k: string]: unknown;
}

export const angleRenderer = defineRenderer<AngleEntity>((g, e) => {
	const c = color(e.tone, 'accent');
	const rad = (d: number) => (d * Math.PI) / 180;
	// Screen y grows downward, so a counter-clockwise angle uses −sin.
	const P = (d: number, r: number) =>
		[e.x + r * Math.cos(rad(d)), e.y - r * Math.sin(rad(d))] as const;
	let sweep = (e.to - e.from) % 360;
	if (sweep < 0) sweep += 360;
	if (e.arms)
		for (const d of [e.from, e.to]) {
			const [ax, ay] = P(d, e.arms);
			g.append(
				svg('line', {
					x1: e.x,
					y1: e.y,
					x2: ax,
					y2: ay,
					stroke: 'var(--ink)',
					'stroke-width': 2.5,
					'stroke-linecap': 'round'
				})
			);
		}
	if (Math.abs(sweep - 90) < 0.5) {
		const s = e.r * 0.55;
		const [ax, ay] = P(e.from, s);
		const [bx, by] = P(e.to, s);
		g.append(
			svg('path', {
				d: `M ${ax} ${ay} L ${ax + bx - e.x} ${ay + by - e.y} L ${bx} ${by}`,
				fill: 'none',
				stroke: c,
				'stroke-width': 2.2
			})
		);
	} else {
		const [ax, ay] = P(e.from, e.r);
		const [bx, by] = P(e.to, e.r);
		g.append(
			svg('path', {
				d: `M ${e.x} ${e.y} L ${ax} ${ay} A ${e.r} ${e.r} 0 ${sweep > 180 ? 1 : 0} 0 ${bx} ${by} Z`,
				fill: c,
				'fill-opacity': 0.18,
				stroke: c,
				'stroke-width': 2.2
			})
		);
	}
	if (e.label) {
		const [lx, ly] = P(e.from + sweep / 2, e.r + 22);
		g.append(label(lx, ly, e.label, { size: 16, strong: true, color: c }));
	}
});

export const angle = (
	x: number,
	y: number,
	from: number,
	to: number,
	o: Partial<AngleEntity> = {}
): AngleEntity => ({
	type: 'angle',
	x,
	y,
	from,
	to,
	r: 34,
	...o
});
