import type { Entity } from '@dfs/engine';
import { molecule, type MoleculeSpec } from '@dfs/kit-chem-2d';
import { panel, rect, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/14-organic-foundations/04-structural-isomers.md
 * Displayed formulas are built atom by atom (`build`, `hs`); skeletal ones are
 * carbon-only specs. Pentane bends by turning its bond angles (lengths fixed).
 *
 * Boiling points (1 atm): butane −0.5, 2-methylpropane −11.7 (−12); pentane
 * 36.1, 2-methylbutane 27.8, 2,2-dimethylpropane 9.5; propan-1-ol 97.2,
 * propan-2-ol 82.6; ethanol 78.4, methoxymethane −24; hexanes 68.7, 60.3,
 * 63.3, 49.7, 58.0 °C. C6H14: 1 + 2 + 2 = 5 isomers.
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

type A = [string, XY, number?, number?];
function build(atoms: A[]): MoleculeSpec {
	const bonds: number[] = [];
	atoms.forEach(([, , to, order], i) => {
		if (to !== undefined) bonds.push(to, i, order ?? 1);
	});
	return { els: atoms.map((a) => a[0]), xy: atoms.flatMap((a) => a[1]), bonds };
}
const hs = (atoms: A[], c: number, angles: number[], d = 56) => {
	for (const a of angles) atoms.push(['H', at(atoms[c]![1], a, d), c]);
};

/** Carbon-only skeleton: positions and C–C bonds [a, b, …]. */
const skel = (pts: XY[], pairs: number[]): MoleculeSpec => {
	const bonds: number[] = [];
	for (let k = 0; k + 1 < pairs.length; k += 2) bonds.push(pairs[k]!, pairs[k + 1]!, 1);
	return { els: pts.map(() => 'C'), xy: pts.flat(), bonds };
};
const chainPairs = (n: number) => Array.from({ length: n - 1 }, (_, i) => [i, i + 1]).flat();
const zigs = (n: number) => Array.from({ length: n }, (_, i) => zig(i, n));
/** A zigzag of n carbons with methyl branches [carbon, angle]. */
function branched(n: number, branches: [number, number][]): MoleculeSpec {
	const pts = zigs(n);
	const pairs = chainPairs(n);
	for (const [c, a] of branches) {
		pts.push(at(pts[c]!, a, 70));
		pairs.push(c, pts.length - 1);
	}
	return skel(pts, pairs);
}

const BUTANE_S = branched(4, []);
const ISO_S = skel(
	[[0, 0], at([0, 0], 90, 70), at([0, 0], 210, 70), at([0, 0], 330, 70)],
	[0, 1, 0, 2, 0, 3]
);
const PENT2 = branched(4, [[1, 90]]);
const NEO = skel(
	[
		[0, 0],
		[70, 0],
		[0, -70],
		[-70, 0],
		[0, 70]
	],
	[0, 1, 0, 2, 0, 3, 0, 4]
);

// ── ball models (step 1) ───────────────────────────────────────────────────
function butaneBall(): MoleculeSpec {
	const a: A[] = [0, 1, 2, 3].map((i): A => ['C', zig(i, 4, 60), i ? i - 1 : undefined]);
	const ang = [
		[150, 210, 270],
		[60, 120],
		[240, 300],
		[30, 90, 330]
	];
	ang.forEach((as, c) => hs(a, c, as, 40));
	return build(a);
}
function isoBall(): MoleculeSpec {
	const a: A[] = [['C', [0, 0]]];
	for (const d of [90, 210, 330]) a.push(['C', at([0, 0], d, 60), 0]);
	hs(a, 0, [270], 40);
	[90, 210, 330].forEach((d, k) => hs(a, k + 1, [d - 60, d, d + 60], 40));
	return build(a);
}

// ── displayed formulas ─────────────────────────────────────────────────────
function butaneD(): MoleculeSpec {
	const a: A[] = [0, 1, 2, 3].map((i): A => ['C', [(i - 1.5) * 70, 0], i ? i - 1 : undefined]);
	hs(a, 0, [90, 270, 180]);
	hs(a, 1, [90, 270]);
	hs(a, 2, [90, 270]);
	hs(a, 3, [90, 270, 0]);
	return build(a);
}
function isoD(): MoleculeSpec {
	const a: A[] = [
		['C', [0, -40]],
		['C', [-70, -40], 0],
		['C', [70, -40], 0],
		['C', [0, 30], 0]
	];
	hs(a, 0, [90]);
	hs(a, 1, [90, 270, 180]);
	hs(a, 2, [90, 270, 0]);
	hs(a, 3, [270, 225, 315]);
	return build(a);
}
function propan1ol(): MoleculeSpec {
	const a: A[] = [
		['C', [-90, 0]],
		['C', [-20, 0], 0],
		['C', [50, 0], 1],
		['O', [120, 0], 2]
	];
	a.push(['H', at([120, 0], 300, 50), 3]);
	hs(a, 0, [90, 270, 180]);
	hs(a, 1, [90, 270]);
	hs(a, 2, [90, 270]);
	return build(a);
}
function propan2ol(): MoleculeSpec {
	const a: A[] = [
		['C', [-70, -25]],
		['C', [0, -25], 0],
		['C', [70, -25], 1],
		['O', [0, 41], 1],
		['H', [0, 91], 3]
	];
	hs(a, 0, [90, 270, 180]);
	hs(a, 1, [90]);
	hs(a, 2, [90, 270, 0]);
	return build(a);
}
function ethanolD(): MoleculeSpec {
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
function etherD(): MoleculeSpec {
	const a: A[] = [
		['C', [-70, 0]],
		['O', [0, 0], 0],
		['C', [70, 0], 1]
	];
	hs(a, 0, [90, 270, 180]);
	hs(a, 2, [90, 270, 0]);
	return build(a);
}

// ── step 2: chain or branched ──────────────────────────────────────────────
function joinScene(branchedForm: boolean) {
	const entities: Entities = {
		[branchedForm ? 'branchM' : 'chainM']: molecule(300, 200, branchedForm ? isoD() : butaneD(), {
			mode: 'letters'
		}),
		name: text(300, 330, branchedForm ? '2-methylpropane' : 'butane', { size: 24 }),
		card: panel(
			520,
			120,
			250,
			[
				'carbon: 4',
				'hydrogen: 10',
				'formula: $\\ce{C4H10}$',
				branchedForm ? 'chain of 3 + a branch' : 'chain of 4'
			],
			{ title: 'Count the atoms', size: 17, highlight: 3 }
		)
	};
	return {
		scene: { entities },
		metrics: { f: '$\\ce{C4H10}$', iso: 2, bp: branchedForm ? '−12 °C' : '−0.5 °C' }
	};
}

// ── step 3: C5H12 ──────────────────────────────────────────────────────────
function pentScene(revealed: boolean) {
	const out: Entities = {
		p1: molecule(140, 170, branched(5, []), { mode: 'skeletal', spread: 0.9 }),
		p1N: text(140, 270, 'pentane', { size: 18 })
	};
	if (revealed) {
		out.p2 = molecule(400, 180, PENT2, { mode: 'skeletal', spread: 0.9 });
		out.p2N = text(400, 270, '2-methylbutane', { size: 18 });
		out.p3 = molecule(660, 170, NEO, { mode: 'skeletal', spread: 0.8 });
		out.p3N = text(660, 270, '2,2-dimethylpropane', { size: 18 });
		['36 °C', '28 °C', '10 °C'].forEach((b, i) => {
			out[`b${i}`] = text(140 + 260 * i, 300, b, { size: 17, tone: 'muted' });
		});
	} else {
		out.q2 = text(400, 170, '?', { size: 48, tone: 'unknown' });
		out.q3 = text(660, 170, '?', { size: 48, tone: 'unknown' });
	}
	return {
		scene: { entities: out },
		metrics: revealed
			? { f: '$\\ce{C5H12}$', iso: 3, bp: '36, 28, 10 °C' }
			: { f: '$\\ce{C5H12}$', iso: '?', bp: '36 °C' }
	};
}

// ── step 4: bending pentane ────────────────────────────────────────────────
const STRAIGHT = [30, -30, 30, -30];
const ARCH = [100, 35, -35, -100];
function bentPentane(t: number): XY[] {
	const pts: XY[] = [[0, 0]];
	STRAIGHT.forEach((s, k) => pts.push(at(pts[k]!, s + (ARCH[k]! - s) * t, 70)));
	const mx = pts.reduce((a, p) => a + p[0], 0) / pts.length;
	const my = pts.reduce((a, p) => a + p[1], 0) / pts.length;
	return pts.map(([x, y]) => [x - mx, y - my]);
}

function bendScene(t: number) {
	const S = 1.3;
	const cx = 290;
	const cy = 240;
	const pts = bentPentane(t);
	const entities: Entities = {
		p1: molecule(cx, cy, skel(pts, chainPairs(5)), { mode: 'skeletal', spread: S })
	};
	pts.forEach((p, i) => {
		// Push each number away from the chain: opposite its neighbours.
		const nb = [pts[i - 1], pts[i + 1]].filter((q): q is XY => !!q);
		let vx = 0;
		let vy = 0;
		for (const q of nb) {
			const d = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1;
			vx -= (q[0] - p[0]) / d;
			vy -= (q[1] - p[1]) / d;
		}
		const len = Math.hypot(vx, vy) || 1;
		entities[`n${i}`] = text(
			cx + p[0] * S + (vx / len) * 26,
			cy + p[1] * S + (vy / len) * 26,
			String(i + 1),
			{
				size: 18,
				tone: 'accent'
			}
		);
	});
	entities.card = panel(
		520,
		110,
		250,
		['bonds: 1–2, 2–3, 3–4, 4–5', 'no bond made or broken', 'longest chain: 5'],
		{ title: 'Still pentane', size: 17, highlight: 1 }
	);
	return { scene: { entities }, metrics: { f: '$\\ce{C5H12}$', iso: 1, bp: '36 °C' } };
}

// ── step 5: three kinds ────────────────────────────────────────────────────
type Kind = 'chain' | 'position' | 'group';
const KINDS: Record<
	Kind,
	{
		pair: [() => MoleculeSpec, () => MoleculeSpec];
		names: [string, string];
		f: string;
		cap: string;
		bp: string;
	}
> = {
	chain: {
		pair: [butaneD, isoD],
		names: ['butane', '2-methylpropane'],
		f: '$\\ce{C4H10}$',
		cap: 'the carbon chain is branched differently',
		bp: '−0.5 °C, −12 °C'
	},
	position: {
		pair: [propan1ol, propan2ol],
		names: ['propan-1-ol', 'propan-2-ol'],
		f: '$\\ce{C3H8O}$',
		cap: 'the same group in a different place',
		bp: '97 °C, 83 °C'
	},
	group: {
		pair: [ethanolD, etherD],
		names: ['ethanol', 'methoxymethane'],
		f: '$\\ce{C2H6O}$',
		cap: 'different families: an alcohol and an ether',
		bp: '78 °C, −24 °C'
	}
};

function kindScene(k: Kind) {
	const d = KINDS[k];
	return {
		scene: {
			entities: {
				both: text(400, 60, `both ${d.f}`, { size: 24 }),
				[`${k}A`]: molecule(210, 200, d.pair[0](), { mode: 'letters' }),
				[`${k}B`]: molecule(570, 200, d.pair[1](), { mode: 'letters' }),
				nA: text(210, 320, d.names[0], { size: 20 }),
				nB: text(570, 320, d.names[1], { size: 20 }),
				cap: text(400, 385, d.cap, { size: 18, tone: 'muted' })
			}
		},
		metrics: { f: d.f, iso: 2, bp: d.bp }
	};
}

// ── step 6: boiling-point bars ─────────────────────────────────────────────
function barsScene(): Entities {
	const out: Entities = {
		p1: molecule(150, 100, branched(5, []), { mode: 'skeletal', spread: 0.8 }),
		p2: molecule(400, 105, PENT2, { mode: 'skeletal', spread: 0.8 }),
		p3: molecule(650, 95, NEO, { mode: 'skeletal', spread: 0.7 }),
		base: rect(80, 399, 640, 2, { tone: 'muted', fill: 1 })
	};
	const names = ['pentane', '2-methylbutane', '2,2-dimethylpropane'];
	[36, 28, 10].forEach((b, i) => {
		const x = 150 + 250 * i;
		out[`p${i + 1}N`] = text(x, 175, names[i]!, { size: 17 });
		out[`bar${i}`] = rect(x - 40, 400 - 5 * b, 80, 5 * b, { tone: 'accent', fill: 0.5 });
		out[`bv${i}`] = text(x, 400 - 5 * b - 16, `${b} °C`, { size: 18 });
	});
	return out;
}

// ── step 7: hexanes ────────────────────────────────────────────────────────
const HEX: Record<number, [MoleculeSpec, string, string][]> = {
	6: [[branched(6, []), 'hexane', '69 °C']],
	5: [
		[branched(5, [[1, 90]]), '2-methylpentane', '60 °C'],
		[branched(5, [[2, 270]]), '3-methylpentane', '63 °C']
	],
	4: [
		[
			branched(4, [
				[1, 50],
				[1, 130]
			]),
			'2,2-dimethylbutane',
			'50 °C'
		],
		[
			branched(4, [
				[1, 90],
				[2, 270]
			]),
			'2,3-dimethylbutane',
			'58 °C'
		]
	]
};

function hexScene(n: number) {
	const list = HEX[n]!;
	const xs = list.length === 1 ? [280] : [150, 420];
	const entities: Entities = {};
	list.forEach(([spec, name, bp], i) => {
		const id = `h${name.replace(/[^a-z0-9]/g, '')}`;
		entities[id] = molecule(xs[i]!, 200, spec, { mode: 'skeletal', spread: 0.9 });
		entities[`${id}N`] = text(xs[i]!, 300, name, { size: 18 });
		entities[`${id}B`] = text(xs[i]!, 328, bp, { size: 16, tone: 'muted' });
	});
	entities.card = panel(
		575,
		110,
		195,
		['6: hexane', '5: two isomers', '4: two isomers', '3: none', 'total: 5'],
		{ title: 'Longest chain', size: 17, highlight: 6 - n }
	);
	return {
		scene: { entities },
		metrics: {
			f: '$\\ce{C6H14}$',
			iso: list.length,
			bp: list.map((l) => l[2].replace(' °C', '')).join(', ') + ' °C'
		}
	};
}

const RULES = [
	'Same molecular formula, different structure',
	'Decided by which atoms are bonded',
	'Bending or turning: same molecule',
	'Kinds: chain, position, functional group',
	'More branching: lower boiling point'
];

const lesson: LessonInput = {
	id: 'structural-isomers',
	title: 'Same formula, different molecule',
	summary:
		'Butane and isobutane are both C4H10, yet one boils at −0.5 °C and the other at −12 °C. Meet isomers, and learn to find every one without counting any twice.',
	level: 'intermediate',
	minutes: 9,
	version: 1,
	requires: ['naming-organic-compounds'],
	metrics: [
		{ key: 'f', label: 'Formula' },
		{ key: 'iso', label: 'Isomers' },
		{ key: 'bp', label: 'Boils at' }
	],
	goals: [
		{
			text: 'Explain what structural isomers are, using butane and 2-methylpropane',
			step: 2
		},
		{ text: 'Find all the isomers of $\\ce{C5H12}$', step: 3 },
		{ text: 'Show that a bent or turned chain is the same molecule, not a new isomer', step: 4 },
		{ text: 'Tell chain, position and functional group isomers apart', step: 5 },
		{
			text: 'Explain why branched isomers boil lower, and list the isomers of $\\ce{C6H14}$ in an orderly way',
			step: 7
		}
	],
	steps: [
		{
			short: 'Two gases, one formula',
			chapter: 'problem',
			title: 'Same formula, different boiling points',
			body: [
				'Your LPG cylinder holds two gases with exactly the same formula, $\\ce{C4H10}$: 4 carbon atoms and 10 hydrogen atoms each. Butane boils at −0.5 °C. Its partner, 2-methylpropane (isobutane), boils at −12 °C.',
				'If they are made of the same atoms, <b>how can they be different substances?</b>'
			],
			callout: {
				kind: 'concept',
				text: 'Boiling points here are at normal air pressure (1 atm). Both are gases at room temperature; under pressure in the cylinder they are liquid.'
			},
			changes: [
				'+ butane and 2-methylpropane as ball-and-stick models',
				'+ their formulas and boiling points'
			],
			metrics: { f: '$\\ce{C4H10}$', iso: '?', bp: '−0.5 °C, −12 °C' },
			scene: {
				entities: {
					bu: molecule(210, 190, butaneBall(), { mode: 'ball', r: 16, spread: 1.2 }),
					ib: molecule(580, 185, isoBall(), { mode: 'ball', r: 16, spread: 1.2 }),
					q: text(395, 190, '?', { size: 48, tone: 'unknown' }),
					buN: text(210, 300, 'butane', { size: 20 }),
					ibN: text(580, 300, '2-methylpropane', { size: 20 }),
					buF: text(210, 332, '$\\ce{C4H10}$', { size: 20 }),
					ibF: text(580, 332, '$\\ce{C4H10}$', { size: 20 }),
					buB: text(210, 362, 'boils at −0.5 °C', { size: 17, tone: 'muted' }),
					ibB: text(580, 362, 'boils at −12 °C', { size: 17, tone: 'muted' })
				}
			}
		},
		{
			short: 'Joined differently',
			chapter: 'explore',
			title: 'Same atoms, joined differently',
			body: [
				'Switch between the two. Count the atoms: both have 4 carbons and 10 hydrogens. What differs is <b>which atom is joined to which</b>. In butane the 4 carbons form one chain; in 2-methylpropane, 3 form a chain and the fourth is a branch.',
				'Molecules with the same molecular formula but different structures are <b>isomers</b>. When the atoms are joined in a different order, they are <b>structural isomers</b>.'
			],
			callout: {
				kind: 'insight',
				text: 'A molecular formula is only a count of atoms. A displayed or skeletal formula is what tells you the molecule.'
			},
			changes: [
				'− the ball models',
				'+ one displayed formula',
				'+ atom-count card',
				'+ a switch: chain or branched'
			],
			metrics: joinScene(false).metrics,
			interact: {
				kind: 'toggle',
				key: 'mol',
				label: 'Molecule',
				value: 'chain',
				options: [
					{ value: 'chain', label: 'butane' },
					{ value: 'branched', label: '2-methylpropane' }
				]
			},
			scene: joinScene(false).scene,
			live: (v) => joinScene(String(v.mol) === 'branched')
		},
		{
			short: 'Five carbons',
			chapter: 'predict',
			title: 'How many isomers does C₅H₁₂ have?',
			body: [
				'Now try 5 carbons and 12 hydrogens. Pentane is a straight chain of 5. How many different molecules can you build from $\\ce{C5H12}$, counting pentane? Try branches in different places, and name each one to check for repeats.'
			],
			revealBody: [
				'<b>3.</b> A chain of 5: pentane. A chain of 4 with a methyl on carbon 2: 2-methylbutane. A chain of 3 with two methyls on carbon 2: 2,2-dimethylpropane.',
				'A methyl on carbon 3 of butane is the same as on carbon 2, counted from the other end. So there is no fourth.'
			],
			callout: {
				kind: 'concept',
				text: 'The number grows fast: 5 isomers for 6 carbons, 9 for 7, and 75 for 10. That is one reason there are so many carbon compounds.'
			},
			changes: [
				'− the displayed formula and card',
				'+ pentane and two empty slots',
				'~ (after you answer) the other two isomers appear'
			],
			metrics: pentScene(false).metrics,
			predict: {
				question: 'How many structural isomers does $\\ce{C5H12}$ have?',
				choices: [
					{ text: '2', hint: 'There’s one more: put two methyl branches on the same carbon.' },
					{ text: '3', correct: true },
					{
						text: '4',
						hint: 'Two of your drawings are the same molecule. Name each one; a repeat gets the same name.'
					},
					{
						text: '5',
						hint: 'Bending the chain doesn’t make a new molecule. Name each drawing and cross out repeats.'
					}
				]
			},
			scene: pentScene(false).scene,
			live: ({ revealed }) => (revealed ? pentScene(true) : {})
		},
		{
			short: 'Bending isn’t new',
			chapter: 'prove',
			title: 'A bent chain is the same molecule',
			body: [
				'Drag the slider to bend the chain. However you curl it, carbon 1 is joined to 2, 2 to 3, 3 to 4 and 4 to 5. No bond is made or broken, so it is <b>the same molecule</b>: pentane.',
				'That is what decides whether two drawings are isomers: <b>which atoms are bonded to which</b>, not how the drawing looks. A real pentane molecule flexes like this all the time, because single bonds can turn.'
			],
			callout: {
				kind: 'warn',
				text: 'Don’t count a chain drawn bent, or turned over, as a new isomer. Find its longest chain and name it: two drawings with the same name are the same molecule.'
			},
			changes: [
				'− the other two isomers',
				'~ pentane grows and is numbered',
				'+ a slider that bends the chain',
				'+ “still pentane” card'
			],
			metrics: bendScene(0).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 't', label: 'Bend the chain', min: 0, max: 1, step: 0.25, value: 0 }]
			},
			scene: bendScene(0).scene,
			live: (v) => bendScene(Math.max(0, Math.min(1, Number(v.t) || 0)))
		},
		{
			short: 'Three kinds',
			chapter: 'explore',
			title: 'Three ways to be an isomer',
			body: [
				'Switch between three kinds of structural isomer. <b>Chain isomers</b> have different carbon skeletons. <b>Position isomers</b> have the same group on a different carbon: the –OH of propan-1-ol is on an end carbon, that of propan-2-ol on the middle one.',
				'<b>Functional group isomers</b> are in different families. Ethanol has –OH; methoxymethane has an O between two carbons. Same atoms, yet they react quite differently.'
			],
			callout: {
				kind: 'concept',
				text: 'Methoxymethane is an ether. It boils at −24 °C, while ethanol boils at 78 °C, because only ethanol’s –OH lets its molecules hold on to each other strongly.'
			},
			changes: [
				'− pentane and card',
				'+ a pair of isomers side by side',
				'+ a switch between three kinds'
			],
			metrics: kindScene('chain').metrics,
			interact: {
				kind: 'toggle',
				key: 'kind',
				label: 'Kind',
				value: 'chain',
				options: [
					{ value: 'chain', label: 'Chain' },
					{ value: 'position', label: 'Position' },
					{ value: 'group', label: 'Functional group' }
				]
			},
			scene: kindScene('chain').scene,
			live: (v) => {
				const k = String(v.kind);
				return kindScene(k === 'position' || k === 'group' ? k : 'chain');
			}
		},
		{
			short: 'Branches boil lower',
			chapter: 'insight',
			title: 'Why branched isomers boil lower',
			body: [
				'All three are $\\ce{C5H12}$, with the same mass. Yet the more branched the molecule, the <b>lower it boils</b>: 36 °C, 28 °C, 10 °C.',
				'Boiling means pulling molecules apart from each other. Long chains lie side by side and touch along their whole length, so they hold on more. A compact, ball-shaped molecule touches its neighbours at only a few points, so it lets go more easily.'
			],
			callout: {
				kind: 'tip',
				text: 'The pulls between molecules get their own lesson later. For now: more surface in contact, more pull, higher boiling point.'
			},
			changes: ['− the pair of isomers', '+ the three pentane isomers', '+ boiling-point bars'],
			metrics: { f: '$\\ce{C5H12}$', iso: 3, bp: '36, 28, 10 °C' },
			scene: { entities: barsScene() }
		},
		{
			short: 'Finding them all',
			chapter: 'technique',
			title: 'All five isomers of C₆H₁₄',
			body: [
				'To find every isomer without repeats, work down by the length of the longest chain. Slide from 6 to 4. A chain of 6 gives hexane. A chain of 5 leaves one methyl, on carbon 2 or carbon 3.',
				'A chain of 4 leaves two methyls: both on carbon 2, or one on carbon 2 and one on carbon 3. A chain of 3 can’t work, because any branch would make a longer chain. <b>Total: 5.</b>'
			],
			callout: {
				kind: 'tip',
				text: 'Name every isomer you draw. If two drawings get the same name, cross one out.'
			},
			changes: [
				'− the bars and pentanes',
				'+ the isomers for one chain length',
				'+ “longest chain” card',
				'+ a chain-length slider'
			],
			metrics: hexScene(6).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'n', label: 'Longest chain', min: 4, max: 6, step: 1, value: 6 }]
			},
			scene: hexScene(6).scene,
			live: (v) => hexScene(Math.max(4, Math.min(6, Math.round(Number(v.n) || 6))))
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Structural isomers</b> have the same molecular formula but their atoms are joined in a different order.</li><li>What counts is <b>which atoms are bonded to which</b>; a chain drawn bent or turned round is the same molecule. Name each drawing to spot repeats.</li><li>Three kinds: <b>chain</b> (butane, 2-methylpropane), <b>position</b> (propan-1-ol, propan-2-ol) and <b>functional group</b> (ethanol, methoxymethane).</li><li>Isomers are different substances: more branching means less contact between molecules and a lower boiling point.</li><li>To find them all, work down by the longest chain: $\\ce{C5H12}$ has 3 isomers, $\\ce{C6H14}$ has 5.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: molecules with the same bonds in the same order that still differ, because their atoms point different ways in space.'
			},
			changes: [
				'− the hexane isomers and card',
				'+ butane and 2-methylpropane, small',
				'+ recap card'
			],
			metrics: { f: '$\\ce{C4H10}$', iso: 2, bp: '−0.5 °C, −12 °C' },
			scene: {
				entities: {
					bk: molecule(160, 130, BUTANE_S, { mode: 'skeletal' }),
					bkN: text(160, 180, 'butane', { size: 17, tone: 'muted' }),
					f: text(160, 235, '$\\ce{C4H10}$', { size: 22 }),
					ik: molecule(160, 315, ISO_S, { mode: 'skeletal', spread: 0.8 }),
					ikN: text(160, 390, '2-methylpropane', { size: 17, tone: 'muted' }),
					rules: panel(330, 70, 440, RULES, { title: 'Isomers', size: 17 })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Which pair are structural isomers of each other?',
			choices: [
				{ text: 'butane and propane' },
				{ text: 'pentane drawn straight and pentane drawn bent' },
				{ text: 'propan-1-ol and propan-2-ol', correct: true },
				{ text: 'ethanol and ethanoic acid' }
			],
			explain:
				'Both are $\\ce{C3H8O}$, with the –OH on different carbons. Butane and propane have different formulas, and a bent pentane is still pentane.'
		},
		{
			kind: 'choice',
			question: 'Which isomer of $\\ce{C6H14}$ has the highest boiling point?',
			choices: [
				{ text: 'hexane', correct: true },
				{ text: '2-methylpentane' },
				{ text: '2,3-dimethylbutane' },
				{ text: '2,2-dimethylbutane' }
			],
			explain:
				'The straight chain touches its neighbours along its whole length, so it holds on most and boils highest (69 °C).'
		},
		{
			kind: 'number',
			question:
				'Chloropropane, $\\ce{C3H7Cl}$, has a chain of 3 carbons with one Cl. How many structural isomers does it have?',
			answer: 2,
			unit: 'isomers',
			explain:
				'The Cl can be on an end carbon (1-chloropropane) or the middle one (2-chloropropane). Carbon 3 is the same as carbon 1, counted from the other end.'
		}
	]
};

export default lesson;
