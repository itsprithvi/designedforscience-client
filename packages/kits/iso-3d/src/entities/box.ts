import { defineRenderer, svg, type Tone } from '@dfs/engine';
import { label } from '@dfs/kit-math-2d';
import { iso, isoPath, type IsoFrame } from '../iso';
import { EDGE, faceFill, HIDDEN, INK, WATER } from './shade';

/**
 * A cuboid w × d × h (a cube when equal), drawn isometrically. Options: unit
 * grid lines on the faces, dashed hidden edges, see-through `glass` with a
 * water `fill` (0–1), and `count` unit cubes stacked inside layer by layer.
 */
export interface IsoBoxEntity extends IsoFrame {
	type: 'isoBox';
	w: number;
	d: number;
	h: number;
	tone?: Tone;
	grid?: boolean;
	hidden?: boolean;
	glass?: boolean;
	fill?: number;
	/** Unit cubes filled so far (row by row, then layer by layer). */
	count?: number;
	/** Edge labels for the w, d and h edges. */
	labels?: { w?: string; d?: string; h?: string };
	[k: string]: unknown;
}

/** Draw the three visible faces of a box from (x0,y0,z0) to (x1,y1,z1). */
function faces(
	g: SVGGElement,
	f: IsoFrame,
	b: [number, number, number, number, number, number],
	t: Tone | undefined,
	glass = false
) {
	const [x0, y0, z0, x1, y1, z1] = b;
	const op = (o: ReturnType<typeof faceFill>) => (glass ? { fill: 'none' } : o);
	g.append(
		svg('path', {
			d: isoPath(f, [
				[x0, y1, z0],
				[x1, y1, z0],
				[x1, y1, z1],
				[x0, y1, z1]
			]),
			...op(faceFill(t, 'left')),
			...EDGE
		}),
		svg('path', {
			d: isoPath(f, [
				[x1, y0, z0],
				[x1, y1, z0],
				[x1, y1, z1],
				[x1, y0, z1]
			]),
			...op(faceFill(t, 'right')),
			...EDGE
		}),
		svg('path', {
			d: isoPath(f, [
				[x0, y0, z1],
				[x1, y0, z1],
				[x1, y1, z1],
				[x0, y1, z1]
			]),
			...op(faceFill(t, 'top')),
			...EDGE
		})
	);
}

export const isoBoxRenderer = defineRenderer<IsoBoxEntity>((g, e) => {
	const { w, d, h } = e;
	const P = (x: number, y: number, z: number) => iso(e, x, y, z);
	if (e.hidden || e.glass) {
		type V = [number, number, number];
		const back: [V, V][] = [
			[
				[0, 0, 0],
				[w, 0, 0]
			],
			[
				[0, 0, 0],
				[0, d, 0]
			],
			[
				[0, 0, 0],
				[0, 0, h]
			]
		];
		for (const [a, b] of back) {
			const [ax, ay] = P(...a);
			const [bx, by] = P(...b);
			g.append(svg('line', { x1: ax, y1: ay, x2: bx, y2: by, ...HIDDEN }));
		}
	}
	const count = Math.max(0, Math.round(e.count ?? 0));
	if (count) {
		// Painter's order: bottom layer first, back cubes first.
		const cubes: [number, number, number][] = [];
		for (let k = 0; k < count; k++) {
			const perLayer = Math.max(1, Math.round(w) * Math.round(d));
			const z = Math.floor(k / perLayer);
			const r = k % perLayer;
			cubes.push([r % Math.round(w), Math.floor(r / Math.round(w)), z]);
		}
		cubes.sort((a, b) => a[2] - b[2] || a[0] + a[1] - (b[0] + b[1]));
		for (const [x, y, z] of cubes) faces(g, e, [x, y, z, x + 1, y + 1, z + 1], e.tone);
	}
	if (e.fill && e.fill > 0) {
		const level = Math.min(1, e.fill) * h;
		g.append(
			svg('path', {
				d: isoPath(e, [
					[0, d, 0],
					[w, d, 0],
					[w, d, level],
					[0, d, level]
				]),
				...WATER
			}),
			svg('path', {
				d: isoPath(e, [
					[w, 0, 0],
					[w, d, 0],
					[w, d, level],
					[w, 0, level]
				]),
				...WATER
			}),
			svg('path', {
				d: isoPath(e, [
					[0, 0, level],
					[w, 0, level],
					[w, d, level],
					[0, d, level]
				]),
				...WATER,
				'fill-opacity': 0.5
			})
		);
	}
	faces(g, e, [0, 0, 0, w, d, h], e.tone, e.glass || count > 0);
	if (e.grid) {
		const line = (a: [number, number, number], b: [number, number, number]) => {
			const [ax, ay] = P(...a);
			const [bx, by] = P(...b);
			g.append(
				svg('line', {
					x1: ax,
					y1: ay,
					x2: bx,
					y2: by,
					stroke: INK,
					'stroke-width': 0.8,
					opacity: 0.5
				})
			);
		};
		for (let i = 1; i < w; i++) {
			line([i, 0, h], [i, d, h]);
			line([i, d, 0], [i, d, h]);
		}
		for (let j = 1; j < d; j++) {
			line([0, j, h], [w, j, h]);
			line([w, j, 0], [w, j, h]);
		}
		for (let k = 1; k < h; k++) {
			line([0, d, k], [w, d, k]);
			line([w, 0, k], [w, d, k]);
		}
	}
	const L = e.labels;
	if (L?.w) {
		const [x, y] = P(w / 2, d, 0);
		g.append(label(x - 14, y + 18, L.w, { size: 16, strong: true }));
	}
	if (L?.d) {
		const [x, y] = P(w, d / 2, 0);
		g.append(label(x + 14, y + 18, L.d, { size: 16, strong: true }));
	}
	if (L?.h) {
		// Beside the right-hand vertical edge, outside the box.
		const [x, y] = P(w, 0, h / 2);
		g.append(label(x + 12, y, L.h, { size: 16, strong: true, anchor: 'start' }));
	}
});

export const isoBox = (
	f: IsoFrame,
	w: number,
	d: number,
	h: number,
	o: Partial<IsoBoxEntity> = {}
): IsoBoxEntity => ({
	type: 'isoBox',
	...f,
	w,
	d,
	h,
	...o
});

/** A cube of side n. */
export const isoCube = (f: IsoFrame, n: number, o: Partial<IsoBoxEntity> = {}) =>
	isoBox(f, n, n, n, o);
