import { svg, tone, type Tone } from '@dfs/engine';
import { isoXYZ, type IsoFrame } from '../iso';

/** Face colours: the same tone, lighter on top, darker on the sides (light from above-left). */
export const faceFill = (t: Tone | undefined, face: 'top' | 'right' | 'left') => ({
	fill: tone(t, 'blue'),
	'fill-opacity': face === 'top' ? 0.35 : face === 'right' ? 0.6 : 0.8
});

export const INK = 'var(--ink)';
export const EDGE = { stroke: INK, 'stroke-width': 1.8, 'stroke-linejoin': 'round' } as const;
export const HIDDEN = {
	stroke: INK,
	'stroke-width': 1.2,
	'stroke-dasharray': '5 4',
	opacity: 0.55,
	fill: 'none'
} as const;
export const WATER = { fill: 'var(--tone-blue)', 'fill-opacity': 0.35 } as const;

/** Dashed helper line (legs, drop lines) in the colour c. */
export const GUIDE = { 'stroke-width': 1.5, 'stroke-dasharray': '5 4', opacity: 0.7 } as const;

/** A straight line between two 3D points in the right-handed isoXYZ frame. */
export function seg3(
	f: IsoFrame,
	a: readonly number[],
	b: readonly number[],
	attrs: Record<string, string | number | undefined>
) {
	const [x1, y1] = isoXYZ(f, a);
	const [x2, y2] = isoXYZ(f, b);
	return svg('line', { x1, y1, x2, y2, 'stroke-linecap': 'round', ...attrs });
}

/** Dashed path from a point to its floor shadow, and on to the x and y axes when `legs`. */
export function guides(
	f: IsoFrame,
	p: readonly number[],
	c: string,
	o: { drop?: boolean; legs?: boolean }
) {
	const [x = 0, y = 0, z = 0] = p;
	const out: SVGElement[] = [];
	if ((o.drop || o.legs) && Math.abs(z) > 1e-9)
		out.push(seg3(f, [x, y, z], [x, y, 0], { stroke: c, ...GUIDE }));
	if (o.legs) {
		if (Math.abs(y) > 1e-9) out.push(seg3(f, [x, y, 0], [x, 0, 0], { stroke: c, ...GUIDE }));
		if (Math.abs(x) > 1e-9) out.push(seg3(f, [x, y, 0], [0, y, 0], { stroke: c, ...GUIDE }));
	}
	if ((o.drop || o.legs) && Math.abs(z) > 1e-9) {
		const [fx, fy] = isoXYZ(f, [x, y, 0]);
		out.push(svg('circle', { cx: fx, cy: fy, r: 3, fill: c, opacity: 0.7 }));
	}
	return out;
}
