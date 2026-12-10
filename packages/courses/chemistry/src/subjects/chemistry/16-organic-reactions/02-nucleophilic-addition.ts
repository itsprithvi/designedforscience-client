import type { Entity } from '@dfs/engine';
import { molecule, type MoleculeSpec } from '@dfs/kit-chem-2d';
import { arc, panel, polygon, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/16-organic-reactions/02-nucleophilic-addition.md
 * Molecules are letters and lines with every H, the C=O carbon at a chosen
 * point and its O straight up. There is no curly-arrow entity yet: `curly()`
 * builds one from an `arc` (with arrowhead) through the two end points.
 *
 * Numbers: electronegativity C 2.5, O 3.5 (difference 1.0);
 * CH₃CHO + HCN → CH₃CH(OH)CN (C₃H₅NO both sides).
 */

type Entities = Record<string, Entity>;
type Atom = [string, number, number];
type Bond = [number, number, number];

function spec(atoms: Atom[], bonds: Bond[], L: number): MoleculeSpec {
	return {
		els: atoms.map((a) => a[0]),
		xy: atoms.flatMap(([, x, y]) => [x * L, y * L]),
		bonds: bonds.flat()
	};
}

/**
 * A curly arrow from (ax, ay) to (bx, by): a circular arc bulging by h scene
 * units to the right of the direction of travel (negative h: to the left).
 */
function curly(ax: number, ay: number, bx: number, by: number, h: number): Entity {
	const mx = (ax + bx) / 2;
	const my = (ay + by) / 2;
	const dx = bx - ax;
	const dy = by - ay;
	const d = Math.hypot(dx, dy);
	const nx = -dy / d;
	const ny = dx / d;
	const a = Math.abs(h);
	const s = Math.sign(h) || 1;
	const r = (d * d) / 4 / (2 * a) + a / 2;
	const cx = mx + nx * s * (a - r);
	const cy = my + ny * s * (a - r);
	const ang = (x: number, y: number) => (Math.atan2(-(y - cy), x - cx) * 180) / Math.PI;
	const norm = (t: number) => ((t % 360) + 360) % 360;
	const a0 = ang(ax, ay);
	const a1 = ang(bx, by);
	const ap = ang(mx + nx * h, my + ny * h);
	const ccw = norm(ap - a0) < norm(a1 - a0);
	const sweep = ccw ? norm(a1 - a0) : -norm(a0 - a1);
	return arc(cx, cy, r, a0, a0 + sweep, { arrow: true, tone: 'accent' });
}

// Ethanal, C=O carbon at (0, 0), O up, aldehyde H to the right, CH₃ to the left.
const ETHANAL: [Atom[], Bond[]] = [
	[
		['C', 0, 0],
		['O', 0, -1],
		['H', 1, 0],
		['C', -1, 0],
		['H', -2, 0],
		['H', -1, -1],
		['H', -1, 1]
	],
	[
		[0, 1, 2],
		[0, 2, 1],
		[0, 3, 1],
		[3, 4, 1],
		[3, 5, 1],
		[3, 6, 1]
	]
];
const PROPANONE: [Atom[], Bond[]] = [
	[
		['C', 0, 0],
		['O', 0, -1],
		['C', -1, 0],
		['H', -2, 0],
		['H', -1, -1],
		['H', -1, 1],
		['C', 1, 0],
		['H', 2, 0],
		['H', 1, -1],
		['H', 1, 1]
	],
	[
		[0, 1, 2],
		[0, 2, 1],
		[2, 3, 1],
		[2, 4, 1],
		[2, 5, 1],
		[0, 6, 1],
		[6, 7, 1],
		[6, 8, 1],
		[6, 9, 1]
	]
];
const PROPAN2OL: [Atom[], Bond[]] = [
	[
		['C', 0, 0],
		['O', 0, -1],
		['H', 0, -2],
		['H', 0, 1],
		['C', -1, 0],
		['H', -2, 0],
		['H', -1, -1],
		['H', -1, 1],
		['C', 1, 0],
		['H', 2, 0],
		['H', 1, -1],
		['H', 1, 1]
	],
	[
		[0, 1, 1],
		[1, 2, 1],
		[0, 3, 1],
		[0, 4, 1],
		[4, 5, 1],
		[4, 6, 1],
		[4, 7, 1],
		[0, 8, 1],
		[8, 9, 1],
		[8, 10, 1],
		[8, 11, 1]
	]
];
const draw = (m: [Atom[], Bond[]], L: number) => spec(m[0], m[1], L);
const rings = (n: number) => Array.from({ length: n }, (_, i) => (i < 2 ? 'accent' : ''));

/** Ethanal with δ+ / δ−. */
const ethanal = (cx: number, cy: number, L: number) =>
	molecule(cx, cy, draw(ETHANAL, L), {
		mode: 'letters',
		atomTones: rings(7),
		charges: ['δ+', 'δ−'],
		chargeAngles: [225, 0]
	});

/** A cyanide ion standing upright, its carbon at (x, y), the lone pair on C pointing up. */
const cyanide = (x: number, y: number, L: number) =>
	molecule(
		x,
		y,
		{ els: ['C', 'N'], xy: [0, 0, 0, L * 0.9], bonds: [0, 1, 3] },
		{
			mode: 'letters',
			charges: ['−', ''],
			chargeAngles: [180, 0],
			lonePairs: [0, 90, 1, 270]
		}
	);

/** Ethanal, a cyanide ion below it and 0–2 curly arrows (step 3, 4 and recap). */
function attack(cx: number, cy: number, L: number, arrows: number): Entities {
	const out: Entities = {
		eth: ethanal(cx, cy, L),
		cn: cyanide(cx, cy + 1.82 * L, L)
	};
	if (arrows >= 1) out.arrow1 = curly(cx + 10, cy + 1.42 * L, cx + 10, cy + 0.3 * L, 0.32 * L);
	if (arrows >= 2) out.arrow2 = curly(cx - 7, cy - 0.45 * L, cx - 16, cy - 0.93 * L, -9);
	return out;
}

// ── Step 2: ethene or ethanal ──────────────────────────────────────────────
function polarScene(which: string) {
	const isO = which === 'ethanal';
	const ents: Entities = isO
		? {
				'mol-ethanal': molecule(260, 230, draw(ETHANAL, 60), {
					mode: 'letters',
					atomTones: rings(7),
					charges: ['δ+', 'δ−'],
					chargeAngles: [225, 0]
				}),
				pull: segment(290, 218, 290, 180, { tone: 'blue', width: 3, arrow: 'end' }),
				cap: text(230, 335, 'electrons pulled towards O', { size: 17, tone: 'blue' }),
				facts: panel(
					450,
					110,
					320,
					[
						'C 2.5, O 3.5',
						'difference 1.0',
						'C is δ+: short of electrons',
						'attracts: lone-pair donors'
					],
					{ title: 'Electronegativity', size: 18, highlight: 2 }
				)
			}
		: {
				'mol-ethene': molecule(230, 220, 'ethene', { mode: 'letters', spread: 1.2 }),
				cap: text(230, 335, 'electrons shared equally', { size: 17, tone: 'muted' }),
				facts: panel(
					450,
					110,
					320,
					['C 2.5, C 2.5', 'difference 0', 'no charges', 'C=C attracts electron-seekers'],
					{ title: 'Electronegativity', size: 18, highlight: 1 }
				)
			};
	return {
		scene: { entities: ents },
		metrics: { dC: isO ? 'δ+' : 'none', nu: '?', prod: '?' }
	};
}

// ── Step 5: the intermediate takes H⁺ from HCN ─────────────────────────────
const MECH = [
	'1. $\\ce{CN-}$ lone pair → δ+ C',
	'2. one C=O pair → O',
	'3. $\\ce{O-}$ takes $\\ce{H+}$ from HCN',
	'product: $\\ce{CH3CH(OH)CN}$'
];

function protonScene(): Entities {
	const L = 55;
	const cx = 230;
	const cy = 230;
	return {
		eth: molecule(
			cx,
			cy,
			{
				els: ['C', 'O', 'H', 'C', 'H', 'H', 'H', 'C', 'N'],
				xy: [0, 0, 0, -L, L, 0, -L, 0, -2 * L, 0, -L, -L, -L, L, 0, L, 0, 1.9 * L],
				bonds: [0, 1, 1, 0, 2, 1, 0, 3, 1, 3, 4, 1, 3, 5, 1, 3, 6, 1, 0, 7, 1, 7, 8, 3]
			},
			{
				mode: 'letters',
				atomTones: rings(9),
				charges: ['', '−'],
				chargeAngles: [0, 225],
				lonePairs: [1, 90, 1, 180, 1, 0]
			}
		),
		hcn: molecule(
			300,
			118,
			{ els: ['H', 'C', 'N'], xy: [0, 0, 50, 0, 100, 0], bonds: [0, 1, 1, 1, 2, 3] },
			{ mode: 'letters' }
		),
		arrow1: curly(252, 168, 291, 128, -12),
		arrow2: curly(322, 112, 348, 104, -10),
		mech: panel(470, 90, 300, MECH, { title: 'Mechanism', size: 17, highlight: 3 })
	};
}

// ── Step 6: two mirror forms ───────────────────────────────────────────────
function mirrorProduct(cx: number, s: number): Entity {
	const L = 55;
	const k = 0.866;
	return molecule(
		cx,
		300,
		{
			els: ['C', 'O', 'C', 'C', 'H'],
			xy: [
				0,
				0,
				-s * k * L,
				-0.5 * L,
				s * k * L,
				-0.5 * L,
				-s * 0.5 * L,
				k * L,
				s * 0.5 * L,
				k * L
			],
			bonds: [0, 1, 1, 0, 2, 1, 0, 3, 1, 0, 4, 1]
		},
		{
			mode: 'letters',
			atomLabels: ['C', 'OH', 'CH₃', 'CN', 'H'],
			bondStyles: ['', '', 'wedge', 'hash'],
			label: '50%'
		}
	);
}

function racemicScene(): Entities {
	return {
		plane: polygon([300, 150, 500, 150, 460, 115, 340, 115], { tone: 'muted', fill: 0.25 }),
		planeC: text(400, 133, 'C', { size: 20 }),
		planeL: text(290, 133, 'flat C=O plane', { size: 15, tone: 'muted', anchor: 'end' }),
		fromAbove: segment(400, 35, 400, 105, { tone: 'accent', width: 3, arrow: 'end' }),
		fromAboveL: text(420, 55, '$\\ce{CN-}$ from above', { size: 16, anchor: 'start' }),
		fromBelow: segment(400, 225, 400, 160, { tone: 'accent', width: 3, arrow: 'end' }),
		fromBelowL: text(420, 205, '$\\ce{CN-}$ from below', { size: 16, anchor: 'start' }),
		formA: mirrorProduct(250, 1),
		formB: mirrorProduct(550, -1),
		mirror: segment(400, 255, 400, 410, { tone: 'muted', dashed: true }),
		mirrorL: text(400, 425, 'mirror', { size: 14, tone: 'muted' })
	};
}

// ── Step 7: reduction by hydride ───────────────────────────────────────────
function hydrideScene(): Entities {
	const L = 50;
	return {
		prop: molecule(200, 200, draw(PROPANONE, L), {
			mode: 'letters',
			atomTones: rings(10),
			charges: ['δ+', 'δ−'],
			chargeAngles: [225, 0]
		}),
		hyd: molecule(
			200,
			305,
			{ els: ['H'], xy: [0, 0], bonds: [] },
			{ mode: 'letters', charges: ['−'], chargeAngles: [180], lonePairs: [0, 90] }
		),
		harrow1: curly(209, 282, 209, 215, 15),
		harrow2: curly(193, 177, 184, 152, -8),
		react: segment(330, 200, 430, 200, { width: 2.5, arrow: 'end' }),
		reactL: text(380, 178, 'then $\\ce{H+}$', { size: 17 }),
		alc: molecule(590, 210, draw(PROPAN2OL, 45), { mode: 'letters' }),
		alcL: text(590, 300, 'propan-2-ol', { size: 17 }),
		rules: panel(
			120,
			335,
			560,
			['aldehyde + 2[H] → primary alcohol', 'ketone + 2[H] → secondary alcohol'],
			{ size: 18 }
		)
	};
}

const RECAP_RULES = [
	'C=O: C is δ+, O is δ−',
	'Nucleophile → δ+ carbon',
	'Arrows: pair → C, C=O → O',
	'Then $\\ce{O-}$ + $\\ce{H+}$ → O–H',
	'Flat C=O: 50 : 50 mirror forms',
	'$\\ce{NaBH4}$: C=O → alcohol'
];

const lesson: LessonInput = {
	id: 'nucleophilic-addition',
	title: 'Nucleophilic addition to C=O',
	summary:
		'Ethene grabs bromine but ignores cyanide; ethanal does the opposite. One polar double bond explains why, in two curly arrows.',
	level: 'advanced',
	minutes: 9,
	version: 1,
	requires: ['aldehydes-and-ketones', 'curly-arrows'],
	metrics: [
		{ key: 'dC', label: 'Charge on C' },
		{ key: 'nu', label: 'Nucleophile' },
		{ key: 'prod', label: 'Product' }
	],
	goals: [
		{ text: 'Explain why the carbon of C=O is δ+ and attracts nucleophiles', step: 2 },
		{ text: 'Draw the first step of nucleophilic addition with two curly arrows', step: 4 },
		{ text: 'Complete the mechanism for HCN adding to ethanal', step: 5 },
		{ text: 'Explain why the product is a 50 : 50 mix of mirror forms', step: 6 },
		{ text: 'See reduction by $\\ce{NaBH4}$ as nucleophilic addition of $\\ce{H-}$', step: 7 }
	],
	steps: [
		{
			short: 'Two double bonds',
			chapter: 'problem',
			title: 'Why does each double bond pick a different partner?',
			body: [
				'In the alkenes lesson, bromine added across the C=C of ethene. Ethanal has a double bond too, C=O. Yet bromine does not add to it.',
				'Cyanide ions, $\\ce{CN-}$, do the opposite: they ignore ethene but add to ethanal. <b>Why does each double bond pick a different partner?</b>'
			],
			callout: {
				kind: 'concept',
				text: 'Cyanide and hydrogen cyanide are very poisonous. This reaction is only done by trained chemists in a fume cupboard; here you study it on paper.'
			},
			changes: ['+ ethene and ethanal', '+ what each reacts with'],
			metrics: { dC: '?', nu: '?', prod: '?' },
			scene: {
				entities: {
					ethene: molecule(190, 140, 'ethene', { mode: 'letters', spread: 1.1 }),
					etheneL: text(190, 225, 'ethene, C=C', { size: 19 }),
					eBr: text(190, 285, '+ $\\ce{Br2}$: adds', { size: 18, tone: 'result' }),
					eCN: text(190, 320, '+ $\\ce{CN-}$: no reaction', { size: 18, tone: 'muted' }),
					ethanal: molecule(620, 150, draw(ETHANAL, 50), { mode: 'letters' }),
					ethanalL: text(590, 225, 'ethanal, C=O', { size: 19 }),
					aBr: text(590, 285, '+ $\\ce{Br2}$: no addition', { size: 18, tone: 'muted' }),
					aCN: text(590, 320, '+ $\\ce{CN-}$: adds', { size: 18, tone: 'result' }),
					q: text(400, 180, '?', { size: 56, tone: 'unknown' })
				}
			}
		},
		{
			short: 'A polar bond',
			chapter: 'explore',
			title: 'Oxygen pulls the electrons',
			body: [
				'Switch between the two molecules. In C=C both atoms are carbon, so they share the bonding electrons <b>equally</b>. The electron-rich double bond attracts particles that seek electrons, like bromine.',
				'Oxygen is more <b>electronegative</b> than carbon: it pulls shared electrons harder (3.5 against 2.5 on the Pauling scale). So in C=O the oxygen is δ− and the carbon is <b>δ+</b>, short of electrons. It attracts a <b>nucleophile</b>: a particle with a lone pair of electrons to give, such as $\\ce{CN-}$.'
			],
			callout: {
				kind: 'tip',
				text: '“Nucleophile” means “nucleus-lover”: it seeks out positive charge. An electron-seeker, like bromine at C=C, is an electrophile.'
			},
			changes: [
				'− the reaction lines',
				'+ one molecule you can switch',
				'+ δ+ and δ− charges',
				'+ electronegativity panel'
			],
			metrics: polarScene('ethanal').metrics,
			interact: {
				kind: 'toggle',
				key: 'mol',
				label: 'Molecule',
				value: 'ethanal',
				options: [
					{ value: 'ethene', label: 'ethene' },
					{ value: 'ethanal', label: 'ethanal' }
				]
			},
			scene: polarScene('ethanal').scene,
			live: (v) => polarScene(String(v.mol))
		},
		{
			short: 'Where to attack?',
			chapter: 'predict',
			title: 'Where does the cyanide ion attack?',
			body: [
				'A cyanide ion has a negative charge and a lone pair on its carbon. It meets an ethanal molecule. Which atom does it attack?'
			],
			revealBody: [
				'<b>The δ+ carbon of the C=O.</b> Opposite charges attract, so the negative ion is drawn to the carbon that is short of electrons. Its lone pair starts a new bond there. A curly arrow shows the pair moving.'
			],
			callout: {
				kind: 'warn',
				text: 'The negative ion does not attack the oxygen. The oxygen is δ−, so it pushes a negative ion away. The δ+ carbon is the target.'
			},
			changes: [
				'~ ethanal moves left',
				'+ a cyanide ion below it',
				'~ (after you answer) a curly arrow from the lone pair to the carbon'
			],
			metrics: { dC: 'δ+', nu: 'CN⁻', prod: '?' },
			predict: {
				question: 'The cyanide ion attacks…',
				choices: [
					{ text: 'the carbon of the C=O', correct: true },
					{
						text: 'the oxygen of the C=O',
						hint: 'The oxygen is δ−. A negative ion is pushed away from it, not drawn to it.'
					},
					{
						text: 'a hydrogen on the CH₃ group',
						hint: 'Those C–H bonds are hardly polar. Look for the atom that is short of electrons.'
					}
				]
			},
			scene: {
				entities: {
					...attack(230, 230, 55, 0),
					cnL: text(560, 335, '$\\ce{CN-}$: a lone pair to give', { size: 18 })
				}
			},
			live: ({ revealed }) =>
				revealed
					? {
							scene: {
								entities: {
									...attack(230, 230, 55, 1),
									cnL: text(560, 335, '$\\ce{CN-}$: a lone pair to give', { size: 18 })
								}
							}
						}
					: {}
		},
		{
			short: 'Two arrows',
			chapter: 'derive',
			title: 'Step 1: the nucleophile attacks',
			body: [
				'A carbon can’t hold more than four bonds (eight outer electrons). So as the new C–C bond forms, one of the two bonds in C=O must break. Its pair of electrons moves onto the oxygen, which can hold them well.',
				'That is the <b>second curly arrow</b>: from the C=O bond to the O. The oxygen now has three lone pairs and a negative charge. The total charge stays −1, as it was on the cyanide ion.'
			],
			callout: {
				kind: 'insight',
				text: 'Curly arrows always start at electrons, a lone pair or a bond, and point to where those electrons go. They never start at an atom’s nucleus.'
			},
			changes: ['+ a curly arrow from C=O to O', '+ mechanism panel'],
			metrics: { dC: 'δ+', nu: 'CN⁻', prod: '?' },
			scene: {
				entities: {
					...attack(230, 230, 55, 2),
					mech: panel(470, 90, 300, MECH.slice(0, 2), {
						title: 'Mechanism',
						size: 17,
						highlight: 1
					})
				}
			}
		},
		{
			short: 'Picking up H⁺',
			chapter: 'derive',
			title: 'Step 2: the oxygen picks up a proton',
			body: [
				'The negative oxygen uses a lone pair to grab a proton, $\\ce{H+}$, from a molecule of HCN. That frees a new cyanide ion, which can attack the next ethanal. Overall:',
				'$\\ce{CH3CHO + HCN -> CH3CH(OH)CN}$',
				'The product, 2-hydroxypropanenitrile, has one carbon more than ethanal. Chemists use this reaction to <b>lengthen a carbon chain</b>. Two things joined across a double bond: it is an <b>addition</b>, started by a nucleophile.'
			],
			callout: {
				kind: 'concept',
				text: 'The C≡N group in the product is a nitrile. Names count its carbon: 2-hydroxypropanenitrile has 3 carbons, like propane.'
			},
			changes: [
				'~ the C=O becomes C–O⁻ with CN attached',
				'+ HCN and two new curly arrows',
				'~ panel adds step 3 and the product'
			],
			metrics: { dC: 'δ+', nu: 'CN⁻', prod: 'CH₃CH(OH)CN' },
			scene: { entities: protonScene() }
		},
		{
			short: 'Two mirror forms',
			chapter: 'insight',
			title: 'Attack from above or below',
			body: [
				'The C=O carbon and the three atoms joined to it lie in <b>one flat plane</b>. The cyanide ion can attack from above the plane or from below it, and both are equally likely.',
				'The product’s central carbon holds four different groups: H, CH₃, OH and CN. The two ways of attacking give two <b>mirror-image</b> forms that can’t be stacked on each other. They form in equal amounts: a 50 : 50 mix, called a <b>racemic mixture</b>.'
			],
			callout: {
				kind: 'warn',
				text: 'Nucleophilic addition to an aldehyde like ethanal does not give one mirror form. The flat C=O is attacked equally from both sides, so you get both, 50 : 50.'
			},
			changes: [
				'− the mechanism',
				'+ the flat C=O and attack from both sides',
				'+ two mirror-image products'
			],
			metrics: { dC: 'δ+', nu: 'CN⁻', prod: '50 : 50 mix' },
			scene: { entities: racemicScene() }
		},
		{
			short: 'Hydride attacks',
			chapter: 'technique',
			title: 'Reduction: H⁻ adds to C=O',
			body: [
				'Sodium tetrahydridoborate, $\\ce{NaBH4}$, is a <b>reducing agent</b>. It delivers hydride ions, $\\ce{H-}$: a hydrogen with a lone pair. The hydride is a nucleophile, so it attacks the δ+ carbon exactly as cyanide did. Water then gives the oxygen a proton.',
				'So propanone becomes propan-2-ol: $\\ce{CH3COCH3 + 2[H] -> CH3CH(OH)CH3}$. Aldehydes give primary alcohols. This undoes the oxidation from the last lesson.'
			],
			callout: {
				kind: 'tip',
				text: '$\\ce{[H]}$ means “hydrogen from the reducing agent”. $\\ce{NaBH4}$ leaves C=C alone, because C=C has no δ+ carbon.'
			},
			changes: [
				'− the mirror images',
				'+ propanone and a hydride ion',
				'+ propan-2-ol',
				'+ reduction rules'
			],
			metrics: { dC: 'δ+', nu: 'H⁻', prod: 'propan-2-ol' },
			scene: { entities: hydrideScene() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Oxygen is more electronegative than carbon, so in C=O the carbon is <b>δ+</b> and the oxygen δ−.</li><li>A <b>nucleophile</b> (a lone-pair donor such as $\\ce{CN-}$ or $\\ce{H-}$) attacks the δ+ carbon.</li><li>Two curly arrows: lone pair → C, and C=O bond → O. Then the $\\ce{O-}$ picks up $\\ce{H+}$.</li><li>$\\ce{CH3CHO + HCN -> CH3CH(OH)CN}$ lengthens the chain by one carbon.</li><li>The flat C=O is attacked from both sides: a 50 : 50 mix of mirror forms.</li><li>$\\ce{NaBH4}$ (hydride) reduces aldehydes to primary and ketones to secondary alcohols.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: carboxylic acids, where a C=O sits next to an O–H and makes the molecule an acid.'
			},
			changes: ['− propanone and products', '+ the two-arrow attack, small', '+ recap card'],
			metrics: { dC: 'δ+', nu: 'CN⁻ or H⁻', prod: 'addition product' },
			scene: {
				entities: {
					...attack(210, 170, 48, 2),
					rules: panel(420, 60, 355, RECAP_RULES, { title: 'Rules', size: 18 })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Propanone reacts with HCN. What is the product?',
			choices: [
				{ text: '$\\ce{CH3CH(OH)CN}$' },
				{ text: '$\\ce{(CH3)2C(OH)CN}$', correct: true },
				{ text: '$\\ce{(CH3)2CHCN}$' },
				{ text: '$\\ce{CH3COCH2CN}$' }
			],
			explain:
				'$\\ce{CN-}$ adds to the C=O carbon and the oxygen picks up $\\ce{H+}$, giving an –OH and a –CN on the same carbon.'
		},
		{
			kind: 'choice',
			question: 'Butanal is reduced with $\\ce{NaBH4}$. What forms?',
			choices: [
				{ text: 'butan-1-ol', correct: true },
				{ text: 'butan-2-ol' },
				{ text: 'butanoic acid' },
				{ text: 'butane' }
			],
			explain:
				'Hydride adds to the C=O carbon at the end of the chain, so the aldehyde becomes a primary alcohol.'
		},
		{
			kind: 'choice',
			question: 'Why is the product of ethanal + HCN a 50 : 50 mix of two mirror-image forms?',
			choices: [
				{ text: 'HCN contains two kinds of cyanide' },
				{ text: 'The product keeps switching between the two forms' },
				{ text: 'The flat C=O can be attacked from above or below, equally', correct: true },
				{ text: 'Ethanal itself is a mix of two mirror images' }
			],
			explain:
				'The C=O carbon and its three neighbours lie in one plane, so the cyanide is equally likely to come from either side.'
		}
	]
};

export default lesson;
