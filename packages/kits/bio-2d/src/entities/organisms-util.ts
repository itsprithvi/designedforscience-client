import { svg, type Tone } from '@dfs/engine';
import { color } from '@dfs/kit-math-2d';

/*
 * Small drawing helpers shared by the organism entities (neurons, joints,
 * microbes, animals): outlined "tubes" for bones, worms and legs.
 */

/**
 * A filled, outlined tube along an SVG path: an outer stroke in the tone,
 * a paper-coloured core, then a faint tone wash over the core.
 */
export function tube(p: SVGElement, d: string, tone: Tone, width: number, alpha = 0.3) {
	const common = {
		d,
		fill: 'none',
		'stroke-linecap': 'round',
		'stroke-linejoin': 'round'
	};
	p.append(
		svg('path', { ...common, stroke: color(tone), 'stroke-width': width + 4 }),
		svg('path', { ...common, stroke: 'var(--card)', 'stroke-width': width }),
		svg('path', {
			...common,
			stroke: color(tone),
			'stroke-opacity': alpha,
			'stroke-width': width
		})
	);
}

/** A straight outlined tube (bone, leg) from (x1, y1) to (x2, y2). */
export const stick = (
	p: SVGElement,
	x1: number,
	y1: number,
	x2: number,
	y2: number,
	tone: Tone,
	width: number,
	alpha = 0.3
) => tube(p, `M ${x1} ${y1} L ${x2} ${y2}`, tone, width, alpha);

/** Polyline path string from flat points. */
export const poly = (pts: number[], close = false) => {
	let d = '';
	for (let i = 0; i < pts.length; i += 2) d += `${i ? ' L' : 'M'} ${pts[i]} ${pts[i + 1]}`;
	return close ? `${d} Z` : d;
};

/** Rotate a point (x, y) about (cx, cy) by `deg` degrees (clockwise on screen). */
export function rot(x: number, y: number, cx: number, cy: number, deg: number): [number, number] {
	const a = (deg * Math.PI) / 180;
	const dx = x - cx;
	const dy = y - cy;
	return [cx + dx * Math.cos(a) - dy * Math.sin(a), cy + dx * Math.sin(a) + dy * Math.cos(a)];
}
