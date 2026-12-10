import type { Entity } from '@dfs/engine';
import { burner, glass, molecule } from '@dfs/kit-chem-2d';
import { card, panel, polygon, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/07-mole-and-stoichiometry/06-limiting-reagent.md
 * The kitchen scales are built from `rect`s as in reacting-masses; powder
 * piles are `polygon`s; the before/after mass bars are `rect`s.
 *
 * Numbers (kit masses): Fe + S → FeS, M 55.8, 32.1, 87.9. 5.58 g of each:
 * 0.100 mol Fe, 0.174 mol S → iron limits; FeS 8.79 g; S used 3.21 g,
 * left 2.37 g; 8.79 + 2.37 = 11.16 g. 2H₂ + O₂ → 2H₂O with 6 H₂ and k O₂:
 * water = min(6, 2k). 4 g H₂ (2 mol) + 16 g O₂ (0.5 mol): batches 1 and 0.5,
 * oxygen limits → 1 mol = 18 g water, 2 g H₂ left.
 */

type Entities = Record<string, Entity>;

const EQ = '$\\ce{Fe + S -> FeS}$';

function scale(id: string, x0: number, x1: number, y: number, reading: string): Entities {
	const cx = (x0 + x1) / 2;
	return {
		[`${id}P`]: rect(x0, y, x1 - x0, 10, { tone: 'muted', fill: 0.5 }),
		[`${id}B`]: rect(x0 + 20, y + 10, x1 - x0 - 40, 60, { tone: 'muted', fill: 0.12 }),
		[`${id}D`]: rect(cx - 55, y + 22, 110, 36, { tone: 'ink', fill: 0.06 }),
		[`${id}R`]: text(cx, y + 40, reading, { size: 18, bold: true, tone: 'given' })
	};
}

const pile = (cx: number, y: number, tone: 'muted' | 'given') =>
	polygon([cx - 75, y, cx - 45, y - 28, cx, y - 40, cx + 45, y - 28, cx + 75, y], {
		tone,
		fill: 0.7
	});

// ── Step 2: hydrogen + oxygen molecules ────────────────────────────────────
function column(
	out: Entities,
	id: string,
	x: number,
	n: number,
	p: 'hydrogen' | 'oxygen' | 'water'
) {
	for (let i = 0; i < n; i++)
		out[`${id}${i}`] = molecule(x, 240 + (i - (n - 1) / 2) * 50, p, {
			mode: 'ball',
			r: 13,
			spread: 0.65
		});
}

function gasState(k: number) {
	const w = Math.min(6, 2 * k);
	const hLeft = 6 - w;
	const oLeft = k - w / 2;
	const lim = k < 3 ? 'oxygen' : k > 3 ? 'hydrogen' : 'neither: exact ratio';
	const left = hLeft ? `${hLeft} $\\ce{H2}$` : oLeft ? `${oLeft} $\\ce{O2}$` : 'nothing';
	return { w, hLeft, oLeft, lim, left };
}

function gasScene(k: number) {
	const s = gasState(k);
	const out: Entities = {
		head: text(400, 45, 'recipe: 2 $\\ce{H2}$ + 1 $\\ce{O2}$ → 2 $\\ce{H2O}$', { size: 20 }),
		arrow: segment(330, 240, 420, 240, { width: 3, arrow: 'end' })
	};
	column(out, 'h', 100, 6, 'hydrogen');
	column(out, 'o', 230, k, 'oxygen');
	// water forms in pairs: one row of two per oxygen molecule used
	const rows = s.w / 2;
	for (let i = 0; i < s.w; i++)
		out[`w${i}`] = molecule(
			i % 2 ? 560 : 480,
			240 + (Math.floor(i / 2) - (rows - 1) / 2) * 80,
			'water',
			{ mode: 'ball', r: 13, spread: 0.65 }
		);
	if (s.hLeft) column(out, 'lh', 680, s.hLeft, 'hydrogen');
	if (s.oLeft) column(out, 'lo', 680, s.oLeft, 'oxygen');
	out.hL = text(100, 410, '6 $\\ce{H2}$', { size: 18 });
	out.oL = text(230, 410, `${k} $\\ce{O2}$`, { size: 18 });
	out.wL = text(520, 410, `${s.w} $\\ce{H2O}$ made`, { size: 18, tone: 'result' });
	out.lL = text(680, 410, `left: ${s.left}`, { size: 18, tone: 'muted' });
	return {
		scene: { entities: out },
		metrics: {
			lim: s.lim,
			prod: `${s.w} molecules of water`,
			left: s.left
		}
	};
}

// ── Step 3: two scales ─────────────────────────────────────────────────────
function scalesScene(revealed: boolean): Entities {
	return {
		eq: text(400, 60, EQ, { size: 24 }),
		...scale('sa', 50, 330, 300, '5.58 g'),
		pileA: pile(190, 300, 'muted'),
		pileAL: text(190, 400, 'iron filings', { size: 17 }),
		...scale('sb', 450, 730, 300, '5.58 g'),
		pileB: pile(590, 300, 'given'),
		pileBL: text(590, 400, 'sulfur powder', { size: 17 }),
		...(revealed
			? {
					molA: text(190, 210, '0.100 mol', { size: 20, tone: 'result' }),
					molB: text(590, 210, '0.174 mol', { size: 20, tone: 'result' }),
					note: text(400, 125, 'iron runs out first', { size: 20, tone: 'result' })
				}
			: {})
	};
}

// ── Step 4: batch tables ───────────────────────────────────────────────────
const batchScene: Entities = {
	tabG: table(
		40,
		90,
		[
			['', '$\\ce{H2}$', '$\\ce{O2}$'],
			['you have', '6', '2'],
			['recipe needs', '2', '1'],
			['batches', '3', '2']
		],
		{ colW: [150, 100, 100], rowH: 40, header: true, size: 17, highlightRow: 3 }
	),
	tabF: table(
		410,
		90,
		[
			['', 'Fe', 'S'],
			['you have (mol)', '0.100', '0.174'],
			['recipe needs', '1', '1'],
			['batches', '0.100', '0.174']
		],
		{ colW: [150, 100, 100], rowH: 40, header: true, size: 17, highlightRow: 3 }
	),
	capG: text(215, 275, '6 hydrogen and 2 oxygen molecules', { size: 16, tone: 'muted' }),
	capF: text(585, 275, '5.58 g of each', { size: 16, tone: 'muted' }),
	rule: panel(
		160,
		310,
		480,
		['batches = moles ÷ number in the equation', 'fewest batches = limiting reagent'],
		{ size: 18, highlight: 1 }
	)
};

// ── Step 5: before / after bars ────────────────────────────────────────────
const G = 54; // scene units per gram
function bars(): Entities {
	const x0 = 100;
	const seg = (
		id: string,
		x: number,
		y: number,
		g: number,
		tone: 'muted' | 'given' | 'blue',
		l: string
	) => ({
		[id]: rect(x, y, g * G, 50, { tone, fill: 0.45 }),
		[`${id}L`]: text(x + (g * G) / 2, y + 25, l, { size: 16 })
	});
	return {
		befL: text(60, 95, 'before', { size: 16, tone: 'muted' }),
		...seg('bFe', x0, 70, 5.58, 'muted', 'iron 5.58 g'),
		...seg('bS', x0 + 5.58 * G, 70, 5.58, 'given', 'sulfur 5.58 g'),
		aftL: text(60, 175, 'after', { size: 16, tone: 'muted' }),
		...seg('aFeS', x0, 150, 8.79, 'blue', 'iron sulfide 8.79 g'),
		...seg('aS', x0 + 8.79 * G, 150, 2.37, 'given', 'S 2.37 g')
	};
}

// ── Step 6: hydrogen and oxygen by mass ────────────────────────────────────
function waterScene(revealed: boolean): Entities {
	return {
		eq: text(400, 50, '$\\ce{2H2 + O2 -> 2H2O}$', { size: 24 }),
		tabW: table(
			170,
			90,
			[
				['', '$\\ce{H2}$', '$\\ce{O2}$'],
				['mass', '4 g', '16 g'],
				['$M$ (g/mol)', '2.0', '32.0'],
				['moles', '2', '0.5'],
				['batches', '2 ÷ 2 = 1', '0.5 ÷ 1 = 0.5']
			],
			{ colW: [170, 140, 150], rowH: 38, header: true, size: 17, highlightRow: 4 }
		),
		...(revealed
			? {
					work: panel(
						160,
						300,
						480,
						[
							'oxygen limits: 0.5 batch',
							'water: 0.5 × 2 = 1 mol = 18 g',
							'hydrogen left: 1 mol = 2 g'
						],
						{ size: 18, highlight: 1 }
					)
				}
			: {})
	};
}

const RULES = [
	'One reactant runs out first',
	'batches = moles ÷ equation number',
	'Fewest batches: limiting reagent',
	'Product comes from the limiting',
	'The excess is left over',
	'Equal masses ≠ equal moles'
];

const lesson: LessonInput = {
	id: 'limiting-reagent',
	title: 'The limiting reagent: running out first',
	summary:
		'Mix equal masses of iron and sulfur and some sulfur is always left over. The reactant that runs out first decides how much you make.',
	level: 'intermediate',
	minutes: 9,
	version: 1,
	requires: ['reacting-masses'],
	metrics: [
		{ key: 'lim', label: 'Limiting' },
		{ key: 'prod', label: 'Product' },
		{ key: 'left', label: 'Left over' }
	],
	goals: [
		{ text: 'See that the reactant that runs out first stops the reaction', step: 2 },
		{ text: 'Find the limiting reagent by dividing moles by the equation’s numbers', step: 4 },
		{ text: 'Work out the mass of product and the mass of reactant left over', step: 5 },
		{ text: 'Explain why one reactant is often added in excess on purpose', step: 7 }
	],
	steps: [
		{
			short: 'Iron and sulfur',
			chapter: 'problem',
			title: 'Equal masses of iron and sulfur: what is left?',
			body: [
				'A teacher weighs out <b>5.58 g of iron filings</b> and <b>5.58 g of sulfur powder</b>, mixes them in a test tube and heats it. The mixture glows and turns into black iron sulfide: $\\ce{Fe + S -> FeS}$.',
				'The equation says 1 iron atom joins 1 sulfur atom. Equal masses went in. <b>Does everything react, or is something left over?</b>'
			],
			callout: {
				kind: 'tip',
				text: 'This is a teacher demonstration in a fume cupboard, with goggles on: hot sulfur can give off a choking gas, so only small amounts are used.'
			},
			changes: ['+ heated test tube', '+ the equation', '+ the question'],
			metrics: { lim: '?', prod: '?', left: '?' },
			scene: {
				entities: {
					tube: glass('tube', 150, 262, { solid: 0.35, solidColor: '#9a9070' }),
					bun: burner('bunsen', 150, 400, { flame: 0.8, air: true }),
					tubeL: text(150, 422, 'iron + sulfur, heated', { size: 16 }),
					eq: text(540, 80, EQ, { size: 26 }),
					q1: text(540, 160, '5.58 g of iron', { size: 20 }),
					q2: text(540, 205, '5.58 g of sulfur', { size: 20 }),
					q3: text(540, 270, '→ ? g of iron sulfide', { size: 20, tone: 'unknown', bold: true }),
					q4: text(540, 315, '? g of something left over', {
						size: 20,
						tone: 'unknown',
						bold: true
					})
				}
			}
		},
		{
			short: 'Run out of oxygen',
			chapter: 'explore',
			title: 'Six hydrogen molecules and some oxygen',
			body: [
				'Drag the slider to change how many oxygen molecules meet the 6 hydrogen molecules. Each pair of hydrogen molecules needs <b>one</b> oxygen molecule to make 2 water molecules.',
				'With 1 or 2 oxygen molecules, the oxygen runs out and hydrogen is left over. With 4 or more, the hydrogen runs out first. The one that runs out first is the <b>limiting reagent</b>; the other is <b>in excess</b>.'
			],
			callout: {
				kind: 'concept',
				text: '“Reagent” means a substance used in a reaction. The limiting reagent limits, or caps, how much product you can make.'
			},
			changes: [
				'− burner and question',
				'+ columns of hydrogen, oxygen, water and leftovers',
				'+ oxygen slider'
			],
			metrics: gasScene(1).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'k', label: 'Oxygen molecules', min: 1, max: 6, step: 1, value: 1 }]
			},
			scene: gasScene(1).scene,
			live: (v) => gasScene(Number(v.k))
		},
		{
			short: 'Equal masses',
			chapter: 'predict',
			title: 'Which runs out first, iron or sulfur?',
			body: [
				'Iron atoms and sulfur atoms join one to one. You have the same mass of each: 5.58 g.',
				'Which one runs out first?'
			],
			revealBody: [
				'<b>Iron runs out first.</b> Iron atoms are heavier ($A_r$ 55.8 against 32.1), so 5.58 g holds fewer of them: $5.58 \\div 55.8 = 0.100$ mol of iron, but $5.58 \\div 32.1 = 0.174$ mol of sulfur. Iron is the limiting reagent; sulfur is in excess.'
			],
			callout: {
				kind: 'insight',
				text: 'Equal masses almost never mean equal numbers of atoms. Always compare moles.'
			},
			changes: [
				'− molecule columns and slider',
				'+ two scales with iron and sulfur',
				'~ (after you answer) the moles of each appear'
			],
			metrics: { lim: '?', prod: '?', left: '?' },
			predict: {
				question: 'With 5.58 g of each, the one that runs out first is…',
				choices: [
					{
						text: 'neither: equal masses react exactly',
						hint: 'Equal masses are not equal numbers of atoms. Turn each mass into moles.'
					},
					{
						text: 'sulfur',
						hint: 'Sulfur atoms are lighter, so 5.58 g of sulfur holds more atoms than 5.58 g of iron.'
					},
					{ text: 'iron', correct: true }
				]
			},
			scene: { entities: scalesScene(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: scalesScene(true) },
							metrics: { lim: 'iron', prod: '?', left: 'sulfur' }
						}
					: {}
		},
		{
			short: 'Count the batches',
			chapter: 'derive',
			title: 'Divide by the recipe to find the limit',
			body: [
				'Think of the equation as a recipe. One <b>batch</b> of $\\ce{2H2 + O2 -> 2H2O}$ uses 2 hydrogen and 1 oxygen. With 6 hydrogen you could run $6 \\div 2 = 3$ batches; with 2 oxygen only $2 \\div 1 = 2$. The reaction stops after 2 batches, when the oxygen is gone.',
				'So: <b>divide the moles of each reactant by its number in the equation</b>. The smallest answer is the limiting reagent. For iron and sulfur the recipe is 1 : 1, so 0.100 against 0.174: iron.'
			],
			callout: {
				kind: 'warn',
				text: 'The limiting reagent is not always the one with fewer moles. 2 mol of hydrogen with 1.5 mol of oxygen: hydrogen gives $2 \\div 2 = 1$ batch, oxygen $1.5 \\div 1 = 1.5$. Hydrogen runs out first, though there is more of it.'
			},
			changes: ['− the scales', '+ batch tables for both examples', '+ the rule'],
			metrics: { lim: 'iron', prod: '?', left: 'sulfur' },
			scene: { entities: batchScene }
		},
		{
			short: 'How much product?',
			chapter: 'technique',
			title: 'Iron sulfide made, sulfur left over',
			body: [
				'The limiting reagent sets everything. 0.100 mol of iron makes 0.100 mol of iron sulfide ($M = 87.9$ g/mol): <b>8.79 g</b>. It uses up only 0.100 mol of sulfur, 3.21 g.',
				'So <b>2.37 g of sulfur is left over</b>, unreacted. The bars show mass is still conserved: 11.16 g went in, and 8.79 g + 2.37 g comes out.'
			],
			callout: {
				kind: 'tip',
				text: 'Always work out the product from the limiting reagent. Using the excess reagent gives an amount you can never make.'
			},
			changes: ['− batch tables', '+ before and after bars', '+ working for product and leftover'],
			metrics: { lim: 'iron', prod: '8.79 g of $\\ce{FeS}$', left: '2.37 g of sulfur' },
			scene: {
				entities: {
					...bars(),
					work: panel(
						130,
						230,
						540,
						[
							'limiting: 0.100 mol of iron',
							'$\\ce{FeS}$ made: $0.100 \\times 87.9$ = 8.79 g',
							'sulfur used: $0.100 \\times 32.1$ = 3.21 g',
							'sulfur left: 5.58 − 3.21 = 2.37 g',
							'check: 8.79 + 2.37 = 11.16 g'
						],
						{ size: 17, highlight: 1 }
					)
				}
			}
		},
		{
			short: 'Water from gases',
			chapter: 'technique',
			title: '4 g of hydrogen and 16 g of oxygen',
			body: [
				'4 g of hydrogen and 16 g of oxygen are mixed and burned. The table turns both masses into moles and batches.',
				'What mass of water is made, in grams?'
			],
			revealBody: [
				'<b>18 g.</b> Oxygen allows only 0.5 batch, so it is the limiting reagent. 0.5 mol of $\\ce{O2}$ makes $0.5 \\times 2 = 1$ mol of water, 18 g. 1 mol of hydrogen (2 g) is left over: $18 + 2 = 20$ g, the mass you started with.'
			],
			callout: {
				kind: 'tip',
				text: 'Leftover reactant still has mass. The 2 g of hydrogen does not vanish; it stays as hydrogen gas.'
			},
			changes: ['~ the table: hydrogen and oxygen', '~ (after you answer) the working appears'],
			metrics: { lim: 'oxygen', prod: '?', left: '?' },
			interact: {
				kind: 'input',
				prompt: 'Mass of water: … g',
				answer: 18,
				tolerance: 0.2,
				hints: [
					{
						values: [36],
						text: '36 g needs 2 mol of oxygen. Oxygen gives only 0.5 batch, so it runs out first.'
					},
					{ values: [20], text: 'Not all the mass becomes water. Some hydrogen is left over.' },
					{
						values: [9],
						text: 'Each oxygen molecule makes 2 water molecules: 0.5 mol of oxygen makes 1 mol of water.'
					}
				],
				otherHint:
					'Find the batches for each gas. The smaller one is the limit; then use the equation.'
			},
			scene: { entities: waterScene(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: waterScene(true) },
							metrics: { lim: 'oxygen', prod: '18 g of water', left: '2 g of $\\ce{H2}$' }
						}
					: {}
		},
		{
			short: 'A blue flame',
			chapter: 'insight',
			title: 'Why a gas stove needs plenty of air',
			body: [
				'Chemists often add one reactant <b>in excess</b> on purpose, so the other one, usually the costlier one, is used up completely. A gas burner does this with air: plenty of oxygen makes methane the limiting reagent, and it burns with a hot blue flame to carbon dioxide and water.',
				'Close the air hole and <b>oxygen becomes the limiting reagent</b>. The flame turns yellow and sooty, and some carbon ends up as poisonous carbon monoxide instead of carbon dioxide.'
			],
			callout: {
				kind: 'tip',
				text: 'That is why kitchens with gas stoves need fresh air, and a yellow flame on a stove means the burner needs cleaning. Carbon monoxide has no smell, so you can’t tell it is there.'
			},
			changes: ['− the table', '+ two burners: blue and yellow flames', '+ their equations'],
			metrics: { lim: 'methane, or oxygen', prod: '—', left: 'oxygen (blue flame)' },
			scene: {
				entities: {
					hA: text(200, 60, 'air hole open', { size: 18 }),
					hB: text(600, 60, 'air hole closed', { size: 18 }),
					bunA: burner('bunsen', 200, 330, { flame: 1, air: true }),
					bunB: burner('bunsen', 600, 330, { flame: 1, air: false }),
					lA: text(200, 360, 'oxygen in excess', { size: 17, tone: 'result' }),
					lB: text(600, 360, 'oxygen limiting', { size: 17, tone: 'error' }),
					eqA: text(200, 400, '$\\ce{CH4 + 2O2 -> CO2 + 2H2O}$', { size: 17 }),
					eqB: text(600, 400, '$\\ce{2CH4 + 3O2 -> 2CO + 4H2O}$', { size: 17 })
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>The <b>limiting reagent</b> runs out first and stops the reaction; the other reactant is <b>in excess</b>.</li><li>Divide each reactant’s moles by its number in the equation. The <b>smallest answer is the limit</b>.</li><li>Work out the product from the limiting reagent: 0.100 mol of iron makes 8.79 g of iron sulfide.</li><li>The excess reactant is left over, so total mass is still conserved.</li><li>Equal masses are not equal moles, and fewer moles does not always mean limiting.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: even the limiting reagent rarely gives all the product it should. Percentage yield measures how close you get.'
			},
			changes: ['− burners', '+ the method as a column of cards', '+ recap card'],
			metrics: { lim: 'iron', prod: '8.79 g of $\\ce{FeS}$', left: '2.37 g of sulfur' },
			scene: {
				entities: (() => {
					const labels = [
						'moles of each reactant',
						'÷ number in equation',
						'fewest batches = limiting',
						'product from the limiting'
					];
					const out: Entities = {};
					labels.forEach((l, i) => {
						out[`card${i}`] = card(170, 90 + i * 80, l, { w: 260, h: 54, tone: 'blue', size: 17 });
					});
					for (let i = 0; i < 3; i++) {
						const y = 130 + i * 80;
						out[`arr${i}`] = segment(170, y - 10, 170, y + 10, { width: 2.5, arrow: 'end' });
					}
					out.rules = panel(420, 60, 355, RULES, { title: 'Rules', size: 16 });
					return out;
				})()
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'$\\ce{2H2 + O2 -> 2H2O}$. You start with 3 mol of $\\ce{H2}$ and 2 mol of $\\ce{O2}$. Which is the limiting reagent?',
			choices: [
				{ text: 'hydrogen', correct: true },
				{ text: 'oxygen' },
				{ text: 'neither: they run out together' }
			],
			explain:
				'Divide by the equation’s numbers: $3 \\div 2 = 1.5$ for $\\ce{H2}$ and $2 \\div 1 = 2$ for $\\ce{O2}$. The smaller answer, hydrogen, runs out first.'
		},
		{
			kind: 'number',
			question:
				'In that same reaction (3 mol $\\ce{H2}$, 2 mol $\\ce{O2}$), how many moles of water form?',
			answer: 3,
			tolerance: 0.01,
			unit: 'mol',
			explain:
				'Work from the limiting hydrogen: 2 mol $\\ce{H2}$ makes 2 mol $\\ce{H2O}$, so 3 mol makes 3 mol. 0.5 mol of $\\ce{O2}$ is left over.'
		},
		{
			kind: 'choice',
			question: 'Which statement about the reactant in excess is true?',
			choices: [
				{ text: 'It decides how much product forms' },
				{ text: 'Some of it is left over when the reaction stops', correct: true },
				{ text: 'It is always the reactant with the larger mass' }
			],
			explain:
				'The limiting reagent decides the product; the excess reactant is what remains, and a larger mass does not mean more moles.'
		}
	]
};

export default lesson;
