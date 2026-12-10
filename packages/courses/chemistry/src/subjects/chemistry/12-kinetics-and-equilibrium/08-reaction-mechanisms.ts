import type { Entity } from '@dfs/engine';
import {
	axes,
	counter,
	panel,
	plot,
	rect,
	sample,
	segment,
	sx,
	sy,
	table,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/12-kinetics-and-equilibrium/08-reaction-mechanisms.md
 * NO2 + CO → NO + CO2 (N 1, O 3, C 1). Step 1 (slow) 2NO2 → NO3 + NO; step 2 (fast) NO3 + CO → NO2 + CO2.
 * rate = k[NO2]², k = 0.50 dm³ mol⁻¹ s⁻¹ (illustrative): 0.0050, 0.020 (× 4), 0.0050 (× 1).
 * Dosa stall: cook 20/h, server 120/h → 20/h; second server → 20/h; second cook → 40/h.
 * (CH3)3CBr + OH− → (CH3)3COH + Br− (C 4, H 10, O 1, Br 1, charge −1 each side).
 */

type Entities = Record<string, Entity>;

const EQ = '$\\ce{NO2 + CO -> NO + CO2}$';
const LAW = 'rate $= k[\\ce{NO2}]^2$';
const S1 = '$\\ce{NO2 + NO2 -> NO3 + NO}$';
const S2 = '$\\ce{NO3 + CO -> NO2 + CO2}$';

// ── step 1: the puzzle ──────────────────────────────────────────────────────
function puzzle(): Entities {
	return {
		eq: text(400, 55, EQ, { size: 22 }),
		tab: table(
			50,
			100,
			[
				['[$\\ce{NO2}$]', '[$\\ce{CO}$]', 'rate'],
				['0.10', '0.10', '0.0050'],
				['0.20', '0.10', '0.020'],
				['0.10', '0.20', '0.0050']
			],
			{ colW: [110, 110, 120], rowH: 48, size: 17 }
		),
		unit: text(220, 315, 'mol/dm³ and mol dm⁻³ s⁻¹', { size: 15, tone: 'muted' }),
		dN: text(600, 140, 'double $\\ce{NO2}$: × 4', { size: 18, tone: 'result' }),
		dC: text(600, 190, 'double CO: × 1', { size: 18, tone: 'error' }),
		why: text(600, 250, 'Why?', { size: 22, tone: 'unknown' }),
		law: text(400, 385, LAW, { size: 20 })
	};
}

// ── step 2: the dosa stall ──────────────────────────────────────────────────
function stall(which: string) {
	const w = ['as', 'server', 'cook'].includes(which) ? which : 'as';
	const cook = w === 'cook' ? 40 : 20;
	const serve = w === 'server' ? 240 : 120;
	const out = Math.min(cook, serve);
	return {
		scene: {
			entities: {
				st1: rect(80, 120, 230, 130, { tone: w === 'cook' ? 'result' : 'accent', fill: 0.15 }),
				st1T: text(195, 160, 'step 1: cook', { size: 18 }),
				st1R: text(195, 205, `${cook} per hour`, {
					size: 18,
					tone: w === 'cook' ? 'result' : 'ink'
				}),
				arr: segment(320, 185, 470, 185, { width: 3, arrow: 'end' }),
				st2: rect(480, 120, 230, 130, { tone: 'blue', fill: 0.15 }),
				st2T: text(595, 160, 'step 2: serve', { size: 18 }),
				st2R: text(595, 205, `${serve} per hour`, { size: 18 }),
				d1: counter(365, 160, { r: 12, tone: 'given' }),
				wait: text(595, 280, 'often waiting for the cook', { size: 15, tone: 'muted' }),
				out: text(400, 360, `dosas out: ${out} per hour`, {
					size: 22,
					tone: out > 20 ? 'result' : 'ink'
				})
			}
		},
		metrics: {
			law: LAW,
			slow: w === 'cook' ? 'the cook, now 40 per hour' : 'the cook',
			mid: '?'
		}
	};
}

// ── step 3: one collision ───────────────────────────────────────────────────
const AB: [number, number, string][] = [
	[110, 140, 'A'],
	[230, 120, 'A'],
	[300, 220, 'A'],
	[160, 230, 'B'],
	[260, 170, 'B'],
	[110, 200, 'B']
];
const AA: [number, number][] = [
	[490, 130],
	[600, 120],
	[700, 160],
	[520, 220],
	[630, 200],
	[690, 240]
];

function collisions(): Entities {
	const e: Entities = {
		boxL: rect(60, 90, 300, 180, { tone: 'muted', fill: 0 }),
		boxR: rect(440, 90, 300, 180, { tone: 'muted', fill: 0 }),
		capL: text(210, 70, 'one step: A + B', { size: 17 }),
		capR: text(590, 70, 'one step: A + A', { size: 17 })
	};
	AB.forEach(([x, y, k], i) => {
		e[`ab${i}`] = counter(x, y, { r: 16, tone: k === 'A' ? 'error' : 'blue', text: k });
	});
	AA.forEach(([x, y], i) => {
		e[`aa${i}`] = counter(x, y, { r: 16, tone: 'error', text: 'A' });
	});
	e.work = panel(
		60,
		283,
		680,
		[
			'A + B: double [A], twice as many A hit each B',
			'so rate $= k[A][B]$',
			'A + A: double [A], twice the hitters and twice the targets',
			'so rate $= k[A]^2$'
		],
		{ size: 16, lineH: 30, highlight: 3 }
	);
	return e;
}

// ── step 4: predict from the mechanism ──────────────────────────────────────
function mechanism(revealed: boolean) {
	const e: Entities = {
		mech: panel(140, 80, 520, [`step 1 (slow): ${S1}`, `step 2 (fast): ${S2}`], {
			title: 'Mechanism',
			size: 18,
			lineH: 50,
			...(revealed ? { highlight: 0 } : {})
		}),
		law: text(400, 270, revealed ? LAW : 'rate $= ?$', {
			size: 22,
			tone: revealed ? 'result' : 'unknown'
		})
	};
	if (revealed) {
		e.n1 = text(400, 320, 'two $\\ce{NO2}$ collide in the slow step', { size: 16 });
		e.n2 = text(400, 360, 'CO arrives only in the fast step', { size: 16, tone: 'muted' });
	}
	return {
		scene: { entities: e },
		metrics: { law: LAW, slow: revealed ? 'step 1, two $\\ce{NO2}$' : '?', mid: '?' }
	};
}

// ── step 5: add the steps ───────────────────────────────────────────────────
function sum(): Entities {
	return {
		mech: panel(
			100,
			60,
			600,
			[
				`step 1: ${S1}`,
				`step 2: ${S2}`,
				'sum: $\\ce{2NO2 + NO3 + CO -> NO3 + NO + NO2 + CO2}$',
				'cancel $\\ce{NO3}$ and one $\\ce{NO2}$',
				`overall: ${EQ}`
			],
			{ title: 'Add the steps', size: 17, lineH: 46, highlight: 4 }
		),
		mid: text(400, 365, 'intermediate: $\\ce{NO3}$, made in step 1, used in step 2', {
			size: 17,
			tone: 'accent'
		})
	};
}

// ── step 6: two hills ───────────────────────────────────────────────────────
const KNOTS: [number, number][] = [
	[0, 150],
	[0.1, 150],
	[0.3, 250],
	[0.48, 180],
	[0.64, 212],
	[0.82, 60],
	[1, 60]
];
const hump = (s: number) => {
	for (let i = 1; i < KNOTS.length; i++) {
		const [s0, e0] = KNOTS[i - 1]!;
		const [s1, e1] = KNOTS[i]!;
		if (s <= s1) {
			const t = (s - s0) / (s1 - s0);
			return e0 + (e1 - e0) * (1 - Math.cos(Math.PI * t)) * 0.5;
		}
	}
	return 60;
};

function profile(F: Frame, small = false): Entities {
	const fs = small ? 14 : 15;
	const e: Entities = {
		pax: axes(F, {
			xstep: 2,
			ystep: 1000,
			xlabel: 'progress of reaction',
			ylabel: 'energy',
			grid: false
		}),
		pcv: plot(F, sample(F, hump, 120), { tone: 'blue', width: 3 })
	};
	if (!small) {
		e.lR = text(sx(F, 0) + 6, sy(F, 150) + 20, '$\\ce{2NO2 + CO}$', { size: fs, anchor: 'start' });
		e.lI = text(sx(F, 0.48), sy(F, 180) + 24, '$\\ce{NO3 + NO + CO}$', { size: fs });
		e.lP = text(sx(F, 1), sy(F, 60) + 22, '$\\ce{NO + NO2 + CO2}$', { size: fs, anchor: 'end' });
		e.h1 = text(sx(F, 0.3), sy(F, 250) - 20, 'step 1: high hill, slow', {
			size: fs,
			tone: 'accent'
		});
		e.h2 = text(sx(F, 0.7), sy(F, 212) - 20, 'step 2: low hill, fast', { size: fs });
	} else {
		e.h1 = text(sx(F, 0.3), sy(F, 250) - 16, 'slow step', { size: fs, tone: 'accent' });
	}
	return e;
}

const PF: Frame = { x: 70, y: 90, w: 400, h: 290, xmin: 0.001, xmax: 1, ymin: 0, ymax: 275 };
const SF: Frame = { x: 70, y: 90, w: 300, h: 270, xmin: 0.001, xmax: 1, ymin: 0, ymax: 275 };

function twoHills(): Entities {
	return {
		...profile(PF),
		notes: panel(
			510,
			90,
			270,
			[
				'two steps, two hills',
				'valley: the intermediate',
				'highest hill: slowest step',
				'it sets the rate'
			],
			{ size: 16, lineH: 44, highlight: 3 }
		)
	};
}

// ── step 7: your turn ───────────────────────────────────────────────────────
function fit(which: string) {
	const b = which === 'B';
	const lines = b
		? [
				'step 1 (slow): $\\ce{(CH3)3CBr -> (CH3)3C+ + Br-}$',
				'step 2 (fast): $\\ce{(CH3)3C+ + OH- -> (CH3)3COH}$',
				'predicts: rate $= k[\\ce{(CH3)3CBr}]$',
				'matches the experiments'
			]
		: [
				'one step: $\\ce{(CH3)3CBr + OH- -> (CH3)3COH + Br-}$',
				'predicts: rate $= k[\\ce{(CH3)3CBr}][\\ce{OH-}]$',
				'does not match the experiments'
			];
	return {
		scene: {
			entities: {
				eq: text(400, 50, '$\\ce{(CH3)3CBr + OH- -> (CH3)3COH + Br-}$', { size: 20 }),
				meas: text(400, 100, 'measured: rate $= k[\\ce{(CH3)3CBr}]$', { size: 18 }),
				meas2: text(400, 135, 'doubling $[\\ce{OH-}]$ changes nothing', {
					size: 16,
					tone: 'muted'
				}),
				mech: panel(120, 170, 560, lines, {
					title: b ? 'Mechanism B: two steps' : 'Mechanism A: one step',
					size: 17,
					lineH: 42,
					highlight: lines.length - 1
				}),
				verdict: text(400, 408, b ? 'B fits' : 'A does not fit', {
					size: 20,
					tone: b ? 'result' : 'error'
				})
			}
		},
		metrics: {
			law: 'rate $= k[\\ce{(CH3)3CBr}]$',
			slow: b ? '$\\ce{(CH3)3CBr}$ splits' : 'one collision',
			mid: b ? '$\\ce{(CH3)3C+}$' : 'none'
		}
	};
}

// ── step 8: recap ───────────────────────────────────────────────────────────
function recapScene(): Entities {
	return {
		...profile(SF, true),
		rules: panel(
			420,
			60,
			360,
			[
				'a mechanism: a chain of single steps',
				'slowest step sets the rate',
				'one step: orders = particles colliding',
				'steps add up to the equation',
				'intermediate: made, then used up'
			],
			{ title: 'Rules', size: 16, lineH: 44 }
		)
	};
}

const lesson: LessonInput = {
	id: 'reaction-mechanisms',
	title: 'Mechanisms and the slow step',
	summary:
		'Carbon monoxide is in the equation, yet adding more of it does nothing to the rate. The reason is that the reaction happens in two steps, and only the slow one counts.',
	level: 'intermediate',
	minutes: 9,
	version: 1,
	requires: ['rate-equations'],
	metrics: [
		{ key: 'law', label: 'Rate equation' },
		{ key: 'slow', label: 'Slow step' },
		{ key: 'mid', label: 'Intermediate' }
	],
	goals: [
		{ text: 'Say that the slowest step in a chain sets the overall rate', step: 2 },
		{ text: 'Write the rate equation of a single step from the particles that collide', step: 3 },
		{ text: 'Predict a rate equation from a mechanism with a slow step', step: 4 },
		{
			text: 'Check that the steps add up to the overall equation and spot the intermediate',
			step: 5
		}
	],
	steps: [
		{
			short: 'Two gases',
			chapter: 'problem',
			title: 'Why doesn’t more CO speed it up?',
			body: [
				'Nitrogen dioxide and carbon monoxide are both in car exhaust. When they meet in a hot flask they swap an oxygen atom: $\\ce{NO2 + CO -> NO + CO2}$. One of each, so you might expect rate $= k[\\ce{NO2}][\\ce{CO}]$.',
				'The experiments say otherwise. Doubling $[\\ce{NO2}]$ makes it 4 times faster; doubling $[\\ce{CO}]$ changes <b>nothing</b>. The rate equation is rate $= k[\\ce{NO2}]^2$. Why?'
			],
			callout: {
				kind: 'concept',
				text: 'Recall: the orders in a rate equation are found by experiment, by doubling one concentration at a time.'
			},
			changes: ['+ the equation', '+ three experiments', '+ the puzzle'],
			metrics: { law: LAW, slow: '?', mid: '?' },
			scene: { entities: puzzle() }
		},
		{
			short: 'The slowest step',
			chapter: 'explore',
			title: 'A chain runs at the speed of its slowest step',
			body: [
				'A dosa stall has two steps: the cook makes 20 dosas an hour, and the server can carry 120 an hour. Switch between the options to add a helper.',
				'A second server changes nothing: the server already stands waiting for the cook. A second cook <b>doubles</b> the output. The slowest step sets the pace of the whole chain. In chemistry it is called the <b>rate-determining step</b>.'
			],
			callout: {
				kind: 'insight',
				text: 'The fast step still happens. It happens as soon as the slow step hands it something, so it never holds anything up.'
			},
			changes: ['− table', '+ two-step dosa stall', '+ switch: where the helper goes'],
			metrics: stall('as').metrics,
			interact: {
				kind: 'toggle',
				key: 'h',
				label: 'Helper',
				value: 'as',
				options: [
					{ value: 'as', label: 'As it is' },
					{ value: 'server', label: 'Second server' },
					{ value: 'cook', label: 'Second cook' }
				]
			},
			scene: stall('as').scene,
			live: (v) => stall(String(v.h))
		},
		{
			short: 'One collision',
			chapter: 'derive',
			title: 'One step, one collision, one rate equation',
			body: [
				'A mechanism is a chain of <b>elementary steps</b>. Each one is a single event: one particle falling apart, or two particles colliding. For a single step, and only for a single step, you can write the rate equation from the particles that meet.',
				'If A hits B, doubling [A] doubles the hits: rate $= k[A][B]$. If two A particles must collide, doubling [A] gives twice as many hitters <b>and</b> twice as many targets: rate $= k[A]^2$.'
			],
			callout: {
				kind: 'tip',
				text: 'The number of particles that collide in one step is its molecularity: 1 or 2, and very rarely 3. Four particles all meeting at once almost never happens.'
			},
			changes: [
				'− dosa stall',
				'+ one-step collisions A + B and A + A',
				'+ rate equations of single steps'
			],
			metrics: { law: LAW, slow: '?', mid: '?' },
			scene: { entities: collisions() }
		},
		{
			short: 'Predict the rate',
			chapter: 'predict',
			title: 'Two steps: which one sets the rate?',
			body: [
				'Chemists suggest this two-step route for $\\ce{NO2 + CO}$. In step 1, two $\\ce{NO2}$ molecules collide and one passes an oxygen atom to the other. In step 2, the $\\ce{NO3}$ hands that oxygen to CO. Step 1 is slow; step 2 is fast. What rate equation does it predict?'
			],
			revealBody: [
				'The slow step sets the rate, and in it <b>two $\\ce{NO2}$</b> collide: rate $= k[\\ce{NO2}]^2$. That matches the experiments.',
				'CO only joins in the fast step. Adding more CO speeds up a step that was never holding anything up, so the rate stays the same.'
			],
			callout: {
				kind: 'warn',
				text: 'Never read the orders off the balanced equation. They come from the slow step (and the steps before it), which you find from experiments.'
			},
			changes: [
				'− collision boxes',
				'+ the two-step mechanism',
				'~ (after you answer) the rate equation fills in'
			],
			metrics: mechanism(false).metrics,
			predict: {
				question: 'This mechanism predicts rate = …',
				choices: [
					{
						text: '$k[\\ce{NO2}][\\ce{CO}]$, one of each as in the equation',
						hint: 'That reads the balanced equation, not the mechanism. Which particles collide in the slow step?'
					},
					{ text: '$k[\\ce{NO2}]^2$', correct: true },
					{
						text: '$k[\\ce{NO2}]^2[\\ce{CO}]$, from both steps',
						hint: 'The fast step doesn’t hold anything up, so its particles don’t appear.'
					},
					{
						text: '$k[\\ce{NO3}][\\ce{CO}]$, from step 2',
						hint: 'Step 2 is fast. It waits for step 1 to make each $\\ce{NO3}$.'
					}
				]
			},
			scene: mechanism(false).scene,
			live: ({ revealed }) => mechanism(revealed === true)
		},
		{
			short: 'Add the steps',
			chapter: 'prove',
			title: 'The steps must add up to the equation',
			body: [
				'A mechanism must give the right overall reaction. Add the two steps, then cancel anything that appears on both sides: one $\\ce{NO3}$ and one $\\ce{NO2}$. What is left is $\\ce{NO2 + CO -> NO + CO2}$. It checks.',
				'$\\ce{NO3}$ is made in step 1 and used up in step 2, so it never appears in the overall equation. A particle like this is an <b>intermediate</b>.'
			],
			callout: {
				kind: 'concept',
				text: 'An intermediate is made, then used up. A catalyst is the reverse: used, then given back. Neither appears in the overall equation.'
			},
			changes: ['~ the mechanism becomes a sum', '+ the cancelling', '+ the intermediate'],
			metrics: { law: LAW, slow: 'step 1', mid: '$\\ce{NO3}$' },
			scene: { entities: sum() }
		},
		{
			short: 'Two hills',
			chapter: 'insight',
			title: 'The slow step has the highest hill',
			body: [
				'Each step has its own hill, so a two-step reaction has <b>two humps</b>. The intermediate sits in the valley between them.',
				'Step 1 has the higher hill: few collisions are hard enough, so it is slow. Once $\\ce{NO3}$ forms, it climbs the low second hill almost at once. The highest hill marks the rate-determining step.'
			],
			callout: {
				kind: 'tip',
				text: 'Intermediates live only a short time, but chemists can sometimes catch them with fast lasers or light-absorption measurements.'
			},
			changes: ['− sum', '+ energy profile with two hills', '+ labels for each part'],
			metrics: { law: LAW, slow: 'step 1, highest hill', mid: '$\\ce{NO3}$, in the valley' },
			scene: { entities: twoHills() }
		},
		{
			short: 'Your turn',
			chapter: 'technique',
			title: 'Which mechanism fits the experiments?',
			body: [
				'The bromo compound $\\ce{(CH3)3CBr}$ swaps its bromine for OH. Experiments show rate $= k[\\ce{(CH3)3CBr}]$: the hydroxide ion isn’t in it. Switch between the two suggested mechanisms and check each one.',
				'Mechanism A is one collision of both particles, so it would need $[\\ce{OH-}]$ in the rate equation. Mechanism B’s slow step involves the bromo compound <b>alone</b>, falling apart into two ions. Only B fits.'
			],
			callout: {
				kind: 'insight',
				text: 'Fitting the rate equation supports a mechanism; it doesn’t prove it. Chemists look for the intermediate too, here the positive ion $\\ce{(CH3)3C+}$.'
			},
			changes: [
				'− energy profile',
				'+ a new reaction and its rate equation',
				'+ switch: mechanism A or B'
			],
			metrics: fit('A').metrics,
			interact: {
				kind: 'toggle',
				key: 'm',
				label: 'Mechanism',
				value: 'A',
				options: [
					{ value: 'A', label: 'A: one step' },
					{ value: 'B', label: 'B: two steps' }
				]
			},
			scene: fit('A').scene,
			live: (v) => fit(String(v.m))
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A <b>mechanism</b> is a chain of elementary steps, each one collision or one particle splitting.</li><li>The slowest, <b>rate-determining step</b> sets the rate; it has the highest hill.</li><li>For a single step, the orders are the numbers of each particle that collide.</li><li>The rate equation comes from the slow step, not from the balanced equation.</li><li>The steps add up to the overall equation; <b>intermediates</b> cancel out.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: some reactions go both ways at once. When the two rates are equal, the mixture stops changing: dynamic equilibrium.'
			},
			changes: ['− mechanisms', '+ two-hill profile', '+ rules'],
			metrics: { law: 'from experiments', slow: 'sets the rate', mid: 'cancels out' },
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'A mechanism has a slow step A + B → C, then a fast step C + B → D. The rate equation is…',
			choices: [
				{ text: 'rate $= k[\\text{A}][\\text{B}]^2$' },
				{ text: 'rate $= k[\\text{A}][\\text{B}]$', correct: true },
				{ text: 'rate $= k[\\text{C}][\\text{B}]$' }
			],
			explain: 'The slow step sets the rate: one A and one B collide in it.'
		},
		{
			kind: 'choice',
			question: 'In that mechanism, which species is an intermediate?',
			choices: [{ text: 'A' }, { text: 'D' }, { text: 'C', correct: true }],
			explain:
				'C is made in the first step and used up in the second, so it cancels out of the overall equation.'
		},
		{
			kind: 'choice',
			question: 'What is the overall equation for that mechanism?',
			choices: [
				{ text: 'A + 2B → D', correct: true },
				{ text: 'A + B → C' },
				{ text: 'A + B + C → D' }
			],
			explain: 'Add the steps and cancel C: A + B + C + B → C + D gives A + 2B → D.'
		}
	]
};

export default lesson;
