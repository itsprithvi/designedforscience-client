import { svg, type Tone } from '@dfs/engine';
import { color } from '@dfs/kit-math-2d';
import type { Draw } from '../draw';

/*
 * Helpers shared by the human-body entities: vessels and tubules drawn as
 * outlined channels, opaque-backed regions, and points along a route (for
 * blood cells, food or filtrate that move with a tweened phase).
 */

/** An outlined tube (blood vessel, gut, tubule) along an SVG path, `w` wide. */
export function tube(
	p: SVGElement,
	d: string,
	tone: Tone,
	w: number,
	alpha = 0.3,
	cap: 'round' | 'butt' = 'round'
) {
	// Butt caps let consecutive segments join seamlessly (end one where the next starts, same direction).
	const common = { d, fill: 'none', 'stroke-linecap': cap, 'stroke-linejoin': 'round' };
	p.append(
		svg('path', { ...common, stroke: color(tone), 'stroke-width': w + 3 }),
		svg('path', { ...common, stroke: 'var(--card)', 'stroke-width': Math.max(0.5, w - 1.5) }),
		svg('path', {
			...common,
			stroke: color(tone),
			'stroke-opacity': alpha,
			'stroke-width': Math.max(0.5, w - 1.5)
		})
	);
}

/** A filled region with an opaque paper backing (so things under it are hidden). */
export function solid(
	p: SVGElement,
	d: string,
	tone: Tone,
	alpha = 0.3,
	stroke: { tone?: Tone; sw?: number } | false = false
) {
	p.append(
		svg('path', { d, fill: 'var(--card)' }),
		svg('path', {
			d,
			fill: color(tone),
			'fill-opacity': alpha,
			stroke: stroke ? color(stroke.tone ?? tone) : 'none',
			'stroke-width': stroke ? (stroke.sw ?? 2) : undefined,
			'stroke-linejoin': 'round'
		})
	);
}

/** A route for arrows and moving dots: a polyline, or a quadratic (3 points) / cubic (4 points) curve. */
export interface Route {
	pts: number[];
	curve?: boolean;
}

/** Point at t (0–1) along a route. Curves use the Bézier parameter; polylines use length. */
export function along(r: Route, t: number): [number, number] {
	const p = r.pts;
	const n = p.length / 2;
	const q = Math.max(0, Math.min(1, t));
	if (r.curve && n === 3) {
		const u = 1 - q;
		return [
			u * u * p[0]! + 2 * u * q * p[2]! + q * q * p[4]!,
			u * u * p[1]! + 2 * u * q * p[3]! + q * q * p[5]!
		];
	}
	if (r.curve && n === 4) {
		const u = 1 - q;
		const a = u * u * u;
		const b = 3 * u * u * q;
		const c = 3 * u * q * q;
		const dd = q * q * q;
		return [
			a * p[0]! + b * p[2]! + c * p[4]! + dd * p[6]!,
			a * p[1]! + b * p[3]! + c * p[5]! + dd * p[7]!
		];
	}
	const seg: number[] = [];
	let total = 0;
	for (let i = 1; i < n; i++) {
		const l = Math.hypot(p[2 * i]! - p[2 * i - 2]!, p[2 * i + 1]! - p[2 * i - 1]!);
		seg.push(l);
		total += l;
	}
	let left = q * total;
	for (let i = 0; i < seg.length; i++) {
		const l = seg[i]!;
		if (left <= l || i === seg.length - 1) {
			const f = l ? Math.min(1, left / l) : 0;
			return [
				p[2 * i]! + (p[2 * i + 2]! - p[2 * i]!) * f,
				p[2 * i + 1]! + (p[2 * i + 3]! - p[2 * i + 1]!) * f
			];
		}
		left -= l;
	}
	return [p[0]!, p[1]!];
}

/** Draw an arrow along a route. */
export const routeArrow = (d: Draw, p: SVGElement, r: Route, tone: Tone, sw = 3) =>
	d.arrow(p, r.pts, tone, { sw, curve: r.curve });

/** `k` dots spaced evenly along a route, shifted by `phase` (tween phase 0 → 1 to move them). */
export function dotsAlong(
	d: Draw,
	p: SVGElement,
	r: Route,
	phase: number,
	k: number,
	tone: Tone,
	rad = 4.5
) {
	for (let i = 0; i < k; i++) {
		const t = (((phase + i / k) % 1) + 1) % 1;
		const [x, y] = along(r, t);
		d.circle(p, x, y, rad, { tone, fill: 0.85, sw: 1.2 });
	}
}

/** Path string through local points. */
export const poly = (pts: number[], close = false) => {
	let s = `M ${pts[0]} ${pts[1]}`;
	for (let i = 2; i < pts.length; i += 2) s += ` L ${pts[i]} ${pts[i + 1]}`;
	return close ? `${s} Z` : s;
};

/** Scale a flat point list about (cx, cy). */
export const scalePts = (pts: number[], k: number, cx: number, cy: number, ky = k) =>
	pts.map((v, i) => (i % 2 === 0 ? cx + (v - cx) * k : cy + (v - cy) * ky));
