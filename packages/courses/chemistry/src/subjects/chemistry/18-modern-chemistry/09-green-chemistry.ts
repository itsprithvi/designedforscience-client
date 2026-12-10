import type { Entity } from '@dfs/engine';
import { chart, panel, polygon, rect, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/18-modern-chemistry/09-green-chemistry.md
 * Checked (python3), masses from the kit (C 12.0, H 1.0, O 16.0, Cl 35.5, Ca 40.1):
 *   C2H4 + Cl2 + Ca(OH)2 → C2H4O + CaCl2 + H2O: C 2/2, H 6/6, O 2/2, Cl 2/2, Ca 1/1.
 *     28.0 + 71.0 + 74.1 = 173.1 = 44.0 + 111.1 + 18.0; atom economy 44.0/173.1 = 25.4%;
 *     waste 129.1 g, E = 129.1/44.0 = 2.9.
 *   2C2H4 + O2 → 2C2H4O (silver catalyst): 88.0/88.0 = 100%.
 *   Waste per kg at yield y (leftovers thrown away): old (173.1 − 44.0y)/(44.0y), new (1 − y)/y.
 *   C6H12O6 → 2C2H5OH + 2CO2: C 6/6, H 12/12, O 6/6; 92.0/180.0 = 51.1%.
 */

type Entities = Record<string, Entity>;

// ── step 1: waste from medicines ────────────────────────────────────────────
function puzzle(): Entities {
	return {
		med: rect(110, 200, 60, 60, { tone: 'blue', fill: 0.5 }),
		medL: text(140, 290, '1 kg of a medicine', { size: 17 }),
		heap: polygon(
			[330, 330, 360, 260, 420, 200, 500, 150, 580, 140, 650, 175, 710, 240, 750, 330],
			{ tone: 'muted', fill: 0.55 }
		),
		heapL: text(540, 360, '25 to over 100 kg of waste', { size: 17 }),
		q: text(400, 405, 'Where does the waste come from?', { size: 20, tone: 'unknown' })
	};
}

// ── step 2: E-factor ────────────────────────────────────────────────────────
function efactor(): Entities {
	return {
		def: text(400, 62, 'E-factor $= \\dfrac{\\text{mass of waste}}{\\text{mass of product}}$', {
			size: 22
		}),
		tab: table(
			130,
			118,
			[
				['industry', 'kg of waste per kg of product'],
				['oil refining', 'under 0.1'],
				['bulk chemicals', 'under 1 to 5'],
				['fine chemicals', '5 to over 50'],
				['medicines', '25 to over 100']
			],
			{ colW: [220, 320], rowH: 48, size: 16, header: true, highlightRow: 4 }
		),
		ex: text(400, 395, 'example: 50 kg of waste for 1 kg of medicine → E = 50', {
			size: 16,
			tone: 'muted'
		})
	};
}

// ── step 3: the old route ───────────────────────────────────────────────────
const OLD_EQ = '$\\ce{C2H4 + Cl2 + Ca(OH)2 -> C2H4O + CaCl2 + H2O}$';
const NAMES = ['ethene', 'chlorine', 'lime', 'ethylene oxide', 'calcium chloride', 'water'];
const MASSES = ['28.0 g', '71.0 g', '74.1 g', '44.0 g', '111.1 g', '18.0 g'];

function oldRoute(revealed: boolean) {
	const e: Entities = {
		eq: text(400, 70, OLD_EQ, { size: 26 }),
		in: text(205, 130, 'in: 173.1 g per mole', { size: 16, tone: 'muted' }),
		out: text(590, 130, 'out: 173.1 g per mole', { size: 16, tone: 'muted' })
	};
	NAMES.forEach((n, i) => {
		const x = [60, 175, 290, 430, 575, 718][i]!;
		const tone = i === 3 ? 'result' : i > 3 ? (revealed ? 'error' : 'ink') : 'ink';
		e[`n${i}`] = text(x + 2, 185, n, { size: 14, tone });
		e[`m${i}`] = text(x + 2, 212, MASSES[i]!, { size: 16, tone });
	});
	e.work = panel(
		150,
		250,
		500,
		revealed
			? ['product: 44.0 g', 'waste: $111.1 + 18.0 = 129.1$ g', 'E $= 129.1 \\div 44.0 = 2.9$']
			: ['yield: 100%', 'waste per mole of product: ?'],
		{ title: 'With every reactant used up', size: 16, lineH: 42, highlight: revealed ? 2 : 1 }
	);
	return {
		scene: { entities: e },
		metrics: { ae: '?', yld: '100%', Ef: revealed ? '2.9' : '?' }
	};
}

// ── step 4: atom economy of both routes ─────────────────────────────────────
function twoRoutes(): Entities {
	return {
		old: panel(
			25,
			60,
			365,
			[
				'$\\ce{C2H4 + Cl2 + Ca(OH)2}$',
				'$\\ce{-> C2H4O + CaCl2 + H2O}$',
				'$\\dfrac{44.0}{28.0 + 71.0 + 74.1} \\times 100$',
				'atom economy $= 25.4\\%$',
				'by-products: $\\ce{CaCl2}$ and water'
			],
			{ title: 'Old route: chlorohydrin', size: 15, lineH: 40, highlight: 3 }
		),
		new: panel(
			410,
			60,
			365,
			[
				'$\\ce{2C2H4 + O2 ->[Ag] 2C2H4O}$',
				'$\\dfrac{2 \\times 44.0}{2 \\times 28.0 + 32.0} \\times 100$',
				'atom economy $= 100\\%$',
				'no by-product: oxygen from air'
			],
			{ title: 'New route: silver catalyst', size: 15, lineH: 40, highlight: 2 }
		),
		def: text(
			400,
			385,
			'atom economy $= \\dfrac{\\text{mass of wanted product}}{\\text{total mass of reactants}} \\times 100$',
			{ size: 18 }
		)
	};
}

// ── step 5: yield and atom economy together ─────────────────────────────────
function waste(raw: number) {
	const p = Math.min(100, Math.max(50, Math.round(raw / 10) * 10));
	const y = p / 100;
	const eOld = (173.1 - 44.0 * y) / (44.0 * y);
	const eNew = (1 - y) / y;
	const r = (v: number) => Math.round(v * 100) / 100;
	return {
		scene: {
			entities: {
				ch: chart(80, 80, 340, 270, ['old route', 'silver catalyst'], [[r(eOld), r(eNew)]], {
					max: 8,
					ticks: 1,
					values: true,
					catTones: ['error', 'result'],
					yLabel: 'kg of waste per kg of product'
				}),
				info: panel(
					470,
					90,
					305,
					[
						`yield: ${p}%`,
						`old route: E = ${r(eOld).toFixed(2)}`,
						`silver catalyst: E = ${r(eNew).toFixed(2)}`,
						'leftover reactants count as waste'
					],
					{ title: 'Waste per kg of product', size: 16, lineH: 46, highlight: 2 }
				)
			} as Entities
		},
		metrics: {
			ae: '25.4% or 100%',
			yld: `${p}%`,
			Ef: `${r(eOld).toFixed(2)} or ${r(eNew).toFixed(2)}`
		}
	};
}

// ── step 6: more principles ─────────────────────────────────────────────────
function principles(): Entities {
	return {
		tab: table(
			30,
			60,
			[
				['principle', 'example'],
				['prevent waste: high atom economy', 'join ethene and oxygen directly'],
				['catalysts, not used-up reagents', 'silver; enzymes in washing powder'],
				['safer solvents', 'carbon dioxide decaffeinates coffee'],
				['save energy', 'catalysts let reactions run cooler'],
				['renewable raw materials', 'ethanol from sugarcane']
			],
			{ colW: [340, 400], rowH: 50, size: 16, header: true, highlightRow: 3 }
		),
		note: text(400, 390, 'six of the twelve principles of green chemistry', {
			size: 15,
			tone: 'muted'
		})
	};
}

// ── step 7: ethanol two ways ────────────────────────────────────────────────
function ethanol(revealed: boolean) {
	return {
		scene: {
			entities: {
				r1: panel(
					25,
					70,
					365,
					[
						'$\\ce{C2H4 + H2O -> C2H5OH}$',
						'$28.0 + 18.0 \\to 46.0$ g',
						'atom economy $= 100\\%$',
						'raw material: crude oil'
					],
					{ title: 'Route 1: from ethene', size: 16, lineH: 46, highlight: 2 }
				),
				r2: panel(
					410,
					70,
					365,
					revealed
						? [
								'$\\ce{C6H12O6 -> 2C2H5OH + 2CO2}$',
								'$180.0 \\to 2 \\times 46.0 + 2 \\times 44.0$ g',
								'$\\dfrac{92.0}{180.0} \\times 100 = 51.1\\%$',
								'raw material: sugarcane'
							]
						: [
								'$\\ce{C6H12O6 -> 2C2H5OH + 2CO2}$',
								'$180.0 \\to 2 \\times 46.0 + 2 \\times 44.0$ g',
								'atom economy $= ?$',
								'raw material: sugarcane'
							],
					{ title: 'Route 2: fermenting sugar', size: 16, lineH: 46, highlight: 2 }
				)
			} as Entities
		},
		metrics: { ae: revealed ? '100% or 51.1%' : '100% or ?', yld: '—', Ef: '—' }
	};
}

// ── step 8: recap ───────────────────────────────────────────────────────────
function recapScene(): Entities {
	return {
		e1: text(205, 95, '$\\ce{2C2H4 + O2 ->[Ag] 2C2H4O}$', { size: 20 }),
		e1L: text(205, 155, '100% atom economy, catalytic', { size: 15, tone: 'result' }),
		e2: text(205, 250, 'E-factor $= \\dfrac{\\text{waste}}{\\text{product}}$', { size: 20 }),
		rules: panel(
			400,
			40,
			380,
			[
				'Prevent waste, don’t clean it up',
				'Yield ≠ atom economy: need both',
				'Atom economy from the equation',
				'Catalysts, not used-up reagents',
				'Safer solvents, less energy',
				'Renewable raw materials'
			],
			{ title: 'Rules', size: 16, lineH: 48 }
		)
	};
}

const lesson: LessonInput = {
	id: 'green-chemistry',
	title: 'Green chemistry: less waste by design',
	summary:
		'Making 1 kg of a medicine can leave 100 kg of waste. Learn to measure waste with atom economy and the E-factor, and see how catalysts and better routes design it away.',
	level: 'advanced',
	minutes: 9,
	version: 1,
	requires: ['percentage-yield', 'catalysts'],
	metrics: [
		{ key: 'ae', label: 'Atom economy' },
		{ key: 'yld', label: 'Yield' },
		{ key: 'Ef', label: 'E-factor' }
	],
	goals: [
		{ text: 'Measure waste with the E-factor', step: 2 },
		{ text: 'Explain why a 100% yield can still make a lot of waste', step: 3 },
		{ text: 'Calculate and compare the atom economy of two routes', step: 4 },
		{ text: 'Use the principles of green chemistry to judge a process', step: 7 }
	],
	steps: [
		{
			short: 'Mountains of waste',
			chapter: 'problem',
			title: 'Why does 1 kg of medicine make so much waste?',
			body: [
				'Making 1 kg of a medicine can create anything from 25 kg to over 100 kg of waste: used solvents, unwanted by-products and spent reagents.',
				'Every kilogram must be treated or disposed of safely, which costs money and can harm rivers and air. <b>Where does all that waste come from, and can chemists design it away?</b>'
			],
			callout: {
				kind: 'concept',
				text: 'Green chemistry means designing reactions so that less waste and fewer harmful substances are made in the first place, instead of cleaning up afterwards.'
			},
			changes: ['+ 1 kg of medicine', '+ the waste it leaves'],
			metrics: { ae: '?', yld: '?', Ef: '?' },
			scene: { entities: puzzle() }
		},
		{
			short: 'The E-factor',
			chapter: 'insight',
			title: 'Weigh the waste: the E-factor',
			body: [
				'Chemists measure waste with the <b>E-factor</b>: kilograms of waste for each kilogram of product. A perfect process has E = 0.',
				'Refineries make huge amounts of fuel with little waste per kilogram. Medicines are made in many steps with lots of solvent, so their E-factors are the highest.'
			],
			callout: {
				kind: 'tip',
				text: 'Water is usually left out of the waste count, so E-factors compare the chemicals that have to be dealt with.'
			},
			changes: ['− medicine and heap', '+ E-factor', '+ E-factors of four industries'],
			metrics: { ae: '?', yld: '?', Ef: '25 to 100+ (medicines)' },
			scene: { entities: efactor() }
		},
		{
			short: 'Perfect yield?',
			chapter: 'predict',
			title: 'A 100% yield: is there any waste?',
			body: [
				'Ethylene oxide is made by the million tonnes to make polyester and antifreeze. An old route uses chlorine and lime (calcium hydroxide). Suppose it gives a 100% yield. How much waste is made per mole of product?'
			],
			revealBody: [
				'<b>129.1 g of waste for every 44.0 g of product.</b> Even with every reactant turned into products, calcium chloride and water come out alongside the ethylene oxide: E = 129.1 ÷ 44.0 = 2.9.',
				'A perfect yield can still waste most of the atoms.'
			],
			callout: {
				kind: 'warn',
				text: 'Percentage yield and atom economy are different. Yield compares the product you got with the most you could get; atom economy asks how much of the reactants could ever end up in the product.'
			},
			changes: [
				'− E-factor table',
				'+ the old route to ethylene oxide',
				'~ (after you answer) the waste is counted'
			],
			metrics: oldRoute(false).metrics,
			predict: {
				question: 'With a 100% yield, the waste per mole of ethylene oxide is…',
				choices: [
					{
						text: 'none: 100% yield means nothing is wasted',
						hint: 'Yield compares the product you got with the most possible. It says nothing about the other products in the equation.'
					},
					{
						text: 'only the water, 18.0 g',
						hint: 'Calcium chloride is made too: 111.1 g per mole.'
					},
					{ text: '129.1 g, about 3 times the product', correct: true },
					{
						text: 'it depends on the catalyst',
						hint: 'No catalyst can stop this equation from making calcium chloride and water.'
					}
				]
			},
			scene: oldRoute(false).scene,
			live: ({ revealed }) => oldRoute(revealed === true)
		},
		{
			short: 'Atom economy',
			chapter: 'derive',
			title: 'Count the atoms that end up in the product',
			body: [
				'<b>Atom economy</b> is the mass of the wanted product divided by the total mass of the reactants, × 100, read straight from the balanced equation.',
				'The old route keeps only 25.4% of the mass it uses. The modern route joins ethene directly with oxygen from air over a silver catalyst: every atom ends up in the product, <b>100%</b>.'
			],
			callout: {
				kind: 'tip',
				text: 'Addition reactions, where molecules join and nothing else is made, always have 100% atom economy. A reaction that gives off a by-product never can.'
			},
			changes: ['~ old route: atom economy', '+ new route with a silver catalyst', '+ formula'],
			metrics: { ae: '25.4% → 100%', yld: '100%', Ef: '2.9 → 0' },
			scene: { entities: twoRoutes() }
		},
		{
			short: 'Yield matters too',
			chapter: 'explore',
			title: 'You need atom economy and yield',
			body: [
				'Drag the yield. Waste counts everything that isn’t product, including reactants left unused. On the old route even a perfect yield leaves 2.9 kg of waste per kg; on the catalytic route the waste falls to zero as the yield reaches 100%.',
				'So green chemists want <b>both</b>: a high atom economy, designed into the equation, and a high yield, won in the lab.'
			],
			callout: {
				kind: 'concept',
				text: 'Real plants often separate unused reactants and feed them back in, which cuts the waste further.'
			},
			changes: ['− the two routes', '+ chart of waste per kg', '+ slider: yield'],
			metrics: waste(80).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'y', label: 'Yield (%)', min: 50, max: 100, step: 10, value: 80 }]
			},
			scene: waste(80).scene,
			live: (v) => waste(Number(v.y))
		},
		{
			short: 'Twelve principles',
			chapter: 'insight',
			title: 'More ways to design waste away',
			body: [
				'Atom economy is one of twelve principles of green chemistry. Others ask chemists to use <b>catalysts</b> instead of reagents that get used up, to pick <b>safer solvents</b>, to save energy, and to start from <b>renewable</b> raw materials.',
				'Coffee, for example, used to be decaffeinated with dichloromethane, a harmful solvent. Now carbon dioxide, squeezed and warmed until it behaves like a liquid, washes the caffeine out and then escapes as a gas.'
			],
			callout: {
				kind: 'insight',
				text: 'A catalyst doesn’t count against the atom economy: it is not used up, so a little of it can make tonnes of product. That is why green routes are so often catalytic.'
			},
			changes: ['− chart and slider', '+ table of principles and examples'],
			metrics: { ae: 'high', yld: 'high', Ef: 'low' },
			scene: { entities: principles() }
		},
		{
			short: 'Ethanol two ways',
			chapter: 'technique',
			title: 'Which way to make ethanol is greener?',
			body: [
				'Ethanol can be made from ethene, which comes from crude oil, or by fermenting sugar from sugarcane. Route 1 has 100% atom economy. What is the atom economy of fermentation, in %?'
			],
			revealBody: [
				'<b>51.1%.</b> $\\dfrac{2 \\times 46.0}{180.0} \\times 100 = 51.1\\%$: almost half the mass leaves as carbon dioxide.',
				'Yet fermentation starts from sugarcane, which grows again every year, and India now blends ethanol made this way into petrol. Green chemistry weighs atom economy against where the raw materials come from.'
			],
			changes: [
				'− principles',
				'+ two routes to ethanol',
				'~ (after you answer) the atom economy fills in'
			],
			metrics: ethanol(false).metrics,
			interact: {
				kind: 'input',
				prompt: 'Atom economy of fermentation: … %',
				answer: 51.1,
				tolerance: 0.6,
				hints: [
					{
						values: [25.6],
						text: 'There are 2 ethanol molecules in the equation: use $2 \\times 46.0 = 92.0$ g.'
					},
					{ values: [100], text: 'Carbon dioxide is made too: $2 \\times 44.0 = 88.0$ g of it.' },
					{
						values: [48.9],
						text: 'That is the carbon dioxide’s share. Use the ethanol: $92.0 \\div 180.0$.'
					}
				],
				otherHint: 'Atom economy $= 2 \\times 46.0 \\div 180.0 \\times 100$.'
			},
			scene: ethanol(false).scene,
			live: ({ revealed }) => ethanol(revealed === true)
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Green chemistry <b>prevents waste</b> by design instead of cleaning it up.</li><li>E-factor = mass of waste ÷ mass of product; medicines have the highest.</li><li><b>Atom economy</b> = mass of wanted product ÷ total mass of reactants × 100, from the balanced equation.</li><li>A 100% yield can still waste most of the atoms: you need a high yield and a high atom economy.</li><li>Use catalysts, safer solvents, less energy and renewable raw materials.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'That is the last lesson of the course. Try the case studies next, such as how much aspirin you really get from a reaction.'
			},
			changes: ['− two ethanol routes', '+ the catalytic equation and E-factor', '+ rules'],
			metrics: { ae: 'as high as possible', yld: 'as high as possible', Ef: 'as low as possible' },
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'Quicklime is made by heating limestone: $\\ce{CaCO3 -> CaO + CO2}$. What is the atom economy for CaO? ($M_r$: $\\ce{CaCO3}$ 100.1, CaO 56.1; give one decimal place.)',
			answer: 56,
			tolerance: 0.1,
			unit: '%',
			explain: '$56.1 \\div 100.1 \\times 100 = 56.0$%: the rest leaves as carbon dioxide.'
		},
		{
			kind: 'choice',
			question: 'Which kind of reaction always has 100% atom economy?',
			choices: [
				{ text: 'substitution' },
				{ text: 'addition', correct: true },
				{ text: 'condensation' },
				{ text: 'neutralisation' }
			],
			explain:
				'In an addition reaction all the reactants join into one product, like ethene + bromine → 1,2-dibromoethane. The others always make a second product.'
		},
		{
			kind: 'number',
			question: 'A factory makes 5 kg of a product and 40 kg of waste. What is its E-factor?',
			answer: 8,
			explain: 'E-factor = mass of waste ÷ mass of product $= 40 \\div 5 = 8$.'
		}
	]
};

export default lesson;
