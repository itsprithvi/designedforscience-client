import { defineRenderer, svg, type Tone } from '@dfs/engine';
import { color } from '../draw';
import { sx, sy, type Frame } from './frame';

/**
 * Slope field on a frame: a `cols` × `rows` grid of short segments, each with
 * slope dy/dx from `slopes` (in graph units, so the drawn angle respects the
 * frame's aspect). Sample points sit at cell centres:
 *   x_i = xmin + (i + ½)·(xmax − xmin)/cols,  i = 0 … cols − 1 (left → right)
 *   y_j = ymin + (j + ½)·(ymax − ymin)/rows,  j = 0 … rows − 1 (bottom → top)
 * and `slopes[j * cols + i]` belongs to point (x_i, y_j). NaN skips a point;
 * ±Infinity draws a vertical segment. Use `slopeFieldPoints` / `slopesOf`.
 */
export interface SlopeFieldEntity extends Frame {
	type: 'slopeField';
	cols: number;
	rows: number;
	slopes: number[];
	/** Segment length in scene units (default 70% of the smaller cell side). */
	len?: number;
	tone?: Tone;
	/** Row j / column i drawn in the accent tone. */
	highlightRow?: number;
	highlightCol?: number;
	/** More point indices (j * cols + i) to glow. */
	highlight?: number[];
	[k: string]: unknown;
}

/** Graph coordinates of the sample points, flat [x0, y0, x1, y1, …] in slope order. */
export function slopeFieldPoints(f: Frame, cols: number, rows: number): number[] {
	const out: number[] = [];
	for (let j = 0; j < rows; j++)
		for (let i = 0; i < cols; i++)
			out.push(
				f.xmin + ((i + 0.5) * (f.xmax - f.xmin)) / cols,
				f.ymin + ((j + 0.5) * (f.ymax - f.ymin)) / rows
			);
	return out;
}

/** Slopes of dy/dx = fn(x, y) at every sample point, ready for `slopeField`. */
export function slopesOf(
	f: Frame,
	cols: number,
	rows: number,
	fn: (x: number, y: number) => number
): number[] {
	const p = slopeFieldPoints(f, cols, rows);
	const out: number[] = [];
	for (let k = 0; k + 1 < p.length; k += 2) out.push(fn(p[k]!, p[k + 1]!));
	return out;
}

export const slopeFieldRenderer = defineRenderer<SlopeFieldEntity>((g, e) => {
	const cols = Math.max(1, Math.round(e.cols));
	const rows = Math.max(1, Math.round(e.rows));
	const len = e.len ?? 0.7 * Math.min(e.w / cols, e.h / rows);
	// Scene units per graph unit; y flips.
	const kx = e.w / (e.xmax - e.xmin || 1);
	const ky = e.h / (e.ymax - e.ymin || 1);
	const hi = new Set(e.highlight ?? []);
	const pts = slopeFieldPoints(e, cols, rows);
	let plain = '';
	let lit = '';
	for (let k = 0; k < cols * rows; k++) {
		const m = e.slopes[k];
		if (m === undefined || Number.isNaN(m)) continue;
		let ux: number;
		let uy: number;
		if (!Number.isFinite(m)) {
			ux = 0;
			uy = 1;
		} else {
			ux = kx;
			uy = -m * ky;
			const d = Math.hypot(ux, uy) || 1;
			ux /= d;
			uy /= d;
		}
		const cx = sx(e, pts[2 * k]!);
		const cy = sy(e, pts[2 * k + 1]!);
		const seg = `M ${cx - (ux * len) / 2} ${cy - (uy * len) / 2} l ${ux * len} ${uy * len} `;
		const i = k % cols;
		const j = Math.floor(k / cols);
		if (hi.has(k) || i === e.highlightCol || j === e.highlightRow) lit += seg;
		else plain += seg;
	}
	if (plain)
		g.append(
			svg('path', {
				d: plain,
				stroke: color(e.tone, 'blue'),
				'stroke-width': 2,
				'stroke-linecap': 'round',
				fill: 'none'
			})
		);
	if (lit)
		g.append(
			svg('path', {
				d: lit,
				stroke: color('accent'),
				'stroke-width': 3.2,
				'stroke-linecap': 'round',
				fill: 'none'
			})
		);
});

export const slopeField = (
	f: Frame,
	cols: number,
	rows: number,
	slopes: number[],
	o: Partial<SlopeFieldEntity> = {}
): SlopeFieldEntity => ({ type: 'slopeField', ...f, cols, rows, slopes, ...o });
