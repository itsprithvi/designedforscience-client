import { defineRenderer, svg, type Tone } from '@dfs/engine';
import { color, label, PAPER } from '../draw';

/**
 * A toothed gear centred at (x, y), drawn unturned. To spin it, use the
 * placement props: `turn` (degrees) with `origin: [x, y]`. Two meshing gears
 * turn in opposite directions; with t₁ and t₂ teeth, turn₂ = −turn₁ · t₁ / t₂.
 */
export interface GearEntity {
	type: 'gear';
	x: number;
	y: number;
	/** Outer radius (tooth tips). */
	r: number;
	teeth: number;
	tone?: Tone;
	label?: string;
	[k: string]: unknown;
}

/** SVG path for the gear outline: trapezoid teeth between a root and a tip circle. */
export function gearPath(x: number, y: number, r: number, teeth: number) {
	const n = Math.max(3, Math.round(teeth));
	const depth = Math.max(5, Math.min(14, r * 0.18));
	const root = r - depth;
	const pitch = (2 * Math.PI) / n;
	let d = '';
	for (let i = 0; i < n; i++) {
		const a = i * pitch - Math.PI / 2;
		// root → rise → tip → fall, as fractions of one pitch.
		const pts: [number, number][] = [
			[root, a],
			[root, a + pitch * 0.2],
			[r, a + pitch * 0.32],
			[r, a + pitch * 0.58],
			[root, a + pitch * 0.7]
		];
		for (const [rad, ang] of pts)
			d += `${d ? ' L' : 'M'} ${(x + rad * Math.cos(ang)).toFixed(2)} ${(y + rad * Math.sin(ang)).toFixed(2)}`;
	}
	return d + ' Z';
}

export const gearRenderer = defineRenderer<GearEntity>((g, e) => {
	const c = color(e.tone, 'blue');
	g.append(
		svg('path', {
			d: gearPath(e.x, e.y, e.r, e.teeth),
			fill: c,
			'fill-opacity': 0.25,
			stroke: c,
			'stroke-width': 2.2,
			'stroke-linejoin': 'round'
		}),
		svg('circle', {
			cx: e.x,
			cy: e.y,
			r: Math.max(8, e.r * 0.42),
			fill: PAPER,
			stroke: c,
			'stroke-width': 2
		})
	);
	// A spoke mark so the turning is visible.
	g.append(svg('circle', { cx: e.x, cy: e.y - e.r * 0.62, r: Math.max(2.5, e.r * 0.05), fill: c }));
	if (e.label)
		g.append(label(e.x, e.y, e.label, { size: 16, strong: true, w: e.r * 0.8, h: e.r * 0.6 }));
});

export const gear = (
	x: number,
	y: number,
	r: number,
	teeth: number,
	o: Partial<GearEntity> = {}
): GearEntity => ({
	type: 'gear',
	x,
	y,
	r,
	teeth,
	...o
});
