import type { Entity } from '@dfs/engine';
import { atom, molecule, shellAngles, type PresetName } from '@dfs/kit-chem-2d';
import { panel, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/03-bonding/06-dot-and-cross.md
 * Same atom drawing as the rest of the module (r0 30, gap 22, so outer
 * shells of 52 and 74; hydrogen gets one shell of 40). Covalent diagrams are
 * overlapping outer shells (`outerOnly`): the shared electrons sit on the
 * bond axis inside each overlap, one dot and one cross. Ionic diagrams are
 * separate ions in brackets: metal ions `accent` with crosses, non-metal ions
 * `teal` with dots and the received electrons as accent crosses.
 *
 * Numbers: Cl₂ 2 × 17 = 34 electrons, outer 7 + 7 = 14; H₂O 6 + 1 + 1 = 8;
 * NH₃ 5 + 3 = 8, 5 − 3 = 2 left = 1 lone pair; CH₄ 4 + 4 = 8; HCl 7 + 1 = 8;
 * CO₂ 4 + 6 + 6 = 16 = 8 shared + 8 lone; C 4 + 4 = 8, O 6 + 2 = 8.
 */

type Entities = Record<string, Entity>;

const R = { r0: 30, gap: 22 };
const H = { r0: 40, gap: 22 };
const DOT = { nucleusTone: 'teal' } as const;
const CROSS = { nucleusTone: 'teal', electron: 'cross', electronTone: 'teal' } as const;

const rad = (a: number) => (a * Math.PI) / 180;
/** Two electrons side by side around direction `a` on a shell of radius `r` (as the kit spaces pairs). */
const pair = (a: number, r: number) => {
	const s = ((7.5 / r) * 180) / Math.PI;
	return [a - s, a + s];
};
/** Point at distance d in direction a (degrees, anticlockwise) from (x, y). */
const at = (x: number, y: number, a: number, d: number): [number, number] => [
	x + d * Math.cos(rad(a)),
	y - d * Math.sin(rad(a))
];

/** An atom drawn outer shell only, with its outer electrons at `outer` angles. */
function shellAtom(
	x: number,
	y: number,
	sym: string,
	shells: number[],
	outer: number[],
	cross: boolean,
	full = false
) {
	const opts = sym === 'H' ? H : R;
	const inner = shells.slice(0, -1).map((k, i) => shellAngles(k, opts.r0 + i * opts.gap));
	return atom(x, y, shells, {
		...opts,
		...(cross ? CROSS : DOT),
		nucleus: sym,
		outerOnly: !full,
		angles: [...inner, outer]
	});
}

/** A hydrogen atom bonded to a centre at (cx, cy) in direction a, d away. */
const hydrogen = (cx: number, cy: number, a: number, d: number) => {
	const [x, y] = at(cx, cy, a, d);
	return shellAtom(x, y, 'H', [1], [a + 180], true);
};

// ── Steps 1 and 2: chlorine ─────────────────────────────────────────────────
const S74 = pair(0, 74)[1]!;
function chlorine(cx: number, cy: number, full: boolean): Entities {
	return {
		a1: shellAtom(
			cx - 60,
			cy,
			'Cl',
			[2, 8, 7],
			[90 - S74, 90 + S74, 180 - S74, 180 + S74, 270 - S74, 270 + S74, 0],
			false,
			full
		),
		a2: shellAtom(
			cx + 60,
			cy,
			'Cl',
			[2, 8, 7],
			[90 - S74, 90 + S74, -S74, S74, 270 - S74, 270 + S74, 180],
			true,
			full
		)
	};
}

// ── Covalent molecules ──────────────────────────────────────────────────────
type Mol = 'h2o' | 'nh3' | 'ch4' | 'hcl' | 'co2';
const DH = 68; // centre to hydrogen for a 52 shell

function covalent(mol: Mol, cx: number, cy: number, lonePair = true): Entities {
	switch (mol) {
		case 'h2o':
			return {
				a0: shellAtom(cx, cy, 'O', [2, 6], [210, 330, ...pair(50, 52), ...pair(130, 52)], false),
				a1: hydrogen(cx, cy, 210, DH),
				a2: hydrogen(cx, cy, 330, DH)
			};
		case 'nh3':
			return {
				a0: shellAtom(
					cx,
					cy,
					'N',
					lonePair ? [2, 5] : [2, 3],
					[30, 150, 270, ...pair(90, 52)],
					false
				),
				a1: hydrogen(cx, cy, 150, DH),
				a2: hydrogen(cx, cy, 30, DH),
				a3: hydrogen(cx, cy, 270, DH)
			};
		case 'ch4':
			return {
				a0: shellAtom(cx, cy, 'C', [2, 4], [180, 0, 270, 90], false),
				a1: hydrogen(cx, cy, 180, DH),
				a2: hydrogen(cx, cy, 0, DH),
				a3: hydrogen(cx, cy, 270, DH),
				a4: hydrogen(cx, cy, 90, DH)
			};
		case 'hcl':
			return {
				a0: shellAtom(
					cx - 30,
					cy,
					'Cl',
					[2, 8, 7],
					[0, ...pair(90, 74), ...pair(180, 74), ...pair(270, 74)],
					false
				),
				a2: hydrogen(cx - 30, cy, 0, 90)
			};
		case 'co2':
			return {
				a0: shellAtom(cx, cy, 'C', [2, 4], [14, -14, 166, 194], true),
				a1: shellAtom(
					cx - 80,
					cy,
					'O',
					[2, 6],
					[14, -14, ...pair(125, 52), ...pair(235, 52)],
					false
				),
				a2: shellAtom(
					cx + 80,
					cy,
					'O',
					[2, 6],
					[166, 194, ...pair(55, 52), ...pair(305, 52)],
					false
				)
			};
	}
}

// ── Step 5: three molecules ─────────────────────────────────────────────────
type Pick = 'hcl' | 'h2o' | 'ch4';
const PICKS: Record<
	Pick,
	{
		formula: string;
		pairs: string;
		count: string;
		preset: PresetName;
		lp?: number[];
		metrics: Record<string, number | string>;
	}
> = {
	hcl: {
		formula: 'hydrogen chloride, $\\ce{HCl}$',
		pairs: '1 bonding pair, 3 lone pairs',
		count: 'Cl counts 8, H counts 2',
		preset: 'hydrogen-chloride',
		lp: [1, 90, 1, 0, 1, 270],
		metrics: { drawn: 8, pairs: 1, lone: 3, count: '8 (H: 2)' }
	},
	h2o: {
		formula: 'water, $\\ce{H2O}$',
		pairs: '2 bonding pairs, 2 lone pairs',
		count: 'O counts 8, each H counts 2',
		preset: 'water',
		metrics: { drawn: 8, pairs: 2, lone: 2, count: '8 (H: 2)' }
	},
	ch4: {
		formula: 'methane, $\\ce{CH4}$',
		pairs: '4 bonding pairs, no lone pairs',
		count: 'C counts 8, each H counts 2',
		preset: 'methane',
		metrics: { drawn: 8, pairs: 4, lone: 0, count: '8 (H: 2)' }
	}
};

function pickScene(p: Pick): Entities {
	const d = PICKS[p];
	return {
		...covalent(p, 230, 210),
		name: text(570, 110, d.formula, { size: 22 }),
		pr: text(570, 150, d.pairs, { size: 17, tone: 'muted' }),
		ct: text(570, 182, d.count, { size: 17, tone: 'result' }),
		lines: molecule(570, 300, d.preset, {
			mode: 'letters',
			...(d.lp ? { lonePairs: d.lp } : {})
		})
	};
}

// ── Step 7: ions ────────────────────────────────────────────────────────────
type Ion = 'nacl' | 'mgo' | 'mgcl2';
const METAL = { ...R, nucleusTone: 'accent', electron: 'cross', electronTone: 'accent' } as const;
const NONMETAL = { ...R, nucleusTone: 'teal', crossTone: 'accent', outerOnly: true } as const;

const IONS: Record<
	Ion,
	{
		m: string;
		mx: number;
		mCharge: string;
		mLabel: string;
		n: string;
		nShells: number[];
		nCharge: string;
		moved: number;
		nLabel: string;
		xs: number[];
		formula: string;
		metrics: Record<string, number | string>;
	}
> = {
	nacl: {
		m: 'Na',
		mx: 260,
		mCharge: '+',
		mLabel: '$\\ce{Na+}$: 2, 8',
		n: 'Cl',
		nShells: [2, 8, 8],
		nCharge: '−',
		moved: 1,
		nLabel: '$\\ce{Cl-}$: 2, 8, 8',
		xs: [530],
		formula: '$\\ce{NaCl}$: 1 electron moved, none shared',
		metrics: { drawn: 16, pairs: 0, lone: '—', count: 8 }
	},
	mgo: {
		m: 'Mg',
		mx: 260,
		mCharge: '2+',
		mLabel: '$\\ce{Mg^2+}$: 2, 8',
		n: 'O',
		nShells: [2, 8],
		nCharge: '2−',
		moved: 2,
		nLabel: '$\\ce{O^2-}$: 2, 8',
		xs: [530],
		formula: '$\\ce{MgO}$: 2 electrons moved, none shared',
		metrics: { drawn: 16, pairs: 0, lone: '—', count: 8 }
	},
	mgcl2: {
		m: 'Mg',
		mx: 400,
		mCharge: '2+',
		mLabel: '$\\ce{Mg^2+}$: 2, 8',
		n: 'Cl',
		nShells: [2, 8, 8],
		nCharge: '−',
		moved: 1,
		nLabel: '$\\ce{Cl-}$: 2, 8, 8',
		xs: [140, 660],
		formula: '$\\ce{MgCl2}$: 2 electrons moved, one to each Cl',
		metrics: { drawn: 24, pairs: 0, lone: '—', count: 8 }
	}
};

function ionScene(k: Ion): Entities {
	const d = IONS[k];
	const out: Entities = {
		ion1: atom(d.mx, 190, [2, 8], { ...METAL, nucleus: d.m, outerOnly: true, charge: d.mCharge }),
		ion1L: text(d.mx, 315, d.mLabel, { size: 17 }),
		formula: text(400, 390, d.formula, { size: 20, tone: 'result' })
	};
	d.xs.forEach((x, i) => {
		out[`ion${i + 2}`] = atom(x, 190, d.nShells, {
			...NONMETAL,
			nucleus: d.n,
			crosses: d.moved,
			charge: d.nCharge
		});
		out[`ion${i + 2}L`] = text(x, 315, d.nLabel, { size: 17 });
	});
	return out;
}

const lesson: LessonInput = {
	id: 'dot-and-cross',
	title: 'Dot-and-cross diagrams',
	summary:
		'A chlorine molecule has 34 electrons, but only 2 hold it together. Learn the quick drawing chemists use to show only the electrons that matter.',
	level: 'beginner',
	minutes: 8,
	version: 1,
	requires: ['covalent-bonding', 'ionic-bonding'],
	metrics: [
		{ key: 'drawn', label: 'Electrons drawn' },
		{ key: 'pairs', label: 'Bonding pairs' },
		{ key: 'lone', label: 'Lone pairs' },
		{ key: 'count', label: 'Each atom counts' }
	],
	goals: [
		{ text: 'Explain why a dot-and-cross diagram shows only the outer shells', step: 2 },
		{ text: 'Draw a covalent molecule step by step, with bonding pairs and lone pairs', step: 3 },
		{ text: 'Work out the lone pairs on an atom from its outer electrons', step: 4 },
		{
			text: 'Check a diagram: every atom counts 8 (hydrogen 2), and no electron is lost',
			step: 6
		},
		{ text: 'Draw ionic compounds as separate ions in brackets with their charges', step: 7 }
	],
	steps: [
		{
			short: '34 electrons',
			chapter: 'problem',
			title: 'Do you need to draw all 34 electrons?',
			body: [
				'Chlorine keeps the water in swimming pools and city taps safe to use. Each chlorine molecule, $\\ce{Cl2}$, is two chlorine atoms with 17 electrons each: <b>34 electrons</b> to draw.',
				'Drawing them all takes a long time, and the picture gets crowded. Only 2 of the 34 make the bond. Which electrons do you really need to show?'
			],
			callout: {
				kind: 'concept',
				text: 'The left atom’s electrons are dots and the right atom’s are crosses, as in the covalent bonding lesson.'
			},
			changes: ['+ a chlorine molecule with every shell drawn', '+ the question'],
			metrics: { drawn: 34, pairs: '?', lone: '?', count: '?' },
			scene: {
				entities: {
					...chlorine(400, 190, true),
					cap: text(400, 310, 'chlorine, $\\ce{Cl2}$: 17 + 17 = 34 electrons', { size: 20 }),
					q: text(400, 385, 'Which electrons do you really need to draw?', {
						size: 20,
						tone: 'unknown'
					})
				}
			}
		},
		{
			short: 'Outer shells only',
			chapter: 'explore',
			title: 'Only the outer shell takes part',
			body: [
				'Switch between the two pictures. The inner shells are full, and they stay exactly the same when the atoms bond. Only the <b>outer shells</b> change.',
				'So a dot-and-cross diagram draws only the outer shells: 7 + 7 = 14 electrons instead of 34. The shared pair sits where the two shells overlap, one dot and one cross.'
			],
			callout: {
				kind: 'concept',
				text: 'Dots and crosses are not different kinds of electron. All electrons are identical; the two marks only show which atom each one came from.'
			},
			changes: ['~ inner shells hidden', '+ switch: every shell or outer shells only'],
			metrics: { drawn: 14, pairs: 1, lone: 6, count: 8 },
			interact: {
				kind: 'toggle',
				key: 'view',
				value: 'outer',
				options: [
					{ value: 'outer', label: 'Outer shells' },
					{ value: 'full', label: 'Every shell' }
				]
			},
			scene: {
				entities: {
					...chlorine(400, 190, false),
					cap: text(400, 310, 'outer shells only: 7 + 7 = 14 electrons', {
						size: 20,
						tone: 'result'
					}),
					key: text(400, 385, 'each Cl counts 6 + 2 = 8', { size: 18, tone: 'muted' })
				}
			},
			live: (v) => {
				const full = String(v.view) === 'full';
				return {
					scene: {
						entities: {
							...chlorine(400, 190, full),
							cap: text(
								400,
								310,
								full
									? 'every shell: 17 + 17 = 34 electrons'
									: 'outer shells only: 7 + 7 = 14 electrons',
								{ size: 20, tone: full ? 'ink' : 'result' }
							),
							key: text(400, 385, 'each Cl counts 6 + 2 = 8', { size: 18, tone: 'muted' })
						}
					},
					metrics: { drawn: full ? 34 : 14, pairs: 1, lone: 6, count: 8 }
				};
			}
		},
		{
			short: 'Draw water',
			chapter: 'technique',
			title: 'Drawing water in four moves',
			body: [
				'Follow the card. Oxygen has 6 outer electrons (dots) and each hydrogen has 1 (a cross). Oxygen needs 2 more, so it makes <b>2 bonds</b>: one overlap with each hydrogen, one dot and one cross in each.',
				'Oxygen’s other 4 electrons go in <b>2 pairs</b> on the outside. Pairs that are not shared are called <b>lone pairs</b>. Last, count: oxygen has 8, each hydrogen 2.'
			],
			callout: {
				kind: 'tip',
				text: 'Put the atom that makes the most bonds in the middle. Hydrogen makes only 1 bond, so it is never in the middle.'
			},
			changes: [
				'− the chlorine molecule',
				'+ water as a dot-and-cross diagram',
				'+ card: four moves and a check'
			],
			metrics: { drawn: 8, pairs: 2, lone: 2, count: '8 (H: 2)' },
			scene: {
				entities: {
					...covalent('h2o', 200, 200),
					wL: text(200, 330, 'water, $\\ce{H2O}$', { size: 20 }),
					card: panel(
						350,
						80,
						410,
						[
							'1. Draw each outer shell only',
							'2. Overlap two shells for each bond',
							'3. One dot and one cross in each overlap',
							'4. Other electrons in pairs outside',
							'Check: O counts 6 + 2 = 8, each H 2'
						],
						{ size: 17, lineH: 40, highlight: 4 }
					)
				}
			}
		},
		{
			short: 'Ammonia',
			chapter: 'predict',
			title: 'How many lone pairs does nitrogen keep?',
			body: [
				'Ammonia, $\\ce{NH3}$, is the sharp smell of some cleaning liquids. Nitrogen has 5 outer electrons. It shares one with each of the 3 hydrogens. How many lone pairs does it have left?'
			],
			revealBody: [
				'Nitrogen uses 3 of its 5 electrons in bonds. The other <b>2 electrons</b> make <b>1 lone pair</b>. Count: 3 shared pairs + 1 lone pair = 8 electrons around nitrogen.'
			],
			callout: {
				kind: 'insight',
				text: 'A lone pair is two electrons, not one. Leftover electrons ÷ 2 = lone pairs.'
			},
			changes: [
				'− water and the card',
				'+ nitrogen bonded to three hydrogens',
				'~ (after you answer) nitrogen’s lone pair'
			],
			metrics: { drawn: 8, pairs: 3, lone: '?', count: '?' },
			predict: {
				question: 'In ammonia, nitrogen has…',
				choices: [
					{
						text: '3 lone pairs, one for each hydrogen',
						hint: 'The electrons next to each hydrogen are shared pairs, not lone pairs. Count what is left after the 3 bonds.'
					},
					{
						text: 'no lone pairs: all its electrons are in bonds',
						hint: 'Only 3 of nitrogen’s 5 electrons are needed for the 3 bonds. 2 are left over.'
					},
					{ text: '1 lone pair', correct: true },
					{
						text: '2 lone pairs, from the 2 electrons left',
						hint: 'A lone pair is a pair: 2 electrons. Two leftover electrons make only one pair.'
					}
				]
			},
			scene: {
				entities: {
					...covalent('nh3', 230, 215, false),
					nL: text(230, 345, 'ammonia, $\\ce{NH3}$', { size: 20 }),
					i1: text(580, 150, 'nitrogen: 5 outer electrons', { size: 18 }),
					i2: text(580, 190, '3 used in bonds', { size: 18 }),
					i3: text(580, 230, 'lone pairs left: ?', { size: 18, tone: 'unknown' })
				}
			},
			live: ({ revealed }) =>
				revealed
					? {
							scene: {
								entities: {
									...covalent('nh3', 230, 215, true),
									nL: text(230, 345, 'ammonia, $\\ce{NH3}$', { size: 20 }),
									i1: text(580, 150, 'nitrogen: 5 outer electrons', { size: 18 }),
									i2: text(580, 190, '3 used in bonds', { size: 18 }),
									i3: text(580, 230, '5 − 3 = 2 left: 1 lone pair', { size: 18, tone: 'result' }),
									i4: text(580, 270, 'N counts 6 + 2 = 8', { size: 18, tone: 'muted' })
								}
							},
							metrics: { drawn: 8, pairs: 3, lone: 1, count: '8 (H: 2)' }
						}
					: {}
		},
		{
			short: 'Three molecules',
			chapter: 'explore',
			title: 'From diagram to line formula',
			body: [
				'Switch between the molecules. Each overlap holds one <b>bonding pair</b>, and each bonding pair becomes <b>one line</b> in the formula on the right. The lone pairs stay as pairs of dots.',
				'Look at the centre atom each time: chlorine, oxygen or carbon. Shared and lone electrons together always come to 8 around it.'
			],
			callout: {
				kind: 'tip',
				text: 'Methane, $\\ce{CH4}$, is the main gas in biogas (gobar gas). Its carbon uses all 4 outer electrons in bonds, so it has no lone pairs.'
			},
			changes: [
				'− ammonia',
				'+ a dot-and-cross diagram and its line formula',
				'+ switch: three molecules'
			],
			metrics: PICKS.hcl.metrics,
			interact: {
				kind: 'toggle',
				key: 'mol',
				value: 'hcl',
				options: [
					{ value: 'hcl', label: 'HCl' },
					{ value: 'h2o', label: 'H₂O' },
					{ value: 'ch4', label: 'CH₄' }
				]
			},
			scene: { entities: pickScene('hcl') },
			live: (v) => {
				const p = String(v.mol) as Pick;
				return { scene: { entities: pickScene(p) }, metrics: PICKS[p].metrics };
			}
		},
		{
			short: 'Two checks',
			chapter: 'prove',
			title: 'Carbon dioxide: check every atom',
			body: [
				'Carbon needs 4 electrons and each oxygen needs 2, so carbon shares <b>two pairs</b> with each oxygen: two double bonds. Here carbon’s electrons are crosses.',
				'Two checks catch every mistake. First, every atom counts 8 (hydrogen 2). Second, the dots and crosses add up to the outer electrons you started with, 4 + 6 + 6 = 16: <b>no electron is made or lost</b>.'
			],
			callout: {
				kind: 'insight',
				text: 'A double bond is two overlaps’ worth of electrons in one overlap: 4 electrons, 2 dots and 2 crosses.'
			},
			changes: [
				'− the three molecules',
				'+ carbon dioxide with two double bonds',
				'+ card: the two checks'
			],
			metrics: { drawn: 16, pairs: 4, lone: 4, count: 8 },
			scene: {
				entities: {
					...covalent('co2', 230, 200),
					f: text(230, 305, '$\\ce{O=C=O}$', { size: 26 }),
					fL: text(230, 345, 'two double bonds', { size: 17, tone: 'muted' }),
					card: panel(
						420,
						100,
						350,
						[
							'C: 4 × + 4 • = 8',
							'each O: 6 • + 2 × = 8',
							'start: 4 + 6 + 6 = 16',
							'drawn: 8 shared + 8 lone = 16'
						],
						{ size: 18, lineH: 42, highlight: 3 }
					)
				}
			}
		},
		{
			short: 'Ionic diagrams',
			chapter: 'explore',
			title: 'Ions sit apart, in brackets',
			body: [
				'For an ionic compound nothing is shared, so the circles <b>do not overlap</b>. Draw each ion on its own, in square brackets with its charge. The electrons that moved are crosses on the non-metal ion.',
				'Switch between the compounds. In magnesium chloride, magnesium gives one electron to each of two chlorine atoms, so you draw two $\\ce{Cl-}$ ions.'
			],
			callout: {
				kind: 'warn',
				text: 'Never overlap the circles for an ionic compound, and never draw a line between the ions. Overlap means shared electrons: that is covalent. Brackets and charges mean ions.'
			},
			changes: [
				'− carbon dioxide and the card',
				'+ ions in brackets with their charges',
				'+ switch: three ionic compounds'
			],
			metrics: IONS.nacl.metrics,
			interact: {
				kind: 'toggle',
				key: 'ion',
				value: 'nacl',
				options: [
					{ value: 'nacl', label: 'NaCl' },
					{ value: 'mgo', label: 'MgO' },
					{ value: 'mgcl2', label: 'MgCl₂' }
				]
			},
			scene: { entities: ionScene('nacl') },
			live: (v) => {
				const k = String(v.ion) as Ion;
				return { scene: { entities: ionScene(k) }, metrics: IONS[k].metrics };
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A dot-and-cross diagram shows only the <b>outer shells</b>: one atom’s electrons as dots, the other’s as crosses.</li><li>Covalent: shells <b>overlap</b>, and each overlap holds a shared pair, one dot and one cross.</li><li>Electrons that are not shared sit in <b>lone pairs</b>; leftover electrons ÷ 2 = lone pairs.</li><li>Check: every atom counts 8 (hydrogen 2), and the total matches the outer electrons you started with.</li><li>Ionic: separate ions in <b>brackets</b> with their charges, nothing shared.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: if water’s bonds are so strong, why does it boil at only 100 °C?'
			},
			changes: ['− the ions', '+ water’s diagram', '+ the rules'],
			metrics: { drawn: 'outer only', pairs: 'in overlaps', lone: 'outside', count: '8 (H: 2)' },
			scene: {
				entities: {
					...covalent('h2o', 200, 200),
					wL: text(200, 330, 'water, $\\ce{H2O}$', { size: 20 }),
					r1: text(560, 130, 'overlap = shared pair (covalent)', { size: 18 }),
					r2: text(560, 180, 'pairs outside = lone pairs', { size: 18 }),
					r3: text(560, 230, 'brackets + charge = ions (ionic)', { size: 18 }),
					r4: text(560, 280, 'check: 8 each (H: 2)', { size: 18, tone: 'result' })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'In hydrogen chloride, $\\ce{HCl}$, chlorine (7 outer electrons) shares one pair with hydrogen. How many lone pairs does chlorine keep?',
			answer: 3,
			unit: 'lone pairs',
			explain:
				'Chlorine uses 1 of its 7 electrons in the bond. The other 6 make $6 \\div 2 = 3$ lone pairs, and $2 + 6 = 8$ around chlorine.'
		},
		{
			kind: 'choice',
			question:
				'How is a dot-and-cross diagram of sodium chloride different from one of a chlorine molecule?',
			choices: [
				{ text: 'The shells overlap more' },
				{ text: 'The ions are drawn apart, in brackets with their charges', correct: true },
				{ text: 'Every electron is drawn, not only the outer ones' },
				{ text: 'Sodium’s electrons are not shown at all' }
			],
			explain:
				'Sodium chloride is ionic: nothing is shared, so the circles do not overlap. Each ion is drawn on its own with its charge.'
		}
	]
};

export default lesson;
