import type { Entity, Tone } from '@dfs/engine';
import {
	axes,
	circle,
	counter,
	panel,
	plot,
	point,
	rect,
	segment,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/12-electrostatics-and-circuits/05-capacitors.md
 * No physics kit yet: the capacitor is two tall dark rects (pL, pR), wires are
 * segments broken around each part (as in `resistance-and-ohms-law`), charges
 * are small red / blue counters on the plates' inner faces (c0…, d0…), field
 * arrows are accent segments (e0…e2). Step 5 shows the same plates edge-on:
 * 8 units per cm of length, 25 units per mm of gap, one dot per ~22 pF.
 *
 * ε₀ = 8.85 × 10⁻¹² C²/(N m²). 100 μF: Q = 100 μC per volt (6 V → 600 μC).
 * Plates 10 cm wide, L cm long, d mm apart: C = 0.885 × 10L / d pF
 * (10 cm, 1 mm → 88.5 pF, 531 pC at 6 V). 1 F at 1 mm needs 1.13 × 10⁸ m².
 * Two 100 μF: parallel 200 μF (1200 μC); series 50 μF (300 μC, 3 V each).
 */

type Entities = Record<string, Entity>;

const W = 2.5; // wire width
const MAXQ = 16; // most charge dots on one plate (ids c0…c15, d0…d15)

// ── The capacitor circuit (steps 1–4, 9) ────────────────────────────────────
const L = 70;
const R = 400;
const T = 150;
const B = 370;
const PLX = 172; // left plate's left edge
const PRX = 298; // right plate's left edge
const PTOP = 50;
const PH = 200;
const CELL = 235;
const AX = 140; // ammeter centre on the bottom wire

/** Cell symbol on a horizontal wire at (x, y): long thin + on the left. */
const cellSym = (x: number, y: number): Entities => ({
	cellP: segment(x - 8, y - 25, x - 8, y + 25, { width: 3 }),
	cellN: segment(x + 8, y - 12, x + 8, y + 12, { width: 7 })
});

/** The two plates of the big capacitor drawing. */
const plates = (): Entities => ({
	pL: rect(PLX, PTOP, 10, PH, { tone: 'ink', fill: 0.75, width: 1 }),
	pR: rect(PRX, PTOP, 10, PH, { tone: 'ink', fill: 0.75, width: 1 })
});

/** n charge dots on each plate's inner face, plus labels and field arrows. */
function charges(n: number, qLabel: [string, string] | null, arrows: boolean): Entities {
	const out: Entities = {};
	const gap = 16;
	for (let k = 0; k < n; k++) {
		const y = T + (k - (n - 1) / 2) * gap;
		out[`c${k}`] = counter(PLX + 22, y, { r: 6, tone: 'error' });
		out[`d${k}`] = counter(PRX - 12, y, { r: 6, tone: 'blue' });
	}
	if (qLabel) {
		out.qL = text(PLX + 5, 30, qLabel[0], { size: 16, tone: 'error' });
		out.qR = text(PRX + 5, 30, qLabel[1], { size: 16, tone: 'blue' });
	}
	if (arrows)
		[T - 60, T, T + 60].forEach((y, k) => {
			out[`e${k}`] = segment(PLX + 36, y, PRX - 26, y, { width: 2, arrow: 'end', tone: 'accent' });
		});
	return out;
}

interface CircuitOpts {
	volts: number;
	closed: boolean;
	amm: [string, Tone];
	/** Charge dots on each plate. */
	n: number;
	qLabel?: [string, string];
	electrons?: boolean;
}

function circuit(o: CircuitOpts): Entities {
	const out: Entities = {
		...plates(),
		capL: text(240, 285, '100 μF', { size: 16 }),
		wT0: segment(L, T, PLX, T, { width: W }),
		wT1: segment(PRX + 10, T, R, T, { width: W }),
		wL0: segment(L, T, L, B, { width: W }),
		wB0: segment(L, B, AX - 18, B, { width: W }),
		amm: circle(AX, B, 18, { tone: 'ink' }),
		ammA: text(AX, B, 'A', { size: 17 }),
		ammR: text(AX - 10, B + 40, o.amm[0], { size: 16, tone: o.amm[1] }),
		wL1: segment(AX + 18, B, CELL - 8, B, { width: W }),
		wB1: segment(CELL + 8, B, R, B, { width: W }),
		...cellSym(CELL, B),
		plus: text(CELL - 26, B - 36, '+', { size: 18 }),
		minus: text(CELL + 26, B - 36, '−', { size: 18 }),
		cellL: text(CELL, B + 40, `${o.volts} V`, { size: 16 }),
		wR0: segment(R, T, R, 240, { width: W }),
		wR1: segment(R, 290, R, B, { width: W }),
		swA: counter(R, 240, { r: 4, tone: 'ink' }),
		swB: counter(R, 290, { r: 4, tone: 'ink' }),
		sw: o.closed
			? segment(R, 290, R, 240, { width: 3 })
			: segment(R, 290, R + 30, 252, { width: 3 }),
		...charges(o.n, o.qLabel ?? null, o.n > 0)
	};
	if (o.electrons) {
		out.eUp = segment(R + 18, 345, R + 18, 305, { width: 2.5, arrow: 'end', tone: 'blue' });
		out.eDown = segment(L - 18, 175, L - 18, 215, { width: 2.5, arrow: 'end', tone: 'blue' });
	}
	return out;
}

const uC = (q: number) => `${q} μC`;

// ── Step 2: close the switch ────────────────────────────────────────────────
function closeSwitch(revealed: boolean) {
	const out: Entities = revealed
		? {
				...circuit({
					volts: 6,
					closed: true,
					amm: ['flick, then 0 A', 'result'],
					n: 6,
					qLabel: ['+Q', '−Q'],
					electrons: true
				}),
				r1: text(610, 150, 'electrons leave the left plate', { size: 17, tone: 'result' }),
				r2: text(610, 185, 'and pile onto the right plate', { size: 17, tone: 'result' }),
				r3: text(610, 220, 'until the plates are at 6 V', { size: 17, tone: 'result' })
			}
		: {
				...circuit({ volts: 6, closed: false, amm: ['0 A', 'ink'], n: 0 }),
				ask: text(610, 150, 'Close the switch: what happens?', { size: 19, tone: 'unknown' })
			};
	return { scene: { entities: out }, metrics: { v: '6 V', q: '?', c: '?' } };
}

// ── Step 3: more volts ──────────────────────────────────────────────────────
const GQ: Frame = { x: 500, y: 70, w: 250, h: 270, xmin: 0, xmax: 12, ymin: 0, ymax: 1200 };

function charged(V: number): Entities {
	return circuit({
		volts: V,
		closed: true,
		amm: ['0 A', 'ink'],
		n: V,
		qLabel: V === 0 ? [uC(0), uC(0)] : [`+${uC(100 * V)}`, `−${uC(100 * V)}`]
	});
}

function moreVolts(V: number) {
	return {
		scene: {
			entities: {
				...charged(V),
				graph: axes(GQ, {
					xstep: 2,
					ystep: 200,
					xlabel: 'voltage (V)',
					ylabel: 'charge on each plate (μC)'
				}),
				line: plot(GQ, [0, 0, 12, 1200], { tone: 'accent', width: 3 }),
				now: point(GQ, V, 100 * V, { tone: 'result', guides: true }),
				read: text(625, 410, `${V} V → ${uC(100 * V)}`, { size: 19, tone: 'result' })
			}
		},
		metrics: { v: `${V} V`, q: uC(100 * V), c: '?' }
	};
}

// ── Step 5: bigger and closer ───────────────────────────────────────────────
const CX = 230;
const CY = 225;
/** Capacitance in pF of plates 10 cm wide, len cm long, gap mm apart. */
const pF = (len: number, gap: number) => (0.885 * 10 * len) / gap;
/** Round to one decimal place, halves up: 88.5, 177, 22.1, 132.8. */
const r1 = (v: number) => Math.round(v * 10 + 1e-6) / 10;

function edgeOn(len: number, gap: number) {
	const h = 8 * len;
	const g = 25 * gap;
	const top = CY - h / 2;
	const xl = CX - g / 2 - 10;
	const xr = CX + g / 2;
	const C = pF(len, gap);
	const n = Math.max(1, Math.min(MAXQ, Math.round(C / 22.125)));
	const out: Entities = {
		pL: rect(xl, top, 10, h, { tone: 'muted', fill: 0.45, width: 1 }),
		pR: rect(xr, top, 10, h, { tone: 'muted', fill: 0.45, width: 1 }),
		wide: text(CX, 36, 'each plate 10 cm wide', { size: 15, tone: 'muted' }),
		lenA: segment(xl - 28, top, xl - 28, top + h, { width: 1.5, arrow: 'both', tone: 'muted' }),
		lenL: text(xl - 62, CY, `${len} cm`, { size: 16 }),
		gapL: text(CX, top + h + 22, `${gap} mm`, { size: 16 })
	};
	const step = h / n;
	for (let k = 0; k < n; k++) {
		const y = top + step * (k + 0.5);
		out[`c${k}`] = counter(xl + 5, y, { r: 5, tone: 'error' });
		out[`d${k}`] = counter(xr + 5, y, { r: 5, tone: 'blue' });
	}
	const q = Math.round(6 * C + 1e-6);
	out.calc = panel(
		470,
		110,
		300,
		[`area $A$ = ${10 * len} cm²`, `gap $d$ = ${gap} mm`, `$C$ = ${r1(C)} pF`, `charge: ${q} pC`],
		{ title: 'At 6 V', size: 18, lineH: 40, highlight: 2 }
	);
	return {
		scene: { entities: out },
		metrics: { v: '6 V', q: `${q} pC`, c: `${r1(C)} pF` }
	};
}

// ── Step 6: why ε₀A/d ───────────────────────────────────────────────────────
function derivation(): Entities {
	return {
		...plates(),
		...charges(6, ['+Q', '−Q'], true),
		eL: text(240, T - 30, '$E$', { size: 18, tone: 'accent' }),
		dA: segment(PLX + 10, 275, PRX, 275, { width: 1.5, arrow: 'both', tone: 'muted' }),
		dL: text(240, 298, '$d$', { size: 18 }),
		aL: text(112, T, 'area $A$', { size: 17 }),
		why: panel(
			440,
			60,
			330,
			[
				'field: $E = \\dfrac{Q}{\\varepsilon_0 A}$',
				'voltage: $V = Ed = \\dfrac{Qd}{\\varepsilon_0 A}$',
				'$C = \\dfrac{Q}{V} = \\dfrac{\\varepsilon_0 A}{d}$',
				'$\\dfrac{8.85 \\times 10^{-12} \\times 0.01}{0.001} = 88.5\\ \\text{pF}$'
			],
			{ title: 'Why $C = \\varepsilon_0 A/d$', size: 16, highlight: 2 }
		)
	};
}

// ── Step 7: a farad is huge ─────────────────────────────────────────────────
function farad(): Entities {
	return {
		foil1: rect(40, 112, 300, 8, { tone: 'muted', fill: 0.6, width: 1 }),
		foil2: rect(40, 132, 300, 8, { tone: 'muted', fill: 0.6, width: 1 }),
		foilL: text(190, 88, 'metal foil', { size: 16 }),
		insL: text(190, 166, 'thin insulator between', { size: 15, tone: 'muted' }),
		rollA: segment(190, 188, 190, 232, { width: 2.5, arrow: 'end' }),
		rollL: text(250, 210, 'roll it up', { size: 15, anchor: 'start', tone: 'muted' }),
		roll0: circle(190, 300, 15, { tone: 'muted' }),
		roll1: circle(190, 300, 27, { tone: 'ink' }),
		roll2: circle(190, 300, 39, { tone: 'muted' }),
		roll3: circle(190, 300, 51, { tone: 'ink' }),
		rollT: text(190, 380, 'big area, tiny gap', { size: 17, tone: 'result' }),
		one: panel(
			430,
			100,
			340,
			[
				'$A = \\dfrac{Cd}{\\varepsilon_0} = \\dfrac{1 \\times 0.001}{8.85 \\times 10^{-12}}$',
				'$A = 1.1 \\times 10^8\\ \\text{m}^2$',
				'a square 10.6 km on each side'
			],
			{ title: 'One farad, 1 mm gap', size: 17, lineH: 40, highlight: 2 }
		)
	};
}

// ── Step 8: two capacitors ──────────────────────────────────────────────────
type Combo = 'one' | 'par' | 'ser';

/** Small capacitor symbol: two short thick plates across a horizontal wire at (x, y). */
const capSym = (id: string, x: number, y: number): Entities => ({
	[`${id}a`]: segment(x - 7, y - 24, x - 7, y + 24, { width: 5 }),
	[`${id}b`]: segment(x + 7, y - 24, x + 7, y + 24, { width: 5 })
});

const KL = 70;
const KR = 390;
const KB = 360;
const KC = 230; // cell x

function combo(kind: Combo) {
	const out: Entities = {
		kL: segment(KL, 150, KL, KB, { width: W }),
		kR: segment(KR, 150, KR, KB, { width: W }),
		kB0: segment(KL, KB, KC - 8, KB, { width: W }),
		kB1: segment(KC + 8, KB, KR, KB, { width: W }),
		...cellSym(KC, KB),
		plus: text(KC - 26, KB - 36, '+', { size: 18 }),
		minus: text(KC + 26, KB - 36, '−', { size: 18 }),
		cellL: text(KC, KB + 40, '6 V', { size: 16 })
	};
	let lines: string[];
	let q: number;
	let c: number;
	if (kind === 'one') {
		Object.assign(out, {
			kT0: segment(KL, 150, KC - 7, 150, { width: W }),
			kT1: segment(KC + 7, 150, KR, 150, { width: W }),
			...capSym('k1', KC, 150),
			k1L: text(KC, 105, '100 μF', { size: 16 }),
			k1Q: text(KC, 200, '600 μC', { size: 16, tone: 'result' })
		});
		lines = [
			'$Q = CV = 100\\ \\mu\\text{F} \\times 6\\ \\text{V}$',
			'$Q = 600\\ \\mu\\text{C}$, $C = 100\\ \\mu\\text{F}$'
		];
		q = 600;
		c = 100;
	} else if (kind === 'par') {
		Object.assign(out, {
			kT0: segment(KL, 150, 150, 150, { width: W }),
			kT1: segment(310, 150, KR, 150, { width: W }),
			kN1: segment(150, 80, 150, 230, { width: W }),
			kN2: segment(310, 80, 310, 230, { width: W }),
			kU0: segment(150, 80, KC - 7, 80, { width: W }),
			kU1: segment(KC + 7, 80, 310, 80, { width: W }),
			kD0: segment(150, 230, KC - 7, 230, { width: W }),
			kD1: segment(KC + 7, 230, 310, 230, { width: W }),
			...capSym('k1', KC, 80),
			...capSym('k2', KC, 230),
			k1L: text(KC, 36, '100 μF', { size: 16 }),
			k1Q: text(KC, 125, '6 V, 600 μC', { size: 16, tone: 'result' }),
			k2L: text(KC, 186, '100 μF', { size: 16 }),
			k2Q: text(KC, 275, '6 V, 600 μC', { size: 16, tone: 'result' })
		});
		lines = [
			'each gets 6 V: 600 μC each',
			'total $Q = 1200\\ \\mu\\text{C}$',
			'$C = C_1 + C_2 = 200\\ \\mu\\text{F}$'
		];
		q = 1200;
		c = 200;
	} else {
		Object.assign(out, {
			kT0: segment(KL, 150, 163, 150, { width: W }),
			kM: segment(177, 150, 283, 150, { width: W }),
			kT1: segment(297, 150, KR, 150, { width: W }),
			...capSym('k1', 170, 150),
			...capSym('k2', 290, 150),
			k1L: text(170, 105, '100 μF', { size: 16 }),
			k1Q: text(170, 192, '3 V', { size: 16, tone: 'result' }),
			k1C: text(170, 214, '300 μC', { size: 16, tone: 'result' }),
			k2L: text(290, 105, '100 μF', { size: 16 }),
			k2Q: text(290, 192, '3 V', { size: 16, tone: 'result' }),
			k2C: text(290, 214, '300 μC', { size: 16, tone: 'result' })
		});
		lines = [
			'each gets 3 V: 300 μC each',
			'the cell moves $Q = 300\\ \\mu\\text{C}$',
			'$\\dfrac{1}{C} = \\dfrac{1}{C_1} + \\dfrac{1}{C_2}$, so $C = 50\\ \\mu\\text{F}$'
		];
		q = 300;
		c = 50;
	}
	out.work = panel(445, 110, 330, lines, {
		title: kind === 'one' ? 'One' : kind === 'par' ? 'Side by side' : 'In a row',
		size: 17,
		lineH: 40,
		highlight: lines.length - 1
	});
	return {
		scene: { entities: out },
		metrics: { v: '6 V', q: uC(q), c: `${c} μF` }
	};
}

const lesson: LessonInput = {
	id: 'capacitors',
	title: 'Capacitors: storing charge',
	summary:
		'Two metal plates with a gap between them can hold charge, ready to dump it in a flash. Find out how much they hold, and why a real capacitor is a long strip of foil rolled up tight.',
	level: 'intermediate',
	minutes: 10,
	version: 1,
	requires: ['electric-potential'],
	metrics: [
		{ key: 'v', label: 'Voltage V' },
		{ key: 'q', label: 'Charge Q' },
		{ key: 'c', label: 'Capacitance C' }
	],
	goals: [
		{
			text: 'Predict that closing the switch gives a short current that stops, leaving $+Q$ and $-Q$ on the plates',
			step: 2
		},
		{
			text: 'See that the charge is proportional to the voltage, and define capacitance $C = Q/V$ in farads',
			step: 4
		},
		{ text: 'Explore and derive $C = \\varepsilon_0 A/d$ for two parallel plates', step: 6 },
		{
			text: 'See why one farad is enormous, and how real capacitors pack in a large area',
			step: 7
		},
		{ text: 'Combine capacitors side by side (parallel) and in a row (series)', step: 8 }
	],
	steps: [
		{
			short: 'Plates and a battery',
			chapter: 'problem',
			title: 'What happens when you close the switch?',
			body: [
				'A <b>capacitor</b> is two metal plates with a gap between them. The gap is filled with air or another insulator, so charge cannot jump across it. This one is joined to a 6 V cell through a switch.',
				'The circuit seems broken at the gap. So what happens when you close the switch, and how much charge ends up on the plates?'
			],
			callout: {
				kind: 'concept',
				text: 'The circuit symbol for a capacitor is two short parallel lines: a picture of the two plates.'
			},
			changes: ['+ capacitor, cell, ammeter and open switch', '+ the questions'],
			metrics: { v: '6 V', q: '?', c: '?' },
			scene: {
				entities: {
					...circuit({ volts: 6, closed: false, amm: ['0 A', 'ink'], n: 0 }),
					ask: text(610, 150, 'Close the switch.', { size: 20 }),
					ask2: text(610, 190, 'Does current cross the gap?', { size: 18, tone: 'unknown' }),
					ask3: text(610, 230, 'How much charge? ?', { size: 18, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Close the switch',
			chapter: 'predict',
			title: 'Does a current flow?',
			body: ['Close the switch. What does the ammeter show?'],
			revealBody: [
				'<b>A short flick of current, then nothing.</b> The cell pulls electrons off the left plate and pushes the same number onto the right plate. The left plate becomes $+Q$ and the right plate $-Q$.',
				'As the plates fill, the voltage between them rises. When it reaches the cell’s 6 V, the push from the cell is balanced and the current stops.'
			],
			callout: {
				kind: 'warn',
				text: 'No charge ever crosses the gap. And the capacitor as a whole is still neutral: $+Q$ on one plate, $-Q$ on the other. “A capacitor stores charge $Q$” means $Q$ on each plate, kept apart.'
			},
			changes: [
				'~ the switch closes',
				'~ (after you answer) + and − charge on the plates',
				'+ field across the gap'
			],
			metrics: closeSwitch(false).metrics,
			predict: {
				question: 'When you close the switch, the ammeter shows…',
				choices: [
					{
						text: 'a steady current: charge flows across the gap',
						hint: 'The gap is an insulator. Charge can move in the wires, but nothing jumps across between the plates.'
					},
					{ text: 'a short flick of current, then zero', correct: true },
					{
						text: 'no current at all: the gap breaks the circuit',
						hint: 'The wires are full of free electrons. The cell can move some off one plate and onto the other, even with a gap in the middle.'
					}
				]
			},
			scene: closeSwitch(false).scene,
			live: ({ revealed }) => closeSwitch(revealed === true)
		},
		{
			short: 'More volts',
			chapter: 'explore',
			title: 'Double the voltage, double the charge',
			body: [
				'Drag the slider to change the cell. At 6 V each plate holds 600 μC. At 12 V it holds 1200 μC. <b>Double the voltage, double the charge</b>: the points lie on a straight line through 0.',
				'A bigger voltage pushes harder, so more electrons are moved before the plates push back as hard as the cell.'
			],
			callout: {
				kind: 'tip',
				text: 'The ammeter reads 0 A at every setting: the current flows only while the charge is changing.'
			},
			changes: ['+ voltage slider', '+ graph of charge against voltage', '~ charge labels in μC'],
			metrics: moreVolts(6).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'V', label: 'Cell (V)', min: 0, max: 12, step: 1, value: 6 }]
			},
			scene: moreVolts(6).scene,
			live: (v) => moreVolts(Number(v.V))
		},
		{
			short: 'Charge per volt',
			chapter: 'derive',
			title: 'Capacitance: charge for each volt',
			body: [
				'Divide the charge by the voltage: $600 \\div 6$, $1200 \\div 12$ and $100 \\div 1$ all give 100. This capacitor stores <b>100 μC for every volt</b>. That number is its <b>capacitance</b>, $C = Q/V$.',
				'The unit is the <b>farad</b> (F): 1 F stores 1 coulomb for each volt. So $Q = CV$: double $V$ and you double $Q$, while $C$ stays the same.'
			],
			callout: {
				kind: 'concept',
				text: 'Capacitance belongs to the capacitor, like resistance belongs to a resistor. Changing the battery changes $Q$, not $C$.'
			},
			changes: ['− graph', '+ capacitance working'],
			metrics: { v: '6 V', q: '600 μC', c: '100 μF' },
			scene: {
				entities: {
					...charged(6),
					cap: panel(
						470,
						80,
						300,
						[
							'$C = \\dfrac{Q}{V}$',
							'$C = \\dfrac{600\\ \\mu\\text{C}}{6\\ \\text{V}} = 100\\ \\mu\\text{F}$',
							'$1\\ \\text{F} = 1\\ \\text{C/V}$',
							'$1\\ \\mu\\text{F} = 10^{-6}\\ \\text{F}$'
						],
						{ title: 'Capacitance', size: 18, highlight: 1 }
					)
				}
			}
		},
		{
			short: 'Bigger and closer',
			chapter: 'explore',
			title: 'What decides the capacitance?',
			body: [
				'These plates are 10 cm by 10 cm, 1 mm apart, in air. Make them longer: <b>twice the area, twice the capacitance</b>. Widen the gap: <b>twice the gap, half the capacitance</b>.',
				'A bigger area spreads the charge out, so more can fit before the voltage reaches 6 V. A narrower gap lets the + and − charges hold each other more tightly.'
			],
			callout: {
				kind: 'tip',
				text: '88.5 pF is 88.5 picofarads, $88.5 \\times 10^{-12}$ F: about a million times smaller than the 100 μF capacitor. The gap is drawn far bigger than it really is.'
			},
			changes: [
				'− the circuit',
				'~ the plates seen edge-on, at true proportions of length',
				'+ length and gap sliders'
			],
			metrics: edgeOn(10, 1).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'len', label: 'Plate length L (cm)', min: 10, max: 40, step: 10, value: 10 },
					{ key: 'gap', label: 'Gap d (mm)', min: 1, max: 4, step: 1, value: 1 }
				]
			},
			scene: edgeOn(10, 1).scene,
			live: (v) => edgeOn(Number(v.len), Number(v.gap))
		},
		{
			short: 'Why ε₀A/d',
			chapter: 'derive',
			title: 'The parallel-plate formula',
			body: [
				'Draw a Gaussian box around the left plate. The field is only in the gap, so its lines leave through one face, of area $A$: $EA = Q/\\varepsilon_0$, so $E = \\dfrac{Q}{\\varepsilon_0 A}$, the same everywhere in the gap. In a uniform field the voltage is the field times the distance, so $V = Ed = \\dfrac{Qd}{\\varepsilon_0 A}$.',
				'Divide: $C = \\dfrac{Q}{V} = \\dfrac{\\varepsilon_0 A}{d}$. The charge cancels, so $C$ depends only on the <b>area</b>, the <b>gap</b> and what fills it. For 0.01 m² and 0.001 m in air, $C = 88.5$ pF.'
			],
			callout: {
				kind: 'concept',
				text: 'Units: $\\dfrac{\\text{C}^2}{\\text{N m}^2} \\times \\dfrac{\\text{m}^2}{\\text{m}} = \\dfrac{\\text{C}^2}{\\text{N m}} = \\dfrac{\\text{C}^2}{\\text{J}} = \\dfrac{\\text{C}}{\\text{V}} = \\text{F}$, since 1 V = 1 J/C.'
			},
			changes: ['− sliders', '~ plates back to the big drawing', '+ the derivation'],
			metrics: { v: '6 V', q: '531 pC', c: '88.5 pF' },
			scene: { entities: derivation() }
		},
		{
			short: 'A farad is huge',
			chapter: 'insight',
			title: 'How big is one farad?',
			body: [
				'To make 1 F from plates 1 mm apart in air you would need $1.1 \\times 10^8$ m² of plate: <b>a square more than 10 km on each side</b>. That is why everyday capacitors are measured in μF, nF and pF.',
				'Real capacitors cheat. They use two long strips of metal foil with an insulating layer only micrometres thick between them, and roll the sandwich up into a small can. Area big, gap tiny.'
			],
			callout: {
				kind: 'insight',
				text: 'The insulator between the foils also raises the capacitance. The next lesson shows how.'
			},
			changes: ['− the plates', '+ rolled-up foil capacitor', '+ the size of one farad'],
			metrics: { v: '—', q: '—', c: '1 F' },
			scene: { entities: farad() }
		},
		{
			short: 'Two capacitors',
			chapter: 'explore',
			title: 'Side by side, and in a row',
			body: [
				'<b>Side by side</b> (in parallel), each capacitor gets the full 6 V and stores 600 μC. Together they store 1200 μC: like one capacitor with twice the plate area. Capacitances in parallel add: $C = C_1 + C_2$.',
				'<b>In a row</b> (in series), the 6 V is shared: 3 V each. The two inner plates are joined to each other and to nothing else, so they gain $-Q$ and $+Q$ from each other: every plate holds the same 300 μC. That is like one capacitor with twice the gap, so $C$ halves: $\\dfrac{1}{C} = \\dfrac{1}{C_1} + \\dfrac{1}{C_2}$.'
			],
			changes: ['− the roll', '+ one, two side by side, or two in a row'],
			metrics: combo('one').metrics,
			interact: {
				kind: 'toggle',
				key: 'combo',
				label: 'Circuit',
				value: 'one',
				options: [
					{ value: 'one', label: 'One' },
					{ value: 'par', label: 'Side by side' },
					{ value: 'ser', label: 'In a row' }
				]
			},
			scene: combo('one').scene,
			live: (v) => {
				const k = String(v.combo);
				return combo(k === 'par' || k === 'ser' ? k : 'one');
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A <b>capacitor</b> is two conductors separated by an insulator. Charging moves charge from one plate to the other: $+Q$ and $-Q$.</li><li>Current flows only while the charge changes. No charge crosses the gap.</li><li><b>Capacitance</b> $C = Q/V$, in farads: 1 F = 1 C/V. $Q$ is proportional to $V$.</li><li>Parallel plates: $C = \\dfrac{\\varepsilon_0 A}{d}$. Bigger area or smaller gap, more capacitance.</li><li>Parallel: $C = C_1 + C_2$. Series: $\\dfrac{1}{C} = \\dfrac{1}{C_1} + \\dfrac{1}{C_2}$.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: slide an insulator into the gap, and find out where the energy of a camera flash is stored.'
			},
			changes: ['− the combinations', '+ the rules'],
			metrics: { v: '6 V', q: '600 μC', c: '100 μF' },
			scene: {
				entities: {
					...charged(6),
					rules: panel(
						470,
						60,
						300,
						[
							'$\\pm Q$; none crosses the gap',
							'$C = Q/V$, 1 F = 1 C/V',
							'$C = \\dfrac{\\varepsilon_0 A}{d}$',
							'parallel: $C_1 + C_2$',
							'series: $\\dfrac{1}{C} = \\dfrac{1}{C_1} + \\dfrac{1}{C_2}$'
						],
						{ title: 'Rules', size: 17 }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'Two identical capacitors are joined <b>in series</b>. Compared with one of them, the pair’s capacitance is…',
			choices: [
				{ text: 'twice as big' },
				{ text: 'half as big', correct: true },
				{ text: 'the same' },
				{ text: 'a quarter as big' }
			],
			explain:
				'In series, $\\dfrac{1}{C} = \\dfrac{1}{C_1} + \\dfrac{1}{C_2} = \\dfrac{2}{C_1}$: like one capacitor with twice the gap, so half the capacitance.'
		},
		{
			kind: 'number',
			question: 'A 50 μF capacitor is charged to 12 V. How much charge is on each plate, in μC?',
			answer: 600,
			unit: 'μC',
			explain: '$Q = CV = 50\\ \\mu\\text{F} \\times 12\\ \\text{V} = 600\\ \\mu\\text{C}$.'
		}
	]
};

export default lesson;
