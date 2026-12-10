import { defineRenderer, svg, type Tone } from '@dfs/engine';
import { color, INK, label, PAPER, shadedSet, whole } from '../draw';

/** A strip split into parts (fraction bar / bar model), some shaded. */
export interface BarEntity {
	type: 'bar';
	/** Top-left corner. */
	x: number;
	y: number;
	w: number;
	h: number;
	parts: number;
	shaded?: number | number[];
	tone?: Tone;
	/** Relative widths for unequal parts (length = parts). */
	widths?: number[];
	/** One label inside each part. */
	partLabels?: string[];
	/** Label above the bar (e.g. "$\\frac{3}{4}$" or "total 20"). */
	label?: string;
	/** Label below the bar. */
	below?: string;
	[k: string]: unknown;
}

export const barRenderer = defineRenderer<BarEntity>((g, e) => {
	const parts = Math.max(1, whole(e.parts));
	const weights = e.widths?.length === parts ? e.widths : Array<number>(parts).fill(1);
	const total = weights.reduce((a, b) => a + b, 0);
	const shaded = shadedSet(e.shaded, parts);
	const fill = color(e.tone, 'given');
	let x = e.x;
	weights.forEach((wt, i) => {
		const w = (wt / total) * e.w;
		g.append(
			svg('rect', {
				x,
				y: e.y,
				width: w,
				height: e.h,
				fill: shaded.has(i) ? fill : PAPER,
				stroke: INK,
				'stroke-width': 1.5
			})
		);
		const pl = e.partLabels?.[i];
		if (pl)
			g.append(
				label(x + w / 2, e.y + e.h / 2, pl, { size: Math.min(18, e.h * 0.45), w: Math.max(w, 30) })
			);
		x += w;
	});
	g.append(
		svg('rect', {
			x: e.x,
			y: e.y,
			width: e.w,
			height: e.h,
			fill: 'none',
			stroke: INK,
			'stroke-width': 2.2
		})
	);
	if (e.label)
		g.append(label(e.x + e.w / 2, e.y - 30, e.label, { size: 20, strong: true, w: e.w }));
	if (e.below) g.append(label(e.x + e.w / 2, e.y + e.h + 22, e.below, { size: 16, w: e.w }));
});

export const bar = (
	x: number,
	y: number,
	w: number,
	parts: number,
	o: Partial<BarEntity> = {}
): BarEntity => ({ type: 'bar', x, y, w, h: 48, parts, ...o });
