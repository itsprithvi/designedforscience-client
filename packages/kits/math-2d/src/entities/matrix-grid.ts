import { defineRenderer, svg, type Tone } from '@dfs/engine';
import { color, INK, LINE } from '../draw';
import { frameOf, sx, sy, type Frame } from './frame';
import { vectorRenderer, type VectorEntity } from './vector';

/**
 * The grid lines of the plane after the 2 × 2 matrix [[a, b], [c, d]], drawn on
 * a graph frame and clipped to it. Column 1 (a, c) is where i lands, column 2
 * (b, d) is where j lands. All four entries are plain numbers, so tweening
 * them from 1, 0, 0, 1 animates the identity into any matrix. det = 0 is fine:
 * the lines fall onto one line (or a point) without breaking.
 */
export interface MatrixGridEntity extends Frame {
	type: 'matrixGrid';
	a: number;
	b: number;
	c: number;
	d: number;
	/** Grid lines are drawn for k = −range…range (default 10). */
	range?: number;
	/** Spacing between grid lines in graph units (default 1). */
	step?: number;
	tone?: Tone;
	/** Faint copy of the untransformed grid underneath. */
	original?: boolean;
	/** Thick arrows for the images of i (error tone) and j (result tone). Default true. */
	basis?: boolean;
	iLabel?: string;
	jLabel?: string;
	/** Fill opacity for the image of the unit square (0 or undefined = none). */
	square?: number;
	squareTone?: Tone;
	[k: string]: unknown;
}

type Seg = { x0: number; y0: number; x1: number; y1: number };

/**
 * Clip the infinite line p + t·v to the box [xmin, xmax] × [ymin, ymax]
 * (Liang–Barsky). Returns the visible piece, or null.
 */
export function clipInfiniteLine(
	px: number,
	py: number,
	vx: number,
	vy: number,
	box: Pick<Frame, 'xmin' | 'xmax' | 'ymin' | 'ymax'>
): Seg | null {
	if (Math.hypot(vx, vy) < 1e-12) return null;
	let t0 = -Infinity;
	let t1 = Infinity;
	const edges: [number, number][] = [
		[-vx, px - box.xmin],
		[vx, box.xmax - px],
		[-vy, py - box.ymin],
		[vy, box.ymax - py]
	];
	for (const [p, q] of edges) {
		if (Math.abs(p) < 1e-12) {
			if (q < 0) return null;
			continue;
		}
		const r = q / p;
		if (p < 0) t0 = Math.max(t0, r);
		else t1 = Math.min(t1, r);
		if (t0 > t1) return null;
	}
	if (!Number.isFinite(t0) || !Number.isFinite(t1) || t1 - t0 < 1e-9) return null;
	return { x0: px + t0 * vx, y0: py + t0 * vy, x1: px + t1 * vx, y1: py + t1 * vy };
}

/**
 * The visible grid lines (in graph units) of the transformed plane, with `k`
 * (the line's original coordinate) and the family: 'v' lines were x = k
 * (they now run along j), 'h' lines were y = k (they now run along i).
 */
export function matrixGridLines(
	e: Pick<MatrixGridEntity, 'a' | 'b' | 'c' | 'd' | 'range' | 'step' | keyof Frame>
) {
	const step = e.step && e.step > 0 ? e.step : 1;
	const n = Math.min(200, Math.floor((e.range ?? 10) / step));
	const out: (Seg & { k: number; family: 'v' | 'h' })[] = [];
	for (let i = -n; i <= n; i++) {
		const k = Math.round(i * step * 1e9) / 1e9;
		// x = k  ↦  k·(a, c) + t·(b, d)
		const v = clipInfiniteLine(k * e.a, k * e.c, e.b, e.d, e);
		if (v) out.push({ ...v, k, family: 'v' });
		// y = k  ↦  k·(b, d) + t·(a, c)
		const h = clipInfiniteLine(k * e.b, k * e.d, e.a, e.c, e);
		if (h) out.push({ ...h, k, family: 'h' });
	}
	return out;
}

export const matrixGridRenderer = defineRenderer<MatrixGridEntity>((g, e) => {
	const f = frameOf(e);
	const c = color(e.tone, 'blue');
	const draw = (s: Seg, attrs: Record<string, string | number>) =>
		svg('line', { x1: sx(f, s.x0), y1: sy(f, s.y0), x2: sx(f, s.x1), y2: sy(f, s.y1), ...attrs });
	if (e.original) {
		for (const s of matrixGridLines({ ...e, a: 1, b: 0, c: 0, d: 1 }))
			g.append(draw(s, { stroke: LINE, 'stroke-width': s.k === 0 ? 1.6 : 1, opacity: 0.8 }));
	}
	if (e.square) {
		const pts = [
			[0, 0],
			[e.a, e.c],
			[e.a + e.b, e.c + e.d],
			[e.b, e.d]
		];
		g.append(
			svg('path', {
				d: pts.map(([x, y], i) => `${i ? 'L' : 'M'} ${sx(f, x!)} ${sy(f, y!)}`).join(' ') + ' Z',
				fill: color(e.squareTone, 'given'),
				'fill-opacity': e.square,
				stroke: color(e.squareTone, 'given'),
				'stroke-width': 1.5
			})
		);
	}
	const lines = matrixGridLines(e);
	for (const s of lines)
		if (s.k !== 0)
			g.append(
				draw(s, { stroke: c, 'stroke-width': 1.3, opacity: 0.55, 'stroke-linecap': 'round' })
			);
	// The images of the axes on top, darker.
	for (const s of lines)
		if (s.k === 0) g.append(draw(s, { stroke: INK, 'stroke-width': 2, 'stroke-linecap': 'round' }));
	if (e.basis ?? true) {
		// Labels go outside the wedge between the two arrows.
		const pos = e.a * e.d - e.b * e.c >= 0;
		const base = { type: 'vector' as const, ...f, x0: 0, y0: 0, width: 4, labelAt: 0.7 };
		const iv: VectorEntity = {
			...base,
			x1: e.a,
			y1: e.c,
			tone: 'error',
			label: e.iLabel,
			labelSide: pos ? 'right' : 'left'
		};
		const jv: VectorEntity = {
			...base,
			x1: e.b,
			y1: e.d,
			tone: 'result',
			label: e.jLabel,
			labelSide: pos ? 'left' : 'right'
		};
		vectorRenderer.render(g, iv);
		vectorRenderer.render(g, jv);
	}
});

export const matrixGrid = (
	f: Frame,
	a: number,
	b: number,
	c: number,
	d: number,
	o: Partial<MatrixGridEntity> = {}
): MatrixGridEntity => ({
	type: 'matrixGrid',
	...f,
	a,
	b,
	c,
	d,
	...o
});
