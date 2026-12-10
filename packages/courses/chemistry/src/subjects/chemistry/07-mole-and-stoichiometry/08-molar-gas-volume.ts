import type { Entity } from '@dfs/engine';
import { glass, particleBox } from '@dfs/kit-chem-2d';
import { circle, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/07-mole-and-stoichiometry/08-molar-gas-volume.md
 * The balloon is a `circle` and `segment`; the 24 dm³ box is a `rect` plus
 * two `polygon`s; the gas syringe is built from `rect`s and `segment`s (no
 * kit entity for it) and its plunger slides when the answer is revealed.
 *
 * Numbers: 24 dm³/mol at RTP (20 °C), 22.4 at STP (0 °C), as in
 * ideal-gas-equation. Balloon 2.4 ÷ 24 = 0.10 mol He → 6.02 × 10²² atoms,
 * 0.40 g. 1 dm³ jars: 0.042 mol each. Box edge 24^(1/3) = 2.88 dm ≈ 29 cm.
 * Marble: 0.250 ÷ 100.1 = 0.00250 mol CO₂ → × 24 000 = 60 cm³ (STP: 56).
 */

type Entities = Record<string, Entity>;

const balloon: Entities = {
	ball: circle(200, 190, 80, { tone: 'accent', fill: 0.35 }),
	ballS: segment(200, 270, 210, 400, { width: 2, tone: 'muted' }),
	ballL: text(200, 190, 'helium', { size: 20 })
};

// ── Step 2: one mole of three gases ────────────────────────────────────────
const GASES: Record<string, { f: string; m: string; r: number; tone: 'blue' | 'teal' | 'muted' }> =
	{
		hydrogen: { f: '$\\ce{H2}$', m: '2.0 g', r: 6, tone: 'blue' },
		oxygen: { f: '$\\ce{O2}$', m: '32.0 g', r: 9, tone: 'teal' },
		'carbon dioxide': { f: '$\\ce{CO2}$', m: '44.0 g', r: 11, tone: 'muted' }
	};

function gasScene(name: string) {
	const g = GASES[name] ?? GASES.hydrogen!;
	return {
		scene: {
			entities: {
				box: particleBox(70, 70, 300, 300, {
					heat: 2,
					n: 12,
					r: g.r,
					tone: g.tone,
					arrows: true
				}),
				boxL: text(220, 400, `1 mol of ${name}`, { size: 18 }),
				card: panel(
					430,
					110,
					340,
					[
						`formula: ${g.f}`,
						`mass: ${g.m}`,
						'particles: $6.02 \\times 10^{23}$',
						'volume: 24 dm³'
					],
					{ title: '1 mol at RTP', size: 18, highlight: 3 }
				)
			}
		},
		metrics: { V: '24 dm³', n: '1 mol', N: '$6.02 \\times 10^{23}$' }
	};
}

// ── Step 3: two gas jars ───────────────────────────────────────────────────
function jarsScene(revealed: boolean): Entities {
	const out: Entities = {
		jarA: glass('jar', 230, 340, { w: 120, h: 220, stopper: true }),
		jarB: glass('jar', 570, 340, { w: 120, h: 220, stopper: true }),
		jarAL: text(230, 370, 'hydrogen, 1 dm³', { size: 17 }),
		jarBL: text(570, 370, 'carbon dioxide, 1 dm³', { size: 17 }),
		rtp: text(400, 410, 'both at RTP', { size: 16, tone: 'muted' })
	};
	if (revealed) {
		out.gA = particleBox(182, 140, 96, 185, {
			heat: 2,
			n: 10,
			r: 6,
			tone: 'blue',
			outline: false,
			seed: 3
		});
		out.gB = particleBox(522, 140, 96, 185, {
			heat: 2,
			n: 10,
			r: 11,
			tone: 'muted',
			outline: false,
			seed: 3
		});
		out.same = text(400, 60, '0.042 mol each', { size: 20, tone: 'result' });
	} else {
		out.qA = text(230, 240, '?', { size: 40, tone: 'unknown' });
		out.qB = text(570, 240, '?', { size: 40, tone: 'unknown' });
	}
	return out;
}

// ── Steps 4 and 8: the 24 dm³ box ──────────────────────────────────────────
const cube: Entities = {
	cubeF: rect(60, 150, 200, 200, { tone: 'blue', fill: 0.2 }),
	cubeT: polygon([60, 150, 110, 110, 310, 110, 260, 150], { tone: 'blue', fill: 0.3 }),
	cubeS: polygon([260, 150, 310, 110, 310, 310, 260, 350], { tone: 'blue', fill: 0.12 }),
	cubeV: text(160, 250, '24 dm³', { size: 24, bold: true }),
	cubeW: text(160, 375, '29 cm', { size: 16, tone: 'muted' }),
	cubeH: text(345, 230, '29 cm', { size: 16, tone: 'muted', anchor: 'start' })
};

// ── Step 6: flask and gas syringe ──────────────────────────────────────────
const SX = 400; // syringe inlet; 2 scene units per cm³
function syringeScene(revealed: boolean): Entities {
	const v = revealed ? 60 : 0;
	const head = SX + 2 * v;
	const out: Entities = {
		eq: text(400, 40, '$\\ce{CaCO3 + 2HCl -> CaCl2 + H2O + CO2}$', { size: 20 }),
		flask: glass('conical', 140, 330, {
			fill: 0.45,
			liquid: 'blue',
			solid: 0.08,
			solidColor: '#e8e4dc',
			bubbles: 6,
			phase: 0.4
		}),
		flaskL: text(140, 360, '0.250 g of marble chips', { size: 16 }),
		tube: polygon([140, 195, 140, 130, SX, 130], { open: true, width: 3 }),
		barrel: rect(SX, 110, 200, 40, { tone: 'ink', fill: 0.03 }),
		gas: rect(SX, 112, Math.max(2 * v, 1), 36, { tone: 'muted', fill: 0.25, alpha: v ? 1 : 0 }),
		plunger: rect(head, 112, 8, 36, { tone: 'ink', fill: 0.6 }),
		rod: segment(head + 8, 130, head + 160, 130, { width: 4 }),
		handle: rect(head + 160, 112, 8, 36, { tone: 'ink', fill: 0.6 }),
		sylL: text(500, 185, 'gas syringe, 0–100 cm³', { size: 16, tone: 'muted' }),
		w1: text(570, 240, '0.250 g ÷ 100.1 = 0.00250 mol', { size: 18 }),
		w2: text(570, 280, 'ratio 1 : 1 → 0.00250 mol $\\ce{CO2}$', { size: 18 }),
		w3: revealed
			? text(570, 330, '$0.00250 \\times 24\\,000 = 60$ cm³', { size: 20, tone: 'result' })
			: text(570, 330, 'volume = ? cm³', { size: 20, tone: 'unknown', bold: true })
	};
	for (let t = 0; t <= 100; t += 10) {
		out[`tk${t}`] = segment(SX + 2 * t, 150, SX + 2 * t, t % 50 ? 156 : 160, { width: 1.5 });
		if (t % 50 === 0) out[`tkL${t}`] = text(SX + 2 * t, 96, `${t}`, { size: 14, tone: 'muted' });
	}
	return out;
}

const RULES = [
	'Gas volume is mostly empty space',
	'Same V, T, p → same number',
	'1 mol of gas = 24 dm³ at RTP',
	'1 mol of gas = 22.4 dm³ at STP',
	'moles = volume ÷ 24 dm³',
	'Gas volumes react in mole ratio'
];

const lesson: LessonInput = {
	id: 'molar-gas-volume',
	title: '24 litres a mole: gas volumes',
	summary:
		'A balloon of helium is far too light to weigh, but its size tells you how many atoms are inside. One mole of any gas fills 24 litres at room temperature.',
	level: 'intermediate',
	minutes: 8,
	version: 1,
	requires: ['the-mole', 'solids-liquids-gases'],
	metrics: [
		{ key: 'V', label: 'Volume' },
		{ key: 'n', label: 'Moles' },
		{ key: 'N', label: 'Particles' }
	],
	goals: [
		{ text: 'See that the volume of a gas is mostly empty space between its particles', step: 2 },
		{
			text: 'State Avogadro’s law: equal volumes of gases hold equal numbers of particles',
			step: 3
		},
		{ text: 'Use the molar gas volume: 24 dm³ per mole at RTP, 22.4 dm³ at STP', step: 4 },
		{ text: 'Find the volume of gas made in a reaction', step: 6 }
	],
	steps: [
		{
			short: 'A helium balloon',
			chapter: 'problem',
			title: 'How many atoms are in a balloon?',
			body: [
				'A balloon at a birthday party is filled with helium until it holds <b>2.4 dm³</b>, or 2.4 litres, at room temperature. The gas inside has a mass of well under a gram, too little for a kitchen scale.',
				'You can’t count the atoms by weighing them, as you did with solids. <b>How many helium atoms are inside?</b> The balloon’s size will tell you.'
			],
			callout: {
				kind: 'concept',
				text: 'RTP means room temperature and pressure: 20 °C and 1 atmosphere. A cubic decimetre, 1 dm³, is the same as 1 litre, or 1000 cm³.'
			},
			changes: ['+ a helium balloon', '+ what we know and what we want'],
			metrics: { V: '2.4 dm³', n: '?', N: '?' },
			scene: {
				entities: {
					...balloon,
					q1: text(560, 120, 'volume: 2.4 dm³ at RTP', { size: 20 }),
					q2: text(560, 170, 'mass: too small to weigh', { size: 20 }),
					q3: text(560, 240, 'moles: ?', { size: 22, tone: 'unknown', bold: true }),
					q4: text(560, 290, 'atoms: ?', { size: 22, tone: 'unknown', bold: true })
				}
			}
		},
		{
			short: 'Mostly empty',
			chapter: 'explore',
			title: 'One mole of three different gases',
			body: [
				'Toggle between three gases. Each box holds <b>one mole</b>, $6.02 \\times 10^{23}$ molecules, at room temperature and pressure. The masses are very different: 2.0 g, 32.0 g and 44.0 g.',
				'Yet all three fill <b>24 dm³</b>. In a gas the molecules are far apart, about ten molecule-widths, and the molecules themselves fill less than a thousandth of the space. The volume is almost all the gaps between them, so the size of each molecule hardly matters.'
			],
			callout: {
				kind: 'tip',
				text: 'The picture is a model: real gas molecules are much farther apart than the box can show, and there are vastly more of them.'
			},
			changes: ['− balloon', '+ a box of gas molecules', '+ one-mole card', '+ gas toggle'],
			metrics: gasScene('hydrogen').metrics,
			interact: {
				kind: 'toggle',
				key: 'gas',
				label: 'Gas',
				value: 'hydrogen',
				options: [
					{ value: 'hydrogen', label: 'hydrogen' },
					{ value: 'oxygen', label: 'oxygen' },
					{ value: 'carbon dioxide', label: 'carbon dioxide' }
				]
			},
			scene: gasScene('hydrogen').scene,
			live: (v) => gasScene(String(v.gas))
		},
		{
			short: 'Two gas jars',
			chapter: 'predict',
			title: 'Which jar holds more molecules?',
			body: [
				'Two identical 1 dm³ jars are filled at room temperature and pressure: one with hydrogen, the lightest gas, the other with carbon dioxide, whose molecules are 22 times heavier.',
				'Which jar holds more molecules?'
			],
			revealBody: [
				'<b>They hold the same number.</b> The space a gas takes up depends on how far apart its molecules are, and at the same temperature and pressure that gap is the same for every gas. Each jar holds $1 \\div 24 = 0.042$ mol. This is <b>Avogadro’s law</b>: equal volumes of gases, at the same temperature and pressure, contain equal numbers of molecules.'
			],
			callout: {
				kind: 'insight',
				text: 'The carbon dioxide jar is 22 times heavier, but it holds exactly as many molecules. Each one is heavier, not bigger in any way that matters.'
			},
			changes: [
				'− box and card',
				'+ two gas jars',
				'~ (after you answer) molecules appear in both jars'
			],
			metrics: { V: '1 dm³ each', n: '?', N: '?' },
			predict: {
				question: 'At the same temperature and pressure, the jar with more molecules is…',
				choices: [
					{
						text: 'hydrogen: its molecules are smaller, so more fit',
						hint: 'The molecules fill less than a thousandth of the jar. Their size hardly changes how many fit.'
					},
					{
						text: 'carbon dioxide: it is heavier',
						hint: 'Heavier molecules make a heavier jar, not a fuller one. Count molecules, not grams.'
					},
					{ text: 'neither: they hold the same number', correct: true }
				]
			},
			scene: { entities: jarsScene(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: jarsScene(true) },
							metrics: { V: '1 dm³ each', n: '0.042 mol each', N: '?' }
						}
					: {}
		},
		{
			short: '24 dm³ a mole',
			chapter: 'derive',
			title: 'One mole of any gas fills 24 dm³',
			body: [
				'If equal volumes hold equal numbers of molecules, then equal numbers of molecules fill equal volumes. So <b>one mole of any gas takes up the same volume</b>: the <b>molar gas volume</b>. At room temperature and pressure it is <b>24 dm³</b>, a box about 29 cm on each side.',
				'So $V = n \\times 24$ dm³ at RTP, and $n = V \\div 24$. At STP, standard temperature and pressure (0 °C and 1 atm), the gas is colder and its molecules sit closer together, so a mole fills only 22.4 dm³.'
			],
			callout: {
				kind: 'warn',
				text: 'This works only for gases. A mole of liquid water, 18 g, fills only 18 cm³: over a thousand times less than 24 dm³. In liquids and solids the particles touch, so their size does matter.'
			},
			changes: ['− the gas jars', '+ a 24 dm³ box', '+ the molar volume rule'],
			metrics: { V: '24 dm³', n: '1 mol', N: '$6.02 \\times 10^{23}$' },
			scene: {
				entities: {
					...cube,
					rule: panel(
						400,
						70,
						375,
						[
							'Avogadro: same volume → same number',
							'so 1 mol of any gas: same volume',
							'RTP, 20 °C: 24 dm³',
							'STP, 0 °C: 22.4 dm³',
							'volume = moles × 24 dm³',
							'moles = volume ÷ 24 dm³'
						],
						{ size: 17, highlight: 4 }
					)
				}
			}
		},
		{
			short: 'Back to the balloon',
			chapter: 'technique',
			title: 'Atoms in the balloon',
			body: [
				'Now the balloon is easy to read. 2.4 dm³ at RTP is $2.4 \\div 24 = 0.10$ mol of helium. Each mole has $6.02 \\times 10^{23}$ atoms, so the balloon holds <b>$6.02 \\times 10^{22}$ helium atoms</b>.',
				'Their mass is $0.10 \\times 4.0 = 0.40$ g, less than half a gram. Measuring the volume gave the number of atoms without weighing anything.'
			],
			callout: {
				kind: 'tip',
				text: 'Volumes in cm³ use 24 000 cm³ per mole: 240 cm³ of gas at RTP is $240 \\div 24\\,000 = 0.0100$ mol.'
			},
			changes: ['− the box', '+ the balloon again', '+ working from volume to atoms'],
			metrics: { V: '2.4 dm³', n: '0.10 mol', N: '$6.02 \\times 10^{22}$' },
			scene: {
				entities: {
					...balloon,
					work: panel(
						380,
						90,
						390,
						[
							'$V$ = 2.4 dm³ at RTP',
							'$n = 2.4 \\div 24 = 0.10$ mol',
							'atoms $= 0.10 \\times 6.02 \\times 10^{23}$',
							'$= 6.02 \\times 10^{22}$ atoms',
							'mass $= 0.10 \\times 4.0 = 0.40$ g'
						],
						{ size: 18, highlight: 3 }
					)
				}
			}
		},
		{
			short: 'Gas from marble',
			chapter: 'technique',
			title: 'How much carbon dioxide fills the syringe?',
			body: [
				'0.250 g of marble chips, calcium carbonate, reacts completely with dilute hydrochloric acid at room temperature. The carbon dioxide pushes out the plunger of a gas syringe.',
				'What volume of carbon dioxide is made, in cm³?'
			],
			revealBody: [
				'<b>60 cm³.</b> 0.250 g is $0.250 \\div 100.1 = 0.00250$ mol of calcium carbonate, which makes 0.00250 mol of carbon dioxide. At RTP that is $0.00250 \\times 24\\,000 = 60$ cm³.'
			],
			callout: {
				kind: 'tip',
				text: 'In class this uses a few small marble chips and dilute acid, with goggles on. The gas made is the same carbon dioxide you breathe out.'
			},
			changes: [
				'− balloon and working',
				'+ flask, delivery tube and gas syringe',
				'+ the marble equation',
				'~ (after you answer) the plunger moves out'
			],
			metrics: { V: '?', n: '0.00250 mol', N: '?' },
			interact: {
				kind: 'input',
				prompt: 'Volume of carbon dioxide: … cm³',
				answer: 60,
				tolerance: 0.6,
				hints: [
					{
						values: [56],
						text: 'That uses 22.4 dm³ per mole, the value at STP (0 °C). This reaction is at room temperature: use 24 000 cm³.'
					},
					{
						values: [6],
						text: 'Turn the mass into moles first: divide 0.250 g by 100.1 g/mol.'
					},
					{
						values: [0.06],
						text: 'That is the volume in dm³. The answer asks for cm³: multiply by 1000.'
					}
				],
				otherHint: 'Moles of $\\ce{CaCO3}$ = moles of $\\ce{CO2}$. Then multiply by 24 000 cm³.'
			},
			scene: { entities: syringeScene(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: syringeScene(true) },
							metrics: { V: '60 cm³', n: '0.00250 mol', N: '?' }
						}
					: {}
		},
		{
			short: 'Volumes react',
			chapter: 'insight',
			title: 'Gases react in simple volume ratios',
			body: [
				'Because a mole of every gas has the same volume, <b>gas volumes react in the same ratio as moles</b>. On a gas stove, 1 dm³ of methane needs 2 dm³ of oxygen and makes 1 dm³ of carbon dioxide, all measured at the same temperature and pressure.',
				'Air is only about one-fifth oxygen, so each litre of methane needs about <b>10 litres of air</b>. That is why burners have air holes and kitchens need fresh air.'
			],
			callout: {
				kind: 'insight',
				text: 'The water made here condenses to a liquid at room temperature, so it doesn’t count as a gas volume. Volume ratios work for gases only.'
			},
			changes: ['− flask and syringe', '+ the methane equation', '+ blocks for gas volumes'],
			metrics: { V: '1 : 2 : 1 by volume', n: '1 : 2 : 1 by moles', N: '—' },
			scene: {
				entities: {
					eq: text(400, 60, '$\\ce{CH4 + 2O2 -> CO2 + 2H2O}$', { size: 22 }),
					bMe: rect(60, 150, 80, 100, { tone: 'blue', fill: 0.3 }),
					bMeL: text(100, 200, '1 dm³', { size: 18 }),
					plus1: text(170, 200, '+', { size: 24 }),
					bOx: rect(200, 150, 160, 100, { tone: 'teal', fill: 0.3 }),
					bOxL: text(280, 200, '2 dm³', { size: 18 }),
					arr: segment(385, 200, 455, 200, { width: 3, arrow: 'end' }),
					bCd: rect(480, 150, 80, 100, { tone: 'muted', fill: 0.3 }),
					bCdL: text(520, 200, '1 dm³', { size: 18 }),
					wat: text(670, 200, '+ water: a liquid', { size: 17, tone: 'muted' }),
					nMe: text(100, 275, 'methane', { size: 16 }),
					nOx: text(280, 275, 'oxygen', { size: 16 }),
					nCd: text(520, 275, 'carbon dioxide', { size: 16 }),
					air: text(400, 350, '2 dm³ of oxygen ≈ 10 dm³ of air', { size: 20, tone: 'result' })
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A gas is mostly empty space, so the size of its molecules hardly affects its volume.</li><li><b>Avogadro’s law</b>: equal volumes of gases at the same temperature and pressure hold equal numbers of molecules.</li><li>One mole of any gas fills <b>24 dm³ at RTP</b> (20 °C) or <b>22.4 dm³ at STP</b> (0 °C).</li><li>$n = V \\div 24$ dm³ and $V = n \\times 24$ dm³ at RTP; use 24 000 cm³ for volumes in cm³.</li><li>Gases react in simple volume ratios, the same as their mole ratios. None of this works for liquids or solids.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: most reactions in a lab happen in solution. Concentration tells you how many moles hide in each litre.'
			},
			changes: ['− the gas blocks', '+ the 24 dm³ box', '+ recap card'],
			metrics: { V: '24 dm³', n: '1 mol', N: '$6.02 \\times 10^{23}$' },
			scene: {
				entities: {
					...cube,
					cubeC: text(185, 410, '1 mol of any gas', { size: 18, tone: 'result' }),
					rules: panel(420, 60, 355, RULES, { title: 'Rules', size: 16 })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question: 'What volume does 0.25 mol of nitrogen gas fill at RTP?',
			answer: 6,
			tolerance: 0.01,
			unit: 'dm³',
			explain: '$V = n \\times 24 = 0.25 \\times 24 = 6$ dm³.'
		},
		{
			kind: 'choice',
			question: 'How many moles of gas are in 1200 cm³ of oxygen at RTP?',
			choices: [
				{ text: '0.5 mol' },
				{ text: '0.05 mol', correct: true },
				{ text: '50 mol' },
				{ text: '0.02 mol' }
			],
			explain: 'Use 24 000 cm³ for volumes in cm³: $1200 \\div 24\\,000 = 0.05$ mol.'
		},
		{
			kind: 'choice',
			question: 'Does 1 mol of liquid water fill 24 dm³ at room temperature?',
			choices: [
				{ text: 'Yes: 1 mol of anything fills 24 dm³' },
				{ text: 'No: 24 dm³ is only for gases; liquid water fills about 18 cm³', correct: true },
				{ text: 'Yes, but only at 0 °C' }
			],
			explain:
				'Molar gas volume works because a gas is mostly empty space. In a liquid the molecules touch, so their size sets the volume.'
		}
	]
};

export default lesson;
