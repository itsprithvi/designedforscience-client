import type { Entity } from '@dfs/engine';
import { card, chart, panel, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/16-organic-reactions/09-synthesis-routes.md
 * The reaction map is nine `card`s (tap targets) joined by `segment`
 * arrows; tapping a card lights its outgoing arrows and fills the panel.
 * Molecules in routes are written with mhchem on cards.
 *
 * Numbers: lactic acid C₃H₆O₃ 90.0, ethanol 46.0. Overall yield
 * (y/100)^n × 100: 0.8³ = 51.2%; 0.7² = 49.0%; 0.9⁴ = 65.6%.
 */

type Entities = Record<string, Entity>;

// ── The map ────────────────────────────────────────────────────────────────
interface Node {
	x: number;
	y: number;
	w: number;
	label: string;
	title: string;
	lines: string[];
}

const NODES: Record<string, Node> = {
	nAlkene: {
		x: 110,
		y: 60,
		w: 140,
		label: 'alkene',
		title: 'From an alkene',
		lines: [
			'+ steam, $\\ce{H3PO4}$ catalyst, 300 °C → alcohol',
			'+ HBr, room temperature → haloalkane',
			'the number of carbons stays the same'
		]
	},
	nAlcohol: {
		x: 400,
		y: 60,
		w: 160,
		label: 'alcohol',
		title: 'From an alcohol',
		lines: [
			'+ $\\ce{K2Cr2O7}$ / $\\ce{H+}$, distil at once → aldehyde',
			'secondary alcohol + $\\ce{K2Cr2O7}$ / $\\ce{H+}$ → ketone',
			'the number of carbons stays the same'
		]
	},
	nCarbonyl: {
		x: 690,
		y: 60,
		w: 170,
		label: 'aldehyde / ketone',
		title: 'From an aldehyde or ketone',
		lines: [
			'aldehyde + $\\ce{K2Cr2O7}$ / $\\ce{H+}$, heat under reflux → acid',
			'+ HCN with KCN → hydroxynitrile: +1 C',
			'(+ $\\ce{NaBH4}$ takes it back to the alcohol)'
		]
	},
	nHalo: {
		x: 110,
		y: 165,
		w: 140,
		label: 'haloalkane',
		title: 'From a haloalkane',
		lines: [
			'+ NaOH(aq), heat under reflux → alcohol',
			'+ KCN in ethanol, heat under reflux → nitrile: +1 C',
			'both are nucleophilic substitutions'
		]
	},
	nHydroxy: {
		x: 400,
		y: 165,
		w: 160,
		label: 'hydroxynitrile',
		title: 'From a hydroxynitrile',
		lines: [
			'+ dilute acid, heat under reflux → hydroxy acid',
			'the C≡N becomes –COOH',
			'the extra carbon stays'
		]
	},
	nAcid: {
		x: 690,
		y: 165,
		w: 170,
		label: 'carboxylic acid',
		title: 'From a carboxylic acid',
		lines: [
			'+ alcohol, conc. $\\ce{H2SO4}$ → ester',
			'+ amine → amide',
			'an end point for many routes'
		]
	},
	nNitrile: {
		x: 110,
		y: 270,
		w: 140,
		label: 'nitrile',
		title: 'From a nitrile',
		lines: [
			'+ dilute acid, heat under reflux → carboxylic acid',
			'the C≡N carbon becomes the –COOH carbon',
			'haloalkane → nitrile → acid: one carbon longer'
		]
	},
	nBenzene: {
		x: 480,
		y: 270,
		w: 120,
		label: 'benzene',
		title: 'From benzene',
		lines: [
			'+ $\\ce{Br2}$, $\\ce{FeBr3}$ → bromobenzene',
			'+ conc. $\\ce{HNO3}$, $\\ce{H2SO4}$ → nitrobenzene',
			'+ $\\ce{CH3COCl}$, $\\ce{AlCl3}$ → a ketone: new C–C'
		]
	},
	nAryl: {
		x: 690,
		y: 270,
		w: 170,
		label: '$\\ce{C6H5-X}$',
		title: 'A substituted benzene',
		lines: [
			'made by electrophilic substitution',
			'X = Br, $\\ce{NO2}$, $\\ce{CH3}$, $\\ce{COCH3}$ …',
			'the ring itself stays whole'
		]
	}
};

/** Arrows: [id, from node, x1, y1, x2, y2, '+1 C' label?]. */
const EDGES: [string, string, number, number, number, number, boolean][] = [
	['e1', 'nAlkene', 180, 60, 320, 60, false],
	['e2', 'nAlkene', 110, 82, 110, 143, false],
	['e3', 'nHalo', 180, 150, 330, 82, false],
	['e4', 'nHalo', 110, 187, 110, 248, true],
	['e5', 'nAlcohol', 480, 60, 605, 60, false],
	['e6', 'nCarbonyl', 690, 82, 690, 143, false],
	['e7', 'nCarbonyl', 625, 82, 470, 143, true],
	['e8', 'nHydroxy', 480, 165, 605, 165, false],
	['e9', 'nNitrile', 180, 262, 612, 185, false],
	['e10', 'nBenzene', 540, 270, 605, 270, false]
];

function mapScene(tap: string) {
	const sel = NODES[tap] ? tap : '';
	const ents: Entities = {};
	for (const [id, from, x1, y1, x2, y2] of EDGES) {
		const on = from === sel;
		ents[id] = segment(x1, y1, x2, y2, {
			arrow: 'end',
			width: on ? 3.5 : 2,
			tone: on ? 'accent' : 'muted'
		});
	}
	ents.plus1 = text(124, 217, '+1 C', { size: 15, tone: 'accent', anchor: 'start' });
	ents.plus2 = text(560, 128, '+1 C', { size: 15, tone: 'accent', anchor: 'start' });
	for (const [id, n] of Object.entries(NODES))
		ents[id] = card(n.x, n.y, n.label, {
			w: n.w,
			h: 40,
			size: 15,
			...(id === sel ? { tone: 'accent' as const } : {})
		});
	const n = sel ? NODES[sel]! : null;
	ents.info = panel(
		20,
		310,
		760,
		n
			? n.lines
			: [
					'Tap a family to see what it turns into.',
					'Arrows are reactions; +1 C marks a new C–C bond.'
				],
		{ title: n ? n.title : 'Reaction map', size: 16, lineH: 30 }
	);
	return {
		scene: { entities: ents },
		metrics: { C: '2 → 3', steps: '?', yld: '?' }
	};
}

// ── Step 3 ─────────────────────────────────────────────────────────────────
function carbonScene(revealed: boolean): Entities {
	return {
		start: card(150, 110, '$\\ce{CH3CH2OH}$', { w: 150, h: 46, size: 17 }),
		startL: text(150, 158, '2 C', { size: 16 }),
		go: segment(235, 110, 525, 110, { width: 2.5, arrow: 'end' }),
		target: card(620, 110, '$\\ce{CH3CH(OH)COOH}$', { w: 180, h: 46, size: 17 }),
		targetL: text(620, 158, '3 C', { size: 16 }),
		ch1: card(160, 250, 'oxidise with $\\ce{K2Cr2O7}$', { w: 220, h: 50, size: 15 }),
		ch2: card(400, 250, 'add HCN to C=O', {
			w: 200,
			h: 50,
			size: 15,
			...(revealed ? { tone: 'result' as const } : {})
		}),
		ch3: card(640, 250, 'NaOH on a haloalkane', { w: 220, h: 50, size: 15 }),
		...(revealed
			? {
					newCC: text(400, 340, 'new C–C bond: C=O carbon + C of CN', {
						size: 17,
						tone: 'result'
					})
				}
			: {})
	};
}

// ── Step 4: backwards ──────────────────────────────────────────────────────
function backScene(): Entities {
	const q = (x: number, s: string) => text(x, 118, s, { size: 14, tone: 'muted' });
	return {
		r0: card(90, 160, '$\\ce{CH3CH2OH}$', { w: 130, h: 46, size: 15 }),
		r0L: text(90, 210, 'ethanol', { size: 14 }),
		r1: card(255, 160, '$\\ce{CH3CHO}$', { w: 110, h: 46, size: 15 }),
		r1L: text(255, 210, 'ethanal', { size: 14 }),
		r2: card(440, 160, '$\\ce{CH3CH(OH)CN}$', { w: 170, h: 46, size: 15 }),
		r2L: text(440, 210, '2-hydroxypropanenitrile', { size: 14 }),
		r3: card(680, 160, '$\\ce{CH3CH(OH)COOH}$', { w: 190, h: 46, size: 15 }),
		r3L: text(680, 210, 'lactic acid (target)', { size: 14, tone: 'result' }),
		b3: segment(583, 160, 527, 160, { width: 2.5, arrow: 'end', dashed: true }),
		b2: segment(353, 160, 312, 160, { width: 2.5, arrow: 'end', dashed: true }),
		b1: segment(198, 160, 157, 160, { width: 2.5, arrow: 'end', dashed: true }),
		q3: q(560, '–COOH from –CN'),
		q2: q(333, 'C=O + HCN'),
		q1: q(170, 'oxidise'),
		why: panel(
			60,
			265,
			680,
			[
				'the target has –OH and –COOH on next-door carbons',
				'–COOH can come from –CN, by hydrolysis',
				'–OH next to –CN: HCN added to a C=O',
				'ethanal comes from oxidising ethanol'
			],
			{ size: 16, lineH: 34, highlight: 3 }
		)
	};
}

// ── Step 6: yields ─────────────────────────────────────────────────────────
const pct = (v: number) => (Math.round(v * 10) / 10).toFixed(1);

function yieldScene(y: number, n: number) {
	const vals = Array.from({ length: n + 1 }, (_, i) => Math.round(100 * (y / 100) ** i * 10) / 10);
	const overall = 100 * (y / 100) ** n;
	const dec = (y / 100).toFixed(2);
	return {
		scene: {
			entities: {
				bars: chart(
					80,
					70,
					420,
					260,
					['start', ...Array.from({ length: n }, (_, i) => `${i + 1}`)],
					[vals],
					{ max: 100, ticks: 25, values: true }
				),
				barsL: text(290, 375, '% of the start left after each step', { size: 16, tone: 'muted' }),
				calc: panel(
					540,
					110,
					235,
					[`each step: ${y}%`, `steps: ${n}`, `overall: $${dec}^{${n}}$`, `= ${pct(overall)}%`],
					{ title: 'Overall yield', size: 18, highlight: 3 }
				)
			}
		},
		metrics: { C: '2 → 3', steps: String(n), yld: `${pct(overall)}%` }
	};
}

// ── Step 7: two routes ─────────────────────────────────────────────────────
function routesScene(revealed: boolean): Entities {
	const ents: Entities = {
		rA: text(70, 140, 'Route A', { size: 18 }),
		rB: text(70, 260, 'Route B', { size: 18 })
	};
	[0, 1].forEach((i) => {
		ents[`a${i}`] = card(190 + i * 110, 140, '70%', { w: 90, h: 46, size: 17 });
	});
	[0, 1, 2, 3].forEach((i) => {
		ents[`b${i}`] = card(190 + i * 110, 260, '90%', { w: 90, h: 46, size: 17 });
	});
	ents.oA = text(680, 140, revealed ? 'overall 49.0%' : 'overall ?', {
		size: 20,
		tone: revealed ? 'ink' : 'unknown'
	});
	ents.oB = text(680, 260, revealed ? 'overall 65.6%' : 'overall ?', {
		size: 20,
		tone: revealed ? 'result' : 'unknown'
	});
	if (revealed) {
		ents.mA = text(400, 190, '$0.70 \\times 0.70 = 0.49$', { size: 17 });
		ents.mB = text(400, 320, '$0.90^4 = 0.656$', { size: 17 });
	}
	return ents;
}

// ── Recap ──────────────────────────────────────────────────────────────────
function recapRoute(): Entities {
	const rows = [
		'$\\ce{CH3CH2OH}$',
		'$\\ce{CH3CHO}$',
		'$\\ce{CH3CH(OH)CN}$',
		'$\\ce{CH3CH(OH)COOH}$'
	];
	const ents: Entities = {};
	rows.forEach((r, i) => {
		ents[`k${i}`] = card(190, 80 + i * 80, r, { w: 200, h: 44, size: 16 });
		if (i < 3)
			ents[`ka${i}`] = segment(190, 104 + i * 80, 190, 134 + i * 80, { width: 2.5, arrow: 'end' });
	});
	return ents;
}

const RECAP_RULES = [
	'Reactions form a map',
	'+1 C: CN⁻ or HCN',
	'Plan backwards from target',
	'Give reagents + conditions',
	'Yields multiply',
	'Compare overall yields'
];

const lesson: LessonInput = {
	id: 'synthesis-routes',
	title: 'Planning a synthesis',
	summary:
		'Curd is sour because of lactic acid. Can you make it from ethanol, which is one carbon short? Plan the route backwards, then see how yields shrink with every step.',
	level: 'advanced',
	minutes: 10,
	version: 1,
	requires: ['electrophilic-substitution', 'nucleophilic-addition', 'haloalkanes'],
	metrics: [
		{ key: 'C', label: 'Carbons' },
		{ key: 'steps', label: 'Steps' },
		{ key: 'yld', label: 'Overall yield' }
	],
	goals: [
		{ text: 'Use a map of reactions to see which group each reaction turns into which', step: 2 },
		{ text: 'Spot the reactions that make a new C–C bond and lengthen the chain', step: 3 },
		{ text: 'Plan a route by working backwards from the target', step: 4 },
		{ text: 'Give the reagents and conditions for each step of a route', step: 5 },
		{ text: 'Calculate the overall yield of a route with several steps', step: 6 }
	],
	steps: [
		{
			short: 'Sour curd',
			chapter: 'problem',
			title: 'Can you make curd’s acid from ethanol?',
			body: [
				'Curd tastes sour because bacteria turn the sugar in milk into <b>lactic acid</b>, $\\ce{CH3CH(OH)COOH}$. Chemists also make it in factories, for food and for the plastic PLA.',
				'Suppose you start from ethanol, $\\ce{CH3CH2OH}$. It has two carbons; lactic acid has three, plus an –OH and a –COOH. No single reaction does all that. <b>Which reactions, in which order, get you there?</b>'
			],
			callout: {
				kind: 'concept',
				text: 'A chain of reactions that turns a starting material into a target is a <b>synthesis route</b>. Each step changes one part of the molecule.'
			},
			changes: ['+ ethanol and lactic acid', '+ three unknown steps'],
			metrics: { C: '?', steps: '?', yld: '?' },
			scene: {
				entities: {
					top: text(400, 90, 'one carbon short, two new groups', { size: 17, tone: 'muted' }),
					start: card(120, 200, '$\\ce{CH3CH2OH}$', { w: 150, h: 50, size: 17 }),
					startL: text(120, 252, 'ethanol: 2 C', { size: 16 }),
					go: segment(205, 200, 535, 200, { width: 2.5, arrow: 'end' }),
					u1: card(290, 200, '?', { w: 50, h: 44, size: 22, tone: 'unknown' }),
					u2: card(375, 200, '?', { w: 50, h: 44, size: 22, tone: 'unknown' }),
					u3: card(460, 200, '?', { w: 50, h: 44, size: 22, tone: 'unknown' }),
					target: card(650, 200, '$\\ce{CH3CH(OH)COOH}$', { w: 200, h: 50, size: 17 }),
					targetL: text(650, 252, 'lactic acid: 3 C', { size: 16 })
				}
			}
		},
		{
			short: 'The reaction map',
			chapter: 'explore',
			title: 'A map of the reactions you know',
			body: [
				'Every reaction in this module and the organic foundations turns one functional group into another. Put them together and you get a <b>map</b>: the families are places, the reactions are roads.',
				'Tap a family to see where you can go from it, and with which reagents. Notice the two roads marked <b>+1 C</b>: they make a carbon chain longer. (Friedel–Crafts, from benzene, also makes a new C–C bond, onto the ring.)'
			],
			callout: {
				kind: 'tip',
				text: 'Learn the map by its roads, not by heart: each road is a mechanism you have met, such as nucleophilic addition or electrophilic substitution.'
			},
			changes: ['− the route', '+ the reaction map', '+ a panel for the family you tap'],
			metrics: mapScene('').metrics,
			interact: {
				kind: 'tap',
				key: 'fam',
				label: 'Tap a family',
				mode: 'one',
				targets: Object.keys(NODES)
			},
			scene: mapScene('').scene,
			live: (v) => mapScene(String(v.fam ?? ''))
		},
		{
			short: 'Where’s the carbon?',
			chapter: 'predict',
			title: 'Which step adds the third carbon?',
			body: [
				'Ethanol has two carbons and lactic acid has three, so one step must make a new carbon–carbon bond. Which of these reactions does that?'
			],
			revealBody: [
				'<b>Adding HCN to C=O.</b> The cyanide ion’s carbon bonds to the δ+ carbon of the C=O, as in the nucleophilic addition lesson. The new C–C bond makes the chain one carbon longer, and the C≡N can later become –COOH.'
			],
			callout: {
				kind: 'warn',
				text: 'Most reactions swap a group without touching the carbon chain. Oxidation turns –OH into C=O; NaOH swaps –Br for –OH. Only reactions that bring in a new carbon, like cyanide, make the chain longer.'
			},
			changes: [
				'− the map',
				'+ start and target with their carbons',
				'+ three possible steps',
				'~ (after you answer) the step that adds a carbon'
			],
			metrics: { C: '2 → 3', steps: '?', yld: '?' },
			predict: {
				question: 'Which reaction makes the chain one carbon longer?',
				choices: [
					{
						text: 'oxidising with $\\ce{K2Cr2O7}$',
						hint: 'Oxidation changes –OH into C=O or –COOH. The carbons stay the same.'
					},
					{ text: 'adding HCN to a C=O', correct: true },
					{
						text: 'NaOH on a haloalkane',
						hint: 'This swaps –Br for –OH. Count the carbons: nothing new joins the chain.'
					}
				]
			},
			scene: { entities: carbonScene(false) },
			live: ({ revealed }) => (revealed ? { scene: { entities: carbonScene(true) } } : {})
		},
		{
			short: 'Work backwards',
			chapter: 'derive',
			title: 'Plan from the target back to the start',
			body: [
				'Start from the <b>target</b> and ask: what could I have made this from? Lactic acid’s –COOH can come from a nitrile, –CN, by hydrolysis. An –OH next door to a –CN is exactly what HCN adding to a C=O leaves behind.',
				'So the step before is ethanal plus HCN. And ethanal comes from oxidising ethanol, your starting material. Read backwards, the route is found: <b>three steps</b>.'
			],
			callout: {
				kind: 'insight',
				text: 'Working backwards is called retrosynthesis. It works because each target group has only a few reactions that can make it, while going forwards you could set off in many directions.'
			},
			changes: ['− the choices', '+ the route, built backwards', '+ the reasoning panel'],
			metrics: { C: '2 → 3', steps: '3', yld: '?' },
			scene: { entities: backScene() }
		},
		{
			short: 'Reagents and conditions',
			chapter: 'technique',
			title: 'The route, forwards',
			body: [
				'Now write the route forwards, with the <b>reagents</b> (what you add) and <b>conditions</b> (temperature, catalyst, how you heat) for each step.',
				'Step 1 has a trick: ethanal boils at 20 °C and ethanol at 78 °C. Warming the mixture and distilling off the ethanal as soon as it forms stops it being oxidised further to ethanoic acid. Steps 2 and 3 add the carbon and turn the C≡N into –COOH.'
			],
			callout: {
				kind: 'concept',
				text: 'Hydrogen cyanide is very poisonous. Real chemists make it in the flask from KCN and acid, in a fume cupboard; here you plan on paper.'
			},
			changes: ['− the backward route', '+ the forward route with conditions', '+ two notes'],
			metrics: { C: '2 → 3', steps: '3', yld: '?' },
			scene: {
				entities: {
					route: panel(
						40,
						40,
						720,
						[
							'1. $\\ce{CH3CH2OH + [O] -> CH3CHO + H2O}$',
							'conditions: $\\ce{K2Cr2O7}$ + dilute $\\ce{H2SO4}$, warm; distil off at once',
							'2. $\\ce{CH3CHO + HCN -> CH3CH(OH)CN}$',
							'conditions: KCN + dilute acid, in a fume cupboard',
							'3. $\\ce{CH3CH(OH)CN + 2H2O + H+ -> CH3CH(OH)COOH + NH4+}$',
							'conditions: dilute acid, heat under reflux'
						],
						{ title: 'The route', size: 17, highlight: 5 }
					),
					note1: text(400, 335, 'ethanal boils at 20 °C: it leaves before it is oxidised again', {
						size: 16
					}),
					note2: text(400, 375, 'step 2 gives a 50 : 50 mix of mirror forms', {
						size: 16,
						tone: 'muted'
					})
				}
			}
		},
		{
			short: 'Yields multiply',
			chapter: 'explore',
			title: 'Every step loses some',
			body: [
				'No step gives 100%. If each step gives 80%, then after step 1 you have 80% of what you started with, after step 2 you have 80% of that, and so on. The yields <b>multiply</b>.',
				'Drag the sliders. With three steps of 80%, the overall yield is $0.80 \\times 0.80 \\times 0.80 = 0.512$, only <b>51.2%</b>. Long routes lose a lot, even when every step is good.'
			],
			callout: {
				kind: 'tip',
				text: 'Overall yield = (step yield as a decimal)$^{\\text{number of steps}}$ × 100, when every step has the same yield. Otherwise multiply the decimals of each step.'
			},
			changes: ['− the route', '+ a bar for each step', '+ the overall-yield panel'],
			metrics: yieldScene(80, 3).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'y', label: 'Yield of each step (%)', min: 50, max: 100, step: 5, value: 80 },
					{ key: 'n', label: 'Number of steps', min: 1, max: 6, step: 1, value: 3 }
				]
			},
			scene: yieldScene(80, 3).scene,
			live: (v) => yieldScene(Number(v.y), Number(v.n))
		},
		{
			short: 'Short or good?',
			chapter: 'predict',
			title: 'Two routes to the same medicine',
			body: [
				'Two routes make the same medicine. Route A has 2 steps, each with a yield of 70%. Route B has 4 steps, each with a yield of 90%. Which gives more product from the same starting material?'
			],
			revealBody: [
				'<b>Route B.</b> Route A: $0.70 \\times 0.70 = 0.49$, 49.0%. Route B: $0.90^4 = 0.656$, 65.6%. Its extra steps cost less than route A’s poor ones.'
			],
			callout: {
				kind: 'warn',
				text: 'Fewer steps usually help, but not always. What counts is the product of all the step yields, so compare the overall yields, not the number of steps.'
			},
			changes: ['− the yield chart', '+ two routes', '~ (after you answer) their overall yields'],
			metrics: { C: '2 → 3', steps: '2 or 4', yld: '?' },
			predict: {
				question: 'Which route gives more product?',
				choices: [
					{
						text: 'Route A: fewer steps always win',
						hint: 'Fewer steps help only if each step is good. Multiply: 0.70 × 0.70.'
					},
					{ text: 'Route B', correct: true },
					{
						text: 'They give the same',
						hint: 'Multiply out both: 0.70 × 0.70 and 0.90 × 0.90 × 0.90 × 0.90.'
					}
				]
			},
			scene: { entities: routesScene(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: routesScene(true) },
							metrics: { C: '2 → 3', steps: '2 or 4', yld: '49.0% or 65.6%' }
						}
					: {}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Each organic reaction turns one functional group into another: together they form a <b>map</b>.</li><li>Only a few reactions lengthen the chain: <b>cyanide</b> on a haloalkane or C=O, and Friedel–Crafts on benzene.</li><li>Plan <b>backwards</b> from the target: ask what each group could have been made from.</li><li>Give each step its reagents and conditions, such as distilling off an aldehyde.</li><li>Yields <b>multiply</b>: three steps of 80% give 51.2%.</li><li>Compare routes by overall yield, not by the number of steps.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: biomolecules, the sugars, proteins and fats that living things build with these same reactions.'
			},
			changes: ['− the two routes', '+ the lactic-acid route, small', '+ recap card'],
			metrics: { C: '2 → 3', steps: '3', yld: '51.2% at 80% a step' },
			scene: {
				entities: {
					...recapRoute(),
					rules: panel(420, 60, 355, RECAP_RULES, { title: 'Rules', size: 18 })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'A three-step route has a yield of 90% at every step. What is the overall yield? Give one decimal place.',
			answer: 72.9,
			tolerance: 0.1,
			unit: '%',
			explain: 'Yields multiply: $0.90 \\times 0.90 \\times 0.90 = 0.729$, so 72.9%.'
		},
		{
			kind: 'choice',
			question: 'You need to turn bromoethane into propanoic acid. What should the first step be?',
			choices: [
				{ text: 'oxidise it with acidified dichromate' },
				{ text: 'react it with cyanide ions to make propanenitrile', correct: true },
				{ text: 'reduce it with $\\ce{NaBH4}$' },
				{ text: 'react it with HCN to make a hydroxynitrile' }
			],
			explain:
				'Propanoic acid has one more carbon. Cyanide swaps for the Br and adds that carbon; hydrolysis then turns –CN into –COOH.'
		},
		{
			kind: 'choice',
			question: 'Which reaction turns a nitrile, –C≡N, into a carboxylic acid, –COOH?',
			choices: [
				{ text: 'oxidation with acidified dichromate' },
				{ text: 'reduction with $\\ce{NaBH4}$' },
				{ text: 'hydrolysis, heating with acid', correct: true },
				{ text: 'adding HCN' }
			],
			explain:
				'Heating with water and acid hydrolyses the C≡N to –COOH, the last step of the lactic acid route.'
		}
	]
};

export default lesson;
