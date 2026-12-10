import { defineRenderer, svg, type Tone } from '@dfs/engine';
import { color, INK, label } from '../draw';

/**
 * Algebra tile. `x2` is an x-by-x square, `x` an x-by-1 strip, `1` a unit
 * square; `w`/`h` override the size for general tiles (e.g. a by b).
 * Negative tiles are drawn red with a minus label.
 */
export interface TileEntity {
	type: 'tile';
	/** Top-left corner. */
	x: number;
	y: number;
	kind: 'x2' | 'x' | '1';
	/** Length of "x" and of "1" in scene units. */
	xl: number;
	ul: number;
	/** Lay an x-strip flat (x wide, 1 high) instead of standing. */
	flat?: boolean;
	w?: number;
	h?: number;
	negative?: boolean;
	tone?: Tone;
	label?: string;
	/** Dashed outline only (a space to fill, e.g. the missing corner). */
	ghost?: boolean;
	[k: string]: unknown;
}

export const tileSize = (e: Pick<TileEntity, 'kind' | 'xl' | 'ul' | 'flat' | 'w' | 'h'>) => {
	if (e.w !== undefined && e.h !== undefined) return { w: e.w, h: e.h };
	if (e.kind === 'x2') return { w: e.xl, h: e.xl };
	if (e.kind === 'x') return e.flat ? { w: e.xl, h: e.ul } : { w: e.ul, h: e.xl };
	return { w: e.ul, h: e.ul };
};

const defaultTone: Record<TileEntity['kind'], Tone> = { x2: 'blue', x: 'result', '1': 'given' };

export const tileRenderer = defineRenderer<TileEntity>((g, e) => {
	const { w, h } = tileSize(e);
	const c = e.negative ? 'var(--tone-error)' : color(e.tone, defaultTone[e.kind]);
	g.append(
		svg('rect', {
			x: e.x,
			y: e.y,
			width: w,
			height: h,
			rx: 3,
			fill: e.ghost ? 'none' : c,
			'fill-opacity': e.ghost ? undefined : 0.55,
			stroke: e.ghost ? c : INK,
			'stroke-width': e.ghost ? 2 : 1.6,
			'stroke-dasharray': e.ghost ? '6 5' : undefined
		})
	);
	const text =
		e.label ??
		(e.ghost ? '' : (e.negative ? '−' : '') + { x2: '$x^2$', x: '$x$', '1': '1' }[e.kind]);
	if (text && Math.min(w, h) >= 16)
		g.append(
			label(e.x + w / 2, e.y + h / 2, text, {
				size: Math.min(20, Math.min(w, h) * 0.55),
				strong: true,
				w: Math.max(w, 30),
				h: Math.max(h, 24)
			})
		);
});

export const tile = (
	x: number,
	y: number,
	kind: TileEntity['kind'],
	o: Partial<TileEntity> = {}
): TileEntity => ({
	type: 'tile',
	x,
	y,
	kind,
	xl: 100,
	ul: 24,
	...o
});
