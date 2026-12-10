import { defineRenderer, svg, type Tone } from '@dfs/engine';
import { color, INK, label } from '../draw';

/**
 * A bracketed grid of entries (strings; `$…$` math allowed, "?" shows as unknown).
 * (x, y) is the CENTRE of the entry grid, so a matrix grows evenly about it.
 */
export interface MatrixEntity {
	type: 'matrix';
	x: number;
	y: number;
	rows: string[][];
	/** Cell size in scene units (default 56 × 44). */
	cellW: number;
	cellH: number;
	/** Bracket style (default 'square'). */
	bracket?: 'square' | 'round';
	/** Entries to highlight, as [row, col] pairs. */
	highlight?: [number, number][];
	rowHighlight?: number;
	colHighlight?: number;
	/** Fill tone for highlights (default 'given'). */
	tone?: Tone;
	/** One tone per column; a coloured box is drawn round each toned column ('' or undefined to skip). */
	colTones?: (Tone | '' | undefined)[];
	/** Labels left of the left bracket, one per row. */
	rowLabels?: string[];
	/** Labels above the matrix, one per column. */
	colLabels?: string[];
	/** Name drawn left of everything, e.g. "$A =$". */
	name?: string;
	size?: number;
	[k: string]: unknown;
}

/** Centre of entry (r, c) in scene units — handy for pointing arrows or sliding counters. */
export function matrixCell(
	e: Pick<MatrixEntity, 'x' | 'y' | 'rows' | 'cellW' | 'cellH'>,
	r: number,
	c: number
) {
	const nr = e.rows.length;
	const nc = Math.max(1, ...e.rows.map((row) => row.length));
	return {
		x: e.x + (c - (nc - 1) / 2) * e.cellW,
		y: e.y + (r - (nr - 1) / 2) * e.cellH
	};
}

export const matrixRenderer = defineRenderer<MatrixEntity>((g, e) => {
	const nr = e.rows.length;
	const nc = Math.max(1, ...e.rows.map((row) => row.length));
	const W = nc * e.cellW;
	const H = nr * e.cellH;
	const left = e.x - W / 2;
	const top = e.y - H / 2;
	const hi = color(e.tone, 'given');
	const box = (x: number, y: number, w: number, h: number) =>
		svg('rect', {
			x: x + 3,
			y: y + 3,
			width: w - 6,
			height: h - 6,
			rx: 8,
			fill: hi,
			'fill-opacity': 0.4
		});
	if (e.rowHighlight !== undefined && e.rowHighlight >= 0 && e.rowHighlight < nr)
		g.append(box(left, top + e.rowHighlight * e.cellH, W, e.cellH));
	if (e.colHighlight !== undefined && e.colHighlight >= 0 && e.colHighlight < nc)
		g.append(box(left + e.colHighlight * e.cellW, top, e.cellW, H));
	for (const [r, c] of e.highlight ?? [])
		if (r >= 0 && r < nr && c >= 0 && c < nc)
			g.append(box(left + c * e.cellW, top + r * e.cellH, e.cellW, e.cellH));
	e.colTones?.forEach((t, c) => {
		if (!t || c >= nc) return;
		g.append(
			svg('rect', {
				x: left + c * e.cellW + 4,
				y: top + 2,
				width: e.cellW - 8,
				height: H - 4,
				rx: 10,
				fill: color(t),
				'fill-opacity': 0.08,
				stroke: color(t),
				'stroke-width': 2.5
			})
		);
	});
	e.rows.forEach((row, r) =>
		row.forEach((cell, c) => {
			const p = matrixCell(e, r, c);
			const unknown = cell === '?';
			g.append(
				label(p.x, p.y, cell, {
					size: e.size ?? 20,
					strong: unknown,
					w: e.cellW - 6,
					h: e.cellH,
					color: unknown ? 'var(--tone-unknown)' : undefined
				})
			);
		})
	);
	// Brackets.
	const pad = 6;
	const bt = top - pad;
	const bb = top + H + pad;
	const bl = left - 4;
	const br = left + W + 4;
	const stroke = { fill: 'none', stroke: INK, 'stroke-width': 2.2, 'stroke-linejoin': 'round' };
	if (e.bracket === 'round') {
		const bow = Math.min(14, 6 + H * 0.06);
		g.append(
			svg('path', {
				d: `M ${bl + 6} ${bt} Q ${bl - bow} ${(bt + bb) / 2} ${bl + 6} ${bb}`,
				...stroke
			}),
			svg('path', {
				d: `M ${br - 6} ${bt} Q ${br + bow} ${(bt + bb) / 2} ${br - 6} ${bb}`,
				...stroke
			})
		);
	} else {
		const s = 9;
		g.append(
			svg('path', { d: `M ${bl + s} ${bt} H ${bl} V ${bb} H ${bl + s}`, ...stroke }),
			svg('path', { d: `M ${br - s} ${bt} H ${br} V ${bb} H ${br - s}`, ...stroke })
		);
	}
	let nameRight = bl - 14;
	e.rowLabels?.forEach((t, r) => {
		if (!t || r >= nr) return;
		const p = matrixCell(e, r, 0);
		g.append(label(bl - 12, p.y, t, { size: 15, color: 'var(--muted)', anchor: 'end' }));
	});
	if (e.rowLabels?.some(Boolean)) {
		const longest = Math.max(...e.rowLabels.map((t) => t.replace(/\$/g, '').length));
		nameRight = bl - 24 - longest * 9;
	}
	e.colLabels?.forEach((t, c) => {
		if (!t || c >= nc) return;
		const p = matrixCell(e, 0, c);
		g.append(label(p.x, bt - 14, t, { size: 15, color: 'var(--muted)', w: e.cellW + 10 }));
	});
	if (e.name) g.append(label(nameRight, e.y, e.name, { size: 22, strong: true, anchor: 'end' }));
});

export const matrix = (
	x: number,
	y: number,
	rows: string[][],
	o: Partial<MatrixEntity> = {}
): MatrixEntity => ({
	type: 'matrix',
	x,
	y,
	rows,
	cellW: 56,
	cellH: 44,
	...o
});
