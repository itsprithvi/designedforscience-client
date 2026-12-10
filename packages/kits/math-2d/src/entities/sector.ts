import { defineRenderer, svg, type Tone } from '@dfs/engine';
import { color, INK, label } from '../draw';

/**
 * A "pizza slice": the region of a circle between angles `from` and `to`
 * (degrees, counter-clockwise from the positive x-axis), with an optional
 * faint full circle behind it.
 */
export interface SectorEntity {
	type: 'sector';
	cx: number;
	cy: number;
	r: number;
	from: number;
	to: number;
	tone?: Tone;
	ghost?: boolean;
	label?: string;
	[k: string]: unknown;
}

export const sectorRenderer = defineRenderer<SectorEntity>((g, e) => {
	const c = color(e.tone, 'given');
	const rad = (d: number) => (d * Math.PI) / 180;
	const P = (d: number) => [e.cx + e.r * Math.cos(rad(d)), e.cy - e.r * Math.sin(rad(d))] as const;
	let sweep = e.to - e.from;
	if (e.ghost)
		g.append(
			svg('circle', {
				cx: e.cx,
				cy: e.cy,
				r: e.r,
				fill: 'none',
				stroke: INK,
				'stroke-width': 1.2,
				'stroke-dasharray': '6 5',
				opacity: 0.5
			})
		);
	if (Math.abs(sweep) >= 359.999) {
		g.append(
			svg('circle', {
				cx: e.cx,
				cy: e.cy,
				r: e.r,
				fill: c,
				'fill-opacity': 0.5,
				stroke: INK,
				'stroke-width': 2
			})
		);
	} else {
		sweep = ((sweep % 360) + 360) % 360;
		const [ax, ay] = P(e.from);
		const [bx, by] = P(e.from + sweep);
		g.append(
			svg('path', {
				d: `M ${e.cx} ${e.cy} L ${ax} ${ay} A ${e.r} ${e.r} 0 ${sweep > 180 ? 1 : 0} 0 ${bx} ${by} Z`,
				fill: c,
				'fill-opacity': 0.5,
				stroke: INK,
				'stroke-width': 2,
				'stroke-linejoin': 'round'
			})
		);
	}
	if (e.label) {
		const [lx, ly] = P(e.from + sweep / 2);
		g.append(
			label((e.cx + lx) / 2, (e.cy + ly) / 2, e.label, { size: 16, strong: true, halo: true })
		);
	}
});

export const sector = (
	cx: number,
	cy: number,
	r: number,
	from: number,
	to: number,
	o: Partial<SectorEntity> = {}
): SectorEntity => ({
	type: 'sector',
	cx,
	cy,
	r,
	from,
	to,
	...o
});
