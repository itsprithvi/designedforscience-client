import { defineRenderer, svg, type Tone } from '@dfs/engine';
import { arrowHead, color, label } from '../draw';
import { frameOf, sx, sy, type Frame } from './frame';

/**
 * An arrow on a graph frame from (x0, y0) to (x1, y1), in graph units.
 * `components` adds dashed legs: across (x0→x1) then up (y0→y1).
 */
export interface VectorEntity extends Frame {
	type: 'vector';
	x0: number;
	y0: number;
	x1: number;
	y1: number;
	tone?: Tone;
	/** Stroke width in scene units (default 3). */
	width?: number;
	label?: string;
	/** Which side of the arrow (looking from tail to tip) the label sits on. Default 'left'. */
	labelSide?: 'left' | 'right';
	/** Where along the arrow the label sits, 0 = tail, 1 = tip (default 0.5). */
	labelAt?: number;
	/** Dashed horizontal-then-vertical legs from tail to tip. */
	components?: boolean;
	/** Labels for the legs, e.g. ['$3$', '$4$']; '' to skip one. */
	componentLabels?: [string, string];
	dashed?: boolean;
	/** Faint, dashed look for a copy (e.g. a translated ghost). */
	ghost?: boolean;
	[k: string]: unknown;
}

export const vectorRenderer = defineRenderer<VectorEntity>((g, e) => {
	const f = frameOf(e);
	const c = color(e.tone, 'accent');
	const ax = sx(f, e.x0);
	const ay = sy(f, e.y0);
	const bx = sx(f, e.x1);
	const by = sy(f, e.y1);
	const width = e.width ?? 3;
	const root = e.ghost ? svg('g', { opacity: 0.4 }) : g;
	if (e.ghost) g.append(root);
	if (e.components) {
		const cx = bx;
		const cy = ay;
		const dash = {
			stroke: c,
			'stroke-width': 2,
			'stroke-dasharray': '6 5',
			opacity: 0.85,
			'stroke-linecap': 'round'
		};
		root.append(
			svg('line', { x1: ax, y1: ay, x2: cx, y2: cy, ...dash }),
			svg('line', { x1: cx, y1: cy, x2: bx, y2: by, ...dash })
		);
		const [hl, vl] = e.componentLabels ?? ['', ''];
		// Horizontal leg label sits on the far side from the tip; vertical leg label outside the corner.
		if (hl && Math.abs(cx - ax) > 1)
			root.append(
				label((ax + cx) / 2, cy + (by < cy ? 18 : -18), hl, { size: 15, color: c, halo: true })
			);
		if (vl && Math.abs(by - cy) > 1)
			root.append(
				label(cx + (cx >= ax ? 10 : -10), (cy + by) / 2, vl, {
					size: 15,
					color: c,
					halo: true,
					anchor: cx >= ax ? 'start' : 'end'
				})
			);
	}
	const len = Math.hypot(bx - ax, by - ay);
	if (len < 0.5) {
		root.append(svg('circle', { cx: ax, cy: ay, r: width + 1, fill: c }));
		return;
	}
	const a = Math.atan2(by - ay, bx - ax);
	const size = Math.min(8 + width * 2, len * 0.6);
	// Stop the shaft inside the head so the round cap doesn't poke through the tip.
	const back = Math.min(size * 0.7, len);
	root.append(
		svg('line', {
			x1: ax,
			y1: ay,
			x2: bx - Math.cos(a) * back,
			y2: by - Math.sin(a) * back,
			stroke: c,
			'stroke-width': width,
			'stroke-linecap': 'round',
			'stroke-dasharray': e.dashed || e.ghost ? '8 6' : undefined
		}),
		arrowHead(bx, by, a, size, c)
	);
	if (e.label) {
		const t = e.labelAt ?? 0.5;
		const side = e.labelSide === 'right' ? -1 : 1;
		// Screen y points down, so "left of the direction" is (sin a, −cos a).
		const off = 20;
		const lx = ax + (bx - ax) * t + Math.sin(a) * off * side;
		const ly = ay + (by - ay) * t - Math.cos(a) * off * side;
		root.append(label(lx, ly, e.label, { size: 17, strong: true, halo: true, color: c }));
	}
});

export const vector = (
	f: Frame,
	from: [number, number],
	to: [number, number],
	o: Partial<VectorEntity> = {}
): VectorEntity => ({
	type: 'vector',
	...f,
	x0: from[0],
	y0: from[1],
	x1: to[0],
	y1: to[1],
	...o
});
