import { defineRenderer, svg, type Tone } from '@dfs/engine';
import { color, INK, label } from '../draw';

/**
 * Sets inside sets (ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ): nested rounded rectangles sharing a
 * bottom-left corner, outermost first, plus items placed by the lesson.
 */
export interface NestedSetsEntity {
	type: 'nestedSets';
	/** Outer box top-left and size. */
	x: number;
	y: number;
	w: number;
	h: number;
	/** Outermost first. */
	sets: { label: string; tone?: Tone }[];
	/** Free items (numbers) at scene positions. */
	items?: { text: string; x: number; y: number; tone?: Tone }[];
	/** Highlight one set by index. */
	glow?: number;
	[k: string]: unknown;
}

export const nestedSetsRenderer = defineRenderer<NestedSetsEntity>((g, e) => {
	const n = e.sets.length;
	e.sets.forEach((s, i) => {
		const shrink = i / n;
		const w = e.w * (1 - shrink * 0.78);
		const h = e.h * (1 - shrink * 0.72);
		const x = e.x + 10 * i;
		const y = e.y + e.h - h - 10 * i;
		const c = color(s.tone, (['blue', 'teal', 'given', 'result', 'unknown'] as const)[i % 5]);
		g.append(
			svg('rect', {
				x,
				y,
				width: w,
				height: h,
				rx: 18,
				fill: c,
				'fill-opacity': e.glow === i ? 0.35 : 0.12,
				stroke: INK,
				'stroke-width': e.glow === i ? 3 : 1.6
			}),
			label(x + w - 12, y + 18, s.label, { size: 17, strong: true, anchor: 'end' })
		);
	});
	for (const it of e.items ?? [])
		g.append(
			label(it.x, it.y, it.text, {
				size: 18,
				strong: true,
				color: it.tone ? color(it.tone) : undefined
			})
		);
});

export const nestedSets = (
	x: number,
	y: number,
	w: number,
	h: number,
	sets: NestedSetsEntity['sets'],
	o: Partial<NestedSetsEntity> = {}
): NestedSetsEntity => ({
	type: 'nestedSets',
	x,
	y,
	w,
	h,
	sets,
	...o
});
