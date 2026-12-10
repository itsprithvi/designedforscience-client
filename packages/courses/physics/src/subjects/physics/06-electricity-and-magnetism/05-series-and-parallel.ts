import type { Entity, Tone } from '@dfs/engine';
import { circle, counter, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/06-electricity-and-magnetism/05-series-and-parallel.md
 * No physics kit yet: circuits are drawn from math-2d pieces. Wires are
 * segments that stop at each symbol; a cell is two plates (long thin +,
 * short thick −); a bulb is a circle with a cross and a yellow glow behind it
 * (alpha 0 when dark); a resistor is an outline box; an ammeter is a circle
 * with "A", as in the current lesson. In step 2 wires carrying current are blue, dead wires grey.
 *
 * Numbers: cell 9 V. Series 3 Ω + 6 Ω = 9 Ω, I = 1 A, 3 V + 6 V.
 * Parallel: 9 ÷ 3 = 3 A, 9 ÷ 6 = 1.5 A, 4.5 A in all, R = 9 ÷ 4.5 = 2 Ω.
 */

type Entities = Record<string, Entity>;

const LIVE: Tone = 'blue';
const DEAD: Tone = 'muted';
const CELL_V = 9;
const R1 = 3;

/** Round to at most 2 decimals and drop trailing zeros. */
const fmt = (n: number) => String(Number(n.toFixed(2)));

// ── Circuit symbols ─────────────────────────────────────────────────────────

/**
 * A horizontal wire from x1 to x2 at height y, broken at each symbol
 * (centre cx, half-width h). Pieces get ids `${id}0`, `${id}1`, …
 */
function hwire(
	id: string,
	y: number,
	x1: number,
	x2: number,
	gaps: [number, number][],
	tone: Tone = 'ink'
): Entities {
	const out: Entities = {};
	let x = x1;
	const cuts = [...gaps].sort((a, b) => a[0] - b[0]);
	cuts.forEach(([cx, h], i) => {
		out[`${id}${i}`] = segment(x, y, cx - h, y, { width: 3, tone });
		x = cx + h;
	});
	out[`${id}${cuts.length}`] = segment(x, y, x2, y, { width: 3, tone });
	return out;
}

/** A vertical wire from y1 to y2 at x, broken at each symbol (centre cy, half-height h). */
function vwire(
	id: string,
	x: number,
	y1: number,
	y2: number,
	gaps: [number, number][],
	tone: Tone = 'ink'
): Entities {
	const out: Entities = {};
	let y = y1;
	gaps.forEach(([cy, h], i) => {
		out[`${id}${i}`] = segment(x, y, x, cy - h, { width: 3, tone });
		y = cy + h;
	});
	out[`${id}${gaps.length}`] = segment(x, y, x, y2, { width: 3, tone });
	return out;
}

const CELL_GAP = 6;
/** A cell on a horizontal wire: long thin plate (+) on the left, short thick plate (−) on the right. */
const cell = (id: string, x: number, y: number): Entities => ({
	[`${id}P`]: segment(x - CELL_GAP, y - 22, x - CELL_GAP, y + 22, { width: 3 }),
	[`${id}N`]: segment(x + CELL_GAP, y - 11, x + CELL_GAP, y + 11, { width: 7 })
});

const LAMP_R = 16;
/** A bulb symbol: circle with a cross; `glow` 0–1 lights it up. */
function lamp(id: string, x: number, y: number, glow: number): Entities {
	const d = LAMP_R * 0.7;
	return {
		[`${id}Glow`]: circle(x, y, 27, { tone: 'given', filled: true, alpha: glow }),
		[`${id}C`]: circle(x, y, LAMP_R, { tone: 'ink' }),
		[`${id}X1`]: segment(x - d, y - d, x + d, y + d, { width: 2 }),
		[`${id}X2`]: segment(x - d, y + d, x + d, y - d, { width: 2 })
	};
}

const RES_H = 32;
/** A resistor box on a horizontal wire. */
const resistor = (id: string, x: number, y: number): Entities => ({
	[id]: rect(x - RES_H, y - 13, 2 * RES_H, 26, { fill: 0, width: 2.5 })
});

const AMM_R = 15;
const ammeter = (id: string, x: number, y: number): Entities => ({
	[id]: circle(x, y, AMM_R, { tone: 'ink' }),
	[`${id}A`]: text(x, y, 'A', { size: 15 })
});

const dot = (id: string, x: number, y: number): Entities => ({
	[id]: counter(x, y, { r: 5, tone: 'ink' })
});

// ── Step 1: lights out ──────────────────────────────────────────────────────
function lightsOut(): Entities {
	const wave = (x: number) => 200 + 16 * Math.sin(((x - 40) / 80) * Math.PI);
	const pts: number[] = [];
	for (let x = 40; x <= 360; x += 10) pts.push(x, wave(x));
	const out: Entities = {
		string: polygon(pts, { open: true, width: 2.5, tone: 'teal' })
	};
	for (let i = 0; i < 8; i++) {
		const x = 60 + 40 * i;
		out[`fl${i}`] = counter(x, wave(x), { r: 11, tone: 'muted', crossed: i === 4 });
	}
	out.flNote = text(200, 290, 'one bulb broken: all 8 go dark', { size: 17 });
	out.roof = polygon([430, 160, 605, 90, 780, 160], { tone: 'accent', fill: 0.3, width: 2 });
	out.walls = rect(450, 160, 310, 210, { tone: 'muted', fill: 0.12, width: 2 });
	out.divide = segment(605, 160, 605, 370, { width: 2, tone: 'muted' });
	out.cordL = segment(527, 160, 527, 226, { width: 1.5 });
	out.cordR = segment(683, 160, 683, 226, { width: 1.5 });
	out.hbL = counter(527, 240, { r: 14, tone: 'muted', crossed: true });
	out.hbRGlow = counter(683, 240, { r: 30, tone: 'given', alpha: 0.5 });
	out.hbR = counter(683, 240, { r: 14, tone: 'given' });
	out.houseNote = text(605, 405, 'one bulb blown: the other stays on', { size: 17 });
	out.q = text(400, 40, 'Why does one bulb turn off the whole string?', {
		size: 20,
		tone: 'unknown'
	});
	return out;
}

// ── Step 2: two ways to join ────────────────────────────────────────────────
type Wiring = 'series' | 'seriesOut' | 'parallel' | 'parallelOut';
const CAPTION: Record<Wiring, string> = {
	series: 'Series: one path through both bulbs',
	seriesOut: 'Break the one path and everything stops',
	parallel: 'Parallel: each bulb has its own branch',
	parallelOut: 'The other branch is still a complete loop'
};
const PATHS: Record<Wiring, string> = {
	series: '1',
	seriesOut: '0: the loop is broken',
	parallel: '2',
	parallelOut: '1'
};

function twoWays(w: Wiring) {
	const L = 200;
	const R = 600;
	const B = 330;
	let out: Entities;
	if (w === 'series' || w === 'seriesOut') {
		const on = w === 'series';
		const t = on ? LIVE : DEAD;
		out = {
			...hwire(
				'top',
				130,
				L,
				R,
				[
					[330, LAMP_R],
					[470, LAMP_R]
				],
				t
			),
			...vwire('left', L, 130, B, [], t),
			...vwire('right', R, 130, B, [], t),
			...hwire('bot', B, L, R, [[400, CELL_GAP]], t),
			...lamp('L1', 330, 130, on ? 1 : 0)
		};
		if (on) Object.assign(out, lamp('L2', 470, 130, 1));
		else out.outL = text(470, 100, 'bulb out', { size: 15, tone: 'error' });
	} else {
		const on = w === 'parallel';
		out = {
			...hwire('top', 110, L, R, [[400, LAMP_R]], LIVE),
			...hwire('mid', 220, L, R, [[400, LAMP_R]], on ? LIVE : DEAD),
			...vwire('left', L, 110, B, [], LIVE),
			...vwire('right', R, 110, B, [], LIVE),
			...hwire('bot', B, L, R, [[400, CELL_GAP]], LIVE),
			...dot('jL', L, 220),
			...dot('jR', R, 220),
			...lamp('L1', 400, 110, 1)
		};
		if (on) Object.assign(out, lamp('L2', 400, 220, 1));
		else out.outL = text(400, 190, 'bulb out', { size: 15, tone: 'error' });
	}
	return {
		scene: {
			entities: {
				...out,
				...cell('cell', 400, B),
				cellL: text(400, 372, 'cell', { size: 15 }),
				cap: text(400, 410, CAPTION[w], { size: 19 })
			}
		},
		metrics: { paths: PATHS[w], I: '?', R: '?' }
	};
}

// ── Steps 3–4: series ───────────────────────────────────────────────────────
const S = { L: 100, R: 460, T: 150, B: 350, x1: 210, x2: 350, mid: 280 };

/** Series circuit with 3 Ω and r2; side ammeters only when `sides`. */
function seriesCircuit(r2: number, sides: boolean, volts: boolean): Entities {
	const I = CELL_V / (R1 + r2);
	const amps = `${fmt(I)} A`;
	const side: [number, number][] = sides ? [[250, AMM_R]] : [];
	const out: Entities = {
		...hwire('top', S.T, S.L, S.R, [
			[S.x1, RES_H],
			[S.mid, AMM_R],
			[S.x2, RES_H]
		]),
		...vwire('left', S.L, S.T, S.B, side),
		...vwire('right', S.R, S.T, S.B, side),
		...hwire('bot', S.B, S.L, S.R, [[S.mid, CELL_GAP]]),
		...cell('cell', S.mid, S.B),
		...resistor('res1', S.x1, S.T),
		...resistor('res2', S.x2, S.T),
		...ammeter('aMid', S.mid, S.T),
		r1L: text(S.x1, S.T - 32, `${R1} Ω`, { size: 17 }),
		r2L: text(S.x2, S.T - 32, `${r2} Ω`, { size: 17 }),
		aMidL: text(S.mid, S.T - 32, amps, { size: 17, tone: 'blue' }),
		cellL: text(S.mid, S.B + 36, `${CELL_V} V`, { size: 17 })
	};
	if (sides)
		Object.assign(out, {
			...ammeter('aL', S.L, 250),
			...ammeter('aR', S.R, 250),
			aLL: text(S.L - 42, 250, amps, { size: 17, tone: 'blue' }),
			aRL: text(S.R + 42, 250, amps, { size: 17, tone: 'blue' })
		});
	if (volts)
		Object.assign(out, {
			v1: text(S.x1, S.T + 36, `${fmt(I * R1)} V`, { size: 18, tone: 'accent' }),
			v2: text(S.x2, S.T + 36, `${fmt(I * r2)} V`, { size: 18, tone: 'accent' })
		});
	return out;
}

const seriesPanel = () =>
	panel(
		530,
		110,
		245,
		[
			'One path: same current',
			'$R = R_1 + R_2$',
			'$R = 3 + 6 = 9\\ \\Omega$',
			'$I = V \\div R = 9 \\div 9 = 1$ A'
		],
		{ title: 'Series', size: 17 }
	);

function sharing(r2: number) {
	const R = R1 + r2;
	const I = CELL_V / R;
	return {
		scene: {
			entities: {
				...seriesCircuit(r2, false, true),
				pan: panel(
					530,
					110,
					245,
					[
						`$R = 3 + ${r2} = ${R}\\ \\Omega$`,
						`$I = 9 \\div ${R} = ${fmt(I)}$ A`,
						`$V_1 = I \\times 3 = ${fmt(I * R1)}$ V`,
						`$V_2 = I \\times ${r2} = ${fmt(I * r2)}$ V`,
						`$${fmt(I * R1)} + ${fmt(I * r2)} = 9$ V`
					],
					{ title: 'Sharing 9 V', size: 17, highlight: 4 }
				)
			}
		},
		metrics: { paths: '1', I: `${fmt(I)} A`, R: `${R} Ω` }
	};
}

// ── Step 5: add a bulb in parallel ──────────────────────────────────────────
function addBulb(revealed: boolean): Entities {
	const g = revealed ? 1 : 0;
	const out: Entities = {
		// one bulb
		...hwire('oTop', 150, 60, 330, [[195, LAMP_R]]),
		...vwire('oL', 60, 150, 330, []),
		...vwire('oR', 330, 150, 330, []),
		...hwire('oBot', 330, 60, 330, [[195, CELL_GAP]]),
		...cell('oCell', 195, 330),
		...lamp('oLamp', 195, 150, 1),
		oNote: text(195, 380, 'one bulb', { size: 17 }),
		// two bulbs in parallel
		...hwire('pTop', 120, 450, 740, [[595, LAMP_R]]),
		...hwire('pMid', 220, 450, 740, [[595, LAMP_R]]),
		...vwire('pL', 450, 120, 330, []),
		...vwire('pR', 740, 120, 330, []),
		...hwire('pBot', 330, 450, 740, [[595, CELL_GAP]]),
		...dot('pjL', 450, 220),
		...dot('pjR', 740, 220),
		...cell('pCell', 595, 330),
		...lamp('pA', 595, 120, g),
		...lamp('pB', 595, 220, g),
		pNote: text(595, 380, 'add a second bulb in parallel', { size: 17 })
	};
	if (revealed)
		out.pRes = text(595, 412, 'each bulb as bright as one alone', { size: 17, tone: 'result' });
	else {
		out.qA = text(640, 120, '?', { size: 22, tone: 'unknown' });
		out.qB = text(640, 220, '?', { size: 22, tone: 'unknown' });
	}
	return out;
}

// ── Step 6: parallel ────────────────────────────────────────────────────────
function parallelCircuit(): Entities {
	const L = 100;
	const R = 460;
	const B = 350;
	return {
		...hwire('b1', 130, L, R, [
			[280, RES_H],
			[400, AMM_R]
		]),
		...hwire('b2', 240, L, R, [
			[280, RES_H],
			[400, AMM_R]
		]),
		...vwire('left', L, 130, B, [[240, 0]]),
		...vwire('right', R, 130, B, [[240, 0]]),
		...hwire('bot', B, L, R, [
			[160, AMM_R],
			[280, CELL_GAP]
		]),
		...dot('jL', L, 240),
		...dot('jR', R, 240),
		...cell('cell', 280, B),
		...resistor('res1', 280, 130),
		...resistor('res2', 280, 240),
		...ammeter('a1', 400, 130),
		...ammeter('a2', 400, 240),
		...ammeter('aMain', 160, B),
		r1L: text(280, 98, '3 Ω', { size: 17 }),
		r2L: text(280, 208, '6 Ω', { size: 17 }),
		a1L: text(400, 98, '3 A', { size: 17, tone: 'blue' }),
		a2L: text(400, 208, '1.5 A', { size: 17, tone: 'blue' }),
		aMainL: text(160, B + 36, '4.5 A', { size: 17, tone: 'blue' }),
		cellL: text(280, B + 36, '9 V', { size: 17 }),
		pan: panel(
			530,
			110,
			245,
			[
				'Each branch: 9 V',
				'$I_1 = 9 \\div 3 = 3$ A',
				'$I_2 = 9 \\div 6 = 1.5$ A',
				'$I = 3 + 1.5 = 4.5$ A',
				'$R = 9 \\div 4.5 = 2\\ \\Omega$'
			],
			{ title: 'Parallel', size: 17, highlight: 4 }
		)
	};
}

// ── Step 7: wiring a home ───────────────────────────────────────────────────
function home(): Entities {
	const TOP = 110;
	const BOT = 370;
	const out: Entities = {
		...hwire('mTop', TOP, 90, 640, []),
		...hwire('mBot', BOT, 90, 640, []),
		...vwire('mSup', 90, TOP, BOT, [[240, 26]]),
		supply: circle(90, 240, 26, { tone: 'ink' }),
		supplyS: text(90, 240, '~', { size: 28 }),
		supplyL: text(128, 240, 'mains 230 V', { size: 16, anchor: 'start' }),
		cap: text(400, 410, 'Every appliance: full 230 V, its own switch', { size: 19 })
	};
	const branches: [string, number, string, number][] = [
		['bulb', 280, 'bulb', LAMP_R],
		['fan', 460, 'fan', 20],
		['tv', 640, 'TV', 17]
	];
	for (const [id, x, name, h] of branches) {
		Object.assign(
			out,
			vwire(`${id}W`, x, TOP, BOT, [
				[170, 20],
				[270, h]
			])
		);
		out[`${id}S0`] = counter(x, 150, { r: 4, tone: 'ink' });
		out[`${id}S1`] = counter(x, 190, { r: 4, tone: 'ink' });
		out[`${id}Sw`] = segment(x, 190, x + 6, 152, { width: 3 });
		out[`${id}V`] = text(x + 22, 170, '230 V', { size: 15, anchor: 'start', tone: 'accent' });
		out[`${id}N`] = text(x - 34, 270, name, { size: 16, anchor: 'end' });
	}
	Object.assign(out, lamp('hLamp', 280, 270, 1));
	out.fan = circle(460, 270, 20, { tone: 'ink' });
	out.fanM = text(460, 270, 'M', { size: 17 });
	out.tv = rect(615, 253, 50, 34, { tone: 'blue', fill: 0.15, width: 2.5 });
	out.tvT = text(640, 270, 'TV', { size: 15 });
	return out;
}

// ── Step 8: recap ───────────────────────────────────────────────────────────
function recap(): Entities {
	return {
		...hwire('sTop', 80, 80, 340, [
			[160, RES_H],
			[260, RES_H]
		]),
		...vwire('sL', 80, 80, 190, []),
		...vwire('sR', 340, 80, 190, []),
		...hwire('sBot', 190, 80, 340, [[210, CELL_GAP]]),
		...cell('sCell', 210, 190),
		...resistor('sR1', 160, 80),
		...resistor('sR2', 260, 80),
		...hwire('pTop', 70, 460, 720, [[590, RES_H]]),
		...hwire('pMid', 135, 460, 720, [[590, RES_H]]),
		...vwire('pL', 460, 70, 190, [[135, 0]]),
		...vwire('pR', 720, 70, 190, [[135, 0]]),
		...hwire('pBot', 190, 460, 720, [[590, CELL_GAP]]),
		...dot('pjL', 460, 135),
		...dot('pjR', 720, 135),
		...cell('pCell', 590, 190),
		...resistor('pR1', 590, 70),
		...resistor('pR2', 590, 135),
		sPan: panel(
			40,
			235,
			330,
			['One path', 'Same current everywhere', '$R = R_1 + R_2$', 'Voltages add up to the supply’s'],
			{ title: 'Series', size: 17 }
		),
		pPan: panel(
			430,
			235,
			330,
			[
				'One path per branch',
				'Same voltage on each branch',
				'Branch currents add',
				'$R$ less than the smallest'
			],
			{ title: 'Parallel', size: 17 }
		)
	};
}

const lesson: LessonInput = {
	id: 'series-and-parallel',
	title: 'Series and parallel circuits',
	summary:
		'One broken bulb turns off a whole string of Diwali lights, yet a blown bulb at home leaves every other light on. The difference is how they are wired.',
	level: 'beginner',
	minutes: 9,
	version: 1,
	requires: ['resistance-and-ohms-law'],
	metrics: [
		{ key: 'paths', label: 'Paths for the current' },
		{ key: 'I', label: 'Supply current' },
		{ key: 'R', label: 'Total resistance' }
	],
	goals: [
		{
			text: 'Tell series (one path) from parallel (separate branches), and say what happens when one part breaks',
			step: 2
		},
		{
			text: 'In series: the current is the same everywhere, resistances add, and the voltages share out',
			step: 4
		},
		{
			text: 'In parallel: every branch gets the full voltage, branch currents add, and the total resistance falls',
			step: 6
		},
		{ text: 'Explain why homes are wired in parallel', step: 7 }
	],
	steps: [
		{
			short: 'Lights out',
			chapter: 'problem',
			title: 'Why does one bulb turn off the whole string?',
			body: [
				'Plug in a string of Diwali lights. If one tiny bulb breaks, <b>every bulb on the string goes dark</b>.',
				'At home, a bulb blows in one room. The light in the next room stays on, and so do the fan and the TV. They are all bulbs and wires. What is different?'
			],
			changes: [
				'+ a dark string of lights with one broken bulb',
				'+ a house with one blown bulb and one lit',
				'+ the question'
			],
			metrics: { paths: '?', I: '?', R: '?' },
			scene: { entities: lightsOut() }
		},
		{
			short: 'Two ways to join',
			chapter: 'explore',
			title: 'One path, or one path each',
			body: [
				'There are two ways to join two bulbs to a cell. In <b>series</b>, they sit one after the other on a single loop, so the current has only one path. In <b>parallel</b>, each bulb sits on its own branch, so the current has a separate path through each.',
				'Take a bulb out of each and watch. A circuit only works if there is an unbroken loop.'
			],
			callout: {
				kind: 'concept',
				text: 'A circuit diagram uses symbols: two plates for a cell (the long plate is +), a circle with a cross for a bulb, a box for a resistor, and a circle with A for an ammeter.'
			},
			changes: [
				'− lights and house',
				'+ circuit diagram with two bulbs',
				'+ switch: series or parallel, with or without one bulb'
			],
			metrics: twoWays('series').metrics,
			interact: {
				kind: 'toggle',
				key: 'wiring',
				label: 'Wiring',
				value: 'series',
				options: [
					{ value: 'series', label: 'Series' },
					{ value: 'seriesOut', label: 'Series, one out' },
					{ value: 'parallel', label: 'Parallel' },
					{ value: 'parallelOut', label: 'Parallel, one out' }
				]
			},
			scene: twoWays('series').scene,
			live: (v) => {
				const w = String(v.wiring);
				return twoWays(w === 'seriesOut' || w === 'parallel' || w === 'parallelOut' ? w : 'series');
			}
		},
		{
			short: 'Series: one current',
			chapter: 'derive',
			title: 'In series, the current is the same everywhere',
			body: [
				'From here on, each bulb is replaced by a resistor of fixed size. A 9 V battery drives current through 3 Ω and 6 Ω in series. Ammeters measure the current at three places. <b>All three read 1 A.</b> Charge can’t pile up or vanish, and there is only one path, so the same current passes every point.',
				'Each charge has to push through both resistors, one after the other. So the resistances add: $R = R_1 + R_2 = 9$ Ω. Then Ohm’s law gives the current: $I = 9 \\div 9 = 1$ A.'
			],
			callout: {
				kind: 'warn',
				text: 'The first resistor doesn’t use up current. What it takes from each charge is energy, not charge. The current after it is the same as before it.'
			},
			changes: [
				'− toggle',
				'+ 9 V battery with 3 Ω and 6 Ω in series',
				'+ three ammeters, all 1 A',
				'+ panel: R adds up'
			],
			metrics: { paths: '1', I: '1 A', R: '9 Ω' },
			scene: { entities: { ...seriesCircuit(6, true, false), pan: seriesPanel() } }
		},
		{
			short: 'Sharing the voltage',
			chapter: 'explore',
			title: 'In series, the battery’s voltage is shared out',
			body: [
				'Voltage is the energy each coulomb of charge gives out. Every coulomb gets 9 J from the battery and <b>gives it all out</b> on the way round, some in each resistor. So the two voltages add up to the battery’s 9 V.',
				'Drag the slider to change the second resistor. The bigger resistor always takes the bigger share, because $V = I \\times R$ and both have the same current.'
			],
			callout: {
				kind: 'tip',
				text: 'This is how one cell can run two parts that each need less than its full voltage: put them in series and they share it.'
			},
			changes: [
				'− two side ammeters',
				'+ the voltage across each resistor',
				'+ slider for the second resistor'
			],
			metrics: sharing(6).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'r2', label: 'Second resistor (Ω)', min: 3, max: 15, step: 3, value: 6 }]
			},
			scene: sharing(6).scene,
			live: (v) => sharing(Number(v.r2))
		},
		{
			short: 'Add a bulb',
			chapter: 'predict',
			title: 'Does a second bulb in parallel dim the first?',
			body: [
				'One bulb glows on a cell. You add an identical bulb on its own branch, in parallel. What happens to the brightness of each bulb?'
			],
			revealBody: [
				'<b>Each bulb is as bright as the single bulb was.</b> Each branch is connected straight across the cell, so each bulb gets the full cell voltage, and the same current flows through it as before.',
				'The cell now sends out current for two bulbs: twice as much as before. So it runs down twice as fast.'
			],
			changes: [
				'+ one bulb on a cell',
				'+ the same cell with two bulbs in parallel',
				'~ (after you answer) both bulbs glow fully'
			],
			metrics: { paths: '2', I: '?', R: '?' },
			predict: {
				question: 'With two bulbs in parallel, each bulb is…',
				choices: [
					{
						text: 'half as bright: the current from the cell is shared between them',
						hint: 'The cell isn’t a fixed supply of current. Each branch is joined straight across the cell, so each bulb gets the full voltage.'
					},
					{ text: 'as bright as one bulb alone', correct: true },
					{
						text: 'brighter: two bulbs together make more light each',
						hint: 'Each bulb has the same voltage across it as before and the same resistance, so the same current flows through it.'
					}
				]
			},
			scene: { entities: addBulb(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: addBulb(true) },
							metrics: { paths: '2', I: 'twice one bulb’s', R: 'half one bulb’s' }
						}
					: {}
		},
		{
			short: 'Parallel: currents add',
			chapter: 'derive',
			title: 'In parallel, currents add and resistance falls',
			body: [
				'Each branch gets the full 9 V. Ohm’s law gives each branch’s current: 3 A through 3 Ω and 1.5 A through 6 Ω. At the junction the two streams join, so the battery’s current is <b>3 + 1.5 = 4.5 A</b>.',
				'The resistor that would draw 4.5 A from 9 V is $9 \\div 4.5 = 2$ Ω. Two resistors in parallel make <b>less resistance than either one</b>: each new branch is an extra path, like the pencil leads laid side by side in the last lesson.'
			],
			callout: {
				kind: 'warn',
				text: 'Adding a resistor in parallel lowers the total resistance. A second road beside a busy road lets more traffic through, not less. In general $\\dfrac{1}{R} = \\dfrac{1}{R_1} + \\dfrac{1}{R_2}$: here $\\tfrac13 + \\tfrac16 = \\tfrac12$, so $R = 2$ Ω.'
			},
			changes: [
				'− bulbs',
				'+ 3 Ω and 6 Ω in parallel on the 9 V battery',
				'+ three ammeters: 3 A, 1.5 A, 4.5 A',
				'+ panel: currents add'
			],
			metrics: { paths: '2', I: '4.5 A', R: '2 Ω' },
			scene: { entities: parallelCircuit() }
		},
		{
			short: 'Wiring a home',
			chapter: 'insight',
			title: 'Why your home is wired in parallel',
			body: [
				'The wiring in your home is <b>parallel</b>. Every appliance sits on its own branch across the mains, so each one gets the full 230 V. Each has its own switch, and when one breaks, the others still have a complete loop.',
				'Old Diwali light strings are wired in series. Fifty tiny bulbs share 230 V, about 4.6 V each. Cheap, but break one and the single path is gone.'
			],
			callout: {
				kind: 'tip',
				text: 'Each appliance you switch on adds another branch current to the main wires. A later lesson shows how much current each one draws.'
			},
			changes: ['− parallel circuit', '+ mains with three appliances in parallel'],
			metrics: { paths: '3', I: 'sum of all three branches', R: 'falls with each branch' },
			scene: { entities: home() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Series:</b> one path. The current is the same everywhere; resistances add, $R = R_1 + R_2$; the supply’s voltage is shared, the bigger resistor taking more.</li><li><b>Parallel:</b> a path for each branch. Every branch gets the full voltage; branch currents add; the total resistance is smaller than any one branch.</li><li>Break a series circuit anywhere and everything stops. Break one parallel branch and the rest carry on.</li><li>Homes are wired in parallel.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: every appliance has a power in watts. How do watts, volts and amperes fit together, and what does running them cost?'
			},
			changes: ['− home wiring', '+ series and parallel side by side, with their rules'],
			metrics: {
				paths: '1 or more',
				I: 'series: same everywhere; parallel: adds',
				R: 'series: adds; parallel: falls'
			},
			scene: { entities: recap() }
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'A 4 Ω and a 6 Ω resistor are joined in series. What is the total resistance, in ohms?',
			answer: 10,
			unit: 'Ω',
			explain: 'In series, resistances add: $4 + 6 = 10$ Ω.'
		},
		{
			kind: 'choice',
			question: 'An old string of Diwali lights is wired in series. One bulb breaks. What happens?',
			choices: [
				{ text: 'Only that bulb goes out' },
				{ text: 'All the bulbs go out', correct: true },
				{ text: 'The others get brighter' },
				{ text: 'Nothing changes' }
			],
			explain: 'A series circuit has one path, so a break anywhere stops the current everywhere.'
		},
		{
			kind: 'choice',
			question: 'Two equal resistors are joined in parallel. Their total resistance is…',
			choices: [
				{ text: 'the sum of the two' },
				{ text: 'equal to one of them' },
				{ text: 'smaller than either one', correct: true },
				{ text: 'zero' }
			],
			explain:
				'Each branch gives the current another path, so the total resistance is smaller than any one branch.'
		}
	]
};

export default lesson;
