import type { Entity } from '@dfs/engine';
import {
	axes,
	card,
	circle,
	counter,
	panel,
	plot,
	point,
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
 * Storyboard: curriculum/17-electronics/06-transistors.md
 * No physics kit yet: the n–p–n sandwich is three `rect`s with electron
 * `counter`s; the transistor symbol is a `circle` with a base bar, a
 * collector line and an emitter line with an arrow (as in 07-logic-gates);
 * lamps, resistors and the LDR are drawn as in emf-and-internal-resistance.
 *
 * Numbers: β = 100. Lamp 90 Ω on 9 V → at most 100 mA (ignoring the 0.2 V
 * left across a fully-on transistor), so fully on from I_B = 1.0 mA.
 * Night lamp: 4.7 kΩ over an LDR. Day 200 Ω → base at 9·200/4900 = 0.37 V
 * (off). Night 100 kΩ → I_B = (9 − 0.7)/4700 − 0.7/100 000 = 1.76 mA.
 * Amplifier: I_B = 0.5 ± a mA → I_C = 50 ± 100a mA, cut at 0 and 100 mA.
 */

type Entities = Record<string, Entity>;

const BETA = 100;
const I_MAX = 100; // mA: 9 V across the 90 Ω lamp

/** Round to at most 2 decimals and drop trailing zeros. */
const fmt = (n: number) => String(Number(n.toFixed(2)));
/** Collector current (mA) for a base current (mA). */
const icOf = (ib: number) => Math.min(BETA * ib, I_MAX);

// ── Symbols ────────────────────────────────────────────────────────────────

function lamp(id: string, x: number, y: number, glow: number, r = 16): Entities {
	const d = r * 0.7;
	return {
		[`${id}Glow`]: circle(x, y, r + 11, { tone: 'given', filled: true, alpha: glow }),
		[`${id}C`]: circle(x, y, r, { tone: 'ink' }),
		[`${id}X1`]: segment(x - d, y - d, x + d, y + d, { width: 2 }),
		[`${id}X2`]: segment(x - d, y + d, x + d, y - d, { width: 2 })
	};
}

/**
 * The n–p–n transistor symbol centred on (cx, cy). The collector and emitter
 * wires leave at x = cx + 18, ending r + 25 above and below; the base wire
 * starts at x = cx − r − 25.
 */
function transistor(id: string, cx: number, cy: number, r: number, letters = false): Entities {
	const x = cx + 18;
	const out: Entities = {
		[`${id}O`]: circle(cx, cy, r, { tone: 'ink' }),
		[`${id}Bar`]: segment(cx - 14, cy - 24, cx - 14, cy + 24, { width: 4 }),
		[`${id}B`]: segment(cx - r - 25, cy, cx - 14, cy, { width: 3 }),
		[`${id}C1`]: segment(cx - 14, cy - 10, x, cy - 32, { width: 3 }),
		[`${id}C2`]: segment(x, cy - 32, x, cy - r - 25, { width: 3 }),
		[`${id}E1`]: segment(cx - 14, cy + 10, x, cy + 32, { width: 3, arrow: 'end' }),
		[`${id}E2`]: segment(x, cy + 32, x, cy + r + 25, { width: 3 })
	};
	if (letters) {
		out[`${id}BL`] = text(cx - r - 38, cy, 'B', { size: 17 });
		out[`${id}CL`] = text(x + 16, cy - r - 15, 'C', { size: 17 });
		out[`${id}EL`] = text(x + 16, cy + r + 15, 'E', { size: 17 });
	}
	return out;
}

// ── Step 1: sensor, lamp and a question mark ───────────────────────────────
function puzzle(): Entities {
	return {
		sens: circle(140, 180, 32, { tone: 'ink' }),
		sensA1: segment(80, 112, 112, 152, { width: 2, arrow: 'end' }),
		sensA2: segment(108, 100, 136, 144, { width: 2, arrow: 'end' }),
		sensL: text(140, 240, 'light sensor', { size: 17 }),
		sensV: text(140, 268, 'can give under 2 mA', { size: 16, tone: 'accent' }),
		thin: segment(190, 180, 290, 180, { width: 2, tone: 'accent', arrow: 'end' }),
		box: rect(310, 130, 180, 100, { tone: 'unknown', dashed: true, fill: 0.08 }),
		boxQ: text(400, 180, '?', { size: 40, tone: 'unknown' }),
		thick: segment(510, 180, 590, 180, { width: 8, tone: 'accent', arrow: 'end' }),
		...lamp('big', 650, 180, 0, 28),
		bigL: text(650, 240, 'lamp', { size: 17 }),
		bigV: text(650, 268, 'needs 100 mA', { size: 16, tone: 'accent' }),
		q: text(400, 360, 'How can a tiny current control a big one?', { size: 22, tone: 'unknown' })
	};
}

// ── Steps 2–4: the n–p–n sandwich ──────────────────────────────────────────
function sandwich(): Entities {
	return {
		em: rect(90, 150, 160, 100, { tone: 'blue', fill: 0.15 }),
		ba: rect(250, 150, 40, 100, { tone: 'accent', fill: 0.3 }),
		co: rect(290, 150, 190, 100, { tone: 'blue', fill: 0.15 }),
		emL: text(170, 128, 'emitter (n)', { size: 15, tone: 'blue' }),
		baL: text(270, 128, 'base (p)', { size: 15, tone: 'accent' }),
		coL: text(385, 128, 'collector (n)', { size: 15, tone: 'blue' }),
		wE: segment(28, 200, 90, 200, { width: 3 }),
		wC: segment(480, 200, 545, 200, { width: 3 }),
		wB: segment(270, 250, 270, 320, { width: 3 }),
		eL: text(57, 228, 'E, 0 V', { size: 15 }),
		cL: text(514, 228, 'C, 9 V', { size: 15 }),
		bL: text(270, 342, 'B, 0.7 V', { size: 15 }),
		thin: text(270, 395, 'the base is thin and lightly doped', { size: 15, tone: 'muted' })
	};
}

/** Twelve electrons: at the emitter edge, or (after) 11 in the collector and 1 down the base. */
function electrons(after: boolean): Entities {
	const out: Entities = {};
	for (let i = 0; i < 12; i++) {
		const row = i % 2;
		const col = Math.floor(i / 2);
		let x = 120 + 22 * col;
		let y = 185 + 30 * row;
		if (after) {
			if (i === 0) {
				x = 270;
				y = 292;
			} else {
				const j = i - 1;
				x = 310 + 30 * Math.floor(j / 2);
				y = 185 + 30 * (j % 2);
			}
		}
		out[`e${i}`] = counter(x, y, { r: 7, tone: 'accent' });
	}
	return out;
}

function guesses(revealed: boolean): Entities {
	return {
		head: text(660, 95, 'Out of 100 electrons:', { size: 18 }),
		c0: card(660, 160, 'base wire: ?', {
			w: 210,
			h: 56,
			size: 16,
			tone: 'unknown',
			back: 'base wire: about 1',
			backTone: 'accent',
			flip: revealed ? 1 : 0
		}),
		c1: card(660, 250, 'collector: ?', {
			w: 210,
			h: 56,
			size: 16,
			tone: 'unknown',
			back: 'collector: about 99',
			backTone: 'result',
			flip: revealed ? 1 : 0
		})
	};
}

// ── Step 5: base current against collector current ─────────────────────────
const FT: Frame = { x: 410, y: 70, w: 330, h: 250, xmin: 0, xmax: 1.5, ymin: 0, ymax: 120 };
const T5 = { cx: 214, cy: 260, r: 38 };

function driver(ib: number) {
	const ic = icOf(ib);
	const x = T5.cx + 18;
	const ground = T5.cy + T5.r + 25;
	const state =
		ib === 0
			? 'off: no base current'
			: ic >= I_MAX
				? 'fully on: the lamp limits it to 100 mA'
				: 'in between: $I_C = 100\\,I_B$';
	const entities: Entities = {
		rail: text(x, 40, '+9 V', { size: 17 }),
		w1: segment(x, 58, x, 124, { width: 3 }),
		...lamp('lamp', x, 140, 0.8 * (ic / I_MAX) ** 2),
		lampL: text(x + 34, 140, 'lamp, 90 Ω', { size: 15, anchor: 'start' }),
		w2: segment(x, 156, x, T5.cy - T5.r - 25, { width: 3 }),
		icL: text(x + 16, 182, `$I_C$ = ${fmt(ic)} mA`, { size: 16, anchor: 'start', tone: 'result' }),
		...transistor('tr', T5.cx, T5.cy, T5.r),
		g1: segment(x - 20, ground, x + 20, ground, { width: 3 }),
		g2: segment(x - 13, ground + 8, x + 13, ground + 8, { width: 3 }),
		g3: segment(x - 6, ground + 16, x + 6, ground + 16, { width: 3 }),
		gL: text(x, ground + 38, '0 V', { size: 15 }),
		ibA: segment(60, T5.cy, T5.cx - T5.r - 25, T5.cy, { width: 3, tone: 'accent', arrow: 'end' }),
		ibL: text(100, T5.cy - 22, '$I_B$', { size: 17, tone: 'accent' }),
		ibV: text(100, T5.cy + 26, `${fmt(ib)} mA`, { size: 16, tone: 'accent' }),
		graph: axes(FT, {
			xstep: 0.5,
			ystep: 20,
			xlabel: 'base current (mA)',
			ylabel: 'collector current (mA)'
		}),
		curve: plot(FT, [0, 0, 1, I_MAX, 1.5, I_MAX], { tone: 'blue' }),
		now: point(FT, ib, ic, { tone: 'result', guides: true }),
		state: text(575, 405, state, { size: 16, tone: ic >= I_MAX ? 'result' : 'ink' })
	};
	return {
		scene: { entities },
		metrics: {
			ib: `${fmt(ib)} mA`,
			ic: `${fmt(ic)} mA`,
			gain: ic >= I_MAX ? 'fully on' : '100'
		}
	};
}

// ── Step 6: the night lamp ─────────────────────────────────────────────────
const T6 = { cx: 300, cy: 230, r: 38 };
type Time = 'day' | 'night';

function nightLamp(t: Time) {
	const night = t === 'night';
	const x = T6.cx + 18;
	const entities: Entities = {
		rail: text(209, 30, '+9 V', { size: 17 }),
		top: segment(100, 50, x, 50, { width: 3 }),
		w1: segment(x, 50, x, 89, { width: 3 }),
		...lamp('lamp', x, 105, night ? 0.8 : 0),
		lampL: text(x + 34, 105, night ? 'lamp on' : 'lamp off', {
			size: 15,
			anchor: 'start',
			tone: night ? 'result' : 'muted'
		}),
		w2: segment(x, 121, x, T6.cy - T6.r - 25, { width: 3 }),
		...transistor('tr', T6.cx, T6.cy, T6.r),
		w3: segment(x, T6.cy + T6.r + 25, x, 390, { width: 3 }),
		bot: segment(100, 390, x, 390, { width: 3 }),
		gL: text(209, 412, '0 V', { size: 17 }),
		rw1: segment(100, 50, 100, 75, { width: 3 }),
		res: rect(87, 75, 26, 80, { fill: 0, width: 2.5 }),
		resL: text(122, 115, '4.7 kΩ', { size: 15, anchor: 'start' }),
		rw2: segment(100, 155, 100, 280, { width: 3 }),
		node: counter(100, T6.cy, { r: 5, tone: 'ink' }),
		bw: segment(100, T6.cy, T6.cx - T6.r - 25, T6.cy, { width: 3 }),
		ldr: rect(87, 280, 26, 80, { fill: 0, width: 2.5 }),
		ldrA1: segment(42, 266, 80, 292, { width: 2, arrow: 'end', tone: 'given' }),
		ldrA2: segment(42, 300, 80, 326, { width: 2, arrow: 'end', tone: 'given' }),
		ldrL: text(122, 320, night ? 'LDR, 100 kΩ' : 'LDR, 200 Ω', { size: 15, anchor: 'start' }),
		rw3: segment(100, 360, 100, 390, { width: 3 }),
		work: panel(
			450,
			100,
			325,
			night
				? ['LDR: 100 kΩ', '$I_B \\approx 1.8$ mA', 'more than 1.0 mA', 'fully on: lamp lit']
				: ['LDR: 200 Ω', 'base at 0.37 V', 'below 0.7 V: no $I_B$', 'lamp off'],
			{ title: night ? 'Night' : 'Day', size: 17 }
		)
	};
	return {
		scene: { entities },
		metrics: night
			? { ib: '1.8 mA', ic: '100 mA', gain: 'fully on' }
			: { ib: '0 mA', ic: '0 mA', gain: '100' }
	};
}

// ── Step 7: input and output waves ─────────────────────────────────────────
const FB: Frame = { x: 90, y: 50, w: 380, h: 110, xmin: 0, xmax: 2, ymin: 0, ymax: 1.5 };
const FC: Frame = { x: 90, y: 230, w: 380, h: 150, xmin: 0, xmax: 2, ymin: 0, ymax: 150 };

function amplifier(a: number) {
	const ibAt = (t: number) => Math.max(0, 0.5 + a * Math.sin(2 * Math.PI * t));
	const cut = a > 0.5 + 1e-9;
	const entities: Entities = {
		inAx: axes(FB, { xstep: 1, ystep: 0.5, ylabel: 'base current (mA)' }),
		inW: plot(FB, sample(FB, ibAt, 160), { tone: 'accent' }),
		outAx: axes(FC, { xstep: 1, ystep: 50, xlabel: 'time', ylabel: 'collector current (mA)' }),
		outW: plot(
			FC,
			sample(FC, (t) => icOf(ibAt(t)), 160),
			{ tone: 'result' }
		),
		full: segment(sx(FC, 0), sy(FC, I_MAX), sx(FC, 2), sy(FC, I_MAX), {
			width: 1.5,
			tone: 'muted',
			dashed: true
		}),
		fullL: text(478, sy(FC, I_MAX), 'fully on', { size: 15, anchor: 'start', tone: 'muted' }),
		work: panel(
			565,
			110,
			210,
			[
				a === 0 ? 'input: 0.5 mA' : `input: 0.5 ± ${fmt(a)} mA`,
				a === 0 ? 'output: 50 mA' : `output: 50 ± ${fmt(BETA * a)} mA`,
				cut ? 'too big: cut off' : '100 times bigger'
			],
			{ size: 16, highlight: cut ? 2 : undefined }
		)
	};
	return {
		scene: { entities },
		metrics: {
			ib: a === 0 ? '0.5 mA' : `0.5 ± ${fmt(a)} mA`,
			ic: cut ? 'cut off' : a === 0 ? '50 mA' : `50 ± ${fmt(BETA * a)} mA`,
			gain: '100'
		}
	};
}

const AT_HALF = { ib: '0.5 mA', ic: '50 mA', gain: '100' };

const lesson: LessonInput = {
	id: 'transistors',
	title: 'Transistors: switches and amplifiers',
	summary:
		'A light sensor can only give a couple of milliamperes, but the garden lamp needs 100 mA. A transistor lets the tiny current control the big one.',
	level: 'advanced',
	minutes: 10,
	version: 1,
	requires: ['pn-junction'],
	metrics: [
		{ key: 'ib', label: 'Base current' },
		{ key: 'ic', label: 'Collector current' },
		{ key: 'gain', label: 'Current gain' }
	],
	goals: [
		{ text: 'Describe an n–p–n transistor as an emitter, a thin base and a collector', step: 2 },
		{ text: 'Explain why almost all the electrons from the emitter reach the collector', step: 3 },
		{ text: 'Use $I_C = \\beta I_B$ and $I_E = I_B + I_C$', step: 4 },
		{ text: 'Use a transistor as a switch, off or fully on', step: 6 },
		{
			text: 'Explain how a transistor amplifies a small signal, and where the energy comes from',
			step: 7
		}
	],
	steps: [
		{
			short: 'A garden lamp',
			chapter: 'problem',
			title: 'Can a tiny current switch on a big one?',
			body: [
				'A garden lamp should switch itself on at dusk. A light sensor can tell when it gets dark, but the current it can give is tiny: under 2 mA. The lamp needs 100 mA, more than 50 times as much.',
				'<b>How can a tiny current switch on, or even control, a much bigger one?</b> The answer sits in every phone and computer, billions of times over.'
			],
			callout: {
				kind: 'concept',
				text: '1 mA (milliampere) is a thousandth of an ampere: $1\\ \\text{mA} = 0.001$ A.'
			},
			changes: ['+ light sensor and lamp', '+ their currents', '+ the question'],
			metrics: { ib: '?', ic: '?', gain: '?' },
			scene: { entities: puzzle() }
		},
		{
			short: 'Two junctions',
			chapter: 'insight',
			title: 'A sandwich of n, p and n',
			body: [
				'A <b>transistor</b> (here an n–p–n type) is a sandwich: an n-type <b>emitter</b>, a very thin p-type <b>base</b>, and an n-type <b>collector</b>. It has two p–n junctions, back to back.',
				'The base is 0.7 V above the emitter, so the emitter–base junction is forward biased and conducts. The collector is at 9 V, so the base–collector junction is reverse biased: on its own, it would block.'
			],
			callout: {
				kind: 'concept',
				text: 'The emitter is heavily doped, so it has plenty of free electrons to send. The base is thin and lightly doped, so it has few holes.'
			},
			changes: ['− sensor and lamp', '+ n–p–n sandwich with its three wires', '+ circuit symbol'],
			metrics: { ib: '?', ic: '?', gain: '?' },
			scene: {
				entities: {
					...sandwich(),
					...transistor('sym', 665, 200, 45, true),
					symL: text(665, 300, 'circuit symbol', { size: 15, tone: 'muted' })
				}
			}
		},
		{
			short: 'Where do they go?',
			chapter: 'predict',
			title: '100 electrons enter the base',
			body: [
				'Electrons pour from the emitter into the base. The base wire is the + connection right next to them. Out of every 100 electrons that enter the base, how many leave through the base wire?'
			],
			revealBody: [
				'<b>Only about 1 in 100 leaves through the base.</b> The base is so thin, with so few holes, that almost every electron reaches the base–collector junction before it meets a hole or the base wire.',
				'There, the junction’s electric field sweeps it across into the collector. So the collector current is about 99 times the base current.'
			],
			changes: [
				'− symbol',
				'+ electrons arriving from the emitter',
				'~ (after you answer) the electrons move and the cards turn over'
			],
			metrics: { ib: '?', ic: '?', gain: '?' },
			predict: {
				question: 'Of 100 electrons entering the base…',
				choices: [
					{
						text: 'about 50 leave by the base wire: the current splits evenly',
						hint: 'The two ways out are not alike. The base is very thin, and the collector junction is right next door.'
					},
					{
						text: 'all 100 leave by the base wire: it is the nearest + connection',
						hint: 'Most electrons cross the thin base before they ever reach its wire or one of its few holes.'
					},
					{ text: 'about 1 leaves by the base wire; 99 cross into the collector', correct: true }
				]
			},
			scene: { entities: { ...sandwich(), ...electrons(false), ...guesses(false) } },
			live: ({ revealed }) =>
				revealed
					? { scene: { entities: { ...sandwich(), ...electrons(true), ...guesses(true) } } }
					: {}
		},
		{
			short: 'Current gain',
			chapter: 'derive',
			title: 'A small current controls one 100 times bigger',
			body: [
				'Call the base current $I_B$ and the collector current $I_C$. Their ratio is the transistor’s <b>current gain</b>, $\\beta$ (beta): here about 100. So $I_C = \\beta I_B$.',
				'Every electron leaves by one of the two wires, so the emitter current is the sum: $I_E = I_B + I_C$. Feed 0.5 mA into the base and 50 mA flows through the collector. <b>The small current controls the big one.</b>'
			],
			callout: {
				kind: 'tip',
				text: 'Real transistors have $\\beta$ anywhere from about 50 to 500, and it varies from one to the next. Good circuits are designed not to depend on its exact value.'
			},
			changes: ['− cards', '+ the three currents', '+ working panel'],
			metrics: AT_HALF,
			scene: {
				entities: {
					...sandwich(),
					...electrons(true),
					iE: text(57, 178, '$I_E$', { size: 17, tone: 'accent' }),
					iC: text(514, 178, '$I_C$', { size: 17, tone: 'result' }),
					iB: text(290, 292, '$I_B$', { size: 17, tone: 'accent', anchor: 'start' }),
					work: panel(
						558,
						80,
						217,
						[
							'$\\beta = I_C / I_B \\approx 100$',
							'$I_B = 0.5$ mA',
							'$I_C = 100 \\times 0.5 = 50$ mA',
							'$I_E = I_B + I_C = 50.5$ mA'
						],
						{ title: 'The currents', size: 16 }
					)
				}
			}
		},
		{
			short: 'Turn up the base',
			chapter: 'explore',
			title: 'Off, in between, fully on',
			body: [
				'Now the transistor drives a lamp from a 9 V supply. Drag the base current. With no base current, it is <b>off</b>: no collector current. In between, the collector current follows $I_C = 100\\,I_B$.',
				'At 1.0 mA it stops rising: the 90 Ω lamp allows at most $9 \\div 90 = 0.1$ A = 100 mA. The transistor is now <b>fully on</b>, like a closed switch, and more base current changes nothing.'
			],
			callout: {
				kind: 'concept',
				text: 'A fully-on transistor still keeps about 0.2 V across it; we ignore that here. Switches use only off and fully on. Amplifiers work in between.'
			},
			changes: [
				'− sandwich',
				'+ transistor driving a lamp',
				'+ graph of collector current against base current',
				'+ base current slider'
			],
			metrics: driver(0.5).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'ib', label: 'Base current (mA)', min: 0, max: 1.5, step: 0.1, value: 0.5 }
				]
			},
			scene: driver(0.5).scene,
			live: (v) => driver(Math.min(1.5, Math.max(0, Math.round(Number(v.ib) * 10) / 10)))
		},
		{
			short: 'Night lamp',
			chapter: 'explore',
			title: 'A switch that knows when it’s dark',
			body: [
				'Here the light sensor is an <b>LDR</b> (light-dependent resistor): its resistance is low in light and high in the dark. It shares the 9 V with a 4.7 kΩ resistor, and the base is joined between them.',
				'In daylight the LDR holds the base at only 0.37 V. The base–emitter junction needs about 0.7 V to conduct, so the lamp stays off. At night, the current through the 4.7 kΩ resistor flows into the base instead, and switches the transistor fully on. Switch between day and night.'
			],
			callout: {
				kind: 'insight',
				text: 'This is the transistor as a <b>switch</b>: only off or fully on. A phone’s chip uses billions of tiny transistors as switches.'
			},
			changes: ['− graph', '+ LDR and resistor sharing the 9 V', '+ day / night switch'],
			metrics: nightLamp('day').metrics,
			interact: {
				kind: 'toggle',
				key: 'time',
				label: 'Time of day',
				value: 'day',
				options: [
					{ value: 'day', label: 'Day' },
					{ value: 'night', label: 'Night' }
				]
			},
			scene: nightLamp('day').scene,
			live: (v) => nightLamp(String(v.time) === 'night' ? 'night' : 'day')
		},
		{
			short: 'Amplifier',
			chapter: 'explore',
			title: 'A small wiggle becomes a big one',
			body: [
				'Set the base current to 0.5 mA, halfway, and add a small wiggle, like the signal from a microphone. Drag the size of the wiggle.',
				'The collector current copies the wiggle <b>100 times bigger</b>: an <b>amplifier</b>. Make the wiggle bigger than 0.5 mA and the output hits off and fully on. Its tops and bottoms are cut off, and music would sound harsh.'
			],
			callout: {
				kind: 'warn',
				text: 'A transistor doesn’t create energy. The big current comes from the 9 V supply; the small base current only controls how much flows, like a hand on a tap.'
			},
			changes: ['− night-lamp circuit', '+ input and output graphs', '+ wiggle slider'],
			metrics: amplifier(0.2).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'a', label: 'Wiggle size (mA)', min: 0, max: 0.8, step: 0.1, value: 0.2 }]
			},
			scene: amplifier(0.2).scene,
			live: (v) => amplifier(Math.min(0.8, Math.max(0, Math.round(Number(v.a) * 10) / 10)))
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A <b>transistor</b> is an n–p–n sandwich: emitter, thin base, collector.</li><li>About 99 in 100 electrons from the emitter cross the base into the collector, so $I_C = \\beta I_B$ with $\\beta \\approx 100$, and $I_E = I_B + I_C$.</li><li>As a <b>switch</b> it is off or fully on; as an <b>amplifier</b> it works in between and copies a small signal, bigger.</li><li>The energy comes from the supply; the base current only controls it.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: join transistor switches together and they can make decisions: AND, OR and NOT. That is how a computer works things out.'
			},
			changes: ['− graphs', '+ transistor symbol with the two rules', '+ recap card'],
			metrics: AT_HALF,
			scene: {
				entities: {
					...transistor('tr', 190, 170, 50, true),
					r1: text(200, 330, '$I_C = \\beta I_B$', { size: 24 }),
					r2: text(200, 380, '$I_E = I_B + I_C$', { size: 24 }),
					rules: panel(
						400,
						60,
						375,
						[
							'n–p–n: emitter, thin base, collector',
							'99 in 100 electrons → collector',
							'$I_C = \\beta I_B$, $\\beta \\approx 100$',
							'Switch: off or fully on',
							'Amplifier: works in between',
							'Energy comes from the supply'
						],
						{ title: 'Rules', size: 16 }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'A transistor has $\\beta = 100$ and a base current of 0.20 mA. What is the emitter current?',
			answer: 20.2,
			tolerance: 0.01,
			unit: 'mA',
			explain: '$I_C = \\beta I_B = 20$ mA, and $I_E = I_B + I_C = 0.20 + 20 = 20.2$ mA.'
		},
		{
			kind: 'choice',
			question:
				'A transistor amplifier gives out a bigger signal than it takes in. The extra energy comes from…',
			choices: [
				{ text: 'the base current' },
				{ text: 'the transistor itself' },
				{ text: 'the power supply', correct: true },
				{ text: 'the signal source' }
			],
			explain:
				'The small base current only controls the collector current; the energy is drawn from the supply.'
		},
		{
			kind: 'choice',
			question: 'The base of a transistor is made very thin so that…',
			choices: [
				{ text: 'the transistor is cheaper' },
				{ text: 'most electrons from the emitter cross into the collector', correct: true },
				{ text: 'no current flows in the base at all' },
				{ text: 'the transistor can glow' }
			],
			explain:
				'In a thin base few electrons meet holes, so about 99 in 100 reach the collector, which makes $\\beta$ large.'
		}
	]
};

export default lesson;
