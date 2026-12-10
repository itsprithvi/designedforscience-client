import type { Entity } from '@dfs/engine';
import { glass } from '@dfs/kit-chem-2d';
import { card, panel, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/07-mole-and-stoichiometry/10-titration-calculations.md
 * The vinegar bottle is built from `rect`s; the burette and flask are kit
 * glassware whose levels follow the slider; the three-line method is a row
 * of `card`s (ids card0…card3 shared by steps 4, 6 and 8).
 *
 * Numbers (kit masses): CH₃COOH + NaOH → CH₃COONa + H₂O, M(acid) 60.0.
 * 0.500 × 0.01660 = 0.00830 mol → ÷ 0.0100 dm³ = 0.830 mol/dm³ → × 60.0 =
 * 49.8 g/dm³ ≈ 5%. H₂SO₄ + 2NaOH: 0.100 × 0.0250 = 0.00250 mol → 0.00125
 * mol ÷ 0.0100 = 0.125 mol/dm³. Titres 16.65, 16.55, 16.60 → mean 16.60;
 * rough 17.20 → 0.860 mol/dm³ (4% high).
 */

type Entities = Record<string, Entity>;
type Tone = 'blue' | 'result' | 'unknown';

const PINK = '#f08cb8';
const EQ = '$\\ce{CH3COOH + NaOH -> CH3COONa + H2O}$';

function bottle(ok: boolean): Entities {
	return {
		bCap: rect(132, 140, 46, 16, { tone: 'ink', fill: 0.7 }),
		bNeck: rect(137, 156, 36, 44, { tone: 'muted', fill: 0.15 }),
		bBody: rect(100, 200, 110, 170, { tone: 'muted', fill: 0.15 }),
		bLab: rect(108, 240, 94, 80, { tone: 'given', fill: 0.25 }),
		bName: text(155, 262, 'vinegar', { size: 16 }),
		bPct: ok
			? text(155, 296, '5% acid ✓', { size: 16, tone: 'result', bold: true })
			: text(155, 296, '5% acid?', { size: 16, tone: 'unknown', bold: true })
	};
}

/** Burette over a conical flask; v = cm³ of alkali run in. */
function rig(x: number, v: number): Entities {
	const tenths = Math.round(v * 10);
	const pink = tenths >= 166;
	return {
		bur: glass('burette', x, 230, { h: 210, fill: 0.9 - (v / 50) * 0.8, liquid: 'muted' }),
		flask: glass('conical', x, 390, {
			fill: 0.3 + v / 100,
			liquid: pink ? PINK : 'muted',
			liquidAlpha: pink ? (tenths === 166 ? 0.35 : 0.65) : 0.15
		}),
		flaskL: text(x, 415, '10.0 cm³ of vinegar', { size: 16 }),
		burL: text(x + 25, 50, '0.500 mol/dm³ NaOH', { size: 16, anchor: 'start' })
	};
}

// ── Step 2: moles added ────────────────────────────────────────────────────
function addScene(v: number) {
	const tenths = Math.round(v * 10);
	const n = (0.5 * v) / 1000;
	const status =
		tenths < 166
			? 'acid still left: colourless'
			: tenths === 166
				? 'end point: acid moles = NaOH moles'
				: 'past the end point: pink';
	const out: Entities = {
		...rig(180, v),
		card: panel(
			340,
			90,
			430,
			[
				`NaOH added: ${v.toFixed(1)} cm³`,
				`$n = 0.500 \\times ${v.toFixed(1)} \\div 1000$`,
				`$= ${n.toFixed(5)}$ mol of NaOH`,
				status
			],
			{ size: 18, highlight: 2 }
		),
		per: text(555, 330, 'each cm³ of alkali adds 0.000500 mol', { size: 16, tone: 'muted' })
	};
	return {
		scene: { entities: out },
		metrics: { Vt: `${v.toFixed(1)} cm³`, n: `${n.toFixed(5)} mol`, c: '?' }
	};
}

// ── Step 3: volume bars ────────────────────────────────────────────────────
function barsScene(revealed: boolean): Entities {
	const mol = (y: number) =>
		revealed
			? text(560, y, '0.00830 mol', { size: 18, tone: 'result', anchor: 'start' })
			: text(560, y, '? mol', { size: 18, tone: 'unknown', anchor: 'start' });
	return {
		...rig(180, 16.6),
		vL: text(360, 122, 'vinegar: 10.0 cm³', { size: 16, anchor: 'start' }),
		vBar: rect(360, 135, 100, 32, { tone: 'given', fill: 0.4 }),
		vMol: mol(151),
		nL: text(360, 197, 'NaOH: 16.60 cm³', { size: 16, anchor: 'start' }),
		nBar: rect(360, 210, 166, 32, { tone: 'blue', fill: 0.4 }),
		nMol: mol(226),
		...(revealed
			? { match: text(500, 290, 'moles match, 1 : 1', { size: 20, tone: 'result' }) }
			: {})
	};
}

// ── Steps 4 and 6: the card row ────────────────────────────────────────────
function cardRow(labels: string[], arrows: string[], tones: Tone[]): Entities {
	const xs = [110, 300, 490, 680];
	const out: Entities = {};
	xs.forEach((x, i) => {
		out[`card${i}`] = card(x, 140, labels[i]!, { w: 150, h: 70, tone: tones[i], size: 15 });
	});
	for (let i = 0; i < 3; i++) {
		const x = (xs[i]! + xs[i + 1]!) / 2;
		out[`arr${i}`] = segment(x - 16, 140, x + 16, 140, { width: 2.5, arrow: 'end' });
		out[`arrL${i}`] = text(x, 82, arrows[i]!, { size: 16, tone: 'muted' });
	}
	out.st0 = text(205, 230, '1. moles of known', { size: 16 });
	out.st1 = text(395, 230, '2. mole ratio', { size: 16 });
	out.st2 = text(585, 230, '3. c of unknown', { size: 16 });
	return out;
}

function sulfuricScene(revealed: boolean): Entities {
	return {
		eq: text(400, 36, '$\\ce{H2SO4 + 2NaOH -> Na2SO4 + 2H2O}$', { size: 22 }),
		...cardRow(
			[
				'25.0 cm³ NaOH',
				'0.00250 mol NaOH',
				revealed ? '0.00125 mol acid' : '? mol acid',
				revealed ? '0.125 mol/dm³' : '? mol/dm³'
			],
			['$n = c \\times V$', 'ratio 2 : 1, so ÷ 2', '÷ 0.0100 dm³'],
			revealed ? ['blue', 'blue', 'result', 'result'] : ['blue', 'blue', 'unknown', 'unknown']
		),
		given: text(400, 290, '0.100 mol/dm³ NaOH · 10.0 cm³ of acid needed', {
			size: 17,
			tone: 'muted'
		})
	};
}

const RULES = [
	'End point: moles match the ratio',
	'1. $n = c \\times V$ (known)',
	'2. use the equation’s ratio',
	'3. $c = n \\div V$ (unknown)',
	'Volumes in dm³ (cm³ ÷ 1000)',
	'g/dm³ = mol/dm³ × M'
];

const lesson: LessonInput = {
	id: 'titration-calculations',
	title: 'Titration calculations',
	summary:
		'A vinegar bottle says 5% acid. One titration and three lines of working tell you whether the label is true.',
	level: 'intermediate',
	minutes: 9,
	version: 1,
	requires: ['concentration', 'titration'],
	metrics: [
		{ key: 'Vt', label: 'Titre' },
		{ key: 'n', label: 'Moles' },
		{ key: 'c', label: 'Concentration' }
	],
	goals: [
		{
			text: 'See that at the end point the moles of acid and alkali match the equation’s ratio',
			step: 3
		},
		{
			text: 'Use the three steps: $n = c \\times V$ for the known solution, the mole ratio, $c = n \\div V$ for the unknown',
			step: 4
		},
		{ text: 'Turn a concentration in mol/dm³ into g/dm³ to check a label', step: 5 },
		{ text: 'Handle a 1 : 2 mole ratio, and use the mean of concordant titres', step: 7 }
	],
	steps: [
		{
			short: 'Is the label true?',
			chapter: 'problem',
			title: 'Is this vinegar really 5% acid?',
			body: [
				'A bottle of vinegar says it is <b>5% acid</b>: 5 g of ethanoic acid (acetic acid), $\\ce{CH3COOH}$, in every 100 cm³. A food lab checks it with a titration.',
				'10.0 cm³ of the vinegar, with a few drops of phenolphthalein, needs <b>16.60 cm³</b> of 0.500 mol/dm³ sodium hydroxide to reach the end point. <b>What is the acid’s concentration, and is the label true?</b>'
			],
			callout: {
				kind: 'concept',
				text: `The reaction is ${EQ}. Phenolphthalein stays colourless in acid and turns pink once there is a drop of alkali to spare.`
			},
			changes: [
				'+ vinegar bottle',
				'+ burette over a flask of vinegar',
				'+ the titre and the question'
			],
			metrics: { Vt: '16.60 cm³', n: '?', c: '?' },
			scene: {
				entities: {
					...bottle(false),
					...rig(560, 16.6),
					t1: text(350, 230, 'titre: 16.60 cm³', { size: 20 }),
					t2: text(350, 280, 'concentration = ?', { size: 20, tone: 'unknown', bold: true })
				}
			}
		},
		{
			short: 'Count the moles',
			chapter: 'explore',
			title: 'Moles of alkali, drop by drop',
			body: [
				'Drag the slider to run in sodium hydroxide. Every cm³ from the burette carries $0.500 \\times 0.001 = 0.000500$ mol of $\\ce{NaOH}$, and each $\\ce{NaOH}$ uses up one acid molecule.',
				'The flask turns pink at <b>16.6 cm³</b>, when the last acid is used up. At that moment the moles of $\\ce{NaOH}$ added, $0.500 \\times 0.0166 = 0.00830$ mol, <b>equal the moles of acid that were in the flask</b>.'
			],
			callout: {
				kind: 'tip',
				text: 'The burette turns a volume into moles for you, because you know the alkali’s concentration. That is why the alkali must be a standard solution, made up accurately.'
			},
			changes: [
				'− the bottle',
				'+ moles-added card',
				'~ burette and flask follow the slider',
				'+ volume slider'
			],
			metrics: addScene(0).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'v', label: 'NaOH added (cm³)', min: 0, max: 24, step: 0.2, value: 0 }]
			},
			scene: addScene(0).scene,
			live: (vars) => addScene(Number(vars.v))
		},
		{
			short: 'At the end point',
			chapter: 'predict',
			title: 'What is equal at the end point?',
			body: [
				`At the end point, 10.0 cm³ of vinegar has reacted with 16.60 cm³ of sodium hydroxide. The equation is ${EQ}.`,
				'At the end point, what is the same for the acid and the alkali?'
			],
			revealBody: [
				'<b>The number of moles, in the ratio of the equation.</b> Here the ratio is 1 : 1, so 0.00830 mol of $\\ce{NaOH}$ has met 0.00830 mol of acid. The volumes differ because the concentrations differ: the vinegar is more concentrated, so less of it holds the same number of moles.'
			],
			callout: {
				kind: 'insight',
				text: 'A titration counts particles, not cm³. The equation tells you how many of each must meet.'
			},
			changes: [
				'− the card and slider',
				'+ volume bars for acid and alkali',
				'~ (after you answer) the moles appear'
			],
			metrics: { Vt: '16.60 cm³', n: '?', c: '?' },
			predict: {
				question: 'At the end point, the acid and the alkali have the same…',
				choices: [
					{
						text: 'volume',
						hint: 'Look at the bars: 10.0 cm³ of vinegar and 16.60 cm³ of alkali. The volumes are different.'
					},
					{
						text: 'concentration',
						hint: 'The concentrations can be anything. The indicator changes when one runs out of particles to react with.'
					},
					{ text: 'number of moles, in the equation’s ratio', correct: true }
				]
			},
			scene: { entities: barsScene(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: barsScene(true) },
							metrics: { Vt: '16.60 cm³', n: '0.00830 mol', c: '?' }
						}
					: {}
		},
		{
			short: 'Three lines',
			chapter: 'derive',
			title: 'From titre to concentration',
			body: [
				'Every titration calculation takes three lines. <b>1.</b> Moles of the solution you know: $n = c \\times V = 0.500 \\times 0.01660 = 0.00830$ mol of $\\ce{NaOH}$. <b>2.</b> The mole ratio from the equation, 1 : 1: 0.00830 mol of acid.',
				'<b>3.</b> Concentration of the unknown: $c = n \\div V = 0.00830 \\div 0.0100 = $ <b>0.830 mol/dm³</b>. It is the reacting-mass method from earlier, with $c \\times V$ in place of mass ÷ molar mass.'
			],
			callout: {
				kind: 'tip',
				text: 'Write every volume in dm³ before you use it: 16.60 cm³ = 0.01660 dm³ and 10.0 cm³ = 0.0100 dm³.'
			},
			changes: ['− the bars', '+ four cards: known → moles → moles → unknown', '+ the working'],
			metrics: { Vt: '16.60 cm³', n: '0.00830 mol', c: '0.830 mol/dm³' },
			scene: {
				entities: {
					...cardRow(
						['16.60 cm³ NaOH', '0.00830 mol NaOH', '0.00830 mol acid', '0.830 mol/dm³'],
						['$n = c \\times V$', 'ratio 1 : 1', '$c = n \\div V$'],
						['blue', 'blue', 'blue', 'result']
					),
					work: panel(
						160,
						270,
						480,
						[
							'$n = 0.500 \\times 0.01660 = 0.00830$ mol',
							'$c = 0.00830 \\div 0.0100 = 0.830$ mol/dm³'
						],
						{ size: 18, highlight: 1 }
					)
				}
			}
		},
		{
			short: 'Check the label',
			chapter: 'technique',
			title: '0.830 mol/dm³ in grams',
			body: [
				'The label is in grams, so turn moles into grams. Ethanoic acid has $M = 60.0$ g/mol, so 0.830 mol/dm³ is $0.830 \\times 60.0 = $ <b>49.8 g/dm³</b>.',
				'100 cm³ is a tenth of a dm³, so it holds 4.98 g of acid: <b>5% to the nearest whole number</b>. The label is true.'
			],
			callout: {
				kind: 'tip',
				text: 'Concentration in g/dm³ = concentration in mol/dm³ × molar mass. It works the other way too: divide g/dm³ by $M$.'
			},
			changes: [
				'− the cards',
				'+ the vinegar bottle again',
				'+ grams working',
				'~ the label gets a tick'
			],
			metrics: { Vt: '16.60 cm³', n: '0.00830 mol', c: '49.8 g/dm³' },
			scene: {
				entities: {
					...bottle(true),
					work: panel(
						330,
						100,
						440,
						[
							'$M(\\ce{CH3COOH}) = 60.0$ g/mol',
							'$0.830 \\times 60.0 = 49.8$ g/dm³',
							'in 100 cm³: $49.8 \\div 10 = 4.98$ g',
							'4.98 g per 100 cm³ ≈ 5%'
						],
						{ size: 18, highlight: 3 }
					)
				}
			}
		},
		{
			short: 'A 1 : 2 acid',
			chapter: 'technique',
			title: 'How concentrated is the sulfuric acid?',
			body: [
				'25.0 cm³ of 0.100 mol/dm³ sodium hydroxide is neutralised by 10.0 cm³ of sulfuric acid. Each $\\ce{H2SO4}$ reacts with <b>two</b> $\\ce{NaOH}$.',
				'What is the concentration of the sulfuric acid, in mol/dm³?'
			],
			revealBody: [
				'<b>0.125 mol/dm³.</b> $n(\\ce{NaOH}) = 0.100 \\times 0.0250 = 0.00250$ mol. Two alkali for each acid, so $0.00250 \\div 2 = 0.00125$ mol of $\\ce{H2SO4}$. $c = 0.00125 \\div 0.0100 = 0.125$ mol/dm³.'
			],
			callout: {
				kind: 'warn',
				text: 'Don’t assume 1 : 1. Read the ratio from the balanced equation every time: here a 1 : 1 guess gives 0.250 mol/dm³, twice the real answer.'
			},
			changes: [
				'~ the cards: sulfuric acid',
				'+ the 1 : 2 equation',
				'~ (after you answer) the acid cards fill in'
			],
			metrics: { Vt: '10.0 cm³', n: '0.00250 mol', c: '?' },
			interact: {
				kind: 'input',
				prompt: 'Concentration of $\\ce{H2SO4}$: … mol/dm³',
				answer: 0.125,
				tolerance: 0.002,
				hints: [
					{
						values: [0.25],
						text: 'That treats the reaction as 1 : 1. Each acid needs two NaOH, so halve the moles.'
					},
					{
						values: [0.5],
						text: 'The ratio is the other way round: there are half as many acid moles as NaOH moles, not twice as many.'
					},
					{
						values: [0.00125],
						text: 'That is the moles of acid. Divide by the acid’s volume, 0.0100 dm³.'
					}
				],
				otherHint: 'Moles of NaOH = 0.100 × 0.0250. Halve for the acid, then divide by 0.0100 dm³.'
			},
			scene: { entities: sulfuricScene(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: sulfuricScene(true) },
							metrics: { Vt: '10.0 cm³', n: '0.00250 mol', c: '0.125 mol/dm³' }
						}
					: {}
		},
		{
			short: 'Which titre?',
			chapter: 'insight',
			title: 'Use the mean of the concordant titres',
			body: [
				'As in the titration lesson, the first, rough run overshoots, and you repeat until the titres are <b>concordant</b>, within 0.10 cm³ of each other. Runs 1–3 are 16.65, 16.55 and 16.60 cm³; their mean is <b>16.60 cm³</b>, the titre used all through this lesson.',
				'Using the rough 17.20 cm³ instead would give 0.860 mol/dm³: the vinegar would seem about 4% stronger than it really is. The care at the burette decides the answer in the calculation.'
			],
			callout: {
				kind: 'tip',
				text: 'Measure the vinegar with a pipette and a pipette filler, never by mouth, and wear goggles: 0.500 mol/dm³ sodium hydroxide harms eyes.'
			},
			changes: [
				'~ the cards: replaced by a results table',
				'+ answers with the mean and with the rough titre'
			],
			metrics: { Vt: '16.60 cm³ (mean)', n: '0.00830 mol', c: '0.830 mol/dm³' },
			scene: {
				entities: {
					res: table(
						40,
						80,
						[
							['run', 'titre (cm³)'],
							['rough', '17.20'],
							['1', '16.65'],
							['2', '16.55'],
							['3', '16.60'],
							['mean of 1–3', '16.60']
						],
						{ colW: [150, 130], rowH: 38, header: true, size: 17, highlightRow: 5 }
					),
					good: panel(
						390,
						80,
						380,
						['$c = 0.500 \\times 0.01660 \\div 0.0100$', '= 0.830 mol/dm³'],
						{ title: 'with the mean', size: 18, highlight: 1 }
					),
					bad: panel(
						390,
						230,
						380,
						['$c = 0.500 \\times 0.01720 \\div 0.0100$', '= 0.860 mol/dm³: 4% too high'],
						{ title: 'with the rough titre', size: 18 }
					)
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>At the end point, the moles of acid and alkali match the <b>ratio in the balanced equation</b>, not their volumes.</li><li>Three lines: <b>$n = c \\times V$</b> for the solution you know; × the mole ratio; <b>$c = n \\div V$</b> for the unknown.</li><li>Put every volume in dm³: 16.60 cm³ = 0.01660 dm³.</li><li>Multiply mol/dm³ by the molar mass to get g/dm³: the vinegar’s 0.830 mol/dm³ is 49.8 g/dm³, about 5%.</li><li>Use the mean of concordant titres, and check the ratio: sulfuric acid reacts 1 : 2 with sodium hydroxide.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: you can now count particles by mass, by gas volume and in solution. The next module looks inside the atom to see why elements behave as they do.'
			},
			changes: ['− the results table', '+ the method as a column of cards', '+ recap card'],
			metrics: { Vt: '16.60 cm³', n: '0.00830 mol', c: '0.830 mol/dm³' },
			scene: {
				entities: (() => {
					const labels = [
						'known: $c$ and $V$',
						'$n = c \\times V$',
						'× mole ratio',
						'unknown: $c = n \\div V$'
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
			kind: 'number',
			question:
				'20.0 cm³ of 0.100 mol/dm³ NaOH neutralises 25.0 cm³ of HCl ($\\ce{HCl + NaOH -> NaCl + H2O}$). What is the concentration of the HCl in mol/dm³?',
			answer: 0.08,
			tolerance: 0.001,
			unit: 'mol/dm³',
			explain:
				'$n(\\ce{NaOH}) = 0.100 \\times 0.0200 = 0.00200$ mol = $n(\\ce{HCl})$; $c = 0.00200 \\div 0.0250 = 0.0800$ mol/dm³.'
		},
		{
			kind: 'choice',
			question:
				'$\\ce{H2SO4 + 2NaOH -> Na2SO4 + 2H2O}$. 0.0020 mol of NaOH reacts with how many moles of $\\ce{H2SO4}$?',
			choices: [
				{ text: '0.0020 mol' },
				{ text: '0.0040 mol' },
				{ text: '0.0010 mol', correct: true }
			],
			explain: 'The ratio is 1 : 2, so the acid needs half as many moles as the alkali.'
		},
		{
			kind: 'choice',
			question:
				'A student’s titres are 24.10, 24.60, 24.15 and 24.20 cm³. Which mean titre should be used?',
			choices: [{ text: '24.26 cm³' }, { text: '24.15 cm³', correct: true }, { text: '24.20 cm³' }],
			explain:
				'24.60 is not concordant with the others, so leave it out: $(24.10 + 24.15 + 24.20) \\div 3 = 24.15$ cm³.'
		}
	]
};

export default lesson;
