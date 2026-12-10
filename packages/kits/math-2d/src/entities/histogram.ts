import { defineRenderer, svg, type Tone } from '@dfs/engine';
import { color, INK, label } from '../draw';
import { sx, sy, type Frame } from './frame';

/**
 * Histogram on a frame: touching bars over class boundaries `edges`
 * (n + 1 numbers, widths may differ) with `heights` (n numbers: frequency or
 * frequency density). Pair it with `axes` on the same frame for ticks.
 */
export interface HistogramEntity extends Frame {
	type: 'histogram';
	edges: number[];
	heights: number[];
	tone?: Tone;
	/** Text inside each bar (e.g. its area); '' = none. */
	areaLabels?: string[];
	/** A faint second histogram behind (same edges). */
	ghost?: number[];
	ghostTone?: Tone;
	/** Bar indices to emphasise; the others fade. */
	highlight?: number[];
	[k: string]: unknown;
}

/** Scene rectangle of each bar: left x, top y, width, height. */
export function histogramBars(
	e: Frame & { edges: number[] },
	heights: number[]
): { x: number; y: number; w: number; h: number }[] {
	const base = sy(e, Math.max(e.ymin, Math.min(e.ymax, 0)));
	return heights.map((v, i) => {
		const x0 = sx(e, e.edges[i] ?? 0);
		const x1 = sx(e, e.edges[i + 1] ?? e.edges[i] ?? 0);
		const top = sy(e, Math.max(e.ymin, Math.min(e.ymax, v)));
		return { x: x0, y: Math.min(top, base), w: x1 - x0, h: Math.abs(base - top) };
	});
}

export const histogramRenderer = defineRenderer<HistogramEntity>((g, e) => {
	const c = color(e.tone, 'blue');
	const hi = new Set(e.highlight ?? []);
	if (e.ghost)
		for (const b of histogramBars(e, e.ghost))
			g.append(
				svg('rect', {
					x: b.x,
					y: b.y,
					width: Math.max(0, b.w),
					height: b.h,
					fill: color(e.ghostTone, 'muted'),
					'fill-opacity': 0.25,
					stroke: color(e.ghostTone, 'muted'),
					'stroke-width': 1.2,
					'stroke-dasharray': '5 4'
				})
			);
	const bars = histogramBars(e, e.heights);
	bars.forEach((b, i) =>
		g.append(
			svg('rect', {
				x: b.x,
				y: b.y,
				width: Math.max(0, b.w),
				height: b.h,
				fill: c,
				'fill-opacity': hi.size && !hi.has(i) ? 0.25 : 0.55,
				stroke: INK,
				'stroke-width': hi.has(i) ? 3 : 1.4
			})
		)
	);
	bars.forEach((b, i) => {
		const t = e.areaLabels?.[i];
		if (!t) return;
		const inside = b.h >= 30;
		g.append(
			label(b.x + b.w / 2, inside ? b.y + b.h / 2 : b.y - 14, t, {
				size: 15,
				strong: true,
				halo: true,
				w: inside ? b.w - 4 : undefined
			})
		);
	});
});

export const histogram = (
	f: Frame,
	edges: number[],
	heights: number[],
	o: Partial<HistogramEntity> = {}
): HistogramEntity => ({ type: 'histogram', ...f, edges, heights, ...o });
