import { defineRenderer, svg, type Tone } from '@dfs/engine';
import { color, label } from '../draw';
import { frameOf, sx, sy, type Frame } from './frame';
import { uid } from '../uid';

/**
 * A curve (and/or dots) in data coordinates on a frame. Points are a flat
 * [x0, y0, x1, y1, …] array, so curves tween smoothly between steps.
 */
export interface PlotEntity extends Frame {
	type: 'plot';
	points: number[];
	/** Extra dots, also flat [x, y, …]. */
	dots?: number[];
	/** Hollow dots (excluded end points), flat [x, y, …]. */
	open?: number[];
	tone?: Tone;
	dashed?: boolean;
	label?: string;
	width?: number;
	[k: string]: unknown;
}

export const plotRenderer = defineRenderer<PlotEntity>((g, e) => {
	const c = color(e.tone, 'result');
	const f = frameOf(e);
	// Unique per render: two plots with the same frame position but different
	// heights must not share a clip (the first one would cut off the second).
	const id = uid('plot-clip');
	g.append(
		svg('clipPath', { id }, [
			svg('rect', { x: e.x - 2, y: e.y - 2, width: e.w + 4, height: e.h + 4 })
		])
	);
	// A non-finite y (NaN) breaks the curve, e.g. 1/x at 0 or between steps.
	let d = '';
	let pen = false;
	for (let i = 0; i + 1 < e.points.length; i += 2) {
		const x = e.points[i]!;
		const y = e.points[i + 1]!;
		if (!Number.isFinite(y)) {
			pen = false;
			continue;
		}
		d += `${pen ? 'L' : 'M'} ${sx(f, x)} ${sy(f, y)} `;
		pen = true;
	}
	if (d)
		g.append(
			svg('path', {
				d,
				fill: 'none',
				stroke: c,
				'stroke-width': e.width ?? 3,
				'stroke-linejoin': 'round',
				'stroke-dasharray': e.dashed ? '8 6' : undefined,
				'clip-path': `url(#${id})`
			})
		);
	const dots = e.dots ?? [];
	for (let i = 0; i + 1 < dots.length; i += 2)
		g.append(
			svg('circle', {
				cx: sx(f, dots[i]!),
				cy: sy(f, dots[i + 1]!),
				r: 6,
				fill: c,
				stroke: 'var(--ink)',
				'stroke-width': 1.5
			})
		);
	const open = e.open ?? [];
	for (let i = 0; i + 1 < open.length; i += 2)
		g.append(
			svg('circle', {
				cx: sx(f, open[i]!),
				cy: sy(f, open[i + 1]!),
				r: 6,
				fill: 'var(--paper)',
				stroke: c,
				'stroke-width': 2.5
			})
		);
	if (e.label && e.points.length >= 2) {
		const n = e.points.length;
		g.append(
			label(sx(f, e.points[n - 2]!) - 6, sy(f, e.points[n - 1]!) - 18, e.label, {
				size: 16,
				strong: true,
				halo: true,
				color: c,
				anchor: 'end'
			})
		);
	}
});

/** Sample y = fn(x) at `n` points across the frame's x range (or [from, to]). */
export function sample(
	f: Frame,
	fn: (x: number) => number,
	n = 80,
	from = f.xmin,
	to = f.xmax
): number[] {
	const out: number[] = [];
	for (let i = 0; i <= n; i++) {
		const x = from + ((to - from) * i) / n;
		out.push(x, fn(x));
	}
	return out;
}

export const plot = (f: Frame, points: number[], o: Partial<PlotEntity> = {}): PlotEntity => ({
	type: 'plot',
	...f,
	points,
	...o
});
