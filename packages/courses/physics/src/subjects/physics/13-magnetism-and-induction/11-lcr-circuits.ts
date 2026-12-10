import type { Entity, Tone } from '@dfs/engine';
import {
	arc,
	axes,
	circle,
	panel,
	plot,
	point,
	polygon,
	rect,
	sample,
	segment,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/13-magnetism-and-induction/11-lcr-circuits.md
 * No physics kit yet: circuits are drawn from math-2d pieces, as in
 * series-and-parallel. Wires are segments that stop at each symbol; a
 * resistor is an outline box, a coil an open polygon of four loops, a
 * capacitor two plates (with a diagonal arrow when variable), the AC supply
 * a circle with "~", meters circles with "V" or "A". Phasors are segment
 * arrows from one point.
 * Stable ids: w<i> (wire pieces), res*, coil, cap*, src*, vm<i>*, amm*.
 *
 * Lab circuit: L = 0.10 H, C = 10 μF, 10 V rms. X_L = 0.1ω, X_C = 1/(10⁻⁵ω).
 * ω₀ = 1000 rad/s (159 Hz), X_L = X_C = 100 Ω. Step 6: R = 200 Ω, ω = 2000:
 * Z = 250 Ω, I = 40 mA, V_R = 8 V, V_L = 8 V, V_C = 2 V, supply 10 V.
 * Resonance (20 Ω): 500 mA at 1000 rad/s, 66 mA at 500 and 2000 rad/s.
 * Radio: 250 μH at 1000 kHz → C = 1.01 × 10⁻¹⁰ F = 101 pF.
 */

type Entities = Record<string, Entity>;

const L = 0.1;
const C = 1e-5;
const V = 10;
const xl = (w: number) => w * L;
const xc = (w: number) => 1 / (w * C);
const imp = (R: number, w: number) => Math.hypot(R, xl(w) - xc(w));
/** Current in mA. */
const mA = (R: number, w: number) => (1000 * V) / imp(R, w);

const ohm = (x: number) => `${Math.round(x)} Ω`;
const ma = (x: number) => `${Math.round(x)} mA`;
const rads = (w: number) => `${w} rad/s`;

// ── Circuit pieces ──────────────────────────────────────────────────────────
/** Horizontal wire from x1 to x2 at y, broken at each gap [centre, half-width]. */
function hwire(id: string, y: number, x1: number, x2: number, gaps: [number, number][]): Entities {
	const out: Entities = {};
	let x = x1;
	gaps.forEach(([cx, h], i) => {
		out[`${id}${i}`] = segment(x, y, cx - h, y, { width: 3 });
		x = cx + h;
	});
	out[`${id}${gaps.length}`] = segment(x, y, x2, y, { width: 3 });
	return out;
}

/** Vertical wire from y1 to y2 at x, broken at each gap. */
function vwire(id: string, x: number, y1: number, y2: number, gaps: [number, number][]): Entities {
	const out: Entities = {};
	let y = y1;
	gaps.forEach(([cy, h], i) => {
		out[`${id}${i}`] = segment(x, y, x, cy - h, { width: 3 });
		y = cy + h;
	});
	out[`${id}${gaps.length}`] = segment(x, y, x, y2, { width: 3 });
	return out;
}

const resistor = (id: string, x: number, y: number): Entities => ({
	[id]: rect(x - 32, y - 13, 64, 26, { fill: 0, width: 2.5 })
});

/** A coil of four loops on a horizontal wire, centred at x, 80 units wide. */
function coil(id: string, x: number, y: number): Entities {
	const pts: number[] = [];
	for (let k = 0; k < 4; k++)
		for (let j = 0; j <= 12; j++) {
			const a = Math.PI - (Math.PI * j) / 12;
			pts.push(x - 40 + 20 * k + 10 + 10 * Math.cos(a), y - 14 * Math.sin(a));
		}
	return { [id]: polygon(pts, { open: true, width: 3 }) };
}

/** Two capacitor plates on a horizontal wire; `variable` adds a diagonal arrow. */
const capacitor = (id: string, x: number, y: number, variable = false): Entities => ({
	[`${id}A`]: segment(x - 6, y - 22, x - 6, y + 22, { width: 4 }),
	[`${id}B`]: segment(x + 6, y - 22, x + 6, y + 22, { width: 4 }),
	...(variable
		? {
				[`${id}V`]: segment(x - 26, y + 24, x + 26, y - 24, {
					width: 2,
					arrow: 'end',
					tone: 'muted'
				})
			}
		: {})
});

const SRC_R = 22;
const source = (x: number, y: number): Entities => ({
	src: circle(x, y, SRC_R, { tone: 'ink' }),
	srcT: text(x, y, '~', { size: 26 })
});

const meter = (id: string, x: number, y: number, letter: 'V' | 'A'): Entities => ({
	[id]: circle(x, y, 15, { tone: 'ink' }),
	[`${id}T`]: text(x, y, letter, { size: 15 })
});

/** Lamp symbol (circle with a cross) and a glow behind it. */
function lamp(x: number, y: number, glow: boolean): Entities {
	const d = 11;
	return {
		lampGlow: circle(x, y, 28, { tone: 'given', filled: true, alpha: glow ? 1 : 0 }),
		lamp: circle(x, y, 16, { tone: 'ink' }),
		lampX1: segment(x - d, y - d, x + d, y + d, { width: 2 }),
		lampX2: segment(x - d, y + d, x + d, y - d, { width: 2 })
	};
}

const arrow = (x1: number, y1: number, x2: number, y2: number, tone: Tone, width = 3) =>
	segment(x1, y1, x2, y2, { arrow: 'end', tone, width });

/** Sine wave as an open polygon from x1 to x2 around y. */
function wave(x1: number, x2: number, y: number, lambda: number, amp: number, tone: Tone) {
	const pts: number[] = [];
	for (let x = x1; x <= x2 + 0.01; x += 3)
		pts.push(x, y - amp * Math.sin(((x - x1) / lambda) * 2 * Math.PI));
	return polygon(pts, { open: true, width: 2.5, tone });
}

// ── Series circuit (steps 6–8, 10) ──────────────────────────────────────────
const TOP = 140;
const BOT = 330;
const XR = 130;
const XLc = 230;
const XCp = 330;

function series(o: {
	r: string;
	src: string;
	volts?: [string, string, string];
	ammeter?: boolean;
}) {
	const out: Entities = {
		...hwire('wt', TOP, 60, 400, [
			[XR, 32],
			[XLc, 40],
			[XCp, 6]
		]),
		...hwire('wb', BOT, 60, 400, [[XLc, SRC_R]]),
		...vwire('wl', 60, TOP, BOT, o.ammeter ? [[235, 15]] : []),
		...vwire('wr', 400, TOP, BOT, []),
		...resistor('res', XR, TOP),
		...coil('coil', XLc, TOP),
		...capacitor('cap', XCp, TOP),
		...source(XLc, BOT),
		resL: text(XR, TOP + 36, o.r, { size: 16 }),
		coilL: text(XLc, TOP + 36, '0.10 H', { size: 16 }),
		capL: text(XCp, TOP + 36, '10 μF', { size: 16 }),
		srcL: text(XLc, BOT + 42, o.src, { size: 16 })
	};
	if (o.ammeter) Object.assign(out, meter('amm', 60, 235, 'A'));
	if (o.volts)
		[XR, XLc, XCp].forEach((cx, i) => {
			Object.assign(out, meter(`vm${i}`, cx, 78, 'V'));
			out[`vm${i}a`] = polygon([cx - 15, 78, cx - 42, 78, cx - 42, TOP], {
				open: true,
				width: 1.5,
				tone: 'muted'
			});
			out[`vm${i}b`] = polygon([cx + 15, 78, cx + 42, 78, cx + 42, TOP], {
				open: true,
				width: 1.5,
				tone: 'muted'
			});
			out[`vm${i}R`] = text(cx, 44, o.volts![i]!, { size: 17, tone: 'given' });
		});
	return out;
}

// ── Step 1: the radio ───────────────────────────────────────────────────────
function radio(): Entities {
	return {
		body: rect(60, 190, 300, 200, { tone: 'accent', fill: 0.15, width: 2.5 }),
		spk: circle(140, 290, 55, { tone: 'muted' }),
		spk2: circle(140, 290, 30, { tone: 'muted' }),
		dial: rect(230, 220, 110, 40, { fill: 0, width: 2 }),
		needle: segment(285, 222, 285, 258, { tone: 'error', width: 2.5 }),
		knob: circle(285, 320, 20, { tone: 'ink', filled: true }),
		knobL: text(285, 365, 'tuning knob', { size: 14, tone: 'muted' }),
		aerial: segment(330, 190, 380, 60, { width: 3 }),
		st0: wave(430, 640, 80, 70, 14, 'blue'),
		st1: wave(430, 640, 150, 42, 14, 'accent'),
		st2: wave(430, 640, 220, 30, 14, 'teal'),
		st0L: text(655, 80, '600 kHz', { size: 16, anchor: 'start' }),
		st1L: text(655, 150, '1000 kHz', { size: 16, anchor: 'start' }),
		st2L: text(655, 220, '1400 kHz', { size: 16, anchor: 'start' }),
		q1: text(580, 300, 'Turn the knob and only one station plays.', { size: 17 }),
		q2: text(580, 335, 'Which one? Why?', { size: 20, tone: 'unknown' }),
		q3: text(580, 375, 'Inside: a coil and a capacitor', { size: 15, tone: 'muted' })
	};
}

// ── Step 2: capacitor and lamp ──────────────────────────────────────────────
function lampScene(revealed: boolean): Entities {
	return {
		...hwire('wt', TOP, 60, 400, [
			[160, 16],
			[300, 6]
		]),
		...hwire('wb', BOT, 60, 400, [[XLc, SRC_R]]),
		...vwire('wl', 60, TOP, BOT, []),
		...vwire('wr', 400, TOP, BOT, []),
		...lamp(160, TOP, revealed),
		...capacitor('cap', 300, TOP),
		capL: text(300, TOP + 40, 'capacitor', { size: 16 }),
		...source(XLc, BOT),
		srcL: text(XLc, BOT + 42, 'AC supply, 50 Hz', { size: 16 }),
		...(revealed
			? {
					flow: segment(90, 190, 90, 280, { arrow: 'both', tone: 'blue', width: 3 }),
					flowL: text(105, 235, 'back and forth', { size: 15, tone: 'blue', anchor: 'start' }),
					plP: text(281, TOP - 34, '+', { size: 18, tone: 'error' }),
					plN: text(319, TOP - 34, '−', { size: 18, tone: 'blue' }),
					r1: text(600, 190, 'Charge flows on and off', { size: 18, tone: 'result' }),
					r2: text(600, 220, 'the plates, never across', { size: 18, tone: 'result' })
				}
			: {
					r1: text(600, 150, 'Two plates with a gap:', { size: 18 }),
					r2: text(600, 180, 'no charge can cross it.', { size: 18 }),
					q: text(600, 250, 'Lamp: on or off?', { size: 22, tone: 'unknown' })
				})
	};
}

// ── Steps 3–4: reactance graph ──────────────────────────────────────────────
const G3: Frame = { x: 90, y: 60, w: 340, h: 300, xmin: 0, xmax: 3000, ymin: 0, ymax: 500 };

function reactGraph(w: number): Entities {
	return {
		gAx: axes(G3, { xstep: 1000, ystep: 100, xlabel: 'ω (rad/s)', ylabel: 'reactance (Ω)' }),
		gXL: plot(G3, sample(G3, xl, 60, 0, 3000), { tone: 'accent', width: 3 }),
		gXC: plot(G3, sample(G3, xc, 120, 200, 3000), { tone: 'blue', width: 3 }),
		gXLl: text(330, 125, 'coil, 0.10 H', { size: 15, tone: 'accent' }),
		gXCl: text(215, 75, 'capacitor, 10 μF', { size: 15, tone: 'blue', anchor: 'start' }),
		dXL: point(G3, w, xl(w), { tone: 'accent', r: 7 }),
		dXC: point(G3, w, Math.min(xc(w), 500), { tone: 'blue', r: 7 })
	};
}

function reactStep(w: number) {
	const f = Math.round(w / (2 * Math.PI));
	return {
		scene: {
			entities: {
				...reactGraph(w),
				work: panel(
					470,
					90,
					300,
					[
						`$\\omega$ = ${rads(w)}`,
						`$f$ = ${f} Hz`,
						`Coil: $X_L$ = ${ohm(xl(w))}`,
						`Capacitor: $X_C$ = ${ohm(xc(w))}`
					],
					{ title: 'Opposition to AC' }
				)
			}
		},
		metrics: { w: rads(w), xl: ohm(xl(w)), xc: ohm(xc(w)), i: '?' }
	};
}

// ── Step 5: phase ───────────────────────────────────────────────────────────
type Part = 'R' | 'L' | 'C';
const T5: Frame = { x: 70, y: 90, w: 360, h: 230, xmin: 0, xmax: 2, ymin: -1.3, ymax: 1.3 };
const O5 = { x: 590, y: 230 };
const CAPTION: Record<Part, [string, string]> = {
	R: ['Resistor:', 'V and I peak together'],
	L: ['Coil:', 'V peaks a quarter cycle before I'],
	C: ['Capacitor:', 'V peaks a quarter cycle after I']
};

function phaseScene(p: Part): Entities {
	const vf =
		p === 'R'
			? (t: number) => 0.75 * Math.sin(2 * Math.PI * t)
			: p === 'L'
				? (t: number) => 0.75 * Math.cos(2 * Math.PI * t)
				: (t: number) => -0.75 * Math.cos(2 * Math.PI * t);
	const vEnd: [number, number] =
		p === 'R' ? [O5.x + 100, O5.y] : p === 'L' ? [O5.x, O5.y - 100] : [O5.x, O5.y + 100];
	const vLab: [number, number] =
		p === 'R'
			? [O5.x + 100, O5.y - 24]
			: p === 'L'
				? [O5.x - 22, O5.y - 90]
				: [O5.x - 22, O5.y + 90];
	return {
		tAx: axes(T5, { xstep: 0.5, ystep: 2 }),
		tAxL: text(250, 340, 'time (cycles) →', { size: 15, tone: 'muted' }),
		tI: plot(
			T5,
			sample(T5, (t) => Math.sin(2 * Math.PI * t), 120),
			{ tone: 'blue', width: 3 }
		),
		tV: plot(T5, sample(T5, vf, 120), { tone: 'accent', width: 3 }),
		keyI: text(130, 55, 'current I', { size: 16, tone: 'blue' }),
		keyV: text(300, 55, 'voltage V', { size: 16, tone: 'accent' }),
		phT: text(650, 85, 'phasors', { size: 16, tone: 'muted' }),
		phV: arrow(O5.x, O5.y, vEnd[0], vEnd[1], 'accent', 5),
		phI: arrow(O5.x, O5.y, O5.x + 140, O5.y, 'blue', 3),
		phIL: text(O5.x + 156, O5.y, '$I$', { size: 18, tone: 'blue' }),
		phVL: text(vLab[0], vLab[1], '$V$', { size: 18, tone: 'accent' }),
		...(p === 'R'
			? {}
			: {
					phA: arc(O5.x, O5.y, 36, p === 'L' ? 0 : -90, p === 'L' ? 90 : 0, { tone: 'muted' }),
					phAL: text(O5.x + 52, p === 'L' ? O5.y - 46 : O5.y + 46, '90°', { size: 15 })
				}),
		cap1: text(250, 380, CAPTION[p][0], { size: 18, tone: 'accent' }),
		cap2: text(250, 410, CAPTION[p][1], { size: 18 })
	};
}

// ── Steps 6–7: three voltmeters ─────────────────────────────────────────────
const VOLTS: [string, string, string] = ['8 V', '8 V', '2 V'];
const M67 = { w: rads(2000), xl: ohm(200), xc: ohm(50), i: ma(40) };

function triangle(): Entities {
	const O = { x: 470, y: 340 };
	const k = 18;
	const xr = O.x + 8 * k;
	return {
		tR: arrow(O.x, O.y, xr, O.y, 'ink', 4),
		tL: arrow(xr, O.y, xr, O.y - 8 * k, 'accent', 4),
		tC: arrow(xr + 16, O.y - 8 * k, xr + 16, O.y - 6 * k, 'blue', 4),
		tZ: arrow(O.x, O.y, xr, O.y - 6 * k, 'result', 4),
		tRL: text((O.x + xr) / 2, O.y + 24, '$V_R$ = 8 V', { size: 16 }),
		tLL: text(xr + 32, O.y - 50, '$V_L$ = 8 V', { size: 16, tone: 'accent', anchor: 'start' }),
		tCL: text(xr + 32, O.y - 7 * k, '$V_C$ = 2 V', { size: 16, tone: 'blue', anchor: 'start' }),
		tZL: text(O.x + 40, O.y - 80, '10 V', { size: 20, tone: 'result' })
	};
}

function voltStep(revealed: boolean): Entities {
	return {
		...series({ r: '200 Ω', src: 'ω = 2000 rad/s', volts: VOLTS }),
		...(revealed
			? triangle()
			: { ask: text(600, 240, 'Supply: ? V', { size: 22, tone: 'unknown' }) })
	};
}

// ── Step 8: resonance ───────────────────────────────────────────────────────
const G8: Frame = { x: 490, y: 50, w: 270, h: 205, xmin: 0, xmax: 3000, ymin: 0, ymax: 550 };

function resonance(w: number, R: number) {
	const i = mA(R, w);
	return {
		scene: {
			entities: {
				...series({ r: `${R} Ω`, src: `10 V, ω = ${w} rad/s`, ammeter: true }),
				rAx: axes(G8, { xstep: 1000, ystep: 100, xlabel: 'ω (rad/s)', ylabel: 'I (mA)' }),
				rCurve: plot(
					G8,
					sample(G8, (x) => mA(R, x), 240, 100, 3000),
					{ tone: 'accent', width: 3 }
				),
				rDot: point(G8, w, i, { tone: 'result', r: 7 }),
				work: panel(
					450,
					318,
					330,
					[
						`$X_L$ = ${ohm(xl(w))}, $X_C$ = ${ohm(xc(w))}`,
						`$Z$ = ${ohm(imp(R, w))}, $I$ = ${ma(i)}`
					],
					{ highlight: 1 }
				)
			}
		},
		metrics: { w: rads(w), xl: ohm(xl(w)), xc: ohm(xc(w)), i: ma(i) }
	};
}

// ── Step 9: tuning the radio ────────────────────────────────────────────────
function tuner(revealed: boolean) {
	const T = 150;
	const B = 330;
	return {
		scene: {
			entities: {
				...hwire('wt', T, 60, 360, [
					[150, 40],
					[280, 6]
				]),
				...hwire('wb', B, 60, 360, []),
				...vwire('wl', 60, T, B, []),
				...vwire('wr', 360, T, B, []),
				aer: segment(60, T, 60, 60, { width: 3 }),
				aerA: segment(60, 60, 40, 36, { width: 3 }),
				aerB: segment(60, 60, 80, 36, { width: 3 }),
				aerL: text(95, 80, 'aerial', { size: 15, tone: 'muted', anchor: 'start' }),
				...coil('coil', 150, T),
				...capacitor('cap', 280, T, true),
				coilL: text(150, T + 40, 'L = 250 μH', { size: 16 }),
				capL: text(280, T + 46, revealed ? 'C = 101 pF' : 'C = ?', {
					size: 16,
					tone: revealed ? 'result' : 'unknown'
				}),
				st0L: text(90, 385, '600 kHz', { size: 16, tone: 'muted' }),
				st1L: text(210, 385, '1000 kHz', { size: 18, tone: 'result' }),
				st2L: text(330, 385, '1400 kHz', { size: 16, tone: 'muted' }),
				work: panel(
					410,
					60,
					370,
					[
						'Resonance: $\\omega_0 L = 1/(\\omega_0 C)$',
						'$\\omega_0 = 1/\\sqrt{LC}$',
						'$\\omega = 2\\pi \\times 10^6 = 6.28 \\times 10^6$ rad/s',
						...(revealed
							? [
									'$C = 1 \\div ((6.28 \\times 10^6)^2 \\times 250 \\times 10^{-6})$',
									'$C = 1.01 \\times 10^{-10}$ F $= 101$ pF'
								]
							: ['$C = 1/(\\omega^2 L) = ?$'])
					],
					{ title: 'Tune to 1000 kHz', highlight: revealed ? 4 : 3, size: 16 }
				)
			}
		},
		metrics: {
			w: '$6.28 \\times 10^6$ rad/s',
			xl: '1571 Ω',
			xc: revealed ? '1571 Ω' : '?',
			i: revealed ? 'biggest' : '?'
		}
	};
}

// ── Step 10: recap ──────────────────────────────────────────────────────────
function recap(): Entities {
	return {
		...series({ r: '20 Ω', src: '10 V, ω₀ = 1000 rad/s' }),
		rules: panel(
			440,
			60,
			340,
			[
				'$X_L = \\omega L$, $X_C = 1/(\\omega C)$',
				'Capacitor: passes AC, blocks DC',
				'V leads I by 90° in L, lags in C',
				'$Z = \\sqrt{R^2 + (X_L - X_C)^2}$, $I = V/Z$',
				'Resonance: $\\omega_0 = 1/\\sqrt{LC}$, $Z = R$'
			],
			{ title: 'Rules', size: 16 }
		)
	};
}

const lesson: LessonInput = {
	id: 'lcr-circuits',
	title: 'LCR circuits and resonance',
	summary:
		'The air around you carries dozens of radio stations at once, yet a turn of the knob picks out one. Find out how a coil and a capacitor oppose AC, why their voltages don’t add up, and how resonance tunes a radio.',
	level: 'intermediate',
	minutes: 11,
	version: 1,
	requires: ['alternating-current', 'inductance', 'capacitors'],
	metrics: [
		{ key: 'w', label: 'Frequency ω' },
		{ key: 'xl', label: 'Coil reactance' },
		{ key: 'xc', label: 'Capacitor reactance' },
		{ key: 'i', label: 'Current' }
	],
	goals: [
		{ text: 'Explain why a capacitor passes AC though no charge crosses its gap', step: 2 },
		{ text: 'Use the reactances $X_L = \\omega L$ and $X_C = 1/(\\omega C)$', step: 4 },
		{ text: 'Describe the quarter-cycle (90°) phase shifts in a coil and a capacitor', step: 5 },
		{
			text: 'Add series voltages as phasors and find the impedance $Z = \\sqrt{R^2 + (X_L - X_C)^2}$',
			step: 7
		},
		{
			text: 'Find the resonant frequency $\\omega_0 = 1/\\sqrt{LC}$ and use it to tune a radio',
			step: 9
		}
	],
	steps: [
		{
			short: 'Tuning a radio',
			chapter: 'problem',
			title: 'How does a radio pick one station?',
			body: [
				'Medium-wave radio stations all send their waves through the air at the same time: one at 600 kHz, one at 1000 kHz, one at 1400 kHz (1 kHz is a thousand waves a second). The radio’s aerial picks up all of them together.',
				'Yet when you turn the tuning knob, only <b>one station</b> plays. Inside the radio is a coil and a capacitor. How do they choose one frequency and ignore the rest?'
			],
			callout: {
				kind: 'concept',
				text: 'In this lesson every voltage and current is an rms value, the steady-DC equivalent you met with alternating current. Meters read rms values.'
			},
			changes: ['+ radio with an aerial', '+ waves from three stations'],
			metrics: { w: '?', xl: '?', xc: '?', i: '?' },
			scene: { entities: radio() }
		},
		{
			short: 'A gap in the circuit',
			chapter: 'predict',
			title: 'Does the lamp light?',
			body: [
				'A capacitor is two metal plates with an insulating gap. With a battery, it fills in a moment and then no more current flows. Now it is joined to a lamp and an <b>AC supply</b>, which swings back and forth 50 times a second.',
				'Does the lamp light?'
			],
			revealBody: [
				'The lamp <b>lights</b>. Each time the supply reverses, charge rushes off one plate, round through the lamp, and onto the other plate. No charge ever crosses the gap, but current flows back and forth in the wires all the time.',
				'So a capacitor <b>blocks DC but passes AC</b>.'
			],
			changes: [
				'− radio',
				'+ capacitor and lamp on an AC supply',
				'~ (after you answer) the lamp lights'
			],
			metrics: { w: '?', xl: '?', xc: '?', i: '?' },
			predict: {
				question: 'With the AC supply on, the lamp…',
				choices: [
					{
						text: 'stays dark: the gap breaks the circuit',
						hint: 'With a battery that is true: the plates fill once and the current stops. AC keeps reversing, so the plates keep filling, emptying and filling the other way.'
					},
					{
						text: 'lights, because charge jumps across the gap',
						hint: 'The gap is an insulator, and no charge ever crosses it. The current flows in the wires, on and off the plates.'
					},
					{ text: 'lights: charge rushes on and off the plates, back and forth', correct: true }
				]
			},
			scene: { entities: lampScene(false) },
			live: ({ revealed }) => ({ scene: { entities: lampScene(revealed === true) } })
		},
		{
			short: 'Faster and slower',
			chapter: 'explore',
			title: 'How a coil and a capacitor treat frequency',
			body: [
				'Now a 0.10 H (henry) coil and a 10 μF capacitor each meet AC on their own. Each pushes back against the current. That opposition is called <b>reactance</b>, $X$, and it is measured in ohms, like resistance.',
				'Drag the frequency. Faster AC makes the coil oppose <b>more</b>: it fights every change in current, and the changes come faster. The capacitor opposes <b>less</b>: its plates have no time to fill up before the current turns round.'
			],
			callout: {
				kind: 'tip',
				text: 'The frequency here is the angular frequency $\\omega = 2\\pi f$ from the AC lesson, in rad/s. 1000 rad/s is $f = 159$ Hz.'
			},
			changes: [
				'− capacitor and lamp',
				'+ graph of reactance against frequency',
				'+ frequency slider'
			],
			metrics: reactStep(500).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'w', label: 'Frequency ω (rad/s)', min: 200, max: 3000, step: 100, value: 500 }
				]
			},
			scene: reactStep(500).scene,
			live: (v) => reactStep(Number(v.w))
		},
		{
			short: 'Where they come from',
			chapter: 'derive',
			title: 'Why $X_L = \\omega L$ and $X_C = 1/(\\omega C)$',
			body: [
				'From the inductance lesson, a coil’s voltage is $L$ times how fast its current changes. A current $I_0\\sin\\omega t$ changes fastest as it passes zero, at a rate of $\\omega I_0$. So the coil’s peak voltage is $\\omega L I_0$, and <b>$X_L = \\omega L$</b>.',
				'A capacitor’s voltage is $Q/C$. To carry a current $I_0$, charge must flow on and off at a peak rate $\\omega Q_0 = I_0$. So $V_0 = Q_0/C = I_0/(\\omega C)$, and <b>$X_C = 1/(\\omega C)$</b>.',
				'Units: H × 1/s = (V s/A) × (1/s) = V/A = Ω.'
			],
			callout: {
				kind: 'concept',
				text: 'At 500 rad/s: $X_L = 500 \\times 0.10 = 50$ Ω, and $X_C = 1 \\div (500 \\times 0.000010) = 200$ Ω, as the graph shows.'
			},
			changes: ['− slider', '+ why the formulas hold'],
			metrics: reactStep(500).metrics,
			scene: {
				entities: {
					...reactGraph(500),
					work: panel(
						455,
						80,
						325,
						[
							'Coil: $V = L\\,\\Delta I/\\Delta t$',
							'$I_0 \\sin\\omega t$ changes at up to $\\omega I_0$',
							'So $V_0 = \\omega L I_0$: $X_L = \\omega L$',
							'Capacitor: $V = Q/C$, $I_0 = \\omega Q_0$',
							'So $V_0 = I_0/(\\omega C)$: $X_C = 1/(\\omega C)$'
						],
						{ title: 'Peak voltage ÷ peak current', highlight: 4, size: 15 }
					)
				}
			}
		},
		{
			short: 'Out of step',
			chapter: 'explore',
			title: 'Voltage and current out of step',
			body: [
				'The sine and the “rate of change” in the last step hide a surprise. Switch between a resistor, a coil and a capacitor, and watch when each voltage peaks.',
				'In a resistor, voltage and current peak together. In a coil, the voltage peaks a <b>quarter of a cycle before</b> the current. In a capacitor, it peaks a quarter cycle <b>after</b>.',
				'On the right, each is drawn as a <b>phasor</b>: an arrow that turns once per cycle, as in the AC lesson. A quarter cycle is 90°.'
			],
			callout: {
				kind: 'tip',
				text: 'Remember CIVIL: in a C, I comes before V; V comes before I in an L.'
			},
			changes: [
				'− reactance graph',
				'+ current and voltage against time',
				'+ phasors',
				'+ switch: resistor, coil, capacitor'
			],
			metrics: reactStep(500).metrics,
			interact: {
				kind: 'toggle',
				key: 'part',
				label: 'Part',
				value: 'R',
				options: [
					{ value: 'R', label: 'Resistor' },
					{ value: 'L', label: 'Coil' },
					{ value: 'C', label: 'Capacitor' }
				]
			},
			scene: { entities: phaseScene('R') },
			live: (v) => {
				const p = String(v.part);
				return { scene: { entities: phaseScene(p === 'L' || p === 'C' ? p : 'R') } };
			}
		},
		{
			short: 'Three voltmeters',
			chapter: 'predict',
			title: 'What does the supply give?',
			body: [
				'Now all three are in a row: a 200 Ω resistor, the coil and the capacitor, on an AC supply at 2000 rad/s. The same current flows through all three. Voltmeters across them read 8 V, 8 V and 2 V.',
				'What does a voltmeter across the supply read?'
			],
			revealBody: [
				'<b>10 V.</b> Draw each voltage as a phasor. The resistor’s 8 V points along the current. The coil’s 8 V points up and the capacitor’s 2 V points down: together, 6 V up.',
				'The supply is the sum of the arrows: $\\sqrt{8^2 + 6^2} = 10$ V.'
			],
			callout: {
				kind: 'warn',
				text: 'Never add the voltages in an AC series circuit as plain numbers. They peak at different moments, so you add them as arrows.'
			},
			changes: [
				'− time graphs and phasors',
				'+ R, L and C in series with three voltmeters',
				'~ (after you answer) the phasor triangle'
			],
			metrics: M67,
			predict: {
				question: 'The supply voltage is…',
				choices: [
					{
						text: '18 V: add the three readings',
						hint: 'Adding works for DC. Here the three voltages peak at different moments, so they are never all at their peaks together.'
					},
					{
						text: '14 V: 8 + 8 − 2',
						hint: 'The coil and capacitor do partly cancel, but the resistor’s voltage is a quarter cycle away from both of them.'
					},
					{ text: '10 V', correct: true }
				]
			},
			scene: { entities: voltStep(false) },
			live: ({ revealed }) => ({ scene: { entities: voltStep(revealed === true) } })
		},
		{
			short: 'Impedance',
			chapter: 'derive',
			title: 'Impedance: the circuit’s total opposition',
			body: [
				'Each voltage is the same current times an opposition: $V_R = IR$, $V_L = IX_L$ and $V_C = IX_C$. So the triangle of voltages is a triangle of oppositions, all multiplied by $I$.',
				'Its long side is the <b>impedance</b> $Z$, the whole circuit’s opposition to AC: <b>$Z = \\sqrt{R^2 + (X_L - X_C)^2}$</b>, and $I = V/Z$. Here $X_L = 200$ Ω and $X_C = 50$ Ω, so $Z = \\sqrt{200^2 + 150^2} = 250$ Ω and $I = 40$ mA.'
			],
			callout: {
				kind: 'concept',
				text: 'The supply’s voltage is out of step with the current by the angle φ of the triangle: $\\tan\\varphi = (X_L - X_C)/R = 0.75$, so φ = 37°.'
			},
			changes: ['− phasor triangle', '+ the impedance worked out'],
			metrics: M67,
			scene: {
				entities: {
					...series({ r: '200 Ω', src: 'ω = 2000 rad/s', volts: VOLTS }),
					work: panel(
						440,
						70,
						340,
						[
							'$V_R = IR$, $V_L = IX_L$, $V_C = IX_C$',
							'$V = I\\sqrt{R^2 + (X_L - X_C)^2}$',
							'$Z = \\sqrt{R^2 + (X_L - X_C)^2}$',
							'$Z = \\sqrt{200^2 + 150^2} = 250$ Ω',
							'$I = V/Z = 10 \\div 250 = 0.040$ A'
						],
						{ title: 'Divide every arrow by $I$', highlight: 2, size: 17 }
					)
				}
			}
		},
		{
			short: 'Resonance',
			chapter: 'explore',
			title: 'Resonance: the current peaks',
			body: [
				'Back to 10 V, with a 20 Ω resistor. Sweep the frequency. At low frequencies the capacitor blocks; at high frequencies the coil blocks. In between, at <b>1000 rad/s</b>, the current leaps to 500 mA.',
				'There $X_L = X_C = 100$ Ω, so the coil’s and the capacitor’s voltages cancel exactly: $Z = R$ and $I = V/R$. This is <b>resonance</b>, like a swing pushed in time. Try a bigger resistor: the peak gets lower and wider.'
			],
			callout: {
				kind: 'insight',
				text: 'At resonance the coil and the capacitor each have $0.50\\ \\text{A} \\times 100\\ \\Omega = 50$ V across them, five times the supply. They cancel because they point in opposite directions.'
			},
			changes: [
				'− voltmeters and working',
				'+ graph of current against frequency',
				'+ frequency and resistance sliders'
			],
			metrics: resonance(500, 20).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'w', label: 'Frequency ω (rad/s)', min: 200, max: 3000, step: 100, value: 500 },
					{
						key: 'R',
						label: 'Resistance R (Ω)',
						min: 20,
						max: 200,
						value: 20,
						snaps: [20, 50, 200]
					}
				]
			},
			scene: resonance(500, 20).scene,
			live: (v) => resonance(Number(v.w), Number(v.R))
		},
		{
			short: 'Tune the radio',
			chapter: 'technique',
			title: 'Which capacitor picks 1000 kHz?',
			body: [
				'At resonance $X_L = X_C$, so $\\omega_0 L = 1/(\\omega_0 C)$. That gives <b>$\\omega_0 = 1/\\sqrt{LC}$</b>, or $f_0 = 1/(2\\pi\\sqrt{LC})$. For the lab circuit, $1/\\sqrt{0.10 \\times 0.000010} = 1000$ rad/s, as the graph showed.',
				'The radio’s coil is 250 μH (microhenry). Turning the knob changes $C$. What capacitance tunes it to the 1000 kHz station? Give it in pF (picofarads, $10^{-12}$ F).'
			],
			revealBody: [
				'$C = 1/(\\omega^2 L) = 1 \\div ((2\\pi \\times 10^6)^2 \\times 250 \\times 10^{-6}) = 1.01 \\times 10^{-10}$ F = <b>101 pF</b>.',
				'Only the 1000 kHz station now drives a big current in the tuner. The 600 kHz and 1400 kHz stations meet a large impedance and fade away.'
			],
			changes: ['− graph', '+ the radio’s tuner', '~ (after you answer) the working fills in'],
			metrics: tuner(false).metrics,
			interact: {
				kind: 'input',
				prompt: 'C = … pF',
				answer: 101.3,
				tolerance: 1.5,
				hints: [
					{
						values: [4000],
						text: 'You used f instead of ω. Multiply the frequency by 2π first: ω = 2π × 10⁶ rad/s.'
					},
					{
						values: [1, 1.01],
						text: 'That is in units of 10⁻¹⁰ F. One pF is 10⁻¹² F, so it is 100 times that number.'
					}
				],
				otherHint:
					'Work out C = 1 ÷ ((2π × 1 000 000)² × 0.000250) in farads, then divide by 10⁻¹² to get pF.'
			},
			scene: tuner(false).scene,
			live: ({ revealed }) => tuner(revealed === true)
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Coils and capacitors oppose AC with a <b>reactance</b>: $X_L = \\omega L$ grows with frequency; $X_C = 1/(\\omega C)$ shrinks.</li><li>A capacitor blocks DC but passes AC: charge flows on and off its plates, never across the gap.</li><li>A coil’s voltage peaks a quarter cycle (90°) before the current; a capacitor’s, 90° after.</li><li>In series, add voltages as phasors: $Z = \\sqrt{R^2 + (X_L - X_C)^2}$ and $I = V/Z$.</li><li><b>Resonance</b> at $\\omega_0 = 1/\\sqrt{LC}$: $X_L = X_C$, $Z = R$ and the current peaks. That is how a radio tunes.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: Maxwell’s equations. A changing electric field makes a magnetic field, and the two together travel as light.'
			},
			changes: ['− tuner', '+ recap card'],
			metrics: { w: rads(1000), xl: ohm(100), xc: ohm(100), i: ma(500) },
			scene: { entities: recap() }
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'A series circuit has $R = 30\\ \\Omega$, $X_L = 80\\ \\Omega$ and $X_C = 40\\ \\Omega$. Its impedance $Z$ is…',
			answer: 50,
			tolerance: 0.1,
			unit: 'Ω',
			explain: '$Z = \\sqrt{R^2 + (X_L - X_C)^2} = \\sqrt{30^2 + 40^2} = 50\\ \\Omega$.'
		},
		{
			kind: 'choice',
			question:
				'A series LCR circuit is driven well above its resonant frequency. Which statement is true?',
			choices: [
				{ text: '$X_C$ is bigger than $X_L$' },
				{ text: '$X_L$ is bigger than $X_C$', correct: true },
				{ text: '$X_L = X_C$, so $Z = R$' },
				{ text: 'The current is at its peak' }
			],
			explain:
				'$X_L = \\omega L$ grows with frequency and $X_C = 1/(\\omega C)$ shrinks, so above $\\omega_0$ the coil wins.'
		}
	]
};

export default lesson;
