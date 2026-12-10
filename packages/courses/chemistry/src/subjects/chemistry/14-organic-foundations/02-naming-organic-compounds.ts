import type { Entity } from '@dfs/engine';
import { molecule, type MoleculeSpec } from '@dfs/kit-chem-2d';
import { panel, polygon, rect, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/14-organic-foundations/02-naming-organic-compounds.md
 * Displayed formulas come from `chain(n, orders)`: carbons 70 apart in a row,
 * H filling each carbon's spare bonds (4 − bond orders).
 *
 * Checks: alkanes CnH2n+2; propene C3H6; but-2-ene C4H8; but-1-ene numbered
 * from the right gives 3 (> 1); 3-methylhexane: longest path 6 of 7 carbons,
 * methyl on 3 (from the branch end) or 4, so 3; C7H16.
 */

type Entities = Record<string, Entity>;
type XY = [number, number];

const rad = (a: number) => (a * Math.PI) / 180;
const at = (o: XY, a: number, d: number): XY => [
	o[0] + d * Math.cos(rad(a)),
	o[1] - d * Math.sin(rad(a))
];
const zig = (i: number, n: number, L = 70): XY => [
	(i - (n - 1) / 2) * L * Math.cos(rad(30)),
	i % 2 === 0 ? L / 4 : -L / 4
];

/** Displayed formula of an unbranched chain: n carbons, C–C bond orders `orders` (length n − 1). */
function chain(
	n: number,
	orders: number[] = Array<number>(Math.max(0, n - 1)).fill(1)
): MoleculeSpec {
	const C: XY[] = Array.from({ length: n }, (_, i): XY => [(i - (n - 1) / 2) * 70, 0]);
	const els = Array<string>(n).fill('C');
	const xy: XY[] = [...C];
	const bonds: number[] = [];
	orders.forEach((o, i) => bonds.push(i, i + 1, o));
	const addH = (c: number, p: XY) => {
		els.push('H');
		xy.push(p);
		bonds.push(c, xy.length - 1, 1);
	};
	C.forEach((c, i) => {
		const used = (orders[i - 1] ?? 0) + (orders[i] ?? 0);
		const h = 4 - used;
		if (n === 1) {
			for (const a of [90, 270, 180, 0]) addH(i, at(c, a, 56));
			return;
		}
		const end = i === 0 || i === n - 1;
		const side = i === 0 ? 180 : 0;
		if (end && h === 3) for (const a of [90, 270, side]) addH(i, at(c, a, 56));
		else if (end && h === 2)
			for (const a of [side === 180 ? 135 : 45, side === 180 ? 225 : 315]) addH(i, at(c, a, 56));
		else if (end && h === 1) addH(i, at(c, side, 56));
		else if (h === 2) for (const a of [90, 270]) addH(i, at(c, a, 56));
		else if (h === 1) addH(i, at(c, 90, 56));
	});
	return { els, xy: xy.flat(), bonds };
}

const STEMS = ['meth', 'eth', 'prop', 'but', 'pent', 'hex'];

// ── step 2: the stem ───────────────────────────────────────────────────────
function stemScene(n: number) {
	const name = `${STEMS[n - 1]}ane`;
	const h = 2 * n + 2;
	const f = n === 1 ? '$\\ce{CH4}$' : `$\\ce{C${n}H${h}}$`;
	return {
		scene: {
			entities: {
				[`alk${n}`]: molecule(280, 160, chain(n), { mode: 'letters' }),
				name: text(280, 290, name, { size: 30 }),
				form: text(280, 335, f, { size: 24, tone: 'muted' }),
				stems: table(
					560,
					80,
					[['stem', 'carbons'], ...STEMS.map((s, i) => [`${s}-`, String(i + 1)])],
					{ colW: [100, 100], rowH: 36, header: true, size: 17, highlightRow: n }
				)
			}
		},
		metrics: { n, end: '-ane', name }
	};
}

// ── step 4: where is the double bond? ──────────────────────────────────────
const CHAIN4 = (mid: number): MoleculeSpec => ({
	els: ['C', 'C', 'C', 'C'],
	xy: [-135, 0, -45, 0, 45, 0, 135, 0],
	bonds: [0, 1, 1, 1, 2, mid, 2, 3, 1]
});

function whereScene(revealed: boolean): Entities {
	const out: Entities = {
		title: text(400, 90, 'but-2-ene', { size: 30 }),
		chain: molecule(400, 180, CHAIN4(revealed ? 2 : 1), { mode: 'letters' })
	};
	[0, 1, 2, 3].forEach((i) => {
		out[`num${i}`] = text(265 + 90 * i, 222, String(i + 1), { size: 18, tone: 'muted' });
	});
	if (revealed) out.cond = text(400, 300, '$\\ce{CH3CH=CHCH3}$', { size: 26 });
	return out;
}

// ── step 5: which end? ─────────────────────────────────────────────────────
function endScene(from: 'left' | 'right') {
	const entities: Entities = {
		b1: molecule(330, 170, chain(4, [2, 1, 1]), { mode: 'letters' }),
		card: panel(560, 110, 210, ['from the left: 1', 'from the right: 3', 'lowest wins: 1'], {
			title: 'One molecule, one name',
			size: 17,
			highlight: 2
		})
	};
	[0, 1, 2, 3].forEach((i) => {
		entities[`num${i}`] = text(225 + 70 * i, 268, String(from === 'left' ? i + 1 : 4 - i), {
			size: 18,
			tone: 'accent'
		});
	});
	entities.name =
		from === 'left'
			? text(330, 325, 'but-1-ene', { size: 28, tone: 'result' })
			: text(330, 325, 'but-3-ene?', { size: 28, tone: 'error' });
	if (from === 'right')
		entities.note = text(330, 365, 'same molecule, turned round', { size: 17, tone: 'muted' });
	return { scene: { entities }, metrics: { n: 4, end: '-ene', name: 'but-1-ene' } };
}

// ── step 6: 2-methylpropane ────────────────────────────────────────────────
const ISO: MoleculeSpec = {
	els: ['C', 'C', 'C', 'C'],
	xy: [...zig(0, 3), ...zig(1, 3), ...zig(2, 3), 0, -17.5 - 70],
	bonds: [0, 1, 1, 1, 2, 1, 1, 3, 1]
};

// ── step 7: the bent chain ─────────────────────────────────────────────────
// Row a–e (zigzag of 5), branch f, g up from d (the fourth carbon).
const ROW: XY[] = [0, 1, 2, 3, 4].map((i) => zig(i, 5));
const F: XY = [ROW[3]![0], ROW[3]![1] - 70];
const G: XY = at(F, 30, 70);
const BENT: MoleculeSpec = {
	els: Array<string>(7).fill('C'),
	xy: [...ROW, F, G].flat(),
	bonds: [0, 1, 1, 1, 2, 1, 2, 3, 1, 3, 4, 1, 3, 5, 1, 5, 6, 1]
};
const BX = 260;
const BY = 280;
const BS = 1.2;
const bp = (i: number): XY => [BX + BENT.xy[2 * i]! * BS, BY + BENT.xy[2 * i + 1]! * BS];
/** The longest chain, from the branch end: g, f, d, c, b, a. */
const LONG = [6, 5, 3, 2, 1, 0];

function bentScene(revealed: boolean) {
	const entities: Entities = {};
	if (revealed)
		entities.path = polygon(
			LONG.flatMap((i) => bp(i)),
			{ open: true, tone: 'result', width: 12, alpha: 0.35 }
		);
	entities.bent = molecule(BX, BY, BENT, { mode: 'skeletal', spread: BS });
	if (revealed) {
		const off: XY[] = [
			[24, -14],
			[-24, 0],
			[0, 32],
			[0, 32],
			[0, -30],
			[0, 32]
		];
		LONG.forEach((i, k) => {
			const [x, y] = bp(i);
			entities[`n${k}`] = text(x + off[k]![0], y + off[k]![1], String(k + 1), {
				size: 17,
				tone: 'accent'
			});
		});
	}
	entities.card = panel(
		480,
		110,
		290,
		revealed
			? ['carbons in all: 7', 'longest chain: 6 → hexane', 'methyl on carbon 3', '3-methylhexane']
			: ['carbons in all: 7', 'longest chain: ?'],
		{ title: 'This molecule', size: 17, ...(revealed ? { highlight: 3 } : {}) }
	);
	return {
		scene: { entities },
		metrics: revealed
			? { n: 6, end: '-ane', name: '3-methylhexane' }
			: { n: '?', end: '-ane', name: '?' }
	};
}

const RULES = [
	'Stem = carbons in longest chain',
	'meth 1, eth 2, prop 3, but 4…',
	'-ane: all single · -ene: one C=C',
	'Number from the nearer end',
	'Branch first: 2-methylpropane'
];

const lesson: LessonInput = {
	id: 'naming-organic-compounds',
	title: 'IUPAC names: but-2-ene and friends',
	summary:
		'A name like but-2-ene is a set of drawing instructions. Learn to read each piece and draw exactly one molecule from it.',
	level: 'intermediate',
	minutes: 9,
	version: 1,
	requires: ['drawing-organic-molecules'],
	metrics: [
		{ key: 'n', label: 'Chain' },
		{ key: 'end', label: 'Ending' },
		{ key: 'name', label: 'Name' }
	],
	goals: [
		{ text: 'Read the stem of a name as the number of carbons in the chain', step: 2 },
		{ text: 'Tell -ane from -ene, and place a double bond from its number', step: 4 },
		{ text: 'Number a chain from the end that gives the lowest numbers', step: 5 },
		{
			text: 'Name branches such as methyl, and find the longest chain even when it bends',
			step: 7
		}
	],
	steps: [
		{
			short: 'A name to draw',
			chapter: 'problem',
			title: 'Can you draw a molecule from its name?',
			body: [
				'A chemical supplier’s list includes a gas called <b>but-2-ene</b>. Chemists anywhere in the world can draw exactly one molecule from that name, without a picture.',
				'The name is made of pieces: “but”, “2” and “ene”. What does each piece tell you?'
			],
			callout: {
				kind: 'concept',
				text: 'These are <b>IUPAC names</b>, from the International Union of Pure and Applied Chemistry, which agrees the rules for chemists everywhere.'
			},
			changes: ['+ the name in three pieces', '+ an empty drawing box'],
			metrics: { n: '?', end: '?', name: '?' },
			scene: {
				entities: {
					p1: text(200, 140, 'but', { size: 46, tone: 'blue' }),
					h1: text(275, 140, '-', { size: 46 }),
					p2: text(330, 140, '2', { size: 46, tone: 'accent' }),
					h2: text(385, 140, '-', { size: 46 }),
					p3: text(460, 140, 'ene', { size: 46, tone: 'teal' }),
					q1: text(200, 210, '?', { size: 30, tone: 'unknown' }),
					q2: text(330, 210, '?', { size: 30, tone: 'unknown' }),
					q3: text(460, 210, '?', { size: 30, tone: 'unknown' }),
					w1: text(200, 250, 'how many C?', { size: 16, tone: 'muted' }),
					w2: text(330, 250, 'where?', { size: 16, tone: 'muted' }),
					w3: text(460, 250, 'which bonds?', { size: 16, tone: 'muted' }),
					box: rect(580, 100, 180, 200, { dashed: true, tone: 'muted' }),
					boxQ: text(670, 200, '?', { size: 46, tone: 'unknown' }),
					boxL: text(670, 330, 'the drawing', { size: 17, tone: 'muted' })
				}
			}
		},
		{
			short: 'The stem',
			chapter: 'explore',
			title: 'The stem counts the carbons',
			body: [
				'Drag the slider to grow the chain. The first part of the name, the <b>stem</b>, counts the carbons in the chain: meth- is 1, eth- 2, prop- 3, but- 4, pent- 5 and hex- 6.',
				'From 5 on, the stems are Greek numbers: pent- as in pentagon, hex- as in hexagon. The first four are older names; the table is there to look back at until they feel familiar.'
			],
			callout: {
				kind: 'tip',
				text: 'Every name here ends in <b>-ane</b>, because these chains have only single bonds. They are the alkanes, $C_nH_{2n+2}$.'
			},
			changes: [
				'− the name pieces and box',
				'+ an alkane chain',
				'+ table of stems',
				'+ chain-length slider'
			],
			metrics: stemScene(4).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'n', label: 'Carbons in the chain', min: 1, max: 6, step: 1, value: 4 }]
			},
			scene: stemScene(4).scene,
			live: (v) => stemScene(Math.max(1, Math.min(6, Math.round(Number(v.n) || 4))))
		},
		{
			short: 'The ending',
			chapter: 'insight',
			title: 'The ending tells you the bonds',
			body: [
				'The end of the name says what kind of bonds the chain has. <b>-ane</b> means every carbon–carbon bond is single. <b>-ene</b> means there is one C=C double bond: the molecule is an alkene.',
				'Propane and propene both have a 3-carbon chain, so both start with prop-. Propene has 2 fewer hydrogens, because the double bond uses up two of the carbons’ bonds.'
			],
			callout: {
				kind: 'concept',
				text: 'Propane is a gas in LPG. Propene is the starting material for polypropene (polypropylene), the plastic of many bottle caps and chairs.'
			},
			changes: ['− the alkane, table and slider', '+ propane and propene, one above the other'],
			metrics: { n: 3, end: '-ene', name: 'propene' },
			scene: {
				entities: {
					ane: molecule(250, 130, chain(3), { mode: 'letters' }),
					aneN: text(470, 115, 'propane', { size: 24, anchor: 'start' }),
					aneD: text(470, 150, 'all single bonds: -ane', {
						size: 17,
						anchor: 'start',
						tone: 'muted'
					}),
					ene: molecule(250, 300, chain(3, [2, 1]), { mode: 'letters' }),
					eneN: text(470, 285, 'propene', { size: 24, anchor: 'start' }),
					eneD: text(470, 320, 'one C=C double bond: -ene', {
						size: 17,
						anchor: 'start',
						tone: 'muted'
					})
				}
			}
		},
		{
			short: 'Where is it?',
			chapter: 'predict',
			title: 'Where is the double bond in but-2-ene?',
			body: [
				'“But” means 4 carbons and “ene” means one C=C double bond. Number the carbons along the chain, 1 to 4. Where does the double bond go?'
			],
			revealBody: [
				'<b>Between carbons 2 and 3.</b> The number gives the position of the double bond: it starts at carbon 2, so it joins carbons 2 and 3.',
				'So but-2-ene is $\\ce{CH3CH=CHCH3}$, molecular formula $\\ce{C4H8}$. From the name alone, you have drawn the molecule.'
			],
			callout: {
				kind: 'tip',
				text: 'The number sits right before the part it describes: but-<b>2-ene</b> means “the ene starts at carbon 2”.'
			},
			changes: [
				'− propane and propene',
				'+ a numbered chain of 4 carbons',
				'~ (after you answer) the double bond appears between carbons 2 and 3'
			],
			metrics: { n: 4, end: '-ene', name: '?' },
			predict: {
				question: 'In but-2-ene, the double bond is…',
				choices: [
					{
						text: 'between carbons 1 and 2',
						hint: 'That molecule is but-1-ene: its double bond starts at carbon 1.'
					},
					{ text: 'between carbons 2 and 3', correct: true },
					{
						text: 'on a branch at carbon 2',
						hint: '-ene is about a C=C inside the chain. Branches get their own name, such as methyl.'
					},
					{
						text: 'two double bonds',
						hint: 'The 2 is a position, not a count. A chain with two C=C bonds would end in -diene.'
					}
				]
			},
			scene: { entities: whereScene(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: whereScene(true) },
							metrics: { n: 4, end: '-ene', name: 'but-2-ene' }
						}
					: {}
		},
		{
			short: 'Which end?',
			chapter: 'derive',
			title: 'Why you count from the nearer end',
			body: [
				'Switch which end you count from. From the left, the double bond starts at carbon 1: but-1-ene. From the right, it starts at carbon 3: “but-3-ene”. Yet nothing about the molecule has changed.',
				'A molecule turned round on the page is still the same molecule, so it must have <b>one</b> name. Chemists agreed to number from the end that gives the <b>lowest numbers</b>. This is but-1-ene, never but-3-ene.'
			],
			callout: {
				kind: 'warn',
				text: 'Always try both ends before you write a number. If the double bond or branch is nearer the right-hand end, number from the right.'
			},
			changes: [
				'− the numbered chain',
				'+ but-1-ene with numbered carbons',
				'+ a switch: count from the left or the right'
			],
			metrics: endScene('left').metrics,
			interact: {
				kind: 'toggle',
				key: 'from',
				label: 'Number from',
				value: 'left',
				options: [
					{ value: 'left', label: 'the left' },
					{ value: 'right', label: 'the right' }
				]
			},
			scene: endScene('left').scene,
			live: (v) => endScene(String(v.from) === 'right' ? 'right' : 'left')
		},
		{
			short: 'Branches',
			chapter: 'technique',
			title: 'Naming a branch: 2-methylpropane',
			body: [
				'Remember isobutane from the last lesson? Its longest chain has 3 carbons, so its name ends in propane. The extra carbon is a <b>branch</b>: a side chain named with the stem and the ending -yl. One carbon is <b>methyl</b> ($\\ce{CH3}$), two carbons ethyl.',
				'Put the branch’s position and name in front of the chain’s name: <b>2-methylpropane</b>. Counting from either end, the branch is on carbon 2.'
			],
			callout: {
				kind: 'tip',
				text: 'Two of the same branch get “di”: 2,2-dimethylpropane has two methyls on carbon 2. Numbers are split by commas; numbers and words by hyphens.'
			},
			changes: [
				'− but-1-ene and the panel',
				'+ isobutane with its chain numbered',
				'+ naming card'
			],
			metrics: { n: 3, end: '-ane', name: '2-methylpropane' },
			scene: {
				entities: {
					iso: molecule(250, 260, ISO, { mode: 'skeletal', spread: 1.5 }),
					c1: text(159, 310, '1', { size: 18, tone: 'accent' }),
					c2: text(250, 268, '2', { size: 18, tone: 'accent' }),
					c3: text(341, 310, '3', { size: 18, tone: 'accent' }),
					me: text(320, 129, 'methyl', { size: 18, tone: 'blue' }),
					card: panel(
						470,
						110,
						300,
						[
							'longest chain: 3 C → propane',
							'branch: 1 C → methyl',
							'branch on carbon 2',
							'2-methylpropane'
						],
						{ title: 'Naming it', size: 17, highlight: 3 }
					)
				}
			}
		},
		{
			short: 'The longest chain',
			chapter: 'predict',
			title: 'Find the longest chain',
			body: [
				'This molecule has 7 carbons. The straight row has 5. But the chain doesn’t have to stay straight. Find the longest path from one end to another, without lifting your finger or going back.'
			],
			revealBody: [
				'<b>6 carbons.</b> Start at the top of the branch, go down, and turn along the row to its far end. The one carbon left over is a methyl branch.',
				'Numbered from the top end, the methyl sits on carbon 3; from the other end it would be on carbon 4. Lowest wins: <b>3-methylhexane</b>, $\\ce{C7H16}$.'
			],
			callout: {
				kind: 'warn',
				text: 'The longest chain is not always the one drawn straight. Try every path from one end to another, and count.'
			},
			changes: [
				'− isobutane and its card',
				'+ a bent 7-carbon molecule',
				'~ (after you answer) the longest chain lights up and is numbered'
			],
			metrics: bentScene(false).metrics,
			interact: {
				kind: 'input',
				prompt: 'Carbons in the longest chain: …',
				answer: 6,
				hints: [
					{
						values: [5],
						text: 'That’s the straight row. Follow the chain round the corner and up the branch.'
					},
					{
						values: [7],
						text: 'That counts every carbon. A chain can’t split: pick one path from end to end.'
					}
				],
				otherHint:
					'Put your finger on one end and trace to another end without going back. Count the corners and ends you pass.'
			},
			scene: bentScene(false).scene,
			live: ({ revealed }) => (revealed ? bentScene(true) : {})
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>The <b>stem</b> counts the carbons in the longest chain: meth- 1, eth- 2, prop- 3, but- 4, pent- 5, hex- 6.</li><li>The <b>ending</b> gives the bonds: -ane all single, -ene one C=C double bond.</li><li>A <b>number</b> is a position, not a count: but-2-ene has its double bond starting at carbon 2.</li><li>Number the chain from the end that gives the <b>lowest numbers</b>, because a molecule has one name.</li><li><b>Branches</b> end in -yl (methyl, ethyl) and go in front with their position: 2-methylpropane. The longest chain may bend.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: the endings for groups like –OH and –COOH, the parts of a molecule that react.'
			},
			changes: ['− the bent molecule and card', '+ but-2-ene with its name', '+ recap card'],
			metrics: { n: 4, end: '-ene', name: 'but-2-ene' },
			scene: {
				entities: {
					b2: molecule(220, 150, chain(4, [1, 2, 1]), { mode: 'letters' }),
					name: text(220, 290, 'but-2-ene', { size: 28 }),
					cond: text(220, 335, '$\\ce{CH3CH=CHCH3}$', { size: 22, tone: 'muted' }),
					rules: panel(415, 70, 365, RULES, { title: 'Reading a name', size: 17 })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'What is the name of $\\ce{CH3CH2CH2CH2CH3}$?',
			choices: [
				{ text: 'butane' },
				{ text: 'pentane', correct: true },
				{ text: 'hexane' },
				{ text: 'pent-1-ene' }
			],
			explain: 'It has 5 carbons (pent-) and only single bonds (-ane).'
		},
		{
			kind: 'choice',
			question:
				'A 5-carbon chain has its C=C double bond between the last two carbons on the right. What is its name?',
			choices: [
				{ text: 'pent-4-ene' },
				{ text: 'but-1-ene' },
				{ text: 'pent-1-ene', correct: true },
				{ text: 'pent-2-ene' }
			],
			explain:
				'Number from the end nearer the double bond, the right, so it starts at carbon 1: pent-1-ene, never pent-4-ene.'
		},
		{
			kind: 'number',
			question: 'Heptane is the alkane with 7 carbons. How many hydrogen atoms does it have?',
			answer: 16,
			explain: 'Alkanes are $C_nH_{2n+2}$: $2 \\times 7 + 2 = 16$, so $\\ce{C7H16}$.'
		}
	]
};

export default lesson;
