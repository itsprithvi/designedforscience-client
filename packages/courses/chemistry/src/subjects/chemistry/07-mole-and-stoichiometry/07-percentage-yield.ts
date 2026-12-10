import type { Entity } from '@dfs/engine';
import { bar, card, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/07-mole-and-stoichiometry/07-percentage-yield.md
 * The lime kiln is a `polygon`; yield bars and the split "wanted / waste"
 * product bar are `rect`s (the split bar keeps its ids from step 6 to 7 so
 * its parts slide); the scale is built from `rect`s as in reacting-masses.
 *
 * Numbers (kit masses): CaCO₃ → CaO + CO₂, M 100.1, 56.1, 44.0; 1 tonne →
 * 560 kg CaO (reacting-masses); 476 ÷ 560 = 85%. Wet crystals 5.60 ÷ 5.00 =
 * 112%. 2Mg + O₂ → 2MgO: 2.43 g = 0.100 mol → 4.03 g MgO; 3.63 ÷ 4.03 = 90%.
 * Atom economy 56.1 ÷ 100.1 = 56%; fermentation 92 ÷ 180 = 51%; hydration 100%.
 */

type Entities = Record<string, Entity>;
type Tone = 'blue' | 'result' | 'unknown';

const LIME = '$\\ce{CaCO3 -> CaO + CO2}$';

function scale(id: string, x0: number, x1: number, y: number, reading: string): Entities {
	const cx = (x0 + x1) / 2;
	return {
		[`${id}P`]: rect(x0, y, x1 - x0, 10, { tone: 'muted', fill: 0.5 }),
		[`${id}B`]: rect(x0 + 20, y + 10, x1 - x0 - 40, 60, { tone: 'muted', fill: 0.12 }),
		[`${id}D`]: rect(cx - 55, y + 22, 110, 36, { tone: 'ink', fill: 0.06 }),
		[`${id}R`]: text(cx, y + 40, reading, { size: 18, bold: true, tone: 'given' })
	};
}

// ── Step 2: theoretical and actual bars ────────────────────────────────────
function yieldScene(a: number) {
	const p = Math.round((a / 560) * 100);
	const out: Entities = {
		theoL: text(400, 55, 'theoretical yield: 560 kg', { size: 18 }),
		theo: rect(120, 75, 560, 50, { tone: 'muted', fill: 0.08, dashed: true }),
		act: rect(120, 145, Math.max(a, 1), 50, { tone: 'result', fill: 0.5, alpha: a ? 1 : 0 }),
		actL: text(400, 220, `actual yield: ${a} kg = ${p}%`, { size: 18, tone: 'result' }),
		why: panel(
			120,
			245,
			560,
			[
				'some limestone does not fully react',
				'some powder is lost when the kiln is emptied',
				'impurities make other substances',
				'some product stays stuck to the walls'
			],
			{ title: 'Why less?', size: 16 }
		)
	};
	return {
		scene: { entities: out },
		metrics: { theo: '560 kg', actual: `${a} kg`, yield: `${p}%`, ae: '?' }
	};
}

// ── Step 4: wet crystals ───────────────────────────────────────────────────
function crystalScene(revealed: boolean): Entities {
	return {
		...scale('sc', 50, 330, 300, '5.60 g'),
		pile: polygon([115, 300, 145, 272, 190, 260, 235, 272, 265, 300], {
			tone: 'blue',
			fill: 0.7
		}),
		pileL: text(190, 400, 'copper sulfate crystals', { size: 17 }),
		c1: text(560, 150, 'theoretical yield: 5.00 g', { size: 19 }),
		c2: text(560, 195, 'actual yield: 5.60 g', { size: 19 }),
		c3: text(560, 255, '5.60 ÷ 5.00 × 100 = 112%', { size: 20, tone: 'error', bold: true }),
		...(revealed
			? { c4: text(560, 320, 'still wet: water adds mass', { size: 19, tone: 'result' }) }
			: {})
	};
}

// ── Step 5: magnesium oxide cards ──────────────────────────────────────────
function mgScene(revealed: boolean): Entities {
	const xs = [110, 300, 490, 680];
	const labels = ['2.43 g Mg', '0.100 mol Mg', '0.100 mol MgO', '4.03 g MgO'];
	const arrows = ['÷ 24.3', '× 1 (ratio 2 : 2)', '× 40.3'];
	const out: Entities = { eq: text(400, 40, '$\\ce{2Mg + O2 -> 2MgO}$', { size: 22 }) };
	xs.forEach((x, i) => {
		out[`card${i}`] = card(x, 140, labels[i]!, {
			w: 150,
			h: 70,
			tone: (i === 3 ? 'result' : 'blue') as Tone,
			size: 17
		});
	});
	for (let i = 0; i < 3; i++) {
		const x = (xs[i]! + xs[i + 1]!) / 2;
		out[`arr${i}`] = segment(x - 16, 140, x + 16, 140, { width: 2.5, arrow: 'end' });
		out[`arrL${i}`] = text(x, 82, arrows[i]!, { size: 16, tone: 'muted' });
	}
	out.theoL = text(680, 200, 'theoretical yield', { size: 16, tone: 'muted' });
	out.act = text(400, 260, 'actual yield: 3.63 g', { size: 20 });
	out.ans = revealed
		? text(400, 310, '$3.63 \\div 4.03 \\times 100 = 90\\%$', { size: 22, tone: 'result' })
		: text(400, 310, 'percentage yield = ? %', { size: 22, tone: 'unknown', bold: true });
	return out;
}

// ── Steps 6–8: the split product bar ───────────────────────────────────────
function split(
	x: number,
	y: number,
	w: number,
	h: number,
	share: number,
	wanted: string,
	waste: string,
	size = 17
): Entities {
	const a = w * share;
	const b = w - a;
	return {
		sWant: rect(x, y, a, h, { tone: 'result', fill: 0.45 }),
		sWantL: text(x + a / 2, y + h / 2, wanted, { size }),
		sWaste: rect(x + a, y, Math.max(b, 1), h, { tone: 'muted', fill: 0.3, alpha: b ? 1 : 0 }),
		...(b ? { sWasteL: text(x + a + b / 2, y + h / 2, waste, { size }) } : {})
	};
}

function routeScene(route: string) {
	const ferm = route !== 'hydration';
	const out: Entities = {
		eq: text(400, 60, ferm ? '$\\ce{C6H12O6 -> 2C2H5OH + 2CO2}$' : '$\\ce{C2H4 + H2O -> C2H5OH}$', {
			size: 22
		}),
		src: text(
			400,
			105,
			ferm ? 'sugar from sugarcane (grows back)' : 'ethene from crude oil (runs out)',
			{ size: 18, tone: 'muted' }
		),
		...split(
			130,
			150,
			540,
			60,
			ferm ? 92 / 180 : 1,
			ferm ? '2 $\\ce{C2H5OH}$ 92.0' : '$\\ce{C2H5OH}$ 46.0',
			'2 $\\ce{CO2}$ 88.0'
		),
		aeL: text(400, 260, `atom economy: ${ferm ? 51 : 100}%`, { size: 24, tone: 'result' }),
		aeW: text(
			400,
			310,
			ferm
				? '$92.0 \\div 180.0 \\times 100 = 51\\%$'
				: 'one product only: $46.0 \\div 46.0 \\times 100 = 100\\%$',
			{ size: 19 }
		)
	};
	return {
		scene: { entities: out },
		metrics: { theo: '—', actual: '—', yield: '—', ae: ferm ? '51%' : '100%' }
	};
}

const RULES = [
	'Theoretical: the most you can make',
	'Actual: what you collect',
	'% yield = actual ÷ theoretical × 100',
	'Over 100%? Product is impure',
	'Atom economy = wanted M ÷ all M',
	'One product: 100% atom economy'
];

const lesson: LessonInput = {
	id: 'percentage-yield',
	title: 'Percentage yield and atom economy',
	summary:
		'A lime kiln should make 560 kg of quicklime from a tonne of limestone, but it never quite does. Two percentages tell a chemist how well a reaction really works.',
	level: 'intermediate',
	minutes: 9,
	version: 1,
	requires: ['reacting-masses'],
	metrics: [
		{ key: 'theo', label: 'Theoretical' },
		{ key: 'actual', label: 'Actual' },
		{ key: 'yield', label: 'Yield' },
		{ key: 'ae', label: 'Atom econ.' }
	],
	goals: [
		{
			text: 'Tell the theoretical yield from the actual yield, and give reasons the actual yield is lower',
			step: 2
		},
		{ text: 'Calculate percentage yield = actual ÷ theoretical × 100%', step: 3 },
		{
			text: 'Find the theoretical yield from a reacting mass and use it in a percentage yield',
			step: 5
		},
		{ text: 'Calculate atom economy and explain how it differs from percentage yield', step: 6 }
	],
	steps: [
		{
			short: 'The lime kiln',
			chapter: 'problem',
			title: 'Where did the missing quicklime go?',
			body: [
				'In the lesson on reacting masses you found that 1 tonne of limestone should give <b>560 kg of quicklime</b>. A lime kiln near Katni heats a tonne of limestone and the workers weigh what comes out: <b>476 kg</b>.',
				'No atoms were destroyed, so where did the rest go? And how good is 476 out of 560?'
			],
			callout: {
				kind: 'concept',
				text: 'Quicklime, $\\ce{CaO}$, is made by heating limestone, $\\ce{CaCO3}$. With water it becomes slaked lime, chuna.'
			},
			changes: ['+ a lime kiln', '+ the equation', '+ expected and collected masses'],
			metrics: { theo: '?', actual: '?', yield: '?', ae: '?' },
			scene: {
				entities: {
					kilnIn: text(180, 120, '1 tonne of $\\ce{CaCO3}$ in', { size: 18 }),
					kilnArr: segment(180, 137, 180, 165, { width: 3, arrow: 'end' }),
					kiln: polygon([80, 380, 120, 170, 240, 170, 280, 380], { tone: 'accent', fill: 0.25 }),
					kilnL: text(180, 290, 'lime kiln', { size: 18 }),
					eq: text(560, 80, LIME, { size: 24 }),
					q1: text(560, 160, 'expected: 560 kg of $\\ce{CaO}$', { size: 20 }),
					q2: text(560, 210, 'collected: 476 kg', { size: 20 }),
					q3: text(560, 280, 'percentage yield = ?', { size: 22, tone: 'unknown', bold: true })
				}
			}
		},
		{
			short: 'Theory and reality',
			chapter: 'explore',
			title: 'The most you can make, and what you get',
			body: [
				'The <b>theoretical yield</b> is the most product a reaction can give, worked out from the limiting reagent with the reacting-mass method. The <b>actual yield</b> is what you really collect and weigh.',
				'Drag the slider to change the actual yield. In a real process it always falls short, for the reasons in the panel. None of them destroys atoms: the missing quicklime is unreacted limestone, spilled powder or other substances.'
			],
			callout: {
				kind: 'tip',
				text: '“Yield” is an everyday word: a field’s yield is how much rice it gives. In chemistry it is how much product a reaction gives.'
			},
			changes: [
				'− the kiln',
				'+ theoretical and actual bars',
				'+ reasons panel',
				'+ actual-yield slider'
			],
			metrics: yieldScene(476).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'a', label: 'Actual yield (kg)', min: 0, max: 560, step: 28, value: 476 }]
			},
			scene: yieldScene(476).scene,
			live: (v) => yieldScene(Number(v.a))
		},
		{
			short: 'Percentage yield',
			chapter: 'derive',
			title: 'Actual over theoretical, times 100',
			body: [
				'To compare any reaction with any other, turn the actual yield into a percentage of the theoretical yield. Each part of the bar is $560 \\div 20 = 28$ kg, and 476 kg fills 17 of the 20 parts.',
				'So <b>percentage yield = actual yield ÷ theoretical yield × 100%</b>. For the kiln, $476 \\div 560 \\times 100 = 85\\%$. A yield of 100% would mean every atom of calcium ended up in quicklime that was collected.'
			],
			callout: {
				kind: 'tip',
				text: 'Use the same unit for both masses: kg with kg, or g with g. The units cancel, leaving a percentage.'
			},
			changes: [
				'− bars and reasons',
				'+ a 20-part bar, 17 shaded',
				'+ the formula and the kiln’s yield'
			],
			metrics: { theo: '560 kg', actual: '476 kg', yield: '85%', ae: '?' },
			scene: {
				entities: {
					parts: bar(120, 80, 560, 20, {
						shaded: 17,
						tone: 'result',
						below: '476 kg of 560 kg'
					}),
					formula: panel(
						160,
						200,
						480,
						[
							'percentage yield',
							'$= \\frac{\\text{actual yield}}{\\text{theoretical yield}} \\times 100\\%$',
							'$= \\frac{476}{560} \\times 100\\% = 85\\%$'
						],
						{ size: 18, highlight: 2 }
					)
				}
			}
		},
		{
			short: 'More than 100%?',
			chapter: 'predict',
			title: 'A student’s crystals give a 112% yield',
			body: [
				'A student makes blue copper sulfate crystals. The theoretical yield is 5.00 g. She filters off the crystals, weighs them straight away and gets 5.60 g: a yield of 112%.',
				'What does a yield over 100% tell you?'
			],
			revealBody: [
				'<b>The product is not pure.</b> The crystals were weighed while still wet, so the water added mass. A reaction can never make more product than its atoms allow. She should dry the crystals and weigh them again, until the mass stops changing.'
			],
			callout: {
				kind: 'insight',
				text: 'A yield over 100% is a warning sign, never a success. Look for water, leftover reactant or another substance mixed into the product.'
			},
			changes: [
				'− the bar and formula',
				'+ a scale with crystals',
				'+ her yield calculation',
				'~ (after you answer) the reason appears'
			],
			metrics: { theo: '5.00 g', actual: '5.60 g', yield: '112%', ae: '?' },
			predict: {
				question: 'A yield of 112% means…',
				choices: [
					{
						text: 'the reaction made extra product: a great result',
						hint: 'Every atom in the product came from the reactants. The most they can make is the theoretical yield.'
					},
					{ text: 'the product is wet or impure', correct: true },
					{
						text: 'the equation must be wrong',
						hint: 'The equation for this salt is balanced and well known. Look at what she weighed, and when.'
					}
				]
			},
			scene: { entities: crystalScene(false) },
			live: ({ revealed }) => (revealed ? { scene: { entities: crystalScene(true) } } : {})
		},
		{
			short: 'Burning magnesium',
			chapter: 'technique',
			title: 'What is the percentage yield?',
			body: [
				'A student burns 2.43 g of magnesium ribbon in a crucible. The cards find the theoretical yield: <b>4.03 g of magnesium oxide</b>. She weighs her product: 3.63 g.',
				'What is her percentage yield, to the nearest whole number?'
			],
			revealBody: [
				'<b>90%.</b> $3.63 \\div 4.03 \\times 100 = 90\\%$. A little white smoke of magnesium oxide escaped from the crucible when she lifted the lid, so some product was lost.'
			],
			callout: {
				kind: 'tip',
				text: 'Burning magnesium gives a very bright light: in class it is done with goggles on, a lid on the crucible, and nobody looks straight at the flame.'
			},
			changes: [
				'− scale and crystals',
				'+ the magnesium equation',
				'+ four cards to the theoretical yield',
				'+ the actual yield'
			],
			metrics: { theo: '4.03 g', actual: '3.63 g', yield: '?', ae: '?' },
			interact: {
				kind: 'input',
				prompt: 'Percentage yield: … %',
				answer: 90,
				tolerance: 0.6,
				hints: [
					{
						values: [111],
						text: 'You divided the wrong way round. Actual yield goes on top: 3.63 ÷ 4.03.'
					},
					{
						values: [149],
						text: 'Compare the product with the product’s theoretical yield (4.03 g), not with the mass of magnesium.'
					},
					{ values: [0.9], text: 'That is the fraction. Multiply by 100 to make a percentage.' }
				],
				otherHint: 'Divide the actual yield by the theoretical yield, then multiply by 100.'
			},
			scene: { entities: mgScene(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: mgScene(true) },
							metrics: { theo: '4.03 g', actual: '3.63 g', yield: '90%', ae: '?' }
						}
					: {}
		},
		{
			short: 'Atom economy',
			chapter: 'derive',
			title: 'Even a perfect yield can waste atoms',
			body: [
				'Suppose the kiln worked perfectly, with a 100% yield. Every 100.1 g of limestone still makes only 56.1 g of quicklime; the other 44.0 g leaves as carbon dioxide. That share is fixed by the equation, not by how careful you are.',
				'The <b>atom economy</b> measures it: the molar mass of the wanted product as a percentage of the total molar mass of all the products. For quicklime it is 56%.'
			],
			callout: {
				kind: 'warn',
				text: 'Yield and atom economy are different. Yield asks “how much of the possible product did I collect?”; atom economy asks “how much of the products is the product I want?”. Heating limestone at 100% yield still wastes 44% of the mass.'
			},
			changes: ['− cards', '+ split bar: wanted and waste', '+ atom economy formula'],
			metrics: { theo: '560 kg', actual: '476 kg', yield: '85%', ae: '56%' },
			scene: {
				entities: {
					eq: text(400, 50, LIME, { size: 24 }),
					...split(130, 100, 540, 60, 56.1 / 100.1, '$\\ce{CaO}$ 56.1', '$\\ce{CO2}$ 44.0'),
					wantL: text(130 + (540 * 56.1) / 100.1 / 2, 185, 'wanted', {
						size: 16,
						tone: 'result'
					}),
					wasteL: text(130 + 540 - (540 * 44.0) / 100.1 / 2, 185, 'waste', {
						size: 16,
						tone: 'muted'
					}),
					formula: panel(
						130,
						220,
						540,
						[
							'atom economy',
							'$= \\frac{M \\text{ of wanted product}}{\\text{total } M \\text{ of all products}} \\times 100\\%$',
							'$= \\frac{56.1}{56.1 + 44.0} \\times 100\\% = 56\\%$'
						],
						{ size: 18, highlight: 2 }
					)
				}
			}
		},
		{
			short: 'Two ways to ethanol',
			chapter: 'explore',
			title: 'Fermentation or hydration?',
			body: [
				'India mixes ethanol into petrol, and there are two ways to make it. Toggle between them. <b>Fermentation</b> lets yeast turn sugar into ethanol and carbon dioxide; <b>hydration</b> adds water to ethene, with only one product.',
				'Hydration wins on atom economy, <b>100% against 51%</b>. But its ethene comes from crude oil, which will run out, while fermentation uses sugarcane that grows again each year. Chemists weigh yield, atom economy, raw materials and energy together.'
			],
			callout: {
				kind: 'insight',
				text: 'A reaction with only one product always has an atom economy of 100%. Every atom of the reactants ends up in the thing you want.'
			},
			changes: [
				'− the limestone equation',
				'+ ethanol routes',
				'~ the split bar',
				'+ route toggle'
			],
			metrics: routeScene('fermentation').metrics,
			interact: {
				kind: 'toggle',
				key: 'route',
				label: 'Route',
				value: 'fermentation',
				options: [
					{ value: 'fermentation', label: 'fermentation' },
					{ value: 'hydration', label: 'hydration' }
				]
			},
			scene: routeScene('fermentation').scene,
			live: (v) => routeScene(String(v.route))
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>The <b>theoretical yield</b> comes from the reacting-mass method; the <b>actual yield</b> is what you weigh.</li><li><b>Percentage yield</b> = actual ÷ theoretical × 100%: the kiln’s 476 kg of 560 kg is 85%.</li><li>Yields fall short because reactions don’t finish, product is lost and side reactions happen. Over 100% means the product is wet or impure.</li><li><b>Atom economy</b> = molar mass of the wanted product ÷ total molar mass of all products × 100%.</li><li>A 100% yield can still waste atoms; a reaction with one product has a 100% atom economy.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: gases are hard to weigh, but easy to measure by volume. One mole of any gas takes up the same space.'
			},
			changes: ['− ethanol routes', '+ both bars, smaller', '+ recap card'],
			metrics: { theo: '560 kg', actual: '476 kg', yield: '85%', ae: '56%' },
			scene: {
				entities: {
					parts: bar(40, 90, 330, 20, { shaded: 17, tone: 'result' }),
					partsL: text(205, 170, 'yield: 85%', { size: 18, tone: 'result' }),
					...split(40, 230, 330, 48, 56.1 / 100.1, '$\\ce{CaO}$', '$\\ce{CO2}$', 16),
					splitL: text(205, 310, 'atom economy: 56%', { size: 18, tone: 'result' }),
					rules: panel(420, 60, 355, RULES, { title: 'Rules', size: 16 })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'The theoretical yield of a salt is 20 g. You collect 15 g of dry, pure salt. What is the percentage yield?',
			answer: 75,
			tolerance: 0.5,
			unit: '%',
			explain: '$15 \\div 20 \\times 100\\% = 75\\%$.'
		},
		{
			kind: 'choice',
			question: 'Which reaction has a 100% atom economy?',
			choices: [
				{ text: '$\\ce{CaCO3 -> CaO + CO2}$ (making $\\ce{CaO}$)' },
				{ text: '$\\ce{N2 + 3H2 -> 2NH3}$ (making $\\ce{NH3}$)', correct: true },
				{ text: '$\\ce{Zn + 2HCl -> ZnCl2 + H2}$ (making $\\ce{H2}$)' }
			],
			explain: 'Ammonia is the only product, so every atom ends up in the wanted product.'
		},
		{
			kind: 'choice',
			question:
				'The theoretical yield of a reaction is 50 g. Which actual yield is impossible for a pure, dry product?',
			choices: [{ text: '45 g' }, { text: '55 g', correct: true }, { text: '10 g' }],
			explain:
				'You cannot get more product than the reactants can make; above 100% means the product is wet or impure.'
		}
	]
};

export default lesson;
