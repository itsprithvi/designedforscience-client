import { defineRenderer, svg, type Tone } from '@dfs/engine';
import { color, label } from '../draw';
import { frameOf, sx, sy, type Frame } from './frame';

/**
 * The half-plane a·x + b·y ≤ c (or ≥ with `greater`), shaded inside a graph
 * frame, with its boundary line solid (≤, ≥) or dashed (<, >).
 */
export interface RegionEntity extends Frame {
	type: 'region';
	a: number;
	b: number;
	c: number;
	greater?: boolean;
	/** Strict inequality: dashed boundary. */
	strict?: boolean;
	tone?: Tone;
	opacity?: number;
	label?: string;
	[k: string]: unknown;
}

/** Clip a convex polygon (data units) to the half-plane a·x + b·y ≤ c. */
function clipHalf(poly: [number, number][], a: number, b: number, c: number): [number, number][] {
	const inside = (p: [number, number]) => a * p[0] + b * p[1] <= c + 1e-9;
	const out: [number, number][] = [];
	for (let i = 0; i < poly.length; i++) {
		const p = poly[i]!;
		const q = poly[(i + 1) % poly.length]!;
		const pin = inside(p);
		const qin = inside(q);
		if (pin) out.push(p);
		if (pin !== qin) {
			const fp = a * p[0] + b * p[1] - c;
			const fq = a * q[0] + b * q[1] - c;
			const t = fp / (fp - fq);
			out.push([p[0] + t * (q[0] - p[0]), p[1] + t * (q[1] - p[1])]);
		}
	}
	return out;
}

export const regionRenderer = defineRenderer<RegionEntity>((g, e) => {
	const f = frameOf(e);
	const s = e.greater ? -1 : 1;
	const box: [number, number][] = [
		[f.xmin, f.ymin],
		[f.xmax, f.ymin],
		[f.xmax, f.ymax],
		[f.xmin, f.ymax]
	];
	const poly = clipHalf(box, s * e.a, s * e.b, s * e.c);
	const c = color(e.tone, 'result');
	if (poly.length >= 3)
		g.append(
			svg('path', {
				d: poly.map((p, i) => `${i ? 'L' : 'M'} ${sx(f, p[0])} ${sy(f, p[1])}`).join(' ') + ' Z',
				fill: c,
				'fill-opacity': e.opacity ?? 0.18
			})
		);
	// Boundary a·x + b·y = c, clipped to the frame.
	const edge = clipHalf(clipHalf(box, e.a, e.b, e.c), -e.a, -e.b, -e.c);
	if (edge.length >= 2) {
		const xs = edge.map((p) => [sx(f, p[0]), sy(f, p[1])] as const);
		xs.sort((p, q) => p[0] - q[0] || p[1] - q[1]);
		const [p0, p1] = [xs[0]!, xs[xs.length - 1]!];
		g.append(
			svg('line', {
				x1: p0[0],
				y1: p0[1],
				x2: p1[0],
				y2: p1[1],
				stroke: c,
				'stroke-width': 2.5,
				'stroke-dasharray': e.strict ? '8 6' : undefined
			})
		);
		if (e.label)
			g.append(
				label(p1[0] - 8, p1[1] - 16, e.label, {
					size: 15,
					strong: true,
					color: c,
					anchor: 'end',
					halo: true
				})
			);
	}
});

export const region = (
	f: Frame,
	a: number,
	b: number,
	c: number,
	o: Partial<RegionEntity> = {}
): RegionEntity => ({
	type: 'region',
	...f,
	a,
	b,
	c,
	...o
});
