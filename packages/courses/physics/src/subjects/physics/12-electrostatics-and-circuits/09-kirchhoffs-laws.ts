import type { Entity, Tone } from '@dfs/engine';
import { counter, panel, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/12-electrostatics-and-circuits/09-kirchhoffs-laws.md
 * No physics kit yet: circuits are drawn from math-2d pieces, as in
 * 06-electricity-and-magnetism/05-series-and-parallel. Wires are segments
 * broken at each symbol. Cells here sit on vertical wires: two horizontal
 * plates, the long thin + plate on top. Resistors on vertical wires are
 * upright boxes. Current arrows are short segments beside the wire; the I₂
 * arrow swaps its ends when I₂ is negative.
 *
 * Main circuit: ε₁ = 12 V with 3 Ω (left), lamp 2 Ω (middle), ε₂ = 9 V with
 * 3 Ω (right). Lamp voltage V = 2(12 + ε₂)/7; I₁ = (12 − V)/3,
 * I₂ = (ε₂ − V)/3, I₃ = V/2. At 9 V: 2 A, 1 A, 3 A. I₂ = 0 at ε₂ = 4.8 V.
 */

type Entities = Record<string, Entity>;

/** Round to at most 2 decimals and drop trailing zeros; true minus sign. */
const fmt = (n: number) => {
	const s = String(Number(n.toFixed(2)));
	return s.startsWith('-') ? `−${s.slice(1)}` : s;
};
/** For KaTeX: an ASCII minus is fine inside $…$. */
const kfmt = (n: number) => String(Number(n.toFixed(2)));

// ── Circuit symbols ─────────────────────────────────────────────────────────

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
	const cuts = [...gaps].sort((a, b) => a[0] - b[0]);
	cuts.forEach(([cy, h], i) => {
		out[`${id}${i}`] = segment(x, y, x, cy - h, { width: 3, tone });
		y = cy + h;
	});
	out[`${id}${cuts.length}`] = segment(x, y, x, y2, { width: 3, tone });
	return out;
}

const CELL_GAP = 6;
/** A cell on a vertical wire: long thin + plate on top, short thick − plate below. */
const vcell = (id: string, x: number, y: number): Entities => ({
	[`${id}P`]: segment(x - 22, y - CELL_GAP, x + 22, y - CELL_GAP, { width: 3 }),
	[`${id}N`]: segment(x - 11, y + CELL_GAP, x + 11, y + CELL_GAP, { width: 7 })
});

const RES_H = 32;
/** Resistor on a horizontal wire. */
const hres = (id: string, x: number, y: number): Entities => ({
	[id]: rect(x - RES_H, y - 13, 2 * RES_H, 26, { fill: 0, width: 2.5 })
});
/** Resistor on a vertical wire. */
const vres = (id: string, x: number, y: number): Entities => ({
	[id]: rect(x - 13, y - RES_H, 26, 2 * RES_H, { fill: 0, width: 2.5 })
});

const dot = (id: string, x: number, y: number, r = 5): Entities => ({
	[id]: counter(x, y, { r, tone: 'ink' })
});

/** A current arrow from (x1, y1) to (x2, y2). */
const arrow = (x1: number, y1: number, x2: number, y2: number, tone: Tone = 'blue') =>
	segment(x1, y1, x2, y2, { width: 2.5, arrow: 'end', tone });

// ── The two-battery circuit (steps 1, 5–8) ──────────────────────────────────
const K = { T: 100, B: 350, xL: 90, xM: 270, xR: 450, yRes: 170, yCell: 270, yLamp: 225 };

/** Currents for right-battery emf e2. */
function solve(e2: number) {
	const V = (2 * (12 + e2)) / 7;
	return { I1: (12 - V) / 3, I2: (e2 - V) / 3, I3: V / 2 };
}

interface TwoOpts {
	e2: number;
	/** Current labels: null shows "?". */
	solved: boolean;
	loops?: boolean;
	power?: boolean;
}

function twoBattery(o: TwoOpts): Entities {
	const { T, B, xL, xM, xR, yRes, yCell, yLamp } = K;
	const c = solve(o.e2);
	const rev = o.solved && c.I2 < -0.005;
	const i2Tone: Tone = !o.solved ? 'unknown' : rev ? 'accent' : 'blue';
	const lab = (n: string, v: number) => (o.solved ? `$I_${n} = ${kfmt(v)}$ A` : `$I_${n} = ?$`);
	const tone: Tone = o.solved ? 'blue' : 'unknown';
	const out: Entities = {
		...hwire('top', T, xL, xR, []),
		...hwire('bot', B, xL, xR, []),
		...vwire('wL', xL, T, B, [
			[yRes, RES_H],
			[yCell, CELL_GAP]
		]),
		...vwire('wM', xM, T, B, [[yLamp, RES_H]]),
		...vwire('wR', xR, T, B, [
			[yRes, RES_H],
			[yCell, CELL_GAP]
		]),
		...vres('rL', xL, yRes),
		...vres('lamp', xM, yLamp),
		...vres('rR', xR, yRes),
		...vcell('cL', xL, yCell),
		...vcell('cR', xR, yCell),
		...dot('jT', xM, T),
		...dot('jB', xM, B),
		rLL: text(xL + 30, yRes, '3 Ω', { size: 16, anchor: 'start' }),
		cLL: text(xL + 30, yCell, '12 V', { size: 16, anchor: 'start' }),
		lampL: text(xM + 22, yLamp, 'lamp 2 Ω', { size: 16, anchor: 'start' }),
		rRL: text(xR - 30, yRes, '3 Ω', { size: 16, anchor: 'end' }),
		cRL: text(xR - 30, yCell, `${o.e2} V`, { size: 16, anchor: 'end' }),
		i1A: arrow(140, T - 16, 210, T - 16, tone),
		i1L: text(175, T - 40, lab('1', c.I1), { size: 16, tone }),
		i2A: rev ? arrow(330, T - 16, 400, T - 16, i2Tone) : arrow(400, T - 16, 330, T - 16, i2Tone),
		i2L: text(365, T - 40, lab('2', c.I2), { size: 16, tone: i2Tone }),
		i3A: arrow(xM - 20, 282, xM - 20, 332, tone),
		i3L: text(xM - 30, 307, lab('3', c.I3), { size: 16, anchor: 'end', tone })
	};
	if (rev)
		out.charging = text(xR - 30, yCell + 28, 'being charged', {
			size: 15,
			anchor: 'end',
			tone: 'accent'
		});
	if (o.loops)
		Object.assign(out, {
			loop1: text(185, 215, 'loop 1', { size: 16, tone: 'muted' }),
			loop2: text(360, 300, 'loop 2', { size: 16, tone: 'muted' })
		});
	if (o.power)
		Object.assign(out, {
			pRL: text(xL + 30, yRes + 24, '12 W', { size: 15, anchor: 'start', tone: 'error' }),
			pCL: text(xL + 30, yCell + 24, '24 W', { size: 15, anchor: 'start', tone: 'teal' }),
			pLamp: text(xM + 22, yLamp + 24, '18 W', { size: 15, anchor: 'start', tone: 'error' }),
			pRR: text(xR - 30, yRes + 24, '3 W', { size: 15, anchor: 'end', tone: 'error' }),
			pCR: text(xR - 30, yCell + 24, '9 W', { size: 15, anchor: 'end', tone: 'teal' })
		});
	return out;
}

const metricsOf = (e2: number) => {
	const c = solve(e2);
	return { I1: `${fmt(c.I1)} A`, I2: `${fmt(c.I2)} A`, I3: `${fmt(c.I3)} A` };
};
const UNKNOWN = { I1: '?', I2: '?', I3: '?' };

// Step 1
function problem(): Entities {
	return {
		...twoBattery({ e2: 9, solved: false }),
		q1: text(625, 190, 'How much current flows', { size: 20, tone: 'unknown' }),
		q2: text(625, 220, 'in each branch?', { size: 20, tone: 'unknown' }),
		n1: text(625, 280, 'Two batteries: series and', { size: 16, tone: 'muted' }),
		n2: text(625, 305, 'parallel rules can’t help.', { size: 16, tone: 'muted' })
	};
}

// Step 2: the junction rule
function junction(rawX: number) {
	const x = Math.max(0, Math.min(4, rawX));
	const total = 3 + x;
	const J = { x: 250, y: 230 };
	return {
		scene: {
			entities: {
				jIn1: segment(60, J.y, J.x, J.y, { width: 3 }),
				jIn2: segment(J.x, 60, J.x, J.y, { width: 3 }),
				jOut: segment(J.x, J.y, 440, J.y, { width: 3 }),
				...dot('node', J.x, J.y, 7),
				a1: arrow(100, J.y - 20, 170, J.y - 20),
				a1L: text(135, J.y - 44, '3 A', { size: 17, tone: 'blue' }),
				a2: arrow(J.x + 20, 90, J.x + 20, 160),
				a2L: text(J.x + 32, 125, `${kfmt(x)} A`, { size: 17, anchor: 'start', tone: 'blue' }),
				a3: arrow(330, J.y - 20, 400, J.y - 20),
				a3L: text(365, J.y - 44, `${kfmt(total)} A`, { size: 17, tone: 'blue' }),
				inL: text(110, J.y + 34, 'in', { size: 15, tone: 'muted' }),
				outL: text(390, J.y + 34, 'out', { size: 15, tone: 'muted' }),
				pan: panel(
					500,
					140,
					275,
					[`In: $3 + ${kfmt(x)} = ${kfmt(total)}$ A`, `Out: $${kfmt(total)}$ A`, 'In = out'],
					{ title: 'Junction rule', size: 17, highlight: 2 }
				)
			}
		},
		metrics: UNKNOWN
	};
}

// Steps 3–4: a single loop
const S = { L: 90, R: 430, T: 100, B: 350, xTop: 260, yMid: 225 };

/** Single loop: 12 V cell on the left; on the right a 4 Ω resistor ('res') or a 6 V cell ('cell'). */
function singleLoop(right: 'res' | 'cell'): Entities {
	const { L, R, T, B, xTop, yMid } = S;
	return {
		...hwire('sTop', T, L, R, [[xTop, RES_H]]),
		...hwire('sBot', B, L, R, []),
		...vwire('sL', L, T, B, [[yMid, CELL_GAP]]),
		...vwire('sR', R, T, B, [[yMid, right === 'res' ? RES_H : CELL_GAP]]),
		...vcell('sCell', L, yMid),
		...hres('sTopR', xTop, T),
		...(right === 'res' ? vres('sRightR', R, yMid) : vcell('sCell2', R, yMid))
	};
}

function loopRule(): Entities {
	const { L, R, T, B, xTop, yMid } = S;
	return {
		...singleLoop('res'),
		topL: text(xTop, T - 30, '2 Ω', { size: 16 }),
		rightL: text(R + 22, yMid, '4 Ω', { size: 16, anchor: 'start' }),
		riseL: text(L + 30, yMid, '+12 V', { size: 16, anchor: 'start', tone: 'teal' }),
		drop1: text(xTop, T + 32, '−4 V', { size: 16, tone: 'error' }),
		drop2: text(R - 30, yMid, '−8 V', { size: 16, anchor: 'end', tone: 'error' }),
		v12: text(L, T - 30, '12 V', { size: 16, tone: 'accent' }),
		v8: text(R, T - 30, '8 V', { size: 16, tone: 'accent' }),
		v0: text(xTop, B + 28, '0 V', { size: 16, tone: 'accent' }),
		iA: arrow(312, T - 16, 372, T - 16),
		iL: text(342, T - 40, 'I = 2 A', { size: 16, tone: 'blue' }),
		pan: panel(
			500,
			100,
			275,
			[
				'Start at the bottom: 0 V',
				'Through the cell: $+12$ V',
				'Through 2 Ω: $-2 \\times 2 = -4$ V',
				'Through 4 Ω: $-2 \\times 4 = -8$ V',
				'$12 - 4 - 8 = 0$'
			],
			{ title: 'Round the loop', size: 16, highlight: 4 }
		)
	};
}

function faceToFace(revealed: boolean): Entities {
	const { L, R, T, yMid } = S;
	const out: Entities = {
		...singleLoop('cell'),
		topL: text(S.xTop, T - 30, '3 Ω', { size: 16 }),
		riseL: text(L + 30, yMid, '12 V', { size: 16, anchor: 'start' }),
		right6: text(R - 30, yMid, '6 V', { size: 16, anchor: 'end' }),
		iL: text(342, T - 40, revealed ? 'I = 2 A' : 'I = ?', {
			size: 16,
			tone: revealed ? 'blue' : 'unknown'
		})
	};
	if (revealed)
		Object.assign(out, {
			iA: arrow(312, T - 16, 372, T - 16),
			charging: text(R - 30, yMid + 30, 'being charged', {
				size: 15,
				anchor: 'end',
				tone: 'accent'
			}),
			pan: panel(
				500,
				100,
				275,
				[
					'Up through 12 V: $+12$',
					'Through 3 Ω: $-3I$',
					'Down through 6 V: $-6$',
					'$12 - 3I - 6 = 0$',
					'$I = 2$ A'
				],
				{ title: 'Clockwise round the loop', size: 16, highlight: 4 }
			)
		});
	return out;
}

// Step 5
function solveIt(): Entities {
	return {
		...twoBattery({ e2: 9, solved: true, loops: true }),
		pan: panel(
			495,
			80,
			280,
			[
				'Junction: $I_3 = I_1 + I_2$',
				'Loop 1: $12 - 3I_1 - 2I_3 = 0$',
				'Loop 2: $9 - 3I_2 - 2I_3 = 0$',
				'So $5I_1 + 2I_2 = 12$',
				'and $2I_1 + 5I_2 = 9$',
				'$I_1 = 2$ A, $I_2 = 1$ A, $I_3 = 3$ A'
			],
			{ title: 'Kirchhoff’s laws', size: 16, highlight: 5 }
		)
	};
}

// Step 6
function weaker(raw: number) {
	const e2 = Math.max(0, Math.min(12, Math.round(raw)));
	const c = solve(e2);
	const rev = c.I2 < -0.005;
	return {
		scene: {
			entities: {
				...twoBattery({ e2, solved: true }),
				cap: text(
					260,
					405,
					rev
						? '$I_2$ is negative: the right battery is being charged'
						: 'Both batteries push current into the lamp',
					{ size: 16, tone: rev ? 'accent' : 'ink' }
				),
				pan: panel(
					495,
					110,
					280,
					[
						`$I_1 = ${kfmt(c.I1)}$ A`,
						`$I_2 = ${kfmt(c.I2)}$ A`,
						`$I_3 = ${kfmt(c.I3)}$ A`,
						'$I_1 + I_2 = I_3$'
					],
					{ title: `Right battery: ${e2} V`, size: 17, highlight: 3 }
				)
			}
		},
		metrics: metricsOf(e2)
	};
}

// Step 7
function energy(): Entities {
	return {
		...twoBattery({ e2: 9, solved: true, power: true }),
		pan: panel(
			495,
			100,
			280,
			[
				'Batteries: $24 + 9 = 33$ W',
				'Left 3 Ω: $2^2 \\times 3 = 12$ W',
				'Right 3 Ω: $1^2 \\times 3 = 3$ W',
				'Lamp: $3^2 \\times 2 = 18$ W',
				'$12 + 3 + 18 = 33$ W'
			],
			{ title: 'Energy each second', size: 16, highlight: 4 }
		)
	};
}

// Step 8
function recap(): Entities {
	return {
		...twoBattery({ e2: 9, solved: true }),
		pan: panel(
			495,
			100,
			280,
			[
				'Junction: $\\sum I_\\text{in} = \\sum I_\\text{out}$',
				'Loop: $\\sum \\varepsilon = \\sum IR$',
				'Guess each direction',
				'Minus means reversed',
				'Solve them together'
			],
			{ title: 'Kirchhoff’s laws', size: 16 }
		)
	};
}

const lesson: LessonInput = {
	id: 'kirchhoffs-laws',
	title: 'Kirchhoff’s laws',
	summary:
		'Two batteries feed one lamp, and the series and parallel rules give up. Two laws, one for charge and one for energy, find every current in any circuit.',
	level: 'intermediate',
	minutes: 10,
	version: 1,
	requires: ['emf-and-internal-resistance'],
	metrics: [
		{ key: 'I1', label: 'I₁ (left)' },
		{ key: 'I2', label: 'I₂ (right)' },
		{ key: 'I3', label: 'I₃ (lamp)' }
	],
	goals: [
		{ text: 'Use the junction rule: the current into a junction equals the current out', step: 2 },
		{ text: 'Use the loop rule: round any closed loop, the emfs equal the $IR$ drops', step: 3 },
		{ text: 'Get the signs right when two batteries face each other in a loop', step: 4 },
		{
			text: 'Write junction and loop equations and solve them together to find every current',
			step: 5
		},
		{ text: 'Explain a negative current, and check the answer with energy', step: 7 }
	],
	steps: [
		{
			short: 'Two batteries',
			chapter: 'problem',
			title: 'Two batteries, one lamp: what flows where?',
			body: [
				'Jump-starting a car joins two batteries into one circuit. Here is a simpler version: a 12 V battery and a 9 V battery, each with 3 Ω of resistance beside it, both joined to a 2 Ω lamp.',
				'The resistors aren’t all in series or all in parallel, and there are two pushes. <b>How much current flows through each battery and through the lamp?</b>'
			],
			changes: [
				'+ circuit: 12 V and 9 V batteries feeding a 2 Ω lamp',
				'+ three unknown currents',
				'+ the question'
			],
			metrics: UNKNOWN,
			scene: { entities: problem() }
		},
		{
			short: 'The junction rule',
			chapter: 'explore',
			title: 'What goes into a junction comes out',
			body: [
				'A <b>junction</b> is a point where three or more wires meet. Charge can’t pile up there and can’t vanish, so every coulomb that flows in each second must flow out.',
				'Drag the slider to change the current in the top wire. The current out always equals the total in. This is <b>Kirchhoff’s first law</b>, the junction rule: $\\sum I_\\text{in} = \\sum I_\\text{out}$.'
			],
			callout: {
				kind: 'concept',
				text: 'You met this in parallel circuits: 3 A and 1.5 A from two branches joined to make 4.5 A. The junction rule says it is true at every junction in every circuit.'
			},
			changes: [
				'− circuit',
				'+ a junction with two currents in and one out',
				'+ slider for the top current',
				'+ panel: in = out'
			],
			metrics: UNKNOWN,
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'x', label: 'Current in the top wire (A)', min: 0, max: 4, step: 0.5, value: 2 }
				]
			},
			scene: junction(2).scene,
			live: (v) => junction(Number(v.x))
		},
		{
			short: 'The loop rule',
			chapter: 'derive',
			title: 'Round a loop, the rises and drops cancel',
			body: [
				'Voltage is like height on a hill. Walk round this loop from the bottom wire. The cell lifts each coulomb 12 V up. The 2 Ω resistor drops it 4 V, and the 4 Ω drops it 8 V. You are back where you started, at 0 V.',
				'Energy can’t be made or lost on the way round, so <b>the rises and drops round any closed loop add to zero</b>. This is <b>Kirchhoff’s second law</b>, the loop rule: $\\sum \\varepsilon = \\sum IR$.'
			],
			callout: {
				kind: 'concept',
				text: 'The junction rule is conservation of charge. The loop rule is conservation of energy: every joule a coulomb gains from a battery, it gives out on the way round.'
			},
			changes: [
				'− junction and slider',
				'+ a single loop: 12 V, 2 Ω and 4 Ω',
				'+ the rise and drops, and the corner voltages',
				'+ panel: round the loop'
			],
			metrics: UNKNOWN,
			scene: { entities: loopRule() }
		},
		{
			short: 'Batteries face to face',
			chapter: 'predict',
			title: 'Two batteries pushing against each other',
			body: [
				'Now a 12 V battery and a 6 V battery sit in one loop with a 3 Ω resistor. Both + terminals are at the top, so the batteries push current in opposite directions round the loop. What current flows?'
			],
			revealBody: [
				'Go round clockwise. Up through the 12 V battery: +12 V. Through the resistor with the current: $-3I$. Down through the 6 V battery from + to −: −6 V. So $12 - 3I - 6 = 0$ and <b>$I = 2$ A</b>.',
				'The current goes into the 6 V battery at its + terminal. The 12 V battery is <b>charging it</b>, the way a charger charges a phone battery.'
			],
			changes: [
				'~ 4 Ω replaced by a 6 V battery facing the other way',
				'~ top resistor: 3 Ω',
				'− panel',
				'~ (after you answer) 2 A, the 6 V battery is charged'
			],
			metrics: UNKNOWN,
			predict: {
				question: 'The current in the loop is…',
				choices: [
					{
						text: '6 A: the batteries add to 18 V',
						hint: 'Batteries add only when they push the same way round. Here both + terminals face the top, so they push against each other.'
					},
					{
						text: '4 A: only the bigger battery counts',
						hint: 'The 6 V battery still pushes back. Its emf must be counted in the loop, with a minus sign.'
					},
					{ text: '2 A: the net push is 12 − 6 = 6 V', correct: true },
					{
						text: '0 A: the two batteries cancel out',
						hint: 'They cancel only if their emfs are equal. 12 V beats 6 V by 6 V.'
					}
				]
			},
			scene: { entities: faceToFace(false) },
			live: ({ revealed }) => (revealed ? { scene: { entities: faceToFace(true) } } : {})
		},
		{
			short: 'Solve the circuit',
			chapter: 'technique',
			title: 'One equation for each junction and each loop',
			body: [
				'Guess a direction for each current and draw an arrow. The top junction gives $I_3 = I_1 + I_2$. Loop 1 (left battery and lamp) gives $12 - 3I_1 - 2I_3 = 0$; loop 2 (right battery and lamp) gives $9 - 3I_2 - 2I_3 = 0$.',
				'Put $I_3 = I_1 + I_2$ into both: $5I_1 + 2I_2 = 12$ and $2I_1 + 5I_2 = 9$. These are <b>simultaneous equations</b>. Multiply the first by 5 and the second by 2, then subtract: $21I_1 = 42$, so $I_1 = 2$ A. Then $I_2 = 1$ A and $I_3 = 3$ A.'
			],
			callout: {
				kind: 'warn',
				text: 'You don’t need to know the directions in advance. Guess them. If a current comes out negative, your working is not wrong: that current flows the opposite way to your arrow.'
			},
			changes: [
				'− single loop',
				'+ the two-battery circuit, with guessed directions and two loops',
				'+ panel: three equations, solved'
			],
			metrics: metricsOf(9),
			scene: { entities: solveIt() }
		},
		{
			short: 'A weaker battery',
			chapter: 'explore',
			title: 'Turn the right battery down and its current reverses',
			body: [
				'Drag the slider to change the right battery’s emf. As it gets weaker, it gives less current. Below about <b>4.8 V</b>, $I_2$ turns negative: current is now forced backwards through it, in at its + terminal.',
				'The 12 V battery is now lighting the lamp and charging the weak battery at the same time. This is why you shouldn’t mix a weak battery with a strong one in parallel: the strong one wastes energy pushing current into the weak one.'
			],
			callout: {
				kind: 'tip',
				text: 'In every position, $I_1 + I_2 = I_3$ still holds. The laws don’t care which way the currents go; the signs take care of it.'
			},
			changes: [
				'− loop labels',
				'+ slider for the right battery’s emf',
				'~ currents update; I₂ reverses below 4.8 V'
			],
			metrics: weaker(9).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'e2', label: 'Right battery’s emf (V)', min: 0, max: 12, step: 1, value: 9 }
				]
			},
			scene: weaker(9).scene,
			live: (v) => weaker(Number(v.e2))
		},
		{
			short: 'Check with energy',
			chapter: 'insight',
			title: 'The energy books balance',
			body: [
				'Check the answer with energy. A battery gives power $\\varepsilon I$: the left one gives $12 \\times 2 = 24$ W and the right one $9 \\times 1 = 9$ W, <b>33 W in all</b>.',
				'Each resistor turns power $I^2R$ into heat: 12 W, 3 W and 18 W, also 33 W in all. Every joule the batteries give out each second is turned to heat. The currents are right.'
			],
			callout: {
				kind: 'insight',
				text: 'Engineers solve circuits with thousands of parts the same way. A computer writes one junction equation and one loop equation at a time, then solves them all together.'
			},
			changes: ['− slider', '+ power of each battery and resistor', '~ panel: energy each second'],
			metrics: metricsOf(9),
			scene: { entities: energy() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Junction rule</b> (conservation of charge): the total current into a junction equals the total current out.</li><li><b>Loop rule</b> (conservation of energy): round any closed loop, the emfs add up to the $IR$ drops. Batteries facing opposite ways get opposite signs.</li><li>Guess a direction for each current; a negative answer means it flows the other way.</li><li>Write enough junction and loop equations, then solve them as simultaneous equations.</li><li>A battery with current forced in at its + terminal is being charged.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: four resistors in a diamond with a meter across the middle. Kirchhoff’s laws show when the meter reads zero, and that lets you measure an unknown resistance very accurately.'
			},
			changes: ['− power labels', '~ panel: the two laws'],
			metrics: metricsOf(9),
			scene: { entities: recap() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'Kirchhoff’s loop rule (the rises and drops round a loop add to zero) comes from the conservation of…',
			choices: [
				{ text: 'charge' },
				{ text: 'energy', correct: true },
				{ text: 'momentum' },
				{ text: 'current' }
			],
			explain:
				'Voltage is energy per coulomb, and a coulomb back where it started can’t have gained or lost energy. The junction rule comes from conservation of charge.'
		},
		{
			kind: 'number',
			question:
				'A 9 V battery and a 3 V battery push against each other in one loop with a 2 Ω resistor (no other resistance). What current flows?',
			answer: 3,
			unit: 'A',
			explain: 'Loop rule: $9 - 3 - 2I = 0$, so $I = 6 \\div 2 = 3$ A, charging the 3 V battery.'
		}
	]
};

export default lesson;
