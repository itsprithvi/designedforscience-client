import { defineRenderer, svg, type Tone } from '@dfs/engine';
import { color, label } from '../draw';
import { frameOf, sx, sy, type Frame } from './frame';

/**
 * A straight line across a graph frame, clipped to it: y = m·x + c, or a
 * vertical line x = a when `vertical` is set (then `c` is a).
 */
export interface LineEntity extends Frame {
	type: 'line';
	m: number;
	c: number;
	vertical?: boolean;
	tone?: Tone;
	dashed?: boolean;
	width?: number;
	label?: string;
	/** Where along the visible line to put the label (0–1). */
	labelAt?: number;
	[k: string]: unknown;
}

/** Clip y = m x + c (or x = c) to the frame; returns the visible segment in data units. */
export function clipLine(e: Pick<LineEntity, 'm' | 'c' | 'vertical' | keyof Frame>) {
	if (e.vertical)
		return e.c < e.xmin || e.c > e.xmax ? null : { x0: e.c, y0: e.ymin, x1: e.c, y1: e.ymax };
	const pts: [number, number][] = [];
	const add = (x: number, y: number) => {
		if (x >= e.xmin - 1e-9 && x <= e.xmax + 1e-9 && y >= e.ymin - 1e-9 && y <= e.ymax + 1e-9)
			pts.push([x, y]);
	};
	add(e.xmin, e.m * e.xmin + e.c);
	add(e.xmax, e.m * e.xmax + e.c);
	if (e.m !== 0) {
		add((e.ymin - e.c) / e.m, e.ymin);
		add((e.ymax - e.c) / e.m, e.ymax);
	}
	if (pts.length < 2) return null;
	pts.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
	const a = pts[0]!;
	const b = pts[pts.length - 1]!;
	return { x0: a[0], y0: a[1], x1: b[0], y1: b[1] };
}

export const lineRenderer = defineRenderer<LineEntity>((g, e) => {
	const f = frameOf(e);
	const seg = clipLine(e);
	if (!seg) return;
	const c = color(e.tone, 'blue');
	const x0 = sx(f, seg.x0);
	const y0 = sy(f, seg.y0);
	const x1 = sx(f, seg.x1);
	const y1 = sy(f, seg.y1);
	g.append(
		svg('line', {
			x1: x0,
			y1: y0,
			x2: x1,
			y2: y1,
			stroke: c,
			'stroke-width': e.width ?? 3,
			'stroke-linecap': 'round',
			'stroke-dasharray': e.dashed ? '9 7' : undefined
		})
	);
	if (e.label) {
		const t = e.labelAt ?? 0.85;
		g.append(
			label(x0 + (x1 - x0) * t + 10, y0 + (y1 - y0) * t - 16, e.label, {
				size: 16,
				strong: true,
				halo: true,
				color: c,
				anchor: 'start'
			})
		);
	}
});

export const line = (f: Frame, m: number, c: number, o: Partial<LineEntity> = {}): LineEntity => ({
	type: 'line',
	...f,
	m,
	c,
	...o
});

/** The line through two graph points (vertical if x1 = x2). */
export function lineThrough(
	f: Frame,
	p: [number, number],
	q: [number, number],
	o: Partial<LineEntity> = {}
): LineEntity {
	if (p[0] === q[0]) return line(f, 0, p[0], { vertical: true, ...o });
	const m = (q[1] - p[1]) / (q[0] - p[0]);
	return line(f, m, p[1] - m * p[0], o);
}
