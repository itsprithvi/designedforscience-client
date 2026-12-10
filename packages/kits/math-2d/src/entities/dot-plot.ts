import { defineRenderer, svg, type Tone } from '@dfs/engine';
import { color, INK, label } from '../draw';
import { sx, type Frame } from './frame';

/**
 * Dot plot on a frame's x-scale: one dot per value, sitting on a baseline
 * (default: the frame's bottom edge); repeated values stack upwards.
 * Pair with a `numberLine` (x = frame x, width = frame w, same min/max).
 */
export interface DotPlotEntity extends Frame {
	type: 'dotPlot';
	values: number[];
	/** Scene y of the baseline (default y + h). */
	base?: number;
	/** Dot radius (default 8). */
	r?: number;
	tone?: Tone;
	/** Colour per value index (overrides `tone`). */
	tones?: Tone[];
	/** Each value on its own row (row i = value index i), for distance segments. */
	unstack?: boolean;
	/** Dashed vertical line at this x value. */
	mean?: number;
	/** Text above the mean line (default 'mean'). */
	meanLabel?: string;
	[k: string]: unknown;
}

/** Scene centre of each dot, in the order of `values`. */
export function dotPositions(e: DotPlotEntity): { x: number; y: number }[] {
	const r = e.r ?? 8;
	const base = e.base ?? e.y + e.h;
	const seen = new Map<number, number>();
	return e.values.map((v, i) => {
		let row = i;
		if (!e.unstack) {
			const key = Math.round(v * 1e6);
			row = seen.get(key) ?? 0;
			seen.set(key, row + 1);
		}
		return { x: sx(e, v), y: base - r - 2 - row * (e.unstack ? r * 2.6 : r * 2 + 2) };
	});
}

export const dotPlotRenderer = defineRenderer<DotPlotEntity>((g, e) => {
	const r = e.r ?? 8;
	const base = e.base ?? e.y + e.h;
	if (e.mean !== undefined && Number.isFinite(e.mean)) {
		const mx = sx(e, e.mean);
		g.append(
			svg('line', {
				x1: mx,
				x2: mx,
				y1: base,
				y2: e.y,
				stroke: color('accent'),
				'stroke-width': 2.5,
				'stroke-dasharray': '7 5'
			}),
			label(mx, e.y - 14, e.meanLabel ?? 'mean', {
				size: 15,
				strong: true,
				color: color('accent'),
				halo: true
			})
		);
	}
	dotPositions(e).forEach((p, i) =>
		g.append(
			svg('circle', {
				cx: p.x,
				cy: p.y,
				r,
				fill: color(e.tones?.[i] ?? e.tone, 'blue'),
				stroke: INK,
				'stroke-width': 1.4
			})
		)
	);
});

export const dotPlot = (
	f: Frame,
	values: number[],
	o: Partial<DotPlotEntity> = {}
): DotPlotEntity => ({
	type: 'dotPlot',
	...f,
	values,
	...o
});
