import { defineRenderer, svg } from '@dfs/engine';
import { INK, isTall, label, LINE } from '../draw';

/**
 * Worked-calculation card that sits beside the picture. Lines may contain
 * `$…$` math; reveal them one per step by raising `shown`.
 */
export interface PanelEntity {
	type: 'panel';
	/** Top-left corner. */
	x: number;
	y: number;
	w: number;
	lines: string[];
	/** How many lines are visible (default: all). */
	shown?: number;
	title?: string;
	/** Index of a line to highlight. */
	highlight?: number;
	lineH: number;
	size: number;
	[k: string]: unknown;
}

/** Height of each line: lines with fractions get 1.6 × the normal height. */
export const panelLineHeights = (e: Pick<PanelEntity, 'lines' | 'lineH'>) =>
	e.lines.map((l) => (isTall(l) ? Math.round(e.lineH * 1.6) : e.lineH));

export const panelRenderer = defineRenderer<PanelEntity>((g, e) => {
	const shown = Math.min(e.lines.length, Math.round(e.shown ?? e.lines.length));
	const top = e.title ? 34 : 10;
	const heights = panelLineHeights(e);
	const h = top + (heights.reduce((a, b) => a + b, 0) || e.lineH) + 10;
	g.append(
		svg('rect', { x: e.x + 3, y: e.y + 4, width: e.w, height: h, rx: 10, fill: INK, opacity: 0.9 }),
		svg('rect', {
			x: e.x,
			y: e.y,
			width: e.w,
			height: h,
			rx: 10,
			fill: 'var(--sheet)',
			stroke: INK,
			'stroke-width': 1.6
		})
	);
	if (e.title) {
		g.append(
			label(e.x + 14, e.y + 18, e.title, {
				anchor: 'start',
				size: 12,
				strong: true,
				color: 'var(--muted)',
				w: e.w - 28
			})
		);
		g.append(
			svg('line', { x1: e.x + 10, x2: e.x + e.w - 10, y1: e.y + 32, y2: e.y + 32, stroke: LINE })
		);
	}
	let y = e.y + top;
	e.lines.slice(0, shown).forEach((line, i) => {
		const lh = heights[i]!;
		const cy = y + lh / 2;
		if (e.highlight === i)
			g.append(
				svg('rect', {
					x: e.x + 6,
					y: y + 2,
					width: e.w - 12,
					height: lh - 4,
					rx: 6,
					fill: 'var(--green)'
				})
			);
		g.append(label(e.x + 14, cy, line, { anchor: 'start', size: e.size, w: e.w - 28, h: lh }));
		y += lh;
	});
});

export const panel = (
	x: number,
	y: number,
	w: number,
	lines: string[],
	o: Partial<PanelEntity> = {}
): PanelEntity => ({
	type: 'panel',
	x,
	y,
	w,
	lines,
	lineH: 34,
	size: 18,
	...o
});
