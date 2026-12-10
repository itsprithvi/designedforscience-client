import type { Entity } from '@dfs/engine';
import { glass, molecule, preset, type MoleculeSpec } from '@dfs/kit-chem-2d';
import { circle, panel, table, text } from '@dfs/kit-math-2d';
import { tapped } from '../../../live';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/14-organic-foundations/03-functional-groups.md
 * Displayed formulas are built atom by atom with `build`: each atom names the
 * atom it bonds to and the bond order, so H atoms sit 56 from their carbon.
 *
 * Checks: 2 C2H5OH + 2 Na -> 2 C2H5ONa + H2 (C4 H12 O2 Na2 both sides);
 * 2 C3H7OH + 2 Na -> 2 C3H7ONa + H2 (C6 H16 O2 Na2); alcohols CnH2n+1OH;
 * boiling points 65, 78, 97, 118 °C; lactic acid C3H6O3.
 */

type Entities = Record<string, Entity>;
type XY = [number, number];

const rad = (a: number) => (a * Math.PI) / 180;
const at = (o: XY, a: number, d: number): XY => [
	o[0] + d * Math.cos(rad(a)),
	o[1] - d * Math.sin(rad(a))
];

/** Atom: element, position, and (optionally) the atom index it bonds to and the order. */
type A = [string, XY, number?, number?];

function build(atoms: A[]): MoleculeSpec {
	const bonds: number[] = [];
	atoms.forEach(([, , to, order], i) => {
		if (to !== undefined) bonds.push(to, i, order ?? 1);
	});
	return { els: atoms.map((a) => a[0]), xy: atoms.flatMap((a) => a[1]), bonds };
}

/** H atoms on atom c at the given angles (degrees). */
const hs = (atoms: A[], c: number, angles: number[]) => {
	for (const a of angles) atoms.push(['H', at(atoms[c]![1], a, 56), c]);
};

function ethane(): MoleculeSpec {
	const a: A[] = [
		['C', [-35, 0]],
		['C', [35, 0], 0]
	];
	hs(a, 0, [90, 270, 180]);
	hs(a, 1, [90, 270, 0]);
	return build(a);
}

/** Ethanol: C0, C1, O2, H3 (on O), then H on carbon. */
function ethanol(): MoleculeSpec {
	const a: A[] = [
		['C', [-70, 0]],
		['C', [0, 0], 0],
		['O', [70, 0], 1]
	];
	a.push(['H', at([70, 0], 300, 50), 2]);
	hs(a, 0, [90, 270, 180]);
	hs(a, 1, [90, 270]);
	return build(a);
}

/** Ethanoic acid: C0, C1, O2 (=), O3, H4 (on O), then H on C0. */
function ethanoic(): MoleculeSpec {
	const c1: XY = [10, 0];
	const o3 = at(c1, 300, 56);
	const a: A[] = [
		['C', [-60, 0]],
		['C', c1, 0],
		['O', at(c1, 60, 56), 1, 2],
		['O', o3, 1],
		['H', [o3[0] + 50, o3[1]], 3]
	];
	hs(a, 0, [90, 270, 180]);
	return build(a);
}

function chloroethane(): MoleculeSpec {
	const a: A[] = [
		['C', [-50, 0]],
		['C', [20, 0], 0],
		['Cl', [95, 0], 1]
	];
	hs(a, 0, [90, 270, 180]);
	hs(a, 1, [90, 270]);
	return build(a);
}

/** Ethanamine: C0, C1, N2, H3, H4 (on N), then H on carbon. */
function ethanamine(): MoleculeSpec {
	const n: XY = [80, 0];
	const a: A[] = [
		['C', [-60, 0]],
		['C', [10, 0], 0],
		['N', n, 1],
		['H', at(n, 45, 50), 2],
		['H', at(n, 315, 50), 2]
	];
	hs(a, 0, [90, 270, 180]);
	hs(a, 1, [90, 270]);
	return build(a);
}

/** Ethanal: C0, C1, O2 (=), H3 (on C1), then H on C0. */
function ethanal(): MoleculeSpec {
	const c1: XY = [20, 0];
	const a: A[] = [
		['C', [-50, 0]],
		['C', c1, 0],
		['O', at(c1, 60, 60), 1, 2],
		['H', at(c1, 300, 56), 1]
	];
	hs(a, 0, [90, 270, 180]);
	return build(a);
}

/** Propanone: C0, C1, O2 (=), C3, then H. */
function propanone(): MoleculeSpec {
	const a: A[] = [
		['C', [-70, 0]],
		['C', [0, 0], 0],
		['O', [0, -62], 1, 2],
		['C', [70, 0], 1]
	];
	hs(a, 0, [90, 270, 180]);
	hs(a, 3, [90, 270, 0]);
	return build(a);
}

/** Ethyl ethanoate: C0, C1, O2 (=), O3, C4, C5, then H. */
function ester(): MoleculeSpec {
	const a: A[] = [
		['C', [-140, 0]],
		['C', [-70, 0], 0],
		['O', [-70, -62], 1, 2],
		['O', [0, 0], 1],
		['C', [70, 0], 3],
		['C', [140, 0], 4]
	];
	hs(a, 0, [90, 270, 180]);
	hs(a, 4, [90, 270]);
	hs(a, 5, [90, 270, 0]);
	return build(a);
}

/** Lactic acid: C0, C1, O2, H3 (the –OH), C4, O5 (=), O6, H7, then H on carbon. */
function lactic(): MoleculeSpec {
	const c4: XY = [50, 0];
	const o6 = at(c4, 300, 60);
	const a: A[] = [
		['C', [-90, 0]],
		['C', [-20, 0], 0],
		['O', [-20, 62], 1],
		['H', [30, 62], 2],
		['C', c4, 1],
		['O', at(c4, 60, 60), 4, 2],
		['O', o6, 4],
		['H', [o6[0] + 50, o6[1]], 6]
	];
	hs(a, 0, [90, 270, 180]);
	hs(a, 1, [90]);
	return build(a);
}

const tones = (n: number, lit: number[]) =>
	Array.from({ length: n }, (_, i) => (lit.includes(i) ? 'accent' : ''));

// ── steps 1–2: three molecules ─────────────────────────────────────────────
function threeScene(groups: boolean): Entities {
	const e = ethane();
	const o = ethanol();
	const k = ethanoic();
	const out: Entities = {
		m1: molecule(140, 170, e, { mode: 'letters', spread: 0.85 }),
		m2: molecule(400, 170, o, {
			mode: 'letters',
			spread: 0.85,
			...(groups ? { atomTones: tones(o.els.length, [2, 3]) } : {})
		}),
		m3: molecule(660, 170, k, {
			mode: 'letters',
			spread: 0.85,
			...(groups ? { atomTones: tones(k.els.length, [2, 3, 4]) } : {})
		}),
		n1: text(140, 280, 'ethane', { size: 22 }),
		n2: text(400, 280, 'ethanol', { size: 22 }),
		n3: text(660, 280, 'ethanoic acid', { size: 22 })
	};
	const d = groups
		? ['only C–C and C–H', '–OH group', '–COOH group']
		: ['a gas that burns', 'hand sanitiser', 'vinegar: sour'];
	d.forEach((s, i) => {
		out[`d${i + 1}`] = text(140 + 260 * i, 312, s, {
			size: 17,
			tone: groups && i > 0 ? 'accent' : 'muted'
		});
	});
	if (!groups) out.q = text(400, 380, '?', { size: 48, tone: 'unknown' });
	return out;
}

// ── step 3 and step 6: family switches ─────────────────────────────────────
interface Family {
	spec: () => MoleculeSpec;
	lit: number[];
	title: string;
	name: string;
	lines: [string, string, string];
	m: { fam: string; grp: string; end: string };
}

const FAMILIES: Record<string, Family> = {
	alkene: {
		spec: () => preset('ethene', 60),
		lit: [0, 1],
		title: 'Alkene',
		name: 'ethene',
		lines: ['group: C=C', 'ending: -ene', 'ripens fruit'],
		m: { fam: 'alkene', grp: 'C=C', end: '-ene' }
	},
	halo: {
		spec: chloroethane,
		lit: [2],
		title: 'Haloalkane',
		name: 'chloroethane',
		lines: ['group: C–Cl or C–Br', 'start: chloro-, bromo-', 'injury cold sprays'],
		m: { fam: 'haloalkane', grp: 'C–Cl', end: 'chloro-' }
	},
	alcohol: {
		spec: ethanol,
		lit: [2, 3],
		title: 'Alcohol',
		name: 'ethanol',
		lines: ['group: –OH', 'ending: -ol', 'hand sanitiser'],
		m: { fam: 'alcohol', grp: '–OH', end: '-ol' }
	},
	amine: {
		spec: ethanamine,
		lit: [2, 3, 4],
		title: 'Amine',
		name: 'ethanamine',
		lines: ['group: –NH₂', 'ending: -amine', 'smell of old fish'],
		m: { fam: 'amine', grp: '–NH₂', end: '-amine' }
	},
	aldehyde: {
		spec: ethanal,
		lit: [1, 2, 3],
		title: 'Aldehyde',
		name: 'ethanal',
		lines: ['group: –CHO (chain end)', 'ending: -al', 'in the body, from alcohol'],
		m: { fam: 'aldehyde', grp: '–CHO', end: '-al' }
	},
	ketone: {
		spec: propanone,
		lit: [1, 2],
		title: 'Ketone',
		name: 'propanone',
		lines: ['group: C=O mid-chain', 'ending: -one', 'nail-polish remover'],
		m: { fam: 'ketone', grp: 'C=O', end: '-one' }
	},
	acid: {
		spec: ethanoic,
		lit: [1, 2, 3, 4],
		title: 'Carboxylic acid',
		name: 'ethanoic acid',
		lines: ['group: –COOH', 'ending: -oic acid', 'vinegar'],
		m: { fam: 'carboxylic acid', grp: '–COOH', end: '-oic acid' }
	},
	ester: {
		spec: ester,
		lit: [1, 2, 3],
		title: 'Ester',
		name: 'ethyl ethanoate',
		lines: ['group: –COO–', 'ending: -oate', 'fruity smells, glue'],
		m: { fam: 'ester', grp: '–COO–', end: '-oate' }
	}
};

function familyScene(id: string, key: string, x: number) {
	const f = FAMILIES[key]!;
	const s = f.spec();
	return {
		scene: {
			entities: {
				[`${id}${key}`]: molecule(x, 210, s, {
					mode: 'letters',
					atomTones: tones(s.els.length, f.lit)
				}),
				fname: text(x, 330, f.name, { size: 22 }),
				card: panel(505, 110, 270, [...f.lines], { title: f.title, size: 17, highlight: 0 })
			}
		},
		metrics: f.m
	};
}

const pick = (v: unknown, keys: string[], dflt: string) => {
	const k = String(v);
	return keys.includes(k) ? k : dflt;
};

// ── step 4: sodium ─────────────────────────────────────────────────────────
const EQ1 = '$\\ce{2C2H5OH + 2Na -> 2C2H5ONa + H2}$';
const EQ2 = '$\\ce{2C3H7OH + 2Na -> 2C3H7ONa + H2}$';

function sodiumScene(revealed: boolean): Entities {
	const out: Entities = {
		t1: glass('tube', 230, 270, { fill: 0.45, liquid: 'teal', bubbles: 8, phase: 0.4 }),
		t1L: text(230, 300, 'ethanol + sodium', { size: 17 }),
		t2: glass('tube', 520, 270, {
			fill: 0.45,
			liquid: 'teal',
			bubbles: revealed ? 8 : 0,
			phase: 0.4
		}),
		t2L: text(520, 300, 'propan-1-ol + sodium', { size: 17 }),
		eq: panel(150, 330, 500, revealed ? [EQ1, EQ2] : [EQ1], { size: 18 })
	};
	if (!revealed) out.q = text(600, 150, '?', { size: 44, tone: 'unknown' });
	return out;
}

// ── step 7: lactic acid ────────────────────────────────────────────────────
const LX = 290;
const LY = 200;
const GROUPS: [string, XY, number][] = [
	['gMe', [-90, 0], 30],
	['gOH', [5, 62], 36],
	['gCOOH', [92, 4], 66]
];
const ANSWER = ['gOH', 'gCOOH'];

function lacticScene(picked: string[]) {
	const okOH = picked.includes('gOH');
	const okCOOH = picked.includes('gCOOH');
	const s = lactic();
	const lit = [...(okOH ? [2, 3] : []), ...(okCOOH ? [4, 5, 6, 7] : [])];
	const entities: Entities = {
		lac: molecule(LX, LY, s, { mode: 'letters', atomTones: tones(s.els.length, lit) })
	};
	GROUPS.forEach(([id, [dx, dy], r]) => {
		const found = picked.includes(id);
		entities[id] = circle(LX + dx, LY + dy, r, {
			tone: found ? 'result' : 'muted',
			dashed: !found
		});
	});
	const found = (okOH ? 1 : 0) + (okCOOH ? 1 : 0);
	entities.card = panel(
		520,
		120,
		250,
		[
			`groups found: ${found} of 2`,
			...(okOH ? ['–OH: alcohol'] : []),
			...(okCOOH ? ['–COOH: carboxylic acid'] : [])
		],
		{ title: 'Lactic acid, in curd', size: 17 }
	);
	return {
		scene: { entities },
		metrics:
			found === 2
				? { fam: 'alcohol + acid', grp: '–OH, –COOH', end: '2-hydroxypropanoic acid' }
				: { fam: '?', grp: '?', end: '?' }
	};
}

const RECAP_ROWS = [
	['family', 'group', 'in the name'],
	['alkene', 'C=C', '-ene'],
	['haloalkane', 'C–Cl', 'chloro-'],
	['alcohol', '–OH', '-ol'],
	['amine', '–NH₂', '-amine'],
	['aldehyde', '–CHO', '-al'],
	['ketone', 'C=O', '-one'],
	['carboxylic acid', '–COOH', '-oic acid'],
	['ester', '–COO–', '-oate']
];

const ALCOHOL = { fam: 'alcohol', grp: '–OH', end: '-ol' };

const lesson: LessonInput = {
	id: 'functional-groups',
	title: 'Functional groups: the part that reacts',
	summary:
		'Ethane is a gas, ethanol cleans your hands and ethanoic acid makes vinegar sour, all with the same two carbons. The difference is one small group of atoms.',
	level: 'intermediate',
	minutes: 9,
	version: 1,
	requires: ['naming-organic-compounds'],
	metrics: [
		{ key: 'fam', label: 'Family' },
		{ key: 'grp', label: 'Group' },
		{ key: 'end', label: 'Ending' }
	],
	goals: [
		{ text: 'Explain what a functional group is, and spot –OH and –COOH', step: 2 },
		{
			text: 'Recognise the alkene, haloalkane, alcohol and amine groups and their name endings',
			step: 3
		},
		{ text: 'Use “same group, same reactions” to predict how a new molecule reacts', step: 4 },
		{
			text: 'Explain a homologous series and derive the general formula $C_nH_{2n+1}OH$',
			step: 5
		},
		{ text: 'Recognise the C=O families, and find the groups in a real molecule', step: 7 }
	],
	steps: [
		{
			short: 'Same two carbons',
			chapter: 'problem',
			title: 'Same skeleton, very different stuff',
			body: [
				'All three molecules have the same skeleton: <b>two carbon atoms</b> joined together. Ethane is a gas that burns. Ethanol is the liquid in hand sanitiser. Ethanoic acid makes vinegar taste sour.',
				'How can molecules built on the same two carbons behave so differently?'
			],
			callout: {
				kind: 'concept',
				text: 'Vinegar is about 5% ethanoic acid in water. Its old name is acetic acid.'
			},
			changes: ['+ ethane, ethanol and ethanoic acid', '+ what each is like'],
			metrics: { fam: '?', grp: '?', end: '?' },
			scene: { entities: threeScene(false) }
		},
		{
			short: 'The group',
			chapter: 'explore',
			title: 'The part that reacts',
			body: [
				'Ethane has only C–C and C–H bonds. These are hard to break, so ethane does very little except burn. Ethanol and ethanoic acid carry an extra group of atoms containing oxygen: <b>–OH</b> and <b>–COOH</b>.',
				'A group of atoms that gives a molecule its reactions is a <b>functional group</b>. Oxygen pulls on the electrons it shares, so bonds to oxygen are where reactions start.'
			],
			callout: {
				kind: 'insight',
				text: 'The carbon chain is the frame; the functional group is the working part. Change the group and you change what the molecule does.'
			},
			changes: ['~ the oxygen groups light up', '~ labels name each group', '− the question mark'],
			metrics: ALCOHOL,
			scene: { entities: threeScene(true) }
		},
		{
			short: 'Four families',
			chapter: 'explore',
			title: 'Four groups and their names',
			body: [
				'Switch between four common families. Each family has its own functional group, and the group shows up in the name: the ending <b>-ol</b> means –OH, <b>-ene</b> means C=C, and <b>-amine</b> means –NH₂. A halogen goes at the front: chloro-, bromo-.',
				'All four molecules here have two carbons, so all start with eth-. The group alone tells you the family.'
			],
			callout: {
				kind: 'tip',
				text: 'Ethene is the gas that fruit sellers use to ripen mangoes and bananas evenly; ripening fruit makes it naturally too.'
			},
			changes: [
				'− ethane and ethanoic acid',
				'+ one molecule with its group lit up',
				'+ family card',
				'+ a switch between four families'
			],
			metrics: ALCOHOL,
			interact: {
				kind: 'toggle',
				key: 'fam',
				label: 'Family',
				value: 'alcohol',
				options: [
					{ value: 'alkene', label: 'Alkene' },
					{ value: 'halo', label: 'Haloalkane' },
					{ value: 'alcohol', label: 'Alcohol' },
					{ value: 'amine', label: 'Amine' }
				]
			},
			scene: familyScene('fg', 'alcohol', 280).scene,
			live: (v) =>
				familyScene('fg', pick(v.fam, ['alkene', 'halo', 'alcohol', 'amine'], 'alcohol'), 280)
		},
		{
			short: 'Same group',
			chapter: 'predict',
			title: 'What will propan-1-ol do with sodium?',
			body: [
				'A small piece of sodium dropped into ethanol fizzes steadily, giving off hydrogen gas. A teacher does this with a piece the size of a grain of rice, behind a safety screen, wearing goggles.',
				'Propan-1-ol has 3 carbons with –OH on the first carbon. What happens when sodium goes into it?'
			],
			revealBody: [
				'<b>It fizzes the same way, giving hydrogen.</b> The hydrogen comes from the –OH group, and propan-1-ol has exactly the same group. The extra $\\ce{CH2}$ in its chain takes no part.'
			],
			callout: {
				kind: 'concept',
				text: 'Same group, same reactions. Learn what –OH does once, and you know what every alcohol does.'
			},
			changes: [
				'− the molecule and card',
				'+ two test tubes with sodium',
				'+ equation card',
				'~ (after you answer) the second tube fizzes and its equation appears'
			],
			metrics: ALCOHOL,
			predict: {
				question: 'Sodium in propan-1-ol…',
				choices: [
					{ text: 'fizzes the same way, giving hydrogen', correct: true },
					{
						text: 'does nothing: it’s a different molecule',
						hint: 'The extra $\\ce{CH2}$ doesn’t react. The –OH group is the same, so it does the same reaction.'
					},
					{
						text: 'gives off a different gas',
						hint: 'The gas comes from the H of the –OH group, which both molecules have: it is hydrogen.'
					},
					{
						text: 'fizzes twice as fast, because it is bigger',
						hint: 'A longer chain doesn’t speed it up; propan-1-ol actually reacts a little more slowly. The reaction is the same.'
					}
				]
			},
			scene: { entities: sodiumScene(false) },
			live: ({ revealed }) => (revealed ? { scene: { entities: sodiumScene(true) } } : {})
		},
		{
			short: 'A family',
			chapter: 'derive',
			title: 'Why the alcohols share one formula',
			body: [
				'Each alcohol in the table has one more $\\ce{CH2}$ than the one before. A family like this, with the same functional group and a chain growing one $\\ce{CH2}$ at a time, is a <b>homologous series</b>.',
				'Why the formula? An alkane with n carbons has $2n + 2$ hydrogens: 2 on every carbon, plus 1 extra at each end. Swap one H for –OH and $2n + 1$ H stay on carbon: <b>$C_nH_{2n+1}OH$</b>.'
			],
			callout: {
				kind: 'insight',
				text: 'Members of a series react alike, but their physical properties change step by step: each extra $\\ce{CH2}$ raises the boiling point, from 65 °C for methanol to 118 °C for butan-1-ol.'
			},
			changes: ['− the tubes and equations', '+ table of four alcohols', '+ general-formula card'],
			metrics: ALCOHOL,
			scene: {
				entities: {
					alc: table(
						50,
						90,
						[
							['alcohol', 'formula', 'boils at'],
							['methanol', '$\\ce{CH3OH}$', '65 °C'],
							['ethanol', '$\\ce{C2H5OH}$', '78 °C'],
							['propan-1-ol', '$\\ce{C3H7OH}$', '97 °C'],
							['butan-1-ol', '$\\ce{C4H9OH}$', '118 °C']
						],
						{ colW: [160, 150, 110], rowH: 44, header: true, size: 17 }
					),
					card: panel(
						510,
						90,
						260,
						[
							'alkane: $C_nH_{2n+2}$',
							'swap one H for OH',
							'alcohol: $C_nH_{2n+1}OH$',
							'n = 3: $\\ce{C3H7OH}$'
						],
						{ title: 'Each step adds $\\ce{CH2}$', size: 17, highlight: 2 }
					)
				}
			}
		},
		{
			short: 'The C=O groups',
			chapter: 'explore',
			title: 'Where the C=O sits matters',
			body: [
				'Four families share a C=O double bond, the carbonyl group, but differ in where it sits and what is next to it. At the end of a chain with an H, it is an <b>aldehyde</b>. Inside the chain, it is a <b>ketone</b>.',
				'With an –OH on the same carbon, it is a <b>carboxylic acid</b>. With an O joining it to another chain, it is an <b>ester</b>. Switch between them and compare.'
			],
			callout: {
				kind: 'tip',
				text: 'Many fruit smells are esters. Ethyl ethanoate smells of pear drops; other esters give the scent of bananas and pineapples.'
			},
			changes: [
				'− the table and card',
				'+ one C=O molecule',
				'+ family card',
				'+ a switch between four families'
			],
			metrics: FAMILIES.aldehyde!.m,
			interact: {
				kind: 'toggle',
				key: 'co',
				label: 'Family',
				value: 'aldehyde',
				options: [
					{ value: 'aldehyde', label: 'Aldehyde' },
					{ value: 'ketone', label: 'Ketone' },
					{ value: 'acid', label: 'Carboxylic acid' },
					{ value: 'ester', label: 'Ester' }
				]
			},
			scene: familyScene('co', 'aldehyde', 270).scene,
			live: (v) =>
				familyScene('co', pick(v.co, ['aldehyde', 'ketone', 'acid', 'ester'], 'aldehyde'), 270)
		},
		{
			short: 'Spot the groups',
			chapter: 'technique',
			title: 'Find the groups in lactic acid',
			body: [
				'Curd and yoghurt taste sour because of <b>lactic acid</b>, made by bacteria from the sugar in milk. A real molecule often carries more than one functional group.',
				'Tap every functional group in lactic acid. Each group reacts in its own way, so lactic acid behaves both like an alcohol and like an acid. Its IUPAC name, 2-hydroxypropanoic acid, names both: hydroxy- for the –OH on carbon 2.'
			],
			callout: {
				kind: 'warn',
				text: 'The –OH of an alcohol is not a hydroxide ion. It is bonded to carbon and doesn’t break off as $\\ce{OH-}$, so ethanol is not an alkali: its solution is neutral. The sourness of lactic acid comes from its –COOH.'
			},
			changes: [
				'− the C=O molecule and card',
				'+ lactic acid with three circles',
				'~ each group you find lights up'
			],
			metrics: lacticScene([]).metrics,
			interact: {
				kind: 'tap',
				key: 'g',
				label: 'Tap each functional group',
				mode: 'many',
				targets: GROUPS.map((g) => g[0]),
				answer: ANSWER,
				hints: [
					{
						targets: ['gMe'],
						text: '$\\ce{CH3}$ is part of the carbon skeleton: only C and H joined by single bonds. It isn’t a functional group.'
					}
				]
			},
			scene: lacticScene([]).scene,
			live: (v) => lacticScene(v.revealed === true ? ANSWER : tapped(v.g))
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A <b>functional group</b> is the group of atoms that gives a molecule its reactions; the C–C and C–H skeleton rarely reacts.</li><li>Each family has its own group, shown in the name: -ene, chloro-, -ol, -amine, -al, -one, -oic acid, -oate.</li><li><b>Same group, same reactions:</b> every alcohol fizzes with sodium, giving hydrogen.</li><li>A <b>homologous series</b> grows one $\\ce{CH2}$ at a time, with a general formula such as $C_nH_{2n+1}OH$; boiling points rise steadily along it.</li><li>The C=O families differ by where the C=O sits and what is next to it. An alcohol’s –OH is not a hydroxide ion.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: molecules with exactly the same formula but their atoms joined differently.'
			},
			changes: [
				'− lactic acid and its card',
				'+ table of eight families',
				'+ “same group, same reactions”'
			],
			metrics: ALCOHOL,
			scene: {
				entities: {
					fams: table(40, 60, RECAP_ROWS, {
						colW: [190, 110, 150],
						rowH: 36,
						header: true,
						size: 17
					}),
					same1: text(650, 200, 'same group', { size: 24 }),
					same2: text(650, 238, '= same reactions', { size: 24, tone: 'result' })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Propanal and propanone both contain a C=O group. Which statement is right?',
			choices: [
				{ text: 'Propanal is a ketone: its C=O is inside the chain' },
				{ text: 'Both are carboxylic acids' },
				{ text: 'Propanone is an aldehyde: its C=O is at the end' },
				{
					text: 'Propanal is an aldehyde: its C=O is at the end of the chain, with an H',
					correct: true
				}
			],
			explain:
				'The ending -al means an aldehyde, C=O at the end with an H; -one means a ketone, C=O inside the chain.'
		},
		{
			kind: 'number',
			question:
				'Butan-1-ol follows the formula $C_nH_{2n+1}OH$. How many hydrogen atoms does one molecule have in total?',
			answer: 10,
			explain:
				'With $n = 4$: $2 \\times 4 + 1 = 9$ H on carbon, plus 1 on the oxygen: $\\ce{C4H9OH}$ has 10.'
		},
		{
			kind: 'choice',
			question:
				'A tiny piece of sodium is dropped into each liquid. Which one fizzes, giving hydrogen?',
			choices: [
				{ text: 'methanol', correct: true },
				{ text: 'hexane' },
				{ text: 'cyclohexene' },
				{ text: 'chloroethane' }
			],
			explain:
				'Methanol is an alcohol, with an –OH group. Same group, same reaction: every alcohol fizzes with sodium.'
		}
	]
};

export default lesson;
