import { defineRenderer, svg, type Tone } from '@dfs/engine';
import { color, INK, label, LINE, PAPER } from '../draw';
import { formatNumber } from '../format';

/** Bar chart: one or more series of bars over category labels. */
export interface ChartEntity {
	type: 'chart';
	/** Top-left of the plotting area. */
	x: number;
	y: number;
	w: number;
	h: number;
	categories: string[];
	/** series[s][i] = value of series s in category i. */
	series: number[][];
	/** Colour per series. */
	tones?: Tone[];
	/** Colour per category (overrides `tones`). */
	catTones?: Tone[];
	/** Top of the value axis. */
	max: number;
	/** Bottom of the value axis (default 0). When ≠ 0 a jagged break is drawn on the axis. */
	min?: number;
	/** Print each bar's value above it. */
	values?: boolean;
	/** Per-category text above the bars (e.g. "?"); replaces the value there. '' = none. */
	marks?: string[];
	/** Category indices drawn as a dashed outline with no fill (unknown / missing bars). */
	dashed?: number[];
	/** Category indices to emphasise; the other bars fade. */
	highlight?: number[];
	/** Value-axis tick step, with numbers. */
	ticks?: number;
	/** Value-axis title, written above the axis. */
	yLabel?: string;
	/** Empty fraction of each category slot, 0–1 (default 0.3); 0 = touching bars. */
	gap?: number;
	legend?: string[];
	[k: string]: unknown;
}

export const chartRenderer = defineRenderer<ChartEntity>((g, e) => {
	const n = e.categories.length;
	const groupW = e.w / Math.max(1, n);
	const s = e.series.length;
	const gap = Math.max(0, Math.min(0.9, e.gap ?? 0.3));
	const barW = (groupW * (1 - gap)) / Math.max(1, s);
	// The original look trims 3 units between bars; touching bars trim nothing.
	const trim = e.gap === undefined ? 3 : gap > 0 ? Math.min(3, barW * 0.1) : 0;
	const min = e.min ?? 0;
	const span = e.max - min || 1;
	const vy = (v: number) => e.y + e.h - (Math.max(0, Math.min(e.max, v) - min) / span) * e.h;
	const dashed = new Set(e.dashed ?? []);
	const hi = new Set(e.highlight ?? []);
	const base = e.y + e.h;

	if (e.ticks && e.ticks > 0) {
		for (let v = Math.ceil(min / e.ticks) * e.ticks; v <= e.max + 1e-9; v += e.ticks) {
			const ty = vy(v);
			g.append(
				svg('line', {
					x1: e.x,
					x2: e.x + e.w,
					y1: ty,
					y2: ty,
					stroke: LINE,
					'stroke-width': 0.8,
					opacity: 0.5
				}),
				svg('line', { x1: e.x - 5, x2: e.x, y1: ty, y2: ty, stroke: INK, 'stroke-width': 1.4 }),
				label(e.x - 9, ty, formatNumber(Math.round(v * 1e6) / 1e6), { size: 14, anchor: 'end' })
			);
		}
	}
	g.append(
		svg('line', { x1: e.x, x2: e.x + e.w, y1: base, y2: base, stroke: INK, 'stroke-width': 2 }),
		svg('line', {
			x1: e.x,
			x2: e.x,
			y1: e.y,
			y2: base,
			stroke: e.ticks ? INK : LINE,
			'stroke-width': e.ticks ? 1.6 : 1
		})
	);
	if (min !== 0) {
		// Axis break: a white gap with a zig-zag just above the base line.
		const by = base - 14;
		g.append(
			svg('rect', { x: e.x - 8, y: by - 6, width: 16, height: 12, fill: PAPER }),
			svg('path', {
				d: `M ${e.x - 8} ${by + 2} l 4 -6 l 4 8 l 4 -8 l 4 6`,
				fill: 'none',
				stroke: INK,
				'stroke-width': 1.6,
				'stroke-linejoin': 'round'
			})
		);
	}
	e.categories.forEach((cat, i) => {
		const gx = e.x + i * groupW + (groupW * gap) / 2;
		const isDashed = dashed.has(i);
		const faded = hi.size > 0 && !hi.has(i);
		let top = base;
		e.series.forEach((ser, k) => {
			const v = Math.max(min, ser[i] ?? 0);
			const by = vy(v);
			top = Math.min(top, by);
			const bx = gx + k * barW;
			g.append(
				svg('rect', {
					x: bx,
					y: by,
					width: Math.max(0, barW - trim),
					height: base - by,
					fill: isDashed ? 'none' : color(e.catTones?.[i] ?? e.tones?.[k], k ? 'blue' : 'given'),
					stroke: INK,
					'stroke-width': hi.has(i) ? 3 : 1.3,
					'stroke-dasharray': isDashed ? '6 4' : undefined,
					opacity: faded ? 0.35 : undefined
				})
			);
			if (e.values && !e.marks?.[i] && !isDashed)
				g.append(
					label(bx + (barW - trim) / 2, by - 12, String(Math.round(v * 100) / 100), {
						size: 14,
						color: faded ? 'var(--muted)' : undefined
					})
				);
		});
		const mark = e.marks?.[i];
		if (mark)
			g.append(
				label(gx + (barW * s - trim) / 2, top - 14, mark, { size: 16, strong: true, halo: true })
			);
		g.append(label(e.x + i * groupW + groupW / 2, base + 16, cat, { size: 14, w: groupW + 6 }));
	});
	if (e.yLabel)
		g.append(label(e.x - 4, e.y - 18, e.yLabel, { size: 15, strong: true, anchor: 'start' }));
	const legendX = e.yLabel ? e.x + e.w - (e.legend?.length ?? 0) * 140 + 10 : e.x + 10;
	e.legend?.forEach((name, k) => {
		const lx = legendX + k * 140;
		g.append(
			svg('rect', {
				x: lx,
				y: e.y - 26,
				width: 14,
				height: 14,
				fill: color(e.tones?.[k], k ? 'blue' : 'given'),
				stroke: INK
			}),
			label(lx + 20, e.y - 19, name, { size: 14, anchor: 'start', w: 120 })
		);
	});
});

export const chart = (
	x: number,
	y: number,
	w: number,
	h: number,
	categories: string[],
	series: number[][],
	o: Partial<ChartEntity> = {}
): ChartEntity => ({
	type: 'chart',
	x,
	y,
	w,
	h,
	categories,
	series,
	max: Math.max(1, ...series.flat()),
	...o
});
