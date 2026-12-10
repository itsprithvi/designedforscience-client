import { defineRenderer, svg, type Tone } from '@dfs/engine';
import { color, label } from '@dfs/kit-math-2d';

/**
 * A box of particles. `heat` runs 0 (solid: a neat lattice) → 1 (liquid:
 * touching but jumbled, at the bottom) → 2 (gas: spread out). It tweens,
 * so a solid melts and boils smoothly between steps. Positions come from a
 * fixed seed, so the same box always looks the same.
 */
export interface ParticleBoxEntity {
	type: 'particleBox';
	/** Top-left corner and size of the container. */
	x: number;
	y: number;
	w: number;
	h: number;
	/** Number of particles of the first kind. */
	n: number;
	r: number;
	tone?: Tone;
	/** 0 solid, 1 liquid, 2 gas. Tweens. */
	heat: number;
	/** A second kind of particle (diffusion, mixtures, solutions). */
	n2?: number;
	tone2?: Tone;
	r2?: number;
	/**
	 * Diffusion 0–1 for the second kind: 0 keeps them in the left part of
	 * the box (or the top, for `diffuseFrom: 'top'`), 1 spreads them out.
	 */
	diffuse?: number;
	diffuseFrom?: 'left' | 'top';
	/** Phase that wiggles particles in place; tween 0 → 1 for a jiggle. */
	phase: number;
	/** How far particles wiggle (scene units). Defaults grow with heat. */
	wiggle?: number;
	/** Short motion lines on gas particles. */
	arrows?: boolean;
	/** Draw the container outline (default true) and a lid. */
	outline?: boolean;
	lid?: boolean;
	seed: number;
	label?: string;
	[k: string]: unknown;
}

/** Small deterministic random generator. */
function rng(seed: number) {
	let s = (seed * 2654435761) >>> 0 || 1;
	return () => {
		s ^= s << 13;
		s >>>= 0;
		s ^= s >>> 17;
		s ^= s << 5;
		s >>>= 0;
		return s / 4294967296;
	};
}

interface Layout {
	solid: [number, number][];
	liquid: [number, number][];
	gas: [number, number][];
}

const cache = new Map<string, Layout>();

/** Positions (relative to the box's top-left) for n particles in each state. */
export function particleLayout(
	w: number,
	h: number,
	n: number,
	r: number,
	seed: number,
	region?: { x0: number; x1: number; y0: number; y1: number }
): Layout {
	const key = [w, h, n, r, seed, region?.x0, region?.x1, region?.y0, region?.y1].join(',');
	const hit = cache.get(key);
	if (hit) return hit;
	const rand = rng(seed + 7);
	const pad = r + 3;
	const x0 = region ? region.x0 : 0;
	const x1 = region ? region.x1 : w;
	const y0 = region ? region.y0 : 0;
	const y1 = region ? region.y1 : h;
	// Solid: hexagonal rows from the bottom, centred.
	const d = 2 * r + 1;
	const perRow = Math.max(1, Math.floor((x1 - x0 - 2 * pad) / d) + 1);
	const cols = Math.min(perRow, Math.max(1, Math.ceil(Math.sqrt(n * 1.6))));
	const solid: [number, number][] = [];
	for (let i = 0; i < n; i++) {
		const row = Math.floor(i / cols);
		const col = i % cols;
		const inRow = Math.min(cols, n - row * cols);
		const cx = (x0 + x1) / 2 + (col - (inRow - 1) / 2) * d + (row % 2 ? d / 4 : -d / 4);
		solid.push([cx, y1 - pad - row * d * 0.87]);
	}
	// Liquid: still touching, but jumbled across the whole floor of the box.
	const perRowL = Math.max(1, Math.floor((x1 - x0 - 2 * pad) / (d * 1.05)));
	const order = Array.from({ length: n }, (_, i) => i);
	for (let i = n - 1; i > 0; i--) {
		const j = Math.floor(rand() * (i + 1));
		[order[i], order[j]] = [order[j]!, order[i]!];
	}
	const liquid: [number, number][] = order.map((slot) => {
		const row = Math.floor(slot / perRowL);
		const inRow = Math.min(perRowL, n - row * perRowL);
		const col = slot % perRowL;
		const span = x1 - x0 - 2 * pad;
		const cx = x0 + pad + (inRow > 1 ? (col / (inRow - 1)) * span : span / 2);
		const jx = (rand() - 0.5) * r * 0.8;
		const jy = (rand() - 0.5) * r * 0.6;
		return [
			Math.max(x0 + pad, Math.min(x1 - pad, cx + jx)),
			Math.min(y1 - pad, y1 - pad - row * d * 0.92 + jy)
		];
	});
	// Gas: spread through the whole region with a minimum spacing.
	const gas: [number, number][] = [];
	for (let i = 0; i < n; i++) {
		let best: [number, number] = [x0 + pad, y0 + pad];
		let bestGap = -1;
		for (let t = 0; t < 30; t++) {
			const c: [number, number] = [
				x0 + pad + rand() * (x1 - x0 - 2 * pad),
				y0 + pad + rand() * (y1 - y0 - 2 * pad)
			];
			const gap = Math.min(Infinity, ...gas.map(([gx, gy]) => Math.hypot(gx - c[0], gy - c[1])));
			if (gap > bestGap) {
				best = c;
				bestGap = gap;
			}
			if (gap > 4 * r) break;
		}
		gas.push(best);
	}
	const out = { solid, liquid, gas };
	cache.set(key, out);
	return out;
}

const mix = (a: [number, number], b: [number, number], t: number): [number, number] => [
	a[0] + (b[0] - a[0]) * t,
	a[1] + (b[1] - a[1]) * t
];

function at(l: Layout, i: number, heat: number): [number, number] {
	const h = Math.max(0, Math.min(2, heat));
	return h <= 1 ? mix(l.solid[i]!, l.liquid[i]!, h) : mix(l.liquid[i]!, l.gas[i]!, h - 1);
}

export const particleBoxRenderer = defineRenderer<ParticleBoxEntity>((g, e) => {
	const ink = color('ink');
	if (e.outline !== false)
		g.append(
			svg('path', {
				d: e.lid
					? `M ${e.x} ${e.y} L ${e.x} ${e.y + e.h} L ${e.x + e.w} ${e.y + e.h} L ${e.x + e.w} ${e.y} Z`
					: `M ${e.x} ${e.y} L ${e.x} ${e.y + e.h} L ${e.x + e.w} ${e.y + e.h} L ${e.x + e.w} ${e.y}`,
				fill: 'none',
				stroke: ink,
				'stroke-width': 2.4,
				'stroke-linejoin': 'round'
			})
		);
	const n = Math.max(0, Math.round(e.n));
	const heat = Math.max(0, Math.min(2, e.heat));
	const wig = e.wiggle ?? 1 + heat * 2.2;
	const ph = e.phase * Math.PI * 2;
	const main = particleLayout(e.w, e.h, n, e.r, e.seed);
	const draw = (px: number, py: number, r: number, tone: string, i: number, gasArrow: boolean) => {
		const dx = Math.sin(ph + i * 1.7) * wig;
		const dy = Math.cos(ph * 1.3 + i * 2.3) * wig;
		const cx = e.x + px + dx;
		const cy = e.y + py + dy;
		g.append(
			svg('circle', {
				cx,
				cy,
				r,
				fill: tone,
				'fill-opacity': 0.85,
				stroke: ink,
				'stroke-width': 1.2
			})
		);
		if (gasArrow) {
			const a = i * 2.39996;
			const L = r + 12;
			g.append(
				svg('line', {
					x1: cx + Math.cos(a) * (r + 2),
					y1: cy + Math.sin(a) * (r + 2),
					x2: cx + Math.cos(a) * L,
					y2: cy + Math.sin(a) * L,
					stroke: color('muted'),
					'stroke-width': 1.8,
					'stroke-linecap': 'round'
				})
			);
		}
	};
	const arrows = !!e.arrows && heat > 1.5;
	for (let i = 0; i < n; i++) {
		const [px, py] = at(main, i, heat);
		draw(px, py, e.r, color(e.tone, 'blue'), i, arrows);
	}
	const n2 = Math.max(0, Math.round(e.n2 ?? 0));
	if (n2) {
		const r2 = e.r2 ?? e.r;
		const fromTop = e.diffuseFrom === 'top';
		const start = particleLayout(
			e.w,
			e.h,
			n2,
			r2,
			e.seed + 101,
			fromTop ? { x0: 0, x1: e.w, y0: 0, y1: e.h * 0.3 } : { x0: 0, x1: e.w * 0.3, y0: 0, y1: e.h }
		);
		const end = particleLayout(e.w, e.h, n2, r2, e.seed + 202);
		const t = Math.max(0, Math.min(1, e.diffuse ?? 1));
		for (let i = 0; i < n2; i++) {
			const [px, py] = mix(start.gas[i]!, end.gas[i]!, t);
			draw(px, py, r2, color(e.tone2, 'error'), n + i, arrows);
		}
	}
	if (e.label) g.append(label(e.x + e.w / 2, e.y + e.h + 22, e.label, { size: 16, strong: true }));
});

export const particleBox = (
	x: number,
	y: number,
	w: number,
	h: number,
	o: Partial<ParticleBoxEntity> = {}
): ParticleBoxEntity => ({
	type: 'particleBox',
	x,
	y,
	w,
	h,
	n: 24,
	r: 10,
	heat: 0,
	phase: 0,
	seed: 1,
	...o
});
