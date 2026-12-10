import { defineRenderer, svg, type Tone } from '@dfs/engine';
import { color, INK, label, LINE, PAPER, shadedSet, whole } from '../draw';

/** A coloured rectangle of cells inside the grid (area models, split arrays). */
export interface GridRegion {
	r0: number;
	c0: number;
	/** Exclusive end row/col. */
	r1: number;
	c1: number;
	tone: Tone;
	label?: string;
}

/**
 * rows × cols cells: arrays, area models, 10 × 10 percent grids.
 * Rows and cols may tween (they round while animating).
 */
export interface GridEntity {
	type: 'grid';
	/** Top-left corner. */
	x: number;
	y: number;
	rows: number;
	cols: number;
	cell: number;
	/** First n cells (row by row) or a list of cell indices. */
	shaded?: number | number[];
	tone?: Tone;
	/** Draw each cell as a dot (an array of counters) instead of a square. */
	dots?: boolean;
	regions?: GridRegion[];
	/** Highlight one row or column. */
	highlightRow?: number;
	highlightCol?: number;
	/** Cut lines after this many rows / cols. */
	cutRow?: number;
	cutCol?: number;
	/** Labels along the top and left edges (e.g. "4" and "3"). */
	topLabel?: string;
	leftLabel?: string;
	[k: string]: unknown;
}

export const gridRenderer = defineRenderer<GridEntity>((g, e) => {
	const rows = whole(e.rows);
	const cols = whole(e.cols);
	const c = e.cell;
	const shaded = shadedSet(e.shaded, rows * cols);
	const fill = color(e.tone, 'given');
	const regionTone = (r: number, col: number) =>
		e.regions?.find((q) => r >= q.r0 && r < q.r1 && col >= q.c0 && col < q.c1)?.tone;

	for (let r = 0; r < rows; r++)
		for (let k = 0; k < cols; k++) {
			const i = r * cols + k;
			const rt = regionTone(r, k);
			const on = shaded.has(i);
			const hot = e.highlightRow === r || e.highlightCol === k;
			const cx = e.x + k * c;
			const cy = e.y + r * c;
			const f = rt ? color(rt) : on ? fill : PAPER;
			if (e.dots)
				g.append(
					svg('circle', {
						cx: cx + c / 2,
						cy: cy + c / 2,
						r: c * 0.34,
						fill: on || rt ? f : color(e.tone, 'given'),
						'fill-opacity': rt || on || e.shaded === undefined ? 1 : 0.35,
						stroke: hot ? 'var(--rust)' : INK,
						'stroke-width': hot ? 3 : 1.4
					})
				);
			else
				g.append(
					svg('rect', {
						x: cx,
						y: cy,
						width: c,
						height: c,
						fill: f,
						'fill-opacity': rt ? 0.55 : 1,
						stroke: LINE,
						'stroke-width': 1
					})
				);
			if (hot && !e.dots)
				g.append(
					svg('rect', {
						x: cx,
						y: cy,
						width: c,
						height: c,
						fill: 'var(--rust)',
						'fill-opacity': 0.25
					})
				);
		}
	if (!e.dots)
		g.append(
			svg('rect', {
				x: e.x,
				y: e.y,
				width: cols * c,
				height: rows * c,
				fill: 'none',
				stroke: INK,
				'stroke-width': 2
			})
		);

	for (const q of e.regions ?? [])
		if (q.label)
			g.append(
				label(e.x + ((q.c0 + q.c1) / 2) * c, e.y + ((q.r0 + q.r1) / 2) * c, q.label, {
					size: 18,
					strong: true
				})
			);
	const cut = { stroke: 'var(--tone-error)', 'stroke-width': 3, 'stroke-dasharray': '8 5' };
	if (e.cutRow !== undefined)
		g.append(
			svg('line', {
				x1: e.x - 10,
				x2: e.x + cols * c + 10,
				y1: e.y + e.cutRow * c,
				y2: e.y + e.cutRow * c,
				...cut
			})
		);
	if (e.cutCol !== undefined)
		g.append(
			svg('line', {
				y1: e.y - 10,
				y2: e.y + rows * c + 10,
				x1: e.x + e.cutCol * c,
				x2: e.x + e.cutCol * c,
				...cut
			})
		);
	if (e.topLabel)
		g.append(label(e.x + (cols * c) / 2, e.y - 18, e.topLabel, { size: 17, strong: true }));
	if (e.leftLabel)
		g.append(
			label(e.x - 18, e.y + (rows * c) / 2, e.leftLabel, { size: 17, strong: true, anchor: 'end' })
		);
});

export const grid = (
	x: number,
	y: number,
	rows: number,
	cols: number,
	o: Partial<GridEntity> = {}
): GridEntity => ({ type: 'grid', x, y, rows, cols, cell: 32, ...o });
