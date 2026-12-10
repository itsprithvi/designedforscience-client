import { defineRenderer, svg, type Tone } from '@dfs/engine';
import { color, INK } from '../draw';
import { uid } from '../uid';
import { sx, sy, type Frame } from './frame';

/**
 * Riemann rectangles on a frame: n = heights.length equal-width rectangles
 * from x = a to x = b, rectangle i spanning [a + i·dx, a + (i+1)·dx].
 * Negative heights hang below the axis in the error tone. Over 60
 * rectangles are drawn as one outline-free path, so n = 1000 stays fast.
 */
export interface RiemannEntity extends Frame {
	type: 'riemann';
	a: number;
	b: number;
	heights: number[];
	tone?: Tone;
	/** Hatched band from heights[i] to heights[i] + excess[i] (e.g. upper − lower). */
	excess?: number[];
	excessTone?: Tone;
	[k: string]: unknown;
}

export const riemannRenderer = defineRenderer<RiemannEntity>((g, e) => {
	const n = e.heights.length;
	if (!n) return;
	const dx = (e.b - e.a) / n;
	const Y = (v: number) => sy(e, Math.max(e.ymin, Math.min(e.ymax, v)));
	const y0 = Y(0);
	const many = n > 60;
	const clipId = uid('riemann-clip');
	const hatchId = uid('riemann-hatch');
	const ex = color(e.excessTone, 'accent');
	g.append(
		svg('clipPath', { id: clipId }, [
			svg('rect', { x: e.x - 1, y: e.y - 1, width: e.w + 2, height: e.h + 2 })
		]),
		svg(
			'pattern',
			{
				id: hatchId,
				width: 6,
				height: 6,
				patternUnits: 'userSpaceOnUse',
				patternTransform: 'rotate(45)'
			},
			[
				svg('rect', { width: 6, height: 6, fill: ex, opacity: 0.18 }),
				svg('line', { x1: 0, y1: 0, x2: 0, y2: 6, stroke: ex, 'stroke-width': 2.2 })
			]
		)
	);
	const root = svg('g', { 'clip-path': `url(#${clipId})` });
	g.append(root);
	let pos = '';
	let neg = '';
	let hat = '';
	const rects: SVGElement[] = [];
	const hatch: SVGElement[] = [];
	for (let i = 0; i < n; i++) {
		const h = e.heights[i] ?? 0;
		const x0 = sx(e, e.a + i * dx);
		const x1 = sx(e, e.a + (i + 1) * dx);
		const yt = Y(h);
		const top = Math.min(yt, y0);
		const ht = Math.abs(y0 - yt);
		const xh = e.excess?.[i] ?? 0;
		const ye = Y(h + xh);
		if (many) {
			if (ht > 0) {
				const seg = `M ${x0} ${y0} V ${yt} H ${x1} V ${y0} Z `;
				if (h < 0) neg += seg;
				else pos += seg;
			}
			if (xh) hat += `M ${x0} ${yt} V ${ye} H ${x1} V ${yt} Z `;
		} else {
			rects.push(
				svg('rect', {
					x: x0,
					y: top,
					width: Math.max(0, x1 - x0),
					height: ht,
					fill: color(h < 0 ? 'error' : e.tone, 'blue'),
					'fill-opacity': 0.4,
					stroke: INK,
					'stroke-width': n > 30 ? 0.8 : 1.4
				})
			);
			if (xh)
				hatch.push(
					svg('rect', {
						x: x0,
						y: Math.min(yt, ye),
						width: Math.max(0, x1 - x0),
						height: Math.abs(ye - yt),
						fill: `url(#${hatchId})`,
						stroke: ex,
						'stroke-width': 1.2
					})
				);
		}
	}
	if (many) {
		if (pos)
			root.append(svg('path', { d: pos, fill: color(e.tone, 'blue'), 'fill-opacity': 0.45 }));
		if (neg) root.append(svg('path', { d: neg, fill: color('error'), 'fill-opacity': 0.45 }));
		if (hat) root.append(svg('path', { d: hat, fill: `url(#${hatchId})` }));
	} else root.append(...rects, ...hatch);
});

export const riemann = (
	f: Frame,
	a: number,
	b: number,
	heights: number[],
	o: Partial<RiemannEntity> = {}
): RiemannEntity => ({ type: 'riemann', ...f, a, b, heights, ...o });

/**
 * Heights for n rectangles of fn on [a, b], sampled at the left edge,
 * right edge or midpoint of each.
 */
export function riemannHeights(
	fn: (x: number) => number,
	a: number,
	b: number,
	n: number,
	at: 'left' | 'right' | 'mid' = 'left'
): number[] {
	const dx = (b - a) / n;
	const off = at === 'left' ? 0 : at === 'right' ? 1 : 0.5;
	return Array.from({ length: n }, (_, i) => fn(a + (i + off) * dx));
}
