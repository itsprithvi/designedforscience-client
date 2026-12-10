import type { Entity, Tone } from '@dfs/engine';
import {
	axes,
	circle,
	counter,
	panel,
	plot,
	point,
	polygon,
	rect,
	segment,
	table,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/06-electricity-and-magnetism/06-electrical-power.md
 * No physics kit yet: the socket, geyser and extension board are rects and
 * counters, heating elements are zigzag open polygons, the circuit uses the
 * same symbols as series-and-parallel (cell plates, bulb circle with a cross
 * and an amber glow, ammeter circle with "A").
 *
 * Numbers: mains 230 V. I = P ÷ 230: LED 10 W 0.043 A, fan 75 W 0.33 A,
 * iron 1000 W 4.3 A, geyser 2000 W 8.7 A. R = 230² ÷ P: 26 Ω and 53 Ω.
 * Cord 0.2 Ω: heat 0.2 I². Month: 4.1 kWh a day × 30 = 123 units × ₹8 = ₹984;
 * a 1.5 kW AC adds 45 units for each hour a day.
 */

type Entities = Record<string, Entity>;

const MAINS = 230;
const RATE = 8;
/** Round to `d` significant figures and drop trailing zeros. */
const sig = (n: number, d = 2) => String(Number(n.toPrecision(d)));

// ── Circuit symbols (as in series-and-parallel) ─────────────────────────────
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

// ── Step 1: the geyser ──────────────────────────────────────────────────────
function socket(): Entities {
	return {
		plate: rect(60, 160, 120, 160, { tone: 'muted', fill: 0.15, width: 2 }),
		holeE: counter(120, 200, { r: 9, tone: 'ink' }),
		holeL: counter(98, 245, { r: 6, tone: 'ink' }),
		holeN: counter(142, 245, { r: 6, tone: 'ink' }),
		swRect: rect(102, 275, 36, 28, { tone: 'ink', fill: 0.35, width: 1.5 }),
		plateL: text(120, 345, '230 V socket', { size: 16 })
	};
}

function geyser(): Entities {
	return {
		cable: polygon([180, 245, 220, 250, 250, 285, 300, 290], { open: true, width: 4 }),
		tank: rect(300, 90, 140, 230, { tone: 'muted', fill: 0.25, width: 2.5 }),
		tankBand: rect(330, 150, 80, 50, { tone: 'ink', fill: 0.08, width: 1.5 }),
		tankW: text(370, 175, '2000 W', { size: 15 }),
		pipeC: segment(340, 320, 340, 380, { width: 6, tone: 'blue' }),
		pipeH: segment(400, 320, 400, 380, { width: 6, tone: 'error' }),
		tankL: text(370, 66, 'geyser', { size: 16 })
	};
}

function problem(): Entities {
	return {
		...socket(),
		...geyser(),
		plateCard: panel(490, 90, 270, ['Water heater (geyser)', '230 V ~ 50 Hz', '2000 W'], {
			title: 'Rating plate',
			size: 18
		}),
		qI: text(625, 270, 'Current: ? A', { size: 19, tone: 'unknown' }),
		qCost: text(625, 310, '30 minutes a day for a month: ₹ ?', { size: 17, tone: 'unknown' }),
		q: text(400, 30, 'How much current, and how much money?', { size: 20, tone: 'unknown' })
	};
}

// ── Step 2: P = V × I ───────────────────────────────────────────────────────
function bulbCircuit(): Entities {
	const L = 80;
	const R = 420;
	const T = 150;
	const B = 340;
	const cx = 250;
	const d = 16 * 0.7;
	return {
		...hwire('top', T, L, R, [[cx, 16]]),
		...hwire('bot', B, L, R, [[cx, 6]]),
		...vwire('left', L, T, B, []),
		...vwire('right', R, T, B, [[245, 15]]),
		cellP: segment(cx - 6, B - 22, cx - 6, B + 22, { width: 3 }),
		cellN: segment(cx + 6, B - 11, cx + 6, B + 11, { width: 7 }),
		cellL: text(cx, B + 40, '6 V', { size: 17 }),
		glow: circle(cx, T, 27, { tone: 'given', filled: true }),
		bulb: circle(cx, T, 16, { tone: 'ink' }),
		bulbX1: segment(cx - d, T - d, cx + d, T + d, { width: 2 }),
		bulbX2: segment(cx - d, T + d, cx + d, T - d, { width: 2 }),
		amm: circle(R, 245, 15, { tone: 'ink' }),
		ammA: text(R, 245, 'A', { size: 15 }),
		ammL: text(R + 40, 245, '2 A', { size: 17, tone: 'blue' }),
		pan: panel(
			490,
			100,
			280,
			[
				'Current 2 A: 2 C pass',
				'Voltage 6 V: 6 J from each C',
				'Energy: $2 \\times 6 = 12$ J',
				'$P = V \\times I = 12$ W',
				'$\\tfrac{\\text{J}}{\\text{C}} \\times \\tfrac{\\text{C}}{\\text{s}} = \\tfrac{\\text{J}}{\\text{s}} = \\text{W}$'
			],
			{ title: 'Each second', size: 17, highlight: 3 }
		)
	};
}

// ── Step 3: current from the mains ──────────────────────────────────────────
type Appliance = 'led' | 'fan' | 'iron' | 'geyser';
const APPLIANCES: Record<Appliance, { name: string; watts: number; caption: string }> = {
	led: { name: 'LED bulb', watts: 10, caption: 'A tiny current' },
	fan: { name: 'Ceiling fan', watts: 75, caption: 'Still well under 1 A' },
	iron: { name: 'Iron', watts: 1000, caption: 'A heater: several amperes' },
	geyser: { name: 'Geyser', watts: 2000, caption: 'Over 6 A: it needs the 16 A power socket' }
};
const BAR = { x: 100, y: 270, w: 600, h: 34, perA: 60 };

function mains(a: Appliance) {
	const { name, watts, caption } = APPLIANCES[a];
	const I = watts / MAINS;
	const amps = sig(I);
	const out: Entities = {
		name: text(400, 80, `${name}: ${watts} W`, { size: 26 }),
		work: text(400, 140, `$I = P \\div V = ${watts} \\div 230 \\approx ${amps}$ A`, {
			size: 22,
			w: 520
		}),
		barL: text(BAR.x, BAR.y - 24, 'current', { size: 16, anchor: 'start' }),
		barBox: rect(BAR.x, BAR.y, BAR.w, BAR.h, { tone: 'muted', fill: 0, width: 1.5 }),
		barFill: rect(BAR.x, BAR.y, BAR.perA * I, BAR.h, { tone: 'accent', fill: 0.6, width: 1.5 }),
		limit: segment(BAR.x + 6 * BAR.perA, BAR.y - 14, BAR.x + 6 * BAR.perA, BAR.y + BAR.h + 8, {
			width: 2.5,
			dashed: true,
			tone: 'error'
		}),
		limitL: text(BAR.x + 6 * BAR.perA, BAR.y - 30, '6 A socket', { size: 15, tone: 'error' }),
		cap: text(400, 400, caption, { size: 19 })
	};
	for (let k = 0; k <= 10; k += 2)
		out[`tick${k}`] = text(BAR.x + k * BAR.perA, BAR.y + BAR.h + 22, `${k} A`, {
			size: 14,
			tone: 'muted'
		});
	return {
		scene: { entities: out },
		metrics: { P: `${watts} W`, I: `${amps} A`, units: '?', cost: '?' }
	};
}

// ── Steps 4–5: heating elements ─────────────────────────────────────────────
/** A zigzag heating element centred at (cx, cy), half-width hw, with lead wires. */
function element(id: string, cx: number, cy: number, hw = 90, teeth = 9, amp = 22): Entities {
	const pts: number[] = [cx - hw - 30, cy, cx - hw, cy];
	for (let i = 0; i < teeth; i++) {
		const x = cx - hw + ((i + 0.5) * 2 * hw) / teeth;
		pts.push(x, cy + (i % 2 === 0 ? -amp : amp));
	}
	pts.push(cx + hw, cy, cx + hw + 30, cy);
	return {
		[id]: polygon(pts, { open: true, tone: 'error', width: 3.5 }),
		[`${id}T1`]: counter(cx - hw - 30, cy, { r: 5, tone: 'ink' }),
		[`${id}T2`]: counter(cx + hw + 30, cy, { r: 5, tone: 'ink' })
	};
}

function geyserOrIron(revealed: boolean): Entities {
	const sides: [string, number, string, string, string, string][] = [
		['g', 220, 'Geyser element', '2000 W on 230 V', '8.7 A', '26'],
		['i', 580, 'Iron element', '1000 W on 230 V', '4.3 A', '53']
	];
	const out: Entities = {};
	for (const [id, x, name, rating, amps, ohms] of sides) {
		Object.assign(out, element(`${id}El`, x, 200));
		out[`${id}Name`] = text(x, 105, name, { size: 19 });
		out[`${id}Rate`] = text(x, 138, rating, { size: 16, bold: false });
		out[`${id}Amp`] = text(x, 255, amps, { size: 18, tone: 'blue' });
		out[`${id}R`] = text(x, 300, revealed ? `R ≈ ${ohms} Ω` : 'R = ?', {
			size: 20,
			tone: revealed ? 'result' : 'unknown'
		});
		if (revealed)
			out[`${id}Work`] = text(
				x,
				345,
				`$230 \\div ${amps.replace(' A', '')} \\approx ${ohms}\\ \\Omega$`,
				{ size: 18 }
			);
	}
	return out;
}

function heatWave(id: string, x: number, y: number): Entities {
	const pts: number[] = [];
	for (let k = 0; k <= 12; k++) pts.push(x + 6 * Math.sin((k / 12) * 2 * Math.PI), y - 4 * k);
	return { [id]: polygon(pts, { open: true, tone: 'accent', width: 2.5 }) };
}

function heatPanel(): Entities {
	return {
		pan: panel(
			30,
			90,
			420,
			[
				'$P = V \\times I$ and $V = I \\times R$',
				'$P = (I \\times R) \\times I = I^2 R$',
				'$P = V \\times \\dfrac{V}{R} = \\dfrac{V^2}{R}$',
				'Geyser: $R = \\dfrac{V^2}{P} = \\dfrac{52\\,900}{2000} \\approx 26\\ \\Omega$'
			],
			{ title: 'Power and resistance', size: 18, highlight: 1 }
		),
		...element('gEl', 620, 230, 80, 8, 20),
		...heatWave('hw0', 570, 190),
		...heatWave('hw1', 620, 190),
		...heatWave('hw2', 670, 190),
		elR: text(620, 105, '26 Ω', { size: 18 }),
		elI: text(620, 285, '8.7 A', { size: 18, tone: 'blue' }),
		elHeat: text(620, 330, 'heat each second: $I^2 R$', { size: 18 })
	};
}

// ── Step 6: a hot cord ──────────────────────────────────────────────────────
const CORD_R = 0.2;
const F: Frame = { x: 470, y: 70, w: 290, h: 280, xmin: 0, xmax: 16, ymin: 0, ymax: 60 };
const heat = (I: number) => CORD_R * I * I;

function cord(I: number) {
	const P = heat(I);
	const tone: Tone = P < 5 ? 'muted' : P < 20 ? 'accent' : 'error';
	const curve: number[] = [];
	for (let k = 0; k <= 32; k++) curve.push(k / 2, heat(k / 2));
	const wave: number[] = [];
	for (let k = 0; k <= 20; k++) wave.push(130 + 8 * k, 175 + 22 * Math.sin((k / 20) * 3 * Math.PI));
	const P1 = sig(P, 3);
	return {
		scene: {
			entities: {
				board: rect(40, 80, 220, 60, { tone: 'muted', fill: 0.2, width: 2 }),
				s0: counter(80, 110, { r: 9, tone: 'ink' }),
				s1: counter(150, 110, { r: 9, tone: 'ink' }),
				s2: counter(220, 110, { r: 9, tone: 'ink' }),
				cordA: segment(130, 140, 130, 175, { width: 6, tone }),
				cordW: polygon(wave, { open: true, width: 6, tone }),
				plug: rect(270, 160, 40, 30, { tone: 'ink', fill: 0.35, width: 1.5 }),
				cordL: text(170, 245, 'cord: 0.2 Ω', { size: 17 }),
				work: text(220, 300, `$P = I^2 R = ${I}^2 \\times 0.2 = ${P1}$ W`, { size: 19, w: 380 }),
				ax: axes(F, { xstep: 4, ystep: 10, xlabel: 'current (A)', ylabel: 'heat in cord (W)' }),
				curve: plot(F, curve, { tone: 'error', width: 3 }),
				pt: point(F, I, P, { r: 7, tone: 'accent', guides: true })
			}
		},
		metrics: { P: `${P1} W (heat in cord)`, I: `${I} A`, units: '?', cost: '?' }
	};
}

// ── Step 7: a month of units ────────────────────────────────────────────────
function month(): Entities {
	return {
		tbl: table(
			30,
			80,
			[
				['Appliance', 'Power', 'Hours a day', 'kWh a day'],
				['6 LED bulbs', '60 W', '5 h', '0.3'],
				['2 fans', '150 W', '8 h', '1.2'],
				['Fridge', '150 W', '8 h', '1.2'],
				['TV', '100 W', '4 h', '0.4'],
				['Geyser', '2000 W', '0.5 h', '1.0'],
				['Total', '', '', '4.1']
			],
			{ colW: [140, 90, 120, 110], rowH: 38, size: 16, highlightRow: 5 }
		),
		pan: panel(
			500,
			100,
			278,
			[
				'Each day: 4.1 kWh',
				'Month: $4.1 \\times 30 = 123$ kWh',
				'Rate: ₹8 a unit',
				'Bill: 123 × ₹8 = ₹984'
			],
			{ title: 'This month', size: 17, highlight: 3 }
		),
		gNote: text(260, 380, 'geyser alone: 30 units, ₹240 a month', { size: 17, tone: 'result' })
	};
}

// ── Step 8: add an AC ───────────────────────────────────────────────────────
const MONTH_UNITS: [string, string, number][] = [
	['led', '6 LED bulbs', 9],
	['fan', '2 fans', 36],
	['fridge', 'Fridge', 36],
	['tv', 'TV', 12],
	['geyser', 'Geyser', 30]
];
const BASE_UNITS = 123;
const AC_KW = 1.5;
const PX_PER_UNIT = 300 / 360;

function withAC(hours: number) {
	const ac = AC_KW * hours * 30;
	const units = BASE_UNITS + ac;
	const out: Entities = {};
	const rows: [string, string, number, Tone][] = [
		...MONTH_UNITS.map(([id, n, u]): [string, string, number, Tone] => [id, n, u, 'teal']),
		['ac', 'AC', ac, 'error']
	];
	rows.forEach(([id, name, u, tone], i) => {
		const y = 80 + 48 * i;
		out[`${id}N`] = text(170, y, name, { size: 16, anchor: 'end' });
		out[`${id}B`] = rect(185, y - 14, u * PX_PER_UNIT, 28, { tone, fill: 0.55, width: 1.5 });
		out[`${id}V`] = text(195 + u * PX_PER_UNIT, y, String(u), { size: 16, anchor: 'start', tone });
	});
	out.tUnits = text(655, 150, `Units: ${units}`, { size: 22 });
	out.tBill = text(655, 200, `Bill: ₹${units * RATE}`, { size: 22, tone: 'result' });
	out.tAC = text(655, 250, `AC alone: ${ac} units`, { size: 16, tone: 'error' });
	out.cap = text(400, 400, 'Heating and cooling use the most energy', { size: 19 });
	return {
		scene: { entities: out },
		metrics: {
			P: '1500 W (AC)',
			I: '6.5 A (AC)',
			units: `${units} kWh`,
			cost: `₹${units * RATE}`
		}
	};
}

// ── Step 9: recap ───────────────────────────────────────────────────────────
function recap(): Entities {
	return {
		pan: panel(
			160,
			70,
			480,
			[
				'$P = V \\times I$',
				'Current from the mains: $I = P \\div V$',
				'$P = I^2 R = \\dfrac{V^2}{R}$',
				'Units (kWh) = kW × hours',
				'Bill = units × rate'
			],
			{ title: 'Electrical power', size: 19 }
		),
		note: text(400, 380, 'Geyser: 8.7 A, ₹240 a month', { size: 19, tone: 'result' })
	};
}

const lesson: LessonInput = {
	id: 'electrical-power',
	title: 'Electrical power, units and your bill',
	summary:
		'A geyser’s label says 230 V and 2000 W. From those two numbers, work out the current in its cable, why its cord must be thick, and what it adds to the monthly bill.',
	level: 'beginner',
	minutes: 10,
	version: 1,
	requires: ['resistance-and-ohms-law', 'power'],
	metrics: [
		{ key: 'P', label: 'Power' },
		{ key: 'I', label: 'Current' },
		{ key: 'units', label: 'Units (kWh)' },
		{ key: 'cost', label: 'Cost' }
	],
	goals: [
		{ text: 'Work out electrical power with $P = V \\times I$, and see why it is true', step: 2 },
		{ text: 'Find the current an appliance draws from the 230 V mains, $I = P \\div V$', step: 3 },
		{
			text: 'Use $P = I^2 R$ and $P = V^2 \\div R$, and explain why bigger currents heat wires much more',
			step: 6
		},
		{
			text: 'Work out a month’s units (kWh) and the bill in rupees from a list of appliances',
			step: 8
		}
	],
	steps: [
		{
			short: 'The geyser',
			chapter: 'problem',
			title: 'What does a geyser cost to run?',
			body: [
				'Ananya’s family heats bath water with a <b>geyser</b>, an electric water heater. Its rating plate says <b>230 V, 2000 W</b>. It runs for 30 minutes every morning.',
				'How much current flows through its cable? And what does it add to the electricity bill each month?'
			],
			callout: {
				kind: 'concept',
				text: 'The mains supply in Indian homes is 230 V. The “~” means alternating current, which goes back and forth 50 times a second (50 Hz). A later lesson explains it; for power, 230 V works like any other voltage.'
			},
			changes: ['+ wall socket and cable', '+ geyser with its rating plate', '+ the two questions'],
			metrics: { P: '2000 W', I: '?', units: '?', cost: '?' },
			scene: { entities: problem() }
		},
		{
			short: 'Volts times amps',
			chapter: 'derive',
			title: 'Power = voltage × current',
			body: [
				'Start small: a bulb on a 6 V cell, with 2 A flowing. <b>Voltage</b> is the energy each coulomb carries: 6 V means 6 J for every coulomb. <b>Current</b> is how many coulombs pass each second: 2 A means 2 C every second.',
				'So every second, 2 coulombs each give the bulb 6 J: $2 \\times 6 = 12$ J every second, which is 12 W. That is the rule: <b>power = voltage × current</b>, $P = V \\times I$.'
			],
			callout: {
				kind: 'warn',
				text: 'The bulb doesn’t use up current: 2 A flows in and 2 A flows out. What it takes is energy, 6 J from each coulomb that passes.'
			},
			changes: [
				'− socket and geyser',
				'+ 6 V cell, bulb and ammeter',
				'+ panel: energy each second'
			],
			metrics: { P: '12 W (bulb)', I: '2 A (bulb)', units: '?', cost: '?' },
			scene: { entities: bulbCircuit() }
		},
		{
			short: 'Current from the mains',
			chapter: 'explore',
			title: 'Which appliances pull big currents?',
			body: [
				'Turn $P = V \\times I$ round to find the current: $I = P \\div V$. Every appliance at home gets the same 230 V, so <b>the more power, the more current</b>.',
				'Try each one. The geyser draws $2000 \\div 230 \\approx 8.7$ A, which answers the first question. That is 200 times the LED bulb’s current.'
			],
			callout: {
				kind: 'tip',
				text: 'Heaters such as geysers, irons and room heaters pull the biggest currents. They plug into the big 16 A power socket, with thicker wires; the small 6 A socket is for lamps, fans and chargers. (Older sockets are marked 15 A and 5 A.)'
			},
			changes: [
				'− circuit and panel',
				'+ appliance, its power and its current',
				'+ current bar with the 6 A mark',
				'+ switch between four appliances'
			],
			metrics: mains('led').metrics,
			interact: {
				kind: 'toggle',
				key: 'app',
				label: 'Appliance',
				value: 'led',
				options: [
					{ value: 'led', label: 'LED bulb' },
					{ value: 'fan', label: 'Fan' },
					{ value: 'iron', label: 'Iron' },
					{ value: 'geyser', label: 'Geyser' }
				]
			},
			scene: mains('led').scene,
			live: (v) => {
				const a = String(v.app);
				return mains(a === 'fan' || a === 'iron' || a === 'geyser' ? a : 'led');
			}
		},
		{
			short: 'Geyser or iron?',
			chapter: 'predict',
			title: 'Which has the bigger resistance?',
			body: [
				'The geyser’s heating element turns 2000 W into heat; the iron’s turns 1000 W. Both run on 230 V. Which element has the bigger resistance?'
			],
			revealBody: [
				'<b>The iron’s element has the bigger resistance.</b> Ohm’s law, $R = V \\div I$, gives $230 \\div 8.7 \\approx 26$ Ω for the geyser and $230 \\div 4.3 \\approx 53$ Ω for the iron.',
				'On a fixed voltage, a smaller resistance lets more current through, and more current means more power. So the more powerful heater has the smaller resistance.'
			],
			changes: [
				'− current bar',
				'+ geyser and iron heating elements',
				'~ (after you answer) R ≈ 26 Ω and R ≈ 53 Ω'
			],
			metrics: { P: '2000 W and 1000 W', I: '8.7 A and 4.3 A', units: '?', cost: '?' },
			predict: {
				question: 'Which heating element has the bigger resistance?',
				choices: [
					{
						text: 'The geyser’s: more power needs more resistance',
						hint: 'On the same 230 V, a bigger resistance lets less current through, and less current means less power.'
					},
					{ text: 'The iron’s', correct: true },
					{
						text: 'They are the same: both run on 230 V',
						hint: 'The voltage is the same, but the currents are not: 8.7 A and 4.3 A. Ohm’s law says $R = V \\div I$.'
					}
				]
			},
			scene: { entities: geyserOrIron(false) },
			live: ({ revealed }) => (revealed ? { scene: { entities: geyserOrIron(true) } } : {})
		},
		{
			short: 'Heat in a resistance',
			chapter: 'derive',
			title: 'Two more ways to write power',
			body: [
				'Mix $P = V \\times I$ with Ohm’s law, $V = I \\times R$. Put $I \\times R$ in place of $V$ and you get $P = I^2 R$. Put $V \\div R$ in place of $I$ and you get $P = V^2 \\div R$.',
				'All three give the same power, so use the one that fits what you know. $P = I^2 R$ is <b>the heat made each second</b> in any resistance carrying a current. In a geyser element you want that heat; in a cable it is wasted.'
			],
			callout: {
				kind: 'concept',
				text: 'Current heating a resistance is called the heating effect of current (or Joule heating). It is what warms geysers, irons, toasters and the filament of an old bulb.'
			},
			changes: [
				'− the two elements',
				'+ panel: $P = I^2 R$ and $P = V^2 \\div R$',
				'+ glowing geyser element'
			],
			metrics: { P: '2000 W', I: '8.7 A', units: '?', cost: '?' },
			scene: { entities: heatPanel() }
		},
		{
			short: 'A hot cord',
			chapter: 'explore',
			title: 'Double the current, four times the heat',
			body: [
				'An extension cord has a small resistance, about 0.2 Ω for its two wires together. Drag the current up. The heat in the cord is $P = I^2 R$, so <b>doubling the current makes four times the heat</b>: 4 A gives 3.2 W, 8 A gives 12.8 W, 16 A gives 51.2 W.',
				'Fifty watts spread along a thin, coiled-up cord is enough to make it hot and soften its plastic.'
			],
			callout: {
				kind: 'warn',
				text: 'Don’t plug a geyser and an iron into one extension board. Their currents add, $8.7 + 4.3 \\approx 13$ A, and the heat in the cord jumps to about 34 W. Fuses and MCBs (miniature circuit breakers) cut off the supply when the current gets too big.'
			},
			changes: [
				'− panel and element',
				'+ extension board and cord',
				'+ graph of heat against current',
				'+ current slider'
			],
			metrics: cord(4).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'i', label: 'Current (A)', min: 2, max: 16, step: 2, value: 4 }]
			},
			scene: cord(4).scene,
			live: (v) => cord(Number(v.i))
		},
		{
			short: 'A month of units',
			chapter: 'technique',
			title: 'Adding up a month’s electricity',
			body: [
				'The meter counts <b>units</b>: kilowatt-hours. For each appliance, energy = power in kW × hours. The geyser: $2\\ \\text{kW} \\times 0.5\\ \\text{h} = 1$ kWh a day. In 30 days that is 30 units, so at ₹8 a unit it adds <b>₹240 a month</b>, the answer to the second question.',
				'Do the same for every row and add: 4.1 kWh a day, $4.1 \\times 30 = 123$ units in a month. The bill is $123 \\times 8 = $ <b>₹984</b>.'
			],
			callout: {
				kind: 'tip',
				text: 'Real bills often charge more per unit as you use more (called slabs), and add a fixed charge. Look at your own bill. Here one rate, ₹8 a unit, keeps the sums clear.'
			},
			changes: [
				'− board and graph',
				'+ table of appliances and their daily units',
				'+ panel: the month’s bill'
			],
			metrics: { P: '2000 W (geyser)', I: '8.7 A (geyser)', units: '123 kWh', cost: '₹984' },
			scene: { entities: month() }
		},
		{
			short: 'Add an AC',
			chapter: 'explore',
			title: 'What one air conditioner does to the bill',
			body: [
				'Summer comes and the family runs a 1.5 kW air conditioner. Drag the hours it runs each day. Each hour a day adds $1.5 \\times 30 = 45$ units a month.',
				'At 4 hours a day the AC uses 180 units, more than everything else put together. <b>Appliances that heat or cool</b> (ACs, geysers, irons) use the most energy; lights and fans cost little.'
			],
			callout: {
				kind: 'insight',
				text: 'Running a 1.5 kW AC for one hour uses as much energy as a 10 W LED bulb left on for 150 hours. To cut a bill, look at power × hours.'
			},
			changes: [
				'− table and panel',
				'+ bars of each appliance’s units',
				'+ an AC with an hours slider'
			],
			metrics: withAC(4).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'h', label: 'AC hours a day', min: 0, max: 8, step: 1, value: 4 }]
			},
			scene: withAC(4).scene,
			live: (v) => withAC(Number(v.h))
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Electrical power is voltage × current: $P = V \\times I$ (1 V × 1 A = 1 W).</li><li>On the 230 V mains, an appliance draws $I = P \\div V$: heaters draw several amperes.</li><li>With Ohm’s law, $P = I^2 R = V^2 \\div R$. Double the current and a wire heats four times as much, so fuses and MCBs guard against overloads.</li><li>The bill counts units (kWh) = power in kW × hours. Heating and cooling appliances use the most.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: a new kind of force. Magnets push and pull across a gap too, and electric currents turn out to make them.'
			},
			changes: ['− bars', '+ recap card'],
			metrics: {
				P: 'V × I',
				I: 'P ÷ V',
				units: 'kW × hours',
				cost: 'units × rate'
			},
			scene: { entities: recap() }
		}
	],
	quiz: [
		{
			kind: 'number',
			question: 'An iron runs on 230 V mains and draws 5 A. What is its power, in watts?',
			answer: 1150,
			unit: 'W',
			explain: '$P = V \\times I = 230 \\times 5 = 1150$ W.'
		},
		{
			kind: 'number',
			question: 'A 2000 W geyser runs for 30 minutes. How many units (kWh) does it use?',
			answer: 1,
			unit: 'kWh',
			explain: '2 kW × 0.5 h = 1 kWh, which is 1 unit on the bill.'
		},
		{
			kind: 'choice',
			question: 'The current in a wire doubles. The heating in the wire becomes…',
			choices: [
				{ text: 'twice as much' },
				{ text: 'four times as much', correct: true },
				{ text: 'half as much' },
				{ text: 'the same' }
			],
			explain:
				'$P = I^2 R$, so twice the current gives $2^2 = 4$ times the heating. Fuses and MCBs guard against this.'
		}
	]
};

export default lesson;
