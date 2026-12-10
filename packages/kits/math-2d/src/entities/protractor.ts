import { defineRenderer, svg } from '@dfs/engine';
import { INK, label } from '../draw';

/**
 * A half-circle protractor centred on (cx, cy) with its baseline horizontal.
 * Like a real one it has two scales: the outer reads 0 at the left end, the
 * inner reads 0 at the right end. `highlight` emphasises one. Rotate it onto
 * an angle with the `turn` and `origin` placement props.
 */
export interface ProtractorEntity {
	type: 'protractor';
	cx: number;
	cy: number;
	r: number;
	highlight?: 'inner' | 'outer';
	[k: string]: unknown;
}

export const protractorRenderer = defineRenderer<ProtractorEntity>((g, e) => {
	const P = (deg: number, r: number) =>
		[
			e.cx + r * Math.cos((deg * Math.PI) / 180),
			e.cy - r * Math.sin((deg * Math.PI) / 180)
		] as const;
	g.append(
		svg('path', {
			d: `M ${e.cx - e.r} ${e.cy} A ${e.r} ${e.r} 0 0 1 ${e.cx + e.r} ${e.cy} Z`,
			fill: 'var(--tone-blue)',
			'fill-opacity': 0.12,
			stroke: INK,
			'stroke-width': 1.6
		}),
		svg('circle', { cx: e.cx, cy: e.cy, r: 3, fill: INK })
	);
	for (let d = 0; d <= 180; d += 5) {
		const big = d % 10 === 0;
		const [x1, y1] = P(d, e.r);
		const [x2, y2] = P(d, e.r - (big ? 14 : 8));
		g.append(svg('line', { x1, y1, x2, y2, stroke: INK, 'stroke-width': big ? 1.4 : 0.8 }));
		if (d % 30 === 0) {
			const [ox, oy] = P(d, e.r - 26);
			const [ix, iy] = P(d, e.r - 46);
			// Outer scale reads 0 at the left; inner scale reads 0 at the right.
			g.append(
				label(ox, oy, String(180 - d), {
					size: 11,
					strong: e.highlight === 'outer',
					color: e.highlight === 'outer' ? 'var(--tone-accent)' : undefined
				})
			);
			g.append(
				label(ix, iy, String(d), {
					size: 10,
					strong: e.highlight === 'inner',
					color: e.highlight === 'inner' ? 'var(--tone-accent)' : 'var(--muted)'
				})
			);
		}
	}
});

export const protractor = (
	cx: number,
	cy: number,
	r: number,
	o: Partial<ProtractorEntity> = {}
): ProtractorEntity => ({
	type: 'protractor',
	cx,
	cy,
	r,
	...o
});
