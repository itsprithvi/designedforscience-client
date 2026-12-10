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
	sx,
	sy,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/12-electrostatics-and-circuits/08-emf-and-internal-resistance.md
 * No physics kit yet: circuits are drawn from math-2d pieces, as in
 * 06-electricity-and-magnetism/05-series-and-parallel. Wires are segments
 * broken at each symbol; a cell is two plates; a resistor is an outline box;
 * a voltmeter is a circle with "V". The battery is "opened up": a dashed box
 * round a perfect cell (ε) and a small resistor (r), with terminal dots on
 * the wire just outside it. The voltmeter is always across the terminals.
 *
 * Numbers: ε = 9 V, r = 0.5 Ω. R = 4 Ω → I = 2 A, V = 8 V, Ir = 1 V.
 * Slider snaps 0.5, 1, 2.5, 4, 8.5, 17.5 Ω → 9, 6, 3, 2, 1, 0.5 A.
 * Short circuit 9 ÷ 0.5 = 18 A. Car: ε = 12 V, r = 0.02 Ω; 10 A → 11.8 V,
 * 150 A → 9 V; lamp power (9 ÷ 11.8)² = 0.58.
 */

type Entities = Record<string, Entity>;

const EMF = 9;
const R_IN = 0.5;
const SNAPS = [0.5, 1, 2.5, 4, 8.5, 17.5];

/** Round to at most 2 decimals and drop trailing zeros. */
const fmt = (n: number) => String(Number(n.toFixed(2)));

// ── Circuit symbols (as in series-and-parallel) ─────────────────────────────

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
const cell = (id: string, x: number, y: number): Entities => ({
	[`${id}P`]: segment(x - CELL_GAP, y - 22, x - CELL_GAP, y + 22, { width: 3 }),
	[`${id}N`]: segment(x + CELL_GAP, y - 11, x + CELL_GAP, y + 11, { width: 7 })
});

const RES_H = 32;
const resistor = (id: string, x: number, y: number): Entities => ({
	[id]: rect(x - RES_H, y - 13, 2 * RES_H, 26, { fill: 0, width: 2.5 })
});

const METER_R = 15;
const voltmeter = (id: string, x: number, y: number): Entities => ({
	[id]: circle(x, y, METER_R, { tone: 'ink' }),
	[`${id}V`]: text(x, y, 'V', { size: 15 })
});

const dot = (id: string, x: number, y: number): Entities => ({
	[id]: counter(x, y, { r: 5, tone: 'ink' })
});

const LAMP_R = 16;
function lamp(id: string, x: number, y: number, glow: number): Entities {
	const d = LAMP_R * 0.7;
	return {
		[`${id}Glow`]: circle(x, y, 27, { tone: 'given', filled: true, alpha: glow }),
		[`${id}C`]: circle(x, y, LAMP_R, { tone: 'ink' }),
		[`${id}X1`]: segment(x - d, y - d, x + d, y + d, { width: 2 }),
		[`${id}X2`]: segment(x - d, y + d, x + d, y - d, { width: 2 })
	};
}

// ── Step 1: two small circuits ──────────────────────────────────────────────
function smallCircuit(p: string, cx: number, withR: boolean): Entities {
	const B = 330;
	const VY = 240;
	const a = cx - 60;
	const b = cx + 60;
	const out: Entities = {
		...hwire(`${p}bot`, B, a, b, [[cx, CELL_GAP]]),
		...cell(`${p}cell`, cx, B),
		...vwire(`${p}vl`, a, VY, B, []),
		...vwire(`${p}vr`, b, VY, B, []),
		...hwire(`${p}vt`, VY, a, b, [[cx, METER_R]]),
		...voltmeter(`${p}vm`, cx, VY),
		[`${p}cellL`]: text(cx, B + 40, '9 V battery', { size: 15 })
	};
	if (withR)
		Object.assign(out, {
			...hwire(`${p}botL`, B, cx - 145, a, []),
			...hwire(`${p}botR`, B, b, cx + 145, []),
			...vwire(`${p}left`, cx - 145, 130, B, []),
			...vwire(`${p}right`, cx + 145, 130, B, []),
			...hwire(`${p}top`, 130, cx - 145, cx + 145, [[cx, RES_H]]),
			...resistor(`${p}res`, cx, 130),
			...dot(`${p}ja`, a, B),
			...dot(`${p}jb`, b, B),
			[`${p}resL`]: text(cx, 98, '4 Ω', { size: 17 })
		});
	return out;
}

function missingVolt(): Entities {
	return {
		q: text(400, 42, 'Where did 1 V go?', { size: 22, tone: 'unknown' }),
		...smallCircuit('a', 195, false),
		aRead: text(195, 205, '9.0 V', { size: 18, tone: 'accent' }),
		aCap: text(195, 405, 'battery alone', { size: 17 }),
		...smallCircuit('b', 595, true),
		bRead: text(595, 205, '8.0 V', { size: 18, tone: 'accent' }),
		bQ: text(650, 205, '?', { size: 22, tone: 'unknown' }),
		bCap: text(595, 405, 'with a 4 Ω resistor', { size: 17 })
	};
}

// ── Steps 2–5, 8: the main circuit with the battery opened up ──────────────
const C = { L: 80, R: 440, T: 100, B: 330, sw1: 140, sw2: 180, xR: 300 };
const BAT = { x1: 180, x2: 340, y1: 295, y2: 365, xCell: 205, xr: 310, tL: 160, tR: 360 };
const VM = { x: 260, y: 220 };

interface BatteryOpts {
	emf: string;
	r: string;
	caption?: string;
	hot?: boolean;
	/** Lost volts label above the r box. */
	lost?: string;
}

/** The opened-up battery on the bottom wire, with the voltmeter across its terminals. */
function battery(o: BatteryOpts, reading: string, readTone: Tone = 'accent'): Entities {
	const out: Entities = {
		batBox: rect(BAT.x1, BAT.y1, BAT.x2 - BAT.x1, BAT.y2 - BAT.y1, {
			dashed: true,
			width: 2,
			tone: o.hot ? 'error' : 'muted',
			fill: o.hot ? 0.3 : 0
		}),
		...cell('cell', BAT.xCell, C.B),
		rin: rect(BAT.xr - 20, C.B - 10, 40, 20, { fill: 0, width: 2.5 }),
		...dot('tL', BAT.tL, C.B),
		...dot('tR', BAT.tR, C.B),
		emfL: text(BAT.xCell, 385, o.emf, { size: 15 }),
		rinL: text(BAT.xr + 2, 385, o.r, { size: 15 }),
		batCap: text(260, 413, o.caption ?? 'the battery', {
			size: 15,
			tone: o.hot ? 'error' : 'muted'
		}),
		...vwire('vl', BAT.tL, VM.y, C.B, []),
		...vwire('vr', BAT.tR, VM.y, C.B, []),
		...hwire('vt', VM.y, BAT.tL, BAT.tR, [[VM.x, METER_R]]),
		...voltmeter('vm', VM.x, VM.y),
		read: text(VM.x, VM.y - 34, reading, { size: 18, tone: readTone })
	};
	if (o.lost) out.lostL = text(BAT.xr, 278, o.lost, { size: 16, tone: 'error' });
	return out;
}

interface MainOpts extends BatteryOpts {
	closed: boolean;
	/** 'res': a resistor box; 'wire': a thick plain wire. */
	load: 'res' | 'wire';
	loadLabel: string;
	reading: string;
	readTone?: Tone;
	/** Current label (with arrow) above the top wire. */
	current?: string;
	currentTone?: Tone;
	/** Voltage across R, under the resistor. */
	acrossR?: string;
}

function mainCircuit(o: MainOpts): Entities {
	const { L, R, T, B, sw1, sw2, xR } = C;
	const out: Entities = {
		...hwire('top', T, L, R, [
			[(sw1 + sw2) / 2, (sw2 - sw1) / 2],
			[xR, RES_H]
		]),
		...vwire('left', L, T, B, []),
		...vwire('right', R, T, B, []),
		...hwire('bot', B, L, R, [
			[BAT.xCell, CELL_GAP],
			[BAT.xr, 20]
		]),
		sw0: counter(sw1, T, { r: 4, tone: 'ink' }),
		sw1: counter(sw2, T, { r: 4, tone: 'ink' }),
		swLever: segment(sw1, T, o.closed ? sw2 : sw2 - 6, o.closed ? T : T - 30, { width: 3 }),
		loadL: text(xR, o.load === 'wire' ? T + 32 : 68, o.loadLabel, { size: 17 }),
		...battery(o, o.reading, o.readTone)
	};
	if (o.load === 'res') Object.assign(out, resistor('res', xR, T));
	else out.short = segment(xR - RES_H, T, xR + RES_H, T, { width: 7 });
	if (o.current) {
		out.iArrow = segment(385, T - 16, 435, T - 16, {
			width: 2.5,
			arrow: 'end',
			tone: 'blue'
		});
		out.iL = text(410, T - 40, o.current, { size: 16, tone: o.currentTone ?? 'blue' });
	}
	if (o.acrossR) out.acrossR = text(xR, T + 34, o.acrossR, { size: 16, tone: 'accent' });
	return out;
}

const BAT9 = { emf: 'ε = 9 V', r: 'r = 0.5 Ω' };

// Step 2
function inside(): Entities {
	return {
		...mainCircuit({
			...BAT9,
			closed: false,
			load: 'res',
			loadLabel: 'R = 4 Ω',
			reading: '9 V'
		}),
		pan: panel(
			495,
			100,
			280,
			[
				'$\\varepsilon$ = energy per coulomb',
				'$\\varepsilon = 9$ V',
				'Switch open: $I = 0$',
				'No volts lost in $r$',
				'$V = \\varepsilon = 9$ V'
			],
			{ title: 'No current', size: 16, highlight: 4 }
		)
	};
}

/** Live numbers for outside resistance R. */
function numbers(R: number) {
	const I = EMF / (R + R_IN);
	return { I, V: I * R, lost: I * R_IN };
}

/** Steps 3–4: closed circuit with outside resistor R. */
function closedCircuit(R: number): Entities {
	const n = numbers(R);
	return mainCircuit({
		...BAT9,
		closed: true,
		load: 'res',
		loadLabel: `R = ${fmt(R)} Ω`,
		reading: `${fmt(n.V)} V`,
		current: `I = ${fmt(n.I)} A`,
		acrossR: `${fmt(n.V)} V`,
		lost: `${fmt(n.lost)} V`
	});
}

// Step 3
function lostInside(): Entities {
	return {
		...closedCircuit(4),
		pan: panel(
			495,
			100,
			280,
			[
				'$I = \\dfrac{\\varepsilon}{R + r} = \\dfrac{9}{4 + 0.5} = 2$ A',
				'Inside: $Ir = 2 \\times 0.5 = 1$ V',
				'Outside: $V = 2 \\times 4 = 8$ V',
				'$\\varepsilon = V + Ir$',
				'$9 = 8 + 1$'
			],
			{ title: 'Switch closed', size: 16, highlight: 4 }
		)
	};
}

// Step 4
const BAR = { x: 505, y: 150, w: 260, h: 40 };
function changeLoad(rawR: number) {
	const R = SNAPS.includes(rawR) ? rawR : 4;
	const n = numbers(R);
	const wV = (BAR.w * n.V) / EMF;
	return {
		scene: {
			entities: {
				...closedCircuit(R),
				barT: text(BAR.x + BAR.w / 2, 120, '9 J for each coulomb', { size: 17 }),
				barV: rect(BAR.x, BAR.y, wV, BAR.h, { tone: 'teal', fill: 0.7, width: 1.5 }),
				barI: rect(BAR.x + wV, BAR.y, BAR.w - wV, BAR.h, {
					tone: 'error',
					fill: 0.7,
					width: 1.5
				}),
				barVL: text(BAR.x, 214, `${fmt(n.V)} J outside`, {
					size: 15,
					anchor: 'start',
					tone: 'teal'
				}),
				barIL: text(BAR.x + BAR.w, 214, `${fmt(n.lost)} J inside`, {
					size: 15,
					anchor: 'end',
					tone: 'error'
				}),
				pan: panel(
					495,
					250,
					280,
					[
						`$I = 9 \\div (${fmt(R)} + 0.5) = ${fmt(n.I)}$ A`,
						`$V = ${fmt(n.I)} \\times ${fmt(R)} = ${fmt(n.V)}$ V`,
						`$Ir = ${fmt(n.I)} \\times 0.5 = ${fmt(n.lost)}$ V`
					],
					{ size: 16 }
				)
			}
		},
		metrics: {
			R: `${fmt(R)} Ω`,
			I: `${fmt(n.I)} A`,
			V: `${fmt(n.V)} V`,
			lost: `${fmt(n.lost)} V`
		}
	};
}

// Step 5
function shortCircuit(revealed: boolean): Entities {
	const out: Entities = mainCircuit({
		...BAT9,
		closed: true,
		load: 'wire',
		loadLabel: 'thick wire: R ≈ 0',
		reading: revealed ? '0 V' : '?',
		readTone: revealed ? 'accent' : 'unknown',
		current: revealed ? 'I = 18 A' : 'I = ?',
		currentTone: revealed ? 'blue' : 'unknown',
		lost: revealed ? '9 V' : undefined,
		hot: revealed,
		caption: revealed ? 'the battery gets hot!' : 'the battery'
	});
	if (revealed)
		out.pan = panel(
			495,
			100,
			280,
			[
				'$I = \\dfrac{9}{0 + 0.5} = 18$ A',
				'Inside: $Ir = 18 \\times 0.5 = 9$ V',
				'$V = 9 - 9 = 0$ V',
				'Heat: $9 \\times 18 = 162$ W'
			],
			{ title: 'Short circuit', size: 16 }
		);
	return out;
}

// Step 6: the V–I graph
const F: Frame = { x: 80, y: 70, w: 360, h: 300, xmin: 0, xmax: 20, ymin: 0, ymax: 10 };
function graph(): Entities {
	const out: Entities = {
		ax: axes(F, { xstep: 2, ystep: 1, xlabel: 'I (A)', ylabel: 'V (V)', grid: true }),
		line: plot(F, [0, 9, 18, 0], { tone: 'teal', width: 3 }),
		emfPt: point(F, 0, 9, { tone: 'accent', r: 6 }),
		emfL: text(sx(F, 0.6), sy(F, 9) - 20, 'ε = 9 V', { size: 16, anchor: 'start', tone: 'accent' }),
		scPt: point(F, 18, 0, { tone: 'accent', r: 6 }),
		scL: text(sx(F, 18) + 10, sy(F, 0) - 18, '18 A', { size: 16, anchor: 'start', tone: 'accent' }),
		triH: segment(sx(F, 6), sy(F, 6), sx(F, 10), sy(F, 6), { width: 2, tone: 'muted' }),
		triV: segment(sx(F, 10), sy(F, 6), sx(F, 10), sy(F, 4), { width: 2, tone: 'muted' }),
		triHL: text(sx(F, 8), sy(F, 6) - 16, '4 A', { size: 15, tone: 'muted' }),
		triVL: text(sx(F, 10) + 8, sy(F, 5), '−2 V', { size: 15, anchor: 'start', tone: 'muted' }),
		pan: panel(
			480,
			110,
			295,
			[
				'$V = \\varepsilon - rI$',
				'Where $I = 0$: $V = \\varepsilon = 9$ V',
				'Slope $= \\dfrac{-2}{4} = -0.5$ Ω',
				'So $r = 0.5$ Ω',
				'Where $V = 0$: $I = \\dfrac{\\varepsilon}{r} = 18$ A'
			],
			{ title: 'Reading the line', size: 17 }
		)
	};
	// Measured points: the slider's currents, each on V = 9 − 0.5 I.
	[0.5, 1, 2, 3, 6, 9].forEach((i, k) => {
		out[`pt${k}`] = point(F, i, EMF - R_IN * i, { tone: 'blue', r: 5 });
	});
	return out;
}

// Step 7: starting the car
type Car = 'lights' | 'start';
function car(mode: Car) {
	const on = mode === 'start';
	const I = on ? 150 : 10;
	const lost = I * 0.02;
	const V = 12 - lost;
	const motorTone: Tone = on ? 'ink' : 'muted';
	const { L, T, B } = C;
	const XL = 470;
	const XM = 640;
	const out: Entities = {
		...hwire('top', T, L, XL, []),
		...hwire('topM', T, XL, XM, [], motorTone),
		...vwire('left', L, T, B, []),
		...hwire('bot', B, L, XL, [
			[BAT.xCell, CELL_GAP],
			[BAT.xr, 20]
		]),
		...hwire('botM', B, XL, XM, [], motorTone),
		...vwire('lampW', XL, T, B, [[215, LAMP_R]]),
		...lamp('lamp', XL, 215, on ? 0.58 : 1),
		lampL: text(XL + 34, 215, 'headlights', { size: 15, anchor: 'start' }),
		...dot('jT', XL, T),
		...dot('jB', XL, B),
		...vwire(
			'motW',
			XM,
			T,
			B,
			[
				[170, 20],
				[265, 22]
			],
			motorTone
		),
		mSw0: counter(XM, 150, { r: 4, tone: 'ink' }),
		mSw1: counter(XM, 190, { r: 4, tone: 'ink' }),
		mSwLever: segment(XM, 190, on ? XM : XM + 26, on ? 150 : 162, { width: 3 }),
		motor: circle(XM, 265, 22, { tone: motorTone }),
		motorM: text(XM, 265, 'M', { size: 17, tone: motorTone }),
		motorL: text(XM - 34, 265, 'starter', { size: 15, anchor: 'end', tone: motorTone }),
		...battery(
			{ emf: 'ε = 12 V', r: 'r = 0.02 Ω', caption: 'car battery', lost: `${fmt(lost)} V` },
			`${V.toFixed(1)} V`
		),
		cap: text(
			400,
			40,
			on
				? '150 A: 3 V lost inside, only 9 V at the terminals'
				: '10 A: 0.2 V lost inside, 11.8 V at the terminals',
			{ size: 18 }
		)
	};
	return {
		scene: { entities: out },
		metrics: on
			? { R: 'headlights and starter', I: '150 A', V: '9 V', lost: '3 V' }
			: { R: 'headlights', I: '10 A', V: '11.8 V', lost: '0.2 V' }
	};
}

// Step 8
function recap(): Entities {
	return {
		...mainCircuit({
			emf: 'ε',
			r: 'r',
			closed: true,
			load: 'res',
			loadLabel: 'R',
			reading: 'V',
			current: 'I'
		}),
		pan: panel(
			480,
			90,
			295,
			[
				'$\\varepsilon$ = energy per coulomb',
				'$I = \\dfrac{\\varepsilon}{R + r}$',
				'$\\varepsilon = V + Ir$',
				'$V = \\varepsilon - rI$',
				'Short circuit: $I = \\dfrac{\\varepsilon}{r}$'
			],
			{ title: 'The battery model', size: 17 }
		)
	};
}

const lesson: LessonInput = {
	id: 'emf-and-internal-resistance',
	title: 'EMF and internal resistance',
	summary:
		'A 9 V battery reads 9 V on its own, but only 8 V once it lights something. Find where the missing volt goes, and why car headlights dim when the engine starts.',
	level: 'intermediate',
	minutes: 9,
	version: 1,
	requires: ['series-and-parallel', 'voltage'],
	metrics: [
		{ key: 'R', label: 'Outside resistor' },
		{ key: 'I', label: 'Current I' },
		{ key: 'V', label: 'Terminal voltage' },
		{ key: 'lost', label: 'Lost volts Ir' }
	],
	goals: [
		{
			text: 'Say what the emf of a battery is, and that a real battery has an internal resistance',
			step: 2
		},
		{
			text: 'Use $\\varepsilon = V + Ir$ and $I = \\dfrac{\\varepsilon}{R + r}$ to find the current and the terminal voltage',
			step: 3
		},
		{
			text: 'Explain why the terminal voltage falls as the current rises, and find the short-circuit current',
			step: 5
		},
		{
			text: 'Read $\\varepsilon$ and $r$ from a graph of terminal voltage against current',
			step: 6
		}
	],
	steps: [
		{
			short: 'The missing volt',
			chapter: 'problem',
			title: 'Where did the missing volt go?',
			body: [
				'A voltmeter across a new 9 V battery reads <b>9.0 V</b>. Now join a 4 Ω resistor across the battery as well. The voltmeter reading drops to <b>8.0 V</b>.',
				'The battery is the same battery. Nothing else is in the circuit except wires. Where did the missing volt go?'
			],
			changes: [
				'+ a battery with a voltmeter: 9.0 V',
				'+ the same battery with a 4 Ω resistor: 8.0 V',
				'+ the question'
			],
			metrics: { R: '4 Ω', I: '?', V: '8 V', lost: '?' },
			scene: { entities: missingVolt() }
		},
		{
			short: 'Inside the battery',
			chapter: 'explore',
			title: 'A battery is a perfect cell plus a small resistance',
			body: [
				'Inside a battery, chemical reactions give every coulomb of charge the same energy. That energy per coulomb is called the <b>emf</b>, written $\\varepsilon$ (some books write $E$). This battery’s emf is 9 V: 9 J for each coulomb.',
				'But the charge also has to push through the battery’s own chemicals and plates, which resist it a little. This is the <b>internal resistance</b> $r$, here 0.5 Ω. With the switch open no current flows, so nothing is lost in $r$, and the voltmeter reads the full 9 V.'
			],
			callout: {
				kind: 'warn',
				text: 'EMF stands for “electromotive force”, an old name. It is not a force at all: it is energy per coulomb, measured in volts, like any voltage.'
			},
			changes: [
				'− the two small circuits',
				'+ the battery opened up: a perfect 9 V cell and r = 0.5 Ω',
				'+ an open switch and the 4 Ω resistor',
				'+ panel: no current'
			],
			metrics: { R: '4 Ω', I: '0 A', V: '9 V', lost: '0 V' },
			scene: { entities: inside() }
		},
		{
			short: 'Volts lost inside',
			chapter: 'derive',
			title: 'Some of the emf is used up inside the battery',
			body: [
				'Close the switch. Now the current goes through two resistances in series: the 4 Ω outside and the 0.5 Ω inside the battery. So $I = \\dfrac{\\varepsilon}{R + r} = \\dfrac{9\\ \\text{V}}{4.5\\ \\Omega} = 2$ A.',
				'Each coulomb gets 9 J from the chemicals. It spends 1 J pushing through $r$ before it even leaves the battery, so only 8 J reaches the outside. The voltage across the terminals, the <b>terminal voltage</b> $V$, is 8 V. That 1 V is often called the <b>lost volts</b>: $\\varepsilon = V + Ir$.'
			],
			callout: {
				kind: 'concept',
				text: 'A voltmeter across the terminals always reads $V$, not $\\varepsilon$. It reads the emf only when no current flows through the battery.'
			},
			changes: [
				'~ switch closed',
				'+ current 2 A',
				'+ 8 V across R and 1 V lost inside',
				'~ voltmeter: 8 V',
				'~ panel: ε = V + Ir'
			],
			metrics: { R: '4 Ω', I: '2 A', V: '8 V', lost: '1 V' },
			scene: { entities: lostInside() }
		},
		{
			short: 'Change the load',
			chapter: 'explore',
			title: 'More current, more volts lost',
			body: [
				'Drag the slider to change the outside resistor. A smaller resistor lets more current flow. Every amp of current loses 0.5 V inside the battery, so <b>more current means more volts lost</b> and less left for the outside.',
				'With a big resistor, the current is small and the terminal voltage is close to 9 V. With a small one, the battery can only manage a few volts across its terminals.'
			],
			callout: {
				kind: 'tip',
				text: 'This is why a phone or torch battery that is fine on its own may sag when a heavy load is switched on.'
			},
			changes: [
				'− panel',
				'+ slider for the outside resistor',
				'+ bar: energy outside and inside for each coulomb',
				'+ live numbers'
			],
			metrics: changeLoad(4).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{
						key: 'R',
						label: 'Outside resistor R (Ω)',
						min: 0.5,
						max: 17.5,
						value: 4,
						snaps: SNAPS
					}
				]
			},
			scene: changeLoad(4).scene,
			live: (v) => changeLoad(Number(v.R))
		},
		{
			short: 'Short circuit',
			chapter: 'predict',
			title: 'What if the outside resistance is zero?',
			body: [
				'Someone joins the two terminals with a thick copper wire, which has almost no resistance. This is a <b>short circuit</b>. What happens?'
			],
			revealBody: [
				'The only resistance left is the battery’s own 0.5 Ω, so $I = 9 \\div 0.5 = 18$ A. That is the <b>biggest current this battery can give</b>. All 9 V are lost inside; the terminal voltage is 0 V.',
				'All the energy, 162 J every second, is turned to heat inside the battery itself. The battery gets hot fast.'
			],
			callout: {
				kind: 'warn',
				text: 'Never join the terminals of a battery with a wire or a coin in your pocket. A shorted phone or car battery can get hot enough to burn, melt its case or catch fire.'
			},
			changes: [
				'− slider and bar',
				'~ resistor replaced by a thick wire',
				'~ (after you answer) 18 A, 0 V, the battery gets hot'
			],
			metrics: { R: '0 Ω', I: '?', V: '?', lost: '?' },
			predict: {
				question: 'With a thick wire straight across the battery, the current is…',
				choices: [
					{
						text: 'infinite, because there is no resistance to stop it',
						hint: 'There is still one resistance in the loop: the battery’s own 0.5 Ω.'
					},
					{ text: '18 A, and the terminal voltage falls to 0 V', correct: true },
					{
						text: 'zero: with nothing to push through, no current flows',
						hint: 'A wire with no resistance lets current through more easily, not less.'
					},
					{
						text: '18 A, and the terminal voltage stays at 9 V',
						hint: 'The current flows through r too. How many volts does 18 A lose in 0.5 Ω?'
					}
				]
			},
			scene: { entities: shortCircuit(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: shortCircuit(true) },
							metrics: { R: '0 Ω', I: '18 A', V: '0 V', lost: '9 V' }
						}
					: {}
		},
		{
			short: 'The V–I graph',
			chapter: 'technique',
			title: 'Read the emf and internal resistance from a graph',
			body: [
				'Rearrange $\\varepsilon = V + Ir$ to get $V = \\varepsilon - rI$. Plot the terminal voltage against the current for different resistors and you get a <b>straight line sloping down</b>.',
				'Where the line meets the V-axis, no current flows, so $V$ is the emf: 9 V. The slope is $-r$: every 4 A loses 2 V, so $r = 0.5$ Ω. Where the line meets the I-axis is the short-circuit current, 18 A. This is how you measure a cell’s emf and internal resistance in the lab.'
			],
			changes: [
				'− circuit and panel',
				'+ graph of V against I with the measured points',
				'+ panel: intercept and slope'
			],
			metrics: {
				R: 'changes along the line',
				I: '0 to 18 A',
				V: '9 V down to 0 V',
				lost: 'rI'
			},
			scene: { entities: graph() }
		},
		{
			short: 'Starting the car',
			chapter: 'insight',
			title: 'Why headlights dim when the engine starts',
			body: [
				'A car battery has a tiny internal resistance, about 0.02 Ω. With only the headlights on it gives 10 A and loses only 0.2 V inside. Turn the key and the starter motor pulls about <b>150 A</b>. Now $150 \\times 0.02 = 3$ V is lost inside, and the headlights get only 9 V.',
				'A bulb’s power goes with the voltage squared, so at 9 V instead of 11.8 V the headlights give only about 58% of their power, and they visibly dim until the engine starts.'
			],
			callout: {
				kind: 'tip',
				text: 'As a cell ages, its internal resistance grows. An old torch cell can still read 1.5 V on a voltmeter (which takes almost no current) but give a dim beam, because most of its emf is lost inside once the bulb draws current.'
			},
			changes: [
				'− graph',
				'+ car battery with headlights and starter motor',
				'+ switch: headlights only or starting the engine'
			],
			metrics: car('lights').metrics,
			interact: {
				kind: 'toggle',
				key: 'car',
				label: 'Car',
				value: 'lights',
				options: [
					{ value: 'lights', label: 'Headlights only' },
					{ value: 'start', label: 'Starting the engine' }
				]
			},
			scene: car('lights').scene,
			live: (v) => car(String(v.car) === 'start' ? 'start' : 'lights')
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>The <b>emf</b> $\\varepsilon$ is the energy a battery gives each coulomb, in volts. It is not a force.</li><li>A real battery has an <b>internal resistance</b> $r$, in series with the outside resistance: $I = \\dfrac{\\varepsilon}{R + r}$.</li><li>The terminal voltage is the emf minus the lost volts: $V = \\varepsilon - Ir$. It equals $\\varepsilon$ only when no current flows.</li><li>More current means more volts lost. A short circuit gives the biggest current, $\\varepsilon \\div r$, and heats the battery.</li><li>On a graph of $V$ against $I$, the V-intercept is $\\varepsilon$ and the slope is $-r$.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: circuits with more than one battery and branches that series and parallel rules can’t untangle. Two laws, one for charge and one for energy, solve them all.'
			},
			changes: ['− car circuit', '+ the battery model and its rules'],
			metrics: {
				R: 'any',
				I: 'ε ÷ (R + r)',
				V: 'ε − Ir',
				lost: 'Ir'
			},
			scene: { entities: recap() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'A battery is made to give a bigger and bigger current. Its terminal voltage…',
			choices: [
				{ text: 'rises towards the emf' },
				{ text: 'stays equal to the emf' },
				{ text: 'falls, as more volts are lost inside it', correct: true },
				{ text: 'becomes bigger than the emf' }
			],
			explain:
				'$V = \\varepsilon - Ir$: every extra amp loses $r$ volts inside the battery, leaving less for the outside.'
		},
		{
			kind: 'number',
			question:
				'A cell with emf 6 V and internal resistance 1 Ω is joined to a 5 Ω resistor. What is the terminal voltage?',
			answer: 5,
			tolerance: 0.01,
			unit: 'V',
			explain:
				'$I = \\dfrac{\\varepsilon}{R + r} = \\dfrac{6}{6} = 1$ A, so $V = \\varepsilon - Ir = 6 - 1 = 5$ V.'
		}
	]
};

export default lesson;
