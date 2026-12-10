import type { Entity, Tone } from '@dfs/engine';
import { periodicTable } from '@dfs/kit-chem-2d';
import { counter, panel, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/03-bonding/03-ionic-formulas.md
 * Ions are counters with their charge inside: positive ions `accent`,
 * negative ions `teal` (as in ionic-bonding). Charges are shown as rows of
 * small "+" and "−" blocks that line up when the charges cancel.
 *
 * Numbers: MgCl2 +2 − 2 = 0; Al2O3 lcm(3, 2) = 6 → 2 Al, 3 O; MgO lcm(2, 2) = 2;
 * Ca(OH)2 +2 − 2 = 0. Sliders Al 1–4, O 1–4: only 2 and 3 balance.
 */

type Entities = Record<string, Entity>;

const ION_CHARGES: Record<string, string> = {
	Li: '+1',
	Na: '+1',
	K: '+1',
	Mg: '+2',
	Ca: '+2',
	Al: '+3',
	N: '−3',
	O: '−2',
	S: '−2',
	F: '−1',
	Cl: '−1'
};

const ION_TONES: Record<string, Tone> = Object.fromEntries(
	Object.entries(ION_CHARGES).map(([el, c]): [string, Tone] => [
		el,
		c.startsWith('+') ? 'accent' : 'teal'
	])
);

// ── Step 3 ──────────────────────────────────────────────────────────────────
function mgScene(revealed: boolean): Entities {
	return {
		mg: counter(250, 200, { r: 26, tone: 'accent', text: '2+' }),
		cl0: counter(370, 200, { r: 30, tone: 'teal', text: '−' }),
		cl1: revealed
			? counter(370, 290, { r: 30, tone: 'teal', text: '−' })
			: counter(370, 290, { r: 30, tone: 'unknown', text: '?', opacity: 0.6 }),
		work: panel(
			480,
			120,
			280,
			[
				'$\\ce{Mg^2+}$: +2',
				'$\\ce{Cl-}$: −1 each',
				'Total must be 0',
				...(revealed ? ['$+2 - 1 - 1 = 0$'] : [])
			],
			{ size: 18, ...(revealed ? { highlight: 3 } : {}) }
		)
	};
}

// ── Step 4 ──────────────────────────────────────────────────────────────────
function balanceScene(al: number, ox: number) {
	const pos = 3 * al;
	const neg = 2 * ox;
	const ok = pos === neg;
	const out: Entities = {};
	for (let i = 0; i < al; i++)
		out[`al${i}`] = counter(70 + i * 60, 110, { r: 22, tone: 'accent', text: '3+' });
	for (let i = 0; i < ox; i++)
		out[`ox${i}`] = counter(70 + i * 70, 200, { r: 26, tone: 'teal', text: '2−' });
	out.plusL = text(90, 300, 'plus', { size: 16, tone: 'accent', anchor: 'end' });
	out.minusL = text(90, 350, 'minus', { size: 16, tone: 'teal', anchor: 'end' });
	for (let i = 0; i < pos; i++)
		out[`p${i}`] = counter(115 + i * 32, 300, { r: 14, tone: 'accent', text: '+' });
	for (let i = 0; i < neg; i++)
		out[`n${i}`] = counter(115 + i * 32, 350, { r: 14, tone: 'teal', text: '−' });
	const total = pos - neg;
	out.work = panel(
		520,
		90,
		250,
		[
			`Al: $${al} \\times (+3) = +${pos}$`,
			`O: $${ox} \\times (-2) = -${neg}$`,
			`Total: ${total > 0 ? `+${total}` : total < 0 ? `−${-total}` : '0'}`
		],
		{ size: 18, highlight: 2 }
	);
	out.verdict = text(645, 260, ok ? 'balanced: $\\ce{Al2O3}$' : 'not balanced yet', {
		size: 18,
		tone: ok ? 'result' : 'muted'
	});
	return {
		scene: { entities: out },
		metrics: { pos: `+${pos}`, neg: `−${neg}`, formula: ok ? 'Al₂O₃' : 'not balanced' }
	};
}

const lesson: LessonInput = {
	id: 'ionic-formulas',
	title: 'Writing ionic formulas: balancing charges',
	summary:
		'Salt is NaCl, but magnesium chloride is MgCl₂ and the coat on an aluminium pan is Al₂O₃. Balance the charges and every formula writes itself.',
	level: 'beginner',
	minutes: 8,
	version: 1,
	requires: ['ionic-bonding'],
	metrics: [
		{ key: 'pos', label: 'Positive charge' },
		{ key: 'neg', label: 'Negative charge' },
		{ key: 'formula', label: 'Formula' }
	],
	goals: [
		{ text: 'Read an ion’s charge from its group in the periodic table', step: 2 },
		{
			text: 'Explain why magnesium chloride is $\\ce{MgCl2}$: the charges add to zero',
			step: 3
		},
		{ text: 'Find the ratio of ions by balancing positive and negative charge', step: 4 },
		{
			text: 'Use the lowest common multiple to write any two-ion formula, and simplify it',
			step: 5
		},
		{ text: 'Write formulas with polyatomic ions, using brackets', step: 6 }
	],
	steps: [
		{
			short: 'Little numbers',
			chapter: 'problem',
			title: 'Why is salt NaCl, but magnesium chloride MgCl₂?',
			body: [
				'Table salt is $\\ce{NaCl}$: one sodium ion for every chloride ion. Magnesium chloride and aluminium oxide are ionic too, made of metal ions and non-metal ions.',
				'But their formulas have little numbers in them. Magnesium chloride is not MgCl. Aluminium oxide is not AlO. <b>How many of each ion</b> does each one need, and why?'
			],
			callout: {
				kind: 'concept',
				text: 'Aluminium pans and pressure cookers don’t rust away because a thin, tough layer of aluminium oxide forms on them in air.'
			},
			changes: ['+ three ionic compounds', '+ their formulas, two with ?', '+ the question'],
			metrics: { pos: '?', neg: '?', formula: '?' },
			scene: {
				entities: {
					n1: text(150, 110, 'sodium chloride', { size: 18 }),
					n2: text(400, 110, 'magnesium chloride', { size: 18 }),
					n3: text(650, 110, 'aluminium oxide', { size: 18 }),
					f1: text(150, 170, '$\\ce{NaCl}$', { size: 30 }),
					f2: text(400, 170, '$\\text{Mg}_?\\text{Cl}_?$', {
						size: 30
					}),
					f3: text(650, 170, '$\\text{Al}_?\\text{O}_?$', {
						size: 30
					}),
					u1: text(150, 230, 'table salt', { size: 16, tone: 'muted' }),
					u2: text(400, 230, 'in sea water; sets tofu', { size: 16, tone: 'muted' }),
					u3: text(650, 230, 'protects aluminium pans', { size: 16, tone: 'muted' }),
					q: text(400, 360, 'Where do the little numbers come from?', {
						size: 20,
						tone: 'unknown'
					})
				}
			}
		},
		{
			short: 'Charges from groups',
			chapter: 'explore',
			title: 'The group tells you the charge',
			body: [
				'From the last two lessons: metals lose their outer electrons and non-metals gain enough to make 8. So the group number tells you the charge.',
				'Groups 1, 2 and 13 lose 1, 2 and 3 electrons: they make <b>+1, +2 and +3</b> ions. Groups 15, 16 and 17 gain 3, 2 and 1: they make <b>−3, −2 and −1</b> ions.'
			],
			callout: {
				kind: 'tip',
				text: 'Metals in the middle block, like iron, can make more than one ion: $\\ce{Fe^2+}$ and $\\ce{Fe^3+}$. Their names say which: iron(II) and iron(III).'
			},
			changes: [
				'− the three compounds',
				'+ periodic table with ion charges',
				'+ the charge rule for each group'
			],
			metrics: { pos: '+1, +2, +3', neg: '−1, −2, −3', formula: '?' },
			scene: {
				entities: {
					pt: periodicTable(200, 70, {
						layout: 'main',
						periods: 4,
						cell: 50,
						show: 'symbol',
						groupLabels: true,
						highlight: Object.keys(ION_CHARGES),
						values: ION_CHARGES,
						tones: ION_TONES
					}),
					posRule: text(400, 320, 'Group 1: +1 · Group 2: +2 · Group 13: +3', {
						size: 18,
						tone: 'accent'
					}),
					negRule: text(400, 360, 'Group 15: −3 · Group 16: −2 · Group 17: −1', {
						size: 18,
						tone: 'teal'
					})
				}
			}
		},
		{
			short: 'Magnesium chloride',
			chapter: 'predict',
			title: 'How many chloride ions for each magnesium ion?',
			body: [
				'A magnesium ion is $\\ce{Mg^2+}$ and a chloride ion is $\\ce{Cl-}$. The whole compound has no overall charge. What is its formula?'
			],
			revealBody: [
				'<b>$\\ce{MgCl2}$</b>: one magnesium ion and two chloride ions. One $\\ce{Mg^2+}$ has +2. Each $\\ce{Cl-}$ brings −1, so it takes two to cancel it: $+2 - 1 - 1 = 0$.',
				'The small 2 after Cl means “two chloride ions”. It makes sense too: magnesium gives away 2 electrons, and each chlorine atom takes only 1.'
			],
			changes: [
				'+ a magnesium ion and a chloride ion',
				'+ charge panel',
				'~ (after you answer) a second chloride ion joins'
			],
			metrics: { pos: '+2', neg: '?', formula: '?' },
			predict: {
				question: '$\\ce{Mg^2+}$ and $\\ce{Cl-}$ make…',
				choices: [
					{
						text: '$\\ce{MgCl}$, one of each like salt',
						hint: 'Add the charges: +2 − 1 = +1. The compound would still be charged.'
					},
					{ text: '$\\ce{MgCl2}$', correct: true },
					{
						text: '$\\ce{Mg2Cl}$',
						hint: 'Two magnesium ions bring +4 and one chloride only −1: the total is +3.'
					},
					{
						text: '$\\ce{Mg2Cl4}$',
						hint: 'Its charges do cancel, but 2 : 4 is the same ratio as 1 : 2. A formula uses the smallest whole numbers.'
					}
				]
			},
			scene: { entities: mgScene(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: mgScene(true) },
							metrics: { pos: '+2', neg: '−2', formula: 'MgCl₂' }
						}
					: {}
		},
		{
			short: 'Balance the charges',
			chapter: 'explore',
			title: 'Find the mix where plus equals minus',
			body: [
				'Now aluminium oxide. Aluminium is in group 13, so its ion is $\\ce{Al^3+}$. Oxygen is in group 16: $\\ce{O^2-}$. Add ions with the sliders until the plus row and the minus row are the <b>same length</b>.',
				'Only one mix works with the fewest ions: <b>2 aluminium ions and 3 oxide ions</b>. Then there are 6 pluses and 6 minuses, so the formula is $\\ce{Al2O3}$.'
			],
			changes: [
				'− magnesium chloride',
				'+ aluminium and oxide ions',
				'+ rows of plus and minus charges',
				'+ two sliders'
			],
			metrics: balanceScene(1, 1).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'al', label: 'Aluminium ions', min: 1, max: 4, step: 1, value: 1 },
					{ key: 'ox', label: 'Oxide ions', min: 1, max: 4, step: 1, value: 1 }
				]
			},
			scene: balanceScene(1, 1).scene,
			live: (v) => balanceScene(Number(v.al), Number(v.ox))
		},
		{
			short: 'The quick way',
			chapter: 'derive',
			title: 'Use the lowest common multiple',
			body: [
				'Why does 2 and 3 work? The total plus charge must equal the total minus charge. The smallest number that both 3 and 2 divide into is <b>6</b>, their lowest common multiple. Six pluses take two $\\ce{Al^3+}$ ions. Six minuses take three $\\ce{O^2-}$ ions.',
				'A shortcut gives the same answer: swap the charge numbers over and write them as the small numbers. Then cancel down if you can: for $\\ce{Mg^2+}$ and $\\ce{O^2-}$ the swap gives $\\ce{Mg2O2}$, which simplifies to <b>$\\ce{MgO}$</b>.'
			],
			callout: {
				kind: 'warn',
				text: 'The small numbers count ions; they are not charges. In $\\ce{Al2O3}$ there are 2 aluminium ions, each +3, and 3 oxide ions, each −2. Always simplify: a formula is the smallest whole-number ratio.'
			},
			changes: [
				'− sliders, ions and charge rows',
				'+ the lowest-common-multiple working',
				'+ the swap shortcut',
				'+ the MgO example'
			],
			metrics: { pos: '+6', neg: '−6', formula: 'Al₂O₃' },
			scene: {
				entities: {
					work: panel(
						50,
						70,
						400,
						[
							'Charges: +3 and −2',
							'Lowest common multiple of 3 and 2: 6',
							'$6 \\div 3 = 2$ aluminium ions',
							'$6 \\div 2 = 3$ oxide ions',
							'Formula: $\\ce{Al2O3}$'
						],
						{ size: 18, highlight: 4 }
					),
					alIon: text(560, 100, '$\\ce{Al^3+}$', { size: 26 }),
					oIon: text(700, 100, '$\\ce{O^2-}$', { size: 26 }),
					swapA: segment(585, 120, 668, 190, { tone: 'accent', width: 2.5, arrow: 'end' }),
					swapB: segment(712, 120, 628, 190, { tone: 'teal', width: 2.5, arrow: 'end' }),
					swapF: text(645, 215, '$\\ce{Al2O3}$', { size: 30, tone: 'result' }),
					mgo1: text(630, 310, '$\\ce{Mg^2+}$ and $\\ce{O^2-}$', { size: 20 }),
					mgo2: text(630, 355, '$\\ce{Mg2O2}$ → $\\ce{MgO}$', { size: 20 })
				}
			}
		},
		{
			short: 'Ions in groups',
			chapter: 'technique',
			title: 'Some ions are groups of atoms',
			body: [
				'Some ions are small groups of atoms that stay together and carry one charge between them. The hydroxide ion, $\\ce{OH-}$, is one oxygen and one hydrogen with a charge of −1.',
				'Balance them the same way. Chuna, used in whitewash and paan, is calcium hydroxide: one $\\ce{Ca^2+}$ needs <b>two</b> $\\ce{OH-}$. Put the group in <b>brackets</b> and the 2 outside: $\\ce{Ca(OH)2}$.'
			],
			callout: {
				kind: 'tip',
				text: 'Without brackets, $\\ce{CaOH2}$ would mean one oxygen and two hydrogens. The brackets say “two whole OH groups”. When only one group is needed, leave the brackets off: sodium hydroxide is $\\ce{NaOH}$.'
			},
			changes: [
				'− the working',
				'+ table of group ions',
				'+ calcium hydroxide: one $\\ce{Ca^2+}$, two $\\ce{OH-}$'
			],
			metrics: { pos: '+2', neg: '−2', formula: 'Ca(OH)₂' },
			scene: {
				entities: {
					ions: table(
						40,
						70,
						[
							['Ion', 'Formula', 'Charge'],
							['hydroxide', '$\\ce{OH-}$', '−1'],
							['nitrate', '$\\ce{NO3-}$', '−1'],
							['carbonate', '$\\ce{CO3^2-}$', '−2'],
							['sulfate', '$\\ce{SO4^2-}$', '−2'],
							['ammonium', '$\\ce{NH4+}$', '+1']
						],
						{ colW: [150, 130, 90], rowH: 42, size: 17, highlightRow: 1 }
					),
					ca: counter(520, 150, { r: 26, tone: 'accent', text: '2+' }),
					oh0: counter(650, 110, { r: 24, tone: 'teal', text: 'OH' }),
					oh1: counter(650, 190, { r: 24, tone: 'teal', text: 'OH' }),
					caF: text(590, 270, '$\\ce{Ca(OH)2}$', { size: 28 }),
					caL: text(590, 315, 'chuna: calcium hydroxide', { size: 16, tone: 'muted' })
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>An ion’s charge comes from its group: +1, +2, +3 for groups 1, 2, 13; −3, −2, −1 for groups 15, 16, 17.</li><li>An ionic compound has <b>no overall charge</b>: the pluses and minuses cancel.</li><li>Use the lowest common multiple of the charges (or swap the numbers), then <b>simplify</b>.</li><li>The small numbers count ions; they are not charges.</li><li>Group ions go in <b>brackets</b> when you need more than one: $\\ce{Ca(OH)2}$.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: salt is not made of NaCl pairs. How do billions of ions stack up into a cube?'
			},
			changes: ['− the table', '+ the three formulas, solved'],
			metrics: { pos: '+1, +2, +6', neg: '−1, −2, −6', formula: 'NaCl, MgCl₂, Al₂O₃' },
			scene: {
				entities: {
					f1: text(150, 150, '$\\ce{NaCl}$', { size: 30 }),
					f2: text(400, 150, '$\\ce{MgCl2}$', { size: 30 }),
					f3: text(650, 150, '$\\ce{Al2O3}$', { size: 30 }),
					r1: text(150, 210, '1 $\\ce{Na+}$ : 1 $\\ce{Cl-}$', { size: 18 }),
					r2: text(400, 210, '1 $\\ce{Mg^2+}$ : 2 $\\ce{Cl-}$', { size: 18 }),
					r3: text(650, 210, '2 $\\ce{Al^3+}$ : 3 $\\ce{O^2-}$', { size: 18 }),
					s1: text(150, 260, '+1 − 1 = 0', { size: 16, tone: 'muted' }),
					s2: text(400, 260, '+2 − 2 = 0', { size: 16, tone: 'muted' }),
					s3: text(650, 260, '+6 − 6 = 0', { size: 16, tone: 'muted' }),
					rule: text(400, 350, 'Total charge = 0, smallest whole numbers', {
						size: 20,
						tone: 'result'
					})
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'Calcium forms $\\ce{Ca^2+}$ and oxygen forms $\\ce{O^2-}$. What is the formula of calcium oxide?',
			choices: [
				{ text: '$\\ce{Ca2O2}$' },
				{ text: '$\\ce{CaO2}$' },
				{ text: '$\\ce{Ca2O}$' },
				{ text: '$\\ce{CaO}$', correct: true }
			],
			explain:
				'One +2 cancels one −2, so one of each is enough. $\\ce{Ca2O2}$ simplifies to $\\ce{CaO}$.'
		},
		{
			kind: 'choice',
			question:
				'Sodium forms $\\ce{Na+}$ and oxygen forms $\\ce{O^2-}$. What is the formula of sodium oxide?',
			choices: [
				{ text: '$\\ce{Na2O}$', correct: true },
				{ text: '$\\ce{NaO2}$' },
				{ text: '$\\ce{NaO}$' },
				{ text: '$\\ce{Na2O2}$' }
			],
			explain: 'One oxide ion brings −2, so it needs two sodium ions, +1 each, to cancel it.'
		},
		{
			kind: 'number',
			question:
				'Aluminium hydroxide is made of $\\ce{Al^3+}$ and $\\ce{OH-}$ ions. How many hydroxide ions go with each aluminium ion?',
			answer: 3,
			unit: 'ions',
			explain: 'Three −1 charges cancel one +3, so the formula is $\\ce{Al(OH)3}$.'
		}
	]
};

export default lesson;
