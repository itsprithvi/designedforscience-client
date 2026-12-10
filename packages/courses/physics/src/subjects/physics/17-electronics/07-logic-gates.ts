import type { Entity, Tone } from '@dfs/engine';
import {
	card,
	circle,
	counter,
	panel,
	polygon,
	rect,
	segment,
	table,
	text,
	venn
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/17-electronics/07-logic-gates.md
 * No physics kit yet: circuits are drawn from math-2d pieces as in
 * 06-electricity-and-magnetism (wires are segments, a lamp is a circle with a
 * cross and a glow, a resistor an outline box). A switch is two contact dots
 * and a lever segment. The transistor is a circle with a base bar, a collector
 * line and an emitter arrow. Gate symbols are polygons: NOT a triangle and a
 * bubble, AND a D shape, OR a curved shield.
 *
 * Numbers: 5 V logic; a gate reads above about 2 V as 1, below about 0.8 V as 0.
 * Bike: A = key on, B = side stand down, engine Y = A AND NOT B.
 */

type Entities = Record<string, Entity>;
type Bit = 0 | 1;

const ON: Tone = 'blue';
const OFF: Tone = 'muted';
const bitTone = (b: Bit): Tone => (b ? ON : OFF);

// ── Circuit pieces ──────────────────────────────────────────────────────────

const wire = (x1: number, y1: number, x2: number, y2: number, tone: Tone = 'ink') =>
	segment(x1, y1, x2, y2, { width: 3, tone });

/** A path of wire through the given corners: ids `${id}0`, `${id}1`, … */
function path(id: string, pts: number[], tone: Tone = 'ink'): Entities {
	const out: Entities = {};
	for (let i = 0; i + 3 < pts.length; i += 2)
		out[`${id}${i / 2}`] = wire(pts[i]!, pts[i + 1]!, pts[i + 2]!, pts[i + 3]!, tone);
	return out;
}

/** A switch on a horizontal wire, centred at (x, y): closed lever or open (tilted up). */
function sw(id: string, x: number, y: number, closed: boolean, tone: Tone): Entities {
	return {
		[`${id}a`]: counter(x - 22, y, { r: 5, tone: 'ink' }),
		[`${id}b`]: counter(x + 22, y, { r: 5, tone: 'ink' }),
		[`${id}L`]: segment(x - 22, y, closed ? x + 22 : x + 16, closed ? y : y - 28, {
			width: 3.5,
			tone
		})
	};
}

const LAMP_R = 16;
/** A lamp symbol: circle with a cross; `glow` 0–1 lights it up. */
function lamp(id: string, x: number, y: number, glow: number): Entities {
	const d = LAMP_R * 0.7;
	return {
		[`${id}Glow`]: circle(x, y, 27, { tone: 'given', filled: true, alpha: glow }),
		[`${id}C`]: circle(x, y, LAMP_R, { tone: 'ink' }),
		[`${id}X1`]: segment(x - d, y - d, x + d, y + d, { width: 2 }),
		[`${id}X2`]: segment(x - d, y + d, x + d, y - d, { width: 2 })
	};
}

/** Earth (ground) symbol hanging below (x, y). */
const ground = (id: string, x: number, y: number): Entities => ({
	[`${id}0`]: segment(x - 18, y, x + 18, y, { width: 2.5 }),
	[`${id}1`]: segment(x - 12, y + 8, x + 12, y + 8, { width: 2.5 }),
	[`${id}2`]: segment(x - 6, y + 16, x + 6, y + 16, { width: 2.5 })
});

// ── Gate symbols ────────────────────────────────────────────────────────────

/** NOT: triangle from x to x + 0.9h, bubble after it. Returns the output x too. */
function notGate(id: string, x: number, y: number, h: number, tone: Tone = 'accent') {
	const tip = x + 0.9 * h;
	return {
		ents: {
			[id]: polygon([x, y - h / 2, x, y + h / 2, tip, y], { tone, fill: 0.2, width: 2.5 }),
			[`${id}Bub`]: circle(tip + 6, y, 6, { tone: 'ink' })
		} as Entities,
		out: tip + 12
	};
}

/** AND: a D shape, flat back at x, total width h. */
function andGate(id: string, x: number, y: number, h: number, tone: Tone = 'accent'): Entities {
	const r = h / 2;
	const pts = [x, y - r, x + r, y - r];
	for (let i = 1; i < 16; i++) {
		const a = -Math.PI / 2 + (Math.PI * i) / 16;
		pts.push(x + r + r * Math.cos(a), y + r * Math.sin(a));
	}
	pts.push(x + r, y + r, x, y + r);
	return { [id]: polygon(pts, { tone, fill: 0.2, width: 2.5 }) };
}

/** OR: a curved shield, back at x, tip at x + 1.1h. */
function orGate(id: string, x: number, y: number, h: number, tone: Tone = 'accent'): Entities {
	const r = h / 2;
	const tip = x + 1.1 * h;
	const q = (p0: number[], c: number[], p1: number[], t: number) => [
		(1 - t) ** 2 * p0[0]! + 2 * (1 - t) * t * c[0]! + t * t * p1[0]!,
		(1 - t) ** 2 * p0[1]! + 2 * (1 - t) * t * c[1]! + t * t * p1[1]!
	];
	const pts: number[] = [];
	const curve = (p0: number[], c: number[], p1: number[]) => {
		for (let i = 0; i < 12; i++) pts.push(...q(p0, c, p1, i / 12));
	};
	curve([x, y - r], [x + 0.6 * h, y - r], [tip, y]);
	curve([tip, y], [x + 0.6 * h, y + r], [x, y + r]);
	curve([x, y + r], [x + 0.3 * h, y], [x, y - r]);
	return { [id]: polygon(pts, { tone, fill: 0.2, width: 2.5 }) };
}

/** A gate symbol with input and output leads and A/B/Y names. */
function gateSymbol(kind: 'not' | 'and' | 'or', x: number, y: number, caption: string): Entities {
	const h = 50;
	const out: Entities = {};
	let end: number;
	if (kind === 'not') {
		const g = notGate('sym', x, y, h);
		Object.assign(out, g.ents);
		end = g.out;
		out.symI0 = wire(x - 40, y, x, y);
		out.symA = text(x - 50, y, 'A', { size: 16, anchor: 'end' });
	} else {
		Object.assign(out, kind === 'and' ? andGate('sym', x, y, h) : orGate('sym', x, y, h));
		end = kind === 'and' ? x + h : x + 1.1 * h;
		const inner = kind === 'or' ? 8 : 0;
		out.symI0 = wire(x - 40, y - 15, x + inner, y - 15);
		out.symI1 = wire(x - 40, y + 15, x + inner, y + 15);
		out.symA = text(x - 50, y - 15, 'A', { size: 16, anchor: 'end' });
		out.symB = text(x - 50, y + 15, 'B', { size: 16, anchor: 'end' });
	}
	out.symO = wire(end, y, end + 40, y);
	out.symY = text(end + 50, y, 'Y', { size: 16, anchor: 'start' });
	out.symCap = text(x + 25, y + 52, caption, { size: 15, tone: 'muted' });
	return out;
}

const TABLE_X = 610;

// ── Step 1: the side stand ──────────────────────────────────────────────────
function bikeQuestion(): Entities {
	return {
		inA: card(110, 150, 'Key: ?', { w: 160, h: 56, size: 17, tone: 'unknown' }),
		inB: card(110, 290, 'Side stand: ?', { w: 160, h: 56, size: 17, tone: 'unknown' }),
		...path('wA', [190, 150, 260, 150, 260, 200, 330, 200]),
		...path('wB', [190, 290, 260, 290, 260, 240, 330, 240]),
		box: rect(330, 180, 140, 80, { tone: 'unknown', fill: 0.15, width: 2.5 }),
		boxQ: text(400, 220, '?', { size: 40, tone: 'unknown' }),
		boxL: text(400, 160, 'decider', { size: 16, tone: 'muted' }),
		wY: wire(470, 220, 565, 220),
		out: card(650, 220, 'Engine: ?', { w: 170, h: 56, size: 17, tone: 'unknown' }),
		q: text(400, 385, 'How can a circuit make a decision?', { size: 22, tone: 'unknown' })
	};
}

// ── Step 2: two voltages, two meanings ──────────────────────────────────────
const vy = (v: number) => 380 - 60 * v;
function levelsScene(): Entities {
	const out: Entities = {
		axis: segment(140, 395, 140, 62, { width: 2.5, arrow: 'end' }),
		axisL: text(140, 44, 'voltage', { size: 15 }),
		one: rect(150, vy(5), 170, vy(2) - vy(5), { tone: 'result', fill: 0.25 }),
		oneL: text(235, vy(3.5), 'reads as 1', { size: 18, tone: 'result' }),
		mid: rect(150, vy(2), 170, vy(0.8) - vy(2), { tone: 'muted', fill: 0.06, dashed: true }),
		midL: text(235, (vy(2) + vy(0.8)) / 2, 'in between: avoided', { size: 14, tone: 'muted' }),
		zero: rect(150, vy(0.8), 170, vy(0) - vy(0.8), { tone: 'blue', fill: 0.25 }),
		zeroL: text(235, (vy(0.8) + vy(0)) / 2, 'reads as 0', { size: 18, tone: 'blue' }),
		d1: counter(350, vy(4.3), { r: 7, tone: 'result' }),
		d1L: text(366, vy(4.3), '4.3 V arrives → 1', { size: 15, anchor: 'start' }),
		d0: counter(350, vy(0.4), { r: 7, tone: 'blue' }),
		d0L: text(366, vy(0.4), '0.4 V arrives → 0', { size: 15, anchor: 'start' }),
		work: panel(
			530,
			70,
			245,
			['1 = high, near 5 V', '0 = low, near 0 V', 'above about 2 V → 1', 'below about 0.8 V → 0'],
			{ title: 'In a 5 V circuit', size: 16 }
		)
	};
	for (let v = 0; v <= 5; v++) {
		out[`tk${v}`] = segment(132, vy(v), 140, vy(v), { width: 2 });
		out[`tk${v}L`] = text(124, vy(v), `${v} V`, { size: 14, anchor: 'end' });
	}
	return out;
}

// ── Step 3: the NOT gate ────────────────────────────────────────────────────
function notScene(a: Bit) {
	const y = a ? 0 : 1;
	const cur: Tone = a ? ON : 'ink';
	const ents: Entities = {
		supply: text(300, 48, '+5 V', { size: 17 }),
		wTop: wire(300, 64, 300, 95, cur),
		rc: rect(288, 95, 24, 60, { fill: 0, width: 2.5 }),
		rcL: text(278, 125, 'resistor', { size: 14, anchor: 'end' }),
		wMid: wire(300, 155, 300, 250, cur),
		node: counter(300, 205, { r: 5, tone: 'ink' }),
		// transistor: circle, base bar, collector and emitter
		tr: circle(290, 275, 30, { tone: 'ink' }),
		trB: segment(280, 258, 280, 292, { width: 4 }),
		trC: segment(280, 266, 300, 250, { width: 2.5, tone: cur }),
		trE: segment(280, 284, 300, 300, { width: 2.5, tone: cur, arrow: 'end' }),
		trL: text(215, 322, 'transistor', { size: 14 }),
		wEm: wire(300, 300, 300, 345, cur),
		...ground('gnd', 300, 345),
		gndL: text(330, 353, '0 V', { size: 14, anchor: 'start' }),
		rb: rect(180, 263, 60, 24, { fill: 0, width: 2.5 }),
		wBase: wire(240, 275, 280, 275),
		wIn: wire(145, 275, 180, 275, bitTone(a)),
		inA: card(90, 275, `A = ${a}`, { w: 100, h: 50, size: 18, tone: a ? 'result' : 'blue' }),
		wOut: wire(300, 205, 430, 205, bitTone(y)),
		vOut: text(365, 225, a ? '≈ 0 V' : '5 V', { size: 15 }),
		out: card(495, 205, `Y = ${y}`, { w: 120, h: 50, size: 18, tone: y ? 'result' : 'blue' }),
		flow: text(316, 125, a ? 'current flows' : 'no current', {
			size: 15,
			anchor: 'start',
			tone: a ? ON : 'muted'
		}),
		ttL: text(TABLE_X + 70, 50, 'truth table', { size: 15, tone: 'muted' }),
		tt: table(
			TABLE_X,
			70,
			[
				['A', 'Y'],
				['0', '1'],
				['1', '0']
			],
			{ colW: 70, rowH: 44, header: true, size: 18, highlightRow: a + 1 }
		),
		...gateSymbol('not', 620, 320, 'NOT gate symbol')
	};
	return { scene: { entities: ents }, metrics: { a: String(a), b: '—', y: String(y) } };
}

// ── Step 4: the AND gate ────────────────────────────────────────────────────
const CASES = ['00', '01', '10', '11'] as const;
type Case = (typeof CASES)[number];
const bits = (c: Case): [Bit, Bit] => [c[0] === '1' ? 1 : 0, c[1] === '1' ? 1 : 0];
const asCase = (v: unknown, fallback: Case): Case =>
	(CASES as readonly string[]).includes(String(v)) ? (String(v) as Case) : fallback;
const caseOptions = CASES.map((c) => ({ value: c, label: `A = ${c[0]}, B = ${c[1]}` }));

function truth(rows: string[][], hi: number): Entity {
	return table(TABLE_X, 60, [['A', 'B', 'Y'], ...rows], {
		colW: 50,
		rowH: 36,
		header: true,
		size: 17,
		highlightRow: hi
	});
}

function andScene(c: Case) {
	const [a, b] = bits(c);
	const y = (a & b) as Bit;
	const t: Tone = y ? ON : 'ink';
	const ents: Entities = {
		supply: text(70, 140, '+5 V', { size: 17 }),
		w0: wire(100, 140, 188, 140, t),
		...sw('sA', 210, 140, a === 1, t),
		w1: wire(232, 140, 338, 140, t),
		...sw('sB', 360, 140, b === 1, t),
		w2: wire(382, 140, 520, 140, t),
		w3: wire(520, 140, 520, 230 - LAMP_R, t),
		...lamp('lp', 520, 230, y),
		w4: wire(520, 230 + LAMP_R, 520, 300, t),
		...ground('gnd', 520, 300),
		sAName: text(210, 88, 'switch A', { size: 15 }),
		sBName: text(360, 88, 'switch B', { size: 15 }),
		sAV: text(210, 172, `A = ${a}`, { size: 16, tone: a ? 'result' : 'blue' }),
		sBV: text(360, 172, `B = ${b}`, { size: 16, tone: b ? 'result' : 'blue' }),
		lpL: text(484, 230, `lamp: Y = ${y}`, { size: 16, anchor: 'end' }),
		cap: text(290, 390, 'Current needs a path through A and then B', { size: 16 }),
		tt: truth(
			[
				['0', '0', '0'],
				['0', '1', '0'],
				['1', '0', '0'],
				['1', '1', '1']
			],
			CASES.indexOf(c) + 1
		),
		...gateSymbol('and', 640, 330, 'AND gate symbol')
	};
	return { scene: { entities: ents }, metrics: { a: String(a), b: String(b), y: String(y) } };
}

// ── Step 5: the OR gate ─────────────────────────────────────────────────────
function orScene(revealed: boolean): Entities {
	const t: Tone = revealed ? ON : 'ink';
	return {
		supply: text(60, 155, '+5 V', { size: 17 }),
		w0: wire(90, 155, 140, 155, t),
		...path('wL', [140, 110, 140, 200], t),
		wA0: wire(140, 110, 238, 110, t),
		...sw('sA', 260, 110, true, t),
		wA1: wire(282, 110, 380, 110, t),
		wB0: wire(140, 200, 238, 200, t),
		...sw('sB', 260, 200, true, t),
		wB1: wire(282, 200, 380, 200, t),
		...path('wR', [380, 110, 380, 200], t),
		w1: wire(380, 155, 500, 155, t),
		w2: wire(500, 155, 500, 240 - LAMP_R, t),
		...lamp('lp', 500, 240, revealed ? 1 : 0),
		w3: wire(500, 240 + LAMP_R, 500, 310, t),
		...ground('gnd', 500, 310),
		jL: counter(140, 155, { r: 5, tone: 'ink' }),
		jR: counter(380, 155, { r: 5, tone: 'ink' }),
		sAName: text(260, 76, 'switch A = 1', { size: 15 }),
		sBName: text(260, 232, 'switch B = 1', { size: 15 }),
		lpL: text(464, 240, revealed ? 'lamp on: Y = 1' : 'lamp: Y = ?', {
			size: 16,
			anchor: 'end',
			tone: revealed ? 'result' : 'unknown'
		}),
		cap: text(290, 390, 'Two paths: through A or through B', { size: 16 }),
		tt: truth(
			[
				['0', '0', '0'],
				['0', '1', '1'],
				['1', '0', '1'],
				['1', '1', revealed ? '1' : '?']
			],
			4
		),
		...gateSymbol('or', 630, 330, 'OR gate symbol')
	};
}

// ── Step 6: AND and OR as sets ──────────────────────────────────────────────
type Op = 'and' | 'or';
function setsScene(op: Op) {
	const and = op === 'and';
	const ents: Entities = {
		v: venn(220, 235, ['A = 1', 'B = 1'], {
			r: 100,
			sep: 120,
			rect: { w: 400, h: 320, label: 'all four cases' },
			left: ['10'],
			both: ['11'],
			right: ['01'],
			outside: ['00'],
			shade: and ? ['both'] : ['left', 'both', 'right'],
			shadeTone: 'result'
		}),
		vNote: text(220, 415, 'cases written as AB: 10 means A = 1, B = 0', { size: 15 }),
		work: panel(
			455,
			60,
			320,
			and
				? [
						'$Y = A \\cdot B$',
						'$0 \\cdot 0 = 0$',
						'$0 \\cdot 1 = 0$',
						'$1 \\cdot 0 = 0$',
						'$1 \\cdot 1 = 1$',
						'Y = 1 only in the overlap'
					]
				: [
						'$Y = A + B$',
						'$0 + 0 = 0$',
						'$0 + 1 = 1$',
						'$1 + 0 = 1$',
						'$1 + 1 = 1$ (not 2!)',
						'Y = 1 anywhere in A or B'
					],
			{
				title: and ? 'AND: like multiplying' : 'OR: like adding, capped at 1',
				size: 17,
				highlight: 5
			}
		)
	};
	return { scene: { entities: ents }, metrics: { a: '1', b: '0', y: and ? '0' : '1' } };
}

// ── Step 7: the bike's circuit ──────────────────────────────────────────────
function bikeScene(c: Case) {
	const [a, b] = bits(c);
	const nb = (1 - b) as Bit;
	const y = (a & nb) as Bit;
	const val = (x: number, yy: number, v: Bit) =>
		text(x, yy, String(v), { size: 17, tone: v ? 'result' : 'blue' });
	const not = notGate('ng', 230, 300, 44);
	const ents: Entities = {
		inA: card(95, 140, a ? 'Key on: A = 1' : 'Key off: A = 0', {
			w: 150,
			h: 56,
			size: 15,
			tone: a ? 'result' : 'blue'
		}),
		inB: card(95, 300, b ? 'Stand down: B = 1' : 'Stand up: B = 0', {
			w: 150,
			h: 56,
			size: 15,
			tone: b ? 'result' : 'blue'
		}),
		...path('wA', [170, 140, 350, 140, 350, 200, 420, 200], bitTone(a)),
		wB: wire(170, 300, 230, 300, bitTone(b)),
		...not.ents,
		ngL: text(250, 340, 'NOT', { size: 15, tone: 'muted' }),
		...path('wN', [not.out, 300, 380, 300, 380, 240, 420, 240], bitTone(nb)),
		...andGate('ag', 420, 220, 70),
		agL: text(455, 278, 'AND', { size: 15, tone: 'muted' }),
		wY: wire(490, 220, 565, 220, bitTone(y)),
		out: card(660, 220, y ? 'Engine starts' : 'Engine won’t start', {
			w: 180,
			h: 56,
			size: 16,
			tone: y ? 'result' : 'blue'
		}),
		vA: val(260, 124, a),
		vB: val(200, 284, b),
		vN: val(330, 284, nb),
		vY: val(527, 204, y),
		formula: text(400, 395, '$Y = A \\cdot \\overline{B}$', { size: 26 })
	};
	return { scene: { entities: ents }, metrics: { a: String(a), b: String(b), y: String(y) } };
}

// ── Step 8: recap ───────────────────────────────────────────────────────────
function recapScene(): Entities {
	const row = (kind: 'not' | 'and' | 'or', y: number, name: string, rule: string): Entities => {
		const id = `r${kind}`;
		const g =
			kind === 'not'
				? notGate(id, 60, y, 44).ents
				: kind === 'and'
					? andGate(id, 60, y, 44)
					: orGate(id, 55, y, 44);
		return {
			...g,
			[`${id}N`]: text(150, y - 12, name, { size: 18, anchor: 'start' }),
			[`${id}R`]: text(150, y + 14, rule, { size: 15, anchor: 'start', tone: 'muted' })
		};
	};
	return {
		...row('not', 110, 'NOT', 'output is the opposite'),
		...row('and', 220, 'AND', '1 only if all inputs are 1'),
		...row('or', 330, 'OR', '1 if any input is 1'),
		rules: panel(
			400,
			60,
			375,
			[
				'High voltage = 1, low = 0',
				'NOT: $Y = \\overline{A}$ (one transistor)',
				'AND: $Y = A \\cdot B$ (switches in series)',
				'OR: $Y = A + B$ (switches in parallel)',
				'OR includes both: $1 + 1 = 1$',
				'Bike: $Y = A \\cdot \\overline{B}$'
			],
			{ title: 'Rules', size: 16 }
		)
	};
}

const lesson: LessonInput = {
	id: 'logic-gates',
	title: 'Logic gates: AND, OR, NOT',
	summary:
		'A motorbike won’t start with its side stand down. Tiny transistor circuits called gates make that decision, and every decision inside a phone.',
	level: 'advanced',
	minutes: 10,
	version: 1,
	requires: ['transistors'],
	metrics: [
		{ key: 'a', label: 'Input A' },
		{ key: 'b', label: 'Input B' },
		{ key: 'y', label: 'Output Y' }
	],
	goals: [
		{ text: 'Read voltages in a digital circuit as 1 and 0', step: 2 },
		{ text: 'Build a NOT gate from one transistor and read its truth table', step: 3 },
		{ text: 'Explain AND and OR gates with switches in series and in parallel', step: 5 },
		{ text: 'Join gates into a circuit that makes a decision', step: 7 }
	],
	steps: [
		{
			short: 'The side stand',
			chapter: 'problem',
			title: 'How does a bike decide?',
			body: [
				'Many motorbikes have a safety switch: the engine starts only if the key is turned on <b>and</b> the side stand is up. Ride off with the stand down and it would scrape the road on the first turn.',
				'Nobody sits inside the bike checking. A small circuit makes the decision every time. <b>How can a circuit make a decision?</b>'
			],
			callout: {
				kind: 'concept',
				text: 'A circuit that takes yes-or-no inputs and gives a yes-or-no output is called a logic gate.'
			},
			changes: ['+ two inputs: key and side stand', '+ a box that decides', '+ the engine'],
			metrics: { a: '?', b: '?', y: '?' },
			scene: { entities: bikeQuestion() }
		},
		{
			short: 'Only 1 and 0',
			chapter: 'insight',
			title: 'Two voltages, two meanings',
			body: [
				'Inside a digital circuit, every wire carries one of two voltages. High, near 5 V, means <b>1</b> (yes, on, true). Low, near 0 V, means <b>0</b> (no, off, false).',
				'A gate doesn’t need the exact voltage. Anything above about 2 V counts as 1, and anything below about 0.8 V counts as 0. So a 1 that sags to 4.3 V on a long wire is still read as 1.'
			],
			callout: {
				kind: 'warn',
				text: '1 and 0 here are not amounts of anything. They are two labels, like yes and no: a 1 does not mean 1 volt.'
			},
			changes: ['− the bike’s boxes', '+ voltage scale with the 1 and 0 bands', '+ panel'],
			metrics: { a: '?', b: '?', y: '?' },
			scene: { entities: levelsScene() }
		},
		{
			short: 'The NOT gate',
			chapter: 'explore',
			title: 'A transistor that says the opposite',
			body: [
				'Here is the transistor switch from the last lesson, wired a new way. The output Y is taken from the top of the transistor, just below a resistor joined to +5 V.',
				'Switch input A. When A is 0, the transistor is off, no current flows, and Y sits at 5 V: <b>1</b>. When A is 1, the transistor turns on and pulls Y down to nearly 0 V: <b>0</b>. The output is always the <b>opposite</b> of the input.'
			],
			callout: {
				kind: 'concept',
				text: 'This is a NOT gate, or inverter: $Y = \\overline{A}$, read “not A”. Its truth table lists the output for every input.'
			},
			changes: [
				'− voltage scale',
				'+ transistor circuit with input A and output Y',
				'+ truth table',
				'+ input switch'
			],
			metrics: notScene(0).metrics,
			interact: {
				kind: 'toggle',
				key: 'a',
				label: 'Input A',
				value: '0',
				options: [
					{ value: '0', label: 'A = 0' },
					{ value: '1', label: 'A = 1' }
				]
			},
			scene: notScene(0).scene,
			live: (v) => notScene(String(v.a) === '1' ? 1 : 0)
		},
		{
			short: 'The AND gate',
			chapter: 'explore',
			title: 'Both, or nothing',
			body: [
				'Put two transistor switches one after the other, in series. Current reaches the lamp only if it can pass through A <b>and</b> then through B.',
				'Try all four cases. The lamp lights (Y = 1) only when A = 1 <b>and</b> B = 1. This is an <b>AND gate</b>: $Y = A \\cdot B$. With two inputs there are $2 \\times 2 = 4$ cases, so its truth table has 4 rows.'
			],
			callout: {
				kind: 'tip',
				text: 'Switches in series always make an AND: a lift moves only if its door is shut and a floor button is pressed.'
			},
			changes: [
				'− transistor circuit',
				'+ two switches in series with a lamp',
				'~ truth table: 4 rows'
			],
			metrics: andScene('10').metrics,
			interact: {
				kind: 'toggle',
				key: 'ab',
				label: 'Inputs',
				value: '10',
				options: caseOptions
			},
			scene: andScene('10').scene,
			live: (v) => andScene(asCase(v.ab, '10'))
		},
		{
			short: 'The OR gate',
			chapter: 'predict',
			title: 'Either one, or both?',
			body: [
				'Now put the two switches side by side, in parallel. Current has two paths to the lamp: through A or through B. With only A closed, the lamp lights. With only B closed, it lights too.',
				'Both switches are closed. Does the lamp light?'
			],
			revealBody: [
				'<b>Yes, Y = 1.</b> Current flows through both paths, and the lamp is on. An <b>OR gate</b> gives 1 when A is 1, or B is 1, <b>or both</b>: $Y = A + B$.'
			],
			callout: {
				kind: 'warn',
				text: 'In logic, OR includes both. “Tea or coffee?” usually means pick one; an OR gate is happy with both.'
			},
			changes: [
				'~ the switches now sit side by side, in parallel',
				'~ truth table: the OR gate',
				'~ (after you answer) the lamp lights'
			],
			metrics: { a: '1', b: '1', y: '?' },
			predict: {
				question: 'A = 1 and B = 1. The output Y is…',
				choices: [
					{
						text: '0: “or” means one or the other, not both',
						hint: 'In everyday speech “or” often means only one. But look at the circuit: closing B as well doesn’t break the path through A.'
					},
					{ text: '1: at least one path is closed', correct: true },
					{
						text: '2: two paths give twice the output',
						hint: 'A gate’s output is only ever 0 or 1. The lamp is on or off; it can’t be “twice on”.'
					}
				]
			},
			scene: { entities: orScene(false) },
			live: ({ revealed }) =>
				revealed ? { scene: { entities: orScene(true) }, metrics: { a: '1', b: '1', y: '1' } } : {}
		},
		{
			short: 'Gates as sets',
			chapter: 'derive',
			title: 'AND overlaps, OR combines',
			body: [
				'Write each case as two digits, A then B: 10 means A = 1, B = 0. Circle the cases where A is 1, and the cases where B is 1. Case 11 sits in both circles; case 00 sits outside them.',
				'An AND gate gives 1 only in the <b>overlap</b> (the intersection). That is like multiplying: one 0 makes the whole product 0. An OR gate gives 1 anywhere in <b>either</b> circle (the union). That is like adding, except that 1 + 1 still gives 1.'
			],
			callout: {
				kind: 'concept',
				text: '$1 + 1 = 1$ looks wrong as arithmetic, but here + means OR, and the answer can only be 0 or 1.'
			},
			changes: ['− switches and lamp', '+ the four cases in two sets', '+ AND / OR switch'],
			metrics: setsScene('and').metrics,
			interact: {
				kind: 'toggle',
				key: 'op',
				label: 'Gate',
				value: 'and',
				options: [
					{ value: 'and', label: 'AND' },
					{ value: 'or', label: 'OR' }
				]
			},
			scene: setsScene('and').scene,
			live: (v) => setsScene(String(v.op) === 'or' ? 'or' : 'and')
		},
		{
			short: 'The bike’s circuit',
			chapter: 'technique',
			title: 'Joining gates together',
			body: [
				'Now the bike. The key gives A = 1 when it is turned on. The side-stand switch gives B = 1 when the stand is <b>down</b>. The engine should start when A is 1 and the stand is <b>not</b> down.',
				'So B goes through a NOT gate first, then into an AND gate with A: $Y = A \\cdot \\overline{B}$. Try all four cases: only “key on, stand up” starts the engine.'
			],
			callout: {
				kind: 'tip',
				text: 'Real chips are built mostly from NAND gates (an AND followed by a NOT). Enough of them can make every other gate, and then adders and memory.'
			},
			changes: ['− sets', '+ the bike’s circuit: a NOT gate and an AND gate', '+ input switch'],
			metrics: bikeScene('11').metrics,
			interact: {
				kind: 'toggle',
				key: 'ab',
				label: 'Inputs',
				value: '11',
				options: caseOptions
			},
			scene: bikeScene('11').scene,
			live: (v) => bikeScene(asCase(v.ab, '11'))
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Digital circuits use two voltages: high means <b>1</b>, low means <b>0</b>.</li><li><b>NOT</b>: the output is the opposite of the input, $Y = \\overline{A}$. One transistor makes it.</li><li><b>AND</b>: 1 only if every input is 1, $Y = A \\cdot B$ (switches in series).</li><li><b>OR</b>: 1 if any input is 1, including both, $Y = A + B$ (switches in parallel).</li><li>Gates join into circuits that decide, like $Y = A \\cdot \\overline{B}$ for the bike.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: send 1s and 0s, voices and music across a whole country on radio waves. That is communication.'
			},
			changes: ['− the bike’s circuit', '+ the three gate symbols', '+ recap card'],
			metrics: { a: '1', b: '0', y: '1' },
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'An OR gate has A = 1 and B = 1. The output Y is…',
			choices: [{ text: '0' }, { text: '1', correct: true }, { text: '2' }, { text: 'undefined' }],
			explain: 'OR gives 1 if any input is 1, including both.'
		},
		{
			kind: 'choice',
			question: 'A signal goes through two NOT gates, one after the other. The output is…',
			choices: [
				{ text: 'always 0' },
				{ text: 'always 1' },
				{ text: 'the same as the input', correct: true },
				{ text: 'the opposite of the input' }
			],
			explain: 'Each NOT flips the signal, so two flips bring it back: 1 → 0 → 1.'
		},
		{
			kind: 'choice',
			question: 'A lamp should light only when both of two switches are pressed. Which gate fits?',
			choices: [
				{ text: 'AND', correct: true },
				{ text: 'OR' },
				{ text: 'NOT' },
				{ text: 'none: it needs two gates' }
			],
			explain: 'AND gives 1 only if every input is 1, like two switches in series.'
		}
	]
};

export default lesson;
