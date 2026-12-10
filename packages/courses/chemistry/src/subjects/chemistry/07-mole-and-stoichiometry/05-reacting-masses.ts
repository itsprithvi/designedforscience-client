import type { Entity } from '@dfs/engine';
import { burner, glass, molecule } from '@dfs/kit-chem-2d';
import { card, panel, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/07-mole-and-stoichiometry/05-reacting-masses.md
 * The kitchen scale is built from `rect`s as in counting-by-weighing; the
 * three-step method is a row of `card`s joined by arrow `segment`s.
 *
 * Numbers (kit masses): CH₄ + 2O₂ → CO₂ + 2H₂O, M 16, 32, 44, 18;
 * 16 + 64 = 44 + 36 = 80 g; 1000 / 16 = 62.5 mol → 62.5 × 44 = 2750 g;
 * 8 g CH₄ = 0.5 mol → 1 mol H₂O = 18 g; CaCO₃ → CaO + CO₂, M 100.1, 56.1, 44.0;
 * 10⁶ / 100.1 = 9990 mol → 560 kg CaO + 440 kg CO₂.
 */

type Entities = Record<string, Entity>;

const EQ = '$\\ce{CH4 + 2O2 -> CO2 + 2H2O}$';

function scale(
	id: string,
	x0: number,
	x1: number,
	y: number,
	reading: string,
	unknown = false
): Entities {
	const cx = (x0 + x1) / 2;
	return {
		[`${id}P`]: rect(x0, y, x1 - x0, 10, { tone: 'muted', fill: 0.5 }),
		[`${id}B`]: rect(x0 + 20, y + 10, x1 - x0 - 40, 60, { tone: 'muted', fill: 0.12 }),
		[`${id}D`]: rect(cx - 55, y + 22, 110, 36, { tone: 'ink', fill: 0.06 }),
		[`${id}R`]: text(cx, y + 40, reading, {
			size: 18,
			bold: true,
			tone: unknown ? 'unknown' : 'given'
		})
	};
}

// ── Step 2: columns of molecules ───────────────────────────────────────────
type Preset = 'methane' | 'oxygen' | 'carbon-dioxide' | 'water';
const COLS: [string, Preset, number, number, number, string][] = [
	['me', 'methane', 100, 1, 90, '\\ce{CH4}'],
	['ox', 'oxygen', 250, 2, 42, '\\ce{O2}'],
	['cd', 'carbon-dioxide', 500, 1, 60, '\\ce{CO2}'],
	['wa', 'water', 650, 2, 50, '\\ce{H2O}']
];

function columnsScene(k: number) {
	const out: Entities = {
		head: text(400, 50, 'always 1 : 2 : 1 : 2', { size: 20, tone: 'result' }),
		arrow: segment(330, 240, 420, 240, { width: 3, arrow: 'end' })
	};
	COLS.forEach(([id, p, x, mult, gap, f]) => {
		const n = k * mult;
		for (let i = 0; i < n; i++)
			out[`${id}${i}`] = molecule(x, 240 + (i - (n - 1) / 2) * gap, p, {
				mode: 'ball',
				r: 13,
				spread: 0.65
			});
		out[`${id}L`] = text(x, 410, `${n} $${f}$`, { size: 18 });
	});
	return {
		scene: { entities: out },
		metrics: {
			ratio: '1 : 2 : 1 : 2',
			n: `${k} molecule${k > 1 ? 's' : ''} of $\\ce{CH4}$`,
			m: '—'
		}
	};
}

// ── Step 3: two scales ─────────────────────────────────────────────────────
function scalesScene(revealed: boolean): Entities {
	return {
		...scale('sa', 50, 330, 300, '16 g'),
		jarA: glass('jar', 190, 300, { stopper: true }),
		jarAL: text(190, 400, '16 g of methane = 1 mol', { size: 17 }),
		...scale('sb', 450, 730, 300, revealed ? '44 g' : '? g', !revealed),
		jarB: glass('jar', 590, 300, { stopper: true }),
		jarBL: text(590, 400, 'carbon dioxide made', { size: 17 }),
		burn: segment(345, 250, 435, 250, { width: 3, arrow: 'end' }),
		burnL: text(390, 225, 'burns in air', { size: 16 }),
		...(revealed
			? { note: text(400, 90, 'oxygen from the air adds mass', { size: 19, tone: 'result' }) }
			: {})
	};
}

// ── Steps 5, 6 and 8: the method as cards ──────────────────────────────────
function methodRow(
	labels: [string, string, string, string],
	arrows: [string, string, string],
	tones: ('blue' | 'result' | 'unknown')[] = ['blue', 'blue', 'blue', 'blue']
): Entities {
	const xs = [110, 300, 490, 680];
	const out: Entities = {};
	xs.forEach((x, i) => {
		out[`card${i}`] = card(x, 140, labels[i]!, { w: 150, h: 70, tone: tones[i], size: 17 });
	});
	for (let i = 0; i < 3; i++) {
		const x = (xs[i]! + xs[i + 1]!) / 2;
		out[`arr${i}`] = segment(x - 16, 140, x + 16, 140, { width: 2.5, arrow: 'end' });
		out[`arrL${i}`] = text(x, 82, arrows[i]!, { size: 16, tone: 'muted' });
	}
	return out;
}

const STEP_LABELS: Entities = {
	st0: text(205, 230, '1. mass → moles', { size: 16 }),
	st1: text(395, 230, '2. use the mole ratio', { size: 16 }),
	st2: text(585, 230, '3. moles → mass', { size: 16 })
};

function waterScene(revealed: boolean): Entities {
	return {
		eq: text(400, 40, EQ, { size: 22 }),
		...methodRow(
			[
				'8 g $\\ce{CH4}$',
				'0.5 mol $\\ce{CH4}$',
				revealed ? '1 mol $\\ce{H2O}$' : '? mol $\\ce{H2O}$',
				revealed ? '18 g $\\ce{H2O}$' : '? g $\\ce{H2O}$'
			],
			['÷ 16', '× 2 (ratio 1 : 2)', '× 18'],
			revealed ? ['blue', 'blue', 'result', 'result'] : ['blue', 'blue', 'unknown', 'unknown']
		),
		...STEP_LABELS
	};
}

const RULES = [
	'Equation numbers = mole ratio',
	'mass = moles × molar mass',
	'1. mass → moles (÷ $M$)',
	'2. moles × mole ratio',
	'3. moles → mass (× $M$)',
	'Total mass in = total mass out'
];

const lesson: LessonInput = {
	id: 'reacting-masses',
	title: 'Reacting masses from an equation',
	summary:
		'Burn 1 kg of cooking gas and you make 2.75 kg of carbon dioxide. A balanced equation and molar masses tell you exactly how much.',
	level: 'intermediate',
	minutes: 9,
	version: 1,
	requires: ['molar-mass', 'balancing-equations'],
	metrics: [
		{ key: 'ratio', label: 'Mole ratio' },
		{ key: 'n', label: 'Moles' },
		{ key: 'm', label: 'Mass' }
	],
	goals: [
		{ text: 'Read a balanced equation as a ratio of moles', step: 2 },
		{
			text: 'Turn the moles in an equation into reacting masses, and see that mass is conserved',
			step: 4
		},
		{ text: 'Use the three-step method: mass → moles → mole ratio → moles → mass', step: 5 },
		{
			text: 'Apply the method to a reaction with a 1 : 2 ratio and to a real industrial process',
			step: 7
		}
	],
	steps: [
		{
			short: 'Cooking gas',
			chapter: 'problem',
			title: 'How much carbon dioxide does a gas stove make?',
			body: [
				'Natural gas, CNG and biogas are mostly <b>methane</b>, $\\ce{CH4}$. When it burns on a stove, it reacts with oxygen from the air to make carbon dioxide and water: $\\ce{CH4 + 2O2 -> CO2 + 2H2O}$.',
				'Say a family burns 1 kg of methane. <b>What mass of carbon dioxide goes into the air?</b> The equation counts molecules; you need grams.'
			],
			callout: {
				kind: 'concept',
				text: 'The equation is balanced: 1 carbon, 4 hydrogen and 4 oxygen atoms on each side.'
			},
			changes: ['+ a burner with a blue flame', '+ the balanced equation', '+ the question'],
			metrics: { ratio: '?', n: '?', m: '?' },
			scene: {
				entities: {
					bun: burner('bunsen', 160, 380, { flame: 1, air: true }),
					bunL: text(160, 410, 'burning methane', { size: 17 }),
					eq: text(530, 110, EQ, { size: 26 }),
					q1: text(530, 230, '1 kg of methane', { size: 20 }),
					q2: text(530, 280, '→ ? kg of carbon dioxide', { size: 20, tone: 'unknown', bold: true })
				}
			}
		},
		{
			short: 'Count the molecules',
			chapter: 'explore',
			title: 'An equation is a recipe in molecules',
			body: [
				'Drag the slider to burn more methane molecules. However many you burn, each methane molecule needs <b>2 oxygen molecules</b> and makes <b>1 carbon dioxide</b> and <b>2 water</b> molecules.',
				'Scale the recipe up to $6.02 \\times 10^{23}$ times and it still holds. So the big numbers in the equation are a <b>ratio of moles</b>: 1 mol of methane reacts with 2 mol of oxygen to make 1 mol of carbon dioxide and 2 mol of water.'
			],
			callout: {
				kind: 'tip',
				text: 'The big numbers in front of formulas are called coefficients. No number means 1.'
			},
			changes: ['− burner and question', '+ four columns of molecules', '+ molecule slider'],
			metrics: columnsScene(1).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'k', label: 'Methane molecules', min: 1, max: 3, step: 1, value: 1 }]
			},
			scene: columnsScene(1).scene,
			live: (v) => columnsScene(Number(v.k))
		},
		{
			short: 'Heavier smoke?',
			chapter: 'predict',
			title: '16 g of methane burns. How much carbon dioxide?',
			body: [
				'16 g of methane is exactly 1 mol. It burns completely, and all the carbon dioxide made is collected and weighed.',
				'How does its mass compare with the 16 g of methane?'
			],
			revealBody: [
				'<b>More: 44 g.</b> 1 mol of methane makes 1 mol of carbon dioxide, and 1 mol of $\\ce{CO2}$ has a mass of 44 g. The extra mass is oxygen from the air: each carbon atom picks up two oxygen atoms. Nothing was destroyed.'
			],
			callout: {
				kind: 'insight',
				text: 'That is why burning fuel adds so much carbon dioxide to the air: every kilogram of methane burned makes almost three kilograms of it.'
			},
			changes: [
				'− molecule columns and slider',
				'+ two scales with gas jars',
				'~ (after you answer) the carbon dioxide’s mass appears'
			],
			metrics: { ratio: '1 $\\ce{CH4}$ : 1 $\\ce{CO2}$', n: '1 mol', m: '?' },
			predict: {
				question: 'The carbon dioxide made has a mass of…',
				choices: [
					{
						text: 'less than 16 g: some mass is burnt away',
						hint: 'Burning never destroys atoms. Every carbon atom from the methane ends up in a $\\ce{CO2}$ molecule.'
					},
					{
						text: 'exactly 16 g: mass is conserved',
						hint: 'Mass is conserved for the whole reaction, oxygen included. Each carbon atom also picks up two oxygen atoms from the air.'
					},
					{ text: 'more than 16 g', correct: true }
				]
			},
			scene: { entities: scalesScene(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: scalesScene(true) },
							metrics: { ratio: '1 $\\ce{CH4}$ : 1 $\\ce{CO2}$', n: '1 mol', m: '44 g' }
						}
					: {}
		},
		{
			short: 'Moles to masses',
			chapter: 'derive',
			title: 'Turn every mole into grams',
			body: [
				'Multiply each number of moles by its molar mass: <b>mass = moles × molar mass</b>. 1 mol of methane is 16 g; 2 mol of oxygen is $2 \\times 32 = 64$ g; 1 mol of carbon dioxide is 44 g; 2 mol of water is $2 \\times 18 = 36$ g.',
				'Now add up. In: $16 + 64 = 80$ g. Out: $44 + 36 = 80$ g. <b>The total mass is conserved</b>, as it must be when atoms are only rearranged. But no single substance keeps its mass.'
			],
			callout: {
				kind: 'tip',
				text: 'This table is a check on any equation: if the masses in and out don’t match, the equation isn’t balanced.'
			},
			changes: [
				'− the scales',
				'+ the equation',
				'+ table of moles, molar masses and masses',
				'+ in = out check'
			],
			metrics: { ratio: '1 : 2 : 1 : 2', n: '1 mol of $\\ce{CH4}$', m: '44 g of $\\ce{CO2}$' },
			scene: {
				entities: {
					eq: text(400, 70, EQ, { size: 26 }),
					tab: table(
						40,
						110,
						[
							['', '$\\ce{CH4}$', '$\\ce{O2}$', '$\\ce{CO2}$', '$\\ce{H2O}$'],
							['moles', '1', '2', '1', '2'],
							['$M$ (g/mol)', '16.0', '32.0', '44.0', '18.0'],
							['mass (g)', '16', '64', '44', '36']
						],
						{ colW: [150, 140, 140, 140, 140], rowH: 40, header: true, size: 17, highlightRow: 3 }
					),
					check: panel(160, 300, 480, ['in: 16 + 64 = 80 g', 'out: 44 + 36 = 80 g'], {
						size: 18,
						highlight: 1
					})
				}
			}
		},
		{
			short: 'The three steps',
			chapter: 'technique',
			title: '1 kg of methane, step by step',
			body: [
				'Every reacting-mass question takes three steps. <b>1.</b> Turn the mass you know into moles: $1000 \\div 16 = 62.5$ mol of methane. <b>2.</b> Use the mole ratio from the equation: 1 : 1, so 62.5 mol of carbon dioxide.',
				'<b>3.</b> Turn moles back into mass: $62.5 \\times 44 = 2750$ g. Burning 1 kg of methane makes <b>2.75 kg</b> of carbon dioxide.'
			],
			callout: {
				kind: 'warn',
				text: 'The equation’s numbers are a mole ratio, never a mass ratio. 1 g of methane does not make 1 g of carbon dioxide; go through moles every time.'
			},
			changes: [
				'− the equation table',
				'+ four cards: mass → moles → moles → mass',
				'+ the answer to step 1'
			],
			metrics: {
				ratio: '1 $\\ce{CH4}$ : 1 $\\ce{CO2}$',
				n: '62.5 mol',
				m: '2750 g of $\\ce{CO2}$'
			},
			scene: {
				entities: {
					...methodRow(
						[
							'1000 g $\\ce{CH4}$',
							'62.5 mol $\\ce{CH4}$',
							'62.5 mol $\\ce{CO2}$',
							'2750 g $\\ce{CO2}$'
						],
						['÷ 16', '× 1 (ratio 1 : 1)', '× 44']
					),
					...STEP_LABELS,
					ans: text(400, 320, '1 kg of methane → 2.75 kg of carbon dioxide', {
						size: 20,
						tone: 'result',
						bold: true
					})
				}
			}
		},
		{
			short: 'Water from methane',
			chapter: 'technique',
			title: 'What mass of water from 8 g of methane?',
			body: [
				'Now find the mass of water made when 8 g of methane burns. Look at the equation: <b>1 mol of methane makes 2 mol of water</b>.',
				'What mass of water is made, in grams?'
			],
			revealBody: [
				'<b>18 g.</b> $8 \\div 16 = 0.5$ mol of methane. The ratio is 1 : 2, so $0.5 \\times 2 = 1$ mol of water. $1 \\times 18 = 18$ g.'
			],
			callout: {
				kind: 'tip',
				text: 'Write the mole ratio as a fraction you multiply by: moles of water = moles of methane × $\\frac{2}{1}$.'
			},
			changes: [
				'~ the four cards: 8 g of methane to water',
				'~ arrow labels',
				'~ (after you answer) the water cards fill in'
			],
			metrics: { ratio: '1 $\\ce{CH4}$ : 2 $\\ce{H2O}$', n: '0.5 mol', m: '?' },
			interact: {
				kind: 'input',
				prompt: 'Mass of water: … g',
				answer: 18,
				tolerance: 0.2,
				hints: [
					{
						values: [9],
						text: 'You used a 1 : 1 ratio. The equation makes 2 water molecules for each methane.'
					},
					{ values: [8], text: 'Masses don’t carry over. Turn 8 g into moles first.' },
					{ values: [36], text: '36 g comes from 1 mol of methane. 8 g is only half a mole.' }
				],
				otherHint:
					'8 g ÷ 16 g/mol gives moles of methane. Double it for water, then multiply by 18.'
			},
			scene: { entities: waterScene(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: waterScene(true) },
							metrics: {
								ratio: '1 $\\ce{CH4}$ : 2 $\\ce{H2O}$',
								n: '0.5 mol',
								m: '18 g of $\\ce{H2O}$'
							}
						}
					: {}
		},
		{
			short: 'Making chuna',
			chapter: 'insight',
			title: 'Quicklime from limestone',
			body: [
				'Heating limestone, $\\ce{CaCO3}$, breaks it into <b>quicklime</b>, $\\ce{CaO}$, and carbon dioxide. Lime kilns do this by the tonne; quicklime with water makes the slaked lime (chuna) used for whitewash and mortar.',
				'From 1 tonne of limestone the method gives <b>560 kg of quicklime</b>. The other 440 kg leaves as carbon dioxide gas, which is why the solid gets lighter.'
			],
			callout: {
				kind: 'tip',
				text: 'In class this is shown with one small marble chip, goggles on, heated strongly in a Bunsen flame. Quicklime gets very hot with water and harms skin, so it is never touched with bare hands.'
			},
			changes: [
				'− the cards and equation',
				'+ heated limestone',
				'+ the limestone equation',
				'+ tonne-scale working'
			],
			metrics: {
				ratio: '1 $\\ce{CaCO3}$ : 1 $\\ce{CaO}$',
				n: '9990 mol',
				m: '560 kg of $\\ce{CaO}$'
			},
			scene: {
				entities: {
					tube: glass('tube', 150, 262, { solid: 0.35, solidColor: '#cfc8b8' }),
					bun: burner('bunsen', 150, 400, { flame: 0.8, air: true }),
					tubeL: text(150, 422, 'limestone, heated strongly', { size: 16 }),
					eq: text(555, 80, '$\\ce{CaCO3 -> CaO + CO2}$', { size: 24 }),
					work: panel(
						340,
						130,
						430,
						[
							'$n = 1\\,000\\,000 \\div 100.1 = 9990$ mol',
							'ratio 1 : 1 : 1',
							'$\\ce{CaO}$: $9990 \\times 56.1$ = 560 kg',
							'$\\ce{CO2}$: $9990 \\times 44.0$ = 440 kg',
							'check: 560 + 440 = 1000 kg'
						],
						{ title: '1 tonne of limestone', size: 17, highlight: 2 }
					)
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A balanced equation is a <b>ratio of moles</b>: $\\ce{CH4 + 2O2 -> CO2 + 2H2O}$ means 1 mol : 2 mol : 1 mol : 2 mol.</li><li>Multiply moles by molar masses to get <b>reacting masses</b>: 16 g + 64 g → 44 g + 36 g.</li><li>Total mass is conserved, but a product can be heavier than the reactant it came from.</li><li>Method: <b>mass → moles → mole ratio → moles → mass</b>.</li><li>Never use the equation’s numbers as a mass ratio.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: what if you don’t mix reactants in the exact ratio? One runs out first, and it decides how much you make.'
			},
			changes: ['− limestone and working', '+ the method as a column of cards', '+ recap card'],
			metrics: { ratio: '1 : 2 : 1 : 2', n: '62.5 mol', m: '2750 g of $\\ce{CO2}$' },
			scene: {
				entities: (() => {
					const labels = [
						'1000 g $\\ce{CH4}$',
						'62.5 mol $\\ce{CH4}$',
						'62.5 mol $\\ce{CO2}$',
						'2750 g $\\ce{CO2}$'
					];
					const arrows = ['÷ $M$', '× ratio', '× $M$'];
					const out: Entities = {};
					labels.forEach((l, i) => {
						out[`card${i}`] = card(150, 90 + i * 80, l, { w: 170, h: 54, tone: 'blue', size: 17 });
					});
					arrows.forEach((a, i) => {
						const y = 130 + i * 80;
						out[`arr${i}`] = segment(150, y - 10, 150, y + 10, { width: 2.5, arrow: 'end' });
						out[`arrL${i}`] = text(250, y, a, { size: 16, anchor: 'start', tone: 'muted' });
					});
					out.rules = panel(420, 60, 355, RULES, { title: 'Rules', size: 16 });
					return out;
				})()
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'$\\ce{2H2 + O2 -> 2H2O}$. What mass of water is made from 4 g of hydrogen gas? (H = 1, O = 16)',
			answer: 36,
			tolerance: 0.5,
			unit: 'g',
			explain:
				'$4 \\div 2 = 2$ mol $\\ce{H2}$, which makes 2 mol $\\ce{H2O}$: $2 \\times 18 = 36$ g.'
		},
		{
			kind: 'choice',
			question:
				'$\\ce{CH4 + 2O2 -> CO2 + 2H2O}$. Burning 8 g of methane makes how much carbon dioxide?',
			choices: [
				{ text: '8 g' },
				{ text: '22 g', correct: true },
				{ text: '44 g' },
				{ text: '16 g' }
			],
			explain:
				'8 g is 0.5 mol of $\\ce{CH4}$ (M = 16), which makes 0.5 mol of $\\ce{CO2}$: $0.5 \\times 44 = 22$ g.'
		},
		{
			kind: 'choice',
			question:
				'A student reads $\\ce{2H2 + O2 -> 2H2O}$ as “2 g of hydrogen reacts with 1 g of oxygen”. What is the correct reading?',
			choices: [
				{ text: 'That is correct' },
				{ text: '2 g of hydrogen reacts with 2 g of oxygen' },
				{ text: '2 mol of hydrogen (4 g) reacts with 1 mol of oxygen (32 g)', correct: true }
			],
			explain:
				'The numbers in an equation count moles, not grams; multiply by molar masses to get masses.'
		}
	]
};

export default lesson;
