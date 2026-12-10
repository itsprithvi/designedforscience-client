import type { Entity, Tone } from '@dfs/engine';
import { circle, counter, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/12-electrostatics-and-circuits/10-wheatstone-and-potentiometer.md
 * No physics kit: circuits are drawn from math-2d pieces as in
 * series-and-parallel (wires broken at each symbol, box resistors, a cell as a
 * long thin + plate and a short thick − plate). The galvanometer is a dial with
 * a needle that pivots (placement `turn`) about a point near its bottom.
 *
 * Bridge: 6 V cell, C = 0 V, galvanometer 50 Ω. P = 10, Q = 20, R = 20, X = 40
 * balances at 4 V. With X = 26 Ω the bridge balances at R = 13 Ω; the
 * galvanometer current for other R comes from the two junction equations.
 * Potentiometer: 2.00 V across 100 cm (0.02 V/cm); a 1.50 V cell balances at 75 cm.
 */

type Entities = Record<string, Entity>;

const fmt = (n: number, d = 2) => n.toFixed(d);

// ── Circuit symbols ─────────────────────────────────────────────────────────

/** A horizontal wire from x1 to x2 at y, broken at each symbol (centre, half-width). */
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

/** A vertical wire from y1 to y2 at x, broken at each symbol (centre, half-height). */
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

const CELL_GAP = 6;
/** A cell on a horizontal wire: long thin + plate on the left, short thick − plate on the right. */
const cell = (id: string, x: number, y: number): Entities => ({
	[`${id}P`]: segment(x - CELL_GAP, y - 22, x - CELL_GAP, y + 22, { width: 3 }),
	[`${id}N`]: segment(x + CELL_GAP, y - 11, x + CELL_GAP, y + 11, { width: 7 })
});

const RES_H = 32;
const resistor = (id: string, x: number, y: number): Entities => ({
	[id]: rect(x - RES_H, y - 13, 2 * RES_H, 26, { fill: 0, width: 2.5 })
});

const dot = (id: string, x: number, y: number): Entities => ({
	[id]: counter(x, y, { r: 5, tone: 'ink' })
});

const DIAL_R = 26;
const MAX_SWING = 50;
/**
 * A centre-zero galvanometer dial at (x, y). `angle` is the needle's swing in
 * degrees (positive = right); null hides the needle.
 */
function dial(id: string, x: number, y: number, angle: number | null): Entities {
	const py = y + 12;
	return {
		[id]: circle(x, y, DIAL_R, { tone: 'ink' }),
		[`${id}Zero`]: segment(x, y - DIAL_R + 2, x, y - DIAL_R + 8, { width: 2, tone: 'muted' }),
		[`${id}Needle`]: segment(x, py, x, py - 22, {
			width: 2.5,
			tone: 'error',
			turn: -(angle ?? 0),
			origin: [x, py],
			alpha: angle === null ? 0 : 1
		}),
		[`${id}Pivot`]: counter(x, py, { r: 3, tone: 'ink' })
	};
}

/** Needle swing for a signed reading, scaled so `full` gives the largest swing. */
const swing = (v: number, full: number) =>
	Math.max(-MAX_SWING, Math.min(MAX_SWING, (v / full) * MAX_SWING));

// ── The bridge ──────────────────────────────────────────────────────────────
const BL = 90;
const BR = 450;
const BT = 120;
const BB = 260;
const MID = 270;
const XP = 175;
const XQ = 365;
const CELL_Y = 360;
const DIAL_Y = 190;
const E_BRIDGE = 6;
const RG = 50;

interface BridgeOpts {
	P: string;
	Q: string;
	R: string;
	X: string;
	angle: number | null;
	gLabel: string;
	gTone?: Tone;
	vb?: string;
	vd?: string;
	currents?: boolean;
}

function bridge(o: BridgeOpts): Entities {
	const out: Entities = {
		...hwire('top', BT, BL, BR, [
			[XP, RES_H],
			[XQ, RES_H]
		]),
		...hwire('bot', BB, BL, BR, [
			[XP, RES_H],
			[XQ, RES_H]
		]),
		...vwire('left', BL, BT, CELL_Y, []),
		...vwire('right', BR, BT, CELL_Y, []),
		...vwire('gw', MID, BT, BB, [[DIAL_Y, DIAL_R]]),
		...hwire('cw', CELL_Y, BL, BR, [[MID, CELL_GAP]]),
		...cell('cell', MID, CELL_Y),
		...resistor('resP', XP, BT),
		...resistor('resQ', XQ, BT),
		...resistor('resR', XP, BB),
		...resistor('resX', XQ, BB),
		...dot('nA1', BL, BT),
		...dot('nA2', BL, BB),
		...dot('nC1', BR, BT),
		...dot('nC2', BR, BB),
		...dot('nB', MID, BT),
		...dot('nD', MID, BB),
		...dial('g', MID, DIAL_Y, o.angle),
		gName: text(MID - 36, DIAL_Y, 'G', { size: 17, anchor: 'end', bold: true }),
		gLab: text(MID + 36, DIAL_Y, o.gLabel, {
			size: 15,
			anchor: 'start',
			tone: o.gTone ?? 'ink'
		}),
		lA: text(68, DIAL_Y, 'A', { size: 17, bold: true }),
		lC: text(472, DIAL_Y, 'C', { size: 17, bold: true }),
		lB: text(MID, BT - 22, 'B', { size: 17, bold: true }),
		lD: text(MID, BB + 22, 'D', { size: 17, bold: true }),
		labP: text(XP, BT - 30, o.P, { size: 16 }),
		labQ: text(XQ, BT - 30, o.Q, { size: 16 }),
		labR: text(XP, BB + 32, o.R, { size: 16 }),
		labX: text(XQ, BB + 32, o.X, { size: 16, tone: o.X.includes('?') ? 'unknown' : 'ink' }),
		cellL: text(MID, CELL_Y + 36, `${E_BRIDGE} V`, { size: 16 })
	};
	if (o.vb !== undefined) out.vB = text(MID, BT - 48, o.vb, { size: 15, tone: 'accent' });
	if (o.vd !== undefined) out.vD = text(MID, BB + 46, o.vd, { size: 15, tone: 'accent' });
	if (o.currents) {
		out.i1 = text(118, BT + 26, '0.2 A', { size: 15, tone: 'blue' });
		out.i2 = text(118, BB - 26, '0.1 A', { size: 15, tone: 'blue' });
	}
	return out;
}

/** Potentials at B and D and the galvanometer current (mA, + means B → D). */
function solveBridge(P: number, Q: number, R: number, X: number) {
	const a11 = 1 / P + 1 / Q + 1 / RG;
	const a22 = 1 / R + 1 / X + 1 / RG;
	const a12 = -1 / RG;
	const b1 = E_BRIDGE / P;
	const b2 = E_BRIDGE / R;
	const det = a11 * a22 - a12 * a12;
	const vb = (b1 * a22 - a12 * b2) / det;
	const vd = (a11 * b2 - a12 * b1) / det;
	return { vb, vd, mA: ((vb - vd) / RG) * 1000 };
}

// ── Step 1: the kitchen scale ───────────────────────────────────────────────
function scale(): Entities {
	const out: Entities = {
		body: rect(60, 260, 300, 70, { tone: 'muted', fill: 0.2, width: 2 }),
		plat: rect(90, 232, 240, 18, { tone: 'muted', fill: 0.45, width: 2 }),
		stem: rect(195, 250, 30, 10, { tone: 'muted', fill: 0.45, width: 2 }),
		disp: rect(155, 276, 110, 38, { tone: 'teal', fill: 0.15, width: 2 }),
		dispT: text(210, 295, '500 g', { size: 18, bold: true }),
		scaleL: text(210, 362, 'kitchen scale', { size: 16 }),
		gaugeT: text(600, 92, 'strain gauge inside', { size: 16 }),
		g0: text(600, 240, 'empty: 120.00 Ω', { size: 16 }),
		g1: text(600, 270, '500 g on: 120.12 Ω', { size: 16, tone: 'accent' }),
		g2: text(600, 300, 'change: 0.1%', { size: 16 }),
		q: text(400, 410, 'How can a circuit notice a change this small?', {
			size: 20,
			tone: 'unknown'
		})
	};
	const piles: [number, number][] = [
		[140, 214],
		[175, 214],
		[210, 214],
		[245, 214],
		[280, 214],
		[192, 182],
		[228, 182]
	];
	piles.forEach(([x, y], i) => {
		out[`lad${i}`] = counter(x, y, { r: 16, tone: 'accent' });
	});
	const pts: number[] = [480, 200];
	for (let i = 0; i < 8; i++) {
		const x = 495 + i * 30;
		pts.push(x, 200, x, 120, x + 15, 120, x + 15, 200);
	}
	pts.push(735, 200);
	out.gauge = polygon(pts, { open: true, width: 2.5, tone: 'accent' });
	return out;
}

// ── Steps 2–3: the balanced bridge ──────────────────────────────────────────
const BAL = { P: 'P = 10 Ω', Q: 'Q = 20 Ω', R: 'R = 20 Ω', X: 'X = 40 Ω' };

function predictBridge(revealed: boolean): Entities {
	const out = bridge({
		...BAL,
		angle: revealed ? 0 : null,
		gLabel: revealed ? '0 mA' : '?',
		gTone: revealed ? 'result' : 'unknown'
	});
	const tone: Tone = revealed ? 'ink' : 'unknown';
	out.ask1 = text(625, 175, 'Which way does current', { size: 18, tone });
	out.ask2 = text(625, 205, 'flow from B to D?', { size: 18, tone });
	return out;
}

const balancePanel = () =>
	panel(
		490,
		80,
		285,
		[
			'No current in G: $V_B = V_D$',
			'P, Q: $I_1$; R, X: $I_2$',
			'A to B = A to D: $I_1 P = I_2 R$',
			'B to C = D to C: $I_1 Q = I_2 X$',
			'Divide: $\\dfrac{P}{Q} = \\dfrac{R}{X}$'
		],
		{ title: 'Balanced bridge', size: 16, highlight: 4 }
	);

// ── Step 4: find the unknown ────────────────────────────────────────────────
const X_UNKNOWN = 26;
const R_BAL = 13;

function findX(R: number) {
	const s = solveBridge(10, 20, R, X_UNKNOWN);
	const bal = R === R_BAL;
	const mA = bal ? 0 : s.mA;
	const dir = mA > 0 ? 'B → D' : 'D → B';
	const lines = bal
		? [
				`Balanced at $R = ${R_BAL}\\ \\Omega$`,
				'$X = R \\times \\dfrac{Q}{P}$',
				'$X = 13 \\times \\dfrac{20}{10} = 26\\ \\Omega$'
			]
		: [`$V_B$ = ${fmt(s.vb)} V`, `$V_D$ = ${fmt(s.vd)} V`, 'Not balanced: change R'];
	return {
		scene: {
			entities: {
				...bridge({
					P: 'P = 10 Ω',
					Q: 'Q = 20 Ω',
					R: `R = ${R} Ω`,
					X: bal ? 'X = 26 Ω' : 'X = ?',
					angle: swing(mA, 15),
					gLabel: bal ? '0 mA' : `${fmt(Math.abs(mA), 1)} mA, ${dir}`,
					gTone: bal ? 'result' : 'ink',
					vb: `${fmt(bal ? 4 : s.vb)} V`,
					vd: `${fmt(bal ? 4 : s.vd)} V`
				}),
				pan: panel(490, 110, 285, lines, {
					title: bal ? 'Balanced' : 'Galvanometer',
					size: 16,
					highlight: bal ? 2 : undefined
				})
			}
		},
		metrics: { R: `${R} Ω`, X: bal ? '26 Ω' : '?', L: '?', E: '?' }
	};
}

// ── Step 5: the kitchen-scale bridge ────────────────────────────────────────
function scaleBridge(): Entities {
	return {
		...bridge({
			P: '120 Ω',
			Q: '120 Ω',
			R: '120 Ω',
			X: 'X = 120.12 Ω',
			angle: -6,
			gLabel: '1.5 mV',
			gTone: 'accent',
			vb: '3.0000 V',
			vd: '3.0015 V'
		}),
		pan: panel(
			490,
			90,
			285,
			[
				'Empty: all four 120 Ω',
				'Balanced: the meter reads 0',
				'500 g: $X = 120.12\\ \\Omega$',
				'$V_D - V_B = 1.5$ mV',
				'More weight, more millivolts'
			],
			{ title: 'Kitchen scale', size: 16, highlight: 3 }
		)
	};
}

// ── Steps 6–8: the potentiometer ────────────────────────────────────────────
const WA = 60;
const WB = 460;
const WY = 150;
const PER_CM = (WB - WA) / 100;
const DRIVE_Y = 60;
const TEST_Y = 330;
const TEST_CELL_X = 140;
const TEST_G_X = 240;
const LEAD_X = 330;
const GRAD = 0.02;
const EMF = 1.5;
const L_BAL = 75;

/** The wire with its driver loop and centimetre ticks. */
function wire(): Entities {
	const out: Entities = {
		...vwire('dL', WA, DRIVE_Y, WY, []),
		...vwire('dR', WB, DRIVE_Y, WY, []),
		...hwire('dT', DRIVE_Y, WA, WB, [[260, CELL_GAP]]),
		...cell('dCell', 260, DRIVE_Y),
		dLab: text(260, 100, '2.00 V across the wire', { size: 15 }),
		wire: segment(WA, WY, WB, WY, { width: 5, tone: 'accent' }),
		...dot('wA', WA, WY),
		...dot('wB', WB, WY),
		wAL: text(40, WY, 'A', { size: 17, bold: true }),
		wBL: text(480, WY, 'B', { size: 17, bold: true })
	};
	for (const cm of [0, 25, 50, 75, 100]) {
		const x = WA + cm * PER_CM;
		out[`tk${cm}`] = segment(x, WY - 14, x, WY - 6, { width: 1.5, tone: 'muted' });
		out[`tkL${cm}`] = text(
			cm === 0 ? x - 6 : cm === 100 ? x + 6 : x,
			WY - 26,
			cm === 100 ? '100 cm' : String(cm),
			{
				size: 14,
				tone: 'muted',
				anchor: cm === 0 ? 'end' : cm === 100 ? 'start' : 'middle'
			}
		);
	}
	return out;
}

/** Voltage from A at each tick (step 6). */
function wireVolts(): Entities {
	const out: Entities = {};
	for (const cm of [0, 25, 50, 75, 100]) {
		const v = cm * GRAD;
		out[`wv${cm}`] = text(WA + cm * PER_CM, WY + 28, `${cm === 0 ? '0' : v.toFixed(1)} V`, {
			size: 15,
			tone: 'accent'
		});
	}
	return out;
}

/** Test loop with cell, galvanometer and jockey at L cm. */
function testLoop(L: number, cellLabel: string): Entities {
	const jx = WA + L * PER_CM;
	const diff = GRAD * L - EMF;
	const bal = Math.abs(diff) < 1e-9;
	const left = jx < LEAD_X;
	return {
		...vwire('tL', WA, WY, TEST_Y, []),
		...hwire('tB', TEST_Y, WA, LEAD_X, [
			[TEST_CELL_X, CELL_GAP],
			[TEST_G_X, DIAL_R]
		]),
		...cell('tCell', TEST_CELL_X, TEST_Y),
		...dial('tg', TEST_G_X, TEST_Y, bal ? 0 : swing(diff, 0.6)),
		...dot('tEnd', LEAD_X, TEST_Y),
		tgName: text(TEST_G_X, TEST_Y + 46, 'G', { size: 17, bold: true }),
		tCellL: text(40, TEST_Y + 74, cellLabel, { size: 15, anchor: 'start' }),
		lead: segment(LEAD_X, TEST_Y, jx, WY + 18, { width: 2, tone: 'ink' }),
		jockey: polygon([jx, WY + 3, jx - 8, WY + 18, jx + 8, WY + 18], {
			tone: 'ink',
			fill: 0.8,
			width: 1.5
		}),
		jL: text(left ? jx - 14 : jx + 14, WY + 20, 'J', {
			size: 16,
			bold: true,
			anchor: left ? 'end' : 'start'
		})
	};
}

function balanceCell(L: number) {
	const v = GRAD * L;
	const bal = L === L_BAL;
	const lines = bal
		? ['$V_{AJ} = 0.02 \\times 75 = 1.50$ V', 'G reads zero', '$\\varepsilon = 1.50$ V']
		: [
				'Wire: 0.02 V per cm',
				`$V_{AJ} = 0.02 \\times ${L} = ${fmt(v)}$ V`,
				'G swings: not balanced'
			];
	return {
		scene: {
			entities: {
				...wire(),
				...testLoop(L, 'test cell, ε = ?'),
				pan: panel(500, 200, 275, lines, {
					title: bal ? 'Balanced' : 'Potentiometer',
					size: 16,
					highlight: bal ? 2 : undefined
				})
			}
		},
		metrics: { R: '?', X: '?', L: `${L} cm`, E: bal ? '1.50 V' : '?' }
	};
}

// ── Step 9: recap ───────────────────────────────────────────────────────────
function recap(): Entities {
	return {
		...bridge({
			P: 'P = 10 Ω',
			Q: 'Q = 20 Ω',
			R: 'R = 13 Ω',
			X: 'X = 26 Ω',
			angle: 0,
			gLabel: '0 mA',
			gTone: 'result'
		}),
		pan: panel(
			490,
			40,
			285,
			[
				'Bridge balances: $\\dfrac{P}{Q} = \\dfrac{R}{X}$',
				'Null method: only a zero',
				'Potentiometer: $V \\propto L$',
				'$\\varepsilon = 0.02 \\times 75 = 1.50$ V',
				'Balance: no current drawn'
			],
			{ title: 'Rules', size: 16 }
		)
	};
}

const lesson: LessonInput = {
	id: 'wheatstone-and-potentiometer',
	title: 'The Wheatstone bridge and potentiometer',
	summary:
		'A kitchen scale notices a resistance change of 0.1%, far smaller than any ordinary meter can read. The trick is to balance a circuit until a needle reads exactly zero.',
	level: 'intermediate',
	minutes: 10,
	version: 1,
	requires: ['kirchhoffs-laws'],
	metrics: [
		{ key: 'R', label: 'Known resistor R' },
		{ key: 'X', label: 'Unknown X' },
		{ key: 'L', label: 'Jockey at' },
		{ key: 'E', label: 'Test cell emf' }
	],
	goals: [
		{ text: 'Predict that no current flows through the middle of a balanced bridge', step: 2 },
		{
			text: "Use Kirchhoff's laws to show that a bridge balances when $\\dfrac{P}{Q} = \\dfrac{R}{X}$",
			step: 3
		},
		{ text: 'Find an unknown resistance by balancing a bridge', step: 4 },
		{
			text: 'Explain why a null (zero) reading is more exact than reading a meter’s scale',
			step: 5
		},
		{
			text: 'Use a potentiometer wire to measure the emf of a cell without drawing current from it',
			step: 8
		}
	],
	steps: [
		{
			short: 'A sensitive scale',
			chapter: 'problem',
			title: 'How does a scale notice 0.1%?',
			body: [
				'Inside a digital kitchen scale is a metal bar with a <b>strain gauge</b> glued to it: a zigzag of thin foil. Put 500 g of laddoos on the scale, the bar bends a tiny bit, and the foil stretches. Its resistance rises from 120.00 Ω to 120.12 Ω.',
				'That is a change of 0.1%. An ordinary meter is only accurate to about 1%, so its error is ten times bigger than the change. How can the scale notice it?'
			],
			callout: {
				kind: 'concept',
				text: 'Stretching a wire makes it longer and thinner, and both raise its resistance.'
			},
			changes: [
				'+ kitchen scale with 500 g of laddoos',
				'+ strain gauge: 120.00 Ω → 120.12 Ω',
				'+ the question'
			],
			metrics: { R: '?', X: '?', L: '?', E: '?' },
			scene: { entities: scale() }
		},
		{
			short: 'The bridge',
			chapter: 'predict',
			title: 'Does current flow across the bridge?',
			body: [
				'Four resistors are joined in a square called a <b>bridge</b>: P and Q along the top, R and X along the bottom. A 6 V cell drives current from A to C through both branches.',
				'A <b>galvanometer</b> G joins the middle points B and D. It is a very sensitive meter whose needle sits in the middle at zero and swings left or right with the direction of a tiny current. What does it show here?'
			],
			revealBody: [
				'<b>No current flows through G.</b> The needle stays at zero, even though the galvanometer is joined to the cell through the resistors.'
			],
			changes: [
				'− scale and strain gauge',
				'+ bridge: P, Q, R, X, a galvanometer and a 6 V cell',
				'~ (after you answer) the needle shows zero'
			],
			metrics: { R: '20 Ω', X: '40 Ω', L: '?', E: '?' },
			predict: {
				question: 'Through the galvanometer from B to D…',
				choices: [
					{
						text: 'current flows: every wire joined to a cell carries current',
						hint: 'Current only flows between two points at different potentials. Work out the potential at B and at D.'
					},
					{
						text: 'current flows: the bottom branch has bigger resistors, so it pushes harder',
						hint: 'The bottom resistors are bigger, but in the same ratio, 1 to 2, as the top ones. Compare how each branch shares the 6 V.'
					},
					{ text: 'no current flows', correct: true }
				]
			},
			scene: { entities: predictBridge(false) },
			live: ({ revealed }) => (revealed ? { scene: { entities: predictBridge(true) } } : {})
		},
		{
			short: 'Why it balances',
			chapter: 'derive',
			title: 'Two potential dividers at the same level',
			body: [
				'Take C as 0 V, so A is at 6 V. The top branch is a potential divider (a chain of resistors that shares out a voltage): 0.2 A flows through 30 Ω, so P takes 2 V and B sits at <b>4 V</b>. Along the bottom, 0.1 A flows through 60 Ω, R takes 2 V, and D sits at <b>4 V</b> too. With no potential difference between B and D, nothing pushes charge through G.',
				'Kirchhoff’s laws give the rule. With no current in G, the junction rule says P and Q carry the same current $I_1$, and R and X carry $I_2$. The loop rule round A, B, D says the drops from A to B and from A to D are equal; round B, C, D, so are B to C and D to C. Divide one equation by the other: the bridge balances when $\\dfrac{P}{Q} = \\dfrac{R}{X}$.'
			],
			callout: {
				kind: 'warn',
				text: 'Balanced does not mean no current anywhere. 0.2 A still flows through P and Q, and 0.1 A through R and X. Only the bridge wire between B and D carries none.'
			},
			changes: [
				'+ potentials at B and D: 4 V each',
				'+ branch currents 0.2 A and 0.1 A',
				'+ panel: the balance condition'
			],
			metrics: { R: '20 Ω', X: '40 Ω', L: '?', E: '?' },
			scene: {
				entities: {
					...bridge({
						...BAL,
						angle: 0,
						gLabel: '0 mA',
						gTone: 'result',
						vb: '4 V',
						vd: '4 V',
						currents: true
					}),
					pan: balancePanel()
				}
			}
		},
		{
			short: 'Find the unknown',
			chapter: 'explore',
			title: 'Balance the bridge to measure X',
			body: [
				'Now X is a resistor you don’t know. Drag the slider to change R, and watch the galvanometer. When R is too small, D sits higher than B and the needle swings one way. When R is too big, it swings the other way.',
				'Find the one value where the needle reads <b>exactly zero</b>. Then the balance rule gives X: $X = R \\times \\dfrac{Q}{P}$.'
			],
			callout: {
				kind: 'tip',
				text: 'The needle tells you which way to go: its side shows whether R is too big or too small.'
			},
			changes: ['− branch currents', '~ X is now unknown', '+ slider for R'],
			metrics: findX(20).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'r', label: 'Known resistor R (Ω)', min: 5, max: 25, step: 1, value: 20 }]
			},
			scene: findX(20).scene,
			live: (v) => findX(Math.round(Number(v.r)))
		},
		{
			short: 'Why zero is exact',
			chapter: 'insight',
			title: 'A zero is easier to trust than a reading',
			body: [
				'At balance the galvanometer carries no current, so its own resistance doesn’t matter, and nobody has to read its scale. It only has to show <b>zero</b>, and a zero is the same on any meter. The rule $\\dfrac{P}{Q} = \\dfrac{R}{X}$ doesn’t even contain the cell’s voltage.',
				'The kitchen scale uses a bridge of four 120 Ω arms, one of them the strain gauge. Empty, it is balanced. With 500 g on, the gauge becomes 120.12 Ω and D rises 1.5 mV above B. An amplifier measures that small voltage, which starts from an exact zero, and turns it into grams.'
			],
			callout: {
				kind: 'insight',
				text: 'The balance point doesn’t depend on the cell. A weak cell only makes the needle less lively near balance; the balance itself stays at the same R.'
			},
			changes: [
				'~ arms are now 120 Ω; X is the strain gauge, 120.12 Ω',
				'~ the meter shows 1.5 mV',
				'+ panel: the kitchen scale'
			],
			metrics: { R: '120 Ω', X: '120.12 Ω', L: '?', E: '?' },
			scene: { entities: scaleBridge() }
		},
		{
			short: 'Volts along a wire',
			chapter: 'derive',
			title: 'The potentiometer: volts by the centimetre',
			body: [
				'A <b>potentiometer</b> is a long, even wire with a steady current through it, here driven by a cell that keeps 2.00 V across 100 cm. Every centimetre has the same resistance and carries the same current, so every centimetre has the same voltage across it: <b>0.02 V per cm</b>.',
				'So the voltage between A and any point is proportional to the length: $V = 0.02 \\times L$. At 75 cm it is 1.5 V. The wire is a ruler for volts.'
			],
			changes: [
				'− bridge and panel',
				'+ potentiometer wire, 100 cm, with its driver cell',
				'+ voltage at each 25 cm'
			],
			metrics: { R: '?', X: '?', L: '?', E: '?' },
			scene: {
				entities: {
					...wire(),
					...wireVolts(),
					pan: panel(
						500,
						200,
						275,
						['100 cm: 2.00 V', '1 cm: $2.00 \\div 100 = 0.02$ V', '$V = 0.02 \\times L$'],
						{ title: 'Uniform wire', size: 16, highlight: 2 }
					)
				}
			}
		},
		{
			short: 'Balance a cell',
			chapter: 'explore',
			title: 'Slide the jockey to find the emf',
			body: [
				'The test cell pushes one way through the galvanometer, and the wire from A to J pushes the other way. Drag the slider to move the <b>jockey</b> J, a sliding contact, along the wire.',
				'When the voltage from A to J equals the cell’s emf, the two pushes cancel and the needle reads zero. That happens at 75 cm, so $\\varepsilon = 0.02 \\times 75 = 1.50$ V.'
			],
			callout: {
				kind: 'tip',
				text: 'The + end of the test cell must face the + end of the wire, at A. Joined the other way round, the two pushes add and there is no balance point.'
			},
			changes: [
				'− voltage labels',
				'+ test cell, galvanometer and jockey',
				'+ slider for the jockey'
			],
			metrics: balanceCell(40).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'l', label: 'Jockey at (cm)', min: 0, max: 100, step: 1, value: 40 }]
			},
			scene: balanceCell(40).scene,
			live: (v) => balanceCell(Math.round(Number(v.l)))
		},
		{
			short: 'Better than a voltmeter',
			chapter: 'insight',
			title: 'Measuring emf without taking current',
			body: [
				'At balance no current flows through the test cell, so <b>no volts are lost inside it</b>. The potentiometer reads its true emf, 1.50 V.',
				'A voltmeter can’t do that. Joined across this old cell, which has an internal resistance of 10 Ω, a 140 Ω voltmeter draws 0.01 A. That loses $0.01 \\times 10 = 0.10$ V inside the cell, so the voltmeter reads only 1.40 V.'
			],
			callout: {
				kind: 'warn',
				text: 'A voltmeter across a cell reads its terminal voltage, not its emf, because it draws a little current. The two are equal only when the current is zero, which is exactly what a balanced potentiometer gives.'
			},
			changes: ['− slider', '~ jockey stays at 75 cm', '~ panel: voltmeter against potentiometer'],
			metrics: { R: '?', X: '?', L: '75 cm', E: '1.50 V' },
			scene: {
				entities: {
					...wire(),
					...testLoop(L_BAL, 'old cell, ε = 1.50 V, r = 10 Ω'),
					pan: panel(
						500,
						190,
						275,
						[
							'Voltmeter (140 Ω):',
							'$I = 1.50 \\div (10 + 140) = 0.01$ A',
							'reads $1.50 - 0.01 \\times 10 = 1.40$ V',
							'Potentiometer: $I = 0$',
							'reads $\\varepsilon = 1.50$ V'
						],
						{ title: 'Same old cell', size: 15, highlight: 4 }
					)
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A <b>Wheatstone bridge</b> balances, with no current through the galvanometer, when $\\dfrac{P}{Q} = \\dfrac{R}{X}$. Then $X = R \\times \\dfrac{Q}{P}$.</li><li>At balance B and D are at the same potential. Current still flows through all four arms.</li><li>A <b>null method</b> only needs a zero, so the meter’s scale, its resistance and the cell’s voltage don’t matter.</li><li>A <b>potentiometer</b> wire has the same voltage per centimetre all along it, so $V \\propto L$.</li><li>At balance a potentiometer draws no current from the test cell, so it measures the true emf.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: put a capacitor in a circuit with a resistor. It fills fast at first, then slower and slower. How long does it take?'
			},
			changes: ['− potentiometer', '+ the balanced bridge beside the rules'],
			metrics: { R: '13 Ω', X: '26 Ω', L: '75 cm', E: '1.50 V' },
			scene: { entities: recap() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'Why does a potentiometer measure a cell’s true emf, while a voltmeter reads a little less?',
			choices: [
				{ text: 'The potentiometer wire has no resistance' },
				{
					text: 'At balance no current flows through the cell, so no volts are lost inside it',
					correct: true
				},
				{ text: 'The potentiometer uses a bigger driving cell' },
				{ text: 'The galvanometer adds its own voltage' }
			],
			explain:
				'A voltmeter draws a small current, which loses $Ir$ inside the cell. At balance the potentiometer draws none.'
		},
		{
			kind: 'number',
			question:
				'A Wheatstone bridge balances with $P = 100$ Ω, $Q = 200$ Ω and $R = 50$ Ω. What is the unknown resistance $X$?',
			answer: 100,
			unit: 'Ω',
			explain:
				'At balance $\\dfrac{P}{Q} = \\dfrac{R}{X}$, so $X = R \\times \\dfrac{Q}{P} = 50 \\times 2 = 100$ Ω.'
		}
	]
};

export default lesson;
