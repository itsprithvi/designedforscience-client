import type { Entity, Tone } from '@dfs/engine';
import { counter, panel, polygon, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/11-thermodynamics/03-hess-law.md
 * Enthalpy diagrams, the hill and the charcoal stove are built from math-2d
 * segments, polygons, counters and text. The cycle is drawn to scale:
 * 260 units for 393.5 kJ/mol (0.661 per kJ/mol). Arrow ids (r1, r2a, r2b)
 * stay fixed, so route 1's arrow turns around in step 4.
 *
 * Numbers (checked with python3): C + O2 → CO2 −393.5; CO + ½O2 → CO2
 * −283.0; C + ½O2 → CO = −393.5 + 283.0 = −110.5 kJ/mol. Loop: 400 − 393.5
 * = 6.5 kJ. Doubled: −566.0. Sulfur: −395.7 + 296.8 = −98.9 kJ/mol.
 */

type Entities = Record<string, Entity>;

const K = 260 / 393.5;
const Y_TOP = 90;
const Y_MID = Y_TOP + 110.5 * K; // 163
const Y_BOT = Y_TOP + 393.5 * K; // 350

function arrow(
	id: string,
	x: number,
	y1: number,
	y2: number,
	label: string,
	side: 1 | -1,
	tone: Tone = 'unknown'
): Entities {
	return {
		[id]: segment(x, y1, x, y2, { arrow: 'end', width: 3, tone }),
		[`${id}L`]: text(x + side * 12, (y1 + y2) / 2, label, {
			size: 17,
			tone,
			anchor: side > 0 ? 'start' : 'end'
		})
	};
}

interface CycleOpts {
	/** Route 1 points up (the loop in step 4). */
	up?: boolean;
	/** Label on route 2's first arrow. */
	first?: string;
	firstTone?: Tone;
	bottom?: string;
	bottomTone?: Tone;
}

function cycle(o: CycleOpts = {}): Entities {
	const out: Entities = {
		axis: segment(60, 410, 60, 50, { arrow: 'end', width: 2.5 }),
		axisL: text(72, 34, 'Enthalpy, H', { size: 16, tone: 'muted', anchor: 'start' }),
		top: segment(100, Y_TOP, 440, Y_TOP, { width: 4 }),
		topL: text(270, Y_TOP - 22, '$\\ce{C(s) + O2(g)}$', { size: 17 }),
		mid: segment(330, Y_MID, 440, Y_MID, { width: 4 }),
		midL: text(418, Y_MID + 24, '$\\ce{CO(g) + 1/2O2(g)}$', { size: 17, anchor: 'end' }),
		bot: segment(100, Y_BOT, 440, Y_BOT, { width: 4 }),
		botL: text(270, Y_BOT + 24, '$\\ce{CO2(g)}$', { size: 17 }),
		...(o.up
			? arrow('r1', 150, Y_BOT, Y_TOP, 'back up: +393.5', 1, 'result')
			: arrow('r1', 150, Y_TOP, Y_BOT, 'route 1: −393.5', 1)),
		...arrow('r2a', 430, Y_TOP, Y_MID, o.first ?? '?', 1, o.firstTone ?? 'unknown'),
		...arrow('r2b', 430, Y_MID, Y_BOT, '−283.0', 1)
	};
	if (o.bottom) out.bottom = text(290, 410, o.bottom, { size: 17, tone: o.bottomTone ?? 'ink' });
	return out;
}

// ── Step 1: the charcoal stove ─────────────────────────────────────────────
function stove(): Entities {
	const out: Entities = {
		bucket: polygon([90, 270, 270, 270, 245, 400, 115, 400], { tone: 'muted', fill: 0.35 }),
		upA: segment(150, 235, 150, 140, { arrow: 'end', width: 2.5, tone: 'muted' }),
		upB: segment(210, 235, 210, 200, { arrow: 'end', width: 2.5, tone: 'muted' }),
		co2: text(150, 120, '$\\ce{CO2}$', { size: 20 }),
		co: text(210, 180, '$\\ce{CO}$', { size: 20, tone: 'error' }),
		mix: text(180, 60, 'some of each', { size: 16, tone: 'muted' }),
		eq: text(560, 150, '$\\ce{C(s) + 1/2O2(g) -> CO(g)}$', { size: 22 }),
		ask: text(560, 210, '$\\Delta H = ?$', { size: 24, tone: 'unknown' }),
		note: text(560, 290, 'Burning always gives a mix of CO and $\\ce{CO2}$', { size: 16 })
	};
	[110, 138, 166, 194, 222, 250].forEach((x, i) => {
		out[`lump${i}`] = counter(x, 257, { r: 12, tone: i % 2 ? 'error' : 'ink' });
	});
	return out;
}

// ── Step 2: the hill ───────────────────────────────────────────────────────
function hill(): Entities {
	return {
		hill: polygon([40, 400, 260, 110, 480, 400], { tone: 'teal', fill: 0.18 }),
		path: segment(100, 395, 260, 115, { dashed: true, width: 3, tone: 'accent' }),
		road: polygon([100, 395, 400, 300, 260, 115], { open: true, width: 3, tone: 'blue' }),
		stall: counter(400, 300, { r: 8, tone: 'blue' }),
		a: counter(100, 395, { r: 8, tone: 'ink' }),
		b: counter(260, 115, { r: 8, tone: 'ink' }),
		aL: text(110, 420, 'Start, 200 m', { size: 16, anchor: 'start' }),
		bL: text(260, 88, 'Top, 700 m', { size: 16 }),
		cL: text(414, 300, 'Tea stall, 450 m', { size: 16, anchor: 'start' }),
		card: panel(
			520,
			90,
			250,
			['Steep path: +500 m', 'Road: +250 m, then +250 m', 'Total: +500 m either way'],
			{ title: 'Height gained', size: 17, highlight: 2 }
		)
	};
}

// ── Step 6: moving equations ───────────────────────────────────────────────
const VERSIONS: Record<
	string,
	{ eq: string; dh: string; rule: string; hi: string; lo: string; yLo: number; up: boolean }
> = {
	measured: {
		eq: '$\\ce{CO(g) + 1/2O2(g) -> CO2(g)}$',
		dh: '$\\Delta H = -283.0$ kJ/mol',
		rule: 'the measured reaction',
		hi: '$\\ce{CO + 1/2O2}$',
		lo: '$\\ce{CO2}$',
		yLo: 300,
		up: false
	},
	reversed: {
		eq: '$\\ce{CO2(g) -> CO(g) + 1/2O2(g)}$',
		dh: '$\\Delta H = +283.0$ kJ/mol',
		rule: 'reverse it: flip the sign',
		hi: '$\\ce{CO + 1/2O2}$',
		lo: '$\\ce{CO2}$',
		yLo: 300,
		up: true
	},
	doubled: {
		eq: '$\\ce{2CO(g) + O2(g) -> 2CO2(g)}$',
		dh: '$\\Delta H = -566.0$ kJ/mol',
		rule: 'double it: double ΔH',
		hi: '$\\ce{2CO + O2}$',
		lo: '$\\ce{2CO2}$',
		yLo: 400,
		up: false
	}
};

function moving(key: string): Entities {
	const v = VERSIONS[key] ?? VERSIONS.measured!;
	const label = v.dh.replace('$\\Delta H = ', '').replace('$', '');
	return {
		eq: text(400, 60, v.eq, { size: 22 }),
		dh: text(400, 105, v.dh, { size: 20, tone: 'unknown' }),
		rule: text(400, 145, v.rule, { size: 16, tone: 'muted' }),
		hiLv: segment(330, 200, 470, 200, { width: 4 }),
		hiL: text(318, 200, v.hi, { size: 17, anchor: 'end' }),
		loLv: segment(330, v.yLo, 470, v.yLo, { width: 4 }),
		loL: text(318, v.yLo, v.lo, { size: 17, anchor: 'end' }),
		...(v.up ? arrow('mv', 400, v.yLo, 200, label, 1) : arrow('mv', 400, 200, v.yLo, label, 1))
	};
}

// ── Step 7: adding equations ───────────────────────────────────────────────
function row(id: string, y: number, eq: string, dh: string, tone: Tone = 'ink'): Entities {
	return {
		[`${id}E`]: text(80, y, eq, { size: 20, anchor: 'start', tone }),
		[`${id}H`]: text(720, y, dh, { size: 20, anchor: 'end', tone })
	};
}

function adding(): Entities {
	return {
		...row('a', 100, '$\\ce{C(s) + O2(g) -> CO2(g)}$', '−393.5'),
		...row('b', 160, '$\\ce{CO2(g) -> CO(g) + 1/2O2(g)}$', '+283.0'),
		rev: text(500, 160, 'reversed', { size: 15, tone: 'muted' }),
		rule: segment(80, 195, 720, 195, { width: 2 }),
		note: text(
			80,
			235,
			'Cancel what is on both sides: $\\ce{CO2}$, and $\\ce{1/2O2}$ of the $\\ce{O2}$',
			{
				size: 16,
				anchor: 'start',
				tone: 'muted'
			}
		),
		...row('c', 290, '$\\ce{C(s) + 1/2O2(g) -> CO(g)}$', '−110.5 kJ/mol', 'result'),
		same: text(400, 370, 'Same answer as the cycle', { size: 18 })
	};
}

// ── Step 8: sulfur trioxide ────────────────────────────────────────────────
function sulfur(revealed: boolean): Entities {
	const out: Entities = {
		given: text(80, 70, 'Given:', { size: 17, anchor: 'start', tone: 'muted' }),
		...row('a', 110, '$\\ce{S(s) + O2(g) -> SO2(g)}$', '−296.8 kJ/mol'),
		...row('b', 160, '$\\ce{S(s) + 3/2O2(g) -> SO3(g)}$', '−395.7 kJ/mol'),
		find: text(80, 220, 'Find:', { size: 17, anchor: 'start', tone: 'muted' }),
		...row('c', 260, '$\\ce{SO2(g) + 1/2O2(g) -> SO3(g)}$', '$\\Delta H = ?$', 'unknown')
	};
	if (revealed) {
		out.w1 = text(80, 315, 'Reverse the first: +296.8', { size: 18, anchor: 'start' });
		out.w2 = text(80, 350, 'Add the second: −395.7', { size: 18, anchor: 'start' });
		out.w3 = text(80, 385, 'Total: −98.9 kJ/mol', { size: 18, anchor: 'start', tone: 'result' });
	}
	return out;
}

const ALL = { direct: '−393.5 kJ/mol', via: '−393.5 kJ/mol', co: '−110.5 kJ/mol' };

const lesson: LessonInput = {
	id: 'hess-law',
	title: 'Hess’s law: the route doesn’t matter',
	summary:
		'Nobody can burn carbon to pure carbon monoxide, yet its ΔH is in every data book. Walk two routes down an energy hill and find a ΔH you can never measure.',
	level: 'intermediate',
	minutes: 10,
	version: 1,
	requires: ['enthalpy-change'],
	metrics: [
		{ key: 'direct', label: 'Route 1' },
		{ key: 'via', label: 'Route 2 total' },
		{ key: 'co', label: 'C → CO' }
	],
	goals: [
		{ text: 'Explain why ΔH depends only on the start and the finish, not the route', step: 2 },
		{ text: 'Show that two different routes must have the same total ΔH', step: 4 },
		{ text: 'Use an enthalpy cycle to find a ΔH that can’t be measured', step: 5 },
		{ text: 'Reverse, multiply and add equations to find ΔH', step: 8 }
	],
	steps: [
		{
			short: 'Charcoal stove',
			chapter: 'problem',
			title: 'How do you measure a reaction you can’t do?',
			body: [
				'Charcoal is almost pure carbon. In a sigri (a charcoal stove) with too little air, some carbon burns only halfway, to carbon monoxide, CO. That is why a charcoal stove must never be used in a closed room.',
				'Chemists want ΔH for carbon turning into CO. But you can’t burn carbon to make only CO: some always goes on to $\\ce{CO2}$, so the heat you measure is for a mixture. How do you find a ΔH you can’t measure?'
			],
			callout: {
				kind: 'warn',
				text: 'Carbon monoxide has no colour and no smell, and it is poisonous. Burning charcoal, wood or gas indoors needs a good flow of fresh air.'
			},
			changes: ['+ charcoal stove making CO and CO2', '+ the reaction with ΔH = ?'],
			metrics: { direct: '?', via: '?', co: '?' },
			scene: { entities: stove() }
		},
		{
			short: 'Two routes up a hill',
			chapter: 'explore',
			title: 'Height gained depends only on start and finish',
			body: [
				'Two friends climb the same hill. One takes the steep path straight up. The other takes the road and stops for chai at a tea stall halfway. They gain exactly the same height: <b>500 m</b>.',
				'The height gained depends only on where you start and where you finish, not on the route. Enthalpy works the same way: it depends only on which substances you have, and in which states.'
			],
			callout: {
				kind: 'concept',
				text: 'A quantity that depends only on the state you are in, not on how you got there, is called a state function. Enthalpy is one; height is like one.'
			},
			changes: ['− charcoal stove', '+ hill with a steep path and a road', '+ height card'],
			metrics: { direct: '?', via: '?', co: '?' },
			scene: { entities: hill() }
		},
		{
			short: 'Two routes to CO2',
			chapter: 'predict',
			title: 'One step or two: which gives out more?',
			body: [
				'Carbon can reach $\\ce{CO2}$ in one step (route 1), or in two: first to CO, then CO burns on to $\\ce{CO2}$ (route 2). Route 1 gives out 393.5 kJ for each mole of carbon.',
				'Compared with route 1, what is the total ΔH of the two steps of route 2?'
			],
			revealBody: [
				'Both routes start with carbon and oxygen and both end with $\\ce{CO2}$. So the total must be the same: <b>−393.5 kJ/mol</b>, however many steps you take.'
			],
			changes: [
				'− hill',
				'+ enthalpy diagram with two routes',
				'~ (after you answer) route 2’s total'
			],
			metrics: { direct: '−393.5 kJ/mol', via: '?', co: '?' },
			predict: {
				question: 'The total ΔH of route 2 (via CO) is…',
				choices: [
					{
						text: 'more negative: two reactions give out more heat',
						hint: 'Two steps share out the same drop. Look at the diagram: both routes start at the same level and stop at the same level.'
					},
					{
						text: 'less negative: some energy is lost in the middle step',
						hint: 'Energy is never lost. Any heat from the first step is counted in route 2’s total.'
					},
					{ text: 'exactly the same, −393.5 kJ/mol', correct: true }
				]
			},
			scene: { entities: cycle({ bottom: 'route 2 total = ?', bottomTone: 'unknown' }) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: {
								entities: cycle({ bottom: 'route 2 total = −393.5 kJ/mol', bottomTone: 'result' })
							},
							metrics: { direct: '−393.5 kJ/mol', via: '−393.5 kJ/mol', co: '?' }
						}
					: {}
		},
		{
			short: 'Why it must be',
			chapter: 'prove',
			title: 'A loop that would make energy from nothing',
			body: [
				'Suppose route 2 gave out a little more, say 400 kJ. Go down route 2 and collect 400 kJ. Then climb back up route 1, paying 393.5 kJ. You are back at carbon and oxygen with 6.5 kJ to spare.',
				'Do it again and again, and you make energy out of nothing. That never happens: energy is conserved. So <b>every route between the same start and finish has the same total ΔH</b>. This is <b>Hess’s law</b>.'
			],
			callout: {
				kind: 'concept',
				text: 'Germain Hess, a Swiss-born chemist working in Russia, found this rule in 1840 from careful heat measurements.'
			},
			changes: ['~ route 1’s arrow turns upward', '+ the energy loop card'],
			metrics: { direct: '−393.5 kJ/mol', via: '−393.5 kJ/mol', co: '?' },
			scene: {
				entities: {
					...cycle({ up: true, bottom: 'Impossible, so the routes must be equal' }),
					card: panel(
						520,
						90,
						250,
						[
							'Down route 2: get 400 kJ',
							'Up route 1: pay 393.5 kJ',
							'Left over: 6.5 kJ',
							'Every lap, from nothing!'
						],
						{ title: 'Suppose route 2 gave −400', size: 17, highlight: 3 }
					)
				}
			}
		},
		{
			short: 'The missing step',
			chapter: 'derive',
			title: 'Find ΔH for carbon to CO',
			body: [
				'Now use the rule. Route 1 equals route 2, so $-393.5 = x + (-283.0)$, where $x$ is ΔH for carbon to CO.',
				'Add 283.0 to both sides: $x = -393.5 + 283.0 = -110.5$ kJ/mol. We found <b>ΔH for a reaction nobody can do on its own</b>, using two reactions that anyone can measure.'
			],
			callout: {
				kind: 'tip',
				text: 'Both measured reactions burn something completely in plenty of oxygen, which works well in a calorimeter.'
			},
			changes: [
				'~ route 1’s arrow points down again',
				'+ working for the missing step',
				'~ the missing ΔH becomes −110.5'
			],
			metrics: ALL,
			scene: {
				entities: {
					...cycle({ first: '−110.5', firstTone: 'result' }),
					card: panel(
						520,
						90,
						250,
						[
							'Route 1 = route 2',
							'$-393.5 = x + (-283.0)$',
							'$x = -393.5 + 283.0$',
							'$x = -110.5$ kJ/mol'
						],
						{ title: 'Find the missing step', size: 17, highlight: 3 }
					)
				}
			}
		},
		{
			short: 'Moving equations',
			chapter: 'technique',
			title: 'Reverse it, flip the sign; double it, double ΔH',
			body: [
				'To build a route, you often need an equation backwards or twice over. Switch between the three versions of the same reaction.',
				'<b>Reverse an equation, flip the sign of ΔH</b>: going back up costs what coming down gave. <b>Multiply an equation by a number, multiply ΔH by the same number</b>: twice the moles, twice the heat.'
			],
			callout: {
				kind: 'warn',
				text: 'The most common slip is reversing an equation but forgetting to flip the sign of its ΔH. Change both, every time.'
			},
			changes: [
				'− diagram and working',
				'+ one equation in three versions',
				'+ switch: as measured, reversed, doubled'
			],
			metrics: ALL,
			interact: {
				kind: 'toggle',
				key: 'version',
				label: 'Version',
				value: 'measured',
				options: [
					{ value: 'measured', label: 'As measured' },
					{ value: 'reversed', label: 'Reversed' },
					{ value: 'doubled', label: 'Doubled' }
				]
			},
			scene: { entities: moving('measured') },
			live: (v) => ({ scene: { entities: moving(String(v.version)) } })
		},
		{
			short: 'Add the equations',
			chapter: 'technique',
			title: 'Add equations like sums, and cancel',
			body: [
				'You can also do Hess’s law with equations alone. Write the burning of carbon as measured, and the burning of CO <b>reversed</b>, with its sign flipped. Then add them, left side to left side and right side to right side.',
				'$\\ce{CO2}$ appears on both sides, so it cancels. Half of the oxygen cancels too. What is left is $\\ce{C(s) + 1/2O2(g) -> CO(g)}$, and its ΔH is the sum: $-393.5 + 283.0 = -110.5$ kJ/mol.'
			],
			changes: ['− levels and toggle', '+ two equations added up', '+ the result, −110.5 kJ/mol'],
			metrics: ALL,
			scene: { entities: adding() }
		},
		{
			short: 'Your turn',
			chapter: 'technique',
			title: 'Making sulfur trioxide',
			body: [
				'Sulfuric acid factories turn sulfur dioxide into sulfur trioxide. Use the two measured reactions to find ΔH for $\\ce{SO2(g) + 1/2O2(g) -> SO3(g)}$.',
				'Hint: you need $\\ce{SO2}$ on the left, so one equation must be reversed.'
			],
			revealBody: [
				'Reverse the first equation: $\\ce{SO2 -> S + O2}$, ΔH = +296.8. Add the second: the sulfur cancels, and one $\\ce{O2}$ cancels from the $\\ce{3/2O2}$. Total: $296.8 - 395.7 = $ <b>−98.9 kJ/mol</b>.'
			],
			changes: [
				'− the carbon equations',
				'+ two sulfur reactions and a target',
				'~ (after you answer) the working'
			],
			metrics: ALL,
			interact: {
				kind: 'input',
				prompt: 'ΔH in kJ/mol (include the sign)',
				answer: -98.9,
				tolerance: 0.1,
				hints: [
					{
						values: [98.9],
						text: 'Right size. The second reaction gives out more than the first costs back, so the total is negative.'
					},
					{
						values: [-692.5, 692.5],
						text: 'You added both as written. Reverse the first equation and flip its sign.'
					},
					{
						values: [-296.8, -395.7],
						text: 'That is one of the given values. Combine both: reverse the first, then add the second.'
					}
				],
				otherHint: 'Reverse the first equation (+296.8), then add the second (−395.7).'
			},
			scene: { entities: sulfur(false) },
			live: ({ revealed }) => (revealed ? { scene: { entities: sulfur(true) } } : {})
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Enthalpy depends only on the substances and their states, so <b>ΔH depends only on start and finish</b>.</li><li><b>Hess’s law:</b> every route between the same start and finish has the same total ΔH. Otherwise energy could be made from nothing.</li><li>Draw a cycle, set route 1 equal to route 2, and solve for the missing ΔH.</li><li>Reverse an equation: flip the sign. Multiply it: multiply ΔH. Add equations: add their ΔH values.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: bond enthalpies. Breaking a bond costs energy, making one pays it back, and Hess’s law adds them up.'
			},
			changes: ['− sulfur rows', '+ the carbon cycle with every value filled in'],
			metrics: ALL,
			scene: {
				entities: {
					...cycle({ first: '−110.5', firstTone: 'result' }),
					s1: text(640, 200, 'route 1 = route 2', { size: 20 }),
					s2: text(640, 250, '$-393.5 = -110.5 + (-283.0)$', { size: 17 })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'A → B has ΔH = −100 kJ/mol and B → C has ΔH = +40 kJ/mol. ΔH for A → C is…',
			choices: [
				{ text: '−140 kJ/mol' },
				{ text: '−60 kJ/mol', correct: true },
				{ text: '+60 kJ/mol' }
			],
			explain: 'Going via B is just another route: $-100 + 40 = -60$ kJ/mol.'
		},
		{
			kind: 'number',
			question:
				'$\\ce{H2(g) + 1/2O2(g) -> H2O(l)}$ has ΔH = −285.8 kJ/mol, and $\\ce{H2O(l) -> H2O(g)}$ has ΔH = +44.0 kJ/mol. Find ΔH for $\\ce{H2(g) + 1/2O2(g) -> H2O(g)}$ in kJ/mol (include the sign).',
			answer: -241.8,
			tolerance: 0.1,
			unit: 'kJ/mol',
			explain: 'Add the two steps: $-285.8 + 44.0 = -241.8$ kJ/mol.'
		},
		{
			kind: 'choice',
			question: 'X → Y has ΔH = +50 kJ/mol. What is ΔH for 2Y → 2X?',
			choices: [
				{ text: '+100 kJ/mol' },
				{ text: '−50 kJ/mol' },
				{ text: '−100 kJ/mol', correct: true }
			],
			explain: 'Reverse it (flip the sign) and double it (double ΔH).'
		}
	]
};

export default lesson;
