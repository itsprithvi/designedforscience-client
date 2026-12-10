import type { Entity } from '@dfs/engine';
import { glass } from '@dfs/kit-chem-2d';
import { card, counter, group, panel, polygon, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/07-mole-and-stoichiometry/04-empirical-and-molecular-formulas.md
 * The percentage bar, the rusty nail and the LPG cylinder are built from
 * `rect`s and a `polygon`; atoms are rows of `counter`s.
 *
 * Numbers (kit masses): glucose 40.0 / 12.0 = 3.33, 6.7 / 1.0 = 6.7,
 * 53.3 / 16.0 = 3.33 → 1 : 2.01 : 1 → CH₂O, 180 / 30 = 6; 2.4 g C, 0.6 g H →
 * 0.20 : 0.60 = 1 : 3 → CH₃, 30 / 15 = 2; rust 69.9 / 55.8 = 1.25,
 * 30.1 / 16.0 = 1.88 → 1 : 1.50 → Fe₂O₃; butane 82.8 / 12.0 = 6.90,
 * 17.2 → 1 : 2.49 → C₂H₅ (29), 58 / 29 = 2 → C₄H₁₀.
 */

type Entities = Record<string, Entity>;

/** Glucose's percentages as a bar from x0 to x1, top y, height h. */
function percentBar(x0: number, x1: number, y: number, h: number, labels: boolean): Entities {
	const w = x1 - x0;
	const parts: [string, number, 'ink' | 'muted' | 'error'][] = [
		['C', 40.0, 'ink'],
		['H', 6.7, 'muted'],
		['O', 53.3, 'error']
	];
	const out: Entities = {};
	let x = x0;
	parts.forEach(([el, pc, tone], i) => {
		const pw = (w * pc) / 100;
		out[`bar${el}`] = rect(x, y, pw, h, { tone, fill: 0.5 });
		if (labels)
			out[`barL${el}`] = text(x + pw / 2, y + h + (i === 1 ? 44 : 22), `${pc.toFixed(1)}% ${el}`, {
				size: 16
			});
		x += pw;
	});
	return out;
}

// ── Step 2: three molecules ────────────────────────────────────────────────
type Mol = 'methanal' | 'ethanoic' | 'glucose';
const MOLS: Record<Mol, [number, string]> = {
	methanal: [1, '$\\ce{CH2O}$'],
	ethanoic: [2, '$\\ce{C2H4O2}$'],
	glucose: [6, '$\\ce{C6H12O6}$']
};

function atomRows(k: number): Entities {
	const out: Entities = {};
	const rows: [string, number, number, 'ink' | 'muted' | 'error'][] = [
		['c', k, 180, 'ink'],
		['h', 2 * k, 240, 'muted'],
		['o', k, 300, 'error']
	];
	rows.forEach(([id, n, y, tone]) => {
		out[`${id}Lab`] = text(45, y, id.toUpperCase(), { size: 18, bold: true });
		for (let i = 0; i < n; i++) out[`${id}${i}`] = counter(80 + i * 24, y, { r: 9, tone });
	});
	return out;
}

function molScene(m: Mol) {
	const [k, f] = MOLS[m];
	return {
		scene: {
			entities: {
				...atomRows(k),
				formula: text(200, 100, f, { size: 30 }),
				work: panel(
					420,
					110,
					355,
					[
						`C : H : O = ${k} : ${2 * k} : ${k}`,
						'simplest ratio = 1 : 2 : 1',
						'by mass: 40.0% C, 6.7% H, 53.3% O'
					],
					{ size: 16, highlight: 2 }
				)
			}
		},
		metrics: { ratio: '1 : 2 : 1', emp: '$\\ce{CH2O}$', mol: f }
	};
}

// ── Step 4: grams or atoms ─────────────────────────────────────────────────
function gasScene(revealed: boolean): Entities {
	const out: Entities = {
		trayC: group(130, 250, 170, 64, { style: 'tray', label: '2.4 g carbon', labelPos: 'top' }),
		trayH: group(330, 250, 110, 64, { style: 'tray', label: '0.6 g hydrogen', labelPos: 'top' }),
		hc0: counter(330, 250, { r: 11, tone: 'muted' })
	};
	for (let i = 0; i < 4; i++) out[`cc${i}`] = counter(85 + i * 30, 250, { r: 11, tone: 'ink' });
	out.massR = text(230, 330, 'by mass: 4 : 1', { size: 17, tone: 'muted' });
	if (revealed) out.atomR = text(230, 365, 'by atoms: 1 C to 3 H', { size: 18, tone: 'result' });
	out.work = panel(
		440,
		110,
		330,
		revealed
			? [
					'C: $2.4 \\div 12.0 = 0.20$ mol',
					'H: $0.6 \\div 1.0 = 0.60$ mol',
					'0.20 : 0.60 = 1 : 3 → $\\ce{CH3}$'
				]
			: ['C: $2.4 \\div 12.0 = \\ ?$', 'H: $0.6 \\div 1.0 = \\ ?$'],
		{ size: 18, ...(revealed ? { highlight: 2 } : {}) }
	);
	return out;
}

// ── Step 7: butane ─────────────────────────────────────────────────────────
function butaneScene(revealed: boolean): Entities {
	return {
		cyl: rect(90, 140, 100, 240, { tone: 'error', fill: 0.4 }),
		valve: rect(125, 116, 30, 24, { tone: 'muted', fill: 0.5 }),
		cylL: text(140, 405, 'butane', { size: 18 }),
		work: panel(
			250,
			80,
			300,
			[
				'C: $82.8 \\div 12.0 = 6.90$',
				'H: $17.2 \\div 1.0 = 17.2$',
				'÷ 6.90: 1 : 2.49 ≈ 1 : 2.5',
				'× 2: $\\ce{C2H5}$, $M_{\\text{emp}} = 29$',
				revealed ? '$n = 58 \\div 29 = 2$' : '$M = 58$, so $n = \\ ?$'
			],
			{ title: 'Working', size: 16, ...(revealed ? { highlight: 4 } : {}) }
		),
		mf1: text(670, 190, 'molecular formula:', { size: 18 }),
		mf2: text(670, 235, revealed ? '$\\ce{C4H10}$' : '$\\ce{C_{?}H_{?}}$', {
			size: 26,
			tone: revealed ? 'result' : 'unknown'
		})
	};
}

const METHOD = [
	'1. grams of each element (use 100 g)',
	'2. ÷ molar mass → moles',
	'3. ÷ smallest → ratio',
	'4. ×2 or ×3 if needed → empirical',
	'5. $n = M \\div M_{\\text{emp}}$ → molecular'
];

const lesson: LessonInput = {
	id: 'empirical-and-molecular-formulas',
	title: 'Empirical and molecular formulas',
	summary:
		'A lab can tell you that glucose is 40% carbon by mass. Moles turn those percentages back into the formula C₆H₁₂O₆.',
	level: 'intermediate',
	minutes: 9,
	version: 1,
	requires: ['molar-mass'],
	metrics: [
		{ key: 'ratio', label: 'Atom ratio' },
		{ key: 'emp', label: 'Empirical' },
		{ key: 'mol', label: 'Molecular' }
	],
	goals: [
		{
			text: 'See that different molecules can share the same ratio of atoms and the same percentages by mass',
			step: 2
		},
		{ text: 'Find an empirical formula from masses or percentages, by way of moles', step: 3 },
		{ text: 'Find the molecular formula from the empirical formula and the molar mass', step: 5 },
		{ text: 'Handle ratios like 1 : 1.5 by multiplying to whole numbers', step: 6 }
	],
	steps: [
		{
			short: 'From the lab',
			chapter: 'problem',
			title: 'What formula hides behind these percentages?',
			body: [
				'A lab burns a pure sample of glucose, the sugar in your blood, and weighs what comes out. It reports: <b>40.0% carbon, 6.7% hydrogen and 53.3% oxygen</b>, by mass.',
				'A formula counts atoms, but the lab measured grams. <b>How do you turn percentages by mass into a formula?</b>'
			],
			callout: {
				kind: 'concept',
				text: '“By mass” means 100 g of glucose holds 40.0 g of carbon, 6.7 g of hydrogen and 53.3 g of oxygen.'
			},
			changes: ['+ glucose’s percentages as a bar', '+ a sample', '+ the question'],
			metrics: { ratio: '?', emp: '?', mol: '?' },
			scene: {
				entities: {
					head: text(240, 120, 'glucose, by mass', { size: 18 }),
					...percentBar(60, 420, 150, 50, true),
					q: text(610, 130, 'formula = ?', { size: 34, tone: 'unknown' }),
					tube: glass('tube', 610, 380, { solid: 0.3, solidColor: '#cfc8b8' }),
					tubeL: text(610, 405, 'a pure sample', { size: 16 })
				}
			}
		},
		{
			short: 'Same ratio',
			chapter: 'explore',
			title: 'Three molecules, one ratio',
			body: [
				'Tap the three molecules: methanal $\\ce{CH2O}$, ethanoic acid $\\ce{C2H4O2}$ (the acid in vinegar) and glucose $\\ce{C6H12O6}$. Their atoms are always in the ratio <b>1 : 2 : 1</b>.',
				'So their percentages by mass are the same too: 40.0% carbon in every one. Masses can only give you the <b>simplest ratio</b> of atoms. That ratio is the <b>empirical formula</b>: $\\ce{CH2O}$ for all three.'
			],
			callout: {
				kind: 'insight',
				text: 'The formula of the real molecule, with every atom it holds, is the <b>molecular formula</b>. Glucose’s empirical formula is $\\ce{CH2O}$; its molecular formula is $\\ce{C6H12O6}$.'
			},
			changes: [
				'− bar, tube and question',
				'+ atoms of the chosen molecule',
				'+ ratio panel',
				'+ molecule toggle'
			],
			metrics: molScene('glucose').metrics,
			interact: {
				kind: 'toggle',
				key: 'm',
				label: 'Molecule',
				value: 'glucose',
				options: [
					{ value: 'methanal', label: 'methanal' },
					{ value: 'ethanoic', label: 'ethanoic acid' },
					{ value: 'glucose', label: 'glucose' }
				]
			},
			scene: molScene('glucose').scene,
			live: (v) => molScene(String(v.m) as Mol)
		},
		{
			short: 'Masses to moles',
			chapter: 'derive',
			title: 'Divide by molar mass, then by the smallest',
			body: [
				'A formula counts atoms, and moles count atoms. So turn each mass into moles: take 100 g, so the percentages become grams, and <b>divide each by its molar mass</b>. Carbon: $40.0 \\div 12.0 = 3.33$ mol.',
				'Then <b>divide every answer by the smallest</b>, 3.33, to get the simplest ratio: 1 : 2 : 1. The empirical formula of glucose is $\\ce{CH2O}$.'
			],
			callout: {
				kind: 'tip',
				text: 'Small errors in the lab give ratios like 2.01. Round only when the number is very close to a whole number.'
			},
			changes: ['− atoms and toggle', '+ table: mass → moles → ratio', '+ the empirical formula'],
			metrics: { ratio: '1 : 2 : 1', emp: '$\\ce{CH2O}$', mol: '?' },
			scene: {
				entities: {
					tab: table(
						40,
						90,
						[
							['Element', 'mass in 100 g', '$M$', 'moles', '÷ smallest'],
							['C', '40.0 g', '12.0', '3.33', '1'],
							['H', '6.7 g', '1.0', '6.7', '2.01 ≈ 2'],
							['O', '53.3 g', '16.0', '3.33', '1']
						],
						{ colW: [120, 150, 110, 140, 150], rowH: 42, header: true, size: 17, highlightCol: 4 }
					),
					res: text(400, 300, 'C : H : O = 1 : 2 : 1  →  empirical formula $\\ce{CH2O}$', {
						size: 20,
						tone: 'result'
					}),
					why: text(400, 345, 'moles count atoms; grams don’t', { size: 17, tone: 'muted' })
				}
			}
		},
		{
			short: 'Grams or atoms?',
			chapter: 'predict',
			title: 'A gas from 2.4 g of carbon and 0.6 g of hydrogen',
			body: [
				'A sample of a gas contains 2.4 g of carbon and 0.6 g of hydrogen, and nothing else. By mass, there is 4 times as much carbon as hydrogen.',
				'What is its empirical formula?'
			],
			revealBody: [
				'<b>$\\ce{CH3}$.</b> In moles, $2.4 \\div 12.0 = 0.20$ mol of carbon and $0.6 \\div 1.0 = 0.60$ mol of hydrogen: 1 : 3. There are 3 hydrogen atoms for each carbon atom, because hydrogen atoms are so light.'
			],
			callout: {
				kind: 'warn',
				text: 'Never read the formula from the masses. Turn every mass into moles first: 4 : 1 by mass became 1 : 3 by atoms.'
			},
			changes: [
				'− table',
				'+ carbon and hydrogen masses',
				'+ panel',
				'~ (after you answer) the moles and the ratio fill in'
			],
			metrics: { ratio: '?', emp: '?', mol: '?' },
			predict: {
				question: 'The empirical formula is…',
				choices: [
					{
						text: '$\\ce{C4H}$',
						hint: '4 : 1 is the ratio of the masses. A carbon atom is 12 times heavier than a hydrogen atom, so turn the masses into moles first.'
					},
					{ text: '$\\ce{CH3}$', correct: true },
					{
						text: '$\\ce{C2H6}$',
						hint: '$\\ce{C2H6}$ has the right ratio, and it is in fact the molecule (ethane). But an empirical formula is the simplest ratio; you need the molar mass to know the real molecule.'
					}
				]
			},
			scene: { entities: gasScene(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: gasScene(true) },
							metrics: { ratio: '1 : 3', emp: '$\\ce{CH3}$', mol: '?' }
						}
					: {}
		},
		{
			short: 'The real molecule',
			chapter: 'derive',
			title: 'From empirical to molecular formula',
			body: [
				'The molecule is a whole number of empirical units joined together. To find how many, you need one more measurement: the <b>molar mass</b> of the molecule. Then <b>$n = M \\div M_{\\text{emp}}$</b>, and the molecular formula is $n$ times the empirical formula.',
				'Glucose: the lab measures $M = 180$ g/mol. One $\\ce{CH2O}$ unit is 30 g/mol, and $180 \\div 30 = 6$, so glucose is $\\ce{C6H12O6}$. The gas from step 4 has $M = 30$ g/mol: $30 \\div 15 = 2$, so it is $\\ce{C2H6}$, ethane.'
			],
			callout: {
				kind: 'concept',
				text: 'Sometimes $n = 1$: water’s empirical and molecular formulas are both $\\ce{H2O}$.'
			},
			changes: [
				'− trays and panel',
				'+ six $\\ce{CH2O}$ units',
				'+ two $\\ce{CH3}$ units',
				'+ formula $n = M \\div M_{\\text{emp}}$'
			],
			metrics: { ratio: '1 : 2 : 1', emp: '$\\ce{CH2O}$', mol: '$\\ce{C6H12O6}$' },
			scene: {
				entities: (() => {
					const out: Entities = {};
					for (let i = 0; i < 6; i++) {
						const x = 100 + i * 92;
						out[`u${i}`] = card(x, 110, '$\\ce{CH2O}$', { w: 84, h: 50, tone: 'blue' });
						out[`uM${i}`] = text(x, 158, '30', { size: 16, tone: 'muted' });
					}
					out.uSum = text(330, 200, '$6 \\times 30 = 180$  →  $\\ce{C6H12O6}$', {
						size: 20,
						tone: 'result'
					});
					for (let i = 0; i < 2; i++) {
						const x = 100 + i * 92;
						out[`v${i}`] = card(x, 270, '$\\ce{CH3}$', { w: 84, h: 50, tone: 'teal' });
						out[`vM${i}`] = text(x, 318, '15', { size: 16, tone: 'muted' });
					}
					out.vSum = text(160, 360, '$2 \\times 15 = 30$  →  $\\ce{C2H6}$', {
						size: 20,
						tone: 'result'
					});
					out.rule = panel(500, 250, 270, ['$n = M \\div M_{\\text{emp}}$'], {
						size: 20,
						highlight: 0
					});
					return out;
				})()
			}
		},
		{
			short: 'Rust',
			chapter: 'technique',
			title: 'When the ratio is 1 : 1.5',
			body: [
				'Rust is an oxide of iron: 69.9% iron and 30.1% oxygen by mass. Divide by molar masses, then by the smallest, and you get Fe : O = <b>1 : 1.50</b>.',
				'Atoms come whole, so there is no half atom. <b>Multiply every number by 2</b>: 2 : 3. Rust is $\\ce{Fe2O3}$.'
			],
			callout: {
				kind: 'warn',
				text: 'Don’t round 1.5 to 2 or to 1: that gives $\\ce{FeO2}$ or $\\ce{FeO}$, both wrong. If a ratio ends in .5, multiply by 2; if it ends in .33 or .67, multiply by 3.'
			},
			changes: ['− the cards', '+ a rusty nail', '+ table for rust', '+ “multiply by 2” panel'],
			metrics: { ratio: '2 : 3', emp: '$\\ce{Fe2O3}$', mol: '— (not molecules)' },
			scene: {
				entities: {
					nail: rect(60, 102, 250, 16, { tone: 'accent', fill: 0.6 }),
					nailHead: rect(310, 84, 14, 52, { tone: 'accent', fill: 0.6 }),
					nailTip: polygon([60, 102, 60, 118, 40, 110], { tone: 'accent', fill: 0.6 }),
					nailL: text(190, 160, 'rust: 69.9% iron, 30.1% oxygen', { size: 17 }),
					tab: table(
						40,
						200,
						[
							['Element', 'mass', '$M$', 'moles', '÷ smallest'],
							['Fe', '69.9 g', '55.8', '1.25', '1'],
							['O', '30.1 g', '16.0', '1.88', '1.50']
						],
						{ colW: [100, 110, 100, 110, 120], rowH: 42, header: true, size: 17, highlightCol: 4 }
					),
					work: panel(600, 200, 170, ['× 2:', 'Fe : O = 2 : 3', '$\\ce{Fe2O3}$'], {
						size: 18,
						highlight: 2
					})
				}
			}
		},
		{
			short: 'Cooking gas',
			chapter: 'technique',
			title: 'The gas in an LPG cylinder',
			body: [
				'Much of the gas in an LPG cylinder is butane. Analysis gives 82.8% carbon and 17.2% hydrogen, and its molar mass is 58 g/mol. The working gives the empirical formula $\\ce{C2H5}$.',
				'How many carbon atoms are in one butane molecule?'
			],
			revealBody: [
				'<b>4.</b> $n = 58 \\div 29 = 2$, so the molecule is two $\\ce{C2H5}$ units: $\\ce{C4H10}$. Check: $4 \\times 12.0 + 10 \\times 1.0 = 58$.'
			],
			callout: {
				kind: 'tip',
				text: 'Always check the answer: the molecular formula’s molar mass must equal the measured one.'
			},
			changes: [
				'− nail and table',
				'+ an LPG cylinder',
				'+ butane working',
				'~ (after you answer) $n$ and the formula fill in'
			],
			metrics: { ratio: '2 : 5', emp: '$\\ce{C2H5}$', mol: '?' },
			interact: {
				kind: 'input',
				prompt: 'Carbon atoms in one molecule: …',
				answer: 4,
				tolerance: 0.01,
				hints: [
					{
						values: [2],
						text: 'That’s the empirical formula, $\\ce{C2H5}$. The molecule is $58 \\div 29 = 2$ of those units.'
					},
					{
						values: [1],
						text: 'Use the empirical formula $\\ce{C2H5}$, then find how many units make 58 g/mol.'
					},
					{
						values: [7, 6.9],
						text: '6.90 is moles of carbon in 100 g, not atoms in a molecule. Use $n = 58 \\div 29$.'
					}
				],
				otherHint:
					'Find $n = M \\div M_{\\text{emp}} = 58 \\div 29$, then multiply the 2 carbons of $\\ce{C2H5}$ by $n$.'
			},
			scene: { entities: butaneScene(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: butaneScene(true) },
							metrics: { ratio: '2 : 5', emp: '$\\ce{C2H5}$', mol: '$\\ce{C4H10}$' }
						}
					: {}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>The <b>empirical formula</b> is the simplest whole-number ratio of atoms; the <b>molecular formula</b> is every atom in one molecule.</li><li>Masses or percentages give only the empirical formula: $\\ce{CH2O}$, $\\ce{C2H4O2}$ and $\\ce{C6H12O6}$ have the same percentages.</li><li>Method: grams → divide by molar mass → divide by the smallest → whole numbers.</li><li>Never take the ratio of masses: turn masses into moles first.</li><li>If a ratio ends in .5, multiply by 2 (rust: 1 : 1.5 → $\\ce{Fe2O3}$).</li><li>Molecular formula: $n = M \\div M_{\\text{emp}}$, then multiply (glucose: $180 \\div 30 = 6$).</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: an equation tells you how many moles react. Molar masses then tell you how many grams.'
			},
			changes: [
				'− cylinder and working',
				'+ the glucose route from bar to formula',
				'+ method card'
			],
			metrics: { ratio: '1 : 2 : 1', emp: '$\\ce{CH2O}$', mol: '$\\ce{C6H12O6}$' },
			scene: {
				entities: {
					...percentBar(40, 380, 90, 40, false),
					a1: segment(210, 145, 210, 195, { width: 2.5, arrow: 'end' }),
					a1L: text(228, 170, '÷ $M$, ÷ smallest', { size: 16, anchor: 'start', tone: 'muted' }),
					emp: text(210, 222, '$\\ce{CH2O}$', { size: 26 }),
					a2: segment(210, 248, 210, 295, { width: 2.5, arrow: 'end' }),
					a2L: text(228, 272, '× $n = 180 \\div 30$', { size: 16, anchor: 'start', tone: 'muted' }),
					mol: text(210, 322, '$\\ce{C6H12O6}$', { size: 26, tone: 'result' }),
					rules: panel(420, 60, 355, METHOD, { title: 'Method', size: 16 })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Benzene has the molecular formula $\\ce{C6H6}$. Its empirical formula is…',
			choices: [
				{ text: '$\\ce{C6H6}$' },
				{ text: '$\\ce{C3H3}$' },
				{ text: '$\\ce{CH}$', correct: true }
			],
			explain: 'The simplest whole-number ratio of 6 : 6 is 1 : 1.'
		},
		{
			kind: 'number',
			question:
				'A hydrocarbon has the empirical formula $\\ce{CH2}$ ($M_{\\text{emp}} = 14$) and a molar mass of 42 g/mol. How many hydrogen atoms are in one molecule?',
			answer: 6,
			unit: 'atoms',
			explain: '$42 \\div 14 = 3$, so the molecular formula is $\\ce{C3H6}$: 6 hydrogen atoms.'
		},
		{
			kind: 'choice',
			question:
				'A compound contains 12 g of carbon and 4 g of hydrogen. A student writes $\\ce{C3H}$. What went wrong?',
			choices: [
				{ text: 'Nothing: 12 : 4 is 3 : 1' },
				{
					text: 'They used the ratio of masses; in moles it is 1 : 4, so $\\ce{CH4}$',
					correct: true
				},
				{ text: 'They should have divided by the largest number, giving $\\ce{CH3}$' }
			],
			explain: 'Masses must become moles first: $12 \\div 12 = 1$ mol C and $4 \\div 1 = 4$ mol H.'
		}
	]
};

export default lesson;
