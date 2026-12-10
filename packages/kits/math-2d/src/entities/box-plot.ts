import { defineRenderer, svg, type Tone } from '@dfs/engine';
import { color, INK, label } from '../draw';
import { formatNumber } from '../format';
import { sx, type Frame } from './frame';

/**
 * Box plot on a frame's x-scale. It fills the frame's own vertical band
 * (y … y + h), so place it with `boxPlot({ ...f, y: 300, h: 50 }, five)`
 * to share the x-scale of a dot plot or number line.
 */
export interface BoxPlotEntity extends Frame {
	type: 'boxPlot';
	/** [min, Q1, median, Q3, max]. */
	five: number[];
	/** 1 = five ticks, 2 = + box, 3 = + whiskers (default 3); tweens smoothly between. */
	stage?: number;
	outliers?: number[];
	tone?: Tone;
	/** Numbers under the five ticks. */
	labels?: boolean;
	/** Quarters to shade: 0 = min–Q1, 1 = Q1–median, 2 = median–Q3, 3 = Q3–max. */
	highlight?: number[];
	[k: string]: unknown;
}

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

export const boxPlotRenderer = defineRenderer<BoxPlotEntity>((g, e) => {
	const c = color(e.tone, 'blue');
	const stage = e.stage ?? 3;
	const [lo = 0, q1 = 0, , q3 = 0, hi = 0] = e.five;
	const X = (v: number) => sx(e, v);
	const top = e.y;
	const bot = e.y + e.h;
	const mid = e.y + e.h / 2;
	for (const q of e.highlight ?? []) {
		const a = e.five[q];
		const b = e.five[q + 1];
		if (a === undefined || b === undefined) continue;
		g.append(
			svg('rect', {
				x: X(a),
				y: top - 4,
				width: Math.max(0, X(b) - X(a)),
				height: e.h + 8,
				fill: color('accent'),
				opacity: 0.22
			})
		);
	}
	const boxA = clamp01(stage - 1);
	if (boxA > 0)
		g.append(
			svg('rect', {
				x: X(q1),
				y: top,
				width: Math.max(0, X(q3) - X(q1)),
				height: e.h,
				fill: c,
				'fill-opacity': 0.3 * boxA,
				stroke: c,
				'stroke-width': 2.5,
				opacity: boxA
			})
		);
	const wk = clamp01(stage - 2);
	if (wk > 0) {
		const w = { stroke: c, 'stroke-width': 2.5 };
		g.append(
			svg('line', { x1: X(q1), x2: X(q1) + (X(lo) - X(q1)) * wk, y1: mid, y2: mid, ...w }),
			svg('line', { x1: X(q3), x2: X(q3) + (X(hi) - X(q3)) * wk, y1: mid, y2: mid, ...w })
		);
	}
	e.five.forEach((v, i) => {
		const inner = i >= 1 && i <= 3;
		const half = inner ? e.h / 2 : e.h / 4;
		g.append(
			svg('line', {
				x1: X(v),
				x2: X(v),
				y1: mid - half,
				y2: mid + half,
				stroke: i === 2 ? INK : c,
				'stroke-width': i === 2 ? 4 : 2.5,
				'stroke-linecap': 'round'
			})
		);
		if (e.labels) g.append(label(X(v), bot + 16, formatNumber(v), { size: 14, halo: true }));
	});
	for (const o of e.outliers ?? []) {
		const ox = X(o);
		const s = 7;
		g.append(
			svg('path', {
				d: `M ${ox - s} ${mid - s} L ${ox + s} ${mid + s} M ${ox + s} ${mid - s} L ${ox - s} ${mid + s}`,
				stroke: color('error'),
				'stroke-width': 2.5,
				'stroke-linecap': 'round'
			})
		);
		if (e.labels) g.append(label(ox, bot + 16, formatNumber(o), { size: 14, halo: true }));
	}
});

export const boxPlot = (
	f: Frame,
	five: number[],
	o: Partial<BoxPlotEntity> = {}
): BoxPlotEntity => ({
	type: 'boxPlot',
	...f,
	five,
	...o
});
