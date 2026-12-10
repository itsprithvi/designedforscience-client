import type { Entity } from '@dfs/engine';
import { glass, molecule, type MoleculeSpec } from '@dfs/kit-chem-2d';
import { circle, panel, polygon, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/17-biomolecules-and-analysis/09-chemistry-in-medicine.md
 * Salicylic acid and aspirin are one skeletal `molecule` with the same 13
 * atoms: in salicylic acid the ester carbon, its =O and its CH3 have
 * `atomAlpha` 0 and bond order 0, so the toggle fades the ester group in.
 * The willow leaf, tablet and enzyme are `polygon`/`circle`/`rect` shapes.
 *
 * Numbers (C 12.0, H 1.0, O 16.0): salicylic acid C7H6O3 138, ethanoic
 * anhydride C4H6O3 102, aspirin C9H8O4 180, ethanoic acid C2H4O2 60;
 * 138 + 102 = 180 + 60 = 240; 13.8 g → 0.100 mol → 18.0 g; 13.5 / 18.0 = 75 %.
 * Melting points: aspirin 136 °C, salicylic acid 159 °C.
 * Mg(OH)2 + 2HCl → MgCl2 + 2H2O: Mg 1, O 2, H 4, Cl 2 each side.
 */

type Entities = Record<string, Entity>;

// ── Salicylic acid / aspirin ───────────────────────────────────────────────
const S = 0.866;
const L = 44;
const XY: [number, number][] = [
	[0, -1],
	[S, -0.5],
	[S, 0.5],
	[0, 1],
	[-S, 0.5],
	[-S, -0.5],
	[2 * S, -1], // 6 acid C
	[2 * S, -2], // 7 =O
	[3 * S, -0.5], // 8 OH
	[2 * S, 1], // 9 phenol / ester O
	[2 * S, 2], // 10 ester C
	[3 * S, 2.5], // 11 =O
	[S, 2.5] // 12 CH3
];
function drug(aspirin: boolean): MoleculeSpec {
	const o = aspirin ? 1 : 0;
	return {
		els: ['C', 'C', 'C', 'C', 'C', 'C', 'C', 'O', 'O', 'O', 'C', 'O', 'C'],
		xy: XY.flatMap(([x, y]) => [x * L, y * L]),
		bonds: [
			0,
			1,
			2,
			1,
			2,
			1,
			2,
			3,
			2,
			3,
			4,
			1,
			4,
			5,
			2,
			5,
			0,
			1,
			1,
			6,
			1,
			6,
			7,
			2,
			6,
			8,
			1,
			2,
			9,
			1,
			9,
			10,
			o,
			10,
			11,
			2 * o,
			10,
			12,
			o
		]
	};
}
function drugMol(aspirin: boolean, x = 170, y = 230, mark = false) {
	return molecule(x, y, drug(aspirin), {
		mode: 'skeletal',
		atomLabels: ['', '', '', '', '', '', '', 'O', 'OH', aspirin ? 'O' : 'OH', '', 'O', ''],
		atomAlpha: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, aspirin ? 1 : 0, aspirin ? 1 : 0, aspirin ? 1 : 0],
		atomTones: mark ? ['', '', '', '', '', '', '', '', '', 'accent', '', '', ''] : undefined
	});
}

function drugScene(which: 'sal' | 'asp') {
	const asp = which === 'asp';
	return {
		scene: {
			entities: {
				drug: drugMol(asp, 170, 230, true),
				name: text(190, 400, asp ? 'aspirin' : 'salicylic acid', { size: 17 }),
				info: panel(
					410,
					90,
					365,
					asp
						? [
								'$\\ce{C9H8O4}$',
								'$9(12) + 8(1) + 4(16) = 180$',
								'acid –COOH',
								'ester $\\ce{-OCOCH3}$ (was –OH)'
							]
						: [
								'$\\ce{C7H6O3}$',
								'$7(12) + 6(1) + 3(16) = 138$',
								'acid –COOH',
								'phenol –OH on the ring'
							],
					{ title: asp ? 'aspirin' : 'salicylic acid', size: 16, highlight: 3 }
				)
			}
		},
		metrics: { mr: asp ? 180 : 138, theory: '?', actual: '?', pct: '?' }
	};
}

// ── Steps 4–5: yield ───────────────────────────────────────────────────────
function massScene(revealed: boolean): Entities {
	return {
		drug: drugMol(true, 170, 230),
		work: panel(
			400,
			100,
			375,
			[
				'13.8 g of salicylic acid',
				'moles: $13.8 \\div 138 = 0.100$ mol',
				'1 mol gives 1 mol of aspirin',
				revealed ? 'mass: $0.100 \\times 180 = 18.0$ g' : 'mass: $0.100 \\times 180 =$ ?'
			],
			{ size: 16, highlight: 3 }
		)
	};
}
function yieldScene(revealed: boolean): Entities {
	const out: Entities = {
		crop: glass('beaker', 190, 330, { w: 140, h: 140, solid: 0.25, solidColor: '#e9e6dc' }),
		cropL: text(190, 356, '13.5 g of crystals', { size: 16 }),
		work: panel(
			400,
			100,
			375,
			[
				'theoretical yield: 18.0 g',
				'actual yield: 13.5 g',
				...(revealed ? ['% yield $= \\dfrac{13.5}{18.0} \\times 100 = 75\\,\\%$'] : [])
			],
			{ size: 16, highlight: revealed ? 2 : 1 }
		)
	};
	if (!revealed) out.q = text(190, 120, '?', { size: 52, tone: 'unknown' });
	return out;
}

// ── Step 6: purity ─────────────────────────────────────────────────────────
type Sample = 'sal' | 'crude' | 'pure';
const SAMPLES: Record<Sample, [string, string, string, string, string]> = {
	sal: ['salicylic acid', '#6c3483', 'deep purple', '159 °C', 'yes'],
	crude: ['crude aspirin', '#b58ac9', 'pale purple', 'about 128–133 °C', 'a little'],
	pure: ['pure aspirin', '#f0dc8c', 'stays yellow', '136 °C, sharply', 'no']
};
function purityScene(s: Sample) {
	const [name, col, colour, mp, oh] = SAMPLES[s];
	return {
		scene: {
			entities: {
				tube: glass('tube', 180, 360, { fill: 0.6, liquid: col, liquidAlpha: 0.75 }),
				tubeL: text(180, 386, 'with iron(III) chloride', { size: 15 }),
				info: panel(
					340,
					110,
					435,
					[`colour: ${colour}`, `melts at: ${mp}`, `phenol –OH left: ${oh}`],
					{ title: name, size: 16, highlight: 0 }
				)
			}
		},
		metrics: { mr: 180, theory: '18.0 g', actual: '13.5 g', pct: '75 %' }
	};
}

// ── Step 7: the enzyme ─────────────────────────────────────────────────────
function enzyme(): number[] {
	const pts: number[] = [];
	for (let i = 0; i <= 36; i++) {
		const a = -Math.PI / 2 + (i / 36) * 2 * Math.PI;
		const notch = Math.abs(Math.sin((a + Math.PI / 2) / 2)) < 0.16;
		const r = notch ? 62 : 110 + 8 * Math.sin(3 * a);
		pts.push(220 + r * Math.cos(a), 250 + r * Math.sin(a));
	}
	return pts;
}

// ── Step 1: willow to tablet ───────────────────────────────────────────────
function leaf(): number[] {
	const top: number[] = [];
	const bot: number[] = [];
	for (let i = 0; i <= 12; i++) {
		const t = i / 12;
		const x = 60 + 220 * t;
		top.push(x, 180 - 38 * Math.sin(Math.PI * t));
		bot.unshift(x, 180 + 38 * Math.sin(Math.PI * t));
	}
	return [...top, ...bot];
}

const DONE = { mr: 180, theory: '18.0 g', actual: '13.5 g', pct: '75 %' };
const RECAP = [
	'Willow → salicylic acid → aspirin',
	'Phenol –OH + anhydride → ester',
	'138 g → 180 g: same moles',
	'% yield = actual ÷ theory × 100',
	'Aspirin blocks the COX enzyme'
];

const lesson: LessonInput = {
	id: 'chemistry-in-medicine',
	title: 'Drugs: from willow bark to aspirin',
	summary:
		'People chewed willow bark for pain for thousands of years. Chemists found the molecule that works, changed one group to make it gentler, and gave the world aspirin.',
	level: 'advanced',
	minutes: 10,
	version: 1,
	requires: ['esters', 'synthesis-routes'],
	metrics: [
		{ key: 'mr', label: 'Mr' },
		{ key: 'theory', label: 'Theoretical yield' },
		{ key: 'actual', label: 'Actual yield' },
		{ key: 'pct', label: 'Percentage yield' }
	],
	goals: [
		{ text: 'Compare the structures of salicylic acid and aspirin', step: 2 },
		{ text: 'Write and balance the equation for making aspirin', step: 3 },
		{ text: 'Calculate the theoretical and percentage yield', step: 5 },
		{ text: 'Test aspirin for purity', step: 6 },
		{ text: 'Explain how aspirin and other medicines work', step: 8 }
	],
	steps: [
		{
			short: 'Willow bark',
			chapter: 'problem',
			title: 'How did bark become a pill?',
			body: [
				'For thousands of years people chewed willow bark or drank willow tea to ease pain and fever; it appears in Egyptian medical writing from about 1500 BCE. In the body, its active substance becomes <b>salicylic acid</b>.',
				'Salicylic acid works, but it is harsh on the mouth and stomach. In 1897 chemists changed one small group on the molecule and made <b>aspirin</b>, one of the most used medicines in the world. <b>What did they change, and how much aspirin does 13.8 g of salicylic acid make?</b>'
			],
			callout: {
				kind: 'concept',
				text: 'A drug is a substance that changes how the body works. Medicines are drugs used to prevent or treat illness, in a measured dose.'
			},
			changes: ['+ a willow leaf', '+ an aspirin tablet', '+ question'],
			metrics: { mr: '?', theory: '?', actual: '?', pct: '?' },
			scene: {
				entities: {
					leaf: polygon(leaf(), { tone: 'result', fill: 0.45 }),
					vein: segment(40, 180, 280, 180, { width: 2, tone: 'result' }),
					leafL: text(170, 250, 'willow bark and leaves', { size: 16 }),
					arrow: segment(310, 180, 470, 180, { width: 3, arrow: 'end' }),
					arrowL: text(390, 150, '1897', { size: 16 }),
					tab: circle(560, 180, 55, { tone: 'muted', filled: true }),
					tabLine: segment(510, 180, 610, 180, { width: 2 }),
					tabL: text(560, 262, 'aspirin tablet', { size: 16 }),
					ask: panel(250, 300, 300, ['13.8 g of salicylic acid', '→ ? g of aspirin'], {
						size: 17,
						highlight: 1
					})
				}
			}
		},
		{
			short: 'One group changes',
			chapter: 'explore',
			title: 'Turn the –OH into an ester',
			body: [
				'Salicylic acid has two groups on a benzene ring: a carboxylic acid, –COOH, and an –OH joined straight to the ring, called a <b>phenol</b> group.',
				'Aspirin is the same molecule with that –OH turned into an <b>ester</b>, $\\ce{-OCOCH3}$. Switch between them: one group changes, and $M_r$ goes from 138 to 180.'
			],
			callout: {
				kind: 'insight',
				text: 'The extra 42 comes from swapping the H of the –OH for a $\\ce{CH3CO}$ group: $43 - 1 = 42$, and $138 + 42 = 180$.'
			},
			changes: [
				'− leaf and tablet',
				'+ skeletal formula with the changing O ringed',
				'~ salicylic acid or aspirin (toggle)',
				'+ formula panel'
			],
			metrics: drugScene('sal').metrics,
			interact: {
				kind: 'toggle',
				key: 'm',
				label: 'Molecule',
				value: 'sal',
				options: [
					{ value: 'sal', label: 'salicylic acid' },
					{ value: 'asp', label: 'aspirin' }
				]
			},
			scene: drugScene('sal').scene,
			live: (v) => drugScene(String(v.m) === 'asp' ? 'asp' : 'sal')
		},
		{
			short: 'Making aspirin',
			chapter: 'derive',
			title: 'An ester from a phenol',
			body: [
				'Phenols react only slowly with carboxylic acids, so chemists use the more reactive <b>ethanoic anhydride</b>, $\\ce{(CH3CO)2O}$. It hands one $\\ce{CH3CO}$ group to the –OH and leaves ethanoic acid behind.',
				'Check the equation: 11 C, 12 H and 6 O on each side, and <b>240 g on each side</b> for one mole of each substance. One mole of salicylic acid, 138 g, gives one mole of aspirin, 180 g.'
			],
			callout: {
				kind: 'tip',
				text: 'In a school lab this is done with a few grams, warmed in a water bath with a drop of acid catalyst, in a fume cupboard and with goggles: ethanoic anhydride irritates the eyes and lungs. The product is never tasted.'
			},
			changes: ['~ salicylic acid becomes aspirin', '+ the equation', '+ balance check'],
			metrics: { mr: 180, theory: '?', actual: '?', pct: '?' },
			scene: {
				entities: {
					eq: text(400, 50, '$\\ce{C7H6O3 + (CH3CO)2O -> C9H8O4 + CH3COOH}$', { size: 20 }),
					drug: drugMol(true, 170, 230),
					check: panel(
						400,
						100,
						375,
						[
							'C: $7 + 4 = 9 + 2$',
							'H: $6 + 6 = 8 + 4$',
							'O: $3 + 3 = 4 + 2$',
							'mass: $138 + 102 = 180 + 60$',
							'$= 240$ g on each side'
						],
						{ size: 16, highlight: 4 }
					)
				}
			}
		},
		{
			short: 'How much aspirin?',
			chapter: 'technique',
			title: 'How much aspirin from 13.8 g?',
			body: [
				'You start with 13.8 g of salicylic acid ($M_r$ 138) and plenty of ethanoic anhydride. One mole gives one mole of aspirin ($M_r$ 180). What mass of aspirin can you make?'
			],
			revealBody: [
				'<b>18.0 g.</b> 13.8 g is $13.8 \\div 138 = 0.100$ mol of salicylic acid, so it makes 0.100 mol of aspirin: $0.100 \\times 180 = 18.0$ g.',
				'This is the <b>theoretical yield</b>: the most you could make if every molecule reacted and nothing was lost.'
			],
			callout: {
				kind: 'tip',
				text: 'Go through moles: mass → moles of salicylic acid → moles of aspirin (1 : 1 from the equation) → mass of aspirin.'
			},
			changes: [
				'− equation and balance check',
				'+ working panel',
				'~ (after you answer) the mass fills in'
			],
			metrics: { mr: 180, theory: '?', actual: '?', pct: '?' },
			interact: {
				kind: 'input',
				prompt: 'Mass of aspirin: … g',
				answer: 18,
				tolerance: 0.1,
				hints: [
					{
						values: [13.8],
						text: 'Masses don’t stay the same: aspirin molecules are heavier. Go through moles.'
					},
					{
						values: [10.6, 10.58],
						text: 'That is 13.8 × 138 ÷ 180: the ratio is upside down. Aspirin is heavier, so you get more.'
					},
					{ values: [0.1], text: 'That is the number of moles. Multiply by 180 g/mol.' }
				],
				otherHint: 'Find the moles (13.8 ÷ 138), then multiply by 180.'
			},
			scene: { entities: massScene(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: massScene(true) },
							metrics: { mr: 180, theory: '18.0 g', actual: '?', pct: '?' }
						}
					: {}
		},
		{
			short: 'Where did it go?',
			chapter: 'predict',
			title: 'You get 13.5 g. Where did the rest go?',
			body: [
				'A student does the reaction, filters off the crystals and dries them. They weigh 13.5 g, not 18.0 g. Why is the yield less than the theoretical yield?'
			],
			revealBody: [
				'<b>Losses, not lost atoms.</b> Some salicylic acid is left unreacted, some aspirin stays dissolved in the liquid when the crystals are filtered, and a little sticks to the glassware.',
				'Percentage yield $= 13.5 \\div 18.0 \\times 100 =$ <b>75 %</b>, a typical school result.'
			],
			callout: {
				kind: 'concept',
				text: 'Recrystallising (dissolving in a little hot solvent, cooling and filtering again) loses some more aspirin, but leaves most impurities behind in the liquid.'
			},
			changes: [
				'− working panel',
				'+ a beaker of crystals',
				'+ yield panel',
				'~ (after you answer) the percentage yield'
			],
			metrics: { mr: 180, theory: '18.0 g', actual: '13.5 g', pct: '?' },
			predict: {
				question: 'The yield is only 13.5 g because…',
				choices: [
					{
						text: 'some mass is destroyed in the reaction',
						hint: 'Mass is never destroyed in a chemical reaction: every atom is still somewhere.'
					},
					{
						text: 'some reactant didn’t react, and some product was lost in the liquid and on the glassware',
						correct: true
					},
					{
						text: 'the acid catalyst used up some of the aspirin',
						hint: 'A catalyst is not used up, and it doesn’t eat the product.'
					},
					{
						text: 'the aspirin evaporated as it dried',
						hint: 'Aspirin is a solid that melts at 136 °C. It doesn’t evaporate at room temperature.'
					}
				]
			},
			scene: { entities: yieldScene(false) },
			live: ({ revealed }) =>
				revealed ? { scene: { entities: yieldScene(true) }, metrics: DONE } : {}
		},
		{
			short: 'Is it pure?',
			chapter: 'explore',
			title: 'Testing for leftover salicylic acid',
			body: [
				'Iron(III) chloride solution turns <b>purple</b> with a phenol –OH. Salicylic acid has one; aspirin doesn’t. Switch between the samples: the deeper the purple, the more salicylic acid is left.',
				'A pure solid also melts sharply at its own temperature: aspirin at 136 °C. Impurities make it melt lower, and over a range of temperatures.'
			],
			callout: {
				kind: 'tip',
				text: 'Infrared tells the same story. Salicylic acid shows a phenol O–H band; aspirin gains a second C=O dip, the ester’s, near 1750 cm⁻¹, beside the acid’s near 1690 cm⁻¹.'
			},
			changes: [
				'− beaker and yield panel',
				'+ test tube with iron(III) chloride',
				'~ switch the sample (toggle)',
				'+ results panel'
			],
			metrics: DONE,
			interact: {
				kind: 'toggle',
				key: 's',
				label: 'Sample',
				value: 'sal',
				options: [
					{ value: 'sal', label: 'salicylic acid' },
					{ value: 'crude', label: 'crude aspirin' },
					{ value: 'pure', label: 'pure aspirin' }
				]
			},
			scene: purityScene('sal').scene,
			live: (v) => purityScene(String(v.s) as Sample)
		},
		{
			short: 'How it works',
			chapter: 'insight',
			title: 'Aspirin blocks an enzyme',
			body: [
				'Injured cells make <b>prostaglandins</b>, messenger molecules that cause pain, swelling and fever. An enzyme called COX builds them.',
				'Aspirin passes its $\\ce{CH3CO}$ group onto COX, right in the active site: the same kind of transfer that made aspirin. The blocked enzyme can’t make prostaglandins, so the pain eases.'
			],
			callout: {
				kind: 'warn',
				text: '“Natural” does not mean safe, and “made in a lab” does not mean harmful: willow bark and aspirin both act through salicylate. The dose is what matters. Aspirin is not given to children under 16 unless a doctor says so; take medicines only as directed.'
			},
			changes: [
				'− test tube and results',
				'+ the COX enzyme with its active site blocked',
				'+ panel'
			],
			metrics: DONE,
			scene: {
				entities: {
					cox: polygon(enzyme(), { tone: 'teal', fill: 0.3 }),
					coxL: text(220, 290, 'COX enzyme', { size: 17 }),
					tag: rect(190, 160, 60, 34, { tone: 'accent', fill: 0.5 }),
					tagL: text(220, 120, '$\\ce{CH3CO}$ from aspirin', { size: 15, tone: 'accent' }),
					siteL: text(220, 228, 'active site blocked', { size: 15, tone: 'error' }),
					how: panel(
						420,
						110,
						355,
						[
							'COX makes prostaglandins',
							'prostaglandins → pain, fever',
							'aspirin: $\\ce{CH3CO}$ onto COX',
							'blocked COX: less pain'
						],
						{ size: 16, highlight: 3 }
					)
				}
			}
		},
		{
			short: 'Other medicines',
			chapter: 'insight',
			title: 'Different medicines, different chemistry',
			body: [
				'Every medicine is a chemical chosen to do one job. <b>Antacids</b> are bases that neutralise extra stomach acid. <b>Antibiotics</b> such as penicillin, first found in a mould in 1928, stop bacteria building their cell walls.',
				'Most new drugs follow aspirin’s path: find a natural molecule that works, change its groups to make it safer or stronger, then test it for years before it is approved.'
			],
			callout: {
				kind: 'insight',
				text: 'Antibiotics kill bacteria, not viruses, so they don’t cure a cold or flu. Taking them when they aren’t needed helps bacteria become resistant.'
			},
			changes: ['− enzyme', '+ table of medicine families', '+ antacid equation'],
			metrics: DONE,
			scene: {
				entities: {
					fam: table(
						30,
						70,
						[
							['family', 'example', 'what it does'],
							['analgesic', 'aspirin, paracetamol', 'eases pain'],
							['antacid', '$\\ce{Mg(OH)2}$', 'neutralises stomach acid'],
							['antibiotic', 'penicillin', 'stops bacteria building walls'],
							['antiseptic', 'iodine, chloroxylenol', 'kills germs on skin']
						],
						{ colW: [150, 230, 360], rowH: 44 }
					),
					eq: text(400, 350, '$\\ce{Mg(OH)2 + 2HCl -> MgCl2 + 2H2O}$', { size: 20 })
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Willow bark’s active substance becomes <b>salicylic acid</b>; turning its phenol –OH into an <b>ester</b> gives aspirin.</li><li>$\\ce{C7H6O3 + (CH3CO)2O -> C9H8O4 + CH3COOH}$: 138 g of salicylic acid gives at most 180 g of aspirin.</li><li>Theoretical yield comes from moles; <b>percentage yield</b> = actual ÷ theoretical × 100 (13.5 ÷ 18.0 = 75 %).</li><li>Purity: no purple with iron(III) chloride, and a sharp melting point of 136 °C.</li><li>Aspirin blocks the COX enzyme; other medicines neutralise acid, kill bacteria or ease pain in other ways.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: modern chemistry, starting with the Schrödinger atom and orbitals as waves.'
			},
			changes: ['− table and equation', '+ aspirin', '+ recap card'],
			metrics: DONE,
			scene: {
				entities: {
					drug: drugMol(true, 170, 230),
					name: text(190, 400, 'aspirin', { size: 17 }),
					rules: panel(400, 70, 375, RECAP, { title: 'Rules', size: 16 })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'From 13.8 g of salicylic acid the theoretical yield of aspirin is 18.0 g. A student collects 9.0 g. What is the percentage yield?',
			answer: 50,
			tolerance: 0.5,
			unit: '%',
			explain: '$9.0 \\div 18.0 \\times 100 = 50$%.'
		},
		{
			kind: 'choice',
			question:
				'A sample of aspirin turns iron(III) chloride solution purple. What does that tell you?',
			choices: [
				{ text: 'The aspirin is pure' },
				{ text: 'Some salicylic acid is left: it has a phenol –OH', correct: true },
				{ text: 'The aspirin contains an ester group' },
				{ text: 'Some ethanoic anhydride is left' }
			],
			explain:
				'Iron(III) chloride turns purple with a phenol –OH. Aspirin has none, so the colour means leftover salicylic acid.'
		},
		{
			kind: 'choice',
			question:
				'An antacid tablet contains magnesium hydroxide. Which equation for its reaction with stomach acid is balanced?',
			choices: [
				{ text: '$\\ce{Mg(OH)2 + HCl -> MgCl2 + H2O}$' },
				{ text: '$\\ce{Mg(OH)2 + 2HCl -> MgCl2 + H2O}$' },
				{ text: '$\\ce{Mg(OH)2 + HCl -> MgCl + 2H2O}$' },
				{ text: '$\\ce{Mg(OH)2 + 2HCl -> MgCl2 + 2H2O}$', correct: true }
			],
			explain:
				'Each side has 1 Mg, 2 O, 4 H and 2 Cl. The base neutralises the acid, making a salt and water.'
		}
	]
};

export default lesson;
