import type { Entity } from '@dfs/engine';
import { glass } from '@dfs/kit-chem-2d';
import {
	axes,
	panel,
	plot,
	rect,
	sample,
	segment,
	table,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/12-kinetics-and-equilibrium/05-rate-equations.md
 * H2O2 + 2I⁻ + 2H⁺ → I2 + 2H2O (H 4, O 2, I 2, charge 0 each side).
 * Rate = k[H2O2][I⁻], k = 0.020 dm³ mol⁻¹ s⁻¹ (rounded, room temperature).
 * Exp 1: 0.010, 0.010, 0.10 → 0.020 × 0.010 × 0.010 = 2.0 × 10⁻⁶ mol dm⁻³ s⁻¹
 * Exp 2: [H2O2] 0.020 → 4.0; Exp 3: [I⁻] 0.020 → 4.0; Exp 4: [H⁺] 0.20 → 2.0.
 * Your turn: 0.020 × 0.030 × 0.020 = 1.2 × 10⁻⁵ = 12 × 10⁻⁶.
 * Orders: × m in concentration → × m^n in rate: m = 2: 1, 2, 4; m = 3: 1, 3, 9.
 */

type Entities = Record<string, Entity>;

const EQ = '$\\ce{H2O2 + 2I- + 2H+ -> I2 + 2H2O}$';
const HEAD = ['Exp', '[$\\ce{H2O2}$]', '[$\\ce{I-}$]', '[$\\ce{H+}$]', 'rate'];
const ROWS = [
	['1', '0.010', '0.010', '0.10', '2.0'],
	['2', '0.020', '0.010', '0.10', '4.0'],
	['3', '0.010', '0.020', '0.10', '4.0'],
	['4', '0.010', '0.010', '0.20', '2.0']
];

/** The experiments table; rows after `upTo` are hidden, `hide` blanks one rate. */
function expTable(upTo: number, hide: number, hl: number): Entities {
	const rows = [
		HEAD,
		...ROWS.slice(0, upTo).map((r, i) => (i + 1 === hide ? [...r.slice(0, 4), '?'] : r))
	];
	return {
		tab: table(40, 70, rows, { colW: [60, 105, 95, 95, 85], rowH: 42, size: 16, highlightRow: hl }),
		units: text(
			260,
			70 + 42 * (upTo + 1) + 26,
			'concentrations in mol/dm³; rates in $10^{-6}$ $\\pu{mol dm-3 s-1}$',
			{
				size: 14,
				tone: 'muted',
				w: 460
			}
		)
	};
}

// ── step 1: the iodine clock ────────────────────────────────────────────────
function clock(): Entities {
	return {
		b1: glass('beaker', 200, 300, {
			fill: 0.6,
			liquid: 'muted',
			liquidAlpha: 0.12,
			label: 'at the start'
		}),
		b2: glass('beaker', 420, 300, {
			fill: 0.6,
			liquid: '#1d2a6b',
			liquidAlpha: 0.85,
			label: 'suddenly'
		}),
		arr: segment(270, 230, 350, 230, { width: 2.5, arrow: 'end' }),
		eq: text(310, 395, EQ, { size: 18 }),
		q1: text(650, 170, 'Double one reactant.', { size: 17 }),
		q2: text(650, 205, 'How much faster?', { size: 17 }),
		q3: text(650, 260, '?', { size: 30, tone: 'unknown' })
	};
}

// ── step 2: what order means ────────────────────────────────────────────────
function orders(mRaw: number) {
	const m = Math.min(3, Math.max(1, Math.round(mRaw)));
	const vals = [1, m, m * m];
	const e: Entities = {};
	vals.forEach((v, n) => {
		const x = 90 + n * 130;
		e[`bar${n}`] = rect(x, 370 - 30 * v, 80, 30 * v, {
			tone: n === 0 ? 'blue' : n === 1 ? 'result' : 'accent',
			fill: 0.55
		});
		e[`barV${n}`] = text(x + 40, 370 - 30 * v - 18, `rate × ${v}`, { size: 15 });
		e[`barL${n}`] = text(x + 40, 395, `order ${n}`, { size: 16 });
	});
	e.base = segment(70, 370, 470, 370, { width: 2 });
	e.work = panel(
		500,
		70,
		275,
		[
			`concentration × ${m}`,
			'order 0: rate × 1',
			`order 1: rate × ${m}`,
			`order 2: rate × ${m * m}`,
			'rate ∝ $[A]^n$'
		],
		{ title: 'Order n', size: 17, lineH: 46, highlight: 4 }
	);
	return {
		scene: { entities: e },
		metrics: { oP: '?', oI: '?', oH: '?', k: '?' }
	};
}

// ── steps 3–4: the experiments ──────────────────────────────────────────────
function iodide(revealed: boolean) {
	const e: Entities = {
		...expTable(3, revealed ? 0 : 3, 3),
		n1: text(650, 120, 'Exp 1 → 2:', { size: 16 }),
		n2: text(650, 150, '[$\\ce{H2O2}$] × 2, rate × 2', { size: 16 }),
		n3: text(650, 180, 'first order in $\\ce{H2O2}$', { size: 16, tone: 'result' }),
		n4: text(650, 250, 'Exp 1 → 3:', { size: 16 }),
		n5: text(650, 280, revealed ? '[$\\ce{I-}$] × 2, rate × 2' : '[$\\ce{I-}$] × 2, rate × ?', {
			size: 16
		})
	};
	if (revealed) e.n6 = text(650, 310, 'first order in $\\ce{I-}$', { size: 16, tone: 'result' });
	return {
		scene: { entities: e },
		metrics: { oP: '1', oI: revealed ? '1' : '?', oH: '?', k: '?' }
	};
}

function hydrogen(revealed: boolean) {
	const e: Entities = {
		...expTable(4, revealed ? 0 : 4, 4),
		n1: text(650, 150, 'Exp 1 → 4:', { size: 16 }),
		n2: text(650, 180, revealed ? '[$\\ce{H+}$] × 2, rate × 1' : '[$\\ce{H+}$] × 2, rate × ?', {
			size: 16
		})
	};
	if (revealed) {
		e.n3 = text(650, 210, 'zero order in $\\ce{H+}$', { size: 16, tone: 'result' });
		e.n4 = text(650, 280, 'in the equation,', { size: 16, tone: 'accent' });
		e.n5 = text(650, 310, 'but not in the rate', { size: 16, tone: 'accent' });
	}
	return {
		scene: { entities: e },
		metrics: { oP: '1', oI: '1', oH: revealed ? '0' : '?', k: '?' }
	};
}

// ── step 5: the rate equation and k ─────────────────────────────────────────
function rateEq(): Entities {
	return {
		...expTable(1, 0, 1),
		work: panel(
			40,
			220,
			500,
			[
				'rate $= k[\\ce{H2O2}]^1[\\ce{I-}]^1[\\ce{H+}]^0 = k[\\ce{H2O2}][\\ce{I-}]$',
				'$k = \\dfrac{\\text{rate}}{[\\ce{H2O2}][\\ce{I-}]} = \\dfrac{2.0 \\times 10^{-6}}{0.010 \\times 0.010}$',
				'$k = 0.020$ $\\pu{dm3 mol-1 s-1}$'
			],
			{ title: 'Exp 1 gives k', size: 17, lineH: 50, highlight: 2 }
		),
		o1: text(665, 120, 'overall order:', { size: 16 }),
		o2: text(665, 150, '$1 + 1 + 0 = 2$', { size: 18, tone: 'result' }),
		o3: text(665, 230, 'units of k:', { size: 16 }),
		o4: text(665, 290, '$\\dfrac{\\pu{mol dm-3 s-1}}{(\\pu{mol dm-3})^2}$', { size: 18, w: 200 })
	};
}

// ── step 6: graph shapes ────────────────────────────────────────────────────
const G: Frame = { x: 90, y: 80, w: 330, h: 270, xmin: 0, xmax: 2, ymin: 0, ymax: 4 };
const SHAPES: Record<string, { n: number; l1: string; l2: string }> = {
	zero: { n: 0, l1: 'Zero order: a flat line', l2: 'the rate doesn’t depend on [A]' },
	first: { n: 1, l1: 'First order: a straight line', l2: 'through the origin: rate ∝ [A]' },
	second: { n: 2, l1: 'Second order: a curve upwards', l2: 'rate ∝ $[A]^2$' }
};

function shapes(which: string) {
	const key = SHAPES[which] ? which : 'first';
	const s = SHAPES[key]!;
	const e: Entities = {
		ax: axes(G, { xstep: 0.5, ystep: 1, xlabel: '[A] (mol/dm³)', ylabel: 'rate' })
	};
	(['zero', 'first', 'second'] as const).forEach((k) => {
		const n = SHAPES[k]!.n;
		const on = k === key;
		e[`c${n}`] = plot(
			G,
			sample(G, (x) => x ** n, 60),
			{
				tone: n === 0 ? 'blue' : n === 1 ? 'result' : 'accent',
				width: on ? 3.5 : 1.5,
				alpha: on ? 1 : 0.3
			}
		);
	});
	e.l1 = text(610, 150, s.l1, { size: 17 });
	e.l2 = text(610, 190, s.l2, { size: 16, tone: 'muted' });
	e.l3 = text(610, 260, 'rate $= k[A]^' + s.n + '$, with $k$ = 1', { size: 16 });
	return {
		scene: { entities: e },
		metrics: { oP: '1', oI: '1', oH: '0', k: '0.020 dm³ mol⁻¹ s⁻¹' }
	};
}

// ── step 7: your turn ───────────────────────────────────────────────────────
function yourTurn(revealed: boolean) {
	return {
		scene: {
			entities: {
				work: panel(
					60,
					70,
					480,
					revealed
						? [
								'rate $= k[\\ce{H2O2}][\\ce{I-}]$',
								'$= 0.020 \\times 0.030 \\times 0.020$',
								'$= 1.2 \\times 10^{-5}$ $\\pu{mol dm-3 s-1}$',
								'$= 12 \\times 10^{-6}$ $\\pu{mol dm-3 s-1}$'
							]
						: [
								'rate $= k[\\ce{H2O2}][\\ce{I-}]$, $k = 0.020$',
								'[$\\ce{H2O2}$] = 0.030, [$\\ce{I-}$] = 0.020, [$\\ce{H+}$] = 0.10',
								'rate = ?'
							],
					{ title: 'Your turn', size: 17, lineH: 50, highlight: revealed ? 3 : -1 }
				),
				b: glass('beaker', 670, 330, {
					fill: 0.6,
					liquid: '#1d2a6b',
					liquidAlpha: revealed ? 0.85 : 0.15
				})
			}
		},
		metrics: { oP: '1', oI: '1', oH: '0', k: '0.020 dm³ mol⁻¹ s⁻¹' }
	};
}

// ── step 8: recap ───────────────────────────────────────────────────────────
function recapScene(): Entities {
	return {
		rules: panel(
			60,
			60,
			680,
			[
				'rate $= k[A]^m[B]^n$; $m$ and $n$ are the orders',
				'concentration × 2 → rate × 1, × 2 or × 4 (order 0, 1, 2)',
				'orders come from experiments, not from the equation',
				'iodine clock: rate $= k[\\ce{H2O2}][\\ce{I-}]$, overall order 2',
				'$k = \\text{rate} \\div$ (concentration terms); units follow'
			],
			{ title: 'Rules', size: 17, lineH: 52 }
		)
	};
}

const lesson: LessonInput = {
	id: 'rate-equations',
	title: 'Rate equations and order',
	summary:
		'Double the iodide and the iodine clock runs twice as fast; double the acid and nothing changes, even though both are in the equation. Find out how chemists measure what really controls a rate.',
	level: 'intermediate',
	minutes: 10,
	version: 1,
	requires: ['rate-of-reaction'],
	metrics: [
		{ key: 'oP', label: 'Order in H₂O₂' },
		{ key: 'oI', label: 'Order in I⁻' },
		{ key: 'oH', label: 'Order in H⁺' },
		{ key: 'k', label: 'Rate constant k' }
	],
	goals: [
		{ text: 'Say what the order with respect to a reactant means', step: 2 },
		{ text: 'Find orders from initial-rate experiments by doubling one concentration', step: 4 },
		{ text: 'Write a rate equation and work out k with its units', step: 5 },
		{ text: 'Recognise zero-, first- and second-order rate graphs', step: 6 }
	],
	steps: [
		{
			short: 'The iodine clock',
			chapter: 'problem',
			title: 'What controls how fast it goes?',
			body: [
				'Mix hydrogen peroxide, potassium iodide, dilute acid and a little starch. For a while nothing seems to happen. Then the whole beaker turns <b>blue-black</b> in a moment: iodine has formed and the starch shows it.',
				'Three reactants go in. If you double one of them, how much faster does the clock run? The equation alone can’t tell you.'
			],
			callout: {
				kind: 'concept',
				text: 'Safe as a demonstration: dilute solutions, small volumes, goggles on. Square brackets mean concentration: [$\\ce{I-}$] is the concentration of iodide ions in mol/dm³.'
			},
			changes: ['+ two beakers: before and after', '+ the equation', '+ the question'],
			metrics: { oP: '?', oI: '?', oH: '?', k: '?' },
			scene: { entities: clock() }
		},
		{
			short: 'What order means',
			chapter: 'explore',
			title: 'Order: how strongly the rate responds',
			body: [
				'Experiments show that the rate is proportional to each concentration raised to a power: rate ∝ $[A]^n$. The power $n$ is the <b>order</b> with respect to A.',
				'Drag the slider to multiply [A]. Order 0: the rate ignores A. Order 1: the rate follows it. Order 2: double [A] and the rate goes up <b>4 times</b>, because $2^2 = 4$.'
			],
			callout: {
				kind: 'tip',
				text: 'Any number to the power 0 is 1, so an order-0 reactant drops out of the rate.'
			},
			changes: [
				'− beakers',
				'+ rate bars for orders 0, 1 and 2',
				'+ slider: concentration × 1, 2, 3'
			],
			metrics: orders(1).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'm', label: 'Concentration ×', min: 1, max: 3, step: 1, value: 1 }]
			},
			scene: orders(1).scene,
			live: (v) => orders(Number(v.m))
		},
		{
			short: 'Double the iodide',
			chapter: 'predict',
			title: 'The equation has 2 iodide ions',
			body: [
				'Run the clock several times, changing one concentration at a time, and measure the rate at the start. Doubling [$\\ce{H2O2}$] (Exp 1 → 2) doubles the rate: first order.',
				'Now double [$\\ce{I-}$] (Exp 3). The equation has $\\ce{2I-}$. What happens to the rate?'
			],
			revealBody: [
				'It <b>doubles</b>, from 2.0 to 4.0. The reaction is first order in iodide too, even though the equation has a 2 in front of it.'
			],
			changes: [
				'− rate bars',
				'+ table of experiments 1–3',
				'~ (after you answer) the rate for Exp 3 appears'
			],
			metrics: iodide(false).metrics,
			predict: {
				question: 'Doubling [I⁻] makes the rate…',
				choices: [
					{
						text: '4 times faster: the 2 in $\\ce{2I-}$ means it is squared',
						hint: 'That is a tempting guess, but orders are measured, not read from the equation. The table says 4.0, twice 2.0.'
					},
					{ text: '2 times faster', correct: true },
					{
						text: 'no faster',
						hint: 'Compare Exp 1 and Exp 3: only [I⁻] changed, and the rate went from 2.0 to 4.0.'
					}
				]
			},
			scene: iodide(false).scene,
			live: ({ revealed }) => iodide(revealed === true)
		},
		{
			short: 'Double the acid',
			chapter: 'predict',
			title: 'What about the acid?',
			body: [
				'$\\ce{H+}$ ions are in the equation too, with a 2 in front. In Exp 4 only [$\\ce{H+}$] is doubled. What does the rate do?'
			],
			revealBody: [
				'<b>Nothing.</b> The rate stays at 2.0. The reaction is <b>zero order</b> in $\\ce{H+}$: the acid is needed, but changing its concentration doesn’t change the rate here.',
				'So the rate depends on $\\ce{H2O2}$ and $\\ce{I-}$ only.'
			],
			callout: {
				kind: 'warn',
				text: 'You cannot read orders from the balanced equation. The numbers in front (2I⁻, 2H⁺) say how much reacts, not how the rate depends on it. Orders must be <b>measured</b>.'
			},
			changes: ['+ Exp 4', '~ (after you answer) its rate appears'],
			metrics: hydrogen(false).metrics,
			predict: {
				question: 'Doubling [H⁺] makes the rate…',
				choices: [
					{
						text: '4 times faster, because of the $\\ce{2H+}$',
						hint: 'The 2 in the equation is about amounts, not rates. Look at Exp 4: 2.0, the same as Exp 1.'
					},
					{
						text: '2 times faster, like the others',
						hint: 'Exp 4 gives 2.0, exactly the same as Exp 1.'
					},
					{ text: 'no faster at all', correct: true }
				]
			},
			scene: hydrogen(false).scene,
			live: ({ revealed }) => hydrogen(revealed === true)
		},
		{
			short: 'The rate equation',
			chapter: 'derive',
			title: 'Write the rate equation and find k',
			body: [
				'Put the orders together: rate $= k[\\ce{H2O2}][\\ce{I-}]$. The <b>overall order</b> is the sum of the orders: $1 + 1 + 0 = 2$.',
				'$k$ is the <b>rate constant</b>. Rearrange and use Exp 1: $k = 2.0 \\times 10^{-6} \\div (0.010 \\times 0.010) = 0.020$. Its units come from the same division: $\\pu{dm3 mol-1 s-1}$.'
			],
			callout: {
				kind: 'concept',
				text: 'k stays the same at one temperature, whatever the concentrations. Try Exp 2: $4.0 \\times 10^{-6} \\div (0.020 \\times 0.010) = 0.020$ again.'
			},
			changes: ['− Exps 2–4', '+ rate equation', '+ working for k and its units'],
			metrics: { oP: '1', oI: '1', oH: '0', k: '0.020 dm³ mol⁻¹ s⁻¹' },
			scene: { entities: rateEq() }
		},
		{
			short: 'Graph shapes',
			chapter: 'explore',
			title: 'Rate against concentration',
			body: [
				'Plot the rate against one concentration and the shape tells you the order. Switch between them.',
				'Zero order gives a <b>flat line</b>. First order gives a <b>straight line through the origin</b>. Second order gives a <b>curve</b> that gets steeper.'
			],
			callout: {
				kind: 'tip',
				text: 'In the iodine clock, a graph of rate against [$\\ce{I-}$] is a straight line through the origin, and one against [$\\ce{H+}$] is flat.'
			},
			changes: ['− working', '+ graph of rate against [A]', '+ switch: order 0, 1, 2'],
			metrics: shapes('first').metrics,
			interact: {
				kind: 'toggle',
				key: 'g',
				label: 'Order',
				value: 'first',
				options: [
					{ value: 'zero', label: 'Zero' },
					{ value: 'first', label: 'First' },
					{ value: 'second', label: 'Second' }
				]
			},
			scene: shapes('first').scene,
			live: (v) => shapes(String(v.g))
		},
		{
			short: 'Your turn',
			chapter: 'technique',
			title: 'Use the rate equation',
			body: [
				'A new run uses [$\\ce{H2O2}$] = 0.030, [$\\ce{I-}$] = 0.020 and [$\\ce{H+}$] = 0.10 mol/dm³. With $k$ = 0.020 $\\pu{dm3 mol-1 s-1}$, what is the starting rate, in units of $10^{-6}$ $\\pu{mol dm-3 s-1}$?'
			],
			revealBody: [
				'Rate $= 0.020 \\times 0.030 \\times 0.020 = 1.2 \\times 10^{-5}$, which is <b>12</b> $\\times 10^{-6}$ $\\pu{mol dm-3 s-1}$. [$\\ce{H+}$] doesn’t appear: its order is 0.'
			],
			changes: ['− graph', '+ working', '~ (after you answer) the working fills in'],
			metrics: yourTurn(false).metrics,
			interact: {
				kind: 'input',
				prompt: 'Rate = … × 10⁻⁶ mol dm⁻³ s⁻¹',
				answer: 12,
				tolerance: 0.1,
				hints: [
					{
						values: [1.2],
						text: 'That is the number in front of $10^{-5}$. Write $1.2 \\times 10^{-5}$ as ? $\\times 10^{-6}$.'
					},
					{
						values: [120],
						text: 'Include [$\\ce{I-}$] = 0.020 but leave out [$\\ce{H+}$]: its order is 0.'
					},
					{ values: [24], text: 'The order in $\\ce{I-}$ is 1, not 2: use [$\\ce{I-}$] once.' }
				],
				otherHint:
					'Multiply k × [$\\ce{H2O2}$] × [$\\ce{I-}$], then write the answer in units of $10^{-6}$.'
			},
			scene: yourTurn(false).scene,
			live: ({ revealed }) => yourTurn(revealed === true)
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A <b>rate equation</b> has the form rate $= k[A]^m[B]^n$; $m$ and $n$ are the <b>orders</b>.</li><li>Double a concentration: the rate × 1 (order 0), × 2 (order 1) or × 4 (order 2).</li><li>Orders are found by experiment, never from the numbers in the balanced equation.</li><li>The overall order is the sum of the orders.</li><li>$k$ is the rate constant: fixed at one temperature, with units that depend on the overall order.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: first-order reactions have a half-life that never changes. Why, and how do you use it?'
			},
			changes: ['− working', '+ rules'],
			metrics: { oP: '1', oI: '1', oH: '0', k: '0.020 dm³ mol⁻¹ s⁻¹' },
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'Rate $= k[\\text{A}]^2[\\text{B}]$. If both [A] and [B] are doubled, the rate becomes…',
			choices: [
				{ text: '4 times faster' },
				{ text: '8 times faster', correct: true },
				{ text: '6 times faster' },
				{ text: '3 times faster' }
			],
			explain: 'Doubling A gives $2^2 = 4$, doubling B gives 2 more: $4 \\times 2 = 8$.'
		},
		{
			kind: 'number',
			question: 'What is the overall order of rate $= k[\\text{A}]^2[\\text{B}]$?',
			answer: 3,
			explain: 'Add the orders: $2 + 1 = 3$.'
		},
		{
			kind: 'choice',
			question: 'A reaction is first order in X. [X] is tripled. The rate becomes…',
			choices: [
				{ text: '3 times faster', correct: true },
				{ text: '9 times faster' },
				{ text: 'no faster' }
			],
			explain: 'First order means the rate is proportional to [X], so it rises by the same factor.'
		}
	]
};

export default lesson;
