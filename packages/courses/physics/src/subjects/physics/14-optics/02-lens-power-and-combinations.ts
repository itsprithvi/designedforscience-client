import type { Entity } from '@dfs/engine';
import { angle, arc, counter, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/14-optics/02-lens-power-and-combinations.md
 * No physics kit yet: a lens is a polygon built from its two signed radii
 * (convex, flat or concave faces), rays are segments (thin lens: they bend at
 * the lens plane), the wedge is a polygon. Scale: 6 units per cm along the
 * axis; the lens faces use the same scale, so R = 20 cm is a 120-unit circle.
 * Stable ids: axis, lens, lens2, r0…r4 (in) / o0…o4 (out) / g0…g4 (traced
 * back), F, FL, dim/dimL, read, work.
 *
 * Equiconvex n = 1.50, R = 20 cm: f = 20 cm, P = +5.0 D (f = R for any R).
 * In water: 1.50/1.33 = 1.128, f = 78.2 cm. Contact: +5 − 2 = +3 D, f = 33.3 cm.
 * Input: +4.0 − 1.5 = +2.5 D, f = 40 cm.
 */

type Entities = Record<string, Entity>;

const Y = 220; // principal axis
const SX = 6; // scene units per cm
const H = 50; // lens half-height
const HEIGHTS = [-40, -20, 0, 20, 40];

const fmt1 = (x: number) => x.toFixed(1);
/** "+3.0", "−2.0", "0.0" with a true minus. */
const signed = (x: number) => (x > 0 ? `+${fmt1(x)}` : x < 0 ? `−${fmt1(-x)}` : '0.0');
/** "33.3", "20", "12.5" */
const cm = (x: number) => `${Number(x.toFixed(1))}`;

// ── Lens shapes ─────────────────────────────────────────────────────────────
/** Sag of a face of radius r (scene units) at height y; 0 for a flat face. */
const sag = (r: number, y: number) =>
	Number.isFinite(r) ? Math.abs(r) - Math.sqrt(r * r - y * y) : 0;

/**
 * Outline of a thin lens centred on (x, Y), from its signed radii in cm
 * (R1 > 0: first face bulges towards the light; R2 < 0: second face bulges out).
 */
function lensPoints(x: number, R1: number, R2: number): number[] {
	const r1 = R1 * SX;
	const r2 = R2 * SX;
	const s1 = R1 > 0 ? 1 : -1; // convex first face
	const s2 = R2 < 0 ? 1 : -1; // convex second face
	const c1 = s1 < 0 ? sag(r1, H) : 0;
	const c2 = s2 < 0 ? sag(r2, H) : 0;
	const w = 2 + Math.max(c1, c2);
	const left = (y: number) => x - w - s1 * (sag(r1, H) - sag(r1, y));
	const right = (y: number) => x + w + s2 * (sag(r2, H) - sag(r2, y));
	const pts: number[] = [];
	for (let i = 0; i <= 12; i++) {
		const y = -H + (i * H) / 6;
		pts.push(right(y), Y + y);
	}
	for (let i = 12; i >= 0; i--) {
		const y = -H + (i * H) / 6;
		pts.push(left(y), Y + y);
	}
	return pts;
}

const lens = (x: number, R1: number, R2: number, alpha = 1) =>
	polygon(lensPoints(x, R1, R2), { tone: 'blue', fill: 0.25, alpha });

/** Left- and right-most x of a lens outline. */
function extent(pts: number[]) {
	const xs = pts.filter((_, i) => i % 2 === 0);
	return { lo: Math.min(...xs), hi: Math.max(...xs) };
}

/** Equal radii (cm) for an equiconvex/equiconcave lens of power P (D), n = 1.50: f = R. */
const radiiFor = (P: number): [number, number] => {
	if (P === 0) return [Infinity, Infinity];
	const R = 100 / Math.abs(P);
	return P > 0 ? [R, -R] : [-R, R];
};

/** A second lens of power P2 placed touching the right side of lens 1 (equiconvex R1). */
function pair(x1: number, R: number, P2: number) {
	const p1 = lensPoints(x1, R, -R);
	const [a, b] = radiiFor(P2);
	const probe = lensPoints(0, a, b);
	const x2 = extent(p1).hi - extent(probe).lo + 1;
	return { lens1: polygon(p1, { tone: 'blue', fill: 0.25 }), x2, lens2: lens(x2, a, b) };
}

// ── Rays ────────────────────────────────────────────────────────────────────
/** Segment from P through T, carried on `extra` units past T and kept inside the stage. */
function through(px: number, py: number, tx: number, ty: number, extra = 30) {
	const dx = tx - px;
	const dy = ty - py;
	const len = Math.hypot(dx, dy) || 1;
	let t = 1 + extra / len;
	const fit = (lo: number, hi: number, p: number, d: number) => {
		if (d > 0 && p + t * d > hi) t = (hi - p) / d;
		if (d < 0 && p + t * d < lo) t = (lo - p) / d;
	};
	fit(25, 775, px, dx);
	fit(25, 425, py, dy);
	return [px, py, px + t * dx, py + t * dy] as const;
}

interface RayOpts {
	/** Draw only the incoming part. */
	inOnly?: boolean;
	/** Units past the lens for diverging (or parallel) light. */
	reach?: number;
	heights?: number[];
	tone?: 'given' | 'accent';
}

/** Parallel rays from the left onto a thin lens at x with focal length f cm (Infinity: no bend). */
function rays(x: number, f: number, o: RayOpts = {}): Entities {
	const out: Entities = {};
	const hs = o.heights ?? HEIGHTS;
	const tone = o.tone ?? 'given';
	hs.forEach((h, k) => {
		const y = Y + h;
		out[`r${k}`] = segment(30, y, x, y, {
			tone,
			width: 2.5,
			...(o.inOnly ? { arrow: 'end' as const } : {})
		});
		if (o.inOnly) return;
		const reach = o.reach ?? 200;
		if (!Number.isFinite(f)) {
			out[`o${k}`] = segment(x, y, Math.min(770, x + reach), y, { tone, width: 2.5, arrow: 'end' });
		} else if (f > 0) {
			const p = through(x, y, x + SX * f, Y, 40);
			out[`o${k}`] = segment(p[0], p[1], p[2], p[3], { tone, width: 2.5, arrow: 'end' });
		} else {
			const fx = x + SX * f; // virtual focus, in front
			const t = reach / (x - fx);
			const p = through(fx, Y, x + reach, Y + h * (1 + t), 0);
			out[`o${k}`] = segment(x, y, p[2], p[3], { tone, width: 2.5, arrow: 'end' });
			if (h !== 0) out[`g${k}`] = segment(fx, Y, x, y, { dashed: true, tone: 'muted', width: 1.5 });
		}
	});
	return out;
}

const axis = (): Entities => ({ axis: segment(25, Y, 775, Y, { tone: 'muted', width: 1.5 }) });

/** Focus dot with "F" below (or above). */
function focus(x: number, label = 'F', above = false, alpha = 1): Entities {
	return {
		F: counter(x, Y, { r: 5, tone: 'ink', alpha }),
		FL: text(x, above ? Y - 22 : Y + 24, label, { size: 16, alpha })
	};
}

/** Dimension line with two arrow heads and a label above. */
function dim(x1: number, x2: number, y: number, label: string): Entities {
	return {
		dim: segment(x1, y, x2, y, { arrow: 'both', width: 2, tone: 'muted' }),
		dimL: text((x1 + x2) / 2, y - 18, label, { size: 17 })
	};
}

// ── Step 1: the lens and its two circles ────────────────────────────────────
const LX = 200;
const R0 = 20;

function grindScene(): Entities {
	const r = R0 * SX; // 120
	const w = 2;
	const vL = LX - w - sag(r, H); // left vertex
	const vR = LX + w + sag(r, H);
	const c1 = vL + r; // centre of the first face (on the far side)
	const c2 = vR - r;
	const a1 = (140 * Math.PI) / 180;
	const a2 = (-40 * Math.PI) / 180;
	return {
		...axis(),
		lens: lens(LX, R0, -R0),
		arc1: arc(c1, Y, r, 128, 232, { tone: 'muted', dashed: true }),
		arc2: arc(c2, Y, r, -52, 52, { tone: 'muted', dashed: true }),
		C1: counter(c1, Y, { r: 5, tone: 'ink' }),
		C1L: text(c1, Y + 24, 'C₁', { size: 16 }),
		C2: counter(c2, Y, { r: 5, tone: 'ink' }),
		C2L: text(c2, Y + 24, 'C₂', { size: 16 }),
		rad1: segment(c1, Y, c1 + r * Math.cos(a1), Y - r * Math.sin(a1), { tone: 'muted', width: 2 }),
		rad1L: text(c1 - 30, Y - 92, 'R = 20 cm', { size: 15, anchor: 'start' }),
		rad2: segment(c2, Y, c2 + r * Math.cos(a2), Y - r * Math.sin(a2), { tone: 'muted', width: 2 }),
		rad2L: text(c2 + 30, Y + 92, 'R = 20 cm', { size: 15, anchor: 'end' }),
		...rays(LX - 12, 20, { inOnly: true, heights: [-40, 40] }),
		glass: text(LX, 60, 'glass, n = 1.50', { size: 17, tone: 'blue' }),
		fQ: text(560, 180, 'f = ?', { size: 24, tone: 'unknown' })
	};
}

// ── Step 2: change the curve ────────────────────────────────────────────────
function curveScene(R: number) {
	const fx = LX + SX * R;
	return {
		scene: {
			entities: {
				...axis(),
				lens: lens(LX, R, -R),
				...rays(LX, R),
				...focus(fx),
				...dim(LX, fx, 120, `f = ${cm(R)} cm`),
				read: text(620, 330, `R = ${cm(R)} cm → f = ${cm(R)} cm`, { size: 18, tone: 'result' })
			}
		},
		metrics: { n: '1.50', R: `${cm(R)} cm`, f: `${cm(R)} cm`, P: '?' }
	};
}

// ── Step 3: one thin wedge ──────────────────────────────────────────────────
function wedgeScene(): Entities {
	const ax = 230;
	const ay = 80;
	const half = Math.tan((10 * Math.PI) / 180);
	const yb = 340;
	const yr = 280; // the ray crosses level with the base
	const wIn = (yr - ay) * half;
	const tilt = Math.tan((5.1 * Math.PI) / 180); // half the deviation, 10.2°
	const ex = ax - wIn; // entry
	const xx = ax + wIn; // exit
	const meetY = yr - wIn * tilt; // incoming and outgoing lines cross under the apex
	return {
		wedge: polygon([ax, ay, ax + (yb - ay) * half, yb, ax - (yb - ay) * half, yb], {
			tone: 'blue',
			fill: 0.25
		}),
		angA: angle(ax, ay, 260, 280, { r: 44, tone: 'given' }),
		angAL: text(ax + 30, 118, 'A = 20°', { size: 17, anchor: 'start', tone: 'given' }),
		rIn: segment(40, yr + (ex - 40) * tilt, ex, yr, { tone: 'accent', width: 3 }),
		rMid: segment(ex, yr, xx, yr, { tone: 'accent', width: 3 }),
		rOut: segment(xx, yr, 420, yr + (420 - xx) * tilt, { tone: 'accent', width: 3, arrow: 'end' }),
		ghost: segment(ax, meetY, 420, meetY - (420 - ax) * tilt, {
			dashed: true,
			tone: 'muted',
			width: 1.5
		}),
		angD: angle(ax, meetY, -5.1, 5.1, { r: 125, tone: 'result' }),
		angDL: text(372, meetY + 32, 'δ ≈ 10°', { size: 17, anchor: 'start', tone: 'result' }),
		work: panel(
			460,
			60,
			310,
			[
				'Face 1: $i_1 = n\\,r_1$',
				'Face 2: $e = n\\,r_2$',
				'$r_1 + r_2 = A$',
				'$\\delta = (i_1 - r_1) + (e - r_2)$',
				'$\\delta = nA - A = (n-1)A$',
				'$0.50 \\times 20^\\circ = 10^\\circ$'
			],
			{ title: 'Thin wedge', highlight: 4 }
		)
	};
}

// ── Step 4: every slice is a wedge ──────────────────────────────────────────
function sliceScene(): Entities {
	const r = R0 * SX;
	const w = 2;
	const h = 40;
	const y = Y - h;
	const sH = sag(r, H);
	const p1x = LX - w - (sH - sag(r, h));
	const p2x = LX + w + (sH - sag(r, h));
	const c1 = LX - w - sH + r;
	const c2 = LX + w + sH - r;
	// Tangent at P1 is at right angles to the radius C1→P1.
	const rx = p1x - c1;
	const ry = y - Y;
	const len = Math.hypot(rx, ry);
	const tx = -ry / len; // pointing up and to the right
	const ty = rx / len;
	const ux = tx > 0 ? tx : -tx;
	const uy = tx > 0 ? ty : -ty;
	const k = (LX - p1x) / ux; // to the apex on the lens centre line
	const apexY = y + k * uy;
	const fx = LX + SX * R0;
	return {
		...axis(),
		lens: lens(LX, R0, -R0),
		rIn: segment(30, y, p1x, y, { tone: 'accent', width: 3 }),
		rOut: segment(...through(p2x, y, fx, Y, 40), { tone: 'accent', width: 3, arrow: 'end' }),
		F: counter(fx, Y, { r: 5, tone: 'ink' }),
		FL: text(fx + 12, Y - 22, 'F', { size: 16, anchor: 'start' }),
		C1: counter(c1, Y, { r: 5, tone: 'ink' }),
		C1L: text(c1, Y + 24, 'C₁', { size: 16 }),
		C2: counter(c2, Y, { r: 5, tone: 'ink' }),
		C2L: text(c2, Y + 24, 'C₂', { size: 16 }),
		rad1: segment(c1, Y, p1x, y, { dashed: true, tone: 'muted', width: 1.5 }),
		rad2: segment(c2, Y, p2x, y, { dashed: true, tone: 'muted', width: 1.5 }),
		tan1: segment(p1x - 18 * ux, y - 18 * uy, LX + 26 * ux, apexY + 26 * uy, {
			tone: 'given',
			width: 2
		}),
		tan2: segment(p2x + 18 * ux, y - 18 * uy, LX - 26 * ux, apexY + 26 * uy, {
			tone: 'given',
			width: 2
		}),
		slice: polygon([p1x, y, LX, apexY, p2x, y], { tone: 'given', fill: 0.35 }),
		sliceL: text(LX, 112, 'A', { size: 18, tone: 'given' }),
		hBar: segment(140, Y, 140, y, { arrow: 'both', width: 2, tone: 'muted' }),
		hL: text(128, Y - h / 2, '$h$', { size: 18, anchor: 'end' }),
		work: panel(
			440,
			40,
			335,
			[
				'$A = \\dfrac{h}{R_1} + \\dfrac{h}{R_2}$ (sizes)',
				'$\\delta = (n-1)A$',
				'to reach F: $\\delta = \\dfrac{h}{f}$',
				'$\\dfrac{1}{f} = (n-1)\\left(\\dfrac{1}{R_1} - \\dfrac{1}{R_2}\\right)$',
				'$0.50\\left(\\dfrac{1}{20} - \\dfrac{1}{-20}\\right) = \\dfrac{1}{20}$ ✓'
			],
			{ title: 'Lens maker’s formula', highlight: 3, lineH: 50 }
		)
	};
}

// ── Step 5: under water ─────────────────────────────────────────────────────
const NW = 1.5 / 1.33;
const F_WATER = 1 / ((NW - 1) * (2 / R0)); // 78.2 cm

function waterScene(revealed: boolean) {
	const x = 150;
	const fx = x + SX * F_WATER;
	const airX = x + SX * R0;
	const out: Entities = {
		tank: rect(30, 60, 740, 330, { tone: 'blue', fill: 0.12, width: 0 }),
		tankL: text(50, 88, 'water, n = 1.33', { size: 17, anchor: 'start', tone: 'blue' }),
		...axis(),
		lens: lens(x, R0, -R0),
		...rays(x, F_WATER, { inOnly: !revealed })
	};
	if (revealed) {
		Object.assign(out, focus(fx, 'F in water, 78 cm'));
		out.FL = text(fx, Y + 26, 'F in water, 78 cm', { size: 16, tone: 'result' });
		[-40, 40].forEach((h, k) => {
			out[`a${k}`] = segment(x, Y + h, airX, Y, { dashed: true, tone: 'muted', width: 1.5 });
		});
		out.air = counter(airX, Y, { r: 5, tone: 'muted' });
		out.airL = text(airX, Y + 70, 'in air: 20 cm', { size: 16, tone: 'muted' });
	} else {
		out.fQ = text(560, 160, 'f = ?', { size: 24, tone: 'unknown' });
	}
	return {
		scene: { entities: out },
		metrics: {
			n: '1.50 in 1.33',
			R: '20 cm',
			f: revealed ? '78 cm' : '?',
			P: revealed ? '+1.3 D' : '?'
		}
	};
}

// ── Step 6: converging or diverging, in dioptres ────────────────────────────
function powerScene(kind: 'conv' | 'div') {
	const x = 300;
	const conv = kind === 'conv';
	const f = conv ? 20 : -20;
	return {
		scene: {
			entities: {
				...axis(),
				lens: conv ? lens(x, R0, -R0) : lens(x, -R0, R0),
				...rays(x, f, { reach: 190 }),
				...focus(x + SX * f, 'F'),
				R1L: text(x - 20, 140, conv ? 'R₁ = +20 cm' : 'R₁ = −20 cm', { size: 16, anchor: 'end' }),
				R2L: text(x + 20, 140, conv ? 'R₂ = −20 cm' : 'R₂ = +20 cm', { size: 16, anchor: 'start' }),
				work: panel(
					505,
					250,
					270,
					[
						'$P = \\dfrac{1}{f}$, $f$ in metres',
						conv
							? '$\\dfrac{1}{+0.20\\text{ m}} = +5.0$ D'
							: '$\\dfrac{1}{-0.20\\text{ m}} = -5.0$ D'
					],
					{ title: 'Power', highlight: 1, lineH: 50 }
				)
			}
		},
		metrics: { n: '1.50', R: '20 cm', f: conv ? '+20 cm' : '−20 cm', P: conv ? '+5.0 D' : '−5.0 D' }
	};
}

// ── Steps 7–9: lenses in contact ────────────────────────────────────────────
const NONE = { n: '—', R: '—' };

/** Lens 1 (+5 D unless R1 given) at x1 with a second lens of power P2 touching it. */
function contact(
	x1: number,
	R1: number,
	P2: number,
	o: { inOnly?: boolean; ghost?: boolean } = {}
) {
	const p = pair(x1, R1, P2);
	const mid = (x1 + p.x2) / 2;
	const P = 100 / R1 + P2;
	const f = P === 0 ? Infinity : 100 / P;
	const out: Entities = {
		...axis(),
		lens: p.lens1,
		lens2: p.lens2,
		...rays(mid, f, { inOnly: o.inOnly, reach: 760 - mid })
	};
	if (!o.inOnly && Number.isFinite(f) && f > 0) {
		const fx = mid + SX * f;
		Object.assign(out, focus(Math.min(fx, 770), 'F', false, fx <= 770 ? 1 : 0));
	}
	return { out, mid, f, P, x2: p.x2 };
}

function touchScene(): Entities {
	const c = contact(200, 20, -2);
	const ghostX = 200 + SX * 20;
	return {
		...c.out,
		FL: text(455, 268, 'together: 33.3 cm', { size: 16, tone: 'result', anchor: 'end' }),
		g0: segment(200, Y - 40, ghostX, Y, { dashed: true, tone: 'muted', width: 1.5 }),
		g4: segment(200, Y + 40, ghostX, Y, { dashed: true, tone: 'muted', width: 1.5 }),
		ghostF: counter(ghostX, Y, { r: 5, tone: 'muted' }),
		ghostL: text(ghostX, 300, 'lens 1 alone: 20 cm', { size: 16, tone: 'muted' }),
		l1L: text(190, 150, '+5.0 D', { size: 16, anchor: 'end', tone: 'blue' }),
		l2L: text(c.x2 + 10, 150, '−2.0 D', { size: 16, anchor: 'start', tone: 'blue' }),
		work: panel(
			465,
			40,
			310,
			[
				'Lens 1: $\\dfrac{1}{v_1} - \\dfrac{1}{u} = \\dfrac{1}{f_1}$',
				'Lens 2: $\\dfrac{1}{v} - \\dfrac{1}{v_1} = \\dfrac{1}{f_2}$',
				'Add: $\\dfrac{1}{v} - \\dfrac{1}{u} = \\dfrac{1}{f_1} + \\dfrac{1}{f_2}$',
				'$P = P_1 + P_2$',
				'$+5 + (-2) = +3$ D: $f = 33.3$ cm'
			],
			{ title: 'Lenses in contact', highlight: 3, lineH: 50, size: 16 }
		)
	};
}

function trialScene(P2: number) {
	const c = contact(140, 20, P2);
	const P = 5 + P2;
	const fText = P === 0 ? 'f = ∞: no focus' : `f = ${cm(100 / P)} cm`;
	return {
		scene: {
			entities: {
				...c.out,
				l1L: text(130, 150, '+5.0 D', { size: 16, anchor: 'end', tone: 'blue' }),
				l2L: text(c.x2 + 10, 150, `${signed(P2)} D`, { size: 16, anchor: 'start', tone: 'blue' }),
				read: text(560, 350, `+5.0 + (${signed(P2)}) = ${signed(P)} D → ${fText}`, {
					size: 18,
					tone: 'result'
				})
			}
		},
		metrics: {
			...NONE,
			f: P === 0 ? '∞' : `+${cm(100 / P)} cm`,
			P: `${signed(P)} D`
		}
	};
}

function frameScene(revealed: boolean) {
	const c = contact(140, 25, -1.5, { inOnly: !revealed });
	const out: Entities = {
		...c.out,
		l1L: text(130, 150, '+4.0 D', { size: 16, anchor: 'end', tone: 'blue' }),
		l2L: text(c.x2 + 10, 150, '−1.5 D', { size: 16, anchor: 'start', tone: 'blue' })
	};
	if (revealed) Object.assign(out, dim(c.mid, c.mid + SX * 40, 110, 'f = 40 cm'));
	else out.fQ = text(560, 160, 'f = ?', { size: 24, tone: 'unknown' });
	return {
		scene: { entities: out },
		metrics: { ...NONE, f: revealed ? '+40 cm' : '?', P: revealed ? '+2.5 D' : '?' }
	};
}

// ── Step 10: recap ──────────────────────────────────────────────────────────
function recapScene(): Entities {
	return {
		...axis(),
		lens: lens(LX - 60, R0, -R0),
		...rays(LX - 60, R0),
		...focus(LX - 60 + SX * R0),
		rules: panel(
			400,
			40,
			370,
			[
				'Wedge: $\\delta = (n-1)A$',
				'$\\frac{1}{f} = (n-1)\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right)$',
				'$n$: relative to the surroundings',
				'$P = \\frac{1}{f}$, $f$ in m, in dioptres (D)',
				'Diverging lens: $P < 0$',
				'In contact: $P = P_1 + P_2$'
			],
			{ title: 'Rules', size: 16, lineH: 38 }
		)
	};
}

const lesson: LessonInput = {
	id: 'lens-power-and-combinations',
	title: 'Lens maker’s formula and power',
	summary:
		'A glassmaker grinds two faces on a piece of glass. How strong will the lens be, why does it go weak under water, and what happens when you stack two lenses?',
	level: 'intermediate',
	minutes: 10,
	version: 1,
	requires: ['mirror-and-lens-formulas', 'refraction'],
	metrics: [
		{ key: 'n', label: 'Index' },
		{ key: 'R', label: 'Radius' },
		{ key: 'f', label: 'Focal length' },
		{ key: 'P', label: 'Power' }
	],
	goals: [
		{ text: 'See how flatter faces give a longer focal length', step: 2 },
		{ text: 'Show that a thin wedge turns light by $(n-1)A$', step: 3 },
		{
			text: 'Derive the lens maker’s formula $\\frac{1}{f} = (n-1)\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right)$',
			step: 4
		},
		{
			text: 'Use power in dioptres, and add the powers of lenses in contact: $P = P_1 + P_2$',
			step: 7
		}
	],
	steps: [
		{
			short: 'Grinding a lens',
			chapter: 'problem',
			title: 'How strong will this lens be?',
			body: [
				'A glassmaker in Firozabad grinds a lens from glass with refractive index $n = 1.50$. Each face is curved like part of a ball of <b>radius 20 cm</b>. This is the <b>radius of curvature</b> $R$, and the ball’s centre is the face’s centre of curvature, C.',
				'Parallel light will meet at a focus somewhere behind the lens. <b>How far away, and how strong is the lens?</b>'
			],
			callout: {
				kind: 'concept',
				text: 'Each face is part of a sphere. A flat face is part of a sphere of infinite radius.'
			},
			changes: ['+ glass lens, n = 1.50', '+ both faces curved, radius 20 cm', '+ “f = ?”'],
			metrics: { n: '1.50', R: '20 cm', f: '?', P: '?' },
			scene: { entities: grindScene() }
		},
		{
			short: 'Flatter faces',
			chapter: 'explore',
			title: 'Change the curve',
			body: [
				'Slide to change how curved the faces are. Strongly curved faces make a <b>fat lens</b> that bends light sharply, so the focus is close. Flatter faces make a thin lens and a distant focus.',
				'For this glass the focal length comes out equal to the radius every time. That is a coincidence of $n = 1.50$; the formula will show why.'
			],
			changes: ['− the circles and their centres', '+ rays meeting at F', '+ radius slider'],
			metrics: curveScene(20).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'R', label: 'Radius R (cm)', min: 10, max: 40, step: 1, value: 20 }]
			},
			scene: curveScene(20).scene,
			live: (v) => curveScene(Number(v.R))
		},
		{
			short: 'One thin wedge',
			chapter: 'derive',
			title: 'How much does a wedge turn light?',
			body: [
				'Earlier you saw that a lens acts like a stack of glass wedges. So first: how much does one thin wedge turn a ray? For small angles, $\\sin\\theta \\approx \\theta$, so Snell’s law at each face becomes $i = n\\,r$.',
				'The ray turns by $(i_1 - r_1)$ at the first face and $(e - r_2)$ at the second. Inside, the two normals meet at the same angle as the faces, so $r_1 + r_2 = A$. Adding up: <b>$\\delta = (n-1)A$</b>.'
			],
			callout: {
				kind: 'tip',
				text: 'A wedge of angle 20° made of glass with $n = 1.50$ turns light by about $0.50 \\times 20^\\circ = 10^\\circ$, always towards its thick end.'
			},
			changes: [
				'− slider and lens',
				'+ one thin wedge, A = 20°',
				'+ the turning angle δ, worked out'
			],
			metrics: { n: '1.50', R: '20 cm', f: '20 cm', P: '?' },
			scene: { entities: wedgeScene() }
		},
		{
			short: 'Lens maker’s formula',
			chapter: 'derive',
			title: 'Every slice is a wedge',
			body: [
				'At height $h$, each face is tilted by the angle at its centre, about $\\frac{h}{R}$ (in radians: arc ÷ radius). So this slice of the lens is a thin wedge with $A = \\frac{h}{R_1} + \\frac{h}{R_2}$, and it turns the ray by $(n-1)A$.',
				'To cross the axis a distance $f$ away, the ray must turn by $\\frac{h}{f}$. Set them equal and $h$ cancels, so <b>every ray meets at the same F</b>. With signs ($R_2 = -20$ cm here) this is the <b>lens maker’s formula</b>: $\\frac{1}{f} = (n-1)\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right)$.'
			],
			callout: {
				kind: 'insight',
				text: 'With $n = 1.50$ and equal radii, $(n-1) \\times \\frac{2}{R} = \\frac{1}{R}$, so $f = R$. That was the coincidence on the slider.'
			},
			changes: [
				'− the wedge',
				'+ one ray at height h, with the wedge-shaped slice it crosses',
				'+ the formula, line by line'
			],
			metrics: { n: '1.50', R: '20 cm', f: '20 cm', P: '?' },
			scene: { entities: sliceScene() }
		},
		{
			short: 'Under water',
			chapter: 'predict',
			title: 'Drop the lens into water',
			body: [
				'Now the same glass lens sits at the bottom of a bucket of water. What happens to its focal length?'
			],
			revealBody: [
				'The formula’s $n$ is how much slower light goes in the glass <b>than around it</b>. In water that is $\\frac{1.50}{1.33} = 1.128$, so $(n-1)$ drops from 0.50 to 0.128.',
				'$\\frac{1}{f} = 0.128 \\times \\left(\\frac{1}{20} + \\frac{1}{20}\\right) = \\frac{1}{78.2}$, so $f = 78$ cm. The lens is about four times weaker.'
			],
			callout: {
				kind: 'warn',
				text: 'A lens has no fixed focal length of its own. $n$ in the formula is the lens compared with what surrounds it. In a liquid that bends light as much as glass, the lens vanishes and does nothing at all.'
			},
			changes: [
				'− the formula',
				'+ a tank of water around the lens',
				'~ (after you answer) the focus moves out to 78 cm'
			],
			metrics: waterScene(false).metrics,
			predict: {
				question: 'In water, the lens’s focal length…',
				choices: [
					{
						text: 'stays 20 cm: it depends only on the lens’s shape',
						hint: 'Bending happens where light changes speed. Water slows light too, so the change at each face is smaller than in air.'
					},
					{
						text: 'gets shorter: water helps it bend light',
						hint: 'Water around the lens means light slows down less when it enters the glass. Less change in speed means less bending.'
					},
					{ text: 'gets longer: the lens is weaker', correct: true },
					{
						text: 'the lens turns into a diverging lens',
						hint: 'Glass (1.50) still slows light more than water (1.33), so the lens still converges, only less.'
					}
				]
			},
			scene: waterScene(false).scene,
			live: ({ revealed }) => waterScene(revealed === true)
		},
		{
			short: 'Power in dioptres',
			chapter: 'insight',
			title: 'Converging and diverging, in dioptres',
			body: [
				'Opticians describe a lens by its <b>power</b> $P = \\frac{1}{f}$, with $f$ in metres, in dioptres (D), as you met for glasses. Our lens has $f = 0.20$ m, so $P = +5.0$ D. Switch to a lens that caves in.',
				'The same formula handles it. Both radii change sign, so $\\frac{1}{f} = 0.50\\left(\\frac{1}{-20} - \\frac{1}{20}\\right) = -\\frac{1}{20}$. A negative focal length means a <b>diverging lens</b>, and its power is $-5.0$ D.'
			],
			changes: ['+ converging / diverging switch', '+ the power, in dioptres'],
			metrics: powerScene('conv').metrics,
			interact: {
				kind: 'toggle',
				key: 'kind',
				label: 'Lens',
				value: 'conv',
				options: [
					{ value: 'conv', label: 'Converging' },
					{ value: 'div', label: 'Diverging' }
				]
			},
			scene: powerScene('conv').scene,
			live: (v) => powerScene(String(v.kind) === 'div' ? 'div' : 'conv')
		},
		{
			short: 'Two lenses touching',
			chapter: 'derive',
			title: 'Why powers add',
			body: [
				'An optician’s trial frame holds two lenses touching. The first lens makes an image at $v_1$. The second lens takes that image as its object, at the same distance because the lenses touch, and makes the final image at $v$.',
				'Write the lens formula for each and add them: $\\frac{1}{v_1}$ cancels. The pair acts as one lens with $\\frac{1}{f} = \\frac{1}{f_1} + \\frac{1}{f_2}$. In dioptres: <b>$P = P_1 + P_2$</b>.'
			],
			callout: {
				kind: 'tip',
				text: 'This is why opticians use dioptres. $+5.0$ D and $-2.0$ D make $+3.0$ D, which is $f = \\frac{1}{3.0} = 0.333$ m. Focal lengths don’t add: $20 + (-50) = -30$ cm is wrong.'
			},
			changes: [
				'− the switch',
				'+ a −2.0 D lens touching the first',
				'+ the working: the powers add'
			],
			metrics: { ...NONE, f: '+33.3 cm', P: '+3.0 D' },
			scene: { entities: touchScene() }
		},
		{
			short: 'Trial frame',
			chapter: 'explore',
			title: 'Stack a second lens',
			body: [
				'Slide the second lens’s power. A positive lens pulls the focus closer; a negative one pushes it away. The powers always add.',
				'At $-5.0$ D the two lenses cancel: parallel light leaves parallel, as through a flat window. This is how an optician finds your prescription, one trial lens at a time.'
			],
			changes: ['+ power slider for the second lens', '+ readout'],
			metrics: trialScene(-2).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'p2', label: 'Second lens P₂ (D)', min: -5, max: 5, step: 0.5, value: -2 }
				]
			},
			scene: trialScene(-2).scene,
			live: (v) => trialScene(Number(v.p2))
		},
		{
			short: 'Find the focal length',
			chapter: 'technique',
			title: 'Two lenses in a frame',
			body: [
				'An optician puts a $+4.0$ D lens and a $-1.5$ D lens together in the trial frame. What is the focal length of the pair, in centimetres?'
			],
			revealBody: [
				'$P = +4.0 + (-1.5) = +2.5$ D, so $f = \\frac{1}{2.5} = 0.40$ m $= 40$ cm. A converging pair, focusing 40 cm away.'
			],
			changes: [
				'− slider',
				'+ a +4.0 D and a −1.5 D lens',
				'~ (after you answer) the focus at 40 cm'
			],
			metrics: frameScene(false).metrics,
			interact: {
				kind: 'input',
				prompt: 'The focal length of the pair is … cm.',
				answer: 40,
				tolerance: 0.5,
				hints: [
					{
						values: [-41.7, -42],
						text: 'You added the focal lengths (25 cm and −66.7 cm). Add the powers instead, then turn the total upside down.'
					},
					{
						values: [18.2, 18],
						text: 'The second lens has a minus sign: $+4.0 + (-1.5)$, not $4.0 + 1.5$.'
					},
					{
						values: [2.5],
						text: 'That is the power, in dioptres. The focal length is $\\frac{1}{P}$ metres.'
					}
				],
				otherHint:
					'Add the powers: $P = +4.0 + (-1.5)$. Then $f = \\frac{1}{P}$ in metres; multiply by 100 for centimetres.'
			},
			scene: frameScene(false).scene,
			live: ({ revealed }) => frameScene(revealed === true)
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A thin wedge turns light by <b>$(n-1)A$</b>, towards its thick end.</li><li>Each slice of a lens is a wedge, so <b>$\\frac{1}{f} = (n-1)\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right)$</b>, with $R$ + when the centre is on the outgoing side.</li><li>$n$ is the lens compared with its surroundings: in water a glass lens gets weaker.</li><li>Power <b>$P = \\frac{1}{f}$</b>, $f$ in metres, in dioptres; diverging lenses have negative power.</li><li>Lenses in contact: <b>$P = P_1 + P_2$</b>.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: put two lenses far apart instead of touching, and you get a microscope or a telescope.'
			},
			changes: ['− the two lenses', '+ recap card'],
			metrics: { n: '1.50', R: '20 cm', f: '+20 cm', P: '+5.0 D' },
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'A converging lens of focal length 25 cm is held against a diverging lens of focal length 100 cm. Power of the pair, in dioptres?',
			answer: 3,
			tolerance: 0.01,
			unit: 'D',
			explain: '$P_1 = 1/0.25 = +4$ D and $P_2 = -1/1.00 = -1$ D, so $P = 4 - 1 = +3$ D.'
		},
		{
			kind: 'choice',
			question: 'A spectacle lens has a power of −2.0 D. It is…',
			choices: [
				{ text: 'a converging lens, focal length 50 cm' },
				{ text: 'a diverging lens, focal length 2.0 m' },
				{ text: 'a diverging lens, focal length 50 cm', correct: true },
				{ text: 'a converging lens, focal length 2.0 m' }
			],
			explain: 'Negative power means diverging, and $f = 1/P = 1/2.0 = 0.50$ m.'
		},
		{
			kind: 'choice',
			question:
				'A glass lens ($n = 1.50$) is dipped in a clear oil that also has $n = 1.50$. In the oil the lens…',
			choices: [
				{ text: 'becomes stronger' },
				{ text: 'barely bends light at all', correct: true },
				{ text: 'stays exactly as strong' },
				{ text: 'turns into a diverging lens' }
			],
			explain:
				'What counts is $n$ of the lens compared with its surroundings; here that ratio is 1, so $n - 1 = 0$ and the lens has almost no power.'
		}
	]
};

export default lesson;
