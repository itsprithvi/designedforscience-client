import type { Entity } from '@dfs/engine';
import { molecule, preset, type MoleculeEntity, type MoleculeSpec } from '@dfs/kit-chem-2d';
import { circle, panel, segment, text } from '@dfs/kit-math-2d';
import { tapped } from '../../../live';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/14-organic-foundations/01-drawing-organic-molecules.md
 * One butane molecule (14 atoms, fixed order: C0–C3 then H4–H13) changes
 * between displayed, skeletal and ball-and-stick positions, so its atoms slide.
 *
 * Checks: butane 3 + 2 + 2 + 3 = 10 H (C4H10); isobutane 3 + 3 + 3 + 1 = 10 H;
 * but-1-ene 2 + 1 + 2 + 3 = 8 H (C4H8); ethanol C2H6O.
 */

type Entities = Record<string, Entity>;
type XY = [number, number];

const rad = (a: number) => (a * Math.PI) / 180;
const at = (o: XY, a: number, d: number): XY => [
	o[0] + d * Math.cos(rad(a)),
	o[1] - d * Math.sin(rad(a))
];

/** Carbon i of a zigzag chain of n carbons (bond length L), centred on 0; even carbons low. */
const zig = (i: number, n: number, L = 70): XY => [
	(i - (n - 1) / 2) * L * Math.cos(rad(30)),
	i % 2 === 0 ? (L / 2) * 0.5 : -(L / 2) * 0.5
];

// ── butane ─────────────────────────────────────────────────────────────────
const BU_ELS = ['C', 'C', 'C', 'C', ...Array<string>(10).fill('H')];
/** H atoms: [carbon, kind] in atom order 4…13. */
const BU_H: [number, 'up' | 'down' | 'left' | 'right'][] = [
	[0, 'up'],
	[0, 'down'],
	[0, 'left'],
	[1, 'up'],
	[1, 'down'],
	[2, 'up'],
	[2, 'down'],
	[3, 'up'],
	[3, 'down'],
	[3, 'right']
];
const BU_BONDS = [0, 1, 1, 1, 2, 1, 2, 3, 1, ...BU_H.flatMap(([c], k) => [c, k + 4, 1])];

function displayedXY(): number[] {
	const C: XY[] = [0, 1, 2, 3].map((i) => [(i - 1.5) * 70, 0]);
	const H = BU_H.map(([c, k]): XY => {
		const [x, y] = C[c]!;
		if (k === 'up') return [x, y - 56];
		if (k === 'down') return [x, y + 56];
		return [x + (k === 'left' ? -56 : 56), y];
	});
	return [...C, ...H].flat();
}

function skeletalXY(): number[] {
	const C: XY[] = [0, 1, 2, 3].map((i) => zig(i, 4));
	return [...C, ...BU_H.map(([c]) => C[c]!)].flat();
}

/** Ball-and-stick: C–C 60, C–H 40, H pointing away from the chain. */
const BALL_ANGLES = [150, 270, 210, 120, 60, 300, 240, 90, 330, 30];
function ballXY(): number[] {
	const C: XY[] = [0, 1, 2, 3].map((i) => zig(i, 4, 60));
	return [...C, ...BU_H.map(([c], k) => at(C[c]!, BALL_ANGLES[k]!, 40))].flat();
}

type Drawing = 'displayed' | 'condensed' | 'skeletal' | 'ball';

function butane(x: number, y: number, d: Drawing, o: Partial<MoleculeEntity> = {}): MoleculeEntity {
	const spec: MoleculeSpec = {
		els: BU_ELS,
		xy: d === 'skeletal' ? skeletalXY() : d === 'ball' ? ballXY() : displayedXY(),
		bonds: BU_BONDS
	};
	return molecule(x, y, spec, {
		mode: d === 'skeletal' ? 'skeletal' : d === 'ball' ? 'ball' : 'letters',
		r: 16,
		...(d === 'condensed' ? { atomAlpha: Array<number>(14).fill(0) } : {}),
		...o
	});
}

// ── carbon-only skeletal specs ─────────────────────────────────────────────
const ISO: MoleculeSpec = {
	els: ['C', 'C', 'C', 'C'],
	xy: [[0, 0] as XY, at([0, 0], 90, 70), at([0, 0], 210, 70), at([0, 0], 330, 70)].flat(),
	bonds: [0, 1, 1, 0, 2, 1, 0, 3, 1]
};

const ENE: MoleculeSpec = {
	els: ['C', 'C', 'C', 'C'],
	xy: [0, 1, 2, 3].flatMap((i) => zig(i, 4)),
	bonds: [0, 1, 2, 1, 2, 1, 2, 3, 1]
};

const ETH_SKEL: MoleculeSpec = {
	els: ['C', 'C', 'O'],
	xy: [0, 1, 2].flatMap((i) => zig(i, 3)),
	bonds: [0, 1, 1, 1, 2, 1]
};

const ethSkel = (x: number, y: number, spread: number) =>
	molecule(x, y, ETH_SKEL, { mode: 'skeletal', atomLabels: ['', '', 'OH'], spread });

/** Scene position of carbon i of a spec drawn at (x, y) with `spread`. */
const place = (s: MoleculeSpec, i: number, x: number, y: number, spread: number): XY => [
	x + s.xy[2 * i]! * spread,
	y + s.xy[2 * i + 1]! * spread
];

// ── step 3: four drawings ──────────────────────────────────────────────────
const CAPTIONS: Record<Drawing, [string, string]> = {
	displayed: ['Displayed formula', 'every atom and every bond'],
	condensed: ['Condensed formula', 'each C written with its H atoms'],
	skeletal: ['Skeletal formula', 'only the carbon chain is drawn'],
	ball: ['Ball-and-stick model', 'atoms as balls, bonds as sticks']
};

const BU_METRICS = { C: 4, H: 10, f: '$\\ce{C4H10}$' };

function fourWays(d: Drawing) {
	const entities: Entities = {
		bu: butane(
			400,
			195,
			d,
			d === 'skeletal' ? { spread: 1.3 } : d === 'ball' ? { spread: 1.5, r: 20 } : {}
		),
		cap: text(400, 345, CAPTIONS[d][0], { size: 22 }),
		cap2: text(400, 378, CAPTIONS[d][1], { size: 17, tone: 'muted' })
	};
	if (d === 'condensed') entities.cond = text(400, 195, '$\\ce{CH3CH2CH2CH3}$', { size: 34 });
	return { scene: { entities }, metrics: BU_METRICS };
}

// ── step 4: reading the zigzag ─────────────────────────────────────────────
const BU_SKEL_SPEC: MoleculeSpec = {
	els: ['C', 'C', 'C', 'C'],
	xy: [0, 1, 2, 3].flatMap((i) => zig(i, 4)),
	bonds: [0, 1, 1, 1, 2, 1, 2, 3, 1]
};

/** H-count labels at the carbons of a 4-carbon zigzag at (280, 220), spread 1.5. */
function hLabels(
	id: string,
	counts: (string | null)[],
	spec: MoleculeSpec = BU_SKEL_SPEC
): Entities {
	const out: Entities = {};
	counts.forEach((c, i) => {
		if (c === null) return;
		const [x, y] = place(spec, i, 280, 220, 1.5);
		out[`${id}${i}`] = text(x, y + (i % 2 === 0 ? 36 : -36), c, {
			size: 18,
			tone: c === '?' ? 'unknown' : 'accent'
		});
	});
	return out;
}

// ── step 5: isobutane ──────────────────────────────────────────────────────
function isoScene(revealed: boolean): Entities {
	const out: Entities = {
		iso: molecule(250, 225, ISO, { mode: 'skeletal', spread: 1.4 })
	};
	const spots: [number, number, string][] = [
		[1, 90, '3 H'],
		[2, 210, '3 H'],
		[3, 330, '3 H']
	];
	spots.forEach(([i, a, c], k) => {
		const p = at(place(ISO, i, 250, 225, 1.4), a, 34);
		out[`isoH${k}`] = text(p[0], p[1], revealed ? c : '?', {
			size: 18,
			tone: revealed ? 'accent' : 'unknown'
		});
	});
	out.isoH3 = text(250, 262, revealed ? '1 H' : '?', {
		size: 18,
		tone: revealed ? 'accent' : 'unknown'
	});
	out.card = panel(
		470,
		130,
		290,
		['carbons: 4', revealed ? '$3 + 3 + 3 + 1 = 10$' : 'hydrogens: ?'],
		{ title: 'Isobutane', size: 18, ...(revealed ? { highlight: 1 } : {}) }
	);
	return out;
}

// ── step 6: the alkene ─────────────────────────────────────────────────────
const ENE_H = ['2 H', '1 H', '2 H', '3 H'];
const ENE_T = ['t0', 't1', 't2', 't3'];

function eneScene(picked: string[]) {
	const all = ENE_T.every((t) => picked.includes(t));
	const entities: Entities = {
		ene: molecule(280, 220, ENE, { mode: 'skeletal', spread: 1.5 })
	};
	ENE_T.forEach((t, i) => {
		const [x, y] = place(ENE, i, 280, 220, 1.5);
		entities[t] = circle(x, y, 18, { tone: 'muted', dashed: true });
	});
	Object.assign(
		entities,
		hLabels(
			'eneH',
			ENE_T.map((t, i) => (picked.includes(t) ? ENE_H[i]! : null)),
			ENE
		)
	);
	entities.card = panel(
		490,
		130,
		280,
		['double line = 2 bonds', 'H on a C = 4 − bonds', ...(all ? ['$2 + 1 + 2 + 3 = 8$'] : [])],
		{ title: 'Count bonds, not lines', size: 18, ...(all ? { highlight: 2 } : {}) }
	);
	return {
		scene: { entities },
		metrics: all ? { C: 4, H: 8, f: '$\\ce{C4H8}$' } : { C: 4, H: '?', f: '?' }
	};
}

const RULES = [
	'End or corner of a line = a carbon',
	'C makes 4 bonds; H fills the rest',
	'H on a carbon = 4 − bonds drawn',
	'A double line counts as 2 bonds',
	'Other atoms (O, N, Cl…) are written'
];

const lesson: LessonInput = {
	id: 'drawing-organic-molecules',
	title: 'Drawing organic molecules: skeletal formulas',
	summary:
		'Chemists draw the gas in an LPG cylinder as three lines in a zigzag. Learn to see every carbon and hydrogen atom hiding in that drawing.',
	level: 'intermediate',
	minutes: 8,
	version: 1,
	requires: ['hydrocarbons', 'lewis-structures'],
	metrics: [
		{ key: 'C', label: 'Carbons' },
		{ key: 'H', label: 'Hydrogens' },
		{ key: 'f', label: 'Formula' }
	],
	goals: [
		{ text: 'Draw a molecule as a displayed formula and count its molecular formula', step: 2 },
		{
			text: 'Switch between displayed, condensed, skeletal and ball-and-stick formulas of the same molecule',
			step: 3
		},
		{
			text: 'Read a skeletal formula: every end and corner is a carbon, and H = 4 − bonds',
			step: 4
		},
		{
			text: 'Count hydrogens on branches and double bonds, and read atoms written into a skeletal formula',
			step: 7
		}
	],
	steps: [
		{
			short: 'A zigzag of gas',
			chapter: 'problem',
			title: 'Where are the atoms in this zigzag?',
			body: [
				'The gas in an LPG cylinder is mostly butane and propane. In a chemistry book, butane is drawn like this: <b>three short lines in a zigzag</b>, with no letters at all.',
				'Yet a butane molecule is made of carbon and hydrogen atoms. Where are they in this drawing, and how many are there?'
			],
			callout: {
				kind: 'concept',
				text: 'This drawing is called a <b>skeletal formula</b>. Chemists use it because big molecules become much quicker to draw and to read.'
			},
			changes: ['+ butane as a zigzag', '+ “how many?” card'],
			metrics: { C: '?', H: '?', f: '?' },
			scene: {
				entities: {
					bu: butane(260, 220, 'skeletal', { spread: 2 }),
					q: text(400, 120, '?', { size: 56, tone: 'unknown' }),
					cap: text(260, 330, 'skeletal formula', { size: 18, tone: 'muted' }),
					card: panel(470, 130, 290, ['carbon atoms: ?', 'hydrogen atoms: ?'], {
						title: 'Butane, a gas in LPG',
						size: 18
					})
				}
			}
		},
		{
			short: 'Every atom drawn',
			chapter: 'explore',
			title: 'Butane with every atom drawn',
			body: [
				'Here is the same molecule with every atom and every bond drawn. This is a <b>displayed formula</b>. There are 4 carbon atoms in a chain, and 10 hydrogen atoms around them.',
				'Count the lines at each atom. Every carbon has exactly 4 bonds, and every hydrogen has 1. You saw why with Lewis structures: carbon has 4 outer electrons to share, and hydrogen has 1.'
			],
			callout: {
				kind: 'tip',
				text: 'Counting the atoms gives the <b>molecular formula</b>: $\\ce{C4H10}$, 4 carbons and 10 hydrogens.'
			},
			changes: [
				'~ the zigzag unfolds into every atom and bond',
				'~ caption: displayed formula',
				'~ the card counts bonds'
			],
			metrics: BU_METRICS,
			scene: {
				entities: {
					bu: butane(260, 215, 'displayed'),
					cap: text(260, 330, 'displayed formula', { size: 18, tone: 'muted' }),
					card: panel(470, 130, 290, ['each C: 4 bonds', 'each H: 1 bond', '$\\ce{C4H10}$'], {
						title: 'Count the bonds',
						size: 18,
						highlight: 2
					})
				}
			}
		},
		{
			short: 'Four ways to draw',
			chapter: 'explore',
			title: 'Four ways to write one molecule',
			body: [
				'Switch between the four ways chemists write butane. Each one describes the <b>same molecule</b>: the same 14 atoms joined in the same order.',
				'The displayed formula shows every bond. The condensed formula writes each carbon followed by its hydrogens. The skeletal formula keeps only the carbon chain. Ball-and-stick is a model you could build.'
			],
			callout: {
				kind: 'concept',
				text: 'A condensed formula (some books call it a structural formula) is read left to right: $\\ce{CH3CH2CH2CH3}$ is a $\\ce{CH3}$, then two $\\ce{CH2}$, then a $\\ce{CH3}$.'
			},
			changes: [
				'− the card',
				'~ the molecule moves to the middle',
				'+ a switch between four drawings'
			],
			metrics: BU_METRICS,
			interact: {
				kind: 'toggle',
				key: 'draw',
				label: 'Drawing',
				value: 'displayed',
				options: [
					{ value: 'displayed', label: 'Displayed' },
					{ value: 'condensed', label: 'Condensed' },
					{ value: 'skeletal', label: 'Skeletal' },
					{ value: 'ball', label: 'Ball-and-stick' }
				]
			},
			scene: fourWays('displayed').scene,
			live: (v) => {
				const k = String(v.draw);
				return fourWays(k === 'condensed' || k === 'skeletal' || k === 'ball' ? k : 'displayed');
			}
		},
		{
			short: 'Reading the zigzag',
			chapter: 'derive',
			title: 'Why a skeletal formula hides nothing',
			body: [
				'Two rules turn the zigzag back into atoms. <b>Every end and every corner of a line is a carbon atom.</b> Each carbon makes 4 bonds, so any bond that isn’t drawn goes to a hydrogen.',
				'So the number of H on a carbon is 4 minus the lines meeting there. An end has 1 line, so it carries 3 H. A corner has 2 lines, so 2 H. For butane: 3 + 2 + 2 + 3 = 10. Nothing is missing; the hydrogens are only left off the drawing.'
			],
			callout: {
				kind: 'insight',
				text: 'Why a zigzag? A carbon’s four bonds point as far apart as they can, about 109.5° apart, so a real carbon chain does zigzag. The drawing is the true shape, flattened onto the page.'
			},
			changes: [
				'− the switch and captions',
				'~ the molecule becomes a large zigzag',
				'+ H count at each carbon',
				'+ the two rules'
			],
			metrics: BU_METRICS,
			scene: {
				entities: {
					bu: butane(280, 220, 'skeletal', { spread: 1.5 }),
					...hLabels('buH', ['3 H', '2 H', '2 H', '3 H']),
					card: panel(
						490,
						110,
						280,
						[
							'end or corner = 1 carbon',
							'H on a C = 4 − lines',
							'end: $4 - 1 = 3$ H',
							'corner: $4 - 2 = 2$ H',
							'$3 + 2 + 2 + 3 = 10$'
						],
						{ title: 'Reading it', size: 18, highlight: 4 }
					)
				}
			}
		},
		{
			short: 'A branch',
			chapter: 'predict',
			title: 'How many hydrogens does this one hide?',
			body: [
				'LPG also contains a gas called isobutane. Its skeletal formula has three lines meeting at one corner. Use the rule at every carbon: H = 4 − the lines meeting there.'
			],
			revealBody: [
				'<b>10.</b> The three ends carry 3 H each. The centre carbon already has 3 lines, so it has room for only 4 − 3 = 1 H. That makes 3 + 3 + 3 + 1 = 10.',
				'So isobutane is $\\ce{C4H10}$, the same formula as butane, but with its atoms joined in a different way. A later lesson looks at molecules like this pair.'
			],
			callout: {
				kind: 'concept',
				text: 'A branch is drawn as a line coming off a corner. Its end is a carbon too, like every line end.'
			},
			changes: [
				'− the butane zigzag and the rules',
				'+ isobutane, shaped like a Y',
				'~ (after you answer) the H counts fill in'
			],
			metrics: { C: 4, H: '?', f: '?' },
			predict: {
				question: 'How many hydrogen atoms does isobutane have?',
				choices: [
					{
						text: '8',
						hint: 'You gave every carbon 2 H. Each end has only 1 line, so it carries 3 H.'
					},
					{ text: '10', correct: true },
					{
						text: '12',
						hint: 'The centre carbon has 3 lines to other carbons, so it has room for only 1 H, not 3.'
					},
					{
						text: 'None: no H is drawn',
						hint: 'Skeletal formulas leave the H atoms on carbon off the drawing, but they are still in the molecule.'
					}
				]
			},
			scene: { entities: isoScene(false) },
			live: ({ revealed }) =>
				revealed
					? { scene: { entities: isoScene(true) }, metrics: { C: 4, H: 10, f: '$\\ce{C4H10}$' } }
					: {}
		},
		{
			short: 'Double bonds',
			chapter: 'explore',
			title: 'A double line counts as two bonds',
			body: [
				'This molecule is an alkene: 4 carbons with one C=C double bond, drawn as a <b>double line</b>. A double bond uses 2 of a carbon’s 4 bonds.',
				'Tap each carbon to see how many hydrogens it carries. The carbon at the end of the double bond has 2 bonds used, so 2 H. Its neighbour has 3 bonds used, so only 1 H.'
			],
			callout: {
				kind: 'tip',
				text: 'Count bonds, not lines on the page: a double line counts as 2. Every alkene has 2 fewer H than the alkane with the same carbons: $\\ce{C4H8}$, not $\\ce{C4H10}$.'
			},
			changes: [
				'− isobutane and its card',
				'+ an alkene zigzag with a double line',
				'~ each carbon shows its H count when tapped'
			],
			metrics: eneScene([]).metrics,
			interact: {
				kind: 'tap',
				key: 'c',
				label: 'Tap each carbon',
				mode: 'many',
				targets: ENE_T
			},
			scene: eneScene([]).scene,
			live: (v) => eneScene(tapped(v.c))
		},
		{
			short: 'Other atoms',
			chapter: 'insight',
			title: 'Other atoms are always written in',
			body: [
				'Ethanol, the alcohol in hand sanitiser, contains an oxygen atom. In a skeletal formula, <b>every atom that isn’t carbon is written as its symbol</b>, together with any H atoms on it.',
				'So ethanol’s zigzag is 2 carbons, then OH. The 5 hydrogens on carbon are left off the drawing; the hydrogen on oxygen is written. Its molecular formula is $\\ce{C2H6O}$, usually written $\\ce{C2H5OH}$ to show the OH.'
			],
			callout: {
				kind: 'warn',
				text: 'The commonest slip: counting the ends of lines as hydrogen atoms. A line end is always a carbon, unless a symbol is written there, and the hydrogens on it are not drawn at all.'
			},
			changes: ['− the alkene, circles and card', '+ ethanol drawn two ways'],
			metrics: { C: 2, H: 6, f: '$\\ce{C2H6O}$' },
			scene: {
				entities: {
					ethD: molecule(220, 210, preset('ethanol', 60), { mode: 'letters' }),
					ethDL: text(220, 300, 'displayed', { size: 18, tone: 'muted' }),
					arrow: segment(370, 210, 450, 210, { arrow: 'end', tone: 'muted' }),
					ethS: ethSkel(580, 215, 1.5),
					ethSL: text(580, 300, 'skeletal', { size: 18, tone: 'muted' }),
					name: text(400, 375, 'ethanol, $\\ce{C2H5OH}$', { size: 22 })
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A <b>displayed formula</b> shows every atom and bond; a <b>condensed formula</b> such as $\\ce{CH3CH2CH2CH3}$ writes each carbon with its hydrogens; the <b>molecular formula</b> such as $\\ce{C4H10}$ counts the atoms.</li><li>In a <b>skeletal formula</b>, every end and every corner of a line is a carbon atom.</li><li>Carbon makes 4 bonds, so the H on a carbon = 4 − the bonds drawn there. The H on carbon are left off the drawing, never out of the molecule.</li><li>A double line counts as 2 bonds.</li><li>Atoms other than C, and any H on them, are written in: ethanol ends in OH.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: how a name such as but-2-ene tells you exactly what to draw.'
			},
			changes: [
				'− displayed ethanol and the arrow',
				'+ butane, isobutane and ethanol, small',
				'+ recap card'
			],
			metrics: BU_METRICS,
			scene: {
				entities: {
					bu: butane(110, 100, 'skeletal', { spread: 0.9 }),
					buF: text(270, 100, '$\\ce{C4H10}$', { size: 20 }),
					iso: molecule(110, 230, ISO, { mode: 'skeletal', spread: 0.75 }),
					isoF: text(270, 230, '$\\ce{C4H10}$', { size: 20 }),
					ethS: ethSkel(110, 355, 1),
					ethF: text(270, 355, '$\\ce{C2H6O}$', { size: 20 }),
					rules: panel(370, 80, 400, RULES, { title: 'Rules', size: 18 })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'A skeletal formula is a straight zigzag of 4 lines, with no other atoms. How many hydrogen atoms does the molecule have?',
			answer: 12,
			explain:
				'A zigzag of 4 lines has 5 carbons: two ends with 3 H and three corners with 2 H, so $3 + 2 + 2 + 2 + 3 = 12$ (pentane, $\\ce{C5H12}$).'
		},
		{
			kind: 'choice',
			question: 'What is the molecular formula of propane, $\\ce{CH3CH2CH3}$?',
			choices: [
				{ text: '$\\ce{C3H6}$' },
				{ text: '$\\ce{C3H7}$' },
				{ text: '$\\ce{C3H8}$', correct: true },
				{ text: '$\\ce{C3H10}$' }
			],
			explain: 'Count the atoms in the condensed formula: 3 carbons and $3 + 2 + 3 = 8$ hydrogens.'
		},
		{
			kind: 'choice',
			question: 'In a skeletal formula, a corner where exactly 2 single lines meet stands for…',
			choices: [
				{ text: 'just a bend in the drawing, with no atom' },
				{ text: 'a $\\ce{CH2}$ group', correct: true },
				{ text: 'a $\\ce{CH3}$ group' },
				{ text: 'a hydrogen atom' }
			],
			explain:
				'Every corner is a carbon. Two of its 4 bonds are drawn, so the other 2 go to hydrogens.'
		}
	]
};

export default lesson;
