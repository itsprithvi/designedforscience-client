import type { Entity } from '@dfs/engine';
import {
	angle,
	arc,
	circle,
	counter,
	panel,
	plot,
	rect,
	segment,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/14-optics/04-huygens-principle.md
 * No physics kit yet: wave crests are plots on scene-unit frames (one per
 * region, so each is clipped to its own water), lines split by NaN breaks.
 * Wavelets are arcs, wavefronts and rays segments. The sea is seen from above.
 * Stable ids: deep, shelf, sand, w1/w2 (crests), ray1/ray2, nrm, angI/angR,
 * read, work.
 *
 * Deep 2.0 m: √(9.8 × 2.0) = 4.43 m/s; shelf 0.5 m: 2.21 m/s (ratio 2).
 * i = 40°: sin r = 0.643/2 = 0.321, r = 18.7°. Depth 0.2 m → 11.7°, 1.0 m → 27.0°.
 * Construction AC = 300: BC = AD = 193, AE = 96. Light: 3.00 → 2.00 × 10⁸ m/s,
 * i = 30° → r = 19.5°.
 */

type Entities = Record<string, Entity>;

const rad = (d: number) => (d * Math.PI) / 180;
const deg = (r: number) => (r * 180) / Math.PI;
/** "18.7", "4.4" */
const num = (v: number, d = 1) => v.toFixed(d);

/** A frame whose data units are scene units, with y measured up from the stage bottom. */
const sceneFrame = (x: number, y: number, w: number, h: number): Frame => ({
	x,
	y,
	w,
	h,
	xmin: x,
	xmax: x + w,
	ymin: 450 - y - h,
	ymax: 450 - y
});
const up = (y: number) => 450 - y;

// ── The sea from above ──────────────────────────────────────────────────────
const X0 = 30;
const XW = 490;
const YT = 40;
const YB = 250; // edge of the shelf
const YS = 400; // start of the sand
const OX = 280; // where the ray meets the shelf
const LAM1 = 44; // drawn wavelength in deep water
const F1 = sceneFrame(X0, YT, XW, YB - YT);
const F2 = sceneFrame(X0, YB, XW, YS - YB);
const G = 9.8;
const V_DEEP = Math.sqrt(G * 2.0);

/** Crest lines in one region: direction of travel at angle a from the normal, spacing lam. */
function crests(a: number, lam: number): number[] {
	const d = [Math.sin(rad(a)), Math.cos(rad(a))];
	const t = [Math.cos(rad(a)), -Math.sin(rad(a))];
	const pts: number[] = [];
	for (let k = -14; k <= 14; k++) {
		const cx = OX + k * lam * d[0]!;
		const cy = YB + k * lam * d[1]!;
		const x1 = cx - 800 * t[0]!;
		const y1 = cy - 800 * t[1]!;
		const x2 = cx + 800 * t[0]!;
		const y2 = cy + 800 * t[1]!;
		pts.push(x1, up(y1), x2, up(y2), x2, NaN);
	}
	return pts;
}

interface SeaOpts {
	i: number;
	r: number;
	/** Wavelength on the far side, drawn units. */
	lam2: number;
	/** Show the crests and ray beyond the boundary. */
	far?: boolean;
	labels?: [string, string, string?];
}

function sea(o: SeaOpts): Entities {
	const far = o.far ?? true;
	const a2 = far ? 1 : 0;
	const d1 = [Math.sin(rad(o.i)), Math.cos(rad(o.i))] as const;
	const d2 = [Math.sin(rad(o.r)), Math.cos(rad(o.r))] as const;
	const e: Entities = {
		deep: rect(X0, YT, XW, YB - YT, { tone: 'blue', fill: 0.12, width: 0 }),
		shelf: rect(X0, YB, XW, YS - YB, { tone: 'teal', fill: 0.15, width: 0 }),
		sand: rect(X0, YS, XW, 30, { tone: 'accent', fill: 0.2, width: 0 }),
		w1: plot(F1, crests(o.i, LAM1), { tone: 'blue', width: 2 }),
		w2: plot(F2, crests(o.r, o.lam2), { tone: 'teal', width: 2, alpha: a2 }),
		nrm: segment(OX, YB - 100, OX, YB + 100, { tone: 'muted', width: 1.5, dashed: true }),
		ray1: segment(OX - 160 * d1[0], YB - 160 * d1[1], OX, YB, { tone: 'accent', width: 3 }),
		ray2: segment(OX, YB, OX + 130 * d2[0], YB + 130 * d2[1], {
			tone: 'accent',
			width: 3,
			arrow: 'end',
			alpha: a2
		}),
		angI: angle(OX, YB, 90, 90 + o.i, { r: 48, tone: 'given' }),
		angIL: text(OX - 62, YB - 16, `i = ${num(o.i, 0)}°`, {
			size: 15,
			tone: 'given',
			anchor: 'end'
		}),
		angR: angle(OX, YB, 270, 270 + Math.max(o.r, 1), { r: 52, tone: 'result', alpha: a2 }),
		angRL: text(OX + 30, YB + 76, `r = ${num(o.r)}°`, {
			size: 15,
			tone: 'result',
			anchor: 'start',
			alpha: a2
		})
	};
	if (o.labels) {
		e.deepL = text(535, 120, o.labels[0], { size: 15, tone: 'blue', anchor: 'start' });
		e.shelfL = text(535, 330, o.labels[1], { size: 15, tone: 'teal', anchor: 'start' });
		if (o.labels[2]) e.sandL = text(535, 415, o.labels[2], { size: 15, anchor: 'start' });
	}
	return e;
}

const BEACH: [string, string, string] = ['deep water, 2.0 m', 'shallow shelf, 0.5 m', 'beach'];

/** Angle of refraction for a shelf of depth d (m), i = 40°. */
function shelf(d: number) {
	const v2 = Math.sqrt(G * d);
	const r = deg(Math.asin((Math.sin(rad(40)) * v2) / V_DEEP));
	return { v2, r, lam2: (LAM1 * v2) / V_DEEP };
}

// ── Step 1: the puzzle ──────────────────────────────────────────────────────
function puzzleScene(): Entities {
	const s = shelf(0.5);
	return {
		...sea({ i: 40, r: s.r, lam2: s.lam2, far: false, labels: BEACH }),
		q: text(300, 330, '?', { size: 40, tone: 'unknown' }),
		read: text(655, 200, 'crests at 40° to the shore', { size: 16 })
	};
}

// ── Step 2: wavefronts and rays ─────────────────────────────────────────────
function frontsScene(): Entities {
	const cx = 180;
	const cy = 225;
	const e: Entities = {
		stone: counter(cx, cy, { r: 6, tone: 'ink' }),
		srcL: text(cx, 415, 'close to the source: circles', { size: 15 }),
		farL: text(620, 415, 'far away: straight lines', { size: 15 }),
		frontL: text(580, 72, 'wavefront', { size: 15, tone: 'blue' }),
		raysL: text(cx + 14, 46, 'rays', { size: 15, tone: 'accent', anchor: 'start' })
	};
	[40, 80, 120, 160].forEach((r, k) => {
		e[`c${k}`] = circle(cx, cy, r, { tone: 'blue' });
	});
	[90, 210, 330].forEach((a, k) => {
		e[`rr${k}`] = segment(cx, cy, cx + 175 * Math.cos(rad(a)), cy - 175 * Math.sin(rad(a)), {
			tone: 'accent',
			width: 2.5,
			arrow: 'end'
		});
	});
	[500, 540, 580, 620, 660, 700].forEach((x, k) => {
		e[`s${k}`] = segment(x, 90, x, 360, { tone: 'blue', width: 2 });
	});
	e.sr0 = segment(470, 150, 760, 150, { tone: 'accent', width: 2.5, arrow: 'end' });
	e.sr1 = segment(470, 300, 760, 300, { tone: 'accent', width: 2.5, arrow: 'end' });
	return e;
}

// ── Step 3: wavelets ────────────────────────────────────────────────────────
const WX = 150; // starting wavefront
const PER_M = 25; // scene units per metre
const SRC = [140, 190, 240, 290, 340];

function waveletScene(t: number) {
	const R = V_DEEP * t * PER_M;
	const show = t > 0 ? 1 : 0;
	const e: Entities = {
		front: segment(WX, 110, WX, 370, { tone: 'blue', width: 2.5, dashed: true }),
		frontL: text(WX, 392, 'wavefront now', { size: 15, tone: 'blue' }),
		next: segment(WX + R, SRC[0]!, WX + R, SRC[SRC.length - 1]!, {
			tone: 'result',
			width: 3,
			alpha: show
		}),
		nextL: text(WX + R + 10, 100, 'new wavefront', {
			size: 15,
			tone: 'result',
			anchor: 'start',
			alpha: show
		}),
		read: text(600, 200, `$t$ = ${num(t, 2)} s: wavelets ${num(V_DEEP * t)} m`, {
			size: 17,
			tone: 'result'
		}),
		read2: text(600, 232, `new wavefront ${num(V_DEEP * t)} m ahead`, {
			size: 17,
			tone: 'result'
		})
	};
	SRC.forEach((y, k) => {
		e[`p${k}`] = counter(WX, y, { r: 5, tone: 'ink' });
		e[`wl${k}`] = arc(WX, y, Math.max(R, 1), -90, 90, { tone: 'blue', alpha: show });
	});
	return {
		scene: { entities: e },
		metrics: { v1: '4.4 m/s', v2: '?', i: '40°', r: '?' }
	};
}

// ── Step 4: a gap in the harbour wall ───────────────────────────────────────
const GAP_X = 300;
const GAP_Y = 225;
const FL = sceneFrame(30, 50, 266, 350);
const FR = sceneFrame(304, 50, 466, 350);

function harbourScene(revealed: boolean): Entities {
	const inc: number[] = [];
	for (let k = 0; k < 6; k++) {
		const x = 60 + 40 * k;
		inc.push(x, up(50), x, up(400), x, NaN);
	}
	const out: number[] = [];
	for (let k = 1; k <= 12; k++) {
		const r = 40 * k;
		for (let j = 0; j <= 36; j++) {
			const a = -Math.PI / 2 + (Math.PI * j) / 36;
			out.push(GAP_X + r * Math.cos(a), up(GAP_Y - r * Math.sin(a)));
		}
		out.push(GAP_X, NaN);
	}
	return {
		wallT: rect(GAP_X - 4, 50, 8, GAP_Y - 20 - 50, { tone: 'ink', fill: 0.85, width: 1 }),
		wallB: rect(GAP_X - 4, GAP_Y + 20, 8, 400 - GAP_Y - 20, { tone: 'ink', fill: 0.85, width: 1 }),
		wallL: text(GAP_X, 34, 'harbour wall', { size: 15 }),
		seaL: text(100, 34, 'open sea', { size: 15, tone: 'blue' }),
		harbL: text(680, 34, 'harbour', { size: 15, tone: 'blue' }),
		w1: plot(FL, inc, { tone: 'blue', width: 2 }),
		w2: plot(FR, out, { tone: 'blue', width: 2, alpha: revealed ? 1 : 0 }),
		q: text(540, GAP_Y, '?', { size: 40, tone: 'unknown', alpha: revealed ? 0 : 1 })
	};
}

// ── Step 5: reflection ──────────────────────────────────────────────────────
const AC = 300;

function reflectScene(): Entities {
	const s = Math.sin(rad(40));
	const c = Math.cos(rad(40));
	const A = [80, 360] as const;
	const C = [A[0] + AC, A[1]] as const;
	const B = [A[0] + AC * c * c, A[1] - AC * s * c] as const;
	const D = [A[0] + AC * s * s, A[1] - AC * s * c] as const;
	const bc = AC * s;
	return {
		wall: segment(40, 360, 440, 360, { tone: 'ink', width: 5 }),
		wallL: text(240, 384, 'wall', { size: 15 }),
		AB: segment(A[0], A[1], B[0], B[1], { tone: 'given', width: 3 }),
		BC: segment(B[0] - 60 * s, B[1] - 60 * c, C[0], C[1], {
			tone: 'accent',
			width: 2.5,
			arrow: 'end'
		}),
		wav: arc(A[0], A[1], bc, 20, 80, { tone: 'blue', dashed: true }),
		CD: segment(C[0], C[1], D[0], D[1], { tone: 'result', width: 3 }),
		AD: segment(A[0], A[1], D[0], D[1], { tone: 'accent', width: 2.5, arrow: 'end' }),
		pA: counter(A[0], A[1], { r: 5, tone: 'ink' }),
		pB: counter(B[0], B[1], { r: 5, tone: 'ink' }),
		pC: counter(C[0], C[1], { r: 5, tone: 'ink' }),
		pD: counter(D[0], D[1], { r: 5, tone: 'ink' }),
		lA: text(A[0] - 14, A[1] - 14, 'A', { size: 16 }),
		lB: text(B[0] + 16, B[1] - 6, 'B', { size: 16 }),
		lC: text(C[0] + 14, C[1] - 14, 'C', { size: 16 }),
		lD: text(D[0] - 16, D[1] - 6, 'D', { size: 16 }),
		angI: angle(A[0], A[1], 0, 40, { r: 50, tone: 'given' }),
		angIL: text(A[0] + 66, A[1] - 18, 'i', { size: 16, tone: 'given' }),
		angR: angle(C[0], C[1], 140, 180, { r: 50, tone: 'result' }),
		angRL: text(C[0] - 66, C[1] - 18, 'r', { size: 16, tone: 'result' }),
		rB: angle(B[0], B[1], 220, 310, { r: 14, tone: 'muted' }),
		rD: angle(D[0], D[1], 230, 320, { r: 14, tone: 'muted' }),
		work: panel(
			470,
			60,
			310,
			[
				'Same time: $BC = AD = vt$',
				'$AC$ is shared',
				'Right angles at B and D',
				'So ABC and CDA match',
				'$i = r$'
			],
			{ title: 'Reflection', highlight: 4, size: 16 }
		)
	};
}

// ── Step 6: refraction ──────────────────────────────────────────────────────
function refractScene(): Entities {
	const s = Math.sin(rad(40));
	const c = Math.cos(rad(40));
	const r = deg(Math.asin(s / 2));
	const A = [100, 250] as const;
	const C = [A[0] + AC, A[1]] as const;
	const B = [A[0] + AC * c * c, A[1] - AC * s * c] as const;
	const ae = (AC * s) / 2; // v₂t, half of v₁t
	const E = [A[0] + ae * Math.sin(rad(r)), A[1] + ae * Math.cos(rad(r))] as const;
	const cE = deg(Math.atan2(-(E[1] - C[1]), E[0] - C[0])) + 360; // ≈ 198.7°
	const eA = deg(Math.atan2(-(A[1] - E[1]), A[0] - E[0])); // ≈ 108.7°
	return {
		deep: rect(40, 40, 400, 210, { tone: 'blue', fill: 0.12, width: 0 }),
		shelf: rect(40, 250, 400, 170, { tone: 'teal', fill: 0.15, width: 0 }),
		edge: segment(40, 250, 440, 250, { tone: 'ink', width: 2 }),
		deepL: text(55, 60, 'deep: 4.4 m/s', { size: 15, tone: 'blue', anchor: 'start' }),
		shelfL: text(55, 405, 'shallow: 2.2 m/s', { size: 15, tone: 'teal', anchor: 'start' }),
		AB: segment(A[0], A[1], B[0], B[1], { tone: 'given', width: 3 }),
		BC: segment(B[0], B[1], C[0], C[1], { tone: 'accent', width: 2.5, arrow: 'end' }),
		wav: arc(A[0], A[1], ae, -100, -10, { tone: 'teal', dashed: true }),
		CE: segment(C[0], C[1], E[0], E[1], { tone: 'result', width: 3 }),
		AE: segment(A[0], A[1], E[0], E[1], { tone: 'accent', width: 2.5, arrow: 'end' }),
		pA: counter(A[0], A[1], { r: 5, tone: 'ink' }),
		pB: counter(B[0], B[1], { r: 5, tone: 'ink' }),
		pC: counter(C[0], C[1], { r: 5, tone: 'ink' }),
		pE: counter(E[0], E[1], { r: 5, tone: 'ink' }),
		lA: text(A[0] - 14, A[1] + 18, 'A', { size: 16 }),
		lB: text(B[0] + 14, B[1] - 10, 'B', { size: 16 }),
		lC: text(C[0] + 14, C[1] + 18, 'C', { size: 16 }),
		lE: text(E[0] - 16, E[1] + 12, 'E', { size: 16 }),
		angI: angle(A[0], A[1], 0, 40, { r: 46, tone: 'given' }),
		angIL: text(A[0] + 76, A[1] - 18, 'i = 40°', { size: 15, tone: 'given', anchor: 'start' }),
		angR: angle(C[0], C[1], 180, cE, { r: 90, tone: 'result' }),
		angRL: text(C[0] - 104, C[1] + 16, 'r', { size: 16, tone: 'result' }),
		rB: angle(B[0], B[1], 220, 310, { r: 14, tone: 'muted' }),
		rE: angle(E[0], E[1], eA - 90, eA, { r: 14, tone: 'muted' }),
		work: panel(
			460,
			40,
			320,
			[
				'$\\sin i = \\dfrac{BC}{AC} = \\dfrac{v_1 t}{AC}$',
				'$\\sin r = \\dfrac{AE}{AC} = \\dfrac{v_2 t}{AC}$',
				'$\\dfrac{\\sin i}{\\sin r} = \\dfrac{v_1}{v_2}$',
				'$\\dfrac{4.4}{2.2} = 2$, so $r = 18.7^\\circ$'
			],
			{ title: 'Refraction', highlight: 2 }
		)
	};
}

// ── Step 7: shallower and shallower ─────────────────────────────────────────
function depthScene(d: number) {
	const s = shelf(d);
	return {
		scene: {
			entities: {
				...sea({
					i: 40,
					r: s.r,
					lam2: s.lam2,
					labels: ['deep water, 2.0 m', `shelf, ${num(d)} m`, 'beach']
				}),
				read: text(655, 200, `shelf ${num(d)} m deep:`, { size: 16, tone: 'result' }),
				read2: text(655, 230, `$v_2$ = ${num(s.v2)} m/s, $r$ = ${num(s.r)}°`, {
					size: 16,
					tone: 'result'
				})
			}
		},
		metrics: { v1: '4.4 m/s', v2: `${num(s.v2)} m/s`, i: '40°', r: `${num(s.r)}°` }
	};
}

// ── Step 8: light into glass ────────────────────────────────────────────────
function glassScene(revealed: boolean) {
	const r = deg(Math.asin((0.5 * 2) / 3));
	return {
		scene: {
			entities: {
				...sea({
					i: 30,
					r,
					lam2: (LAM1 * 2) / 3,
					far: revealed,
					labels: ['air: $3.00 \\times 10^8$ m/s', 'glass: $2.00 \\times 10^8$ m/s']
				}),
				q: text(380, 330, 'r = ?', { size: 26, tone: 'unknown', alpha: revealed ? 0 : 1 })
			}
		},
		metrics: {
			v1: '3.00 × 10⁸ m/s',
			v2: '2.00 × 10⁸ m/s',
			i: '30°',
			r: revealed ? `${num(r)}°` : '?'
		}
	};
}

function recapScene(): Entities {
	const s = shelf(0.5);
	return {
		...sea({ i: 40, r: s.r, lam2: s.lam2 }),
		work: panel(
			535,
			100,
			245,
			[
				'Each point → wavelet',
				'New front touches all',
				'Reflection: $i = r$',
				'$\\dfrac{\\sin i}{\\sin r} = \\dfrac{v_1}{v_2}$'
			],
			{ title: 'Huygens’ principle', highlight: 3, size: 17 }
		)
	};
}

const lesson: LessonInput = {
	id: 'huygens-principle',
	title: 'Huygens’ principle: every point is a source',
	summary:
		'Out at sea the waves roll in at an angle, yet they reach Marina Beach almost parallel to the sand. One simple idea, that every point on a wave starts a new little wave, explains it, and proves the laws of reflection and refraction too.',
	level: 'intermediate',
	minutes: 10,
	version: 1,
	requires: ['refraction', 'travelling-waves'],
	metrics: [
		{ key: 'v1', label: 'Speed before' },
		{ key: 'v2', label: 'Speed after' },
		{ key: 'i', label: 'Incidence' },
		{ key: 'r', label: 'Refraction' }
	],
	goals: [
		{ text: 'Describe a wave by its wavefronts, with rays at right angles to them', step: 2 },
		{ text: 'Use Huygens’ principle to find where a wavefront will be next', step: 3 },
		{ text: 'Prove the law of reflection, $i = r$, with wavelets', step: 5 },
		{
			text: 'Prove Snell’s law, $\\frac{\\sin i}{\\sin r} = \\frac{v_1}{v_2}$, with wavelets',
			step: 6
		}
	],
	steps: [
		{
			short: 'Waves at the beach',
			chapter: 'problem',
			title: 'Why do the waves arrive parallel to the shore?',
			body: [
				'Far out at sea, the waves off Marina Beach roll in at an angle, here 40° to the shore. Yet when they break on the sand they run almost <b>parallel to the shore</b>, whichever way the wind blew them.',
				'Near the shore the water gets shallower, and waves move more slowly in shallow water. <b>How does slowing down turn a wave round, and by exactly how much?</b>'
			],
			changes: ['+ deep water, shallow shelf, beach', '+ wave crests at 40°', '+ “?” on the shelf'],
			metrics: { v1: '?', v2: '?', i: '40°', r: '?' },
			scene: { entities: puzzleScene() }
		},
		{
			short: 'Wavefronts and rays',
			chapter: 'insight',
			title: 'Wavefronts and rays',
			body: [
				'Join up all the points of a wave that are doing the same thing at the same moment, for example the top of every crest, and you get a <b>wavefront</b>. Ripples from a stone have circular wavefronts. Far from the stone, a small piece of a huge circle looks straight.',
				'A <b>ray</b> is the direction the wave travels. It is always at <b>right angles</b> to the wavefronts. The rays you drew for light in earlier lessons are these.'
			],
			callout: {
				kind: 'concept',
				text: 'Sunlight reaching Earth has straight (plane) wavefronts: the Sun is so far away that its circles are enormous.'
			},
			changes: [
				'− the beach',
				'+ circular wavefronts from a stone',
				'+ straight wavefronts far away',
				'+ rays at right angles'
			],
			metrics: { v1: '?', v2: '?', i: '40°', r: '?' },
			scene: { entities: frontsScene() }
		},
		{
			short: 'Huygens’ wavelets',
			chapter: 'explore',
			title: 'Every point starts a new wave',
			body: [
				'In 1678 Christiaan Huygens had an idea: treat <b>every point on a wavefront as a tiny source</b>. Each sends out a little wave, a <b>wavelet</b>, at the wave’s speed. Slide the time.',
				'After a time $t$ each wavelet has grown to radius $vt$. The line that touches the front of all of them is the <b>new wavefront</b>. Here the deep-water waves move at 4.4 m/s, so in 0.5 s the front moves 2.2 m ahead.'
			],
			callout: {
				kind: 'insight',
				text: 'This is <b>Huygens’ principle</b>. It needs only the wave speed, and it works for water, sound and light.'
			},
			changes: [
				'− the stone and the circles',
				'+ one wavefront with five sources on it',
				'+ time slider'
			],
			metrics: waveletScene(0.5).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 't', label: 'Time $t$ (s)', min: 0, max: 1, step: 0.25, value: 0.5 }]
			},
			scene: waveletScene(0.5).scene,
			live: (v) => waveletScene(Number(v.t))
		},
		{
			short: 'A gap in the wall',
			chapter: 'predict',
			title: 'What comes through the gap?',
			body: [
				'Straight sea waves arrive at a harbour wall with a narrow gap, about as wide as the distance between two crests. What does the water look like behind the wall?'
			],
			revealBody: [
				'Only the few points in the gap get through, and each one sends out wavelets. Together they make <b>half-circles</b> that spread into the “shadow” behind the wall. This spreading is called <b>diffraction</b>, and two such gaps are the key to the next lesson.'
			],
			callout: {
				kind: 'warn',
				text: 'Rays alone predict a straight strip as wide as the gap. Real waves spread out from a narrow gap. Light does too, but its waves are so short that you only notice with very narrow slits.'
			},
			changes: [
				'− wavelets',
				'+ a harbour wall with a gap',
				'~ (after you answer) half-circles spread from the gap'
			],
			metrics: { v1: '4.4 m/s', v2: '?', i: '40°', r: '?' },
			predict: {
				question: 'Behind the wall you see…',
				choices: [
					{
						text: 'a straight strip of waves, as wide as the gap',
						hint: 'That is what straight rays would do. But each point in the gap is a source of wavelets, and wavelets spread in all forward directions.'
					},
					{ text: 'waves spreading out in half-circles', correct: true },
					{
						text: 'almost nothing: the gap is too narrow for waves',
						hint: 'The water in the gap still moves up and down, so it starts wavelets of its own.'
					}
				]
			},
			scene: { entities: harbourScene(false) },
			live: ({ revealed }) => ({ scene: { entities: harbourScene(revealed === true) } })
		},
		{
			short: 'Reflection',
			chapter: 'derive',
			title: 'Why the angles match',
			body: [
				'A straight wavefront AB meets a wall at an angle. End A touches first. While end B travels the distance $BC = vt$ to the wall, the wavelet from A also grows to radius $vt$, back into the same water.',
				'The reflected wavefront is the line from C that touches that wavelet, at D. The two right-angled triangles ABC and CDA have the same long side AC and equal short sides, so they match. So <b>$i = r$</b>: the law of reflection, proved.'
			],
			changes: [
				'− the harbour',
				'+ a wavefront meeting a wall',
				'+ the wavelet from A, and the matching triangles'
			],
			metrics: { v1: '4.4 m/s', v2: '?', i: '40°', r: '?' },
			scene: { entities: reflectScene() }
		},
		{
			short: 'Refraction',
			chapter: 'derive',
			title: 'Slower water, shorter wavelets',
			body: [
				'Now the wavefront crosses into shallow water. While B covers $BC = v_1 t$ in the deep water, the wavelet from A grows only $AE = v_2 t$ in the slow water. The new wavefront CE is <b>tilted round</b>, closer to the edge of the shelf.',
				'Both triangles share AC, so $\\sin i = \\frac{v_1 t}{AC}$ and $\\sin r = \\frac{v_2 t}{AC}$. Divide: <b>$\\frac{\\sin i}{\\sin r} = \\frac{v_1}{v_2}$</b>. For light, $v = \\frac{c}{n}$, which turns this into Snell’s law, $n_1 \\sin i = n_2 \\sin r$.'
			],
			callout: {
				kind: 'insight',
				text: 'Nothing pulls the wave round. The end that reaches the slow water first falls behind, and the whole wavefront swings.'
			},
			changes: [
				'− the wall',
				'+ the shelf: deep, then shallow',
				'+ the shorter wavelet from A, and the working'
			],
			metrics: { v1: '4.4 m/s', v2: '2.2 m/s', i: '40°', r: '18.7°' },
			scene: { entities: refractScene() }
		},
		{
			short: 'Shallower and shallower',
			chapter: 'explore',
			title: 'Make the shelf shallower',
			body: [
				'Slide the depth of the shelf. The shallower it is, the slower the waves, and the more the crests swing round to lie <b>along the shore</b>. At 2.0 m nothing changes, so there is no bend.',
				'This is the answer to the puzzle. As a wave runs up a beach, the water gets ever shallower, so its crests turn until they run almost parallel to the sand.'
			],
			callout: {
				kind: 'warn',
				text: 'The crests get closer together on the shelf, but they arrive just as often as before: the frequency never changes, only the wavelength. Light in glass also keeps its frequency, so it keeps its colour.'
			},
			changes: ['− the construction', '+ crests on both sides', '+ depth slider'],
			metrics: depthScene(0.5).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'd', label: 'Depth of the shelf (m)', min: 0.2, max: 2, step: 0.1, value: 0.5 }
				]
			},
			scene: depthScene(0.5).scene,
			live: (v) => depthScene(Number(v.d))
		},
		{
			short: 'Into glass',
			chapter: 'technique',
			title: 'Light into glass',
			body: [
				'Light travels at $3.00 \\times 10^8$ m/s in air and $2.00 \\times 10^8$ m/s in glass. A beam meets a glass block at $i = 30°$. What is the angle of refraction, in degrees?'
			],
			revealBody: [
				'$\\sin r = \\sin 30° \\times \\frac{v_2}{v_1} = 0.5 \\times \\frac{2.00}{3.00} = 0.333$, so $r = 19.5°$. The same rule as the sea waves, with light’s speeds.'
			],
			changes: [
				'− slider',
				'+ air and glass',
				'~ (after you answer) the crests and ray in the glass'
			],
			metrics: glassScene(false).metrics,
			interact: {
				kind: 'input',
				prompt: 'Angle of refraction r = … °',
				answer: 19.5,
				tolerance: 0.3,
				hints: [
					{
						values: [48.6, 49],
						text: 'The ratio is upside down. Light slows down in glass, so it bends towards the normal and $r$ is smaller than $i$.'
					},
					{
						values: [20],
						text: 'The sines are in the ratio $\\frac{v_1}{v_2}$, not the angles. Work out $\\sin r$ first.'
					}
				],
				otherHint:
					'Use $\\frac{\\sin i}{\\sin r} = \\frac{v_1}{v_2}$: $\\sin r = \\sin 30° \\times \\frac{2.00}{3.00}$.'
			},
			scene: glassScene(false).scene,
			live: ({ revealed }) => glassScene(revealed === true)
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A <b>wavefront</b> joins points that are in step; <b>rays</b> are at right angles to it.</li><li><b>Huygens’ principle:</b> every point on a wavefront sends out wavelets at the wave speed; the new wavefront touches them all.</li><li>Wavelets prove <b>$i = r$</b> for reflection and <b>$\\frac{\\sin i}{\\sin r} = \\frac{v_1}{v_2}$</b> for refraction.</li><li>Slowing down turns the wavefront; the frequency stays the same and the wavelength shrinks.</li><li>Waves spread out from a narrow gap: <b>diffraction</b>.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: send light through two narrow slits. Their wavelets overlap and paint stripes on the wall.'
			},
			changes: ['− air and glass', '+ the beach again', '+ recap card'],
			metrics: { v1: '4.4 m/s', v2: '2.2 m/s', i: '40°', r: '18.7°' },
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Sea waves run from deep water onto a shallow shelf and slow down. Which is true?',
			choices: [
				{ text: 'The frequency drops and the wavelength stays the same' },
				{ text: 'The frequency stays the same and the wavelength gets shorter', correct: true },
				{ text: 'Both the frequency and the wavelength get bigger' },
				{ text: 'The frequency rises and the wavelength gets shorter' }
			],
			explain:
				'The source sets the frequency, so it cannot change. With $v = f\\lambda$, a slower wave must have a shorter wavelength.'
		},
		{
			kind: 'number',
			question:
				'Light goes from air ($3.0 \\times 10^8$ m/s) into water ($2.25 \\times 10^8$ m/s), meeting the surface at $i = 30°$. Angle of refraction, to the nearest degree?',
			answer: 22,
			tolerance: 0.5,
			unit: '°',
			explain:
				'$\\sin r = \\sin 30° \\times \\frac{2.25}{3.0} = 0.5 \\times 0.75 = 0.375$, so $r = 22°$.'
		},
		{
			kind: 'choice',
			question: 'In Huygens’ picture, the rays of a wave are…',
			choices: [
				{ text: 'along the wavefronts' },
				{ text: 'at right angles to the wavefronts', correct: true },
				{ text: 'the gaps between wavelets' },
				{ text: 'always parallel to the surface' }
			],
			explain:
				'Rays show the direction the wave travels, which is at right angles to the wavefront.'
		}
	]
};

export default lesson;
