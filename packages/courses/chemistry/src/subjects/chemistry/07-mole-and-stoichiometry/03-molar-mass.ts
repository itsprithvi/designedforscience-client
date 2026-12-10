import type { Entity } from '@dfs/engine';
import { element, glass, molecule, moleculeAtom } from '@dfs/kit-chem-2d';
import { counter, panel, rect, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/07-mole-and-stoichiometry/03-molar-mass.md
 * The kitchen scale and the periodic-table box are built from `rect`s and
 * `text`, as in counting-by-weighing.
 *
 * Numbers (kit masses): H₂O 18.0, CO₂ 44.0 (wrong: 28, 56), C₆H₁₂O₆ 180.0
 * (wrong: 29, 30, 24), NaCl 58.5, NaHCO₃ 84.0, Ca(OH)₂ 74.1, C₁₂H₂₂O₁₁ 342.0;
 * per kg: 17.1, 11.9, 13.5, 2.9 mol; 5 g sugar = 0.0146 mol = 8.8e21 molecules.
 */

type Entities = Record<string, Entity>;

function scale(id: string, x0: number, x1: number, y: number, reading: string): Entities {
	const cx = (x0 + x1) / 2;
	return {
		[`${id}P`]: rect(x0, y, x1 - x0, 10, { tone: 'muted', fill: 0.5 }),
		[`${id}B`]: rect(x0 + 20, y + 10, x1 - x0 - 40, 60, { tone: 'muted', fill: 0.12 }),
		[`${id}D`]: rect(cx - 55, y + 22, 110, 36, { tone: 'ink', fill: 0.06 }),
		[`${id}R`]: text(cx, y + 40, reading, { size: 18, bold: true, tone: 'given' })
	};
}

// ── Step 2: one mole of an element ─────────────────────────────────────────
type El = 'C' | 'Al' | 'Cu' | 'Au';
const EL_TONE: Record<El, 'ink' | 'muted' | 'error' | 'given'> = {
	C: 'ink',
	Al: 'muted',
	Cu: 'error',
	Au: 'given'
};
const EL_NAME: Record<El, string> = { C: 'carbon', Al: 'aluminium', Cu: 'copper', Au: 'gold' };

function elementScene(el: El) {
	const mass = element(el)?.mass ?? '';
	const out: Entities = {
		...scale('sc', 60, 340, 290, `${mass} g`),
		box: rect(155, 70, 90, 90, { tone: EL_TONE[el], fill: 0.15 }),
		boxS: text(200, 105, el, { size: 32, bold: true }),
		boxM: text(200, 142, mass, { size: 17 }),
		name: text(200, 190, EL_NAME[el], { size: 18 })
	};
	for (let i = 0; i < 5; i++)
		out[`p${i}`] = counter(140 + i * 30, 275, { r: 13, tone: EL_TONE[el] });
	out.work = panel(
		420,
		120,
		350,
		[
			`$A_r$ of ${el} = ${mass}`,
			`1 mol of ${el} has a mass of ${mass} g`,
			`molar mass $M$ = ${mass} g/mol`
		],
		{ size: 18, highlight: 2 }
	);
	return {
		scene: { entities: out },
		metrics: { M: `${mass} g/mol`, m: `${mass} g`, n: '1 mol' }
	};
}

// ── Step 4: carbon dioxide ─────────────────────────────────────────────────
function co2Scene(revealed: boolean): Entities {
	const co2 = molecule(220, 170, 'carbon-dioxide', { mode: 'ball', r: 26, spread: 1.7 });
	const out: Entities = { co2 };
	(['C: 12.0', 'O: 16.0', 'O: 16.0'] as const).forEach((t, i) => {
		const [x] = moleculeAtom(co2, i);
		out[`co2L${i}`] = text(x, 235, t, { size: 16 });
	});
	out.co2N = text(220, 290, 'carbon dioxide, $\\ce{CO2}$', { size: 18 });
	out.work = panel(
		440,
		120,
		330,
		revealed
			? ['C: $1 \\times 12.0 = 12.0$', 'O: $2 \\times 16.0 = 32.0$', '$M(\\ce{CO2}) = 44.0$ g/mol']
			: ['$M(\\ce{CO2}) = \\ ?$'],
		{ size: 18, ...(revealed ? { highlight: 2 } : {}) }
	);
	return out;
}

// ── Step 5: mass to moles ──────────────────────────────────────────────────
function standard(n: number): string {
	let m = n * 6.02;
	let e = 23;
	if (m >= 10) {
		m /= 10;
		e = 24;
	}
	return `${Number(m.toFixed(4))} \\times 10^{${e}}`;
}

function waterScene(m: number) {
	const n = m / 18;
	return {
		scene: {
			entities: {
				cup: glass('beaker', 180, 340, { fill: m / 90, liquid: 'blue', w: 130, h: 170 }),
				cupL: text(180, 380, `${m} g of water`, { size: 18 }),
				work: panel(
					400,
					90,
					370,
					[
						`$m$ = ${m} g of water`,
						'$M$ = 18.0 g/mol',
						`$n = ${m} \\div 18 = ${n}$ mol`,
						`molecules $= ${n} \\times 6.02 \\times 10^{23}$`,
						`$= ${standard(n)}$`
					],
					{ title: '$n = m \\div M$', size: 17, highlight: 2 }
				)
			}
		},
		metrics: { M: '18.0 g/mol', m: `${m} g`, n: `${n} mol` }
	};
}

// ── Step 6: glucose ────────────────────────────────────────────────────────
function glucoseScene(revealed: boolean): Entities {
	const t = (v: string) => (revealed ? v : '?');
	return {
		tab: table(
			40,
			110,
			[
				['Element', 'atoms', '$M$', 'total'],
				['C', '6', '12.0', t('72.0')],
				['H', '12', '1.0', t('12.0')],
				['O', '6', '16.0', t('96.0')]
			],
			{ colW: [90, 90, 90, 110], rowH: 42, header: true, size: 17, highlightCol: 3 }
		),
		gl1: text(230, 320, '$\\ce{C6H12O6}$', { size: 24 }),
		gl2: text(230, 356, 'the sugar in your blood', { size: 17, tone: 'muted' }),
		work: panel(
			450,
			110,
			320,
			revealed
				? ['$M(\\ce{C6H12O6})$', '$= 72.0 + 12.0 + 96.0$', '$= 180.0$ g/mol']
				: ['$M(\\ce{C6H12O6}) = \\ ?$'],
			{ size: 18, ...(revealed ? { highlight: 2 } : {}) }
		)
	};
}

const RECAP_RULES = [
	'$M$ of an element = $A_r$ in g/mol',
	'$M$ of a compound: add every atom',
	'Subscripts belong to one element',
	'Brackets multiply everything inside',
	'$n = m \\div M$ and $m = n \\times M$'
];

const lesson: LessonInput = {
	id: 'molar-mass',
	title: 'Molar mass: grams per mole',
	summary:
		'A gulp of water, 18 g, holds exactly one mole of molecules. Molar mass turns any mass on a scale into a count of particles.',
	level: 'intermediate',
	minutes: 9,
	version: 1,
	requires: ['the-mole'],
	metrics: [
		{ key: 'M', label: 'Molar mass' },
		{ key: 'm', label: 'Mass' },
		{ key: 'n', label: 'Moles' }
	],
	goals: [
		{
			text: 'Explain that the molar mass of an element is its relative atomic mass in g/mol',
			step: 2
		},
		{ text: 'Work out the molar mass of a compound from its formula', step: 3 },
		{ text: 'Convert between mass and moles with $n = m \\div M$', step: 5 },
		{
			text: 'Handle bigger formulas and brackets, like $\\ce{C6H12O6}$ and $\\ce{Ca(OH)2}$',
			step: 7
		}
	],
	steps: [
		{
			short: 'A gulp of water',
			chapter: 'problem',
			title: 'How many molecules in a gulp of water?',
			body: [
				'Pour 18 g of water into a glass. Water has a density of 1.00 g/cm³, so that is 18 cm³: about one big gulp.',
				'The glass holds water molecules, $\\ce{H2O}$. You know a mole is $6.02 \\times 10^{23}$ particles. <b>But how many moles of water are in the glass?</b> To answer, you need the mass of one mole of water.'
			],
			callout: {
				kind: 'concept',
				text: 'Scales give grams; formulas count particles. This lesson builds the bridge between them.'
			},
			changes: ['+ a glass of 18 g of water', '+ a water molecule', '+ the question'],
			metrics: { M: '?', m: '18 g', n: '?' },
			scene: {
				entities: {
					cup: glass('beaker', 180, 330, { fill: 0.3, liquid: 'blue', w: 130, h: 170 }),
					cupL: text(180, 370, '18 g of water (18 cm³)', { size: 18 }),
					w: molecule(420, 160, 'water', { mode: 'ball' }),
					wL: text(420, 230, '$\\ce{H2O}$', { size: 22 }),
					q1: text(640, 140, 'how many molecules?', { size: 19 }),
					q: text(640, 220, '?', { size: 56, tone: 'unknown' })
				}
			}
		},
		{
			short: 'One mole of an element',
			chapter: 'explore',
			title: 'The mass of one mole of an element',
			body: [
				'Tap an element. You saw that an element’s relative atomic mass in grams always holds the same number of atoms. Now you know that number: one mole. So <b>one mole of an element has a mass equal to its relative atomic mass, in grams</b>.',
				'This is the element’s <b>molar mass</b>, $M$, measured in grams per mole (g/mol). Carbon is 12.0 g/mol. Gold is 197.0 g/mol: a mole of gold is a heavy coin.'
			],
			callout: {
				kind: 'tip',
				text: 'The relative atomic mass is a plain number (63.5). The molar mass is the same number with a unit (63.5 g/mol).'
			},
			changes: [
				'− glass, molecule and question',
				'+ scale with one mole of an element',
				'+ periodic-table box',
				'+ panel',
				'+ element toggle'
			],
			metrics: elementScene('Cu').metrics,
			interact: {
				kind: 'toggle',
				key: 'el',
				label: 'Element',
				value: 'Cu',
				options: [
					{ value: 'C', label: 'carbon' },
					{ value: 'Al', label: 'aluminium' },
					{ value: 'Cu', label: 'copper' },
					{ value: 'Au', label: 'gold' }
				]
			},
			scene: elementScene('Cu').scene,
			live: (v) => elementScene(String(v.el) as El)
		},
		{
			short: 'Molar mass of a compound',
			chapter: 'derive',
			title: 'Add up the atoms in the formula',
			body: [
				'One water molecule is 2 hydrogen atoms and 1 oxygen atom. So one mole of water molecules is 2 mol of hydrogen atoms and 1 mol of oxygen atoms: $2 \\times 1.0 + 16.0 = 18.0$ g.',
				'So <b>the molar mass of a compound is the sum of the molar masses of all the atoms in its formula</b>: $M(\\ce{H2O}) = 18.0$ g/mol. The glass from step 1 held exactly one mole: $6.02 \\times 10^{23}$ molecules.'
			],
			callout: {
				kind: 'concept',
				text: 'The same number without a unit is the <b>relative formula mass</b>, $M_r$ (relative molecular mass for molecules): $M_r(\\ce{H2O}) = 18.0$.'
			},
			changes: [
				'− scale, box and toggle',
				'+ water molecule with atom masses',
				'+ molar-mass working'
			],
			metrics: { M: '18.0 g/mol', m: '18 g', n: '1 mol' },
			scene: {
				entities: (() => {
					const w = molecule(200, 150, 'water', { mode: 'ball', r: 30, spread: 1.5 });
					const out: Entities = { w };
					(['O: 16.0', 'H: 1.0', 'H: 1.0'] as const).forEach((t, i) => {
						const [x, y] = moleculeAtom(w, i);
						out[`wL${i}`] = text(x, i === 0 ? y - 48 : y + 40, t, { size: 16 });
					});
					out.r1 = text(200, 300, '1 molecule = 2 H + 1 O', { size: 17 });
					out.r2 = text(200, 335, '1 mol of molecules', { size: 17 });
					out.r3 = text(200, 362, '= 2 mol H + 1 mol O', { size: 17 });
					out.work = panel(
						420,
						100,
						350,
						[
							'2 mol H: $2 \\times 1.0 = 2.0$ g',
							'1 mol O: $1 \\times 16.0 = 16.0$ g',
							'$M(\\ce{H2O}) = 18.0$ g/mol',
							'18 g of water = 1 mol',
							'$= 6.02 \\times 10^{23}$ molecules'
						],
						{ title: 'Molar mass of $\\ce{H2O}$', size: 17, highlight: 2 }
					);
					return out;
				})()
			}
		},
		{
			short: 'Carbon dioxide',
			chapter: 'predict',
			title: 'What is the molar mass of CO₂?',
			body: [
				'Carbon dioxide is $\\ce{CO2}$: one carbon atom and two oxygen atoms. What is its molar mass?'
			],
			revealBody: [
				'<b>44.0 g/mol.</b> Count every atom: $12.0 + 2 \\times 16.0 = 44.0$. The small 2 belongs to the oxygen only; the carbon has no number, which means 1.'
			],
			callout: {
				kind: 'tip',
				text: 'Count the atoms first, then multiply each count by that element’s molar mass, then add.'
			},
			changes: [
				'− water molecule and working',
				'+ carbon dioxide molecule',
				'+ panel',
				'~ (after you answer) the working fills in'
			],
			metrics: { M: '?', m: '—', n: '1 mol' },
			predict: {
				question: '$M(\\ce{CO2})$ is…',
				choices: [
					{
						text: '28 g/mol',
						hint: '28 is one carbon and one oxygen. The molecule has two oxygen atoms.'
					},
					{ text: '44 g/mol', correct: true },
					{
						text: '56 g/mol',
						hint: 'That doubles the carbon too. The 2 belongs to the O only: there is one carbon atom.'
					}
				]
			},
			scene: { entities: co2Scene(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: co2Scene(true) },
							metrics: { M: '44.0 g/mol', m: '—', n: '1 mol' }
						}
					: {}
		},
		{
			short: 'Mass to moles',
			chapter: 'technique',
			title: 'Turning grams into moles',
			body: [
				'Drag the slider to pour water into the glass. Each 18 g is one mole, so the number of moles is the mass divided by the molar mass: <b>$n = m \\div M$</b>.',
				'Turn it round to find a mass: $m = n \\times M$. Half a mole of water is $0.5 \\times 18 = 9$ g.'
			],
			callout: {
				kind: 'warn',
				text: 'Don’t mix up $m$ and $M$. Small $m$ is the mass you weigh, in g, and changes with how much you take. Capital $M$ is the mass of one mole, in g/mol, and is fixed for each substance.'
			},
			changes: [
				'− carbon dioxide and panel',
				'+ glass of water',
				'+ $n = m \\div M$ working',
				'+ mass slider'
			],
			metrics: waterScene(36).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'm', label: 'Mass of water (g)', min: 9, max: 72, step: 9, value: 36 }]
			},
			scene: waterScene(36).scene,
			live: (v) => waterScene(Number(v.m))
		},
		{
			short: 'Glucose',
			chapter: 'technique',
			title: 'A bigger formula: glucose',
			body: [
				'Glucose, the sugar your blood carries to every cell, is $\\ce{C6H12O6}$. Use the table: count each kind of atom, multiply by its molar mass, then add the totals.',
				'What is the molar mass of glucose, in g/mol?'
			],
			revealBody: [
				'<b>180.0 g/mol.</b> $6 \\times 12.0 + 12 \\times 1.0 + 6 \\times 16.0 = 72.0 + 12.0 + 96.0 = 180.0$. So 180 g of glucose is one mole: $6.02 \\times 10^{23}$ molecules.'
			],
			callout: {
				kind: 'tip',
				text: 'A table keeps big formulas tidy: one row per element, so no atom is missed.'
			},
			changes: [
				'− the glass and slider',
				'+ table of atoms in glucose',
				'+ panel',
				'~ (after you answer) the totals fill in'
			],
			metrics: { M: '?', m: '—', n: '—' },
			interact: {
				kind: 'input',
				prompt: 'Molar mass of glucose: … g/mol',
				answer: 180,
				tolerance: 0.5,
				hints: [
					{
						values: [29],
						text: 'That’s one C, one H and one O. Use the small numbers: 6 carbons, 12 hydrogens, 6 oxygens.'
					},
					{
						values: [30],
						text: '30 is $\\ce{CH2O}$, a sixth of the molecule. Glucose has 6 of each of those.'
					},
					{
						values: [24],
						text: '24 counts the atoms. Multiply each count by that element’s molar mass first.'
					}
				],
				otherHint: 'Multiply: 6 × 12.0, 12 × 1.0, 6 × 16.0. Then add the three totals.'
			},
			scene: { entities: glucoseScene(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: glucoseScene(true) },
							metrics: { M: '180.0 g/mol', m: '—', n: '—' }
						}
					: {}
		},
		{
			short: 'Kitchen chemicals',
			chapter: 'insight',
			title: 'Molar masses in your kitchen',
			body: [
				'The same method works for everything in your kitchen. A 1 kg packet of salt is $1000 \\div 58.5$, about <b>17 mol</b> of $\\ce{NaCl}$. A 1 kg bag of sugar is only about 2.9 mol, because each sugar molecule is so heavy.',
				'Watch for brackets. In slaked lime, $\\ce{Ca(OH)2}$, the 2 multiplies everything inside the bracket: 1 calcium, 2 oxygen and 2 hydrogen atoms.'
			],
			callout: {
				kind: 'tip',
				text: 'A teaspoon of sugar (5 g) is $5 \\div 342 = 0.0146$ mol, which is still $8.8 \\times 10^{21}$ molecules.'
			},
			changes: ['− glucose table and panel', '+ table of kitchen chemicals', '+ bracket working'],
			metrics: { M: '58.5 g/mol (salt)', m: '1000 g', n: '17.1 mol' },
			scene: {
				entities: {
					tab: table(
						60,
						80,
						[
							['Substance', 'Formula', '$M$ (g/mol)', 'In 1 kg'],
							['salt', '$\\ce{NaCl}$', '58.5', '17.1 mol'],
							['baking soda', '$\\ce{NaHCO3}$', '84.0', '11.9 mol'],
							['slaked lime (chuna)', '$\\ce{Ca(OH)2}$', '74.1', '13.5 mol'],
							['table sugar', '$\\ce{C12H22O11}$', '342.0', '2.9 mol']
						],
						{ colW: [200, 170, 150, 160], rowH: 40, header: true, size: 17, highlightRow: 3 }
					),
					work: panel(160, 300, 480, ['$\\ce{Ca(OH)2}$: $40.1 + 2 \\times (16.0 + 1.0) = 74.1$'], {
						size: 18,
						highlight: 0
					})
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>The <b>molar mass</b> $M$ is the mass of one mole, in g/mol.</li><li>For an element, $M$ is its relative atomic mass in g/mol: carbon 12.0, copper 63.5, gold 197.0.</li><li>For a compound, add the molar masses of every atom in the formula: $M(\\ce{H2O}) = 18.0$, $M(\\ce{CO2}) = 44.0$ g/mol.</li><li>A subscript counts the atom before it; a number after a bracket multiplies everything inside: $\\ce{Ca(OH)2} = 74.1$ g/mol.</li><li><b>$n = m \\div M$</b> turns grams into moles; $m = n \\times M$ turns moles into grams.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: a chemical analysis gives the mass of each element in a compound. Moles turn those masses back into its formula.'
			},
			changes: ['− kitchen table and working', '+ glass of one mole of water', '+ recap card'],
			metrics: { M: '18.0 g/mol', m: '18 g', n: '1 mol' },
			scene: {
				entities: {
					w: molecule(180, 90, 'water', { mode: 'ball' }),
					cup: glass('beaker', 180, 340, { fill: 0.3, liquid: 'blue', w: 130, h: 170 }),
					cupL: text(180, 380, '18 g = 1 mol of $\\ce{H2O}$', { size: 18 }),
					rules: panel(420, 60, 355, RECAP_RULES, { title: 'Rules', size: 16 })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question: 'How many moles of water are in 90 g of water? ($M(\\ce{H2O}) = 18.0$ g/mol)',
			answer: 5,
			tolerance: 0.01,
			unit: 'mol',
			explain: '$n = m \\div M = 90 \\div 18.0 = 5.0$ mol.'
		},
		{
			kind: 'choice',
			question: 'Using Mg = 24.3, O = 16.0 and H = 1.0, the molar mass of $\\ce{Mg(OH)2}$ is…',
			choices: [
				{ text: '41.3 g/mol' },
				{ text: '58.3 g/mol', correct: true },
				{ text: '57.3 g/mol' }
			],
			explain:
				'The 2 after the bracket doubles both O and H: $24.3 + 2 \\times (16.0 + 1.0) = 58.3$ g/mol.'
		},
		{
			kind: 'choice',
			question: 'What is the mass of 0.5 mol of $\\ce{CO2}$ ($M = 44.0$ g/mol)?',
			choices: [{ text: '22 g', correct: true }, { text: '88 g' }, { text: '44 g' }],
			explain:
				'$m = n \\times M = 0.5 \\times 44.0 = 22$ g. Half a mole weighs half the molar mass.'
		}
	]
};

export default lesson;
