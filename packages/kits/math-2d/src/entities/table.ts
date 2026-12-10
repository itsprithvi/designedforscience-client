import { defineRenderer, svg, type Tone } from '@dfs/engine';
import { color, INK, isTall, label, LINE, PAPER } from '../draw';

/** A small table of values; cells may contain `$…$` math or "?" placeholders. */
export interface TableEntity {
	type: 'table';
	/** Top-left corner. */
	x: number;
	y: number;
	rows: string[][];
	/** One width for all columns, or one per column. */
	colW: number | number[];
	rowH: number;
	/** First row is a header. */
	header?: boolean;
	highlightRow?: number;
	highlightCol?: number;
	tone?: Tone;
	size?: number;
	[k: string]: unknown;
}

/** Row heights: a row with a fraction in any cell gets 1.5 × the normal height. */
export const tableRowHeights = (e: Pick<TableEntity, 'rows' | 'rowH'>) =>
	e.rows.map((row) => (row.some(isTall) ? Math.round(e.rowH * 1.5) : e.rowH));

export const tableRenderer = defineRenderer<TableEntity>((g, e) => {
	const cols = Math.max(...e.rows.map((r) => r.length));
	const widths = Array.isArray(e.colW) ? e.colW : Array<number>(cols).fill(e.colW);
	const total = widths.reduce((a, b) => a + b, 0);
	const heights = tableRowHeights(e);
	const totalH = heights.reduce((a, b) => a + b, 0);
	const hi = color(e.tone, 'given');
	let y = e.y;
	e.rows.forEach((row, r) => {
		const rh = heights[r]!;
		const head = e.header && r === 0;
		g.append(
			svg('rect', {
				x: e.x,
				y,
				width: total,
				height: rh,
				fill: e.highlightRow === r ? hi : head ? 'var(--card-2)' : PAPER,
				'fill-opacity': e.highlightRow === r ? 0.35 : 1,
				stroke: LINE,
				'stroke-width': 1
			})
		);
		let x = e.x;
		row.forEach((cell, c) => {
			const w = widths[c] ?? widths[0]!;
			if (e.highlightCol === c)
				g.append(svg('rect', { x, y, width: w, height: rh, fill: hi, 'fill-opacity': 0.3 }));
			const unknown = cell === '?';
			g.append(
				label(x + w / 2, y + rh / 2, cell, {
					size: e.size ?? 16,
					strong: head || unknown,
					w: w - 8,
					h: rh,
					color: unknown ? 'var(--tone-unknown)' : undefined
				})
			);
			x += w;
		});
		y += rh;
	});
	g.append(
		svg('rect', {
			x: e.x,
			y: e.y,
			width: total,
			height: totalH,
			fill: 'none',
			stroke: INK,
			'stroke-width': 1.8
		})
	);
	let x = e.x;
	for (const w of widths.slice(0, -1)) {
		x += w;
		g.append(
			svg('line', { x1: x, x2: x, y1: e.y, y2: e.y + totalH, stroke: LINE, 'stroke-width': 1 })
		);
	}
});

export const table = (
	x: number,
	y: number,
	rows: string[][],
	o: Partial<TableEntity> = {}
): TableEntity => ({
	type: 'table',
	x,
	y,
	rows,
	colW: 110,
	rowH: 38,
	header: true,
	...o
});
