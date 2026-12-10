import type { Entity } from '@dfs/engine';
import {
	circle,
	dot,
	line,
	panel,
	plot,
	polygon,
	rect,
	segment,
	sx,
	sy,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import { isoCone, isoEllipse } from '@dfs/kit-iso-3d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/07-coordinate-geometry/09-conic-sections.md
 * Step 1's torch beam is an isoCone turned on its side. The double cone
 * with its tilting cutting plane has no iso entity, so it and the plane are
 * drawn here in a simple oblique view from 2D pieces: polygons for the rims,
 * nappes and plane, segments for the side lines and axis. The cut curve is
 * computed exactly (cone ∩ plane) and drawn as an open polygon; the inset
 * plots the same curve flat, in the plane's own coordinates.
 * The cone is drawn to a fixed height, so steep ellipses (above about 45°)
 * run off the top of the drawn cone even though the inset shows them whole.
 */

type Entities = Record<string, Entity>;
type V3 = [number, number, number];

// ---- The cone and plane in 3D ------------------------------------------------

/** Cone sides make 60° with the horizontal: radius = height × tan 30°. */
const T = Math.tan(Math.PI / 6);
/** Height of each nappe. */
const H = 160;
const R = H * T;
/** Oblique view: depth shifts points left by KX and up by K. */
const K = 0.3;
const KX = -0.45;
const rad = (d: number) => (d * Math.PI) / 180;

interface View {
	cx: number;
	vy: number;
	s: number;
}
const BIG: View = { cx: 200, vy: 225, s: 1 };

/** Scene position of a 3D point (x right, y into the page, z up). */
const S = (v: View, p: V3): [number, number] => [
	v.cx + (p[0] + p[1] * KX) * v.s,
	v.vy - (p[2] + p[1] * K) * v.s
];

/** The plane at tilt θ: z cos θ − x sin θ = c0 (never through the vertex). */
const c0 = (th: number) => 60 * Math.cos(rad(th)) + 10 * Math.sin(rad(th));

/**
 * The cut curve on one nappe (+1 upper, −1 lower) as 3D points, sampled
 * around the axis; only the longest run with |z| ≤ limit is kept.
 */
function cut(th: number, nappe: 1 | -1, limit: number): V3[] {
	const c = Math.cos(rad(th));
	const s = Math.sin(rad(th));
	const k = c0(th);
	const runs: V3[][] = [];
	let cur: V3[] = [];
	const N = 160;
	for (let i = 0; i <= N; i++) {
		const f = (2 * Math.PI * i) / N;
		const den = nappe > 0 ? c / T - Math.cos(f) * s : -c / T - Math.cos(f) * s;
		let ok = den > 1e-6;
		if (ok) {
			const r = k / den;
			const z = (nappe * r) / T;
			if (Math.abs(z) <= limit) cur.push([r * Math.cos(f), r * Math.sin(f), z]);
			else ok = false;
		}
		if (!ok && cur.length) {
			runs.push(cur);
			cur = [];
		}
	}
	if (cur.length) runs.push(cur);
	return runs.sort((a, b) => b.length - a.length)[0] ?? [];
}

const flat = (v: View, pts: V3[]) => pts.flatMap((p) => S(v, p));

/** Ellipse (a rim) at height z, radius r. */
const rim = (v: View, z: number, r: number): V3[] =>
	Array.from({ length: 49 }, (_, i) => {
		const f = (2 * Math.PI * i) / 48;
		return [r * Math.cos(f), r * Math.sin(f), z];
	});

/** The two outline lines from V that just touch the rim at height z. */
function silhouette(id: string, v: View, z: number): Entities {
	const [vx, vy] = S(v, [0, 0, 0]);
	const pts = rim(v, z, R).map((p) => S(v, p));
	const ang = pts.map(([x, y]) => Math.atan2(y - vy, x - vx));
	const lo = pts[ang.indexOf(Math.min(...ang))]!;
	const hi = pts[ang.indexOf(Math.max(...ang))]!;
	return {
		[`${id}1`]: segment(vx, vy, lo[0], lo[1], { width: 2, tone: 'teal' }),
		[`${id}2`]: segment(vx, vy, hi[0], hi[1], { width: 2, tone: 'teal' })
	};
}

/**
 * The double cone: two filled nappes, outlines, rims and the dashed axis.
 * `highlight` draws the side line at the front right (the one a 60° cut
 * runs parallel to) through V.
 */
function cone(id: string, v: View, o: { highlight?: boolean } = {}): Entities {
	const [vx, vyy] = S(v, [0, 0, 0]);
	const nappe = (z: number) => [vx, vyy, ...flat(v, rim(v, z, R))];
	return {
		[`${id}nu`]: polygon(nappe(H), { tone: 'teal', fill: 0.12, width: 0 }),
		[`${id}nl`]: polygon(nappe(-H), { tone: 'teal', fill: 0.12, width: 0 }),
		[`${id}ru`]: polygon(flat(v, rim(v, H, R)), { tone: 'teal', fill: 0.1, width: 2 }),
		[`${id}rl`]: polygon(flat(v, rim(v, -H, R)), { tone: 'teal', fill: 0.1, width: 2 }),
		...silhouette(`${id}su`, v, H),
		...silhouette(`${id}sl`, v, -H),
		...(o.highlight
			? {
					[`${id}g`]: segment(...S(v, [-R, 0, -H]), ...S(v, [R, 0, H]), {
						width: 4,
						tone: 'accent'
					})
				}
			: {}),
		[`${id}ax`]: segment(...S(v, [0, 0, H + 18]), ...S(v, [0, 0, -H - 18]), {
			width: 1.5,
			tone: 'muted',
			dashed: true
		})
	};
}

/** The cutting plane as a translucent parallelogram. */
function plane(id: string, v: View, th: number): Entities {
	const c = Math.cos(rad(th));
	const s = Math.sin(rad(th));
	const k = c0(th);
	const foot: V3 = [-k * s, 0, k * c];
	const P = (u: number, w: number): V3 => [foot[0] + u * c, w, foot[2] + u * s];
	const L = 130;
	const D = 80;
	return {
		[id]: polygon(
			[P(-L, -D), P(L, -D), P(L, D), P(-L, D)].flatMap((p) => S(v, p)),
			{ tone: 'blue', fill: 0.14, width: 1.5 }
		)
	};
}

/** The cut curve(s) on the drawn cone. */
function slices(id: string, v: View, th: number, tone: 'result' | 'unknown' = 'result'): Entities {
	const up = cut(th, 1, H);
	const lo = cut(th, -1, H);
	return {
		[`${id}u`]: polygon(up.length > 1 ? flat(v, up) : [], { open: true, tone, width: 3.5 }),
		[`${id}l`]: polygon(lo.length > 1 ? flat(v, lo) : [], { open: true, tone, width: 3.5 })
	};
}

const curveName = (th: number) =>
	th === 0 ? 'circle' : th < 60 ? 'ellipse' : th === 60 ? 'parabola' : 'hyperbola';

// ---- The flat inset --------------------------------------------------------

/** In-plane coordinates (u along the slope, v across) of a 3D point. */
const inPlane = (th: number, p: V3): [number, number] => [
	p[0] * Math.cos(rad(th)) + p[2] * Math.sin(rad(th)),
	p[1]
];

/** The flat curve fitted into a square inset at (x, y), side `side`. */
function inset(
	th: number,
	x = 490,
	y = 70,
	side = 260,
	o: { symmetry?: boolean; radii?: boolean; asymptotes?: boolean } = {}
): Entities {
	const lim = 3 * H;
	const up = cut(th, 1, lim).map((p) => inPlane(th, p));
	const lo = cut(th, -1, lim).map((p) => inPlane(th, p));
	const all = [...up, ...lo];
	const us = all.map((p) => p[0]);
	const vs = all.map((p) => p[1]);
	const u0 = Math.min(...us);
	const u1 = Math.max(...us);
	const v0 = Math.min(...vs);
	const v1 = Math.max(...vs);
	const span = Math.max(u1 - u0, v1 - v0, 1) * 1.12;
	const uc = (u0 + u1) / 2;
	const vc = (v0 + v1) / 2;
	const F: Frame = {
		x,
		y,
		w: side,
		h: side,
		xmin: uc - span / 2,
		xmax: uc + span / 2,
		ymin: vc - span / 2,
		ymax: vc + span / 2
	};
	const pts = [...up.flat(), ...(lo.length ? [NaN, NaN, ...lo.flat()] : [])];
	const out: Entities = {
		box: rect(x, y, side, side, { tone: 'muted', fill: 0.05, width: 1.5 }),
		flatC: plot(F, pts, { tone: 'result' }),
		flatT: text(x + side / 2, y + side + 22, 'the cut, laid flat', {
			size: 15,
			tone: 'muted',
			bold: false
		})
	};
	if (o.symmetry) {
		out.sym1 = segment(sx(F, uc), y + 8, sx(F, uc), y + side - 8, {
			width: 1.5,
			tone: 'accent',
			dashed: true
		});
		out.sym2 = segment(x + 8, sy(F, vc), x + side - 8, sy(F, vc), {
			width: 1.5,
			tone: 'accent',
			dashed: true
		});
	}
	if (o.radii) {
		const r = (u1 - u0) / 2;
		const cx = sx(F, uc);
		const cy = sy(F, vc);
		out.ctr = dot(cx, cy, { r: 5, tone: 'ink' });
		[90, 210, 330].forEach((d, i) => {
			const ex = sx(F, uc + r * Math.cos(rad(d)));
			const ey = sy(F, vc + r * Math.sin(rad(d)));
			out[`rr${i}`] = segment(cx, cy, ex, ey, { width: 2, tone: 'accent' });
			out[`rt${i}`] = text(
				(cx + ex) / 2 + (i === 0 ? 12 : 0),
				(cy + ey) / 2 + (i === 0 ? 0 : -14),
				'$r$',
				{
					size: 16,
					tone: 'accent'
				}
			);
		});
	}
	if (o.asymptotes && th > 60) {
		const c = Math.cos(rad(th));
		const s = Math.sin(rad(th));
		const k = c0(th);
		const rU = k / (c / T + s);
		const rL = k / (-c / T + s);
		const uU = -rU * c + (rU / T) * s;
		const uL = -rL * c - (rL / T) * s;
		const ucen = (uU + uL) / 2;
		const m = Math.sqrt(T * T * s * s - c * c);
		out.as1 = line(F, m, -m * ucen, { tone: 'muted', dashed: true, width: 2 });
		out.as2 = line(F, -m, m * ucen, { tone: 'muted', dashed: true, width: 2 });
	}
	return out;
}

/** Cone, plane, cut, inset and a caption for tilt θ. */
function sliceScene(
	th: number,
	o: { symmetry?: boolean; radii?: boolean; asymptotes?: boolean; highlight?: boolean } = {}
): Entities {
	return {
		...cone('k', BIG, { highlight: o.highlight }),
		...plane('pl', BIG, th),
		...slices('cut', BIG, th),
		...inset(th, 490, 60, 260, o),
		cap: text(620, 395, `tilt ${th}°: ${curveName(th)}`, { size: 20, tone: 'result' })
	};
}

const deg = (th: number) => `${th}°`;

// ---- Step 1: torch and wall ---------------------------------------------------

/**
 * The beam's base sits on the wall at (632, 235); its apex is at the torch
 * head (x = 170). Lying on its side, the base ellipse is rx tall and ry wide.
 */
const BEAM = (() => {
	const x = 632;
	const y = 235;
	const s = 40;
	const r = 85 / (Math.SQRT2 * Math.cos(Math.PI / 6) * s);
	const { rx, ry } = isoEllipse({ ox: x, oy: y, s }, 0, 0, 0, r);
	return { x, y, r, h: (x - 170) / s, rx, ry };
})();

function torchScene(): Entities {
	return {
		wall: polygon([560, 40, 700, 80, 700, 400, 560, 430], { tone: 'muted', fill: 0.18 }),
		// The light cone: an upright isoCone (base on the wall, apex at the torch)
		// turned 90° about its base centre so it lies on its side.
		beam: isoCone({ ox: BEAM.x, oy: BEAM.y, s: 40 }, BEAM.r, BEAM.h, {
			tone: 'accent',
			turn: 90,
			origin: [BEAM.x, BEAM.y],
			alpha: 0.45
		}),
		torch: rect(60, 215, 90, 40, { tone: 'ink', fill: 0.5 }),
		head: polygon([150, 205, 170, 195, 170, 275, 150, 265], { tone: 'ink', fill: 0.6 }),
		spot: polygon(
			Array.from({ length: 41 }, (_, i) => {
				const f = (2 * Math.PI * i) / 40;
				return [BEAM.x + BEAM.ry * Math.cos(f), BEAM.y + BEAM.rx * Math.sin(f)];
			}).flat(),
			{ open: true, tone: 'unknown', width: 3.5 }
		),
		q: text(BEAM.x, BEAM.y, '?', { size: 30, tone: 'unknown' }),
		t1: text(330, 90, 'straight on: ?', { size: 16, tone: 'unknown', bold: false }),
		t2: text(330, 360, 'tilted a little: ?   tilted more: ?', {
			size: 16,
			tone: 'unknown',
			bold: false,
			w: 360
		})
	};
}

// ---- Step 9: example tiles -------------------------------------------------

function tiles(): Entities {
	const out: Entities = {};
	const names: [string, string][] = [
		['planet orbit', 'ellipse'],
		['thrown ball', 'parabola'],
		['satellite dish', 'parabola'],
		['lampshade light', 'hyperbola'],
		['water ripple', 'circle']
	];
	const curve = (fx: (t: number) => [number, number], n = 40, a = 0, b = 1) =>
		Array.from({ length: n + 1 }, (_, i) => fx(a + ((b - a) * i) / n)).flat();
	names.forEach(([what, kind], i) => {
		const x0 = 26 + i * 152;
		const cx = x0 + 70;
		out[`tile${i}`] = rect(x0, 70, 140, 290, { tone: 'muted', fill: 0.06, width: 1.5 });
		out[`tn${i}`] = text(cx, 300, what, { size: 15, bold: false, w: 136 });
		out[`tk${i}`] = text(cx, 330, kind, { size: 17, tone: 'result', w: 136 });
	});
	// Orbit: ellipse with the Sun at a focus.
	out.orbit = polygon(
		curve((t) => [96 + 55 * Math.cos(2 * Math.PI * t), 180 + 35 * Math.sin(2 * Math.PI * t)]),
		{
			open: true,
			tone: 'result',
			width: 3
		}
	);
	out.sun = dot(96 + 42.4, 180, { r: 9, tone: 'accent' });
	out.planet = dot(96 - 55, 180, { r: 6, tone: 'blue' });
	// Thrown ball.
	out.ball = polygon(
		curve((t) => [248 - 55 + 110 * t, 250 - 440 * t * (1 - t)]),
		{ open: true, tone: 'result', width: 3 }
	);
	out.ballD = dot(248 - 55 + 110 * 0.3, 250 - 440 * 0.21, { r: 7, tone: 'accent' });
	// Satellite dish cross-section with its feed at the focus.
	out.dish = polygon(
		curve((t) => [400 + t, 250 - (t * t) / 30], 40, -50, 50),
		{ open: true, tone: 'result', width: 4 }
	);
	out.feed = dot(400, 250 - 7.5, { r: 6, tone: 'accent' });
	// Lampshade: two hyperbola branches of light on a wall.
	out.lamp1 = polygon(
		curve((t) => [552 + t, 185 - Math.sqrt(400 + 1.2 * t * t)], 40, -55, 55),
		{
			open: true,
			tone: 'result',
			width: 3
		}
	);
	out.lamp2 = polygon(
		curve((t) => [552 + t, 185 + Math.sqrt(400 + 1.2 * t * t)], 40, -55, 55),
		{
			open: true,
			tone: 'result',
			width: 3
		}
	);
	// Ripple.
	out.rip1 = circle(704, 185, 25, { tone: 'result' });
	out.rip2 = circle(704, 185, 50, { tone: 'blue', dashed: true });
	return out;
}

// ---- Recap: four small cones -----------------------------------------------

function fourCones(): Entities {
	const out: Entities = {};
	[0, 30, 60, 75].forEach((th, i) => {
		const v: View = { cx: 105 + i * 197, vy: 200, s: 0.45 };
		Object.assign(out, cone(`c${i}`, v), plane(`p${i}`, v, th), slices(`s${i}`, v, th));
		out[`l${i}`] = text(v.cx, 320, `${th}°: ${curveName(th)}`, { size: 17, tone: 'result' });
	});
	return out;
}

// ---- Step 8: tilt scale bar --------------------------------------------------

/** Bands 0°–90° from x 470 to 770 at y 395 (the step 8 scale). */
function scale(th: number): Entities {
	const X = (d: number) => 470 + (d / 90) * 300;
	return {
		bE: rect(X(0), 380, X(60) - X(0), 16, { tone: 'blue', fill: 0.35, width: 0 }),
		bH: rect(X(60), 380, X(90) - X(60), 16, { tone: 'teal', fill: 0.35, width: 0 }),
		bC: segment(X(0), 372, X(0), 404, { width: 3, tone: 'accent' }),
		bP: segment(X(60), 372, X(60), 404, { width: 3, tone: 'accent' }),
		lE: text(X(30), 418, 'ellipse', { size: 14, bold: false }),
		lH: text(X(75), 418, 'hyperbola', { size: 14, bold: false }),
		lC: text(X(0), 362, 'circle', { size: 14, bold: false }),
		lP: text(X(60), 362, 'parabola', { size: 14, bold: false }),
		mk: dot(X(th), 388, { r: 7, tone: 'result' })
	};
}

const lesson: LessonInput = {
	id: 'conic-sections',
	title: 'Slicing a cone',
	summary:
		'Tilt a flat cut through a cone and four famous curves appear, all decided by one comparison of angles.',
	minutes: 8,
	level: 'intermediate',
	version: 1,
	requires: ['equation-of-a-circle', '3d-shapes-and-nets'],
	metrics: [
		{ key: 'tilt', label: 'Cut tilt' },
		{ key: 'side', label: 'Cone side' },
		{ key: 'curve', label: 'Curve' }
	],
	goals: [
		{ text: 'Build a double cone by spinning a slanted line around an axis', step: 2 },
		{ text: 'Prove that a level slice is a circle', step: 3 },
		{
			text: 'Name the four conic sections and predict which one a slice gives by comparing its tilt with the cone’s side',
			step: 8
		}
	],
	steps: [
		{
			short: 'The question',
			chapter: 'problem',
			title: 'Why does the patch of light change shape?',
			body: [
				'Point a torch straight at a wall: the lit patch is a circle. Tilt the torch and the patch stretches. Tilt more and one side of the patch runs off forever.',
				'Why does tilting change the shape so dramatically? The answer is in the <b>cone</b> of light.'
			],
			changes: ['+ torch', '+ light cone', '+ wall with ? outline'],
			metrics: { tilt: '?', side: '?', curve: '?' },
			scene: { entities: torchScene() }
		},
		{
			short: 'A double cone',
			chapter: 'explore',
			title: 'Spin a slanted line',
			body: [
				'Take an upright line, the <b>axis</b>, and a second straight line that crosses it at a point V, slanting at 60° to the horizontal. Spin the slanted line around the axis.',
				'It sweeps out <b>two cones joined at their tips</b>, one above V and one below. Each cone is called a <b>nappe</b>, and V is the <b>vertex</b>. The cone’s sides all slope at 60°.'
			],
			changes: ['− torch', '+ axis', '+ slanted line', '+ double cone swept out'],
			metrics: { tilt: '?', side: '60°', curve: '?' },
			scene: {
				entities: {
					...cone('k', BIG, { highlight: true }),
					spin: polygon(
						Array.from({ length: 31 }, (_, i) => {
							const f = rad(200 + (140 * i) / 30);
							return S(BIG, [R * 0.75 * Math.cos(f), R * 0.75 * Math.sin(f), H * 0.75]);
						}).flat(),
						{ open: true, tone: 'accent', width: 2.5 }
					),
					spinT: text(BIG.cx + 110, BIG.vy - H * 0.75 + 30, 'spin', {
						size: 16,
						tone: 'accent',
						anchor: 'start'
					}),
					V: dot(BIG.cx, BIG.vy, { r: 6, tone: 'ink' }),
					Vt: text(BIG.cx - 14, BIG.vy, 'V', { size: 18, anchor: 'end' }),
					a60: text(BIG.cx + 60, BIG.vy - 10, '60°', { size: 16, tone: 'accent', anchor: 'start' }),
					info: panel(470, 120, 300, ['upper nappe', 'vertex V', 'lower nappe', 'sides at 60°'], {
						title: 'Double cone'
					})
				}
			}
		},
		{
			short: 'A level cut',
			chapter: 'prove',
			title: 'Why a flat cut makes a circle',
			body: [
				'Cut the cone with a flat, level plane (a flat surface, like a sheet of glass). Every point of the cut is at the same height.',
				'The cone was made by spinning, so at one height, every point of its surface is the <b>same distance from the axis</b>. All points at one distance from a centre: that is exactly a circle.'
			],
			callout: {
				kind: 'concept',
				text: 'The curves you get by slicing a double cone with a plane are called <b>conic sections</b>, or conics.'
			},
			changes: ['+ level cutting plane', '+ cut outline', '+ top-down inset with radii'],
			metrics: { tilt: '0°', side: '60°', curve: 'circle' },
			scene: { entities: sliceScene(0, { radii: true }) }
		},
		{
			short: 'Tilt a little',
			chapter: 'explore',
			title: 'A gentle tilt makes an ellipse',
			body: [
				'Tilt the plane a little: here 30°, still <b>less steep than the cone’s side</b> (60°). The cut still goes all the way round, so it is a closed curve, but now it is stretched.',
				'This curve is an <b>ellipse</b>. It is not any oval: it has two lines of symmetry and a precise shape you will measure with pins and string soon.'
			],
			changes: ['~ plane tilt 0° → 30°', '~ outline becomes ellipse'],
			metrics: { tilt: '30°', side: '60°', curve: 'ellipse' },
			interact: {
				kind: 'slider',
				controls: [{ key: 'th', label: 'Tilt (°)', min: 0, max: 55, step: 1, value: 30 }]
			},
			scene: { entities: {} },
			live: (v) => {
				const th = Number(v.th);
				return {
					scene: { entities: sliceScene(th, { symmetry: th > 0, radii: th === 0 }) },
					metrics: { tilt: deg(th), side: '60°', curve: curveName(th) }
				};
			}
		},
		{
			short: 'The exact match',
			chapter: 'predict',
			title: 'What if the cut is exactly as steep as the side?',
			body: [
				'Keep tilting until the plane is <b>exactly as steep as the cone’s side</b>, 60°. Predict the shape.'
			],
			revealBody: [
				'The curve no longer closes. Its two arms keep spreading as the cone widens, forever. This curve is a <b>parabola</b>.'
			],
			changes: ['~ plane tilt to 60°', '+ highlighted cone side', '~ outline becomes open curve'],
			metrics: { tilt: '60°', side: '60°', curve: '?' },
			predict: {
				question: 'The cut is exactly as steep as the cone’s side. What happens to the curve?',
				choices: [
					{
						text: 'A longer closed oval',
						hint: 'Can the plane ever reach the side it is parallel to?'
					},
					{ text: 'A curve that never closes', correct: true },
					{ text: 'Two separate pieces', hint: 'Does a plane this steep reach the lower cone?' }
				]
			},
			scene: { entities: {} },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: sliceScene(60, { highlight: true }) },
							metrics: { tilt: '60°', side: '60°', curve: 'parabola' }
						}
					: {
							scene: {
								entities: {
									...cone('k', BIG, { highlight: true }),
									...plane('pl', BIG, 60),
									q: text(620, 200, '?', { size: 60, tone: 'unknown' }),
									cap: text(620, 395, 'tilt 60° = side 60°', { size: 20, tone: 'unknown' })
								}
							},
							metrics: { tilt: '60°', side: '60°', curve: '?' }
						}
		},
		{
			short: 'Why it never closes',
			chapter: 'derive',
			title: 'The plane never meets that side',
			body: [
				'Look from the side. The plane runs <b>parallel</b> to one side line of the cone, so the two never meet, however far you go.',
				'To close up, the curve would have to come back round across that side. It never can. So the slice is open. A slightly smaller tilt meets that side far away and closes up: an ellipse. Exactly 60°: parabola.'
			],
			changes: ['+ side-view inset with parallel lines'],
			metrics: { tilt: '60°', side: '60°', curve: 'parabola' },
			scene: {
				entities: {
					...cone('k', BIG, { highlight: true }),
					...plane('pl', BIG, 60),
					...slices('cut', BIG, 60),
					box: rect(470, 50, 300, 300, { tone: 'muted', fill: 0.05, width: 1.5 }),
					sv1: segment(560, 330, 710, 70, { width: 3, tone: 'accent', arrow: 'end' }),
					sv2: segment(710, 330, 560, 70, { width: 2.5, tone: 'teal' }),
					svp: segment(500, 330, 650, 70, { width: 3, tone: 'blue', arrow: 'end' }),
					svV: dot(635, 200, { r: 5, tone: 'ink' }),
					svT1: text(575, 120, 'cut', { size: 16, tone: 'blue', anchor: 'end' }),
					svT2: text(700, 60, 'cone side', { size: 16, tone: 'accent', anchor: 'start' }),
					svT: text(620, 375, 'same distance, forever', { size: 18, tone: 'blue', w: 300 }),
					svH: text(620, 32, 'side view', { size: 15, tone: 'muted', bold: false })
				}
			}
		},
		{
			short: 'Steeper still',
			chapter: 'explore',
			title: 'Cutting both cones: the hyperbola',
			body: [
				'Tilt <b>steeper than the side</b>, here 75°. The plane now cuts through both cones, so the slice has <b>two separate pieces</b>, called branches. This curve is a <b>hyperbola</b>.',
				'Far out, each arm of a hyperbola gets closer and closer to a straight line, called an asymptote.'
			],
			callout: {
				kind: 'warn',
				text: 'A hyperbola is not two parabolas. A parabola’s arms keep bending forever; a hyperbola’s arms get closer and closer to straight lines.'
			},
			changes: ['~ plane tilt to 75°', '~ outline becomes two branches', '+ asymptotes in inset'],
			metrics: { tilt: '75°', side: '60°', curve: 'hyperbola' },
			scene: { entities: sliceScene(75, { asymptotes: true }) }
		},
		{
			short: 'One comparison',
			chapter: 'insight',
			title: 'Compare the cut with the side',
			body: [
				'Everything depends on one comparison: the tilt of the cut against the slope of the cone’s side.',
				'<ul class="takeaways"><li>Level (0°): <b>circle</b>.</li><li>Less steep than the side: <b>ellipse</b>.</li><li>Exactly as steep: <b>parabola</b>.</li><li>Steeper: <b>hyperbola</b>.</li></ul>'
			],
			callout: {
				kind: 'tip',
				text: 'Cuts through the vertex V give a single point, one line or two crossing lines. These are called degenerate conics, the “squashed” cases.'
			},
			changes: ['+ full slider with coloured bands'],
			metrics: { tilt: '30°', side: '60°', curve: 'ellipse' },
			interact: {
				kind: 'slider',
				controls: [{ key: 'th', label: 'Tilt (°)', min: 0, max: 90, step: 1, value: 30 }]
			},
			scene: { entities: {} },
			live: (v) => {
				const raw = Number(v.th);
				const th = Math.abs(raw - 60) <= 1 ? 60 : raw;
				return {
					scene: {
						entities: {
							...cone('k', BIG),
							...plane('pl', BIG, th),
							...slices('cut', BIG, th),
							...inset(th, 520, 40, 220, { asymptotes: true }),
							cap: text(630, 330, `tilt ${th}°: ${curveName(th)}`, { size: 20, tone: 'result' }),
							...scale(th)
						}
					},
					metrics: { tilt: deg(th), side: '60°', curve: curveName(th) }
				};
			}
		},
		{
			short: 'Where they live',
			chapter: 'insight',
			title: 'Conics in the real world',
			body: [
				'Planets travel in ellipses around the Sun. A thrown ball follows a curve very close to a parabola, and satellite dishes are shaped like parabolas. A lampshade throws hyperbola-shaped edges of light onto a wall.',
				'The ancient Greek mathematician Apollonius named the ellipse, parabola and hyperbola over 2000 years ago.'
			],
			changes: ['+ five example tiles', '− cone'],
			metrics: { tilt: '—', side: '—', curve: 'all four' },
			scene: { entities: tiles() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Spinning a slanted line around an axis makes a <b>double cone</b>.</li><li>A level cut gives a <b>circle</b>: every point is the same distance from the axis.</li><li>Less steep than the side: <b>ellipse</b> (closed). Exactly as steep: <b>parabola</b> (open). Steeper: <b>hyperbola</b> (two branches).</li><li>A hyperbola’s arms approach straight lines; a parabola’s do not.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: you can draw a parabola without any cone, using one point and one line.'
			},
			changes: ['− tiles', '+ cone with four labelled slices'],
			metrics: { tilt: '0°, 30°, 60°, 75°', side: '60°', curve: 'all four' },
			scene: { entities: fourCones() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'A flat plane cuts a cone, and the cut is <b>steeper</b> than the cone’s side. The curve is…',
			choices: [
				{ text: 'an ellipse' },
				{ text: 'a hyperbola', correct: true },
				{ text: 'a parabola' }
			],
			explain:
				'Steeper than the side, the plane cuts both halves of the double cone, giving the two branches of a hyperbola.'
		},
		{
			kind: 'choice',
			question:
				'A torch points straight down at the floor and makes a circle of light. You tilt it a little, and the whole patch still lands on the floor. The patch becomes…',
			choices: [
				{ text: 'an ellipse', correct: true },
				{ text: 'a parabola' },
				{ text: 'a hyperbola' }
			],
			explain:
				'A gentle tilt, less steep than the edge of the light cone, makes a closed oval: an ellipse.'
		}
	]
};

export default lesson;
