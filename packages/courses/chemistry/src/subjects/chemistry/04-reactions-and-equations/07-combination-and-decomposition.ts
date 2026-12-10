import type { Entity } from '@dfs/engine';
import { burner, glass, molecule } from '@dfs/kit-chem-2d';
import { card, circle, panel, polygon, rect, segment, table, text } from '@dfs/kit-math-2d';
import { tapped } from '../../../live';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/04-reactions-and-equations/07-combination-and-decomposition.md
 * Step 2: one molecule entity `lime` holds Ca, O, O, H, H; the toggle moves
 * the atoms from CaO + H2O to Ca(OH)2 (bond list is the union, orders 0/1).
 * Ca–O is ionic, so those atoms touch with no stick. The electrolysis cell
 * and the sunlit dish in step 6 are built from rects, segments and circles.
 *
 * Checked (python3, kit masses Ca 40.1, C 12.0, O 16.0): CaCO3 = 100.1,
 * CaO = 56.1, CO2 = 44.0, so 100.1 g → 56.1 g + 44.0 g. Equations balance:
 * CaO + H2O → Ca(OH)2; CaCO3 → CaO + CO2; 2H2 + O2 → 2H2O and its reverse;
 * C + O2 → CO2; 2Mg + O2 → 2MgO; N2 + 3H2 → 2NH3; 2AgCl → 2Ag + Cl2;
 * CuCO3 → CuO + CO2; 2H2O2 → 2H2O + O2 (H 4, O 4).
 */

type Entities = Record<string, Entity>;

const arrow = (id: string, x1: number, y1: number, x2: number, y2: number): Entities => ({
	[id]: segment(x1, y1, x2, y2, { arrow: 'end', width: 3, tone: 'accent' })
});

// ── Step 1 and the recap: the chuna chain ───────────────────────────────────
function chain(heatLabel: string, waterLabel: string): Entities {
	return {
		cLime: card(130, 190, 'limestone', { w: 190, h: 64, size: 18 }),
		cQuick: card(400, 190, 'quicklime', { w: 190, h: 64, size: 18 }),
		cSlaked: card(670, 190, 'slaked lime (chuna)', { w: 200, h: 64, size: 16 }),
		fLime: text(130, 255, '$\\ce{CaCO3}$', { size: 22 }),
		fQuick: text(400, 255, '$\\ce{CaO}$', { size: 22 }),
		fSlaked: text(670, 255, '$\\ce{Ca(OH)2}$', { size: 22 }),
		...arrow('a1', 230, 190, 300, 190),
		...arrow('a2', 500, 190, 565, 190),
		l1: text(265, 140, heatLabel, { size: 17 }),
		l2: text(533, 140, waterLabel, { size: 17 })
	};
}

// ── Step 2: quicklime + water ───────────────────────────────────────────────
const LIME_BEFORE = [-230, 0, -184, 0, -40, -10, -78, 18, -2, 18];
const LIME_AFTER = [190, 0, 136, 0, 244, 0, 92, 0, 288, 0];

function joining(after: boolean) {
	return {
		scene: {
			entities: {
				lime: molecule(
					400,
					200,
					{
						els: ['Ca', 'O', 'O', 'H', 'H'],
						xy: after ? LIME_AFTER : LIME_BEFORE,
						bonds: [2, 3, after ? 0 : 1, 2, 4, 1, 1, 3, after ? 1 : 0]
					},
					{ r: 20 }
				),
				plus: text(285, 200, '+', { size: 28, alpha: after ? 0 : 1 }),
				lA: text(193, 260, after ? '' : 'quicklime', { size: 17 }),
				lB: text(360, 260, after ? '' : 'water', { size: 17 }),
				lC: text(590, 260, after ? 'slaked lime: one product' : '', { size: 17, tone: 'result' }),
				eq: text(400, 380, '$\\ce{CaO + H2O -> Ca(OH)2}$', {
					size: 30,
					tone: after ? 'result' : 'ink'
				})
			}
		},
		metrics: { type: after ? 'combination' : '?', count: after ? '2 → 1' : '2 → ?' }
	};
}

// ── Step 3: heating limestone ───────────────────────────────────────────────
function heating(revealed: boolean): Entities {
	const out: Entities = {
		tube: glass('tube', 200, 295, {
			h: 160,
			fill: 0,
			solid: 0.22,
			solidColor: '#d9d4c7'
		}),
		tubeL: text(200, 110, 'limestone, heated strongly', { size: 16 }),
		bun: burner('bunsen', 200, 425, { flame: 0.1, air: true }),
		start: text(560, 120, 'one substance: $\\ce{CaCO3}$', { size: 20 })
	};
	if (revealed) {
		out.eq = text(560, 200, '$\\ce{CaCO3 ->[heat] CaO + CO2}$', { size: 28, tone: 'result' });
		out.mass = text(560, 270, '100.1 g → 56.1 g + 44.0 g', { size: 20 });
		out.gas = text(560, 320, 'the gas escapes, so the solid gets lighter', {
			size: 16,
			tone: 'muted'
		});
	} else out.q = text(560, 220, '→ ?', { size: 48, tone: 'unknown' });
	return out;
}

// ── Step 5: sort six reactions ──────────────────────────────────────────────
const SORT: { id: string; eq: string; split: boolean }[] = [
	{ id: 'c', eq: '$\\ce{C + O2 -> CO2}$', split: false },
	{ id: 'water', eq: '$\\ce{2H2O -> 2H2 + O2}$', split: true },
	{ id: 'mg', eq: '$\\ce{2Mg + O2 -> 2MgO}$', split: false },
	{ id: 'agcl', eq: '$\\ce{2AgCl -> 2Ag + Cl2}$', split: true },
	{ id: 'nh3', eq: '$\\ce{N2 + 3H2 -> 2NH3}$', split: false },
	{ id: 'cuco3', eq: '$\\ce{CuCO3 -> CuO + CO2}$', split: true }
];
const SX = [150, 400, 650];
const SY = [130, 260];

function sorting(picked: string[], revealed: boolean) {
	const out: Entities = {};
	SORT.forEach((r, i) => {
		const x = SX[i % 3]!;
		const y = SY[Math.floor(i / 3)]!;
		const tone = revealed
			? r.split
				? 'result'
				: undefined
			: picked.includes(r.id)
				? 'given'
				: undefined;
		out[`k_${r.id}`] = card(x, y, r.eq, { w: 220, h: 62, size: 16, ...(tone ? { tone } : {}) });
		if (revealed)
			out[`n_${r.id}`] = text(x, y + 54, r.split ? 'decomposition: 1 → 2' : 'combination: 2 → 1', {
				size: 15,
				tone: r.split ? 'result' : 'muted'
			});
	});
	out.hint = text(400, 400, 'Count the substances on each side.', { size: 18, tone: 'muted' });
	return {
		scene: { entities: out },
		metrics: revealed
			? { type: '3 decompositions', count: '1 → 2 each' }
			: { type: '?', count: '?' }
	};
}

// ── Step 6: three ways to split ─────────────────────────────────────────────
type Way = 'heat' | 'electricity' | 'light';
const WAYS: Record<Way, { eq: string; lines: string[] }> = {
	heat: {
		eq: '$\\ce{CuCO3 ->[heat] CuO + CO2}$',
		lines: ['Energy: heat', 'Green copper carbonate', 'turns into black copper oxide']
	},
	electricity: {
		eq: '$\\ce{2H2O ->[electricity] 2H2 + O2}$',
		lines: ['Energy: electricity', 'Water splits into two gases', 'twice as much hydrogen']
	},
	light: {
		eq: '$\\ce{2AgCl ->[light] 2Ag + Cl2}$',
		lines: ['Energy: light', 'White silver chloride', 'turns grey in sunlight']
	}
};

function wayPicture(way: Way): Entities {
	if (way === 'heat')
		return {
			pA: glass('tube', 250, 290, {
				h: 150,
				fill: 0,
				solid: 0.22,
				solidColor: '#2a2a2a'
			}),
			pL: text(250, 115, 'was green, now black', { size: 15 }),
			pB: burner('bunsen', 250, 425, { flame: 0.1, air: true })
		};
	if (way === 'electricity')
		return {
			pA: glass('beaker', 250, 400, {
				w: 260,
				h: 170,
				fill: 0.8,
				liquid: 'blue',
				liquidAlpha: 0.15
			}),
			pH: rect(185, 220, 36, 150, { fill: 0, width: 2 }),
			pO: rect(279, 220, 36, 150, { fill: 0, width: 2 }),
			pHg: rect(185, 220, 36, 80, { fill: 0.15, width: 0, tone: 'muted' }),
			pOg: rect(279, 220, 36, 40, { fill: 0.15, width: 0, tone: 'muted' }),
			pW: polygon(
				[203, 370, 203, 390, 120, 390, 120, 120, 380, 120, 380, 390, 297, 390, 297, 370],
				{
					open: true,
					fill: 0,
					width: 2,
					tone: 'muted'
				}
			),
			pBat: rect(220, 108, 60, 24, { fill: 0.3, width: 2, tone: 'accent' }),
			pBatL: text(250, 85, 'battery', { size: 15 }),
			pHl: text(160, 200, 'hydrogen', { size: 15 }),
			pOl: text(340, 200, 'oxygen', { size: 15 })
		};
	return {
		pSun: circle(140, 130, 34, { filled: true, tone: 'accent' }),
		pR1: segment(185, 155, 245, 205, { width: 2.5, tone: 'accent' }),
		pR2: segment(160, 180, 205, 245, { width: 2.5, tone: 'accent' }),
		pR3: segment(195, 125, 270, 160, { width: 2.5, tone: 'accent' }),
		pDish: polygon([210, 300, 230, 330, 370, 330, 390, 300], { fill: 0, width: 2.5 }),
		pSolid: rect(232, 312, 136, 14, { fill: 0.6, width: 0, tone: 'muted' }),
		pL: text(300, 365, 'silver chloride in sunlight', { size: 15 })
	};
}

function threeWays(way: Way) {
	const w = WAYS[way];
	return {
		scene: {
			entities: {
				...wayPicture(way),
				facts: panel(450, 110, 330, w.lines, { size: 16, lineH: 38, highlight: 0 }),
				eq: text(600, 300, w.eq, { size: 22, tone: 'result' })
			}
		},
		metrics: { type: 'decomposition', count: '1 → 2' }
	};
}

// ── Step 7: hydrogen peroxide ───────────────────────────────────────────────
function peroxide(revealed: boolean) {
	return {
		scene: {
			entities: {
				flask: glass('conical', 180, 330, {
					fill: 0.45,
					liquid: 'blue',
					liquidAlpha: 0.12,
					bubbles: 8,
					phase: 0.4,
					label: 'hydrogen peroxide'
				}),
				gas: text(180, 150, 'oxygen bubbles', { size: 16 }),
				line: text(
					530,
					110,
					revealed ? '$\\ce{2H2O2 -> 2H2O + O2}$' : 'H₂O₂ → H₂O + O₂: not balanced',
					{ size: 24, tone: revealed ? 'result' : 'error' }
				),
				counts: table(
					410,
					160,
					[
						['', 'Left', 'Right'],
						['H', revealed ? '4' : '2', revealed ? '4' : '2'],
						['O', revealed ? '4' : '2', revealed ? '4' : '3']
					],
					{
						colW: [70, 80, 80],
						size: 18,
						...(revealed ? {} : { highlightRow: 2, tone: 'error' as const })
					}
				)
			}
		},
		metrics: { type: 'decomposition', count: revealed ? '1 → 2' : '1 → 2' }
	};
}

const lesson: LessonInput = {
	id: 'combination-and-decomposition',
	title: 'Combination and decomposition',
	summary:
		'Chuna for whitewash is made in two steps: heat breaks limestone apart, and water joins up with what is left. Learn to spot reactions that join and reactions that split.',
	level: 'beginner',
	minutes: 8,
	version: 1,
	requires: ['balancing-equations'],
	metrics: [
		{ key: 'type', label: 'Reaction type' },
		{ key: 'count', label: 'Reactants → products' }
	],
	goals: [
		{ text: 'Recognise a combination reaction: many substances make one', step: 2 },
		{ text: 'Recognise a decomposition reaction: one substance makes many', step: 3 },
		{ text: 'Explain why decompositions usually need energy put in', step: 4 },
		{ text: 'Sort reactions by counting the substances on each side', step: 5 },
		{ text: 'Name heat, electricity and light as ways to split a compound', step: 6 }
	],
	steps: [
		{
			short: 'Chuna for whitewash',
			chapter: 'problem',
			title: 'Where does chuna come from?',
			body: [
				'Before Diwali, many homes are whitewashed with chuna, slaked lime. Painters make it by pouring water onto lumps of quicklime, which hisses and gets very hot.',
				'Quicklime itself is made by heating limestone in a kiln. Two reactions, one after the other. In one, things <b>join up</b>. In the other, something <b>breaks apart</b>. Which is which?'
			],
			callout: {
				kind: 'tip',
				text: 'Quicklime burns skin and eyes, especially when water is added. Painters wear gloves and goggles, and children should only watch.'
			},
			changes: [
				'+ limestone, quicklime and slaked lime',
				'+ heat and water arrows',
				'+ the question'
			],
			metrics: { type: '?', count: '?' },
			scene: { entities: chain('heat: ?', '+ water: ?') }
		},
		{
			short: 'Two become one',
			chapter: 'explore',
			title: 'Quicklime and water join up',
			body: [
				'Switch from before to after. The calcium oxide and the water molecule come together, and their atoms end up in <b>one new substance</b>: calcium hydroxide, slaked lime.',
				'Two reactants, one product. A reaction like this is called a <b>combination</b> reaction. In letters: $\\ce{A + B -> AB}$.'
			],
			callout: {
				kind: 'concept',
				text: 'Combination reactions are also called synthesis reactions: “synthesis” means putting together.'
			},
			changes: [
				'− the chain of cards',
				'+ quicklime and a water molecule',
				'+ toggle: before | after'
			],
			metrics: joining(false).metrics,
			interact: {
				kind: 'toggle',
				key: 'when',
				label: 'Reaction',
				value: 'before',
				options: [
					{ value: 'before', label: 'Before' },
					{ value: 'after', label: 'After' }
				]
			},
			scene: joining(false).scene,
			live: (v) => joining(String(v.when) === 'after')
		},
		{
			short: 'Heating limestone',
			chapter: 'predict',
			title: 'What does heat do to limestone?',
			body: [
				'Limestone is calcium carbonate, $\\ce{CaCO3}$. It is heated strongly in a kiln, with nothing else added. What comes out?'
			],
			revealBody: [
				'The limestone <b>breaks apart</b> into quicklime and carbon dioxide gas: $\\ce{CaCO3 ->[heat] CaO + CO2}$.',
				'One reactant, two products. This is a <b>decomposition</b> reaction: $\\ce{AB -> A + B}$. No mass is lost: 100.1 g of limestone gives 56.1 g of quicklime and 44.0 g of carbon dioxide.'
			],
			callout: {
				kind: 'warn',
				text: 'Heat is not a substance, so it is not a reactant. It is energy, written over the arrow. With nothing else added, one substance can only split up.'
			},
			changes: [
				'− the molecules',
				'+ limestone heated in a tube',
				'~ (after you answer) the equation and the masses'
			],
			metrics: { type: '?', count: '1 → ?' },
			predict: {
				question: 'Limestone is heated strongly, with nothing added. What happens?',
				choices: [
					{
						text: 'Nothing new forms: it only gets hot',
						hint: 'The white solid left behind reacts with water and gets hot; limestone doesn’t. So it is a new substance.'
					},
					{ text: 'It splits into quicklime and carbon dioxide gas', correct: true },
					{
						text: 'It joins with the heat to make a bigger compound',
						hint: 'Heat is energy, not a substance. There is nothing for the limestone to join with.'
					},
					{
						text: 'Part of it is destroyed, so it weighs less',
						hint: 'It does weigh less, but nothing is destroyed: a gas escapes into the air.'
					}
				]
			},
			scene: { entities: heating(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: heating(true) },
							metrics: { type: 'decomposition', count: '1 → 2' }
						}
					: {}
		},
		{
			short: 'Opposites',
			chapter: 'derive',
			title: 'Why splitting needs energy',
			body: [
				'Hydrogen burns in oxygen to make water and gives out energy as heat and light. Run it backwards and water splits into hydrogen and oxygen. The <b>same atoms</b>, in the opposite direction.',
				'Energy can’t be made or destroyed. So the energy given out when the atoms join is exactly the energy you must <b>put back in</b> to split them. That is why most decompositions need heat, electricity or light.'
			],
			callout: {
				kind: 'insight',
				text: 'Most combinations give out energy, so most decompositions take energy in. Count the substances to name the type: many → one is combination, one → many is decomposition.'
			},
			changes: [
				'− tube and burner',
				'+ combination panel',
				'+ decomposition panel',
				'+ the energy rule'
			],
			metrics: { type: 'combination ⇄ decomposition', count: '2 → 1, 1 → 2' },
			scene: {
				entities: {
					comb: panel(
						40,
						70,
						340,
						['many → one', '$\\ce{A + B -> AB}$', '$\\ce{2H2 + O2 -> 2H2O}$', 'gives out energy'],
						{ title: 'Combination', size: 18, lineH: 42, highlight: 3 }
					),
					dec: panel(
						420,
						70,
						340,
						[
							'one → many',
							'$\\ce{AB -> A + B}$',
							'$\\ce{2H2O -> 2H2 + O2}$',
							'needs energy put in'
						],
						{ title: 'Decomposition', size: 18, lineH: 42, highlight: 3 }
					),
					rule: text(400, 340, 'Same atoms, opposite direction', { size: 20 }),
					rule2: text(400, 385, 'energy out when joining = energy in to split', {
						size: 20,
						tone: 'result'
					})
				}
			}
		},
		{
			short: 'Sort the reactions',
			chapter: 'explore',
			title: 'Which of these are decompositions?',
			body: [
				'Tap every reaction where <b>one substance</b> splits into two or more. Count the substances on each side of the arrow; the numbers in front don’t matter.'
			],
			revealBody: [
				'Water, silver chloride and copper carbonate each break apart: one reactant, two products. The other three are combinations: two reactants, one product.'
			],
			callout: {
				kind: 'tip',
				text: 'The 2 in $\\ce{2H2O}$ counts molecules of one substance. It is still one reactant.'
			},
			changes: [
				'− the two panels',
				'+ six reactions to sort',
				'~ (after you answer) the three decompositions turn green'
			],
			metrics: sorting([], false).metrics,
			interact: {
				kind: 'tap',
				key: 'picked',
				label: 'Tap every decomposition',
				targets: SORT.map((r) => `k_${r.id}`),
				mode: 'many',
				answer: ['k_water', 'k_agcl', 'k_cuco3'],
				hints: [
					{ targets: ['k_c'], text: 'Carbon and oxygen join into one product: a combination.' },
					{
						targets: ['k_mg'],
						text: 'Two reactants, one product. The 2s count particles, not substances.'
					},
					{ targets: ['k_nh3'], text: 'Nitrogen and hydrogen join into ammonia: a combination.' }
				]
			},
			scene: sorting([], false).scene,
			live: (v) =>
				sorting(
					tapped(v.picked).map((t) => t.replace(/^k_/, '')),
					Boolean(v.revealed)
				)
		},
		{
			short: 'Three ways to split',
			chapter: 'explore',
			title: 'Heat, electricity or light',
			body: [
				'A decomposition needs energy, and it can come in three forms. Switch between them.',
				'Heat splits copper carbonate. An <b>electric current</b> splits water into hydrogen and oxygen. <b>Light</b> splits silver chloride, which is how old black-and-white photographs were made.'
			],
			callout: {
				kind: 'insight',
				text: 'In the water cell, twice as much hydrogen collects as oxygen: the 2 in $\\ce{2H2}$ and the 1 in $\\ce{O2}$, seen as gas.'
			},
			changes: [
				'− the six cards',
				'+ the picture for each energy',
				'+ panel and equation',
				'+ toggle: heat | electricity | light'
			],
			metrics: threeWays('heat').metrics,
			interact: {
				kind: 'toggle',
				key: 'way',
				label: 'Energy',
				value: 'heat',
				options: [
					{ value: 'heat', label: 'Heat' },
					{ value: 'electricity', label: 'Electricity' },
					{ value: 'light', label: 'Light' }
				]
			},
			scene: threeWays('heat').scene,
			live: (v) => {
				const w = String(v.way ?? 'heat');
				return threeWays((w in WAYS ? w : 'heat') as Way);
			}
		},
		{
			short: 'Your turn',
			chapter: 'technique',
			title: 'Balance a decomposition',
			body: [
				'Hydrogen peroxide, a mild antiseptic, slowly decomposes into water and oxygen. That is why it is sold in dark bottles: light speeds it up.',
				'$\\ce{H2O2}$ → $\\ce{H2O}$ + $\\ce{O2}$ is not balanced. What smallest number goes in front of both $\\ce{H2O2}$ and $\\ce{H2O}$?'
			],
			callout: {
				kind: 'tip',
				text: 'Leave the element on its own, $\\ce{O2}$, until last, and count again at the end.'
			},
			changes: [
				'− picture and panel',
				'+ fizzing hydrogen peroxide',
				'+ atom count table',
				'~ (after you answer) the balanced equation'
			],
			metrics: peroxide(false).metrics,
			interact: {
				kind: 'input',
				prompt: 'Number in front of H₂O₂ and H₂O',
				answer: 2,
				hints: [
					{ values: [1], text: 'With 1, oxygen is 2 on the left and 3 on the right.' },
					{ values: [4], text: '4 balances too, but it is not the smallest. Divide by 2.' }
				],
				otherHint: 'Try 2: then each side has 4 hydrogen and 4 oxygen atoms.'
			},
			scene: peroxide(false).scene,
			live: ({ revealed }) => peroxide(Boolean(revealed))
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Combination</b>: two or more substances join into one, $\\ce{A + B -> AB}$.</li><li><b>Decomposition</b>: one substance splits into two or more, $\\ce{AB -> A + B}$.</li><li>Count substances, not coefficients, to tell them apart.</li><li>A decomposition is a combination run backwards, so it needs the energy back: heat, electricity or light.</li><li>Chuna: heat splits limestone into quicklime, then quicklime and water join.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: reactions where one element pushes another out of its compound and takes its place.'
			},
			changes: ['− tube and table', '+ the chuna chain, both types named'],
			metrics: { type: 'combination, decomposition', count: 'many → 1, 1 → many' },
			scene: {
				entities: {
					...chain('heat: decomposition', '+ water: combination'),
					eq1: text(400, 330, '$\\ce{CaCO3 ->[heat] CaO + CO2}$', { size: 22 }),
					eq2: text(400, 380, '$\\ce{CaO + H2O -> Ca(OH)2}$', { size: 22 })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Which of these is a decomposition reaction?',
			choices: [
				{ text: '$\\ce{C + O2 -> CO2}$' },
				{ text: '$\\ce{2HgO -> 2Hg + O2}$', correct: true },
				{ text: '$\\ce{CaO + H2O -> Ca(OH)2}$' },
				{ text: '$\\ce{2H2 + O2 -> 2H2O}$' }
			],
			explain:
				'One substance, mercury oxide, splits into two. The other three join two substances into one.'
		},
		{
			kind: 'choice',
			question: 'Magnesium burns in oxygen: $\\ce{2Mg + O2 -> 2MgO}$. What type of reaction is it?',
			choices: [
				{ text: 'Decomposition' },
				{ text: 'Combination', correct: true },
				{ text: 'Displacement' },
				{ text: 'Neither: nothing new forms' }
			],
			explain:
				'Two substances join into one product. The 2s in front count molecules, not substances.'
		},
		{
			kind: 'number',
			question:
				'Heating 50 g of limestone gives 28 g of quicklime and some carbon dioxide gas. What mass of carbon dioxide is made?',
			answer: 22,
			unit: 'g',
			explain: 'No mass is lost: $50 - 28 = 22$ g.'
		}
	]
};

export default lesson;
