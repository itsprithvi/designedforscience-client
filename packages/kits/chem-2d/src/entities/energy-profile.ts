import { defineRenderer, svg, type Tone } from '@dfs/engine';
import { arrowHead, color, label } from '@dfs/kit-math-2d';

/**
 * A reaction energy profile: reactants, a hump (activation energy) and
 * products, on "energy" against "progress of reaction" axes. Energies are
 * in any units (kJ/mol is usual) between `min` and `max`.
 */
export interface EnergyProfileEntity {
	type: 'energyProfile';
	/** Plot area (axes along its left and bottom edges). */
	x: number;
	y: number;
	w: number;
	h: number;
	min: number;
	max: number;
	reactants: number;
	products: number;
	/** Top of the hump. Tweens. */
	peak: number;
	/** A lower, dashed hump for the catalysed route (omit for none). */
	catalysed?: number;
	reactantsLabel?: string;
	productsLabel?: string;
	/** Draw the Ea arrow (reactants → peak) and the ΔH arrow (reactants → products). */
	showEa?: boolean;
	showDH?: boolean;
	eaLabel?: string;
	dhLabel?: string;
	/** A dot riding the curve, 0 (start) to 1 (end). Tweens. Omit for none. */
	progress?: number;
	tone?: Tone;
	xLabel?: string;
	yLabel?: string;
	[k: string]: unknown;
}

/** Energy at progress s (0–1) along a profile with this peak. */
export function profileEnergy(r: number, p: number, peak: number, s: number): number {
	const a = 0.18;
	const b = 0.82;
	if (s <= a) return r;
	if (s >= b) return p;
	const m = 0.5;
	if (s <= m) {
		const t = (s - a) / (m - a);
		return r + (peak - r) * (1 - Math.cos(Math.PI * t)) * 0.5;
	}
	const t = (s - m) / (b - m);
	return peak + (p - peak) * (1 - Math.cos(Math.PI * t)) * 0.5;
}

export const energyProfileRenderer = defineRenderer<EnergyProfileEntity>((g, e) => {
	const ink = color('ink');
	const tone = color(e.tone, 'blue');
	const X = (s: number) => e.x + s * e.w;
	const Y = (v: number) => e.y + e.h - ((v - e.min) / (e.max - e.min)) * e.h;
	// Axes.
	g.append(
		svg('path', {
			d: `M ${e.x} ${e.y} L ${e.x} ${e.y + e.h} L ${e.x + e.w} ${e.y + e.h}`,
			fill: 'none',
			stroke: ink,
			'stroke-width': 2
		})
	);
	g.append(arrowHead(e.x, e.y - 2, -Math.PI / 2, 11, ink));
	g.append(arrowHead(e.x + e.w + 2, e.y + e.h, 0, 11, ink));
	g.append(
		label(e.x + e.w / 2, e.y + e.h + 20, e.xLabel ?? 'Progress of reaction', {
			size: 15,
			color: color('muted')
		})
	);
	const yl = label(e.x - 18, e.y + e.h / 2, e.yLabel ?? 'Energy', {
		size: 15,
		color: color('muted')
	});
	yl.setAttribute('transform', `rotate(-90 ${e.x - 18} ${e.y + e.h / 2})`);
	g.append(yl);
	const curve = (peak: number) => {
		let d = '';
		for (let i = 0; i <= 80; i++) {
			const s = i / 80;
			d += `${i ? 'L' : 'M'} ${X(s).toFixed(1)} ${Y(profileEnergy(e.reactants, e.products, peak, s)).toFixed(1)} `;
		}
		return d;
	};
	if (e.catalysed !== undefined)
		g.append(
			svg('path', {
				d: curve(e.catalysed),
				fill: 'none',
				stroke: color('result'),
				'stroke-width': 2.6,
				'stroke-dasharray': '8 6'
			})
		);
	g.append(svg('path', { d: curve(e.peak), fill: 'none', stroke: tone, 'stroke-width': 3 }));
	if (e.reactantsLabel)
		g.append(label(X(0.09), Y(e.reactants) + 20, e.reactantsLabel, { size: 15, strong: true }));
	if (e.productsLabel)
		g.append(label(X(0.91), Y(e.products) + 20, e.productsLabel, { size: 15, strong: true }));
	const vArrow = (xs: number, from: number, to: number, text: string, c: string, side: 1 | -1) => {
		const x = X(xs);
		const y1 = Y(from);
		const y2 = Y(to);
		if (Math.abs(y2 - y1) < 14) return;
		g.append(
			svg('line', { x1: x, y1, x2: x, y2: y2 + (y2 > y1 ? -9 : 9), stroke: c, 'stroke-width': 2.2 })
		);
		g.append(arrowHead(x, y2, y2 > y1 ? Math.PI / 2 : -Math.PI / 2, 10, c));
		g.append(
			label(x + side * 10, (y1 + y2) / 2, text, {
				size: 15,
				strong: true,
				color: c,
				anchor: side > 0 ? 'start' : 'end'
			})
		);
	};
	if (e.showEa || e.showDH) {
		// Dotted guide along the reactant level.
		g.append(
			svg('line', {
				x1: X(0.18),
				y1: Y(e.reactants),
				x2: X(0.86),
				y2: Y(e.reactants),
				stroke: color('muted'),
				'stroke-width': 1.4,
				'stroke-dasharray': '3 5'
			})
		);
	}
	if (e.showEa) vArrow(0.5, e.reactants, e.peak, e.eaLabel ?? '$E_a$', color('accent'), -1);
	if (e.showDH)
		vArrow(0.86, e.reactants, e.products, e.dhLabel ?? '$\\Delta H$', color('unknown'), 1);
	if (e.progress !== undefined) {
		const s = Math.max(0, Math.min(1, e.progress));
		g.append(
			svg('circle', {
				cx: X(s),
				cy: Y(profileEnergy(e.reactants, e.products, e.peak, s)),
				r: 8,
				fill: color('given'),
				stroke: ink,
				'stroke-width': 1.5
			})
		);
	}
});

export const energyProfile = (
	x: number,
	y: number,
	w: number,
	h: number,
	o: Partial<EnergyProfileEntity> = {}
): EnergyProfileEntity => ({
	type: 'energyProfile',
	x,
	y,
	w,
	h,
	min: 0,
	max: 100,
	reactants: 40,
	products: 15,
	peak: 80,
	...o
});
