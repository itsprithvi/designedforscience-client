import type { Entity, Tone } from '@dfs/engine';
import { atom, element, ELEMENTS, periodicTable, shellsOf } from '@dfs/kit-chem-2d';
import { panel, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/02-periodic-table/02-groups-and-periods.md
 * Electron arrangements come from the kit's shellsOf (2, 8, 8 model, Z 1–20);
 * periods and groups from element(). Period = number of shells; outer
 * electrons = group (groups 1–2) or group − 10 (groups 13–18), helium 2.
 * Checks: Mg 2,8,2 (3, 2); Cl 2,8,7 (3, 17); P 2,8,5 = 15.
 */

type Entities = Record<string, Entity>;

const name = (z: number) => element(z)!.name.toLowerCase();

const outerOf = (z: number) => shellsOf(z).at(-1)!;

const TABLE = { y: 60, cell: 38, cellH: 36 };

/** Tones for every element in one period and one group of the full table. */
function rowAndColumn(period: number, group: number): Record<string, Tone> {
	const out: Record<string, Tone> = {};
	for (const el of ELEMENTS) {
		if (el.block === 'f') continue;
		if (el.period === period) out[el.symbol] = 'blue';
		if (el.group === group) out[el.symbol] = 'accent';
	}
	return out;
}

/** The main-group table used in steps 3, 4 and 7. */
const mainTable = (x: number, highlight: string[], blank = false) =>
	periodicTable(x, 80, {
		layout: 'main',
		periods: 4,
		cell: 46,
		show: blank ? 'blank' : 'number',
		groupLabels: true,
		periodLabels: true,
		highlight
	});

/** A big atom on the left with the element's symbol in the nucleus. */
const bigAtom = (z: number, label: string) =>
	atom(190, 220, shellsOf(z), {
		nucleus: element(z)!.symbol,
		r0: 32,
		gap: 22,
		outerTone: 'accent',
		label
	});

// ── Step 3: build and look ─────────────────────────────────────────────────
function buildScene(z: number) {
	const el = element(z)!;
	const shells = shellsOf(z);
	const outer = outerOf(z);
	const groupRule =
		el.group <= 2
			? `group ${el.group} = ${outer} outer electron${outer === 1 ? '' : 's'}`
			: z === 2
				? 'group 18: full first shell'
				: `group ${el.group} = ${outer} outer electrons`;
	return {
		scene: {
			entities: {
				at: bigAtom(z, name(z)),
				mt: mainTable(395, [el.symbol]),
				arr: text(579, 310, `${name(z)}: ${shells.join(', ')}`, { size: 20 }),
				rule1: text(
					579,
					345,
					`period ${el.period} = ${shells.length} shell${shells.length === 1 ? '' : 's'}`,
					{ size: 16, tone: 'muted', bold: false }
				),
				rule2: text(579, 373, groupRule, { size: 16, tone: 'muted', bold: false })
			}
		},
		metrics: {
			el: name(z),
			period: el.period,
			group: el.group,
			shells: shells.length,
			outer
		}
	};
}

// ── Step 4: chlorine ───────────────────────────────────────────────────────
function chlorineScene(revealed: boolean): Entities {
	return {
		at: bigAtom(17, 'chlorine: 2, 8, 7'),
		mt: mainTable(395, revealed ? ['Cl'] : [], !revealed),
		arr: text(579, 310, revealed ? 'period 3, group 17' : 'Cl = ?', {
			size: 20,
			tone: revealed ? 'result' : 'unknown'
		})
	};
}

// ── Step 6: three alkali atoms ─────────────────────────────────────────────
const small = (x: number, z: number) =>
	atom(x, 200, shellsOf(z), {
		nucleus: element(z)!.symbol,
		r0: 28,
		gap: 18,
		outerTone: 'accent',
		label: `${name(z)}: ${shellsOf(z).join(', ')}`
	});

// ── Step 7: phosphorus ─────────────────────────────────────────────────────
function phosphorusScene(revealed: boolean): Entities {
	const out: Entities = {
		mt: mainTable(40, ['P']),
		work: panel(
			440,
			80,
			330,
			[
				'period 3 → 3 shells: 2, 8, ?',
				'group 15 → 15 − 10 = 5 outer',
				revealed ? '$2 + 8 + 5 = 15$ electrons' : 'total electrons = ?'
			],
			{ title: 'Phosphorus: period 3, group 15', size: 17, ...(revealed ? { highlight: 2 } : {}) }
		)
	};
	if (revealed)
		out.p = atom(605, 330, shellsOf(15), {
			nucleus: 'P',
			r0: 24,
			gap: 18,
			outerTone: 'accent'
		});
	return out;
}

const RULES = [
	'Period = row = number of shells',
	'Group = column = family',
	'Groups 1–2: outer electrons = group',
	'Groups 13–18: group − 10',
	'Same group, same outer electrons'
];

const lesson: LessonInput = {
	id: 'groups-and-periods',
	title: 'Groups and periods: reading the table',
	summary:
		'Every element has an address, a row and a column. Read it right and it tells you how the atom’s electrons are arranged, without counting a single one.',
	level: 'beginner',
	minutes: 8,
	version: 1,
	requires: ['building-the-table', 'electron-shells'],
	metrics: [
		{ key: 'el', label: 'Element' },
		{ key: 'period', label: 'Period' },
		{ key: 'group', label: 'Group' },
		{ key: 'shells', label: 'Shells' },
		{ key: 'outer', label: 'Outer electrons' }
	],
	goals: [
		{ text: 'Name the rows (periods) and columns (groups) of the periodic table', step: 2 },
		{
			text: 'Link the period to the number of electron shells and the group to the outer electrons',
			step: 3
		},
		{ text: 'Explain why each period starts a new shell', step: 5 },
		{ text: 'Explain why elements in the same group behave alike', step: 6 },
		{ text: 'Work out an atom’s electron arrangement from its address', step: 7 }
	],
	steps: [
		{
			short: 'An address',
			chapter: 'problem',
			title: 'What does an element’s address tell you?',
			body: [
				'A cinema ticket that says “row F, seat 12” tells you exactly where to sit. Every element in the periodic table has an address too. Magnesium is in <b>row 3, column 2</b>.',
				'Can that address tell you anything about a magnesium atom: how its electrons are arranged, or how it will behave?'
			],
			callout: {
				kind: 'concept',
				text: 'In the last lesson you saw how Mendeleev built the table. Now you will learn to read it.'
			},
			changes: ['+ periodic table', '+ magnesium highlighted'],
			metrics: { el: 'magnesium', period: '?', group: '?', shells: '?', outer: '?' },
			scene: {
				entities: {
					pt: periodicTable(58, TABLE.y, {
						cell: TABLE.cell,
						cellH: TABLE.cellH,
						groupLabels: true,
						periodLabels: true,
						highlight: ['Mg']
					}),
					cap1: text(400, 350, 'magnesium: row 3, column 2', { size: 18 }),
					cap2: text(400, 390, 'shells = ? · outer electrons = ?', { size: 18, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Rows and columns',
			chapter: 'explore',
			title: 'Periods are rows, groups are columns',
			body: [
				'The rows are called <b>periods</b>. There are 7, numbered from the top. The columns are called <b>groups</b>. There are 18, numbered from the left.',
				'So magnesium is in <b>period 3, group 2</b>. The 10 short columns in the middle, groups 3 to 12, are the transition metals; a later lesson is about them.'
			],
			callout: {
				kind: 'tip',
				text: 'Some books number only the main groups, 1 to 8 (or I to VIII), skipping the middle. Then groups 13 to 18 are called 3 to 8: chlorine’s group 17 is “group 7”.'
			},
			changes: ['+ period 3 tinted', '+ group 2 tinted', '~ caption names periods and groups'],
			metrics: { el: 'magnesium', period: 3, group: 2, shells: '?', outer: '?' },
			scene: {
				entities: {
					pt: periodicTable(58, TABLE.y, {
						cell: TABLE.cell,
						cellH: TABLE.cellH,
						groupLabels: true,
						periodLabels: true,
						highlight: ['Mg'],
						tones: rowAndColumn(3, 2)
					}),
					cap1: text(400, 350, 'a period is a row: 7 of them', { size: 18, tone: 'blue' }),
					cap2: text(400, 385, 'a group is a column: 18 of them', { size: 18, tone: 'accent' })
				}
			}
		},
		{
			short: 'Build and look',
			chapter: 'explore',
			title: 'Add protons one by one',
			body: [
				'Drag the slider to add protons, from hydrogen (1) to calcium (20). Each new proton brings one more electron. Watch where the electron goes, and where the element sits.',
				'Two patterns appear. The <b>period</b> is the number of shells. In groups 1 and 2 the <b>group</b> is the number of outer electrons; in groups 13 to 18 it is that number plus 10.'
			],
			callout: {
				kind: 'concept',
				text: 'Hydrogen has 1 outer electron, so it is drawn at the top of group 1. But it is a gas and does not behave like the metals below it; many tables set it slightly apart.'
			},
			changes: ['− full table', '+ atom you build', '+ main-group table', '+ atomic-number slider'],
			metrics: buildScene(11).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'z', label: 'Atomic number', min: 1, max: 20, step: 1, value: 11 }]
			},
			scene: buildScene(11).scene,
			live: (v) => buildScene(Number(v.z))
		},
		{
			short: 'Find chlorine',
			chapter: 'predict',
			title: 'Where does chlorine sit?',
			body: [
				'A chlorine atom has 17 electrons, arranged <b>2, 8, 7</b>. Without looking it up, which period and group is it in?'
			],
			revealBody: [
				'<b>Period 3, group 17.</b> Three shells, so period 3. Seven outer electrons, so group 7 + 10 = 17, one place before the full shells of group 18.'
			],
			callout: {
				kind: 'insight',
				text: 'The address and the arrangement carry the same information. Give a chemist either one and they can write the other.'
			},
			changes: [
				'~ atom shows chlorine',
				'~ table cells blank',
				'~ (after you answer) cells fill in, chlorine highlighted'
			],
			metrics: { el: 'chlorine', period: '?', group: '?', shells: 3, outer: 7 },
			predict: {
				question: 'Chlorine, 2, 8, 7, is in…',
				choices: [
					{ text: 'period 3, group 17', correct: true },
					{
						text: 'period 7, group 3',
						hint: 'That swaps them. The number of shells gives the period, and chlorine has 3 shells.'
					},
					{
						text: 'period 2, group 17',
						hint: 'Count every shell, the first one too: 2, 8, 7 is three shells.'
					},
					{
						text: 'period 3, group 18',
						hint: 'Group 18 atoms have a full outer shell of 8. Chlorine has 7, one short.'
					}
				]
			},
			scene: { entities: chlorineScene(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: chlorineScene(true) },
							metrics: { el: 'chlorine', period: 3, group: 17, shells: 3, outer: 7 }
						}
					: {}
		},
		{
			short: 'A new shell',
			chapter: 'derive',
			title: 'Why each period starts a new shell',
			body: [
				'Neon, element 10, has electrons 2, 8. Its second shell holds 8, and it is full. Sodium’s 11th electron cannot fit, so it starts a <b>third shell</b>. That is why sodium starts a new row.',
				'Every period ends when a shell is full and starts with an electron in a new shell. So the <b>period number is the number of shells</b>, and as you move along a row the outer shell fills up, one electron per step.'
			],
			callout: {
				kind: 'concept',
				text: 'Helium (2) has only one shell, and 2 fills it. That is why helium sits in group 18 with the other full-shell atoms, not in group 2.'
			},
			changes: ['− atom and table', '+ neon and sodium atoms', '+ address rules'],
			metrics: { el: 'sodium', period: 3, group: 1, shells: 3, outer: 1 },
			scene: {
				entities: {
					ne: atom(200, 150, [2, 8], {
						nucleus: 'Ne',
						r0: 32,
						gap: 22,
						outerTone: 'accent',
						label: 'neon: 2, 8 (full)'
					}),
					na: atom(520, 150, [2, 8, 1], {
						nucleus: 'Na',
						r0: 32,
						gap: 22,
						outerTone: 'accent',
						label: 'sodium: 2, 8, 1 (new shell)'
					}),
					rules: panel(
						140,
						290,
						520,
						[
							'period = number of shells',
							'group 1 or 2: outer electrons = group',
							'group 13 to 18: outer electrons = group − 10'
						],
						{ title: 'Reading an address', size: 17, lineH: 30 }
					)
				}
			}
		},
		{
			short: 'Families',
			chapter: 'insight',
			title: 'Why a group is a family',
			body: [
				'Lithium, sodium and potassium have different numbers of shells, but each has <b>one electron in its outer shell</b>. When atoms react, it is the outer electrons that do the work.',
				'So atoms in the same group react in similar ways. That is why they form a family, and why Mendeleev’s columns worked before anyone knew about electrons.'
			],
			callout: {
				kind: 'warn',
				text: 'Neighbours in a row are not alike. Sodium and magnesium sit side by side but have 1 and 2 outer electrons, and behave differently. Look down a column, not along a row, to find a family.'
			},
			changes: [
				'− neon and the panel',
				'+ lithium and potassium',
				'~ sodium moves into a row of three'
			],
			metrics: { el: 'group 1', period: '2, 3, 4', group: 1, shells: '2, 3, 4', outer: 1 },
			scene: {
				entities: {
					li: small(140, 3),
					na: small(400, 11),
					k: small(660, 19),
					cap: text(400, 385, 'group 1: one outer electron each', { size: 18 })
				}
			}
		},
		{
			short: 'Address to atom',
			chapter: 'technique',
			title: 'From address to electrons',
			body: [
				'Now go the other way. Phosphorus is in <b>period 3, group 15</b>. How many electrons does a phosphorus atom have?'
			],
			revealBody: [
				'<b>15.</b> Period 3 means three shells; the first two are full, with 2 and 8. Group 15 means 15 − 10 = 5 outer electrons. So the arrangement is 2, 8, 5, and $2 + 8 + 5 = 15$, which is phosphorus’s atomic number.'
			],
			callout: {
				kind: 'tip',
				text: 'Check your answer: the total number of electrons in a neutral atom always equals its atomic number.'
			},
			changes: [
				'− the three atoms',
				'+ table with phosphorus',
				'+ working',
				'+ (after you answer) phosphorus atom'
			],
			metrics: { el: 'phosphorus', period: 3, group: 15, shells: 3, outer: '?' },
			interact: {
				kind: 'input',
				prompt: 'Electrons in a phosphorus atom: …',
				answer: 15,
				tolerance: 0,
				hints: [
					{
						values: [5],
						text: 'That is only the outer shell. Add the full inner shells, 2 and 8.'
					},
					{ values: [13], text: 'Group 15 means 15 − 10 = 5 outer electrons, not 3.' },
					{
						values: [25],
						text: 'The outer shell holds 5, not 15: in groups 13 to 18, take away 10.'
					}
				],
				otherHint: 'Write the shells: 2, 8, then the outer electrons from the group. Add them up.'
			},
			scene: { entities: phosphorusScene(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: phosphorusScene(true) },
							metrics: { el: 'phosphorus', period: 3, group: 15, shells: 3, outer: 5 }
						}
					: {}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>The rows of the periodic table are <b>periods</b> (7); the columns are <b>groups</b> (18).</li><li>The period number is the <b>number of electron shells</b>: each period starts a new shell.</li><li>In groups 1 and 2, the group number is the <b>number of outer electrons</b>; in groups 13 to 18, take away 10.</li><li>Helium is the exception: 2 electrons, a full shell, group 18.</li><li>Elements in a group have the same number of outer electrons, so they react alike: a family.</li><li>Magnesium, period 3, group 2, is 2, 8, 2.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: the table splits into metals and non-metals, and the outer electrons explain why.'
			},
			changes: ['− table and working', '+ magnesium atom', '+ recap card'],
			metrics: { el: 'magnesium', period: 3, group: 2, shells: 3, outer: 2 },
			scene: {
				entities: {
					at: bigAtom(12, 'magnesium: period 3, group 2'),
					rules: panel(420, 70, 355, RULES, { title: 'Rules', size: 17 })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'An element is in period 2, group 16. What is its electron arrangement?',
			choices: [
				{ text: '2, 8, 6' },
				{ text: '2, 6', correct: true },
				{ text: '2, 16' },
				{ text: '6, 2' }
			],
			explain:
				'Period 2 means two shells. Group 16 means $16 - 10 = 6$ outer electrons. So it is 2, 6: oxygen.'
		},
		{
			kind: 'number',
			question: 'Aluminium’s electrons are arranged 2, 8, 3. Which group is it in?',
			answer: 13,
			explain:
				'It has 3 outer electrons, and in groups 13 to 18 the group is the outer electrons plus 10: $3 + 10 = 13$.'
		}
	]
};

export default lesson;
