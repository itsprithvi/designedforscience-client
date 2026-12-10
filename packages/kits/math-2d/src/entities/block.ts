import { defineRenderer, svg, type Tone } from '@dfs/engine';
import { color, INK } from '../draw';

/** Base-10 block: unit (1), rod (10), flat (100) or cube (1000). */
export interface BlockEntity {
	type: 'block';
	/** Top-left corner. */
	x: number;
	y: number;
	kind: 'unit' | 'rod' | 'flat' | 'cube';
	/** Side of one unit in scene units. */
	s: number;
	tone?: Tone;
	/** Dashed outline only (an amount still to come, or to take away). */
	ghost?: boolean;
	[k: string]: unknown;
}

export const blockRenderer = defineRenderer<BlockEntity>((g, e) => {
	const s = e.s;
	const fill = e.ghost ? 'none' : color(e.tone, 'given');
	const stroke = {
		stroke: INK,
		'stroke-width': 1.2,
		'stroke-dasharray': e.ghost ? '4 3' : undefined
	};
	const cells = (cols: number, rows: number, ox: number, oy: number) => {
		g.append(
			svg('rect', {
				x: ox,
				y: oy,
				width: cols * s,
				height: rows * s,
				fill,
				...stroke,
				'stroke-width': 1.8
			})
		);
		for (let i = 1; i < cols; i++)
			g.append(
				svg('line', {
					x1: ox + i * s,
					x2: ox + i * s,
					y1: oy,
					y2: oy + rows * s,
					...stroke,
					opacity: 0.45
				})
			);
		for (let j = 1; j < rows; j++)
			g.append(
				svg('line', {
					y1: oy + j * s,
					y2: oy + j * s,
					x1: ox,
					x2: ox + cols * s,
					...stroke,
					opacity: 0.45
				})
			);
	};
	switch (e.kind) {
		case 'unit':
			cells(1, 1, e.x, e.y);
			break;
		case 'rod':
			cells(1, 10, e.x, e.y);
			break;
		case 'flat':
			cells(10, 10, e.x, e.y);
			break;
		case 'cube': {
			// A flat with depth: front face plus top and side faces.
			const d = s * 4;
			const side = 10 * s;
			g.append(
				svg('path', {
					d: `M ${e.x} ${e.y + d} l ${d} ${-d} l ${side} 0 l ${-d} ${d} Z`,
					fill,
					...stroke,
					'stroke-width': 1.8,
					'fill-opacity': 0.8
				}),
				svg('path', {
					d: `M ${e.x + side} ${e.y + d} l ${d} ${-d} l 0 ${side} l ${-d} ${d} Z`,
					fill,
					...stroke,
					'stroke-width': 1.8,
					'fill-opacity': 0.6
				})
			);
			cells(10, 10, e.x, e.y + d);
			break;
		}
	}
});

export const block = (
	x: number,
	y: number,
	kind: BlockEntity['kind'],
	o: Partial<BlockEntity> = {}
): BlockEntity => ({
	type: 'block',
	x,
	y,
	kind,
	s: 12,
	...o
});

/**
 * Lay out a number as blocks: flats, then rods, then units, left to right,
 * keyed `${prefix}f0…`, `${prefix}r0…`, `${prefix}u0…`.
 */
export function blocks(
	prefix: string,
	n: { flats?: number; rods?: number; units?: number },
	o: { x: number; y: number; s?: number; tone?: Tone; gap?: number }
): Record<string, BlockEntity> {
	const s = o.s ?? 12;
	const gap = o.gap ?? s * 0.6;
	const out: Record<string, BlockEntity> = {};
	let x = o.x;
	for (let i = 0; i < (n.flats ?? 0); i++, x += 10 * s + gap)
		out[`${prefix}f${i}`] = block(x, o.y, 'flat', { s, tone: o.tone });
	for (let i = 0; i < (n.rods ?? 0); i++, x += s + gap)
		out[`${prefix}r${i}`] = block(x, o.y, 'rod', { s, tone: o.tone });
	for (let i = 0; i < (n.units ?? 0); i++)
		out[`${prefix}u${i}`] = block(
			x + (i % 2) * (s + 3),
			o.y + 10 * s - s - Math.floor(i / 2) * (s + 3),
			'unit',
			{ s, tone: o.tone }
		);
	return out;
}
