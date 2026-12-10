import type { Entity } from '@dfs/engine';
import { atom, molecule, shellAngles, type PresetName } from '@dfs/kit-chem-2d';
import { segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/03-bonding/05-covalent-bonding.md
 * Same atom drawing as the rest of the module (r0 30, gap 22). Covalent pairs
 * are two atoms with overlapping outer shells (`outerOnly`); the left atom's
 * electrons are dots, the right atom's crosses, and `angles` put the shared
 * electrons side by side inside the overlap.
 *
 * Numbers: H 1 + 1 = 2; Cl 6 + 2 = 8; O 4 + 4 = 8; N 2 + 6 = 8; bonds = 8 − outer
 * (H: 2 − 1). H–H bond length 74 pm.
 */

type Entities = Record<string, Entity>;

const R = { r0: 30, gap: 22 };
const S = (7.5 / 74) * (180 / Math.PI); // pair spread on a 74-unit shell, as the kit does
const RIGHT = { electron: 'cross', electronTone: 'teal' } as const;

// ── Step 2: two hydrogen atoms ──────────────────────────────────────────────
const H_STOPS: Record<number, [number, number]> = {
	300: [200, 600],
	150: [280, 520],
	74: [340, 460]
};

function hydrogenScene(d: number) {
	const [x1, x2] = H_STOPS[d] ?? H_STOPS[300]!;
	const bonded = d === 74;
	return {
		scene: {
			entities: {
				h1: atom(x1, 210, [1], { r0: 70, gap: 22, nucleus: 'H', angles: [[bonded ? 25 : 0]] }),
				h2: atom(x2, 210, [1], {
					r0: 70,
					gap: 22,
					nucleus: 'H',
					...RIGHT,
					angles: [[bonded ? 205 : 180]]
				}),
				cap: text(
					400,
					340,
					bonded
						? 'shared pair: each H counts 2'
						: d === 150
							? 'getting closer'
							: 'too far apart to bond',
					{ size: 20, tone: bonded ? 'result' : 'muted' }
				)
			}
		},
		metrics: bonded ? { shared: 2, each: 2, bonds: 1 } : { shared: 0, each: 1, bonds: 0 }
	};
}

// ── Steps 3, 5 and 8: two atoms sharing ─────────────────────────────────────
type Mol = 'h2' | 'cl2' | 'o2' | 'n2';

interface Pair {
	shells: number[];
	sym: string;
	d: number;
	left: number[];
	right: number[];
	opts: { r0: number; gap: number };
}

const PAIRS: Record<Mol, Pair> = {
	h2: { shells: [1], sym: 'H', d: 80, left: [0], right: [180], opts: { r0: 52, gap: 22 } },
	cl2: {
		shells: [2, 8, 7],
		sym: 'Cl',
		d: 120,
		left: [90 - S, 90 + S, 180 - S, 180 + S, 270 - S, 270 + S, 0],
		right: [90 - S, 90 + S, -S, S, 270 - S, 270 + S, 180],
		opts: R
	},
	o2: {
		shells: [2, 6],
		sym: 'O',
		d: 80,
		left: [118, 142, 218, 242, 14, -14],
		right: [38, 62, 298, 322, 166, 194],
		opts: R
	},
	n2: {
		shells: [2, 5],
		sym: 'N',
		d: 80,
		left: [168, 192, 0, 25, -25],
		right: [-12, 12, 180, 155, 205],
		opts: R
	}
};

/** Inner-shell angles (hidden by outerOnly) followed by the outer shell's. */
function anglesFor(p: Pair, outer: number[]): number[][] {
	const inner = p.shells.slice(0, -1).map((k, i) => shellAngles(k, p.opts.r0 + i * p.opts.gap));
	return [...inner, outer];
}

/** Two atoms of one element, centred on (cx, cy); `d` overrides their separation. */
function sharePair(mol: Mol, cx: number, cy: number, d?: number): Entities {
	const p = PAIRS[mol];
	const sep = d ?? p.d;
	return {
		a1: atom(cx - sep / 2, cy, p.shells, {
			...p.opts,
			nucleus: p.sym,
			nucleusTone: 'teal',
			outerOnly: true,
			angles: anglesFor(p, p.left)
		}),
		a2: atom(cx + sep / 2, cy, p.shells, {
			...p.opts,
			...RIGHT,
			nucleus: p.sym,
			nucleusTone: 'teal',
			outerOnly: true,
			angles: anglesFor(p, p.right)
		})
	};
}

// ── Step 3 ──────────────────────────────────────────────────────────────────
function chlorineScene(revealed: boolean): Entities {
	return {
		...sharePair('cl2', 400, 210, revealed ? 120 : 340),
		cap: text(
			400,
			340,
			revealed ? 'each Cl counts 6 + 2 = 8' : 'chlorine: 7 outer electrons each',
			{
				size: 20,
				tone: revealed ? 'result' : 'muted'
			}
		),
		...(revealed ? { formula: text(400, 385, '$\\ce{Cl-Cl}$', { size: 26 }) } : {})
	};
}

// ── Step 5 ──────────────────────────────────────────────────────────────────
const MOLS: Record<
	Mol,
	{
		count: string;
		formula: string;
		line: string;
		preset: PresetName;
		metrics: Record<string, number>;
	}
> = {
	h2: {
		count: 'each H counts 2',
		formula: '$\\ce{H-H}$',
		line: 'single bond: 1 shared pair',
		preset: 'hydrogen',
		metrics: { shared: 2, each: 2, bonds: 1 }
	},
	cl2: {
		count: 'each Cl counts 8',
		formula: '$\\ce{Cl-Cl}$',
		line: 'single bond: 1 shared pair',
		preset: 'chlorine',
		metrics: { shared: 2, each: 8, bonds: 1 }
	},
	o2: {
		count: 'each O counts 4 + 4 = 8',
		formula: '$\\ce{O=O}$',
		line: 'double bond: 2 shared pairs',
		preset: 'oxygen',
		metrics: { shared: 4, each: 8, bonds: 2 }
	},
	n2: {
		count: 'each N counts 2 + 6 = 8',
		formula: '$\\ce{N#N}$',
		line: 'triple bond: 3 shared pairs',
		preset: 'nitrogen',
		metrics: { shared: 6, each: 8, bonds: 3 }
	}
};

function bondsScene(mol: Mol): Entities {
	const m = MOLS[mol];
	return {
		...sharePair(mol, 260, 200),
		cap: text(260, 320, m.count, { size: 18, tone: 'result' }),
		formula: text(590, 140, m.formula, { size: 36 }),
		line: text(590, 195, m.line, { size: 16, tone: 'muted' }),
		mol: molecule(590, 285, m.preset, { mode: 'ball' })
	};
}

// ── Step 7 ──────────────────────────────────────────────────────────────────
const small = (x: number, y: number, angle: number) =>
	molecule(x, y, 'water', { mode: 'ball', r: 12, spread: 0.55, angle });

const lesson: LessonInput = {
	id: 'covalent-bonding',
	title: 'Covalent bonding: sharing electrons',
	summary:
		'The air you breathe is mostly pairs of identical atoms. Neither can give an electron to the other, so how do they hold on? They share.',
	level: 'beginner',
	minutes: 8,
	version: 1,
	requires: ['why-atoms-bond'],
	metrics: [
		{ key: 'shared', label: 'Shared electrons' },
		{ key: 'each', label: 'Each atom counts' },
		{ key: 'bonds', label: 'Bonds' }
	],
	goals: [
		{
			text: 'See how two hydrogen atoms share a pair of electrons to make a covalent bond',
			step: 2
		},
		{ text: 'Work out that two chlorine atoms share one pair, so each counts 8', step: 3 },
		{ text: 'Predict how many bonds an atom makes from the electrons it needs', step: 4 },
		{
			text: 'Draw the single, double and triple bonds in $\\ce{H2}$, $\\ce{Cl2}$, $\\ce{O2}$ and $\\ce{N2}$',
			step: 5
		},
		{
			text: 'Explain that covalent bonds are strong, even though water boils at only 100 °C',
			step: 7
		}
	],
	steps: [
		{
			short: 'Twin atoms',
			chapter: 'problem',
			title: 'Two identical atoms: who gives the electron?',
			body: [
				'Nearly all the air you breathe is nitrogen and oxygen. Both are made of <b>pairs of identical atoms</b>: $\\ce{N2}$ and $\\ce{O2}$. Hydrogen gas is pairs too: $\\ce{H2}$.',
				'In ionic bonding a metal gives electrons to a non-metal. But these are two non-metals of the same kind. Both atoms would rather gain an electron than lose one. So what holds them together?'
			],
			callout: {
				kind: 'concept',
				text: 'A molecule is a group of atoms held together by bonds. The small 2 in $\\ce{O2}$ means two oxygen atoms in each molecule.'
			},
			changes: ['+ hydrogen, oxygen and nitrogen molecules', '+ the question'],
			metrics: { shared: '?', each: '?', bonds: '?' },
			scene: {
				entities: {
					h2: molecule(150, 180, 'hydrogen', { mode: 'ball' }),
					o2: molecule(400, 180, 'oxygen', { mode: 'ball' }),
					n2: molecule(650, 180, 'nitrogen', { mode: 'ball' }),
					h2F: text(150, 260, '$\\ce{H2}$', { size: 22 }),
					o2F: text(400, 260, '$\\ce{O2}$', { size: 22 }),
					n2F: text(650, 260, '$\\ce{N2}$', { size: 22 }),
					h2L: text(150, 295, 'hydrogen gas', { size: 16, tone: 'muted' }),
					o2L: text(400, 295, '21 % of air', { size: 16, tone: 'muted' }),
					n2L: text(650, 295, '78 % of air', { size: 16, tone: 'muted' }),
					q: text(400, 385, 'Both atoms the same. Neither can give. What holds them?', {
						size: 20,
						tone: 'unknown'
					})
				}
			}
		},
		{
			short: 'Bring them close',
			chapter: 'explore',
			title: 'Two hydrogen atoms share a pair',
			body: [
				'Each hydrogen atom has 1 electron, and its shell is full with 2. Neither atom can take the other’s electron: they pull equally hard. Drag the atoms together.',
				'When they are close enough, their shells <b>overlap</b> and both electrons sit between the two nuclei. Each nucleus pulls on both electrons, and that holds the atoms together. A <b>shared pair</b> of electrons is a <b>covalent bond</b>.'
			],
			callout: {
				kind: 'concept',
				text: 'Shared electrons count for both atoms. Each hydrogen now has 2 electrons in its shell, so both shells are full. (1 pm, a picometre, is a millionth of a millionth of a metre.)'
			},
			changes: [
				'− the three molecules',
				'+ two hydrogen atoms',
				'+ slider for the distance between them'
			],
			metrics: hydrogenScene(300).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{
						key: 'd',
						label: 'Distance apart (pm)',
						min: 74,
						max: 300,
						step: 1,
						value: 300,
						snaps: [74, 150, 300]
					}
				]
			},
			scene: hydrogenScene(300).scene,
			live: (v) => hydrogenScene(Number(v.d))
		},
		{
			short: 'Chlorine',
			chapter: 'predict',
			title: 'How do two chlorine atoms share?',
			body: [
				'A chlorine atom has 7 outer electrons and needs 8. Two chlorine atoms meet. How do they bond?'
			],
			revealBody: [
				'Each chlorine shares <b>one</b> electron. Together they make one shared pair in the overlap. Each atom keeps its other 6 and counts the pair as well: $6 + 2 = 8$. Both outer shells are full.',
				'One shared pair is a <b>single bond</b>, drawn as a line: $\\ce{Cl-Cl}$.'
			],
			changes: [
				'+ two chlorine atoms, outer shells only',
				'~ (after you answer) they overlap and share one pair'
			],
			metrics: { shared: '?', each: 7, bonds: '?' },
			predict: {
				question: 'Two chlorine atoms bond by…',
				choices: [
					{
						text: 'each sharing all 7 of its outer electrons',
						hint: 'Then each would count 14. A full shell needs only 8: its 7 plus 1 more.'
					},
					{ text: 'each sharing 1 electron, making one shared pair', correct: true },
					{
						text: 'one chlorine giving an electron to the other',
						hint: 'The two atoms are identical and pull equally hard, so neither can win an electron from the other.'
					},
					{
						text: 'each sharing 2 electrons',
						hint: 'That would make two shared pairs, and each atom would count 9. One pair is enough to reach 8.'
					}
				]
			},
			scene: { entities: chlorineScene(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: chlorineScene(true) },
							metrics: { shared: 2, each: 8, bonds: 1 }
						}
					: {}
		},
		{
			short: 'How many bonds?',
			chapter: 'derive',
			title: 'Bonds = electrons still needed',
			body: [
				'Each shared pair adds <b>one</b> extra electron to each atom’s count: its own electron is already counted, and it gains its partner’s.',
				'So an atom makes as many bonds as the electrons it still needs. Chlorine needs 1, so it makes 1 bond. Oxygen needs 2, so it makes 2. Nitrogen makes 3 and carbon makes 4. Hydrogen needs 1 to fill its small shell of 2, so it makes 1.'
			],
			callout: {
				kind: 'insight',
				text: 'This is why carbon can build chains and rings: with 4 bonds each, carbon atoms can join to each other and still have room for more.'
			},
			changes: ['− chlorine atoms', '+ table: electrons needed and bonds made'],
			metrics: { shared: '2 per bond', each: '8 (H: 2)', bonds: 'needed electrons' },
			scene: {
				entities: {
					rule: table(
						105,
						70,
						[
							['Atom', 'Outer electrons', 'Needs', 'Bonds it makes'],
							['H', '1', '1', '1'],
							['Cl', '7', '1', '1'],
							['O', '6', '2', '2'],
							['N', '5', '3', '3'],
							['C', '4', '4', '4']
						],
						{ colW: [130, 170, 120, 170], rowH: 44, size: 17, highlightCol: 3 }
					),
					note: text(400, 380, 'each bond = one shared pair = +1 electron for each atom', {
						size: 18,
						tone: 'result'
					})
				}
			}
		},
		{
			short: 'Double and triple',
			chapter: 'explore',
			title: 'Two pairs, three pairs',
			body: [
				'Switch between the molecules. Oxygen needs 2 electrons, so two oxygen atoms share <b>two pairs</b>: a double bond, drawn $\\ce{O=O}$. Nitrogen needs 3, so it shares <b>three pairs</b>: a triple bond, $\\ce{N#N}$.',
				'Count each atom’s electrons, shared ones included: always 8 (2 for hydrogen). The electrons that are not shared stay in pairs on their own atom.'
			],
			callout: {
				kind: 'tip',
				text: 'The triple bond in $\\ce{N2}$ is very hard to break, which is why the nitrogen in the air hardly reacts at all.'
			},
			changes: [
				'− the table',
				'+ two overlapping atoms with their shared pairs',
				'+ line formula and molecule',
				'+ switch: four molecules'
			],
			metrics: MOLS.h2.metrics,
			interact: {
				kind: 'toggle',
				key: 'mol',
				value: 'h2',
				options: [
					{ value: 'h2', label: 'H₂' },
					{ value: 'cl2', label: 'Cl₂' },
					{ value: 'o2', label: 'O₂' },
					{ value: 'n2', label: 'N₂' }
				]
			},
			scene: { entities: bondsScene('h2') },
			live: (v) => {
				const mol = String(v.mol) as Mol;
				return { scene: { entities: bondsScene(mol) }, metrics: MOLS[mol].metrics };
			}
		},
		{
			short: 'Different partners',
			chapter: 'insight',
			title: 'Water, ammonia and methane',
			body: [
				'Different non-metals share too. Oxygen needs 2 electrons, so it shares one pair with each of <b>two</b> hydrogen atoms: water, $\\ce{H2O}$. Nitrogen bonds to three hydrogens to make ammonia, $\\ce{NH3}$, and carbon to four to make methane, $\\ce{CH4}$.',
				'The bond counts from the table decide the formulas. Methane is the main gas in natural gas and in biogas (gobar gas).'
			],
			callout: {
				kind: 'concept',
				text: 'The dots on water and ammonia are pairs of outer electrons that are not shared. They are called lone pairs.'
			},
			changes: ['− the overlapping atoms', '+ water, ammonia and methane', '+ bond counts'],
			metrics: { shared: '2 per line', each: '8 (H: 2)', bonds: '2, 3, 4' },
			scene: {
				entities: {
					water: molecule(150, 170, 'water', { mode: 'letters' }),
					ammonia: molecule(400, 170, 'ammonia', { mode: 'letters' }),
					methane: molecule(650, 170, 'methane', { mode: 'letters' }),
					wF: text(150, 270, '$\\ce{H2O}$', { size: 22 }),
					aF: text(400, 270, '$\\ce{NH3}$', { size: 22 }),
					mF: text(650, 270, '$\\ce{CH4}$', { size: 22 }),
					wL: text(150, 305, 'O makes 2 bonds', { size: 16, tone: 'muted' }),
					aL: text(400, 305, 'N makes 3 bonds', { size: 16, tone: 'muted' }),
					mL: text(650, 305, 'C makes 4 bonds', { size: 16, tone: 'muted' }),
					rule: text(400, 385, 'Each line is one shared pair', { size: 20, tone: 'result' })
				}
			}
		},
		{
			short: 'Strong or weak?',
			chapter: 'insight',
			title: 'Boiling water doesn’t break its bonds',
			body: [
				'Water boils at only 100 °C. Does that mean its covalent bonds are weak? No. When water boils, the molecules <b>move apart</b>, but every molecule stays whole: steam is still $\\ce{H2O}$.',
				'The O–H bonds inside each molecule are strong. Water molecules only start to fall apart into atoms above about <b>2000 °C</b>. What is weak is the pull between separate molecules.'
			],
			callout: {
				kind: 'warn',
				text: '“Covalent” does not mean weak. A covalent bond is a strong bond. Diamond is held together entirely by covalent bonds, and it is the hardest natural substance. Later lessons show why some covalent substances are gases and others are diamonds.'
			},
			changes: [
				'− water, ammonia and methane',
				'+ water molecules close together',
				'+ the same molecules spread out as steam'
			],
			metrics: { shared: '2 per O–H bond', each: '8 (H: 2)', bonds: '2 per molecule' },
			scene: {
				entities: {
					w0: small(110, 190, 0),
					w1: small(195, 200, 60),
					w2: small(150, 270, -40),
					wL: text(150, 340, 'water', { size: 18 }),
					boil: segment(250, 230, 330, 230, { width: 2.5, arrow: 'end' }),
					boilL: text(290, 200, 'boil: 100 °C', { size: 16 }),
					s0: small(410, 120, 20),
					s1: small(530, 230, -70),
					s2: small(420, 330, 140),
					sL1: text(660, 120, 'steam:', { size: 18 }),
					sL2: text(660, 148, 'every molecule', { size: 18 }),
					sL3: text(660, 176, 'still whole', { size: 18 }),
					hot: text(400, 405, 'To break the O–H bonds: over 2000 °C', {
						size: 20,
						tone: 'accent'
					})
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Non-metal atoms bond by <b>sharing</b> pairs of electrons: a <b>covalent bond</b>.</li><li>A shared pair counts for <b>both</b> atoms, so both reach a full shell.</li><li>Bonds an atom makes = electrons it needs: H and Cl 1, O 2, N 3, C 4.</li><li>One shared pair is a single bond, two a double bond, three a triple bond.</li><li>Covalent bonds are strong; boiling water only separates whole molecules.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: a quick way to draw all of this, the dot-and-cross diagram.'
			},
			changes: [
				'− the water picture',
				'+ chlorine’s shared pair',
				'+ single, double and triple bonds'
			],
			metrics: { shared: '2, 4, 6', each: '8 (H: 2)', bonds: '1, 2, 3' },
			scene: {
				entities: {
					...sharePair('cl2', 230, 200),
					cap: text(230, 320, 'shared pair = covalent bond', { size: 18, tone: 'result' }),
					f1: text(560, 120, '$\\ce{H-H}$', { size: 26 }),
					f2: text(560, 200, '$\\ce{O=O}$', { size: 26 }),
					f3: text(560, 280, '$\\ce{N#N}$', { size: 26 }),
					l1: text(690, 120, 'single', { size: 18, tone: 'muted' }),
					l2: text(690, 200, 'double', { size: 18, tone: 'muted' }),
					l3: text(690, 280, 'triple', { size: 18, tone: 'muted' })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Which pair of elements joins by covalent bonds?',
			choices: [
				{ text: 'Sodium and chlorine' },
				{ text: 'Carbon and oxygen', correct: true },
				{ text: 'Magnesium and oxygen' },
				{ text: 'Potassium and fluorine' }
			],
			explain:
				'Carbon and oxygen are both non-metals, so they share electrons. Each of the other pairs is a metal and a non-metal, which form ions.'
		},
		{
			kind: 'number',
			question: 'How many electrons are shared in a triple bond, such as the one in $\\ce{N#N}$?',
			answer: 6,
			unit: 'electrons',
			explain: 'A triple bond is three shared pairs: $3 \\times 2 = 6$ electrons.'
		}
	]
};

export default lesson;
