import type { Entity, Tone } from '@dfs/engine';
import { element, periodicTable } from '@dfs/kit-chem-2d';
import { counter, panel, rect, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/02-periodic-table/01-building-the-table.md
 * Element "cards" are built from math-2d: a rect with the symbol and the
 * relative atomic mass (from the kit) under it. Ids are `t<symbol>` so the
 * cards slide between the jumble, the rows and the two-family view.
 *
 * Numbers: Na − Li = 16.1, K − Na = 16.1, Cl − F = 16.5; (6.9 + 39.1) ÷ 2 = 23.0.
 * Eka-silicon 72 / 5.5 g/cm³ / XO₂ against germanium 72.6 / 5.3 g/cm³ / GeO₂.
 * Te 127.6 (Z 52) is heavier than I 126.9 (Z 53).
 */

type Entities = Record<string, Entity>;

/** The 16 cards, in order of relative atomic mass. */
const ORDER = [
	'Li',
	'Be',
	'B',
	'C',
	'N',
	'O',
	'F',
	'Na',
	'Mg',
	'Al',
	'Si',
	'P',
	'S',
	'Cl',
	'K',
	'Ca'
];

const FAMILY: Record<string, Tone> = {
	Li: 'blue',
	Na: 'blue',
	K: 'blue',
	Be: 'teal',
	Mg: 'teal',
	Ca: 'teal',
	F: 'accent',
	Cl: 'accent'
};

const mass = (sym: string) => element(sym)!.mass;

interface TileOpts {
	tone?: Tone;
	thick?: boolean;
	/** Text shown instead of the symbol ("?" for a gap). */
	label?: string;
	dashed?: boolean;
}

/** One element card centred on (x, y): ids t<id>, t<id>S, t<id>M. */
function tile(id: string, sym: string, x: number, y: number, o: TileOpts = {}): Entities {
	const tone = o.tone ?? FAMILY[sym];
	const out: Entities = {
		[`t${id}`]: rect(x - 25, y - 25, 50, 50, {
			tone: tone ?? 'muted',
			fill: tone ? 0.25 : 0.06,
			width: o.thick ? 3.5 : 1.5,
			dashed: o.dashed
		}),
		[`t${id}S`]: text(x, o.label ? y : y - 7, o.label ?? sym, {
			size: o.label ? 22 : 20,
			tone: o.label ? 'unknown' : undefined
		})
	};
	if (!o.label)
		out[`t${id}M`] = text(x, y + 15, mass(sym), { size: 14, tone: 'muted', bold: false });
	return out;
}

const gx = (col: number) => 70 + col * 58;
const gy = (row: number) => 100 + row * 64;

/** The 16 cards in mass order, wrapped into rows of `len`. */
function rows(len: number, thick: string[] = [], upTo = ORDER.length): Entities {
	const out: Entities = {};
	ORDER.slice(0, upTo).forEach((sym, i) =>
		Object.assign(
			out,
			tile(sym, sym, gx(i % len), gy(Math.floor(i / len)), { thick: thick.includes(sym) })
		)
	);
	return out;
}

const legend: Entities = {
	lgA: counter(40, 352, { r: 9, tone: 'blue' }),
	lgAt: text(56, 352, 'soft metals, fizz in water', { size: 15, anchor: 'start', bold: false }),
	lgB: counter(40, 380, { r: 9, tone: 'teal' }),
	lgBt: text(56, 380, 'light metals, burn brightly', { size: 15, anchor: 'start', bold: false }),
	lgC: counter(40, 408, { r: 9, tone: 'accent' }),
	lgCt: text(56, 408, 'poisonous, reactive gases', { size: 15, anchor: 'start', bold: false })
};

// ── Step 1: the jumble ─────────────────────────────────────────────────────
const JUMBLE: [string, number, number][] = [
	['Cl', 62, 78],
	['Li', 150, 92],
	['S', 236, 74],
	['Mg', 318, 96],
	['F', 410, 80],
	['Ca', 500, 90],
	['B', 80, 176],
	['Na', 170, 192],
	['O', 258, 170],
	['Al', 345, 186],
	['K', 440, 178],
	['C', 520, 196],
	['P', 60, 290],
	['Be', 155, 276],
	['Si', 250, 300],
	['N', 350, 280]
];

function jumble(): Entities {
	const out: Entities = {};
	for (const [sym, x, y] of JUMBLE) Object.assign(out, tile(sym, sym, x, y));
	return out;
}

// ── Step 2: wrap into rows ─────────────────────────────────────────────────
function wrapScene(len: number) {
	const lined = len === 7;
	return {
		scene: {
			entities: {
				...rows(len),
				...legend,
				verdict: text(670, 200, lined ? 'Families line up!' : 'Families scattered', {
					size: 18,
					tone: lined ? 'result' : 'muted'
				})
			}
		},
		metrics: { known: 63, len, gaps: 0, order: 'mass' }
	};
}

// ── Step 4: arsenic and the gaps ───────────────────────────────────────────
function gapGrid(revealed: boolean): Entities {
	const out: Entities = { ...rows(7, [], 16), ...legend };
	if (revealed) {
		Object.assign(
			out,
			tile('Ga', 'Ga', gx(2), gy(2), { label: '?', tone: 'unknown', dashed: true }),
			tile('Ge', 'Ge', gx(3), gy(2), { label: '?', tone: 'unknown', dashed: true }),
			tile('As', 'As', gx(4), gy(2)),
			tile('Se', 'Se', gx(5), gy(2)),
			tile('Br', 'Br', gx(6), gy(2))
		);
	} else {
		Object.assign(out, tile('As', 'As', 620, gy(2)));
		out.asL = text(620, 180, 'next: arsenic', { size: 16, tone: 'muted' });
	}
	return out;
}

// ── Step 5: the gaps filled ────────────────────────────────────────────────
function filledGrid(): Entities {
	return {
		...rows(7, [], 16),
		...legend,
		...tile('Ga', 'Ga', gx(2), gy(2), { tone: 'unknown' }),
		...tile('Ge', 'Ge', gx(3), gy(2), { tone: 'unknown' }),
		...tile('As', 'As', gx(4), gy(2)),
		...tile('Se', 'Se', gx(5), gy(2)),
		...tile('Br', 'Br', gx(6), gy(2))
	};
}

// ── Step 6: tellurium and iodine ───────────────────────────────────────────
function familyScene(order: string) {
	const byMass = order === 'mass';
	const [left, right] = byMass ? ['I', 'Te'] : ['Te', 'I'];
	const tone: Tone = byMass ? 'error' : 'result';
	return {
		scene: {
			entities: {
				famO: text(140, 50, 'oxygen family', { size: 15, tone: 'muted' }),
				famF: text(290, 50, 'fluorine family', { size: 15, tone: 'muted' }),
				...tile('O', 'O', 140, gy(0)),
				...tile('S', 'S', 140, gy(1)),
				...tile('Se', 'Se', 140, gy(2)),
				...tile('F', 'F', 290, gy(0)),
				...tile('Cl', 'Cl', 290, gy(1)),
				...tile('Br', 'Br', 290, gy(2)),
				...tile(left, left, 140, gy(3), { tone }),
				...tile(right, right, 290, gy(3), { tone }),
				teI: table(
					420,
					110,
					[
						['Element', 'Atomic number', 'Mass'],
						['Te', '52', '127.6'],
						['I', '53', '126.9']
					],
					{ colW: [100, 130, 90], rowH: 40, size: 15 }
				),
				verdict: text(
					580,
					290,
					byMass ? 'Iodine in the oxygen family: wrong' : 'Every element in its family',
					{ size: 18, tone }
				)
			}
		},
		metrics: { known: 63, len: 7, gaps: 2, order: byMass ? 'mass' : 'atomic number' }
	};
}

// ── Steps 7 and 8: the modern table ────────────────────────────────────────
const NOBLE: Record<string, Tone> = Object.fromEntries(
	['He', 'Ne', 'Ar', 'Kr', 'Xe', 'Rn', 'Og'].map((s) => [s, 'teal'])
);

const RULES = [
	'Order the elements, wrap into rows',
	'Families fall into columns',
	'Leave gaps for missing elements',
	'Gaps predict new elements',
	'Order by atomic number, not mass'
];

const lesson: LessonInput = {
	id: 'building-the-table',
	title: 'Mendeleev’s gaps: building the periodic table',
	summary:
		'In 1869 a chemistry teacher sorted 63 elements on cards, left empty spaces in his table, and described elements nobody had ever seen. Then they were found.',
	level: 'beginner',
	minutes: 9,
	version: 1,
	requires: ['elements-and-symbols', 'relative-atomic-mass'],
	metrics: [
		{ key: 'known', label: 'Elements known' },
		{ key: 'len', label: 'Row length' },
		{ key: 'gaps', label: 'Gaps left' },
		{ key: 'order', label: 'Ordered by' }
	],
	goals: [
		{
			text: 'Line up elements in order of relative atomic mass and see their properties repeat',
			step: 2
		},
		{ text: 'Show with numbers that a family’s masses follow a pattern', step: 3 },
		{ text: 'Explain why Mendeleev left gaps, and how his predictions were tested', step: 5 },
		{ text: 'Explain why the modern table is in order of atomic number, not mass', step: 6 }
	],
	steps: [
		{
			short: '63 cards',
			chapter: 'problem',
			title: 'How would you put 63 elements in order?',
			body: [
				'In 1869 chemists knew <b>63 elements</b>. Some were soft metals, some were poisonous gases, some were powders. Each seemed to follow its own rules.',
				'Dmitri Mendeleev, a chemistry teacher in Russia, was writing a textbook. He wrote each element on a card with its relative atomic mass, the average mass of its atoms. <b>Is there an order that makes sense of them all?</b>'
			],
			callout: {
				kind: 'concept',
				text: 'Here are 16 of his cards. Hydrogen is left out for now: it does not fit any family well.'
			},
			changes: ['+ 16 element cards, jumbled'],
			metrics: { known: 63, len: '?', gaps: '?', order: '?' },
			scene: {
				entities: {
					...jumble(),
					q1: text(665, 130, '63 elements known', { size: 20 }),
					q2: text(665, 162, 'in 1869', { size: 18, tone: 'muted' }),
					q: text(665, 260, '?', { size: 64, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Rows that repeat',
			chapter: 'explore',
			title: 'Line them up by mass, then wrap the line',
			body: [
				'Put the cards in order of mass, lightest first. Now wrap the line into rows, like words on a page. Drag the slider to change how long each row is.',
				'At one length the coloured families <b>line up in columns</b>: lithium, sodium and potassium fall under each other. Their properties come back after every 7 cards, like the days of the week.'
			],
			callout: {
				kind: 'tip',
				text: 'The noble gases, like neon and argon, had not been discovered in 1869. That is why rows of 7 work here; today’s rows have one more column.'
			},
			changes: [
				'~ cards slide into order of mass',
				'+ row-length slider',
				'+ family colours and legend'
			],
			metrics: wrapScene(5).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'len', label: 'Row length', min: 5, max: 9, step: 1, value: 5 }]
			},
			scene: wrapScene(5).scene,
			live: (v) => wrapScene(Number(v.len))
		},
		{
			short: 'Count the steps',
			chapter: 'derive',
			title: 'A family’s masses go up in steps',
			body: [
				'The pattern is in the numbers too. Going down from lithium to sodium adds 16.1 to the mass. Sodium to potassium adds 16.1 again. Fluorine to chlorine adds 16.5. Each new row adds <b>about 16</b>.',
				'So sodium sits halfway between lithium and potassium: $(6.9 + 39.1) \\div 2 = 23.0$, exactly sodium’s mass. A pattern that repeats like this is called <b>periodic</b>, which is where the table gets its name.'
			],
			callout: {
				kind: 'insight',
				text: 'In 1829 Johann Döbereiner noticed this “middle member” rule for groups of three, which he called triads. Mendeleev made it work for every element he knew.'
			},
			changes: ['~ grid fixed at rows of 7', '+ outline on Li, Na, K', '+ mass-step working'],
			metrics: { known: 63, len: 7, gaps: 0, order: 'mass' },
			scene: {
				entities: {
					...rows(7, ['Li', 'Na', 'K']),
					...legend,
					work: panel(
						470,
						80,
						300,
						[
							'Li 6.9 → Na 23.0: +16.1',
							'Na 23.0 → K 39.1: +16.1',
							'F 19.0 → Cl 35.5: +16.5',
							'$(6.9 + 39.1) \\div 2 = 23.0$'
						],
						{ title: 'Going down a column', size: 17, highlight: 3 }
					)
				}
			}
		},
		{
			short: 'Leave a gap?',
			chapter: 'predict',
			title: 'Where does arsenic go?',
			body: [
				'Mendeleev’s table also had rows for metals like iron, copper and zinc; we skip those here. The next element on his list for these columns was <b>arsenic</b>, 74.9. Arsenic forms compounds very like phosphorus does. The next free space is under aluminium. Where should it go?'
			],
			revealBody: [
				'<b>Under phosphorus, leaving two gaps.</b> Mendeleev trusted the families more than the strict order. He said the gaps belonged to elements nobody had found yet.',
				'Then selenium and bromine slot in under sulfur and chlorine, exactly where their properties say they belong.'
			],
			callout: {
				kind: 'concept',
				text: 'He called the missing elements eka-aluminium and eka-silicon: “eka” means “one more”, the next one down.'
			},
			changes: [
				'− mass-step working',
				'+ arsenic card',
				'~ (after you answer) arsenic moves under phosphorus',
				'+ (after you answer) two gaps, selenium and bromine'
			],
			metrics: { known: 63, len: 7, gaps: '?', order: 'mass' },
			predict: {
				question: 'Where should arsenic go?',
				choices: [
					{
						text: 'In the next empty space, under aluminium',
						hint: 'Arsenic behaves like phosphorus, not aluminium. Under aluminium it would break the family pattern.'
					},
					{ text: 'Under phosphorus, leaving two empty spaces', correct: true },
					{
						text: 'At the start of a new row',
						hint: 'Each row starts with a soft metal like potassium. Arsenic is nothing like lithium or sodium.'
					},
					{
						text: 'Leave arsenic out of the table',
						hint: 'Every element needs a place. There is one that matches how arsenic behaves.'
					}
				]
			},
			scene: { entities: gapGrid(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: gapGrid(true) },
							metrics: { known: 63, len: 7, gaps: 2, order: 'mass' }
						}
					: {}
		},
		{
			short: 'Predictions',
			chapter: 'insight',
			title: 'Describing an element nobody had seen',
			body: [
				'Mendeleev used the neighbours of each gap to describe the missing element. Eka-silicon should have a mass near 72, be a grey solid with density about 5.5 g/cm³, and form an oxide $\\ce{XO2}$, like silicon’s $\\ce{SiO2}$.',
				'In 1886 germanium was found. Its mass is 72.6, its density 5.3 g/cm³, and its oxide is $\\ce{GeO2}$. Gallium, found in 1875, filled the other gap. <b>The table had made a prediction, and it came true.</b>'
			],
			callout: {
				kind: 'insight',
				text: 'A good scientific idea does more than sort what we know. It makes predictions that could turn out wrong. Mendeleev’s could have failed, and didn’t.'
			},
			changes: ['+ predicted-versus-found table', '~ the gaps become gallium and germanium'],
			metrics: { known: 63, len: 7, gaps: 2, order: 'mass' },
			scene: {
				entities: {
					...filledGrid(),
					ekaT: text(617, 98, 'Eka-silicon → germanium', { size: 17 }),
					eka: table(
						462,
						125,
						[
							['', 'Predicted', 'Found'],
							['Mass', '72', '72.6'],
							['Density, g/cm³', '5.5', '5.3'],
							['Oxide', '$\\ce{XO2}$', '$\\ce{GeO2}$'],
							['Colour', 'grey', 'grey-white']
						],
						{ colW: [130, 90, 90], rowH: 40, size: 15 }
					)
				}
			}
		},
		{
			short: 'Mass or number?',
			chapter: 'derive',
			title: 'The one place mass order goes wrong',
			body: [
				'Mendeleev found a problem near the bottom. Iodine (126.9) is lighter than tellurium (127.6), so in mass order iodine comes first. That puts iodine in the oxygen family. But iodine behaves like chlorine and bromine. Switch the order and watch.',
				'In 1913 Henry Moseley found the true order: the <b>atomic number</b>, the number of protons. Tellurium has 52 and iodine 53. In number order, every element lands in its family.'
			],
			callout: {
				kind: 'warn',
				text: 'The modern periodic table is in order of atomic number, not mass. Mass order goes wrong in a few places, such as tellurium and iodine, argon and potassium, cobalt and nickel.'
			},
			changes: [
				'− other tiles',
				'~ two families slide into columns',
				'+ tellurium and iodine',
				'+ order toggle'
			],
			metrics: familyScene('mass').metrics,
			interact: {
				kind: 'toggle',
				key: 'order',
				label: 'Order by',
				value: 'mass',
				options: [
					{ value: 'mass', label: 'mass' },
					{ value: 'number', label: 'atomic number' }
				]
			},
			scene: familyScene('mass').scene,
			live: (v) => familyScene(String(v.order))
		},
		{
			short: 'The table today',
			chapter: 'insight',
			title: 'The modern periodic table',
			body: [
				'Today’s table has <b>118 elements</b> in order of atomic number. When the noble gases were found, from 1894 onwards, they did not break anything: they formed a whole new column at the right-hand edge.',
				'The middle block holds the metals Mendeleev kept in separate rows, like iron and copper. Look for gallium and germanium, the gaps he left, under aluminium and silicon.'
			],
			callout: { kind: 'concept', text: 'Element 101 is named mendelevium, after him.' },
			changes: [
				'− the two families and Te, I',
				'+ the full modern periodic table',
				'+ Ga and Ge highlighted'
			],
			metrics: { known: 118, len: 18, gaps: 0, order: 'atomic number' },
			scene: {
				entities: {
					pt: periodicTable(58, 40, {
						cell: 38,
						cellH: 36,
						fBlock: true,
						groupLabels: true,
						periodLabels: true,
						tones: NOBLE,
						highlight: ['Ga', 'Ge']
					}),
					cap: text(400, 408, '118 elements, in order of atomic number', { size: 16 })
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>In order of mass, elements’ properties <b>repeat</b>: wrap the list into rows and families fall into columns.</li><li>Down a family, masses go up in steps of about 16 near the top of the table: sodium (23.0) is halfway between lithium and potassium.</li><li>Mendeleev put each element in its family even if it meant <b>leaving a gap</b>.</li><li>His gaps predicted new elements; gallium and germanium were found with the properties he described.</li><li>The modern table is in order of <b>atomic number</b> (protons), which puts tellurium before iodine.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: how to read the table’s rows and columns, and what they tell you about an atom’s electrons.'
			},
			changes: ['~ table shrinks', '+ recap card'],
			metrics: { known: 118, len: 18, gaps: 0, order: 'atomic number' },
			scene: {
				entities: {
					pt: periodicTable(30, 90, {
						cell: 20,
						show: 'blank',
						tones: { ...NOBLE, Ga: 'unknown', Ge: 'unknown' },
						highlight: ['Ga', 'Ge']
					}),
					cap: text(210, 270, 'Ga and Ge: the gaps, filled', { size: 16 }),
					rules: panel(410, 70, 365, RULES, { title: 'Rules', size: 17 })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Why did Mendeleev leave empty spaces in his table?',
			choices: [
				{ text: 'He ran out of cards' },
				{ text: 'He thought those spaces belonged to elements not yet discovered', correct: true },
				{ text: 'The noble gases had to go there' },
				{ text: 'Those elements were too heavy to weigh' }
			],
			explain:
				'He kept every element in its family, even if that meant a gap, and said the gaps were for missing elements. Gallium and germanium later filled two of them.'
		},
		{
			kind: 'choice',
			question: 'The modern periodic table puts the elements in order of…',
			choices: [
				{ text: 'relative atomic mass' },
				{ text: 'the year they were found' },
				{ text: 'atomic number, the number of protons', correct: true },
				{ text: 'density' }
			],
			explain:
				'Moseley showed that atomic number is the true order. It fixes the one place where mass order goes wrong: tellurium (52) before iodine (53).'
		}
	]
};

export default lesson;
