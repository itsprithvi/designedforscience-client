import { defineRenderer, svg, type Tone } from '@dfs/engine';
import { iso, isoPath, type IsoFrame } from '../iso';
import { EDGE, faceFill, HIDDEN } from './shade';

/**
 * A prism (or pyramid) standing on a floor polygon: `base` is a list of
 * [x, y] floor points (any convex shape, counter-clockwise seen from above),
 * raised to height h. With `pyramid` the sides meet at a point above `apex`
 * (default: the base's centre).
 */
export interface IsoPrismEntity extends IsoFrame {
	type: 'isoPrism';
	base: [number, number][];
	h: number;
	pyramid?: boolean;
	apex?: [number, number];
	tone?: Tone;
	hidden?: boolean;
	[k: string]: unknown;
}

export const isoPrismRenderer = defineRenderer<IsoPrismEntity>((g, e) => {
	const n = e.base.length;
	if (n < 3) return;
	const cx = e.apex?.[0] ?? e.base.reduce((a, p) => a + p[0], 0) / n;
	const cy = e.apex?.[1] ?? e.base.reduce((a, p) => a + p[1], 0) / n;
	// Signed area tells us the base's winding, so outward normals point the right way.
	const area = e.base.reduce((a, p, i) => {
		const q = e.base[(i + 1) % n]!;
		return a + p[0] * q[1] - q[0] * p[1];
	}, 0);
	const sign = area >= 0 ? 1 : -1;
	const sides = e.base.map((p, i) => {
		const q = e.base[(i + 1) % n]!;
		// Outward normal of edge p→q; the viewer looks along −(1, 1) in the floor plane.
		const nx = sign * (q[1] - p[1]);
		const ny = sign * -(q[0] - p[0]);
		const visible = nx + ny > 1e-9;
		const depth = (p[0] + q[0] + p[1] + q[1]) / 2;
		return { p, q, visible, depth };
	});
	if (e.hidden)
		for (const s of sides.filter((s) => !s.visible)) {
			const [ax, ay] = iso(e, s.p[0], s.p[1], 0);
			const [bx, by] = iso(e, s.q[0], s.q[1], 0);
			g.append(svg('line', { x1: ax, y1: ay, x2: bx, y2: by, ...HIDDEN }));
			const [tx, ty] = e.pyramid ? iso(e, cx, cy, e.h) : iso(e, s.p[0], s.p[1], e.h);
			g.append(svg('line', { x1: ax, y1: ay, x2: tx, y2: ty, ...HIDDEN }));
		}
	for (const s of sides.filter((s) => s.visible).sort((a, b) => a.depth - b.depth)) {
		const pts: [number, number, number][] = e.pyramid
			? [
					[s.p[0], s.p[1], 0],
					[s.q[0], s.q[1], 0],
					[cx, cy, e.h]
				]
			: [
					[s.p[0], s.p[1], 0],
					[s.q[0], s.q[1], 0],
					[s.q[0], s.q[1], e.h],
					[s.p[0], s.p[1], e.h]
				];
		const face = Math.abs(s.p[0] - s.q[0]) > Math.abs(s.p[1] - s.q[1]) ? 'left' : 'right';
		g.append(svg('path', { d: isoPath(e, pts), ...faceFill(e.tone, face), ...EDGE }));
	}
	if (!e.pyramid)
		g.append(
			svg('path', {
				d: isoPath(
					e,
					e.base.map((p) => [p[0], p[1], e.h])
				),
				...faceFill(e.tone, 'top'),
				...EDGE
			})
		);
});

export const isoPrism = (
	f: IsoFrame,
	base: [number, number][],
	h: number,
	o: Partial<IsoPrismEntity> = {}
): IsoPrismEntity => ({
	type: 'isoPrism',
	...f,
	base,
	h,
	...o
});
