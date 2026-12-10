import { defineRenderer, svg, type Tone } from '@dfs/engine';
import { color, label } from '@dfs/kit-math-2d';

/**
 * A flat net of square (or rectangular) faces on a grid. `fold` (0–1) tips
 * each non-base face up about its hinge, drawn as the face foreshortening
 * toward the hinge, so the net visibly starts to close.
 */
export interface NetFace {
	/** Grid column and row of the face's top-left cell. */
	c: number;
	r: number;
	/** Size in cells (default 1 × 1). */
	w?: number;
	h?: number;
	/** Side shared with the face it folds from: the hinge. Omit for the base face. */
	hinge?: 'top' | 'bottom' | 'left' | 'right';
	label?: string;
	tone?: Tone;
}

export interface NetEntity {
	type: 'net';
	/** Top-left of the grid. */
	x: number;
	y: number;
	cell: number;
	faces: NetFace[];
	fold?: number;
	/** Faces that would overlap when folded, drawn in red (a net that fails). */
	clash?: number[];
	grid?: boolean;
	[k: string]: unknown;
}

export const netRenderer = defineRenderer<NetEntity>((g, e) => {
	const k = Math.cos((Math.min(1, Math.max(0, e.fold ?? 0)) * Math.PI) / 2);
	e.faces.forEach((f, i) => {
		const w = (f.w ?? 1) * e.cell;
		const h = (f.h ?? 1) * e.cell;
		let x = e.x + f.c * e.cell;
		let y = e.y + f.r * e.cell;
		let fw = w;
		let fh = h;
		// Foreshorten toward the hinge side.
		if (f.hinge === 'top') fh = h * k;
		if (f.hinge === 'bottom') {
			fh = h * k;
			y += h - fh;
		}
		if (f.hinge === 'left') fw = w * k;
		if (f.hinge === 'right') {
			fw = w * k;
			x += w - fw;
		}
		const bad = e.clash?.includes(i);
		g.append(
			svg('rect', {
				x,
				y,
				width: Math.max(0.5, fw),
				height: Math.max(0.5, fh),
				fill: bad ? 'var(--tone-error)' : color(f.tone, 'blue'),
				'fill-opacity': bad ? 0.4 : 0.25 + 0.25 * (1 - k),
				stroke: 'var(--ink)',
				'stroke-width': 1.8
			})
		);
		if (e.grid && k > 0.5)
			for (let a = 1; a < (f.w ?? 1) * 4; a++)
				g.append(
					svg('line', {
						x1: x + (a * fw) / ((f.w ?? 1) * 4),
						x2: x + (a * fw) / ((f.w ?? 1) * 4),
						y1: y,
						y2: y + fh,
						stroke: 'var(--line-strong)',
						'stroke-width': 0.6
					})
				);
		if (f.label && Math.min(fw, fh) > 18)
			g.append(label(x + fw / 2, y + fh / 2, f.label, { size: 15, strong: true, w: fw, h: fh }));
	});
});

export const net = (
	x: number,
	y: number,
	cell: number,
	faces: NetFace[],
	o: Partial<NetEntity> = {}
): NetEntity => ({
	type: 'net',
	x,
	y,
	cell,
	faces,
	...o
});

/** The common "cross" net of a cube: base in the middle, sides around it, lid on the end. */
export const cubeCross: NetFace[] = [
	{ c: 1, r: 1, label: 'base' },
	{ c: 1, r: 0, hinge: 'bottom' },
	{ c: 0, r: 1, hinge: 'right' },
	{ c: 2, r: 1, hinge: 'left' },
	{ c: 1, r: 2, hinge: 'top' },
	{ c: 1, r: 3, hinge: 'top', label: 'lid' }
];
