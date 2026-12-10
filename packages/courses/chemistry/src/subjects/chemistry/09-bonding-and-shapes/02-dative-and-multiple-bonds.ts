import type { Entity } from '@dfs/engine';
import { glass, molecule, type MoleculeEntity } from '@dfs/kit-chem-2d';
import { panel, polygon, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/09-bonding-and-shapes/02-dative-and-multiple-bonds.md
 * Lewis structures are `molecule`s in 'letters' mode; bond orders tween, so
 * moving a lone pair into a bond animates 1 → 2. The dative arrow is a
 * `segment` with an arrow head; ammonium's brackets are open `polygon`s.
 *
 * Numbers: CO₂ 4 + 2 × 6 = 16; O=C=O: 2 × 4 + 4 × 2 = 16, each atom 8.
 * N₂ 2 × 5 = 10; N≡N: 3 × 2 + 2 × 2 = 10, each N 6 + 2 = 8.
 * Bond lengths and mean bond energies: C–C 154 pm 348 kJ/mol, C=C 134 pm
 * 612 kJ/mol, C≡C 120 pm 838 kJ/mol; N≡N 945 kJ/mol.
 * NH₃ + H⁺ → NH₄⁺ (N 1, H 4, charge +1 on both sides);
 * H₂O + H⁺ → H₃O⁺ (H 3, O 1, charge +1).
 */

type Entities = Record<string, Entity>;

const letters = (
	x: number,
	y: number,
	els: string[],
	xy: number[],
	bonds: number[],
	lonePairs: number[],
	o: Partial<MoleculeEntity> = {}
) => molecule(x, y, { els, xy, bonds }, { mode: 'letters', lonePairs, ...o });

// ── Steps 1–3: carbon dioxide ──────────────────────────────────────────────
/** CO₂ with k lone pairs moved into bonds (0: single bonds, 2: O=C=O). */
function co2(k: number, o: Partial<MoleculeEntity> = {}) {
	const left = k >= 1 ? [1, 135, 1, 225] : [1, 90, 1, 180, 1, 270];
	const right = k >= 2 ? [2, 45, 2, 315] : [2, 90, 2, 0, 2, 270];
	const full = k >= 2;
	return letters(
		230,
		210,
		['C', 'O', 'O'],
		[0, 0, -100, 0, 100, 0],
		[0, 1, k >= 1 ? 2 : 1, 0, 2, k >= 2 ? 2 : 1],
		[...left, ...right],
		{ atomTones: [full ? 'result' : 'error', '', ''], ...o }
	);
}

function co2Scene(k: number) {
	const c = 4 + 2 * k;
	return {
		scene: {
			entities: {
				co2: co2(k),
				cName: text(230, 330, 'carbon dioxide, $\\ce{CO2}$', { size: 17, tone: 'muted' }),
				count: panel(
					450,
					110,
					320,
					[
						'left O: 8 ✓',
						`C: ${c}${c === 8 ? ' ✓' : ' ✗'}`,
						'right O: 8 ✓',
						`electrons used: ${2 * (2 + k)} + ${2 * (6 - k)} = 16`
					],
					{ title: 'Electrons round each atom', size: 17, highlight: 1 }
				)
			}
		},
		metrics: {
			ve: 16,
			sp: k === 0 ? '1 and 1' : k === 1 ? '2 and 1' : '2 and 2',
			full: k === 2 ? '3 of 3' : '2 of 3'
		}
	};
}

// ── Step 4: nitrogen ───────────────────────────────────────────────────────
function n2Scene(revealed: boolean): Entities {
	return {
		n2: letters(
			230,
			200,
			['N', 'N'],
			[-55, 0, 55, 0],
			[0, 1, revealed ? 3 : 0],
			revealed ? [0, 180, 1, 0] : []
		),
		nQ: text(230, 160, revealed ? 'N≡N' : '?', {
			size: revealed ? 20 : 36,
			tone: revealed ? 'result' : 'unknown'
		}),
		nName: text(230, 290, 'nitrogen, $\\ce{N2}$: 78% of air', { size: 17, tone: 'muted' }),
		nWork: panel(
			430,
			110,
			345,
			[
				'$2 \\times 5 = 10$ outer electrons',
				revealed ? '3 shared pairs use 6' : 'shared pairs: ?',
				revealed ? '4 left: 1 lone pair on each N' : 'lone pairs: ?',
				revealed ? 'each N: $6 + 2 = 8$ ✓' : 'each N must end with 8'
			],
			{ title: 'Nitrogen', size: 17, ...(revealed ? { highlight: 3 } : {}) }
		)
	};
}

// ── Step 5: carbon–carbon bonds ────────────────────────────────────────────
interface CC {
	els: string[];
	xy: number[];
	bonds: number[];
	row: number;
	sp: number;
	name: string;
}
/** Bond lengths drawn at 0.6 scene units per pm: 154 → 92, 134 → 80, 120 → 72. */
const CCS: Record<string, CC> = {
	single: {
		els: ['C', 'C', 'H', 'H', 'H', 'H', 'H', 'H'],
		xy: [-46, 0, 46, 0, -46, -60, -106, 0, -46, 60, 46, -60, 106, 0, 46, 60],
		bonds: [0, 1, 1, 0, 2, 1, 0, 3, 1, 0, 4, 1, 1, 5, 1, 1, 6, 1, 1, 7, 1],
		row: 1,
		sp: 1,
		name: 'ethane, $\\ce{C2H6}$'
	},
	double: {
		els: ['C', 'C', 'H', 'H', 'H', 'H'],
		xy: [-40, 0, 40, 0, -75, -52, -75, 52, 75, -52, 75, 52],
		bonds: [0, 1, 2, 0, 2, 1, 0, 3, 1, 1, 4, 1, 1, 5, 1],
		row: 2,
		sp: 2,
		name: 'ethene, $\\ce{C2H4}$'
	},
	triple: {
		els: ['C', 'C', 'H', 'H'],
		xy: [-36, 0, 36, 0, -96, 0, 96, 0],
		bonds: [0, 1, 3, 0, 2, 1, 1, 3, 1],
		row: 3,
		sp: 3,
		name: 'ethyne, $\\ce{C2H2}$'
	}
};

function ccScene(k: string) {
	const c = CCS[k] ?? CCS.single!;
	return {
		scene: {
			entities: {
				cc: letters(190, 200, c.els, c.xy, c.bonds, []),
				ccName: text(190, 300, c.name, { size: 17, tone: 'muted' }),
				bonds: table(
					380,
					120,
					[
						['Bond', 'Length', 'Strength'],
						['C–C', '154 pm', '348 kJ/mol'],
						['C=C', '134 pm', '612 kJ/mol'],
						['C≡C', '120 pm', '838 kJ/mol']
					],
					{ colW: [90, 120, 170], rowH: 44, size: 17, highlightRow: c.row }
				)
			}
		},
		metrics: { ve: c.els.length === 8 ? 14 : c.els.length === 6 ? 12 : 10, sp: c.sp, full: 'all' }
	};
}

// ── Steps 6–7: ammonia meets a hydrogen ion ────────────────────────────────
function ammonium(joined: boolean, o: Partial<MoleculeEntity> = {}) {
	return letters(
		200,
		220,
		['N', 'H', 'H', 'H', 'H'],
		[0, 0, -80, 0, 0, -80, 0, 80, joined ? 80 : 140, 0],
		[0, 1, 1, 0, 2, 1, 0, 3, 1, 0, 4, joined ? 1 : 0],
		joined ? [] : [0, 0],
		{ atomLabels: ['N', 'H', 'H', 'H', joined ? 'H' : 'H⁺'], ...o }
	);
}

const bracket = (x: number, dir: 1 | -1) =>
	polygon([x + dir * 12, 125, x, 125, x, 315, x + dir * 12, 315], { open: true, width: 2.5 });

const lesson: LessonInput = {
	id: 'dative-and-multiple-bonds',
	title: 'Double, triple and dative bonds',
	summary:
		'Why carbon dioxide needs double bonds, why the nitrogen in air hardly reacts, and how one atom can give both electrons of a bond.',
	level: 'intermediate',
	minutes: 9,
	version: 1,
	requires: ['lewis-structures'],
	metrics: [
		{ key: 've', label: 'Outer electrons' },
		{ key: 'sp', label: 'Shared pairs' },
		{ key: 'full', label: 'Atoms full' }
	],
	goals: [
		{ text: 'Turn lone pairs into extra bonds to give every atom a full shell', step: 3 },
		{ text: 'Draw the triple bond in nitrogen and explain why it is so hard to break', step: 4 },
		{ text: 'Compare the length and strength of single, double and triple bonds', step: 5 },
		{ text: 'Explain a dative (coordinate) bond, where one atom gives both electrons', step: 7 }
	],
	steps: [
		{
			short: 'Fizz in a soda',
			chapter: 'problem',
			title: 'Carbon dioxide doesn’t fit the recipe',
			body: [
				'The bubbles in a fizzy drink are carbon dioxide, $\\ce{CO2}$. Count its outer electrons: $4 + 2 \\times 6 = 16$. Join O–C–O with single bonds and share the other 12 out as lone pairs, outer atoms first.',
				'Each oxygen now has 8. But carbon has only the 4 electrons of its two bonds, and there are <b>no electrons left</b>. How can carbon get a full shell?'
			],
			callout: {
				kind: 'concept',
				text: 'The recipe never lets you add electrons: the 16 you counted are all there are. They can only move.'
			},
			changes: [
				'+ a glass of fizzy drink',
				'+ O–C–O with single bonds',
				'+ electron count for each atom'
			],
			metrics: { ve: 16, sp: '1 and 1', full: '2 of 3' },
			scene: {
				entities: {
					soda: glass('beaker', 90, 400, {
						w: 100,
						h: 120,
						fill: 0.7,
						liquid: 'teal',
						bubbles: 8,
						label: ''
					}),
					sodaL: text(90, 422, 'fizzy drink', { size: 16, tone: 'muted' }),
					co2: co2(0, { x: 330, y: 180 }),
					cName: text(330, 300, 'carbon dioxide, $\\ce{CO2}$', { size: 17, tone: 'muted' }),
					cWork: panel(
						500,
						110,
						280,
						['16 outer electrons', '2 bonds use 4, 12 left', 'each O: 8 ✓', 'C: only 4 ✗'],
						{ title: 'Single bonds only', size: 17, highlight: 3 }
					),
					q: text(330, 380, 'How does carbon get 8?', { size: 20, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Share another pair',
			chapter: 'explore',
			title: 'Move a lone pair into the bond',
			body: [
				'An oxygen can share one of its lone pairs with carbon too. Then two pairs sit between the same two atoms: a <b>double bond</b>, drawn as two lines.',
				'Drag the slider to move lone pairs into bonds, one at a time. Watch carbon’s count. Oxygen’s count doesn’t change: the pair still counts for oxygen, and now counts for carbon as well.'
			],
			callout: {
				kind: 'tip',
				text: 'With both pairs moved, every atom has 8: O=C=O. All 16 electrons are still there: 8 in bonds and 8 in lone pairs.'
			},
			changes: ['− the fizzy drink', '~ lone pairs become shared pairs', '~ carbon’s count rises'],
			metrics: co2Scene(0).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'k', label: 'Pairs moved into bonds', min: 0, max: 2, step: 1, value: 0 }]
			},
			scene: co2Scene(0).scene,
			live: (v) => co2Scene(Number(v.k))
		},
		{
			short: 'Why it works',
			chapter: 'derive',
			title: 'Why a double bond fills both shells',
			body: [
				'A shared pair counts for <b>both</b> atoms it joins. A double bond is two shared pairs, so it gives each of its two atoms 4 electrons at once.',
				'Check $\\ce{CO2}$: each oxygen has a double bond (4) and two lone pairs (4), 8 in all. Carbon has two double bonds, $4 + 4 = 8$. The electrons add up: $2 \\times 4 + 4 \\times 2 = 16$.'
			],
			callout: {
				kind: 'insight',
				text: 'Rule of thumb: if the middle atom is short of 8 when the electrons run out, turn lone pairs on its neighbours into extra bonds until it is full.'
			},
			changes: ['− the slider', '~ O=C=O, every atom full', '+ the check'],
			metrics: { ve: 16, sp: '2 and 2', full: '3 of 3' },
			scene: {
				entities: {
					co2: co2(2),
					cName: text(230, 330, 'carbon dioxide, $\\ce{CO2}$', { size: 17, tone: 'muted' }),
					count: panel(
						450,
						110,
						320,
						[
							'each O: $4 + 2 + 2 = 8$',
							'C: $4 + 4 = 8$',
							'bonds: $2 \\times 4 = 8$ electrons',
							'lone pairs: $4 \\times 2 = 8$',
							'total: $8 + 8 = 16$ ✓'
						],
						{ title: 'Check', size: 17, highlight: 4 }
					)
				}
			}
		},
		{
			short: 'The air we breathe',
			chapter: 'predict',
			title: 'How are the two atoms in nitrogen joined?',
			body: [
				'Nitrogen, $\\ce{N2}$, makes up 78% of the air, and it hardly reacts with anything. Nitrogen is in group 15, so the molecule has $2 \\times 5 = 10$ outer electrons. Both atoms must end with 8.',
				'How are the two nitrogen atoms joined?'
			],
			revealBody: [
				'<b>A triple bond, N≡N.</b> Three shared pairs use 6 electrons; the other 4 make one lone pair on each atom. Each nitrogen has $6 + 2 = 8$.',
				'Three shared pairs pull the atoms very close and hold them very hard: it takes 945 kJ to break a mole of N≡N bonds. That is why the nitrogen in air is so unreactive.'
			],
			callout: {
				kind: 'insight',
				text: 'Plants need nitrogen but can’t break N≡N. Bacteria in the roots of peas, beans and dal plants can, and so can lightning.'
			},
			changes: [
				'− carbon dioxide',
				'+ two nitrogen atoms',
				'~ (after you answer) the triple bond appears'
			],
			metrics: { ve: 10, sp: '?', full: '?' },
			predict: {
				question: 'The two atoms in $\\ce{N2}$ are joined by…',
				choices: [
					{
						text: 'a single bond',
						hint: 'One bond leaves 8 electrons: 4 lone pairs. Shared out, each N gets only 2 + 4 = 6.'
					},
					{
						text: 'a double bond',
						hint: 'Two bonds leave 6 electrons: 3 lone pairs. One N gets two of them, the other only one, so one N has 6.'
					},
					{ text: 'a triple bond', correct: true },
					{
						text: 'no bond: nitrogen is a noble gas',
						hint: 'Nitrogen is in group 15, with 5 outer electrons. It needs 3 more to be full, so it does bond.'
					}
				]
			},
			scene: { entities: n2Scene(false) },
			live: ({ revealed }) =>
				revealed
					? { scene: { entities: n2Scene(true) }, metrics: { ve: 10, sp: 3, full: '2 of 2' } }
					: {}
		},
		{
			short: 'Shorter and stronger',
			chapter: 'explore',
			title: 'More shared pairs, shorter and stronger bonds',
			body: [
				'Carbon makes single, double and triple bonds to other carbons. Switch between the three molecules and compare the carbon–carbon bond.',
				'Each extra shared pair adds more negative charge between the two nuclei, which pulls them closer and holds them harder. So <b>more shared pairs means a shorter, stronger bond</b>.'
			],
			callout: {
				kind: 'tip',
				text: 'A picometre (pm) is $10^{-12}$ m. The strength is the energy needed to break a mole of these bonds, an average over many molecules.'
			},
			changes: [
				'− nitrogen',
				'+ ethane, ethene or ethyne',
				'+ a table of bond lengths and strengths'
			],
			metrics: ccScene('single').metrics,
			interact: {
				kind: 'toggle',
				key: 'cc',
				label: 'Carbon–carbon bond',
				value: 'single',
				options: [
					{ value: 'single', label: 'C–C' },
					{ value: 'double', label: 'C=C' },
					{ value: 'triple', label: 'C≡C' }
				]
			},
			scene: ccScene('single').scene,
			live: (v) => ccScene(String(v.cc))
		},
		{
			short: 'One atom gives both',
			chapter: 'explore',
			title: 'Ammonia meets a hydrogen ion',
			body: [
				'Ammonia, $\\ce{NH3}$, is a gas with a sharp smell. When it meets an acid, it picks up a hydrogen ion, $\\ce{H+}$: a hydrogen atom that has lost its only electron. The hydrogen ion brings <b>no electrons</b> at all.',
				'Nitrogen’s lone pair becomes the shared pair. A bond where <b>one atom gives both electrons</b> is called a <b>dative bond</b> (or coordinate bond). It is drawn as an arrow from the atom that gives the pair: N→H.'
			],
			callout: {
				kind: 'concept',
				text: '$\\ce{NH3 + H+ -> NH4+}$: 1 N and 4 H on each side, and a charge of +1 on each side. The product is the ammonium ion.'
			},
			changes: [
				'− the carbon molecules',
				'+ ammonia and a hydrogen ion',
				'+ an arrow for the lone pair'
			],
			metrics: { ve: 8, sp: '1 (both from N)', full: 'all' },
			scene: {
				entities: {
					eq: text(400, 60, '$\\ce{NH3 + H+ -> NH4+}$', { size: 24 }),
					nh: ammonium(false),
					give: segment(232, 220, 316, 220, { tone: 'accent', width: 3, arrow: 'end' }),
					giveL: text(270, 340, 'the lone pair moves in', { size: 16, tone: 'accent' }),
					dWork: panel(
						450,
						130,
						320,
						['N gives both electrons', '$\\ce{H+}$ gives none', 'the new bond is dative: N→H'],
						{ title: 'A dative bond', size: 17, highlight: 2 }
					)
				}
			}
		},
		{
			short: 'Same as any bond',
			chapter: 'insight',
			title: 'Once made, a dative bond is like any other',
			body: [
				'In the ammonium ion, $\\ce{NH4+}$, nitrogen has four bonds and no lone pair. Measure the four N–H bonds and they are <b>exactly alike</b>: same length, same strength. Nothing tells you which one was dative.',
				'The same thing happens in every acid in water: a water molecule gives a lone pair to a hydrogen ion, making the hydronium ion. $\\ce{H2O + H+ -> H3O+}$.'
			],
			callout: {
				kind: 'warn',
				text: 'A dative bond is not a weaker or different kind of bond. It is an ordinary shared pair; the arrow only records where the two electrons came from.'
			},
			changes: [
				'~ the hydrogen ion joins: four N–H bonds',
				'+ brackets and the + charge',
				'+ the hydronium equation'
			],
			metrics: { ve: 8, sp: '4 N–H', full: 'all' },
			scene: {
				entities: {
					eq: text(400, 60, '$\\ce{NH3 + H+ -> NH4+}$', { size: 24 }),
					nh: ammonium(true, { atomTones: ['', '', '', '', 'accent'] }),
					bL: bracket(102, 1),
					bR: bracket(298, -1),
					charge: text(318, 125, '+', { size: 26, tone: 'error' }),
					aWork: panel(
						430,
						120,
						340,
						['4 N–H bonds, all alike', 'no lone pair left on N', 'the + belongs to the whole ion'],
						{ title: 'Ammonium, $\\ce{NH4+}$', size: 17 }
					),
					h3o: text(600, 330, '$\\ce{H2O + H+ -> H3O+}$', { size: 20, tone: 'muted' })
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>If an atom is short of 8 when the electrons run out, turn neighbouring lone pairs into extra shared pairs.</li><li>A <b>double bond</b> is 2 shared pairs, a <b>triple bond</b> 3. Each pair counts for both atoms: O=C=O, N≡N.</li><li>More shared pairs make a <b>shorter, stronger</b> bond: C–C 154 pm, C=C 134 pm, C≡C 120 pm.</li><li>N≡N is so strong (945 kJ/mol) that the nitrogen in air hardly reacts.</li><li>In a <b>dative (coordinate) bond</b> one atom gives both electrons, drawn N→H. Once made, it is the same as any other bond.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: ozone can be drawn with its double bond on either side. Which drawing is right? Neither, on its own.'
			},
			changes: ['− ammonium', '+ the three kinds of bond', '+ recap card'],
			metrics: { ve: '–', sp: '1, 2, 3', full: 'all' },
			scene: {
				entities: {
					co2: co2(2, { x: 180, y: 100, spread: 0.8 }),
					n2: letters(180, 210, ['N', 'N'], [-45, 0, 45, 0], [0, 1, 3], [0, 180, 1, 0]),
					nh: ammonium(true, {
						x: 180,
						y: 345,
						spread: 0.7,
						atomTones: ['', '', '', '', 'accent']
					}),
					l1: text(180, 150, 'double bonds', { size: 15, tone: 'muted' }),
					l2: text(180, 248, 'triple bond', { size: 15, tone: 'muted' }),
					l3: text(260, 345, 'one dative', { size: 15, tone: 'muted', anchor: 'start' }),
					rules: panel(
						430,
						80,
						345,
						[
							'shared pair counts for both atoms',
							'double = 2 pairs, triple = 3',
							'more pairs: shorter, stronger',
							'dative: both electrons from one',
							'once made, all bonds alike'
						],
						{ title: 'Rules', size: 17 }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'How many shared pairs are there altogether in O=C=O?',
			choices: [{ text: '2' }, { text: '4', correct: true }, { text: '6' }],
			explain: 'Each double bond is 2 shared pairs, and there are two double bonds.'
		},
		{
			kind: 'choice',
			question: 'Which carbon–carbon bond is the shortest?',
			choices: [{ text: 'C–C' }, { text: 'C=C' }, { text: 'C≡C', correct: true }],
			explain: 'More shared pairs pull the atoms closer: 154, 134 and 120 pm.'
		},
		{
			kind: 'choice',
			question:
				'In the ammonium ion, $\\ce{NH4+}$, where do both electrons of the dative bond come from?',
			choices: [
				{ text: 'the lone pair on nitrogen', correct: true },
				{ text: 'one from nitrogen and one from hydrogen' },
				{ text: 'the $\\ce{H+}$ ion' }
			],
			explain: '$\\ce{H+}$ has no electrons, so nitrogen’s lone pair supplies both, drawn N→H.'
		}
	]
};

export default lesson;
