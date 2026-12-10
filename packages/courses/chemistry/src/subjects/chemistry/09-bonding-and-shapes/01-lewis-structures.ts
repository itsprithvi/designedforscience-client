import type { Entity } from '@dfs/engine';
import { glass, molecule, orbitalBoxes, type MoleculeEntity } from '@dfs/kit-chem-2d';
import { counter, panel, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/09-bonding-and-shapes/01-lewis-structures.md
 * Lewis structures are `molecule`s in 'letters' mode with `lonePairs`, drawn
 * flat (shape comes in vsepr-shapes). The dot-and-cross water in step 2 is
 * letters plus small `counter`s for the electrons.
 *
 * Numbers: outer electrons = group number for groups 1–2, group − 10 for 13–18.
 * HF 7 + 1 = 8; H₂O 6 + 2 = 8; NH₃ 5 + 3 = 8; CH₄ 4 + 4 = 8 (always 4 pairs).
 * H₂O₂ 2 × 1 + 2 × 6 = 14; 3 bonds use 6; 8 left = 4 lone pairs (2 on each O).
 * PCl₃ 5 + 3 × 7 = 26; 3 bonds use 6; 20 left = 10 lone pairs (3 on each Cl, 1 on P).
 */

type Entities = Record<string, Entity>;

/** A flat Lewis structure: letters, lines for bonds, dot pairs for lone pairs. */
function lewis(
	x: number,
	y: number,
	els: string[],
	xy: number[],
	bonds: number[],
	lonePairs: number[],
	o: Partial<MoleculeEntity> = {}
): MoleculeEntity {
	return molecule(x, y, { els, xy, bonds }, { mode: 'letters', lonePairs, ...o });
}

// ── Step 2: dot-and-cross water next to its Lewis structure ───────────────
function dotCross(): Entities {
	const e = (x: number, y: number, fromO: boolean) =>
		counter(x, y, { r: 5, tone: fromO ? 'blue' : 'accent' });
	return {
		dcO: text(200, 220, 'O', { size: 30 }),
		dcH1: text(100, 220, 'H', { size: 30 }),
		dcH2: text(300, 220, 'H', { size: 30 }),
		// shared pairs: one electron from O, one from H
		dcE1: e(150, 211, true),
		dcE2: e(150, 229, false),
		dcE3: e(250, 211, true),
		dcE4: e(250, 229, false),
		// O's two unshared pairs
		dcE5: e(191, 186, true),
		dcE6: e(209, 186, true),
		dcE7: e(191, 254, true),
		dcE8: e(209, 254, true),
		dcL: text(200, 310, 'dot-and-cross', { size: 18 }),
		dcK1: counter(120, 352, { r: 6, tone: 'blue' }),
		dcK1t: text(135, 352, 'from O', { size: 16, anchor: 'start', tone: 'muted' }),
		dcK2: counter(230, 352, { r: 6, tone: 'accent' }),
		dcK2t: text(245, 352, 'from H', { size: 16, anchor: 'start', tone: 'muted' })
	};
}

const WATER_FLAT = (x: number, y: number, o: Partial<MoleculeEntity> = {}) =>
	lewis(x, y, ['O', 'H', 'H'], [0, 0, -80, 0, 80, 0], [0, 1, 1, 0, 2, 1], [0, 90, 0, 270], o);

// ── Step 3: four molecules with 8 electrons round the middle atom ─────────
interface Mol {
	name: string;
	formula: string;
	els: string[];
	xy: number[];
	bonds: number[];
	lp: number[];
	lines: string[];
	ve: number;
	bp: number;
	lpN: number;
}
const L = 100;
const MOLS: Record<string, Mol> = {
	hf: {
		name: 'hydrogen fluoride',
		formula: '$\\ce{HF}$',
		els: ['F', 'H'],
		xy: [0, 0, -L, 0],
		bonds: [0, 1, 1],
		lp: [0, 90, 0, 0, 0, 270],
		lines: [
			'F (group 17): 7',
			'1 H: 1 × 1 = 1',
			'Total: 8 electrons = 4 pairs',
			'1 bond pair + 3 lone pairs'
		],
		ve: 8,
		bp: 1,
		lpN: 3
	},
	h2o: {
		name: 'water',
		formula: '$\\ce{H2O}$',
		els: ['O', 'H', 'H'],
		xy: [0, 0, -L, 0, L, 0],
		bonds: [0, 1, 1, 0, 2, 1],
		lp: [0, 90, 0, 270],
		lines: [
			'O (group 16): 6',
			'2 H: 2 × 1 = 2',
			'Total: 8 electrons = 4 pairs',
			'2 bond pairs + 2 lone pairs'
		],
		ve: 8,
		bp: 2,
		lpN: 2
	},
	nh3: {
		name: 'ammonia',
		formula: '$\\ce{NH3}$',
		els: ['N', 'H', 'H', 'H'],
		xy: [0, 0, -L, 0, L, 0, 0, L],
		bonds: [0, 1, 1, 0, 2, 1, 0, 3, 1],
		lp: [0, 90],
		lines: [
			'N (group 15): 5',
			'3 H: 3 × 1 = 3',
			'Total: 8 electrons = 4 pairs',
			'3 bond pairs + 1 lone pair'
		],
		ve: 8,
		bp: 3,
		lpN: 1
	},
	ch4: {
		name: 'methane',
		formula: '$\\ce{CH4}$',
		els: ['C', 'H', 'H', 'H', 'H'],
		xy: [0, 0, -L, 0, L, 0, 0, L, 0, -L],
		bonds: [0, 1, 1, 0, 2, 1, 0, 3, 1, 0, 4, 1],
		lp: [],
		lines: [
			'C (group 14): 4',
			'4 H: 4 × 1 = 4',
			'Total: 8 electrons = 4 pairs',
			'4 bond pairs + 0 lone pairs'
		],
		ve: 8,
		bp: 4,
		lpN: 0
	}
};

function countScene(k: string) {
	const m = MOLS[k] ?? MOLS.h2o!;
	return {
		scene: {
			entities: {
				mol: lewis(220, 210, m.els, m.xy, m.bonds, m.lp),
				molName: text(220, 345, m.name, { size: 18 }),
				molF: text(220, 375, m.formula, { size: 20, tone: 'muted' }),
				count: panel(440, 120, 330, m.lines, {
					title: 'Outer electrons',
					size: 17,
					highlight: 3
				})
			}
		},
		metrics: { ve: m.ve, bp: m.bp, lp: m.lpN }
	};
}

// ── Steps 5–6: hydrogen peroxide ──────────────────────────────────────────
const PEROXIDE = {
	els: ['H', 'O', 'O', 'H'],
	xy: [-150, 0, -50, 0, 50, 0, 150, 0],
	bonds: [0, 1, 1, 1, 2, 1, 2, 3, 1]
};
const peroxide = (x: number, y: number, withPairs: boolean, o: Partial<MoleculeEntity> = {}) =>
	lewis(
		x,
		y,
		PEROXIDE.els,
		PEROXIDE.xy,
		PEROXIDE.bonds,
		withPairs ? [1, 90, 1, 270, 2, 90, 2, 270] : [],
		o
	);

const RECIPE = [
	'1. Count all the outer electrons',
	'2. Join the atoms with single bonds',
	'3. Share the rest out as lone pairs',
	'4. Check: 8 round each atom, 2 for H'
];

function peroxideScene(revealed: boolean): Entities {
	return {
		h2o2: peroxide(230, 210, revealed),
		pCount: text(230, 110, '$2 \\times 1 + 2 \\times 6 = 14$ outer electrons', { size: 18 }),
		pLeft: text(
			230,
			310,
			revealed ? '$14 - 6 = 8$ left: 4 lone pairs' : '3 bonds use 6, so $14 - 6 = 8$ left',
			{ size: 18, tone: revealed ? 'result' : 'ink' }
		),
		pName: text(230, 360, 'hydrogen peroxide, $\\ce{H2O2}$', { size: 17, tone: 'muted' }),
		recipe: panel(470, 90, 310, RECIPE, {
			title: 'Recipe',
			size: 16,
			highlight: revealed ? 3 : 2
		})
	};
}

// ── Step 7: phosphorus trichloride ────────────────────────────────────────
/** A lone pair drawn by hand (two small dots) at distance d from (x, y), for wide symbols like Cl. */
function pairAt(id: string, x: number, y: number, deg: number, d = 27): Entities {
	const a = (deg * Math.PI) / 180;
	const cx = x + d * Math.cos(a);
	const cy = y - d * Math.sin(a);
	const ox = 5 * Math.sin(a);
	const oy = 5 * Math.cos(a);
	return {
		[`${id}a`]: counter(cx + ox, cy + oy, { r: 3.6, tone: 'blue' }),
		[`${id}b`]: counter(cx - ox, cy - oy, { r: 3.6, tone: 'blue' })
	};
}

function pcl3Scene(revealed: boolean): Entities {
	const LL = 90;
	const [px, py] = [220, 180];
	const cl: [number, number, number[]][] = [
		[px - LL, py, [90, 180, 270]],
		[px + LL, py, [90, 0, 270]],
		[px, py + LL, [180, 270, 0]]
	];
	const dots: Entities = {};
	if (revealed)
		cl.forEach(([x, y, angles], i) =>
			angles.forEach((a, k) => Object.assign(dots, pairAt(`lp${i}${k}`, x, y, a)))
		);
	return {
		pcl3: lewis(
			px,
			py,
			['P', 'Cl', 'Cl', 'Cl'],
			[0, 0, -LL, 0, LL, 0, 0, LL],
			[0, 1, 1, 0, 2, 1, 0, 3, 1],
			revealed ? [0, 90] : []
		),
		...dots,
		pclName: text(220, 360, 'phosphorus trichloride, $\\ce{PCl3}$', { size: 17, tone: 'muted' }),
		pclWork: panel(
			440,
			90,
			330,
			[
				'P (group 15): 5',
				'3 Cl (group 17): $3 \\times 7 = 21$',
				'Total: 26 electrons',
				'3 bonds use 6, so 20 are left',
				revealed ? '= 10 lone pairs: 9 on Cl, 1 on P' : '= ? lone pairs'
			],
			{ title: 'Count', size: 17, highlight: 4 }
		)
	};
}

const lesson: LessonInput = {
	id: 'lewis-structures',
	title: 'Lewis structures and lone pairs',
	summary:
		'A quick drawing that shows every outer electron in a molecule: which ones hold atoms together, and which sit alone as lone pairs.',
	level: 'intermediate',
	minutes: 9,
	version: 1,
	requires: ['dot-and-cross', 'electron-configuration'],
	metrics: [
		{ key: 've', label: 'Outer electrons' },
		{ key: 'bp', label: 'Bond pairs' },
		{ key: 'lp', label: 'Lone pairs' }
	],
	goals: [
		{ text: 'Turn a dot-and-cross diagram into a Lewis structure', step: 2 },
		{ text: 'Count the outer electrons in a molecule from the group numbers', step: 3 },
		{ text: 'Explain why most atoms end with 8 outer electrons and hydrogen with 2', step: 4 },
		{ text: 'Draw a Lewis structure with a four-step recipe and find its lone pairs', step: 6 }
	],
	steps: [
		{
			short: 'A first-aid puzzle',
			chapter: 'problem',
			title: 'How is hydrogen peroxide put together?',
			body: [
				'The antiseptic liquid in many first-aid kits is a weak solution of <b>hydrogen peroxide</b>, $\\ce{H2O2}$. Each molecule has two hydrogen atoms and two oxygen atoms.',
				'Which atom is joined to which? And where do all their outer electrons go? A dot-and-cross diagram gets crowded quickly. Chemists use a <b>faster drawing</b> that still shows every outer electron.'
			],
			callout: {
				kind: 'concept',
				text: 'Outer electrons (also called valence electrons) are the ones in an atom’s outermost shell. They are the only ones used in bonding.'
			},
			changes: ['+ a flask of hydrogen peroxide', '+ its four atoms, not yet joined'],
			metrics: { ve: '?', bp: '?', lp: '?' },
			scene: {
				entities: {
					bottle: glass('round', 120, 380, {
						fill: 0.55,
						liquid: 'blue',
						text: '$\\ce{H2O2}$',
						label: 'antiseptic'
					}),
					a0: text(320, 170, 'H', { size: 32 }),
					a1: text(420, 110, 'O', { size: 32 }),
					a2: text(500, 220, 'O', { size: 32 }),
					a3: text(620, 150, 'H', { size: 32 }),
					q: text(470, 300, '?', { size: 56, tone: 'unknown' }),
					q1: text(470, 370, 'Which atom joins which?', { size: 18 }),
					q2: text(470, 400, 'Where do the outer electrons go?', { size: 18 })
				}
			}
		},
		{
			short: 'Dots become lines',
			chapter: 'explore',
			title: 'From dot-and-cross to a Lewis structure',
			body: [
				'Here is water as a dot-and-cross diagram. Oxygen shares one pair of electrons with each hydrogen, and keeps two pairs to itself.',
				'A <b>Lewis structure</b> draws each shared pair as a line: <b>one line is one bond</b>, two shared electrons. Each pair that is not shared stays as two dots: a <b>lone pair</b>. Electrons are all identical, so we stop marking where each one came from.'
			],
			callout: {
				kind: 'insight',
				text: 'A Lewis structure shows which atoms are joined and where the pairs are. It does not show the shape: water is drawn straight here, but a later lesson shows it is really bent.'
			},
			changes: ['− the flask', '+ water as dot-and-cross', '+ water as a Lewis structure'],
			metrics: { ve: 8, bp: 2, lp: 2 },
			scene: {
				entities: {
					...dotCross(),
					arrow: segment(345, 220, 445, 220, { width: 3, arrow: 'end', tone: 'muted' }),
					water: WATER_FLAT(600, 220),
					wL: text(600, 310, 'Lewis structure', { size: 18 }),
					wK1: text(600, 352, 'line = shared pair (a bond)', { size: 16, tone: 'muted' }),
					wK2: text(600, 382, 'two dots = a lone pair', { size: 16, tone: 'muted' })
				}
			}
		},
		{
			short: 'Count the electrons',
			chapter: 'explore',
			title: 'Count the outer electrons',
			body: [
				'The group number tells you how many outer electrons an atom has: for groups 13 to 18, take away 10. Carbon is in group 14, so it has 4. Hydrogen has 1.',
				'Switch between the four molecules. Add up the outer electrons each time. Then count the bond pairs and lone pairs round the middle atom. What stays the same?'
			],
			callout: {
				kind: 'tip',
				text: 'Every time, the middle atom ends up with <b>4 pairs, 8 electrons</b> round it. Only the split between bond pairs and lone pairs changes.'
			},
			changes: ['− the dot-and-cross diagram', '+ one molecule at a time', '+ the electron count'],
			metrics: countScene('h2o').metrics,
			interact: {
				kind: 'toggle',
				key: 'mol',
				label: 'Molecule',
				value: 'h2o',
				options: [
					{ value: 'hf', label: 'HF' },
					{ value: 'h2o', label: 'H₂O' },
					{ value: 'nh3', label: 'NH₃' },
					{ value: 'ch4', label: 'CH₄' }
				]
			},
			scene: countScene('h2o').scene,
			live: (v) => countScene(String(v.mol))
		},
		{
			short: 'Why eight?',
			chapter: 'derive',
			title: 'Why eight electrons, and two for hydrogen?',
			body: [
				'In a bond, the shared pair counts for <b>both</b> atoms. So oxygen in water has its own 6 outer electrons plus one from each hydrogen: 8.',
				'Oxygen’s outer shell has one s box and three p boxes. Each box holds 2 electrons, so <b>4 boxes hold 8</b>. With 8, the shell is full, like neon’s. Hydrogen only has the 1s box, which is full with 2, like helium.'
			],
			callout: {
				kind: 'warn',
				text: 'Hydrogen never needs 8. Its shell is full with one shared pair, so hydrogen always makes exactly one bond and never has a lone pair.'
			},
			changes: [
				'− the molecule switch',
				'~ water stays, drawn flat',
				'+ oxygen’s 2s and 2p boxes, full'
			],
			metrics: { ve: 8, bp: 2, lp: 2 },
			scene: {
				entities: {
					water: WATER_FLAT(200, 200),
					wName: text(200, 300, 'water, $\\ce{H2O}$', { size: 18, tone: 'muted' }),
					boxes: orbitalBoxes(440, 110, ['2s', '2p'], [1, 3], [2, 6], { highlight: [0, 1] }),
					boxL: text(560, 175, 'oxygen’s outer boxes: all full', { size: 16, tone: 'muted' }),
					why: panel(
						410,
						215,
						360,
						[
							'O’s own outer electrons: 6',
							'+ 1 shared from each H: 2',
							'= 8: the 2s and 2p boxes are full',
							'H: its 1s box is full with 2'
						],
						{ size: 17, highlight: 2 }
					)
				}
			}
		},
		{
			short: 'A four-step recipe',
			chapter: 'technique',
			title: 'A recipe for any Lewis structure',
			body: [
				'Back to hydrogen peroxide. <b>Step 1:</b> count the outer electrons: $2 \\times 1 + 2 \\times 6 = 14$.',
				'<b>Step 2:</b> join the atoms with single bonds. Hydrogen can make only one bond, so the hydrogens go on the outside and the two oxygens join in the middle: H–O–O–H. Three bonds use 6 electrons, leaving 8.'
			],
			callout: {
				kind: 'tip',
				text: 'Every electron goes somewhere: 2 × (bond pairs) + 2 × (lone pairs) always equals the total you counted in step 1.'
			},
			changes: ['− water and its boxes', '+ the H–O–O–H skeleton', '+ the recipe card'],
			metrics: { ve: 14, bp: 3, lp: '?' },
			scene: { entities: peroxideScene(false) }
		},
		{
			short: 'Find the lone pairs',
			chapter: 'predict',
			title: 'Where do the last 8 electrons go?',
			body: [
				'Steps 3 and 4: share the 8 leftover electrons out as lone pairs, then check that every atom has a full shell. How many lone pairs does $\\ce{H2O2}$ have, and where are they?'
			],
			revealBody: [
				'<b>4 lone pairs, two on each oxygen.</b> 8 electrons make 4 pairs. The hydrogens are already full with 2, so the pairs go on the oxygens.',
				'Check: each oxygen has 2 bonds (4 electrons) and 2 lone pairs (4 electrons), 8 in all. Each hydrogen has 2. All 14 electrons are used: $3 \\times 2 + 4 \\times 2 = 14$.'
			],
			callout: {
				kind: 'insight',
				text: 'Lone pairs are not spare parts. They take up room round an atom, which decides a molecule’s shape, and they can be shared with other atoms later.'
			},
			changes: ['~ (after you answer) 4 lone pairs appear on the oxygens'],
			metrics: { ve: 14, bp: 3, lp: '?' },
			predict: {
				question: 'Hydrogen peroxide, H–O–O–H, has…',
				choices: [
					{
						text: '0 lone pairs: every electron is in a bond',
						hint: 'The 3 bonds use only 6 of the 14 electrons. The other 8 must go somewhere.'
					},
					{ text: '4 lone pairs, two on each oxygen', correct: true },
					{
						text: '4 lone pairs, one on each atom',
						hint: 'Each hydrogen is already full with the 2 electrons of its bond. It has no room for a lone pair.'
					},
					{
						text: '7 lone pairs',
						hint: '14 electrons make 7 pairs, but 3 of those pairs are the bonds. Only the pairs not in bonds are lone pairs.'
					}
				]
			},
			scene: { entities: peroxideScene(false) },
			live: ({ revealed }) =>
				revealed
					? { scene: { entities: peroxideScene(true) }, metrics: { ve: 14, bp: 3, lp: 4 } }
					: {}
		},
		{
			short: 'Try a bigger one',
			chapter: 'technique',
			title: 'Lone pairs in phosphorus trichloride',
			body: [
				'Phosphorus trichloride, $\\ce{PCl3}$, is used to make weedkillers and flame retardants. Phosphorus is in group 15, chlorine in group 17. The skeleton has phosphorus in the middle with three single bonds.',
				'Follow the recipe. How many lone pairs does the whole molecule have?'
			],
			revealBody: [
				'<b>10 lone pairs.</b> $5 + 3 \\times 7 = 26$ electrons; the 3 bonds use 6, leaving 20, which is 10 pairs. Each chlorine takes 3 lone pairs to fill its shell (9 pairs), and the last pair sits on phosphorus.'
			],
			callout: {
				kind: 'tip',
				text: 'Fill the outer atoms first, then put any pairs left over on the middle atom.'
			},
			changes: [
				'− hydrogen peroxide and the recipe',
				'+ the $\\ce{PCl3}$ skeleton',
				'+ the count',
				'~ (after you answer) 10 lone pairs appear'
			],
			metrics: { ve: 26, bp: 3, lp: '?' },
			interact: {
				kind: 'input',
				prompt: 'Lone pairs in $\\ce{PCl3}$: …',
				answer: 10,
				tolerance: 0,
				hints: [
					{
						values: [13],
						text: '26 electrons make 13 pairs, but 3 of them are the bonds. Take those away.'
					},
					{
						values: [9],
						text: 'That fills the three chlorines. One pair is still left over: it goes on phosphorus.'
					},
					{
						values: [20],
						text: '20 is the number of leftover electrons. Each lone pair holds 2 of them.'
					}
				],
				otherHint: 'Count the outer electrons (5 + 3 × 7), take away 2 for each bond, then halve.'
			},
			scene: { entities: pcl3Scene(false) },
			live: ({ revealed }) =>
				revealed ? { scene: { entities: pcl3Scene(true) }, metrics: { ve: 26, bp: 3, lp: 10 } } : {}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A <b>Lewis structure</b> shows every outer electron: each line is a shared pair (a bond), each pair of dots is a <b>lone pair</b>.</li><li>Outer electrons come from the group number: groups 13 to 18, take away 10.</li><li>A shared pair counts for both atoms. Most atoms end with <b>8</b> (full s and p boxes); hydrogen ends with <b>2</b> and makes one bond.</li><li>Recipe: count the electrons, join with single bonds, share the rest as lone pairs (outer atoms first), check.</li><li>2 × bond pairs + 2 × lone pairs = all the outer electrons.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: carbon dioxide and nitrogen can’t fill every shell with single bonds. They share two or three pairs at once.'
			},
			changes: ['− phosphorus trichloride', '+ hydrogen peroxide, complete', '+ recap card'],
			metrics: { ve: 14, bp: 3, lp: 4 },
			scene: {
				entities: {
					h2o2: peroxide(210, 200, true, { spread: 0.9 }),
					pName: text(210, 290, 'hydrogen peroxide, $\\ce{H2O2}$', {
						size: 17,
						tone: 'muted'
					}),
					rules: panel(
						420,
						80,
						355,
						[
							'line = shared pair = 1 bond',
							'two dots = 1 lone pair',
							'outer electrons: group (− 10)',
							'8 round each atom, 2 round H',
							'2 × bonds + 2 × lone pairs = total'
						],
						{ title: 'Rules', size: 17 }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question: 'How many lone pairs are there in a $\\ce{CCl4}$ molecule?',
			answer: 12,
			unit: 'lone pairs',
			explain:
				'$4 + 4 \\times 7 = 32$ outer electrons; 4 C–Cl bonds use 8, leaving 24 = 12 lone pairs, three on each chlorine.'
		},
		{
			kind: 'choice',
			question: 'Oxygen is in group 16. How many outer electrons does an oxygen atom have?',
			choices: [{ text: '8' }, { text: '6', correct: true }, { text: '16' }, { text: '2' }],
			explain: 'For groups 13 to 18, take away 10: $16 - 10 = 6$.'
		},
		{
			kind: 'choice',
			question: 'In a Lewis structure, a hydrogen atom always…',
			choices: [
				{ text: 'ends with 8 electrons and makes one bond' },
				{ text: 'ends with 2 electrons and makes two bonds' },
				{ text: 'ends with 2 electrons and makes one bond', correct: true }
			],
			explain: 'Hydrogen only has a 1s box, so one shared pair (2 electrons) fills it.'
		}
	]
};

export default lesson;
