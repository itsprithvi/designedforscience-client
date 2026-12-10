import type { Entity, Tone } from '@dfs/engine';
import {
	angle,
	circle,
	counter,
	panel,
	plot,
	point,
	polygon,
	rect,
	sample,
	segment,
	sx,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/14-optics/08-polarisation.md
 * No physics kit yet: a filter (polariser) is a circle with five parallel
 * axis segments (the middle one a double arrow) turned together with `turn`
 * about its centre; an end-on wiggle symbol is a small circle with
 * double-headed segments; the lamp is a counter (style lamp); beams are
 * segments whose alpha follows the brightness; the rope is an open polygon
 * and the fence two slanted polygons, in an oblique view (depth drawn up and
 * to the right).
 *
 * Angles of filter axes are measured clockwise from vertical, as seen looking
 * along the beam. One filter: 100% → 50%. Malus: 50% × cos²θ (60° → 12.5%).
 * Three filters 0°, 45°, 90°: 12.5%. Brewster for water: tan⁻¹ 1.33 = 53.06°,
 * refracted 36.94°, sum 90°.
 * Stable ids: lamp, f1/fm/f2 (filters, with …a0…a4 axis lines), b0/b1/bm/b2
 * (beams), p0/p1/pm/p2 (percent labels), s0/s1/sm/s2 (end-on symbols).
 */

type Entities = Record<string, Entity>;

const rad = (d: number) => (d * Math.PI) / 180;
const cos2 = (deg: number) => Math.cos(rad(deg)) ** 2;
/** "12.5", "50", "3.3", "0" */
const pct = (v: number) => `${String(Number(v.toFixed(1)))}%`;
/** Light out of the second filter, % of the lamp, for an angle θ between the axes. */
const malus = (th: number) => 50 * cos2(th);

// ── Pieces ──────────────────────────────────────────────────────────────────

/** A polaroid filter seen face-on: axis `deg` clockwise from vertical. */
function filter(
	id: string,
	cx: number,
	cy: number,
	deg: number,
	r = 50,
	tone: Tone = 'blue'
): Entities {
	const out: Entities = {
		[id]: circle(cx, cy, r, { tone, filled: true })
	};
	[-0.6, -0.3, 0, 0.3, 0.6].forEach((f, i) => {
		const o = f * r;
		const h = Math.sqrt(r * r - o * o) * (i === 2 ? 0.92 : 0.85);
		out[`${id}a${i}`] = segment(cx + o, cy - h, cx + o, cy + h, {
			tone,
			width: i === 2 ? 3 : 1.5,
			...(i === 2 ? { arrow: 'both' as const } : {}),
			turn: -deg,
			origin: [cx, cy]
		});
	});
	return out;
}

/** An end-on wiggle symbol: one double arrow per direction (degrees clockwise from vertical). */
function endOn(
	id: string,
	cx: number,
	cy: number,
	dirs: number[],
	r = 24,
	tone: Tone = 'given'
): Entities {
	const out: Entities = { [id]: circle(cx, cy, r, { tone: 'muted' }) };
	const h = r - 5;
	dirs.forEach((d, i) => {
		const ux = Math.sin(rad(d));
		const uy = -Math.cos(rad(d));
		out[`${id}a${i}`] = segment(cx - h * ux, cy - h * uy, cx + h * ux, cy + h * uy, {
			tone,
			width: 2.5,
			arrow: 'both'
		});
	});
	return out;
}

const UNPOL = [0, 45, 90, 135];

/** A beam along y from x1 to x2 with brightness b (% of the lamp, 100 = full). */
function beam(x1: number, x2: number, y: number, b: number, o: { dashed?: boolean } = {}) {
	return segment(x1, y, x2, y, {
		tone: 'given',
		width: 2 + (4 * b) / 100,
		alpha: b <= 0 ? 0 : 0.35 + (0.65 * b) / 100,
		...(o.dashed ? { dashed: true } : {})
	});
}

const lbl = (
	x: number,
	y: number,
	s: string,
	o: { tone?: Tone; size?: number; anchor?: 'start' | 'end' } = {}
) =>
	text(x, y, s, {
		size: o.size ?? 15,
		tone: o.tone ?? 'ink',
		...(o.anchor ? { anchor: o.anchor } : {})
	});

// ── Step 1 ──────────────────────────────────────────────────────────────────
function problemScene(): Entities {
	return {
		phone: rect(60, 120, 90, 190, { tone: 'ink', fill: 0.85 }),
		screen: rect(68, 134, 74, 162, { tone: 'teal', fill: 0.35 }),
		phoneL: lbl(105, 335, 'screen still on', { tone: 'muted' }),
		b0: segment(150, 215, 340, 215, { tone: 'teal', width: 5, alpha: 0.8 }),
		...filter('lens', 400, 215, 90, 60, 'ink'),
		lensL: lbl(400, 300, 'sunglasses, tilted 90°'),
		q: text(570, 205, '?', { size: 44, tone: 'unknown' }),
		qL: lbl(570, 262, 'what reaches your eye?', { tone: 'unknown' })
	};
}

// ── Step 2: rope through a fence ────────────────────────────────────────────
const RY = 250;
const FX = 400;
/** Oblique view: depth z is drawn up and to the right. */
const DZ = [0.6, -0.45] as const;

function board(z0: number, z1: number, y0: number, y1: number) {
	const P = (z: number, y: number) => [FX + DZ[0] * z, y + DZ[1] * z];
	return polygon([...P(z0, y0), ...P(z1, y0), ...P(z1, y1), ...P(z0, y1)], {
		tone: 'muted',
		fill: 0.18,
		width: 2
	});
}

function ropeScene(sideways: boolean): Entities {
	const pts: number[] = [];
	for (let x = 40; x <= 760; x += 5) {
		// node at the fence; three whole waves before it
		const s = 40 * Math.sin((2 * Math.PI * (x - FX)) / 120);
		const after = x > FX;
		if (!sideways) pts.push(x, RY - s);
		else if (after) pts.push(x, RY);
		else pts.push(x + DZ[0] * s, RY + DZ[1] * s);
	}
	return {
		fenceA: board(-110, -14, 160, 360),
		fenceB: board(14, 110, 160, 360),
		rope: polygon(pts, { open: true, width: 4, tone: 'accent' }),
		fenceL: lbl(FX, 418, 'fence with a vertical gap', { tone: 'muted' }),
		...endOn('s0', 200, 70, sideways ? [90] : [0], 24, 'accent'),
		...endOn('s1', 600, 70, sideways ? [] : [0], 24, 'accent'),
		endL: lbl(400, 70, 'seen end-on', { tone: 'muted' }),
		res: text(690, 175, sideways ? 'blocked' : 'passes', {
			size: 22,
			tone: sideways ? 'error' : 'result'
		})
	};
}

// ── Steps 3–5: lamp and filters ─────────────────────────────────────────────
const LX = 60;
const F1 = 240;
const F2 = 470;

function lampAndFirst(y: number): Entities {
	return {
		lamp: counter(LX, y, { r: 24, style: 'lamp', tone: 'given' }),
		b0: beam(86, F1 - 52, y, 100),
		...filter('f1', F1, y, 0),
		f1L: lbl(F1, y + 75, 'filter 1'),
		...endOn('s0', 150, y - 125, UNPOL),
		s0L: lbl(150, y - 80, 'unpolarised', { size: 14, tone: 'muted' }),
		p0: lbl(140, y + 35, '100%')
	};
}

function oneFilter(): Entities {
	return {
		...lampAndFirst(215),
		b1: beam(F1 + 52, 470, 215, 50),
		...endOn('s1', 380, 90, [0]),
		s1L: lbl(380, 135, 'polarised', { size: 14, tone: 'muted' }),
		p1: lbl(380, 250, '50%')
	};
}

function crossed(revealed: boolean) {
	const y = 215;
	const entities: Entities = {
		...lampAndFirst(y),
		b1: beam(F1 + 52, F2 - 52, y, 50),
		...endOn('s1', 355, 90, [0]),
		s1L: lbl(355, 135, 'polarised', { size: 14, tone: 'muted' }),
		p1: lbl(355, 250, '50%'),
		...filter('f2', F2, y, 90),
		f2L: lbl(F2, y + 75, 'filter 2, turned 90°'),
		eye: lbl(700, y, 'your eye', { anchor: 'start' }),
		...endOn('s2', 590, 90, [])
	};
	if (revealed) {
		entities.s2L = lbl(590, 135, '0%: dark', { tone: 'error' });
	} else {
		entities.b2 = beam(F2 + 52, 690, y, 30, { dashed: true });
		entities.q = text(600, y - 30, '?', { size: 30, tone: 'unknown' });
		entities.s2q = text(590, 90, '?', { size: 22, tone: 'unknown' });
	}
	return {
		scene: { entities },
		metrics: { i0: '100%', i1: '50%', theta: '90°', i2: revealed ? '0%' : '?' }
	};
}

const GF: Frame = { x: 460, y: 305, w: 300, h: 90, xmin: 0, xmax: 180, ymin: 0, ymax: 50 };

function turning(th: number) {
	const y = 200;
	const out = malus(th);
	const c = Math.cos(rad(th));
	const ux = Math.sin(rad(th));
	const uy = -Math.cos(rad(th));
	const SC = 560;
	const SY = 85;
	const R = 38;
	const L = R - 6;
	const entities: Entities = {
		...lampAndFirst(y),
		b1: beam(F1 + 52, F2 - 52, y, 50),
		...endOn('s1', 355, SY, [0]),
		s1L: lbl(355, SY + 45, 'polarised', { size: 14, tone: 'muted' }),
		p1: lbl(355, y + 35, '50%'),
		...filter('f2', F2, y, th),
		f2L: lbl(F2, y + 75, `θ = ${th}°`),
		eye: lbl(700, y, 'your eye', { anchor: 'start' }),
		b2: beam(F2 + 52, 690, y, 2 * out),
		p2: lbl(610, y + 35, pct(out), { tone: 'result' }),
		s2: circle(SC, SY, R, { tone: 'muted' }),
		s2g: segment(SC, SY - L, SC, SY + L, { tone: 'given', width: 2, dashed: true }),
		s2x: segment(SC - R * ux, SY - R * uy, SC + R * ux, SY + R * uy, {
			tone: 'blue',
			width: 1.5,
			dashed: true
		}),
		s2L: lbl(SC + R + 10, SY, 'out', { size: 14, tone: 'muted', anchor: 'start' }),
		gT: lbl(610, 290, 'light out of filter 2', { size: 14, tone: 'muted' }),
		gBase: segment(GF.x, GF.y + GF.h, GF.x + GF.w, GF.y + GF.h, { width: 2 }),
		gAxis: segment(GF.x, GF.y, GF.x, GF.y + GF.h, { width: 2 }),
		gCurve: plot(GF, sample(GF, malus, 181), { tone: 'result', width: 2.5 }),
		gDot: point(GF, th, out, { tone: 'result', r: 6 }),
		g0: lbl(GF.x, 413, '0°', { size: 14, tone: 'muted' }),
		g90: lbl(sx(GF, 90), 413, '90°', { size: 14, tone: 'muted' }),
		g180: lbl(GF.x + GF.w, 413, '180°', { size: 14, tone: 'muted' }),
		g50: lbl(GF.x - 14, GF.y, '50%', { size: 14, tone: 'muted', anchor: 'end' })
	};
	if (Math.abs(c) > 0.03) {
		const h = L * Math.abs(c);
		entities.s2c = segment(SC - h * ux, SY - h * uy, SC + h * ux, SY + h * uy, {
			tone: 'result',
			width: 3,
			arrow: 'both'
		});
	}
	return {
		scene: { entities },
		metrics: { i0: '100%', i1: '50%', theta: `${th}°`, i2: pct(out) }
	};
}

// ── Step 6: Malus's law ─────────────────────────────────────────────────────
function malusScene(): Entities {
	const O = [220, 340] as const;
	const E = 150;
	const th = 60;
	const ax = [Math.sin(rad(th)), -Math.cos(rad(th))] as const; // along filter 2's axis
	const ac = [-Math.cos(rad(th)), -Math.sin(rad(th))] as const; // across it
	const along = E * Math.cos(rad(th));
	const across = E * Math.sin(rad(th));
	const F = [O[0] + along * ax[0], O[1] + along * ax[1]] as const;
	const G = [O[0] + across * ac[0], O[1] + across * ac[1]] as const;
	const T = [O[0], O[1] - E] as const;
	return {
		axisLine: segment(
			O[0] - 40 * ax[0],
			O[1] - 40 * ax[1],
			O[0] + 200 * ax[0],
			O[1] + 200 * ax[1],
			{
				tone: 'blue',
				width: 2,
				dashed: true
			}
		),
		axisL: lbl(O[0] + 200 * ax[0], O[1] + 200 * ax[1] - 26, 'axis of filter 2', {
			size: 14,
			tone: 'blue',
			anchor: 'end'
		}),
		gF: segment(F[0], F[1], T[0], T[1], { tone: 'muted', width: 1.5, dashed: true }),
		gG: segment(G[0], G[1], T[0], T[1], { tone: 'muted', width: 1.5, dashed: true }),
		eArrow: segment(O[0], O[1], T[0], T[1], { tone: 'given', width: 4, arrow: 'end' }),
		eL: lbl(T[0] + 12, T[1] - 4, '$E$', { size: 18, tone: 'given', anchor: 'start' }),
		alongA: segment(O[0], O[1], F[0], F[1], { tone: 'result', width: 5, arrow: 'end' }),
		alongL: lbl(F[0] + 12, F[1] + 16, '$E\\cos\\theta$', {
			size: 18,
			tone: 'result',
			anchor: 'start'
		}),
		acrossA: segment(O[0], O[1], G[0], G[1], {
			tone: 'muted',
			width: 3,
			dashed: true,
			arrow: 'end'
		}),
		acrossL: lbl(G[0] - 10, G[1] - 6, '$E\\sin\\theta$', {
			size: 18,
			tone: 'muted',
			anchor: 'end'
		}),
		acrossL2: lbl(G[0] - 10, G[1] + 20, 'blocked', { size: 15, tone: 'muted', anchor: 'end' }),
		th: angle(O[0], O[1], 90 - th, 90, { r: 46, label: 'θ', tone: 'accent' }),
		work: panel(
			450,
			90,
			320,
			[
				'amplitude through: $E\\cos\\theta$',
				'brightness $\\propto$ amplitude²',
				'$I_2 = I_1\\cos^2\\theta$',
				'$\\theta = 60°$: $50\\% \\times 0.25 = 12.5\\%$'
			],
			{ title: 'Malus’s law', size: 17, lineH: 40, highlight: 2 }
		)
	};
}

// ── Step 7: three filters ───────────────────────────────────────────────────
function threeFilters(revealed: boolean) {
	const y = 215;
	const XA = 190;
	const XM = 370;
	const XB = 550;
	const entities: Entities = {
		lamp: counter(LX, y, { r: 24, style: 'lamp', tone: 'given' }),
		b0: beam(86, XA - 52, y, 100),
		...filter('f1', XA, y, 0),
		f1L: lbl(XA, y + 75, 'filter 1'),
		b1: beam(XA + 52, XM - 52, y, 50),
		...filter('fm', XM, y, 45),
		fmL: lbl(XM, y + 75, 'middle, 45°'),
		...filter('f2', XB, y, 90),
		f2L: lbl(XB, y + 75, 'filter 3, 90°'),
		eye: lbl(700, y, 'your eye', { anchor: 'start' }),
		...endOn('s0', 105, 90, UNPOL),
		s0L: lbl(105, 135, 'unpolarised', { size: 14, tone: 'muted' }),
		p0: lbl(112, y + 35, '100%'),
		...endOn('s1', 280, 90, [0]),
		p1: lbl(280, y + 35, '50%')
	};
	if (revealed) {
		Object.assign(entities, {
			bm: beam(XM + 52, XB - 52, y, 25),
			b2: beam(XB + 52, 690, y, 12.5),
			...endOn('sm', 460, 90, [45]),
			pm: lbl(460, y + 35, '25%'),
			...endOn('s2', 640, 90, [90]),
			p2: lbl(640, y + 35, '12.5%', { tone: 'result' })
		});
	} else entities.q = text(460, y - 30, '?', { size: 30, tone: 'unknown' });
	return {
		scene: { entities },
		metrics: { i0: '100%', i1: '50%', theta: '90°', i2: revealed ? '12.5%' : '?' }
	};
}

// ── Step 8: glare off water ─────────────────────────────────────────────────
const N_W = 1.33;
const TB = (Math.atan(N_W) * 180) / Math.PI; // 53.06
const TR = 90 - TB; // 36.94, refracted (tan θB = n makes them add to 90°)

function glare(on: boolean) {
	const P = [260, 320] as const;
	const rf = [Math.sin(rad(TB)), -Math.cos(rad(TB))] as const; // reflected, up-right
	const at = (k: number) => [P[0] + k * rf[0], P[1] + k * rf[1]] as const;
	const sun = [P[0] - 250 * rf[0], P[1] + 250 * rf[1]] as const;
	const lens = at(260);
	const eye = at(380);
	const sr = [Math.sin(rad(TR)), Math.cos(rad(TR))] as const; // refracted, down-right
	const entities: Entities = {
		water: rect(40, P[1], 450, 100, { tone: 'blue', fill: 0.15, width: 0 }),
		surface: segment(40, P[1], 490, P[1], { tone: 'blue', width: 3 }),
		waterL: lbl(130, 400, 'water, n = 1.33', { tone: 'blue' }),
		sun: counter(sun[0], sun[1], { r: 18, tone: 'given' }),
		sunL: lbl(sun[0] + 26, sun[1] - 24, 'Sun', { anchor: 'start' }),
		inRay: segment(sun[0] + 22 * rf[0], sun[1] - 22 * rf[1], P[0], P[1], {
			tone: 'given',
			width: 3,
			arrow: 'end'
		}),
		normal: segment(P[0], P[1] - 130, P[0], P[1] + 90, { tone: 'muted', width: 1.5, dashed: true }),
		outRay: segment(P[0], P[1], ...(on ? at(228) : at(368)), {
			tone: 'given',
			width: 3,
			arrow: on ? undefined : 'end'
		}),
		refr: segment(P[0], P[1], P[0] + 110 * sr[0], P[1] + 110 * sr[1], {
			tone: 'given',
			width: 2,
			alpha: 0.6,
			arrow: 'end'
		}),
		aIn: angle(P[0], P[1], 90, 90 + TB, { r: 46, label: '53°' }),
		aOut: angle(P[0], P[1], 90 - TB, 90, { r: 62, label: '53°' }),
		aRef: angle(P[0], P[1], 270, 270 + TR, { r: 50, label: '37°' }),
		aRight: angle(P[0], P[1], -TB, 90 - TB, { r: 16 }),
		eyeL: lbl(eye[0] + 14, eye[1], 'your eye', { anchor: 'start' }),
		...endOn('s0', 190, 210, UNPOL, 20),
		s0L: lbl(190, 176, 'unpolarised', { size: 14, tone: 'muted' }),
		...endOn('s2', 400, 262, [90], 20),
		s2L: lbl(400, 300, 'glare: side to side', { size: 14, tone: 'muted' }),
		work: panel(
			505,
			230,
			270,
			[
				'$\\tan\\theta_B = n$',
				'water: $\\tan\\theta_B = 1.33$',
				'$\\theta_B = 53°$',
				'reflected ⟂ refracted'
			],
			{ title: 'Brewster’s angle', size: 15, lineH: 32, highlight: 0 }
		)
	};
	if (on) {
		Object.assign(entities, filter('lens', lens[0], lens[1], 0, 30, 'ink'));
		entities.lensL = lbl(lens[0] - 40, lens[1] - 22, 'glare blocked', {
			tone: 'error',
			anchor: 'end'
		});
	}
	return {
		scene: { entities },
		metrics: { i0: '100%', i1: '?', theta: '90°', i2: on ? '0% of the glare' : '100% of the glare' }
	};
}

// ── Step 9: recap ───────────────────────────────────────────────────────────
function recapScene(): Entities {
	const y = 105;
	const out = malus(60);
	return {
		lamp: counter(LX, y, { r: 24, style: 'lamp', tone: 'given' }),
		b0: beam(86, F1 - 47, y, 100),
		...filter('f1', F1, y, 0, 45),
		b1: beam(F1 + 47, F2 - 47, y, 50),
		...filter('f2', F2, y, 60, 45),
		b2: beam(F2 + 47, 690, y, 2 * out),
		p0: lbl(140, y + 32, '100%'),
		p1: lbl(355, y + 32, '50%'),
		p2: lbl(610, y + 32, pct(out), { tone: 'result' }),
		f2L: lbl(F2, y - 64, 'θ = 60°'),
		eye: lbl(700, y, 'your eye', { anchor: 'start' }),
		rules: panel(
			100,
			185,
			600,
			[
				'one filter: unpolarised light → half, polarised',
				'Malus: $I_2 = I_1\\cos^2\\theta$; crossed (90°) → nothing',
				'a filter at 45° between crossed ones: $\\tfrac18$ gets through',
				'glare: polarised along the surface; $\\tan\\theta_B = n$'
			],
			{ title: 'Rules', size: 16, lineH: 40 }
		)
	};
}

const lesson: LessonInput = {
	id: 'polarisation',
	title: 'Polarisation: sunglasses and screens',
	summary:
		'Look at your phone through polaroid sunglasses and tilt your head, and the screen turns black. Find out which way light wiggles, why two filters can block everything, and how a third filter lets light back in.',
	level: 'intermediate',
	minutes: 10,
	version: 1,
	requires: ['electromagnetic-waves'],
	metrics: [
		{ key: 'i0', label: 'Lamp' },
		{ key: 'i1', label: 'After filter 1' },
		{ key: 'theta', label: 'Angle between filters' },
		{ key: 'i2', label: 'Out at the end' }
	],
	goals: [
		{
			text: 'See that a slot passes a transverse wave that wiggles along it and blocks one that wiggles across it',
			step: 2
		},
		{ text: 'Explain why one polaroid filter halves unpolarised light and polarises it', step: 3 },
		{ text: 'Predict that crossed filters let no light through', step: 4 },
		{
			text: 'Prove Malus’s law $I = I_1\\cos^2\\theta$ from the component of the wave along the filter',
			step: 6
		},
		{ text: 'Explain glare and Brewster’s angle, $\\tan\\theta_B = n$', step: 8 }
	],
	steps: [
		{
			short: 'Sunglasses go dark',
			chapter: 'problem',
			title: 'Why does the screen turn black?',
			body: [
				'Put on a pair of polaroid sunglasses and look at your phone. Now tilt your head slowly sideways. At one angle the screen goes <b>completely black</b>, though the phone is still on.',
				'The same glasses make the dazzling glare off a wet road almost disappear. Ordinary dark glasses don’t do either. What is special about these lenses, and about the light from a screen?'
			],
			callout: {
				kind: 'concept',
				text: 'Light is an electromagnetic wave: an electric field that wiggles <b>across</b> the direction the light travels. This lesson is about which way across.'
			},
			changes: [
				'+ phone with a lit screen',
				'+ sunglasses lens, tilted',
				'+ “?” where your eye is'
			],
			metrics: { i0: '100%', i1: '?', theta: '?', i2: '?' },
			scene: { entities: problemScene() }
		},
		{
			short: 'Rope through a slot',
			chapter: 'explore',
			title: 'A rope through a fence',
			body: [
				'Tie a rope to a post, thread it through a gap between two fence boards, and shake the far end. Shake it up and down, along the gap: the wave <b>slips through</b>. Shake it side to side, across the gap: the boards stop the rope moving, and nothing gets through.',
				'A wave whose wiggle stays in one direction is called <b>polarised</b>. The gap only lets through the wiggle along it.'
			],
			callout: {
				kind: 'insight',
				text: 'Only a <b>transverse</b> wave (one that wiggles across its direction of travel) can be polarised. Sound in air is longitudinal: it pushes back and forth along its path, so a slot can’t tell one sound wave from another. Light can be polarised, so light must be transverse.'
			},
			changes: [
				'− phone and lens',
				'+ rope through a fence with a vertical gap',
				'+ end-on wiggle symbols',
				'+ up-and-down / side-to-side toggle'
			],
			metrics: { i0: '100%', i1: '?', theta: '?', i2: '?' },
			interact: {
				kind: 'toggle',
				key: 'shake',
				label: 'Shake',
				value: 'up',
				options: [
					{ value: 'up', label: 'up and down' },
					{ value: 'side', label: 'side to side' }
				]
			},
			scene: { entities: ropeScene(false) },
			live: (v) => ({ scene: { entities: ropeScene(String(v.shake) === 'side') } })
		},
		{
			short: 'One filter',
			chapter: 'insight',
			title: 'A filter for light',
			body: [
				'Light from a lamp or the Sun is <b>unpolarised</b>: its electric field wiggles in every direction across the beam, changing billions of times a second. A polaroid filter is like the fence for light. It has an <b>axis</b>, drawn here as lines, and lets through only the part of each wiggle along it.',
				'Each wiggle can be split into a part along the axis and a part across it. On average over all directions, half the energy is along. So <b>one filter lets through 50%</b>, and the light that comes out is polarised along the filter’s axis. Its colour hasn’t changed, only its wiggle direction.'
			],
			changes: [
				'− rope and fence',
				'+ lamp and filter 1, axis vertical',
				'+ unpolarised and polarised symbols',
				'+ 100% → 50%'
			],
			metrics: { i0: '100%', i1: '50%', theta: '?', i2: '?' },
			scene: { entities: oneFilter() }
		},
		{
			short: 'Two crossed filters',
			chapter: 'predict',
			title: 'Add a second filter, turned 90°',
			body: [
				'Now put a second filter after the first, with its axis turned 90°, across the first one. How much of the lamp’s light comes out of filter 2?'
			],
			revealBody: [
				'<b>None.</b> The light leaving filter 1 wiggles only up and down. Filter 2 lets through only side-to-side wiggles, and this light has no side-to-side part at all. The filters are called <b>crossed</b>, and together they block everything.'
			],
			callout: {
				kind: 'warn',
				text: 'A filter doesn’t block a fixed fraction of whatever arrives. The first one halves unpolarised light. What the second one lets through depends only on the <b>angle between the two axes</b>.'
			},
			changes: [
				'+ filter 2, axis horizontal',
				'+ your eye',
				'~ (after you answer) no light after filter 2'
			],
			metrics: crossed(false).metrics,
			predict: {
				question: 'Out of filter 2 comes…',
				choices: [
					{
						text: '25%: each filter takes away half',
						hint: 'That would be true if each filter took a fixed half. But the light reaching filter 2 already wiggles only one way. Does it have a part along filter 2’s axis?'
					},
					{
						text: '50%: the second filter blocks the same light the first one did',
						hint: 'Filter 2 points the other way. It blocks the up-and-down wiggle that filter 1 let through.'
					},
					{ text: 'none: it is dark', correct: true },
					{
						text: '100%: two filters cancel out',
						hint: 'Filters can only take light away, never add it back.'
					}
				]
			},
			scene: crossed(false).scene,
			live: ({ revealed }) => crossed(revealed === true)
		},
		{
			short: 'Turn the filter',
			chapter: 'explore',
			title: 'Turn the second filter',
			body: [
				'Turn filter 2 and watch the light that comes out. With the axes lined up ($\\theta = 0°$) all of the 50% passes. As you turn, it dims. At 90° it is dark, and turning further brings it back, until at 180° the axes line up again.',
				'This is your sunglasses and your phone. The screen’s light has already passed through a filter inside the phone, so it is polarised. Your sunglasses are filter 2: tilt your head to 90° and the screen goes black.'
			],
			changes: [
				'~ filter 2 turns with the slider',
				'+ the part that passes, in the end-on view',
				'+ graph of light out against angle'
			],
			metrics: turning(60).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'th', label: 'Angle θ of filter 2 (°)', min: 0, max: 180, step: 15, value: 60 }
				]
			},
			scene: turning(60).scene,
			live: (v) => {
				const th = Number(v.th);
				return turning(th >= 0 && th <= 180 ? Math.round(th / 15) * 15 : 60);
			}
		},
		{
			short: 'Malus’s law',
			chapter: 'derive',
			title: 'Why the brightness follows cos²θ',
			body: [
				'Split the wiggle that leaves filter 1 into two parts: one along filter 2’s axis and one across it. The angle between the arrow and the axis is $\\theta$, so the part along the axis has size <b>$E\\cos\\theta$</b>. That part passes; the part across is blocked.',
				'The brightness of a wave grows as its amplitude squared (as the energy of an oscillation does). So the brightness is multiplied by $\\cos^2\\theta$: <b>$I_2 = I_1\\cos^2\\theta$</b>, Malus’s law. At 60°, $\\cos 60° = 0.5$, so a quarter of the 50% passes: 12.5%.'
			],
			changes: ['− the set-up and graph', '+ the wiggle split into two parts', '+ Malus’s law'],
			metrics: { i0: '100%', i1: '50%', theta: '60°', i2: '12.5%' },
			scene: { entities: malusScene() }
		},
		{
			short: 'A third filter',
			chapter: 'predict',
			title: 'Slip a third filter in between',
			body: [
				'Start with crossed filters again: no light gets through. Now slide a third filter <b>between</b> them, with its axis at 45°. What comes out of the last filter?'
			],
			revealBody: [
				'<b>Light gets through again: 12.5%.</b> Filter 1 lets out 50%, wiggling vertically. The middle filter is 45° from that, so it passes $\\cos^2 45° = \\tfrac12$ of it: 25%, now wiggling at 45°. The last filter is 45° from the middle one, so it passes half again: 12.5%. Each filter turns the wiggle a little, so it can reach the horizontal.'
			],
			changes: [
				'− the derivation',
				'+ three filters: 0°, 45°, 90°',
				'~ (after you answer) light through all three'
			],
			metrics: threeFilters(false).metrics,
			predict: {
				question: 'Out of the last filter comes…',
				choices: [
					{
						text: 'nothing: an extra filter can only make it darker',
						hint: 'Each filter lets through the part of the wiggle along its own axis. The middle one turns the wiggle to 45°. Does that have a part along the last filter?'
					},
					{ text: 'some light: 12.5% of the lamp', correct: true },
					{
						text: '25%, the same as at 45°',
						hint: '25% comes out of the middle filter. The last filter is 45° from that, so it takes away another half.'
					},
					{
						text: '50%: the middle filter undoes the crossing',
						hint: 'Every filter passes only $\\cos^2$ of what arrives. Multiply: $50\\% \\times \\cos^2 45° \\times \\cos^2 45°$.'
					}
				]
			},
			scene: threeFilters(false).scene,
			live: ({ revealed }) => threeFilters(revealed === true)
		},
		{
			short: 'Glare off water',
			chapter: 'insight',
			title: 'Why sunglasses stop glare',
			body: [
				'Sunlight reflecting off water, a wet road or a car bonnet comes off <b>mostly wiggling side to side</b>, parallel to the surface. At one angle, Brewster’s angle, the reflected light is completely polarised. For water it is 53°, where $\\tan\\theta_B = 1.33$, the refractive index. There the reflected and refracted rays are exactly 90° apart.',
				'Polaroid sunglasses have their axis <b>vertical</b>. Side-to-side glare is at 90° to it, so it is blocked, while light from everything else gets through at half brightness. Switch the glasses on and off.'
			],
			changes: [
				'− three filters',
				'+ sunlight reflecting off water',
				'+ Brewster’s angle',
				'+ glasses toggle'
			],
			metrics: glare(false).metrics,
			interact: {
				kind: 'toggle',
				key: 'glasses',
				label: 'Sunglasses',
				value: 'off',
				options: [
					{ value: 'off', label: 'glasses off' },
					{ value: 'on', label: 'glasses on' }
				]
			},
			scene: glare(false).scene,
			live: (v) => glare(String(v.glasses) === 'on')
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Light is a transverse wave; the direction its electric field wiggles is its <b>polarisation</b>. Only transverse waves can be polarised.</li><li>Unpolarised light wiggles every way. One polaroid filter passes <b>half</b> and polarises it along its axis.</li><li>A second filter at angle $\\theta$ passes $\\cos^2\\theta$ of that: <b>Malus’s law, $I = I_1\\cos^2\\theta$</b>. Crossed filters (90°) pass nothing.</li><li>A filter between crossed filters turns the wiggle in steps and lets light through.</li><li>Reflected glare is polarised parallel to the surface, completely at Brewster’s angle, $\\tan\\theta_B = n$; vertical-axis sunglasses block it.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: light behaves as a wave in every experiment so far. In quantum physics, it also arrives in tiny lumps.'
			},
			changes: ['− the lake', '+ two filters at 60°', '+ recap card'],
			metrics: { i0: '100%', i1: '50%', theta: '60°', i2: '12.5%' },
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'Unpolarised light passes through two polaroid filters whose axes are 30° apart. What percentage of the original light gets through?',
			answer: 37.5,
			tolerance: 0.1,
			unit: '%',
			explain:
				'The first filter passes 50%; then $50\\% \\times \\cos^2 30° = 50\\% \\times 0.75 = 37.5\\%$.'
		},
		{
			kind: 'choice',
			question: 'Sound waves in air cannot be polarised. Why?',
			choices: [
				{ text: 'They are too slow' },
				{ text: 'They are longitudinal', correct: true },
				{ text: 'Their wavelength is too long' },
				{ text: 'They need a medium' }
			],
			explain:
				'Only transverse waves have a sideways wiggle direction to select; sound wiggles along its direction of travel.'
		},
		{
			kind: 'number',
			question:
				'Light reflects off glass with $n = 1.50$. At what angle of incidence is the reflected light completely polarised, to the nearest degree?',
			answer: 56,
			tolerance: 0.5,
			unit: '°',
			explain: 'Brewster: $\\tan\\theta_B = n = 1.50$, so $\\theta_B = 56°$.'
		}
	]
};

export default lesson;
