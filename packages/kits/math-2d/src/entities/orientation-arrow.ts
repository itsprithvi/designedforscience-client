import { defineRenderer, svg, type Tone } from '@dfs/engine';
import { arrowHead, color, label } from '../draw';

/**
 * A small curved arrow round (cx, cy) from angle a0 to a1 (degrees,
 * anticlockwise from the positive x-axis, as in maths). Anticlockwise
 * (a1 > a0) is drawn in the `result` tone, clockwise in `error`, unless
 * `tone` overrides it. Shows the orientation (sign of the determinant).
 */
export interface OrientationArrowEntity {
	type: 'orientationArrow';
	cx: number;
	cy: number;
	r: number;
	a0: number;
	a1: number;
	tone?: Tone;
	label?: string;
	width?: number;
	[k: string]: unknown;
}

/**
 * Angles for an orientation arrow from the image of i, (a, c), to the image of
 * j, (b, d), turning the short way — anticlockwise exactly when ad − bc > 0.
 * Assumes the frame uses the same scale on both axes.
 */
export function orientationAngles(a: number, b: number, c: number, d: number) {
	const a0 = (Math.atan2(c, a) * 180) / Math.PI;
	const turn = (Math.atan2(a * d - b * c, a * b + c * d) * 180) / Math.PI;
	return { a0, a1: a0 + turn };
}

export const orientationArrowRenderer = defineRenderer<OrientationArrowEntity>((g, e) => {
	let sweep = e.a1 - e.a0;
	if (!Number.isFinite(sweep) || Math.abs(sweep) < 0.5) return;
	sweep = Math.max(-359, Math.min(359, sweep));
	const c = color(e.tone ?? (sweep > 0 ? 'result' : 'error'));
	const rad = (deg: number) => (deg * Math.PI) / 180;
	const P = (deg: number) =>
		[e.cx + e.r * Math.cos(rad(deg)), e.cy - e.r * Math.sin(rad(deg))] as const;
	const end = e.a0 + sweep;
	const [ax, ay] = P(e.a0);
	const [bx, by] = P(end);
	const width = e.width ?? 2.5;
	g.append(
		svg('path', {
			d: `M ${ax} ${ay} A ${e.r} ${e.r} 0 ${Math.abs(sweep) > 180 ? 1 : 0} ${sweep > 0 ? 0 : 1} ${bx} ${by}`,
			fill: 'none',
			stroke: c,
			'stroke-width': width,
			'stroke-linecap': 'round'
		})
	);
	const t = rad(end) + (sweep > 0 ? Math.PI / 2 : -Math.PI / 2);
	g.append(arrowHead(bx, by, Math.atan2(-Math.sin(t), Math.cos(t)), 8 + width * 1.6, c));
	if (e.label) {
		const [lx, ly] = P(e.a0 + sweep / 2);
		const k = (e.r + 18) / e.r;
		g.append(
			label(e.cx + (lx - e.cx) * k, e.cy + (ly - e.cy) * k, e.label, {
				size: 15,
				strong: true,
				halo: true,
				color: c
			})
		);
	}
});

export const orientationArrow = (
	cx: number,
	cy: number,
	r: number,
	a0: number,
	a1: number,
	o: Partial<OrientationArrowEntity> = {}
): OrientationArrowEntity => ({
	type: 'orientationArrow',
	cx,
	cy,
	r,
	a0,
	a1,
	...o
});
