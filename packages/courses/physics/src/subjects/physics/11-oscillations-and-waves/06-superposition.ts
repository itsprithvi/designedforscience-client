import type { Entity } from '@dfs/engine';
import {
	counter,
	panel,
	plot,
	polygon,
	rect,
	sample,
	segment,
	sx,
	sy,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/11-oscillations-and-waves/06-superposition.md
 * No physics kit yet: ropes and waves are `plot`s on Frames (as in
 * travelling-waves), speakers rects (top view) or trapezoid polygons (side
 * view), listeners counters, paths dashed segments.
 *
 * Pulses (steps 2–3): H cos²(πu/1.6) for |u| < 0.8 m, moving at 1 m/s; pulse 1
 * starts at 1.5 m going right, pulse 2 at 6.5 m going left; they coincide at
 * 4 m at t = 2.5 s (3 + 2 = 5 cm).
 * Two waves (step 4): amplitude of the sum 2 × 2|cos(φ/2)| cm.
 * Sound: 343 Hz, λ = 1.00 m. Hall: 32 units per metre, speakers 3 m apart at
 * y 78, front row 9 m away at y 366; seat y m right of centre is
 * √(81 + (y − 1.5)²) from S₂ and √(81 + (y + 1.5)²) from S₁.
 * Persistent ids: spk1, spk2, row, pt, path1, path2, rope, p1, p2, arr1, arr2.
 */

type Entities = Record<string, Entity>;

const LAM = 1; // m, sound wavelength (343 Hz at 343 m/s)

/** 0.25, 1, 1.5 */
const num = (v: number, d = 2) => String(Number(v.toFixed(d)));
/** One decimal, no "−0.0". */
const one = (v: number) => (Math.abs(v) < 0.05 ? '0.0' : v.toFixed(1));
/** 4.0, 3.46, 2.83, 0 */
const cm2 = (v: number) => {
	if (v < 0.005) return '0';
	const s = v.toFixed(2);
	return s.endsWith('0') ? v.toFixed(1) : s;
};
/** 2.0 × A, 0.08 × A, 0 × A */
const timesA = (a: number) => `${a < 0.005 ? '0' : a >= 0.995 ? a.toFixed(1) : a.toFixed(2)} × A`;

const UNKNOWN = { delta: '?', phi: '?', amp: '?' };

// ── The hall (top view) ─────────────────────────────────────────────────────
const PX = 32; // units per metre
const CX = 400;
const SPY = 78; // speakers
const ROWY = 366; // front row
const S1X = CX - 1.5 * PX; // 352
const S2X = CX + 1.5 * PX; // 448
const seatX = (y: number) => CX + y * PX;

const fromS1 = (y: number) => Math.hypot(9, y + 1.5);
const fromS2 = (y: number) => Math.hypot(9, y - 1.5);
const pathDiff = (y: number) => fromS1(y) - fromS2(y);
const hallAmp = (y: number) => 2 * Math.abs(Math.cos((Math.PI * pathDiff(y)) / LAM));

function hall(): Entities {
	return {
		spk1: rect(S1X - 12, SPY - 10, 24, 20, { tone: 'ink', fill: 0.8, width: 2 }),
		spk2: rect(S2X - 12, SPY - 10, 24, 20, { tone: 'ink', fill: 0.8, width: 2 }),
		s1L: text(S1X - 20, SPY, 'S₁', { size: 16, anchor: 'end' }),
		s2L: text(S2X + 20, SPY, 'S₂', { size: 16, anchor: 'start' }),
		gap: segment(S1X, 50, S2X, 50, { width: 2, arrow: 'both', tone: 'muted' }),
		gapL: text(CX, 32, '3 m apart', { size: 15, tone: 'muted' }),
		row: segment(seatX(-8), ROWY, seatX(8), ROWY, { width: 3, tone: 'muted' }),
		rowL: text(seatX(-8) - 8, ROWY, 'front row', { size: 15, tone: 'muted', anchor: 'end' }),
		depth: segment(720, SPY, 720, ROWY, { width: 2, arrow: 'both', tone: 'muted' }),
		depthL: text(732, (SPY + ROWY) / 2, '9 m', { size: 15, tone: 'muted', anchor: 'start' })
	};
}

/** Listener P at y m right of centre, with dashed paths from both speakers. */
function seat(y: number): Entities {
	const x = seatX(y);
	return {
		path1: segment(S1X, SPY + 10, x, ROWY - 9, { width: 1.5, dashed: true, tone: 'accent' }),
		path2: segment(S2X, SPY + 10, x, ROWY - 9, { width: 1.5, dashed: true, tone: 'blue' }),
		pt: counter(x, ROWY, { r: 9, tone: 'accent' }),
		ptL: text(x + 14, ROWY - 16, 'P', { size: 16, tone: 'accent', anchor: 'start' })
	};
}

/** Step 1: three listeners on the row. */
function listeners(): Entities {
	const e: Entities = {};
	[0, 1.54, 3.22].forEach((y, i) => {
		const tone = i === 1 ? 'unknown' : 'accent';
		e[`l${i}`] = counter(seatX(y), ROWY, { r: 9, tone });
		e[`l${i}L`] = text(seatX(y), ROWY + 26, i === 1 ? 'quiet' : 'loud', { size: 15, tone });
	});
	return e;
}

const lambdaNote = (): Entities => ({
	lam: text(24, 40, '343 Hz, so λ = 1.00 m', { size: 17, anchor: 'start' })
});

// Amplitude strip under the row: 2A|cos(πΔ/λ)| along the whole row.
const FS: Frame = { x: seatX(-8), y: 386, w: 16 * PX, h: 40, xmin: -8, xmax: 8, ymin: 0, ymax: 2 };

function strip(y: number): Entities {
	return {
		strip: plot(FS, sample(FS, hallAmp, 320), { tone: 'result', width: 2 }),
		stripL: text(FS.x - 8, 408, 'amplitude', { size: 15, tone: 'result', anchor: 'end' }),
		pDot: counter(sx(FS, y), sy(FS, hallAmp(y)), { r: 5, tone: 'accent' })
	};
}

function walk(y: number) {
	const d = pathDiff(y);
	const a = hallAmp(y);
	const deg = Math.round(d * 360);
	const word = a >= 1.8 ? 'loud' : a <= 0.4 ? 'quiet' : 'in between';
	return {
		scene: {
			entities: {
				...lambdaNote(),
				...hall(),
				...seat(y),
				...strip(y),
				work: panel(
					24,
					64,
					280,
					[
						`S₁P = ${fromS1(y).toFixed(2)} m, S₂P = ${fromS2(y).toFixed(2)} m`,
						`$\\Delta = ${d.toFixed(2)}$ m $= ${d.toFixed(2)}\\lambda$`,
						`$\\varphi = ${deg}°$`,
						`amplitude $${timesA(a).replace(' × A', '')}A$: ${word}`
					],
					{ title: 'Seat P', size: 15, lineH: 32, highlight: 3 }
				)
			}
		},
		metrics: { delta: `${d.toFixed(2)} m`, phi: `${deg}°`, amp: timesA(a) }
	};
}

// ── Pulses on a rope ────────────────────────────────────────────────────────
const F: Frame = { x: 80, y: 130, w: 640, h: 200, xmin: 0, xmax: 8, ymin: -6, ymax: 6 };
const HALF = 0.8; // m, half-width of a pulse

const bump = (u: number, h: number) =>
	Math.abs(u) < HALF ? h * Math.cos((Math.PI * u) / (2 * HALF)) ** 2 : 0;
const c1 = (t: number) => 1.5 + t;
const c2 = (t: number) => 6.5 - t;

const restLine = (): Entities => ({
	rest: segment(F.x, sy(F, 0), F.x + F.w, sy(F, 0), { dashed: true, width: 1.5, tone: 'muted' })
});

const metres = (): Entities =>
	Object.fromEntries(
		Array.from({ length: 9 }, (_, i) => [
			`m${i}`,
			text(sx(F, i), 350, i === 8 ? '8 m' : `${i}`, { size: 14, tone: 'muted' })
		])
	);

const ropeOf = (fn: (x: number) => number): Entities => ({
	rope: plot(F, sample(F, fn, 320), { tone: 'ink', width: 4 })
});

/** Arrow under (or over) a pulse at centre c, pointing right (+1) or left (−1). */
const pulseArrow = (c: number, dir: number, y: number, tone: 'accent' | 'blue') => {
	const a = sx(F, c - 0.4);
	const b = sx(F, c + 0.4);
	return dir > 0
		? segment(a, y, b, y, { width: 2.5, arrow: 'end', tone })
		: segment(b, y, a, y, { width: 2.5, arrow: 'end', tone });
};

function pulses(t: number) {
	const x1 = c1(t);
	const x2 = c2(t);
	const height = (x: number) => bump(x - x1, 3) + bump(x - x2, 2);
	let peak = 0;
	for (let i = 0; i <= 800; i++) peak = Math.max(peak, height(i / 100));
	const close = Math.abs(x1 - x2) < 0.75;
	const labels: Entities = close
		? {
				pSum: text(
					sx(F, 4),
					sy(F, peak) - 18,
					t === 2.5 ? '3 + 2 = 5 cm' : `they add: ${one(peak)} cm`,
					{
						size: 16,
						tone: 'result'
					}
				)
			}
		: {
				p1: text(sx(F, x1), sy(F, 3) - 18, '3 cm', { size: 16, tone: 'accent' }),
				p2: text(sx(F, x2), sy(F, 2) - 18, '2 cm', { size: 16, tone: 'blue' })
			};
	return {
		scene: {
			entities: {
				clock: text(400, 60, `$t$ = ${num(t)} s`, { size: 22 }),
				...restLine(),
				...ropeOf(height),
				...metres(),
				...labels,
				arr1: pulseArrow(x1, 1, 256, 'accent'),
				arr2: pulseArrow(x2, -1, 278, 'blue')
			}
		},
		metrics: { delta: '?', phi: '?', amp: `${one(peak)} cm` }
	};
}

/** Step 3: +3 cm going right meets −3 cm going left. */
function upDown(revealed: boolean): Entities {
	if (!revealed) {
		const x1 = c1(1.5);
		const x2 = c2(1.5);
		return {
			...restLine(),
			...ropeOf((x) => bump(x - x1, 3) + bump(x - x2, -3)),
			...metres(),
			p1: text(sx(F, x1), sy(F, 3) - 18, '+3 cm', { size: 16, tone: 'accent' }),
			p2: text(sx(F, x2), sy(F, -3) + 22, '−3 cm', { size: 16, tone: 'blue' }),
			arr1: pulseArrow(x1, 1, 256, 'accent'),
			arr2: pulseArrow(x2, -1, 204, 'blue')
		};
	}
	const ghost = (h: number) =>
		plot(
			F,
			sample(F, (x) => bump(x - 4, h), 320),
			{
				tone: h > 0 ? 'accent' : 'blue',
				width: 2,
				dashed: true,
				alpha: 0.35
			}
		);
	const xl = sx(F, 3.25);
	const xr = sx(F, 4.75);
	const y0 = sy(F, 0);
	return {
		...restLine(),
		g1: ghost(3),
		g2: ghost(-3),
		...ropeOf(() => 0),
		...metres(),
		mvDown: segment(xl, y0 + 8, xl, y0 + 38, { width: 2.5, arrow: 'end', tone: 'result' }),
		mvUp: segment(xr, y0 - 8, xr, y0 - 38, { width: 2.5, arrow: 'end', tone: 'result' }),
		mvDownL: text(xl - 10, y0 + 24, 'moving', { size: 15, tone: 'result', anchor: 'end' }),
		mvUpL: text(xr + 10, y0 - 24, 'moving', { size: 15, tone: 'result', anchor: 'start' }),
		flat: text(400, 392, 'flat, but moving', { size: 20, tone: 'result' })
	};
}

// ── Step 4: two whole waves ─────────────────────────────────────────────────
const G = (y: number): Frame => ({
	x: 140,
	y,
	w: 400,
	h: 100,
	xmin: 0,
	xmax: 2,
	ymin: -4.5,
	ymax: 4.5
});
const G1 = G(30);
const G2 = G(150);
const G3 = G(290);
const TWO_PI = 2 * Math.PI;

function twoWaves(phiDeg: number) {
	const p = (phiDeg * Math.PI) / 180;
	const w1 = (x: number) => 2 * Math.sin(TWO_PI * x);
	const w2 = (x: number) => 2 * Math.sin(TWO_PI * x - p);
	const amp = 4 * Math.abs(Math.cos(p / 2));
	const y1 = w1(0.25);
	const y2 = w2(0.25);
	const xs = sx(G1, 0.25);
	const word = phiDeg % 360 === 0 ? 'adds fully' : phiDeg === 180 ? 'cancels' : 'partly adds';
	const y2s = y2 < -0.05 ? `(${one(y2)})` : one(y2);
	const graph = (
		id: string,
		fr: Frame,
		fn: (x: number) => number,
		tone: 'accent' | 'blue' | 'result',
		name: string,
		y: number
	): Entities => ({
		[`${id}Rest`]: segment(fr.x, sy(fr, 0), fr.x + fr.w, sy(fr, 0), {
			dashed: true,
			width: 1,
			tone: 'muted'
		}),
		[id]: plot(fr, sample(fr, fn, 200), { tone, width: 3 }),
		[`${id}L`]: text(fr.x - 12, sy(fr, 0), name, { size: 16, tone, anchor: 'end' }),
		[`${id}Dot`]: counter(xs, sy(fr, y), { r: 6, tone })
	});
	return {
		scene: {
			entities: {
				cut: segment(xs, 24, xs, 396, { width: 1.5, dashed: true, tone: 'muted' }),
				...graph('w1', G1, w1, 'accent', 'wave 1', y1),
				...graph('w2', G2, w2, 'blue', 'wave 2', y2),
				...graph('ws', G3, (x) => w1(x) + w2(x), 'result', 'sum', y1 + y2),
				phiR: text(665, 70, `φ = ${phiDeg}°`, { size: 24 }),
				atR: text(665, 140, 'at the dashed line:', { size: 16 }),
				atV: text(665, 172, `$${one(y1)} + ${y2s} = ${one(y1 + y2)}$ cm`, { size: 18 }),
				ampR: text(665, 240, 'amplitude of the sum:', { size: 16 }),
				ampV: text(665, 272, `${cm2(amp)} cm`, { size: 20, tone: 'result' }),
				wordR: text(665, 340, word, { size: 22, tone: 'result' })
			}
		},
		metrics: { delta: '?', phi: `${phiDeg}°`, amp: `${cm2(amp)} cm` }
	};
}

// ── Step 5: path difference ─────────────────────────────────────────────────
const T1: Frame = { x: 60, y: 80, w: 420, h: 90, xmin: 0, xmax: 3, ymin: -1, ymax: 1 };
const T2: Frame = { ...T1, y: 230 };
const PATH = {
	'0': { d: 0, s2: '3', deg: 0, meet: 'crest meets crest: loud', amp: 2 },
	'0.5': { d: 0.5, s2: '2.5', deg: 180, meet: 'crest meets trough: quiet', amp: 0 },
	'1': { d: 1, s2: '2', deg: 360, meet: 'crest meets crest: loud', amp: 2 }
} as const;
type PathKey = keyof typeof PATH;

const speakerSide = (fr: Frame, d: number) => {
	const x = sx(fr, d);
	const y = sy(fr, 0);
	return polygon([x - 16, y - 8, x, y - 18, x, y + 18, x - 16, y + 8], {
		tone: 'ink',
		fill: 0.8,
		width: 2
	});
};

function paths(key: PathKey) {
	const c = PATH[key];
	const wave2 = (x: number) => Math.cos(TWO_PI * (x - c.d));
	return {
		scene: {
			entities: {
				t1Rest: segment(T1.x, sy(T1, 0), T1.x + T1.w, sy(T1, 0), {
					dashed: true,
					width: 1,
					tone: 'muted'
				}),
				t2Rest: segment(T2.x, sy(T2, 0), T2.x + T2.w, sy(T2, 0), {
					dashed: true,
					width: 1,
					tone: 'muted'
				}),
				spkA: speakerSide(T1, 0),
				spkB: speakerSide(T2, c.d),
				spkAL: text(sx(T1, 0) - 8, sy(T1, 0) - 28, 'S₁', { size: 15 }),
				spkBL: text(sx(T2, c.d) - 8, sy(T2, 0) - 28, 'S₂', { size: 15 }),
				wA: plot(
					T1,
					sample(T1, (x) => Math.cos(TWO_PI * x), 240),
					{ tone: 'accent', width: 3 }
				),
				wB: plot(T2, sample(T2, wave2, 240, c.d, 3), { tone: 'blue', width: 3 }),
				pLine: segment(sx(T1, 3), 62, sx(T1, 3), 338, { width: 1.5, dashed: true, tone: 'muted' }),
				pLineL: text(sx(T1, 3), 46, 'P', { size: 16 }),
				dotA: counter(sx(T1, 3), sy(T1, 1), { r: 6, tone: 'accent' }),
				dotB: counter(sx(T2, 3), sy(T2, wave2(3)), { r: 6, tone: 'blue' }),
				lenA: text(sx(T1, 1.5), 192, 'S₁ to P: 3 m', { size: 16, tone: 'accent' }),
				lenB: text(sx(T2, 1.5), 342, `S₂ to P: ${c.s2} m`, { size: 16, tone: 'blue' }),
				work: panel(
					510,
					60,
					260,
					[
						'$\\lambda = 343 \\div 343 = 1.00$ m',
						`$\\Delta = 3 - ${c.s2} = ${num(c.d)}$ m`,
						`$\\varphi = 2\\pi\\frac{\\Delta}{\\lambda} = ${c.deg}°$`,
						c.meet
					],
					{ title: 'Path → phase', size: 16, lineH: 34, highlight: 3 }
				)
			}
		},
		metrics: { delta: `${num(c.d)} m`, phi: `${c.deg}°`, amp: timesA(c.amp) }
	};
}

// ── Step 6: seat P ──────────────────────────────────────────────────────────
const P6 = 5.25; // m right of centre: 9.75 m from S₂, 11.25 m from S₁

function seatP(revealed: boolean): Entities {
	const x = seatX(P6);
	const at = (x0: number, f: number) => [x0 + (x - x0) * f, SPY + 10 + (ROWY - 9 - SPY - 10) * f];
	const [ax, ay] = at(S1X, 0.4);
	const [bx, by] = at(S2X, 0.6);
	const e: Entities = {
		...lambdaNote(),
		...hall(),
		...seat(P6),
		d1L: text(ax! - 12, ay!, '11.25 m', { size: 15, tone: 'accent', anchor: 'end' }),
		d2L: text(bx! + 12, by!, '9.75 m', { size: 15, tone: 'blue', anchor: 'start' })
	};
	if (revealed)
		e.work = panel(
			24,
			64,
			280,
			[
				'$\\Delta = 11.25 - 9.75 = 1.50$ m',
				'$\\Delta = 1.5\\lambda$: crest meets trough',
				'$\\varphi = 2\\pi \\times 1.5 = 540°$',
				'quiet'
			],
			{ title: 'Seat P', size: 15, lineH: 32, highlight: 3 }
		);
	return e;
}

const lesson: LessonInput = {
	id: 'superposition',
	title: 'Superposition and interference',
	summary:
		'Two speakers play the same note, yet some seats in the hall are strangely quiet. Watch waves pass through each other and add up, and find out how sound plus sound can make silence.',
	level: 'intermediate',
	minutes: 10,
	version: 1,
	requires: ['travelling-waves'],
	metrics: [
		{ key: 'delta', label: 'Path difference Δ' },
		{ key: 'phi', label: 'Phase difference φ' },
		{ key: 'amp', label: 'Biggest height' }
	],
	goals: [
		{
			text: 'See that two pulses pass through each other, and their heights add where they overlap',
			step: 2
		},
		{
			text: 'Explain why an up pulse and a down pulse cancel for an instant without losing energy',
			step: 3
		},
		{ text: 'Find the amplitude of two equal waves added with a phase difference', step: 4 },
		{
			text: 'Turn a path difference into a phase difference: $\\varphi = 2\\pi\\Delta/\\lambda$',
			step: 5
		},
		{
			text: 'Predict loud and quiet places: $\\Delta = n\\lambda$ is loud, $\\Delta = (n + \\tfrac12)\\lambda$ is quiet',
			step: 6
		}
	],
	steps: [
		{
			short: 'Two speakers',
			chapter: 'problem',
			title: 'How can sound plus sound make quiet?',
			body: [
				'At a school function, two loudspeakers 3 m apart play the same steady note. You walk along the front row, 9 m away. The sound is <b>loud, then quiet, then loud again</b>.',
				'Both speakers are on the whole time. How can two sounds together be quieter than one?'
			],
			callout: {
				kind: 'concept',
				text: 'We ignore echoes from the walls, and that sound gets a little weaker with distance. Real halls are messier, but the pattern is real.'
			},
			changes: [
				'+ two speakers, 3 m apart',
				'+ the front row, 9 m away',
				'+ loud and quiet seats',
				'+ the question'
			],
			metrics: UNKNOWN,
			scene: {
				entities: {
					note: text(24, 140, 'Both speakers play the same note.', { size: 17, anchor: 'start' }),
					q: text(24, 172, 'Why is it quiet here?', { size: 20, tone: 'unknown', anchor: 'start' }),
					...hall(),
					...listeners()
				}
			}
		},
		{
			short: 'Two pulses meet',
			chapter: 'explore',
			title: 'Waves pass through each other',
			body: [
				'Two people flick the ends of a long rope at the same moment. A 3 cm bump runs right and a 2 cm bump runs left. Drag the time and watch them meet.',
				'They <b>pass straight through each other</b>. While they overlap, the rope’s height is the two heights added: $3 + 2 = 5$ cm when they are exactly on top of each other. Afterwards each bump carries on, the same size and shape as before.'
			],
			callout: {
				kind: 'concept',
				text: 'This is the <b>principle of superposition</b>: where waves overlap, the total displacement is the sum of the separate displacements, $y = y_1 + y_2$, at every point.'
			},
			changes: ['− the hall', '+ rope with two pulses', '+ time slider'],
			metrics: pulses(0).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 't', label: 'Time (s)', min: 0, max: 5, step: 0.25, value: 0 }]
			},
			scene: pulses(0).scene,
			live: (v) => pulses(Number(v.t))
		},
		{
			short: 'Up meets down',
			chapter: 'predict',
			title: 'An up pulse meets a down pulse',
			body: [
				'Now one bump is 3 cm up and the other is 3 cm down, the same shape. At the moment they are exactly on top of each other, what does the rope look like, and what happens next?'
			],
			revealBody: [
				'<b>The rope is flat for an instant, and then both pulses carry on.</b> At every point, $+y$ and $-y$ add to zero, so there is no shape. But the rope is still moving: the left part is going down and the right part is going up.',
				'A moment later the pulses appear again and move apart, unchanged.'
			],
			callout: {
				kind: 'warn',
				text: 'Cancelling does not destroy energy. When the rope is flat, all the energy is in its motion (kinetic energy) instead of in its stretched shape. Superposition moves energy around; it never deletes it.'
			},
			changes: [
				'~ pulse 2 is now upside down',
				'− time slider',
				'~ (after you answer) the rope at the moment of overlap, with motion arrows'
			],
			metrics: { delta: '?', phi: '?', amp: '3.0 cm' },
			predict: {
				question: 'At the moment they overlap exactly, the rope…',
				choices: [
					{ text: 'is flat for an instant, then both pulses carry on', correct: true },
					{
						text: 'is flat, and the pulses are gone for good',
						hint: 'Flat doesn’t mean still. Every bit of the rope is moving, so the energy is still there and the pulses come back out.'
					},
					{
						text: 'has a 6 cm bump',
						hint: 'The heights have signs: $+3$ and $-3$ add to 0, not 6.'
					},
					{
						text: 'sends both pulses bouncing back',
						hint: 'In the last step the pulses went straight through each other. A down pulse behaves the same way.'
					}
				]
			},
			scene: { entities: upDown(false) },
			live: ({ revealed }) =>
				revealed
					? { scene: { entities: upDown(true) }, metrics: { delta: '?', phi: '?', amp: '0 cm' } }
					: {}
		},
		{
			short: 'Two whole waves',
			chapter: 'explore',
			title: 'Add two waves with a phase difference',
			body: [
				'Two waves of the same wavelength, each 2 cm high, travel on the same rope. Wave 2 is shifted along by a <b>phase difference</b> $\\varphi$, as in the last lesson. The sum is found point by point: add the two heights on each vertical line.',
				'Drag $\\varphi$. At 0° crest meets crest: the sum is 4 cm high, <b>constructive interference</b>. At 180° crest meets trough: the sum is flat, <b>destructive interference</b>. In between, the sum has an amplitude in between.'
			],
			callout: {
				kind: 'tip',
				text: 'Adding two sines gives one sine of the same wavelength, with amplitude $2A\\cos(\\varphi/2)$ (from the trig identity for $\\sin P + \\sin Q$). With $A = 2$ cm: 4.0 cm at 0°, 2.83 cm at 90°, 0 at 180°.'
			},
			changes: ['− rope and pulses', '+ wave 1, wave 2 and their sum', '+ phase slider'],
			metrics: twoWaves(90).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'phi', label: 'Phase difference φ (°)', min: 0, max: 360, step: 30, value: 90 }
				]
			},
			scene: twoWaves(90).scene,
			live: (v) => twoWaves(Number(v.phi))
		},
		{
			short: 'Path difference',
			chapter: 'derive',
			title: 'Why the extra distance matters',
			body: [
				'The speakers are joined to the same amplifier, so they push out crests at the same moments. The note is 343 Hz, so $\\lambda = 343 \\div 343 = 1.00$ m. What matters is how far each wave travels to reach you.',
				'The wave from S₁ travels an extra distance $\\Delta$, the <b>path difference</b>. Every extra wavelength is one more full cycle behind, so $\\varphi = 2\\pi\\frac{\\Delta}{\\lambda}$. Try $\\Delta = 0.5$ m: half a wavelength, 180°, crest meets trough, quiet. Try $\\Delta = 1$ m: a whole cycle behind, so the waves are <b>back in step</b>, loud.'
			],
			callout: {
				kind: 'insight',
				text: 'Loud where $\\Delta = 0, \\lambda, 2\\lambda, \\ldots$ (a whole number of wavelengths, $n\\lambda$). Quiet where $\\Delta = \\tfrac12\\lambda, 1\\tfrac12\\lambda, \\ldots$, that is $(n + \\tfrac12)\\lambda$. This only works because the two speakers play the same frequency and stay in step.'
			},
			changes: [
				'− the three graphs',
				'+ two speakers and their waves to P',
				'+ path → phase working',
				'+ Δ toggle'
			],
			metrics: paths('0.5').metrics,
			interact: {
				kind: 'toggle',
				key: 'd',
				label: 'Path difference Δ',
				value: '0.5',
				options: [
					{ value: '0', label: '0' },
					{ value: '0.5', label: '½λ = 0.5 m' },
					{ value: '1', label: 'λ = 1 m' }
				]
			},
			scene: paths('0.5').scene,
			live: (v) => paths((String(v.d) in PATH ? String(v.d) : '0.5') as PathKey)
		},
		{
			short: 'Back to the hall',
			chapter: 'predict',
			title: 'Loud or quiet at this seat?',
			body: [
				'Back in the hall, with the same 343 Hz note. You sit at P: 9.75 m from S₂ and 11.25 m from S₁. Will it be loud or quiet?'
			],
			revealBody: [
				'<b>Quiet.</b> The path difference is $11.25 - 9.75 = 1.50$ m, one and a half wavelengths. The wave from S₁ arrives one and a half cycles behind, so its crests land on the troughs from S₂, and the two cancel.'
			],
			changes: [
				'− the tracks and panel',
				'+ the hall again, with seat P',
				'+ the two distances',
				'~ (after you answer) + the working'
			],
			metrics: UNKNOWN,
			predict: {
				question: 'At P the note is…',
				choices: [
					{
						text: 'loud: two speakers are always louder than one',
						hint: 'Find the path difference and compare it with λ = 1 m. Does a crest meet a crest, or a trough?'
					},
					{ text: 'quiet', correct: true },
					{
						text: 'loud: 1.5 m is a whole number of metres',
						hint: 'What matters is how many wavelengths: 1.5 m is 1½ wavelengths, so the waves end up opposite.'
					}
				]
			},
			scene: { entities: seatP(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: seatP(true) },
							metrics: { delta: '1.50 m', phi: '540°', amp: timesA(0) }
						}
					: {}
		},
		{
			short: 'Walk the row',
			chapter: 'explore',
			title: 'The pattern of loud and quiet',
			body: [
				'Now walk along the row yourself. Watch the two distances, the path difference and the amplitude.',
				'Straight in front of the middle, both paths are equal: loud. Move right and $\\Delta$ grows steadily: 0.5 m (quiet, at 1.54 m), 1 m (loud, at 3.22 m), 1.5 m (quiet, at 5.25 m)… This pattern of loud and quiet is called an <b>interference pattern</b>.'
			],
			callout: {
				kind: 'insight',
				text: 'Noise-cancelling headphones use destructive interference on purpose: a microphone hears the hum of an aeroplane, and the speaker plays the same wave upside down (180° out of phase), so the two cancel at your ear.'
			},
			changes: ['− the working', '+ amplitude strip under the row', '~ P moves with the slider'],
			metrics: walk(0).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'y', label: 'P from the centre (m)', min: 0, max: 8, step: 0.25, value: 0 }
				]
			},
			scene: walk(0).scene,
			live: (v) => walk(Number(v.y))
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Superposition</b>: where waves overlap, displacements add, $y = y_1 + y_2$. Then each wave carries on unchanged.</li><li>Crest on crest: <b>constructive interference</b>, a bigger wave. Crest on trough: <b>destructive interference</b>, they cancel.</li><li>Two equal waves with phase difference $\\varphi$ add to amplitude $2A\\cos(\\varphi/2)$.</li><li>A path difference $\\Delta$ gives a phase difference $\\varphi = 2\\pi\\Delta/\\lambda$.</li><li>Loud where $\\Delta = n\\lambda$; quiet where $\\Delta = (n + \\tfrac12)\\lambda$. Cancelling moves energy around; it never destroys it.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: two identical waves travelling in opposite directions on a string add up to a wave that doesn’t travel at all: a standing wave.'
			},
			changes: ['− the moving seat', '+ recap card'],
			metrics: walk(0).metrics,
			scene: {
				entities: {
					...hall(),
					...seat(0),
					...strip(0),
					rules: panel(
						24,
						40,
						280,
						[
							'$y = y_1 + y_2$',
							'in phase: they add',
							'antiphase: they cancel',
							'amplitude $2A\\cos(\\varphi/2)$',
							'$\\varphi = 2\\pi\\Delta/\\lambda$',
							'loud: $\\Delta = n\\lambda$',
							'quiet: $\\Delta = (n + \\tfrac12)\\lambda$'
						],
						{ title: 'Rules', size: 15, lineH: 34 }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'Two speakers play the same note in step, with $\\lambda = 0.8$ m. At your seat the path difference is 2.0 m. The note is…',
			choices: [
				{ text: 'loud, because 2.0 m is a whole number of metres' },
				{ text: 'quiet, because 2.0 m is two and a half wavelengths', correct: true },
				{ text: 'loud, because 2.0 m is two wavelengths' },
				{ text: 'the same as from one speaker alone' }
			],
			explain:
				'$2.0 \\div 0.8 = 2.5$ wavelengths. Half a cycle out of step, crest meets trough and the waves cancel.'
		},
		{
			kind: 'number',
			question:
				'On a rope, a pulse 4 cm up meets a pulse 1 cm down of the same shape. When they overlap exactly, how high is the rope there?',
			answer: 3,
			unit: 'cm',
			explain:
				'Superposition: add the displacements, $4 + (-1) = 3$ cm. Afterwards both pulses carry on unchanged.'
		}
	]
};

export default lesson;
