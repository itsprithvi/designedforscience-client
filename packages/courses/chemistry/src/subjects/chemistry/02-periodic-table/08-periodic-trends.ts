import type { Entity, Tone } from '@dfs/engine';
import { atom, element, periodicTable, shellsOf } from '@dfs/kit-chem-2d';
import { chart, circle, panel, rect, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/02-periodic-table/08-periodic-trends.md
 * Atoms are drawn to scale by setting r0 and gap from the radius: outer shell
 * 100 units for sodium's 186 pm, so chlorine's 99 pm is 53 units. Element
 * cards follow lesson 01 (rect + symbol + atomic number).
 *
 * Radii (pm, textbook): Na 186, Mg 160, Al 143, Si 118, P 110, S 104, Cl 99;
 * Li 152, Na 186, K 231, Rb 244, Cs 262. 99 ÷ 186 = 0.53.
 */

type Entities = Record<string, Entity>;

const P3 = ['Na', 'Mg', 'Al', 'Si', 'P', 'S', 'Cl'];
const R3 = [186, 160, 143, 118, 110, 104, 99];
const G1 = ['Li', 'Na', 'K', 'Rb', 'Cs'];
const R1 = [152, 186, 231, 244, 262];

const name = (sym: string) => element(sym)!.name.toLowerCase();
const muted = { size: 15, tone: 'muted' as Tone, bold: false };

/** A Bohr atom whose outer shell is drawn to scale (100 units = 186 pm). */
function scaledAtom(
	x: number,
	y: number,
	sym: string,
	pm: number,
	o: Record<string, unknown> = {}
) {
	const outer = (100 * pm) / 186;
	const sh = shellsOf(element(sym)!.z);
	const r0 = outer * 0.45;
	return atom(x, y, sh, {
		nucleus: sym,
		nucleusR: 14,
		r0,
		gap: (outer - r0) / (sh.length - 1),
		...o
	});
}

const table6 = (x: number, o: Record<string, unknown> = {}) =>
	periodicTable(x, 80, { layout: 'main', periods: 6, cell: 40, ...o });

// ── Step 1: opposite corners ───────────────────────────────────────────────
const cornersScene: Entities = {
	mt: table6(240, {
		groupLabels: true,
		periodLabels: true,
		tones: { Cs: 'blue', F: 'accent' },
		highlight: ['Cs', 'F']
	}),
	csN: text(125, 290, 'caesium:', { size: 17, w: 180 }),
	csT: text(125, 318, 'explodes in water', { ...muted, w: 180 }),
	fN: text(680, 120, 'fluorine:', { size: 17, w: 180 }),
	fT: text(680, 148, 'attacks even glass', { ...muted, w: 180 }),
	q: text(400, 390, 'why opposite corners?', { size: 20, tone: 'unknown' })
};

// ── Step 2: period 3 cards ─────────────────────────────────────────────────
function cards(): Entities {
	const out: Entities = {};
	P3.forEach((sym, i) => {
		const x = 120 + i * 93;
		out[`c${sym}`] = rect(x - 35, 115, 70, 70, { tone: 'teal', fill: 0.15, width: 1.5 });
		out[`c${sym}S`] = text(x, 141, sym, { size: 24 });
		out[`c${sym}Z`] = text(x, 168, String(element(sym)!.z), {
			size: 14,
			tone: 'muted',
			bold: false
		});
	});
	return out;
}

function sizeScene(revealed: boolean): Entities {
	return {
		...cards(),
		head: text(400, 80, 'period 3: 3 shells each', { size: 17 }),
		prot: text(400, 240, 'protons: 11 → 17', { size: 18 }),
		size: text(400, 290, revealed ? 'atom size: 186 pm → 99 pm' : 'atom size: ?', {
			size: 20,
			tone: revealed ? 'result' : 'unknown'
		})
	};
}

// ── Step 3: slider across period 3 ─────────────────────────────────────────
function slideScene(z: number) {
	const i = Math.max(0, Math.min(6, Math.round(z) - 11));
	const sym = P3[i]!;
	return {
		scene: {
			entities: {
				ghost: circle(210, 220, 100, { tone: 'muted', dashed: true }),
				ghostN: text(210, 100, 'dashed: sodium’s size', { ...muted, w: 200 }),
				at: scaledAtom(210, 220, sym, R3[i]!, { outerTone: 'accent' }),
				atN: text(210, 360, `${name(sym)}: ${11 + i} protons`, { size: 18 }),
				rChart: chart(440, 90, 330, 230, P3, [R3], {
					max: 200,
					values: true,
					ticks: 50,
					yLabel: 'atom radius, pm',
					tones: ['teal'],
					highlight: [i]
				})
			}
		},
		metrics: { el: name(sym), protons: 11 + i, shells: 3, radius: R3[i]! }
	};
}

// ── Step 6: the two corners ────────────────────────────────────────────────
const CORNERS: Record<string, Tone> = {
	K: 'blue',
	Rb: 'blue',
	Cs: 'blue',
	O: 'accent',
	F: 'accent',
	Cl: 'accent'
};

const reactScene: Entities = {
	mt: table6(240, { tones: CORNERS, highlight: ['Cs', 'F'] }),
	mL1: text(120, 230, 'metals lose:', { size: 16, w: 180 }),
	mL2: text(120, 258, 'biggest atoms', { ...muted, w: 180 }),
	mL3: text(120, 286, 'most reactive', { size: 16, tone: 'blue', w: 180 }),
	nL1: text(685, 120, 'non-metals gain:', { size: 16, w: 180 }),
	nL2: text(685, 148, 'smallest atoms', { ...muted, w: 180 }),
	nL3: text(685, 176, 'most reactive', { size: 16, tone: 'accent', w: 180 })
};

const RULES = [
	'Across a period: atoms get smaller',
	'Down a group: atoms get bigger',
	'Metals: more reactive down and left',
	'Non-metals: more reactive up and right',
	'Reason: pull of the nucleus'
];

const lesson: LessonInput = {
	id: 'periodic-trends',
	title: 'Trends: size and reactivity across the table',
	summary:
		'The most reactive metals sit in the bottom-left corner of the periodic table and the most reactive non-metal in the top-right. One idea, the size of the atom, explains both.',
	level: 'beginner',
	minutes: 9,
	version: 1,
	requires: ['alkali-metals', 'halogens'],
	metrics: [
		{ key: 'el', label: 'Element' },
		{ key: 'protons', label: 'Protons' },
		{ key: 'shells', label: 'Shells' },
		{ key: 'radius', label: 'Atom radius' }
	],
	goals: [
		{ text: 'Predict how atom size changes across a period', step: 2 },
		{
			text: 'Describe how atom size changes across period 3 and down group 1, with data',
			step: 5
		},
		{ text: 'Explain why atoms get smaller across a period', step: 4 },
		{
			text: 'Explain why metals get more reactive down and to the left, and non-metals up and to the right',
			step: 6
		},
		{ text: 'Use position in the table to compare the reactivity of two elements', step: 7 }
	],
	steps: [
		{
			short: 'Opposite corners',
			chapter: 'problem',
			title: 'Why are the fiercest elements in opposite corners?',
			body: [
				'The most reactive metal you can buy, <b>caesium</b>, sits at the bottom left of the periodic table. The most reactive non-metal, <b>fluorine</b>, sits at the top right.',
				'You saw that group 1 gets more reactive going down, and group 17 more reactive going up. <b>What single idea explains both corners?</b>'
			],
			callout: {
				kind: 'concept',
				text: 'A <b>trend</b> is a steady change as you move along a row (a period) or down a column (a group).'
			},
			changes: ['+ periodic table', '+ caesium and fluorine marked', '+ the question'],
			metrics: { el: 'Cs, F', protons: '?', shells: '?', radius: '?' },
			scene: { entities: cornersScene }
		},
		{
			short: 'Bigger or smaller?',
			chapter: 'predict',
			title: 'What happens to atom size across a period?',
			body: [
				'From sodium to chlorine, each atom has one more proton and one more electron than the one before. All of them have three shells. What happens to the size of the atoms?'
			],
			revealBody: [
				'They get <b>smaller</b>. A chlorine atom is only about half as wide as a sodium atom: 99 pm against 186 pm. A <b>picometre</b> (pm) is a millionth of a millionth of a metre.'
			],
			callout: {
				kind: 'insight',
				text: 'Atoms have no hard edge, so their size is measured from how close their centres come when they are joined. That is the atomic radius.'
			},
			changes: ['− periodic table', '+ period 3 cards', '~ (after you answer) atom size filled in'],
			metrics: { el: 'Na to Cl', protons: '11 → 17', shells: 3, radius: '?' },
			predict: {
				question: 'From sodium to chlorine, what happens to atom size?',
				choices: [
					{
						text: 'it grows: more particles take more room',
						hint: 'More particles doesn’t mean bigger here. The new electrons go into the same third shell, and the extra protons pull harder.'
					},
					{ text: 'it shrinks', correct: true },
					{
						text: 'it stays the same: they all have three shells',
						hint: 'They do all have three shells, but shells are not fixed in size. Think about what 6 extra protons do to the pull.'
					}
				]
			},
			scene: { entities: sizeScene(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: sizeScene(true) },
							metrics: { el: 'Na to Cl', protons: '11 → 17', shells: 3, radius: '186 → 99' }
						}
					: {}
		},
		{
			short: 'Shrinking atoms',
			chapter: 'explore',
			title: 'Slide across period 3',
			body: [
				'Drag the slider from sodium (11) to chlorine (17). The atom is drawn to scale, with sodium’s size as a dashed ring.',
				'Each step to the right adds a proton and an electron, and the atom <b>shrinks</b>: 186, 160, 143, 118, 110, 104, 99 pm.'
			],
			callout: {
				kind: 'tip',
				text: 'Argon is left out: its atoms don’t join up, so their size is measured a different way and can’t be compared fairly.'
			},
			changes: [
				'− the cards',
				'+ atom drawn to scale',
				'+ radius chart',
				'+ slider for the atomic number'
			],
			metrics: slideScene(11).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'z', label: 'Atomic number', min: 11, max: 17, step: 1, value: 11 }]
			},
			scene: slideScene(11).scene,
			live: (v) => slideScene(Number(v.z))
		},
		{
			short: 'Why they shrink',
			chapter: 'derive',
			title: 'More pull, same shells',
			body: [
				'The nucleus is positive and pulls on every electron. Sodium’s nucleus has a charge of <b>+11</b>; chlorine’s has <b>+17</b>.',
				'Across the period, the new electrons go into the <b>same</b> outer shell, so they are no further away. But the nucleus pulls harder each step, so all the shells are drawn in closer. The atom gets smaller.'
			],
			callout: {
				kind: 'insight',
				text: 'Inner shells sit between the nucleus and the outer electrons and shield them. Across a period the inner shells stay the same (2, 8), so the extra pull of each new proton is felt in full.'
			},
			changes: [
				'− slider atom and chart',
				'+ sodium and chlorine atoms to scale',
				'+ nuclear charge marked'
			],
			metrics: { el: 'Na, Cl', protons: '11, 17', shells: 3, radius: '186, 99' },
			scene: {
				entities: {
					na: scaledAtom(200, 200, 'Na', 186, {
						nucleus: '+11',
						outerTone: 'accent',
						label: 'sodium: 186 pm'
					}),
					cl: scaledAtom(540, 200, 'Cl', 99, {
						nucleus: '+17',
						outerTone: 'accent',
						label: 'chlorine: 99 pm'
					}),
					why: text(400, 385, 'same three shells, more protons: pulled in tighter', {
						size: 17,
						bold: false
					})
				}
			}
		},
		{
			short: 'Down a group',
			chapter: 'insight',
			title: 'Down a group, atoms grow',
			body: [
				'Going <b>down</b> a group, each atom has one more shell than the one above. The outer electrons are further out, so the atom is <b>bigger</b>: lithium 152 pm, sodium 186 pm, up to caesium at 262 pm.',
				'So atoms are smallest at the top right of the table and biggest at the bottom left.'
			],
			callout: {
				kind: 'tip',
				text: 'Two trends, two reasons: down a group the number of shells grows; across a period the number of shells stays the same while the pull of the nucleus grows.'
			},
			changes: ['− the two atoms', '+ group 1 radius chart', '+ summary of both trends'],
			metrics: { el: 'Li to Cs', protons: '3 → 55', shells: '2 → 6', radius: '152 → 262' },
			scene: {
				entities: {
					gChart: chart(90, 90, 360, 240, G1, [R1], {
						max: 300,
						values: true,
						ticks: 50,
						yLabel: 'atom radius, pm',
						tones: ['blue']
					}),
					sum: panel(
						490,
						90,
						285,
						[
							'down a group: one more shell',
							'→ atoms get bigger',
							'across a period: more protons',
							'→ atoms get smaller'
						],
						{ title: 'Two size trends', size: 15 }
					)
				}
			}
		},
		{
			short: 'Size and reactivity',
			chapter: 'derive',
			title: 'Why the corners are fiercest',
			body: [
				'Metals react by <b>losing</b> outer electrons. In a big atom the outer electron is far from the nucleus and held weakly, so it is lost easily. Metals are most reactive at the <b>bottom left</b>, where atoms are biggest.',
				'Non-metals react by <b>gaining</b> electrons. A small atom pulls a new electron in strongly. Non-metals are most reactive at the <b>top right</b>, where atoms are smallest (leaving out the noble gases, which do not react).'
			],
			callout: {
				kind: 'warn',
				text: '“Bigger means more reactive” is only half the story. It is true for metals, which lose electrons. For non-metals, which gain them, the smaller atom is the more reactive: fluorine beats iodine.'
			},
			changes: ['− chart and panel', '+ periodic table', '+ the two corners explained'],
			metrics: { el: 'Cs, F', protons: '55, 9', shells: '6, 2', radius: 'biggest, smallest' },
			scene: { entities: reactScene }
		},
		{
			short: 'Compare two',
			chapter: 'technique',
			title: 'Compare any two elements',
			body: [
				'To compare two metals, pick the one further <b>left</b> or further <b>down</b>: its outer electrons are held more weakly. To compare two non-metals, pick the one further <b>right</b> or further <b>up</b>: it pulls new electrons in more strongly.',
				'This works best for neighbours in the same row or column.'
			],
			callout: {
				kind: 'tip',
				text: 'You can now explain lessons 4 and 5 with one idea: potassium beats sodium because it is bigger; chlorine beats bromine because it is smaller.'
			},
			changes: ['~ table moves left', '+ four worked comparisons'],
			metrics: { el: 'pairs', protons: '?', shells: '?', radius: 'compare positions' },
			scene: {
				entities: {
					mt: table6(40, {
						groupLabels: true,
						periodLabels: true,
						tones: CORNERS,
						highlight: ['Na', 'Mg', 'K', 'Cl', 'Br', 'O', 'F']
					}),
					pairs: panel(
						440,
						80,
						335,
						[
							'Na or Mg? → Na (further left)',
							'Na or K? → K (further down)',
							'Cl or Br? → Cl (further up)',
							'O or F? → F (further right)'
						],
						{ title: 'Which is more reactive?', size: 16 }
					)
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Across a period, atoms get <b>smaller</b>: more protons pull the same shells in tighter (Na 186 pm → Cl 99 pm).</li><li>Down a group, atoms get <b>bigger</b>: each element has one more shell (Li 152 pm → Cs 262 pm).</li><li>Metals lose electrons, so the biggest atoms are the most reactive: <b>down and to the left</b>.</li><li>Non-metals gain electrons, so the smallest atoms are the most reactive: <b>up and to the right</b>.</li><li>That is why caesium and fluorine, in opposite corners, are the fiercest elements.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next module: chemical bonding, where atoms give, take and share electrons to join together.'
			},
			changes: ['~ table shrinks', '+ recap card'],
			metrics: {
				el: 'whole table',
				protons: '1 → 118',
				shells: '1 → 7',
				radius: 'smaller across, bigger down'
			},
			scene: {
				entities: {
					mt: periodicTable(60, 90, {
						layout: 'main',
						periods: 7,
						cell: 30,
						tones: { Cs: 'blue', F: 'accent' },
						highlight: ['Cs', 'F']
					}),
					cap: text(180, 330, 'biggest: bottom left · smallest: top right', {
						size: 15,
						w: 320
					}),
					rules: panel(380, 70, 395, RULES, { title: 'Rules', size: 16 })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Which of these metals is the most reactive?',
			choices: [
				{ text: 'Lithium' },
				{ text: 'Sodium' },
				{ text: 'Magnesium' },
				{ text: 'Potassium', correct: true }
			],
			explain:
				'Potassium is the furthest down group 1 of these, so it has the biggest atom and loses its outer electron most easily.'
		},
		{
			kind: 'choice',
			question: 'Which of these period 3 atoms is the smallest?',
			choices: [
				{ text: 'Sodium' },
				{ text: 'Magnesium' },
				{ text: 'Aluminium' },
				{ text: 'Sulfur', correct: true }
			],
			explain:
				'Across a period, more protons pull the same shells in tighter, so sulfur, the furthest right, is the smallest.'
		}
	]
};

export default lesson;
