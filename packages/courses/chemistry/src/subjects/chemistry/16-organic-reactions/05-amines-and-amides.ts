import type { Entity } from '@dfs/engine';
import { glass, molecule, phColor, phScale, type MoleculeSpec } from '@dfs/kit-chem-2d';
import { arc, circle, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/16-organic-reactions/05-amines-and-amides.md
 * Amines: N in the middle, groups left, right and below, lone pair above.
 * A methyl group is a hidden atom part-way along its bond plus a separate
 * "CH₃" text, so the bond doesn't run under the label. Curly arrows are
 * `arc`s with arrowheads (as in nucleophilic-addition).
 *
 * Numbers: pH of 0.1 mol/dm³ from x²/(0.1 − x) = Kb: ammonia (1.8 × 10⁻⁵)
 * 11.1, methylamine (4.4 × 10⁻⁴) 11.8, dimethylamine (5.4 × 10⁻⁴) 11.9,
 * trimethylamine (6.3 × 10⁻⁵) 11.4. N-methylethanamide C₃H₇NO = 73.0.
 */

type Entities = Record<string, Entity>;
type Atom = [string, number, number];
type Bond = [number, number, number];

const S = 0.866;

function spec(atoms: Atom[], bonds: Bond[], l: number): MoleculeSpec {
	return {
		els: atoms.map((a) => a[0]),
		xy: atoms.flatMap(([, x, y]) => [x * l, y * l]),
		bonds: bonds.flat()
	};
}
const ring = (n: number, map: Partial<Record<number, string>>) =>
	Array.from({ length: n }, (_, i) => map[i] ?? '');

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

// ── Amines ─────────────────────────────────────────────────────────────────
type Group = 'H' | 'CH3';
const DIRS: [number, number][] = [
	[-1, 0],
	[1, 0],
	[0, 1]
];

/** N at (cx, cy) with groups left, right, below; lone pair up. */
function amine(id: string, cx: number, cy: number, groups: Group[], L = 55): Entities {
	const els = ['N'];
	const labels = ['N'];
	const xy = [0, 0];
	const bonds: number[] = [];
	const out: Entities = {};
	groups.forEach((g, i) => {
		const [dx, dy] = DIRS[i]!;
		const k = g === 'H' ? 1 : 0.62;
		els.push(g === 'H' ? 'H' : 'C');
		labels.push(g === 'H' ? 'H' : '');
		xy.push(dx * k * L, dy * k * L);
		bonds.push(0, i + 1, 1);
		if (g === 'CH3')
			out[`${id}M${i}`] = text(cx + dx * (k * L + 26), cy + dy * (k * L + 18), 'CH₃', { size: 20 });
	});
	out[id] = molecule(
		cx,
		cy,
		{ els, xy, bonds },
		{
			mode: 'letters',
			atomLabels: labels,
			atomTones: ['blue'],
			lonePairs: [0, 90]
		}
	);
	return out;
}

const AMINES = {
	ammonia: { g: ['H', 'H', 'H'], f: '$\\ce{NH3}$', cls: 'ammonia', bp: '−33', ph: '11.1' },
	methylamine: {
		g: ['H', 'H', 'CH3'],
		f: '$\\ce{CH3NH2}$',
		cls: 'primary',
		bp: '−6',
		ph: '11.8'
	},
	dimethylamine: {
		g: ['CH3', 'H', 'CH3'],
		f: '$\\ce{(CH3)2NH}$',
		cls: 'secondary',
		bp: '7',
		ph: '11.9'
	},
	trimethylamine: {
		g: ['CH3', 'CH3', 'CH3'],
		f: '$\\ce{(CH3)3N}$',
		cls: 'tertiary',
		bp: '3',
		ph: '11.4'
	}
} as const;
type AmineName = keyof typeof AMINES;

function amineScene(name: AmineName) {
	const a = AMINES[name];
	return {
		scene: {
			entities: {
				...amine(`am-${name}`, 240, 200, [...a.g]),
				amName: text(240, 320, name, { size: 22 }),
				facts: panel(
					470,
					100,
					300,
					[
						name,
						`formula: ${a.f}`,
						`type: ${a.cls === 'ammonia' ? 'not an amine' : `${a.cls} amine`}`,
						`boils at ${a.bp} °C`,
						`pH (0.1 mol/dm³): ${a.ph}`
					],
					{ title: 'Amines', size: 17, highlight: 2 }
				)
			}
		},
		metrics: { cls: a.cls === 'ammonia' ? '–' : a.cls, lp: 'free', ph: '?' }
	};
}

// ── Step 3: indicator ──────────────────────────────────────────────────────
function indicatorScene(revealed: boolean): Entities {
	return {
		...amine('meth', 230, 110, ['H', 'H', 'CH3']),
		beaker: glass('beaker', 230, 370, {
			w: 130,
			h: 120,
			fill: 0.65,
			liquid: revealed ? phColor(11.8) : '#9aa0a8',
			liquidAlpha: 0.7
		}),
		beakerL: text(230, 398, '0.1 mol/dm³ methylamine + universal indicator', { size: 15 }),
		scale: phScale(420, 220, 360, {
			captions: ['acid', 'neutral', 'alkali'],
			...(revealed ? { value: 11.8, valueLabel: '11.8' } : {})
		})
	};
}

// ── Step 4: lone pair takes H⁺ ─────────────────────────────────────────────
function baseScene(): Entities {
	return {
		...amine('meth', 230, 290, ['H', 'H', 'CH3']),
		water: molecule(
			230,
			215,
			{ els: ['H', 'O', 'H'], xy: [0, 0, 0, -50, 40, -76], bonds: [0, 1, 1, 1, 2, 1] },
			{ mode: 'letters', lonePairs: [1, 180, 1, 120] }
		),
		bArrow1: curly(238, 268, 238, 228, 12),
		bArrow2: curly(223, 196, 214, 172, -8),
		bases: panel(
			400,
			80,
			375,
			[
				'$\\ce{CH3NH2 + H2O <=> CH3NH3+ + OH-}$',
				'the $\\ce{OH-}$ makes it alkaline',
				'$\\ce{CH3NH2 + HCl -> CH3NH3+Cl-}$',
				'lemon: $\\ce{(CH3)3N + H+ -> (CH3)3NH+}$'
			],
			{ title: 'Amines are bases', size: 17, highlight: 3 }
		)
	};
}

// ── Step 5: making an amide ────────────────────────────────────────────────
const ACID: [Atom[], Bond[]] = [
	[
		['C', 0, 0],
		['O', 0.5, -S],
		['O', 0.5, S],
		['H', 1.45, S],
		['C', -1, 0],
		['H', -2, 0],
		['H', -1, -1],
		['H', -1, 1]
	],
	[
		[0, 1, 2],
		[0, 2, 1],
		[2, 3, 1],
		[0, 4, 1],
		[4, 5, 1],
		[4, 6, 1],
		[4, 7, 1]
	]
];
const METHYLAMINE: [Atom[], Bond[]] = [
	[
		['H', 0, 0],
		['N', 1, 0],
		['H', 1, -1],
		['C', 2, 0],
		['H', 2, -1],
		['H', 2, 1],
		['H', 3, 0]
	],
	[
		[0, 1, 1],
		[1, 2, 1],
		[1, 3, 1],
		[3, 4, 1],
		[3, 5, 1],
		[3, 6, 1]
	]
];
const AMIDE: [Atom[], Bond[]] = [
	[
		['C', 0, 0],
		['O', 0.5, -S],
		['N', 0.5, S],
		['H', 0.5, S + 1],
		['C', 1.5, S],
		['H', 1.5, S - 1],
		['H', 1.5, S + 1],
		['H', 2.5, S],
		['C', -1, 0],
		['H', -2, 0],
		['H', -1, -1],
		['H', -1, 1]
	],
	[
		[0, 1, 2],
		[0, 2, 1],
		[2, 3, 1],
		[2, 4, 1],
		[4, 5, 1],
		[4, 6, 1],
		[4, 7, 1],
		[0, 8, 1],
		[8, 9, 1],
		[8, 10, 1],
		[8, 11, 1]
	]
];
const ETHANAMIDE: [Atom[], Bond[]] = [
	[
		['C', 0, 0],
		['O', 0.5, -S],
		['N', 0.5, S],
		['H', 1.45, S],
		['H', 0.5, S + 1],
		['C', -1, 0],
		['H', -2, 0],
		['H', -1, -1],
		['H', -1, 1]
	],
	[
		[0, 1, 2],
		[0, 2, 1],
		[2, 3, 1],
		[2, 4, 1],
		[0, 5, 1],
		[5, 6, 1],
		[5, 7, 1],
		[5, 8, 1]
	]
];

function amideFormation(): Entities {
	const L = 42;
	return {
		acid: molecule(200, 100, spec(ACID[0], ACID[1], L), { mode: 'letters' }),
		plus1: text(290, 112, '+', { size: 26 }),
		amineR: molecule(330, 100 + S * L, spec(METHYLAMINE[0], METHYLAMINE[1], L), {
			mode: 'letters',
			lonePairs: [1, 270]
		}),
		react: segment(300, 175, 300, 230, { width: 2.5, arrow: 'end' }),
		reactL: text(318, 203, 'heat', { size: 16, anchor: 'start', tone: 'muted' }),
		amide: molecule(200, 290, spec(AMIDE[0], AMIDE[1], L), {
			mode: 'letters',
			atomTones: ring(12, { 0: 'accent', 1: 'accent', 2: 'accent' })
		}),
		plus2: text(370, 312, '+', { size: 26 }),
		water: molecule(440, 305, 'water', { mode: 'letters', spread: 0.8 }),
		amideL: text(200, 395, 'N-methylethanamide', { size: 16, tone: 'muted' }),
		eq: text(560, 395, '$\\ce{CH3COOH + CH3NH2 -> CH3CONHCH3 + H2O}$', { size: 16 })
	};
}

// ── Step 6: is the amide basic? ────────────────────────────────────────────
function amideScene(revealed: boolean): Entities {
	const L = 55;
	const out: Entities = {
		ethanamide: molecule(230, 150, spec(ETHANAMIDE[0], ETHANAMIDE[1], L), {
			mode: 'letters',
			atomTones: ring(9, { 2: 'blue' }),
			lonePairs: [2, 200]
		}),
		beaker2: glass('beaker', 230, 395, {
			w: 110,
			h: 100,
			fill: 0.65,
			liquid: revealed ? phColor(7) : '#9aa0a8',
			liquidAlpha: 0.7
		}),
		beaker2L: text(230, 418, '0.1 mol/dm³ ethanamide + indicator', { size: 15 }),
		cmp1: text(590, 140, 'methylamine: pH 11.8', { size: 19 }),
		cmp2: text(590, 180, revealed ? 'ethanamide: about pH 7' : 'ethanamide: pH ?', {
			size: 19,
			tone: revealed ? 'result' : 'unknown'
		})
	};
	if (revealed) {
		// Lone pair (left of N) into the C–N bond; C=O bond onto O.
		out.dArrow1 = curly(236, 204, 236, 175, 12);
		out.dArrow2 = curly(250, 118, 270, 98, -10);
		out.shared = text(590, 240, 'lone pair shared with C=O', { size: 17, tone: 'blue' });
	}
	return out;
}

// ── Step 7: a chain of amide links ─────────────────────────────────────────
function amideChain(): MoleculeSpec {
	const ZX = 39;
	const ZY = 22.5;
	const main = ['C', 'C', 'N', 'C', 'C', 'N', 'C', 'C', 'N', 'C'];
	const xy: number[] = [];
	const bonds: number[] = [];
	main.forEach((_, i) => {
		xy.push(i * ZX, i % 2 ? -ZY : 0);
		if (i > 0) bonds.push(i - 1, i, 1);
	});
	const els = [...main];
	for (const k of [1, 4, 7]) {
		els.push('O');
		xy.push(k * ZX, k % 2 ? -ZY - 45 : 45);
		bonds.push(k, els.length - 1, 2);
	}
	const cx = (9 * ZX) / 2;
	return { els, xy: xy.map((v, i) => (i % 2 ? v : v - cx)), bonds };
}

const CHAIN = amideChain();
const CHAIN_LABELS = CHAIN.els.map((e) => (e === 'N' ? 'NH' : e === 'C' ? '' : e));
const CHAIN_TONES = CHAIN.els.map((e) => (e === 'N' || e === 'O' ? 'accent' : ''));

const RECAP_RULES = [
	'Amine: NH₃ with C groups',
	'1°, 2°, 3°: one, two, three',
	'N lone pair takes H⁺: base',
	'Acid + amine → amide + water',
	'Amide: lone pair shared',
	'Amide links: proteins, nylon'
];

const lesson: LessonInput = {
	id: 'amines-and-amides',
	title: 'Amines and amides',
	summary:
		'Old fish smells because of an amine, and a squeeze of lemon makes the smell vanish. Amines are bases; join one to an acid and you get the amide link that holds proteins together.',
	level: 'advanced',
	minutes: 9,
	version: 1,
	requires: ['carboxylic-acids'],
	metrics: [
		{ key: 'cls', label: 'Type' },
		{ key: 'lp', label: 'Lone pair' },
		{ key: 'ph', label: 'pH' }
	],
	goals: [
		{
			text: 'Describe amines as ammonia with H replaced by carbon groups, and classify them',
			step: 2
		},
		{ text: 'Explain why amines are bases using the nitrogen lone pair', step: 4 },
		{ text: 'Write the formation of an amide from an acid and an amine', step: 5 },
		{ text: 'Explain why amides are not basic', step: 6 },
		{ text: 'Recognise the amide link in proteins and nylon, and its hydrolysis', step: 7 }
	],
	steps: [
		{
			short: 'Fish and lemon',
			chapter: 'problem',
			title: 'Why does lemon juice stop fish smelling?',
			body: [
				'Fresh fish hardly smells. After a day, bacteria turn some of its chemicals into <b>trimethylamine</b>, a gas with a strong fishy smell. Cooks in Kerala, Bengal and everywhere else squeeze lemon or add tamarind or curd, and the smell fades.',
				'Lemon juice has its own smell, but it is not hiding the fish. Something happens to the trimethylamine. <b>What does an acid do to it?</b>'
			],
			callout: {
				kind: 'concept',
				text: 'Trimethylamine contains nitrogen, like ammonia. Many smells of decay, and many medicines, contain nitrogen joined to carbon.'
			},
			changes: ['+ fish, smell and lemon', '+ the puzzle'],
			metrics: { cls: '?', lp: '?', ph: '?' },
			scene: {
				entities: {
					plate: rect(90, 300, 300, 14, { tone: 'muted', fill: 0.4 }),
					fish: polygon(
						[
							130, 245, 170, 212, 230, 200, 290, 208, 330, 230, 340, 245, 330, 260, 290, 282, 230,
							290, 170, 278
						],
						{ tone: 'blue', fill: 0.35 }
					),
					tail: polygon([135, 245, 95, 210, 95, 280], { tone: 'blue', fill: 0.35 }),
					eye: circle(305, 238, 5, { filled: true }),
					smell1: polygon([190, 180, 200, 165, 190, 150, 200, 135, 190, 120], {
						open: true,
						tone: 'muted'
					}),
					smell2: polygon([235, 175, 245, 160, 235, 145, 245, 130, 235, 115], {
						open: true,
						tone: 'muted'
					}),
					smell3: polygon([280, 180, 290, 165, 280, 150, 290, 135, 280, 120], {
						open: true,
						tone: 'muted'
					}),
					lemon: circle(440, 350, 28, { tone: 'accent', filled: true }),
					lemonL: text(440, 400, 'lemon', { size: 16 }),
					f1: text(600, 110, 'fresh fish: hardly any smell', { size: 18 }),
					f2: text(600, 150, 'a day old: a strong fishy smell', { size: 18 }),
					f3: text(600, 190, '+ lemon juice: the smell fades', { size: 18, tone: 'result' }),
					q: text(600, 290, '?', { size: 56, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Cousins of ammonia',
			chapter: 'explore',
			title: 'Amines: ammonia with carbon groups',
			body: [
				'Ammonia, $\\ce{NH3}$, is a nitrogen atom with three hydrogens and one <b>lone pair</b> of electrons. Replace a hydrogen with a carbon group and you get an <b>amine</b>.',
				'Switch between them. One carbon group on N makes a <b>primary</b> amine (methylamine), two make a <b>secondary</b> amine, three make a <b>tertiary</b> amine. Trimethylamine, the fish smell, is tertiary. Every one of them keeps the lone pair.'
			],
			callout: {
				kind: 'tip',
				text: 'Small amines smell like ammonia or fish. They boil at low temperatures, so even a little in old fish reaches your nose.'
			},
			changes: ['− the fish', '+ a nitrogen molecule you can switch', '+ its panel'],
			metrics: amineScene('methylamine').metrics,
			interact: {
				kind: 'toggle',
				key: 'am',
				label: 'Molecule',
				value: 'methylamine',
				options: [
					{ value: 'ammonia', label: 'ammonia' },
					{ value: 'methylamine', label: 'methylamine' },
					{ value: 'dimethylamine', label: 'dimethylamine' },
					{ value: 'trimethylamine', label: 'trimethylamine' }
				]
			},
			scene: amineScene('methylamine').scene,
			live: (v) => amineScene(String(v.am) as AmineName)
		},
		{
			short: 'Acid or alkali?',
			chapter: 'predict',
			title: 'What colour does indicator turn?',
			body: [
				'Methylamine has two N–H bonds. Dissolve some in water and add universal indicator. What colour do you see?'
			],
			revealBody: [
				'<b>Blue-purple: pH 11.8, alkaline.</b> Methylamine behaves like ammonia, not like an acid. It does not give away the H on its nitrogen. Instead it takes an $\\ce{H+}$ from water, leaving hydroxide ions behind.'
			],
			callout: {
				kind: 'warn',
				text: 'Having N–H bonds doesn’t make a molecule an acid. Amines are bases: the lone pair on nitrogen takes $\\ce{H+}$, it doesn’t give it away.'
			},
			changes: [
				'− the switchable molecule',
				'+ methylamine and a beaker with indicator',
				'+ pH scale',
				'~ (after you answer) the liquid turns blue-purple'
			],
			metrics: { cls: 'primary', lp: 'free', ph: '?' },
			predict: {
				question: 'Methylamine solution with universal indicator turns…',
				choices: [
					{
						text: 'red: acidic, it has N–H bonds to give away',
						hint: 'An N–H bond is far less polar than O–H in an acid, and the ion left behind would have nowhere to spread its charge. Think about the lone pair instead.'
					},
					{
						text: 'green: neutral',
						hint: 'Ammonia solution is alkaline. Methylamine has the same lone pair on nitrogen.'
					},
					{ text: 'blue-purple: alkaline', correct: true }
				]
			},
			scene: { entities: indicatorScene(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: indicatorScene(true) },
							metrics: { cls: 'primary', lp: 'free', ph: '11.8' }
						}
					: {}
		},
		{
			short: 'The lone pair',
			chapter: 'derive',
			title: 'The lone pair takes a proton',
			body: [
				'The nitrogen’s lone pair forms a bond to a hydrogen of a water molecule, and the O–H bond’s electrons stay on the oxygen. The amine becomes a positive ion, $\\ce{CH3NH3+}$, and an $\\ce{OH-}$ ion is left: the solution is alkaline. A base is a proton taker.',
				'With a stronger acid the reaction goes all the way and makes a <b>salt</b>. That solves the fish puzzle: the acid in lemon juice turns trimethylamine into an ion. Ions stay in the liquid instead of floating into the air, so <b>the smell fades</b>.'
			],
			callout: {
				kind: 'insight',
				text: 'Carbon groups push electrons towards the nitrogen, making its lone pair easier to share. Methylamine is about 24 times stronger as a base than ammonia ($K_b$ $4.4 \\times 10^{-4}$ against $1.8 \\times 10^{-5}$).'
			},
			changes: [
				'− beaker and scale',
				'+ methylamine meeting water, with curly arrows',
				'+ base equations'
			],
			metrics: { cls: 'primary', lp: 'free', ph: '11.8' },
			scene: { entities: baseScene() }
		},
		{
			short: 'Making an amide',
			chapter: 'derive',
			title: 'Acid + amine → amide + water',
			body: [
				'An amine’s nitrogen can join a carboxylic acid the way an alcohol’s oxygen did in esters. The acid loses OH, the amine loses an H from its nitrogen, and they leave as <b>water</b>. The product has a C=O joined to an N: the <b>amide</b> group, $\\ce{-CONH-}$.',
				'Count the atoms: 3 C, 9 H, 1 N and 2 O on each side. The product, N-methylethanamide, has Mr 73.0.'
			],
			callout: {
				kind: 'tip',
				text: 'Mixing the acid and amine at room temperature first makes a salt, which has to be heated strongly. Chemists use the faster ethanoyl chloride instead: $\\ce{CH3COCl + CH3NH2 -> CH3CONHCH3 + HCl}$.'
			},
			changes: [
				'− methylamine and water',
				'+ acid and amine',
				'+ the amide and water',
				'+ the equation'
			],
			metrics: { cls: 'amide', lp: '?', ph: '?' },
			scene: { entities: amideFormation() }
		},
		{
			short: 'Is an amide basic?',
			chapter: 'predict',
			title: 'Does the amide’s N take a proton too?',
			body: [
				'Ethanamide, $\\ce{CH3CONH2}$, has a nitrogen with a lone pair, like an amine. Dissolve some in water with universal indicator. Is it alkaline like methylamine?'
			],
			revealBody: [
				'<b>No: it is about neutral.</b> The amide nitrogen sits next to a C=O. Its lone pair is pulled into the C–N bond and towards the oxygen, so it is <b>shared</b> over N, C and O, in the same way as the charge was shared in the ethanoate ion. A shared lone pair is not free to grab an $\\ce{H+}$.'
			],
			callout: {
				kind: 'warn',
				text: 'Amines and amides both have nitrogen with N–H bonds, but only amines are bases. In an amide the C=O next door takes over the lone pair.'
			},
			changes: [
				'− the reaction',
				'+ ethanamide and a beaker with indicator',
				'~ (after you answer) the liquid turns green and curly arrows show the lone pair spreading'
			],
			metrics: { cls: 'amide', lp: '?', ph: '?' },
			predict: {
				question: 'A 0.1 mol/dm³ solution of ethanamide is…',
				choices: [
					{
						text: 'more alkaline than methylamine',
						hint: 'Nothing next to an amide’s N pushes electrons towards it. Look at what is next to the nitrogen.'
					},
					{
						text: 'about as alkaline as methylamine',
						hint: 'The lone pair is there, but its neighbour is a C=O. Think back to how the C=O shared the charge in the ethanoate ion.'
					},
					{ text: 'about neutral', correct: true }
				]
			},
			scene: { entities: amideScene(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: amideScene(true) },
							metrics: { cls: 'amide', lp: 'shared', ph: 'about 7' }
						}
					: {}
		},
		{
			short: 'Amides everywhere',
			chapter: 'insight',
			title: 'The link in proteins and nylon',
			body: [
				'The amide link is one of the most important bonds in living things. <b>Proteins</b> are long chains of amino acids joined by amide links, which biologists call peptide links. Nylon is made the same way, and so are many medicines, such as paracetamol.',
				'Amide links are strong. Boiling with acid or alkali, or the enzymes in your stomach and gut, split them again: <b>hydrolysis</b> turns an amide back into an acid and an amine. That is what digesting protein means.'
			],
			callout: {
				kind: 'insight',
				text: 'An amide link resists water much better than an ester link. That is one reason proteins can last in your body for days or years.'
			},
			changes: ['− ethanamide and beaker', '+ a chain of amide links', '+ where amides are found'],
			metrics: { cls: 'amide', lp: 'shared', ph: 'about 7' },
			scene: {
				entities: {
					chain: molecule(400, 110, CHAIN, {
						mode: 'skeletal',
						spread: 1.1,
						atomLabels: CHAIN_LABELS,
						atomTones: CHAIN_TONES
					}),
					chainL: text(400, 185, 'amide links in a chain', { size: 17, tone: 'muted' }),
					uses: panel(
						120,
						220,
						560,
						[
							'proteins: amino acids joined by amide (peptide) links',
							'nylon: a chain of amide links',
							'paracetamol: an amide',
							'hydrolysis: amide + water → acid + amine'
						],
						{ title: 'The amide link', size: 17, highlight: 3 }
					)
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Amines</b> are ammonia with H replaced by carbon groups: primary, secondary, tertiary.</li><li>The nitrogen’s <b>lone pair</b> takes $\\ce{H+}$, so amines are bases: 0.1 mol/dm³ methylamine has pH 11.8.</li><li>With acids they form salts, which is why lemon juice stops fish smelling.</li><li>Acid + amine → <b>amide</b> ($\\ce{-CONH-}$) + water; chemists often use an acyl chloride.</li><li>An amide’s lone pair is shared with the C=O, so amides are about neutral.</li><li>Amide links hold proteins and nylon together; hydrolysis splits them.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: benzene, a ring of six carbons where electrons are shared all the way round.'
			},
			changes: ['− the chain', '+ amine and amide side by side', '+ recap card'],
			metrics: { cls: 'amine or amide', lp: 'free or shared', ph: '11.8 or about 7' },
			scene: {
				entities: {
					...amine('meth', 200, 85, ['H', 'H', 'CH3'], 48),
					recAmL: text(200, 175, 'amine: lone pair free, a base', { size: 16 }),
					ethanamide: molecule(200, 255, spec(ETHANAMIDE[0], ETHANAMIDE[1], 45), {
						mode: 'letters',
						atomTones: ring(9, { 2: 'blue' }),
						lonePairs: [2, 200]
					}),
					recAdL: text(200, 380, 'amide: lone pair shared, neutral', { size: 16 }),
					rules: panel(420, 60, 355, RECAP_RULES, { title: 'Rules', size: 18 })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'What kind of amine is dimethylamine, $\\ce{(CH3)2NH}$?',
			choices: [
				{ text: 'primary' },
				{ text: 'secondary', correct: true },
				{ text: 'tertiary' },
				{ text: 'an amide' }
			],
			explain: 'Two carbon groups are joined to the nitrogen, so it is a secondary amine.'
		},
		{
			kind: 'choice',
			question: 'Why are amines bases?',
			choices: [
				{ text: 'They release $\\ce{H+}$ ions into water' },
				{ text: 'They contain $\\ce{OH-}$ groups' },
				{ text: 'Their carbon groups take protons' },
				{ text: 'The lone pair on nitrogen takes an $\\ce{H+}$', correct: true }
			],
			explain:
				'The nitrogen’s lone pair bonds to a proton from water, leaving $\\ce{OH-}$ ions: the solution is alkaline.'
		},
		{
			kind: 'choice',
			question:
				'N-methylethanamide, $\\ce{CH3CONHCH3}$, is hydrolysed. What two products form (before any salt forms)?',
			choices: [
				{ text: 'ethanoic acid and methylamine', correct: true },
				{ text: 'ethanol and methylamine' },
				{ text: 'ethanoic acid and ammonia' },
				{ text: 'methanoic acid and ethylamine' }
			],
			explain:
				'Hydrolysis reverses the condensation: the amide link splits back into the acid it came from and the amine.'
		}
	]
};

export default lesson;
