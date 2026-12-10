import { defineRenderer, svg, type Tone } from '@dfs/engine';
import { color, label } from '@dfs/kit-math-2d';
import { clipPolygon, isoXYZ, type IsoFrame, type V3 } from '../iso';

/**
 * A flat polygon through 3D corners (isoXYZ frame: x lower-left, y
 * lower-right, z up): a panel, a parallelogram, a patch of a plane.
 * `pts` is flat [x0, y0, z0, x1, y1, z1, …] so it tweens; the factory takes
 * a corner list. With `lo`/`hi` the polygon is clipped to that box.
 */
export interface IsoPolygonEntity extends IsoFrame {
	type: 'isoPolygon';
	pts: number[];
	tone?: Tone;
	/** Fill opacity (default 0.3). */
	fillOpacity?: number;
	/** Draw the edges (default true). */
	outline?: boolean;
	dashed?: boolean;
	/** Label at the centroid. */
	label?: string;
	nudge?: [number, number];
	lo?: V3;
	hi?: V3;
	[k: string]: unknown;
}

export const isoPolygonRenderer = defineRenderer<IsoPolygonEntity>((g, e) => {
	let corners: V3[] = [];
	for (let i = 0; i + 2 < e.pts.length; i += 3)
		corners.push([e.pts[i]!, e.pts[i + 1]!, e.pts[i + 2]!]);
	if (e.lo || e.hi)
		corners = clipPolygon(corners, e.lo ?? [-1e9, -1e9, -1e9], e.hi ?? [1e9, 1e9, 1e9]);
	if (corners.length < 2) return;
	const c = color(e.tone, 'blue');
	const scr = corners.map((p) => isoXYZ(e, p));
	g.append(
		svg('path', {
			d: scr.map(([x, y], i) => `${i ? 'L' : 'M'} ${x} ${y}`).join(' ') + ' Z',
			fill: c,
			'fill-opacity': e.fillOpacity ?? 0.3,
			stroke: e.outline === false ? 'none' : c,
			'stroke-width': 2,
			'stroke-linejoin': 'round',
			'stroke-dasharray': e.dashed ? '7 6' : undefined
		})
	);
	if (e.label) {
		const cx = scr.reduce((s, p) => s + p[0], 0) / scr.length;
		const cy = scr.reduce((s, p) => s + p[1], 0) / scr.length;
		const [nx, ny] = e.nudge ?? [0, 0];
		g.append(label(cx + nx, cy + ny, e.label, { size: 16, strong: true, halo: true }));
	}
});

export const isoPolygon = (
	f: IsoFrame,
	corners: V3[],
	o: Partial<IsoPolygonEntity> = {}
): IsoPolygonEntity => ({
	type: 'isoPolygon',
	...f,
	pts: corners.flat(),
	...o
});
