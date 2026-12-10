import { defineRenderer, svg, type Tone } from '@dfs/engine';
import { arrowHead, color, label } from '../draw';

/**
 * A circular arc around (cx, cy) from angle `from` to `to` (degrees,
 * counter-clockwise from the positive x-axis), e.g. a compass swing.
 */
export interface ArcEntity {
	type: 'arc';
	cx: number;
	cy: number;
	r: number;
	from: number;
	to: number;
	tone?: Tone;
	dashed?: boolean;
	arrow?: boolean;
	label?: string;
	[k: string]: unknown;
}

export const arcRenderer = defineRenderer<ArcEntity>((g, e) => {
	const c = color(e.tone, 'accent');
	const rad = (d: number) => (d * Math.PI) / 180;
	const P = (d: number) => [e.cx + e.r * Math.cos(rad(d)), e.cy - e.r * Math.sin(rad(d))] as const;
	const [ax, ay] = P(e.from);
	const [bx, by] = P(e.to);
	const sweep = e.to - e.from;
	g.append(
		svg('path', {
			d: `M ${ax} ${ay} A ${e.r} ${e.r} 0 ${Math.abs(sweep) > 180 ? 1 : 0} ${sweep > 0 ? 0 : 1} ${bx} ${by}`,
			fill: 'none',
			stroke: c,
			'stroke-width': 2.5,
			'stroke-dasharray': e.dashed ? '7 6' : undefined
		})
	);
	if (e.arrow) {
		// Tangent direction at the end of the arc, in screen coordinates.
		const t = rad(e.to) + (sweep > 0 ? Math.PI / 2 : -Math.PI / 2);
		g.append(arrowHead(bx, by, Math.atan2(-Math.sin(t), Math.cos(t)), 12, c));
	}
	if (e.label) {
		const [lx, ly] = P((e.from + e.to) / 2);
		g.append(
			label(lx + (lx - e.cx) * 0.15, ly + (ly - e.cy) * 0.15, e.label, {
				size: 16,
				strong: true,
				color: c
			})
		);
	}
});

export const arc = (
	cx: number,
	cy: number,
	r: number,
	from: number,
	to: number,
	o: Partial<ArcEntity> = {}
): ArcEntity => ({
	type: 'arc',
	cx,
	cy,
	r,
	from,
	to,
	...o
});
