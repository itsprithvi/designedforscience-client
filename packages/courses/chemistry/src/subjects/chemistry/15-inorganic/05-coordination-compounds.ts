import type { Entity, Tone } from '@dfs/engine';
import { glass } from '@dfs/kit-chem-2d';
import { circle, panel, polygon, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/15-inorganic/05-coordination-compounds.md
 * Complex ions are drawn from math-2d pieces (no kit entity): a metal circle, ligand
 * labels, dative arrows towards the metal (wedge = filled triangle, hash = dashed),
 * open-polygon square brackets and a charge.
 * [Cu(H2O)6]2+ + 4NH3 → [Cu(NH3)4(H2O)2]2+ + 4H2O (Cu 1, N 4, H 24, O 6, 2+).
 * [CoCl4]2−: x − 4 = −2, x = +2. Werner: [Co(NH3)6]Cl3 3 AgCl, [Co(NH3)5Cl]Cl2 2, [Co(NH3)4Cl2]Cl 1.
 */

type Entities = Record<string, Entity>;

interface Lig {
	dx: number;
	dy: number;
	label: string;
	tone?: Tone;
	style?: '' | 'wedge' | 'hash';
}

/** A complex ion centred on (cx, cy): metal circle, ligands, dative arrows, brackets + charge. */
function complex(
	p: string,
	cx: number,
	cy: number,
	metal: string,
	ligs: Lig[],
	charge = '',
	half = 165
): Entities {
	const out: Entities = {
		[`${p}M`]: circle(cx, cy, 30, { tone: 'blue', filled: true }),
		[`${p}MT`]: text(cx, cy, metal, { size: 18 })
	};
	ligs.forEach((l, i) => {
		const d = Math.hypot(l.dx, l.dy);
		const ux = l.dx / d;
		const uy = l.dy / d;
		const x1 = cx + l.dx - ux * 24;
		const y1 = cy + l.dy - uy * 24;
		const x2 = cx + ux * 36;
		const y2 = cy + uy * 36;
		out[`${p}L${i}`] = text(cx + l.dx, cy + l.dy, l.label, { size: 18, tone: l.tone ?? 'ink' });
		if (l.style === 'wedge')
			out[`${p}B${i}`] = polygon([x2, y2, x1 - uy * 7, y1 + ux * 7, x1 + uy * 7, y1 - ux * 7], {
				tone: 'ink',
				fill: 0.8
			});
		else
			out[`${p}B${i}`] = segment(x1, y1, x2, y2, {
				width: 2.2,
				arrow: 'end',
				dashed: l.style === 'hash'
			});
	});
	if (charge) {
		const t = cy - half + 10;
		const b = cy + half - 10;
		out[`${p}BL`] = polygon([cx - half + 15, t, cx - half, t, cx - half, b, cx - half + 15, b], {
			open: true,
			fill: 0,
			tone: 'ink',
			width: 2.5
		});
		out[`${p}BR`] = polygon([cx + half - 15, t, cx + half, t, cx + half, b, cx + half - 15, b], {
			open: true,
			fill: 0,
			tone: 'ink',
			width: 2.5
		});
		out[`${p}C`] = text(cx + half + 22, t + 4, charge, { size: 20 });
	}
	return out;
}

const W = '$\\ce{H2O}$';
const A = '$\\ce{NH3}$';
const CL = '$\\ce{Cl-}$';

/** Octahedral positions: top, bottom, left, right, front-left, back-right. */
function octa(R: number, labels: string[], tones: (Tone | undefined)[] = []): Lig[] {
	const pos: [number, number][] = [
		[0, -R],
		[0, R],
		[-R * 1.04, 0],
		[R * 1.04, 0],
		[-R * 0.58, R * 0.58],
		[R * 0.58, -R * 0.58]
	];
	return pos.map(([dx, dy], i) => ({ dx, dy, label: labels[i]!, tone: tones[i] }));
}

// ── Step 1 ─────────────────────────────────────────────────────────────────
const PALE = '#8ec5ea';
const DEEP = '#1d3fa8';

function tubes(): Entities {
	return {
		t1: glass('tube', 110, 340, { w: 50, h: 200, fill: 0.6, liquid: PALE, liquidAlpha: 0.6 }),
		t1L: text(110, 368, 'copper sulfate', { size: 16 }),
		t2: glass('tube', 330, 340, {
			w: 50,
			h: 200,
			fill: 0.6,
			liquid: PALE,
			liquidAlpha: 0.45,
			solid: 0.15,
			solidColor: '#7fb0d8'
		}),
		t2L: text(330, 368, 'pale blue solid', { size: 16 }),
		t3: glass('tube', 550, 340, { w: 50, h: 200, fill: 0.6, liquid: DEEP, liquidAlpha: 0.75 }),
		t3L: text(550, 368, 'deep blue solution', { size: 16 }),
		a1: segment(150, 240, 290, 240, { width: 2.5, arrow: 'end' }),
		a1L: text(220, 215, '+ a little ammonia', { size: 14, tone: 'muted' }),
		a2: segment(370, 240, 510, 240, { width: 2.5, arrow: 'end' }),
		a2L: text(440, 215, '+ more ammonia', { size: 14, tone: 'muted' }),
		q: text(690, 240, '?', { size: 56, tone: 'unknown' })
	};
}

// ── Step 3 ─────────────────────────────────────────────────────────────────
const SWAP_ORDER = [2, 3, 4, 5]; // left, right, front-left, back-right
const SWAP_F = [
	'$\\ce{[Cu(H2O)6]^2+}$',
	'$\\ce{[Cu(NH3)(H2O)5]^2+}$',
	'$\\ce{[Cu(NH3)2(H2O)4]^2+}$',
	'$\\ce{[Cu(NH3)3(H2O)3]^2+}$',
	'$\\ce{[Cu(NH3)4(H2O)2]^2+}$'
];

function mix(a: string, b: string, t: number) {
	const pa = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16));
	const pb = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16));
	return `#${pa
		.map((v, i) =>
			Math.round(v + (pb[i]! - v) * t)
				.toString(16)
				.padStart(2, '0')
		)
		.join('')}`;
}

function swapLigs(n: number, R = 120): Lig[] {
	const labels = Array<string>(6).fill(W);
	const tones: (Tone | undefined)[] = Array<Tone | undefined>(6).fill(undefined);
	SWAP_ORDER.slice(0, n).forEach((k) => {
		labels[k] = A;
		tones[k] = 'accent';
	});
	return octa(R, labels, tones);
}

function swapScene(nIn: number) {
	const n = Math.max(0, Math.min(4, Math.round(nIn)));
	return {
		scene: {
			entities: {
				...complex('cx', 240, 220, '$\\ce{Cu^2+}$', swapLigs(n), '2+'),
				tube: glass('tube', 640, 380, {
					w: 60,
					h: 220,
					fill: 0.7,
					liquid: mix(PALE, DEEP, n / 4),
					liquidAlpha: 0.6 + 0.04 * n
				}),
				f: text(600, 100, SWAP_F[n]!, { size: 20 })
			}
		},
		metrics: {
			cn: 6,
			ch: '2+',
			ox: '+2',
			lig: n === 0 ? 'H₂O' : `${n} NH₃, ${6 - n} H₂O`
		}
	};
}

// ── Step 4 ─────────────────────────────────────────────────────────────────
function chargeScene(revealed: boolean): Entities {
	const R = 120;
	return {
		...complex(
			'cx',
			240,
			220,
			revealed ? '$\\ce{Co^2+}$' : 'Co',
			// tetrahedral, as [CoCl4]2− really is (same layout as step 5)
			[
				{ dx: 0, dy: -R, label: CL },
				{ dx: -R * 0.92, dy: R * 0.42, label: CL },
				{ dx: R * 0.32, dy: R * 0.8, label: CL, style: 'wedge' },
				{ dx: R * 0.88, dy: R * 0.2, label: CL, style: 'hash' }
			],
			'2−'
		),
		work: panel(
			455,
			80,
			320,
			[
				'$\\ce{[Cu(H2O)6]^2+}$: $+2 + 6(0) = +2$',
				'$\\ce{[CuCl4]^2-}$: $+2 + 4(-1) = -2$',
				'$\\ce{[Fe(CN)6]^3-}$: $+3 + 6(-1) = -3$',
				'$\\ce{[CoCl4]^2-}$: $x + 4(-1) = -2$',
				revealed ? '$x = +2$' : '$x = \\ ?$'
			],
			{ title: 'charge = metal + ligands', size: 17, ...(revealed ? { highlight: 4 } : {}) }
		)
	};
}

// ── Step 5 ─────────────────────────────────────────────────────────────────
interface Shape {
	f: string;
	metal: string;
	cn: number;
	shape: string;
	desc: string;
	ch: string;
	ox: string;
	lig: string;
	ligs: Lig[];
}
const R5 = 115;
const SHAPES: Record<string, Shape> = {
	oct: {
		f: '$\\ce{[Co(NH3)6]^3+}$',
		metal: 'Co',
		cn: 6,
		shape: 'octahedral',
		desc: 'cobalt(III) with six ammonia',
		ch: '3+',
		ox: '+3',
		lig: '6 NH₃',
		ligs: octa(R5, [A, A, A, A, A, A]).map((l, i) => ({
			...l,
			style: i === 4 ? 'wedge' : i === 5 ? 'hash' : ''
		}))
	},
	sq: {
		f: '$\\ce{[Pt(NH3)2Cl2]}$',
		metal: 'Pt',
		cn: 4,
		shape: 'square planar',
		desc: 'cisplatin, a cancer drug',
		ch: '0',
		ox: '+2',
		lig: '2 NH₃, 2 Cl⁻',
		ligs: [
			{ dx: -R5, dy: 0, label: A },
			{ dx: 0, dy: -R5, label: A },
			{ dx: R5, dy: 0, label: CL },
			{ dx: 0, dy: R5, label: CL }
		]
	},
	tet: {
		f: '$\\ce{[CoCl4]^2-}$',
		metal: 'Co',
		cn: 4,
		shape: 'tetrahedral',
		desc: 'cobalt(II) with four chlorides: blue',
		ch: '2−',
		ox: '+2',
		lig: '4 Cl⁻',
		ligs: [
			{ dx: 0, dy: -R5, label: CL },
			{ dx: -R5 * 0.92, dy: R5 * 0.42, label: CL },
			{ dx: R5 * 0.32, dy: R5 * 0.8, label: CL, style: 'wedge' },
			{ dx: R5 * 0.88, dy: R5 * 0.2, label: CL, style: 'hash' }
		]
	},
	lin: {
		f: '$\\ce{[Ag(NH3)2]+}$',
		metal: 'Ag',
		cn: 2,
		shape: 'linear',
		desc: 'silver(I) in Tollens’ reagent',
		ch: '1+',
		ox: '+1',
		lig: '2 NH₃',
		ligs: [
			{ dx: -R5, dy: 0, label: A },
			{ dx: R5, dy: 0, label: A }
		]
	}
};

function shapeScene(key: string) {
	const s = SHAPES[key] ?? SHAPES.oct!;
	return {
		scene: {
			entities: {
				...complex('sh', 230, 220, s.metal, s.ligs),
				sf: text(580, 120, s.f, { size: 26 }),
				scn: text(580, 175, `coordination number: ${s.cn}`, { size: 18 }),
				ssh: text(580, 210, s.shape, { size: 20, tone: 'accent' }),
				sd: text(580, 250, s.desc, { size: 16, tone: 'muted' })
			}
		},
		metrics: { cn: s.cn, ch: s.ch, ox: s.ox, lig: s.lig }
	};
}

// ── Step 6 ─────────────────────────────────────────────────────────────────
function wernerScene(revealed: boolean): Entities {
	return {
		wt: table(
			40,
			90,
			[
				['compound', 'colour', 'mol AgCl', 'inside the brackets'],
				['$\\ce{CoCl3.6NH3}$', 'yellow-orange', '3', '$\\ce{[Co(NH3)6]Cl3}$'],
				[
					'$\\ce{CoCl3.5NH3}$',
					'purple',
					revealed ? '2' : '?',
					revealed ? '$\\ce{[Co(NH3)5Cl]Cl2}$' : '?'
				],
				['$\\ce{CoCl3.4NH3}$', 'green', '1', '$\\ce{[Co(NH3)4Cl2]Cl}$']
			],
			{ colW: [170, 150, 120, 240], rowH: 46, size: 17, highlightRow: 2 }
		),
		ag: text(330, 330, '$\\ce{Ag+ + Cl- -> AgCl(s)}$: only free chloride ions react', { size: 18 }),
		bk: glass('beaker', 690, 410, {
			w: 90,
			h: 90,
			fill: 0.5,
			liquid: 'muted',
			liquidAlpha: 0.15,
			solid: 0.2,
			solidColor: '#f4f4f4'
		})
	};
}

const RULES = [
	'ligand: lends a lone pair (dative)',
	'coord. number = number of bonds',
	'charge = metal + ligands',
	'6 octa, 4 tetra/square, 2 linear',
	'AgCl counts only free $\\ce{Cl-}$'
];

const lesson: LessonInput = {
	id: 'coordination-compounds',
	title: 'Coordination compounds and ligands',
	summary:
		'Pour ammonia into pale blue copper sulfate and it turns a deep, inky blue. Inside is a copper ion holding four ammonia molecules by their lone pairs: a coordination compound.',
	level: 'advanced',
	minutes: 10,
	version: 1,
	requires: ['d-block', 'dative-and-multiple-bonds'],
	metrics: [
		{ key: 'cn', label: 'Coord. number' },
		{ key: 'ch', label: 'Charge' },
		{ key: 'ox', label: 'Metal ox. state' },
		{ key: 'lig', label: 'Ligands' }
	],
	goals: [
		{
			text: 'Describe a complex as a central metal ion with ligands joined by dative bonds',
			step: 2
		},
		{ text: 'Explain ligand exchange and the colour change with ammonia', step: 3 },
		{ text: 'Work out the charge of a complex and the oxidation state of its metal', step: 4 },
		{
			text: 'Link coordination numbers 6, 4 and 2 to octahedral, tetrahedral, square planar and linear shapes',
			step: 5
		},
		{ text: 'Use Werner’s silver chloride counts to tell ligands from free ions', step: 6 },
		{ text: 'Explain bidentate and hexadentate ligands and chelates', step: 7 }
	],
	steps: [
		{
			short: 'Deep blue copper',
			chapter: 'problem',
			title: 'What makes the deep blue?',
			body: [
				'Copper sulfate solution is pale blue. Add a few drops of ammonia solution and a <b>pale blue solid</b>, copper(II) hydroxide, settles out.',
				'Keep adding ammonia, and something strange happens. The solid dissolves, and the liquid turns a <b>deep, inky blue</b>. Copper is still in there, and still $\\ce{Cu^2+}$. <b>What has the ammonia done to it?</b>'
			],
			callout: {
				kind: 'concept',
				text: 'Done safely, with dilute solutions, goggles and the ammonia bottle in a fume cupboard (it has a strong smell), this is a favourite school demonstration.'
			},
			changes: ['+ three test tubes', '+ arrows: a little ammonia, then more'],
			metrics: { cn: '?', ch: '?', ox: '+2', lig: '?' },
			scene: { entities: tubes() }
		},
		{
			short: 'Ligands lend pairs',
			chapter: 'explore',
			title: 'A metal ion surrounded by ligands',
			body: [
				'In water, a copper ion is never alone. Six water molecules crowd round it, each pointing a <b>lone pair</b> on its oxygen at the ion. Each lone pair makes a <b>dative bond</b>: a covalent bond where both shared electrons come from one atom.',
				'Molecules or ions that bond to a metal this way are <b>ligands</b>. The whole unit, written in square brackets, is a <b>complex ion</b>: $\\ce{[Cu(H2O)6]^2+}$. The number of dative bonds is the <b>coordination number</b>, here 6.'
			],
			callout: {
				kind: 'tip',
				text: 'A ligand needs at least one lone pair: $\\ce{H2O}$, $\\ce{NH3}$, $\\ce{Cl-}$ and $\\ce{CN-}$ all have one. Methane, $\\ce{CH4}$, has none, so it can never be a ligand.'
			},
			changes: [
				'− the tubes',
				'+ copper ion with six water ligands',
				'+ dative-bond arrows and brackets',
				'+ panel and formula'
			],
			metrics: { cn: 6, ch: '2+', ox: '+2', lig: 'H₂O' },
			scene: {
				entities: {
					...complex('cx', 240, 220, '$\\ce{Cu^2+}$', swapLigs(0), '2+'),
					info: panel(
						455,
						90,
						320,
						[
							'central metal ion: $\\ce{Cu^2+}$',
							'6 water ligands',
							'each lends a lone pair',
							'= a dative bond (arrow)',
							'coordination number: 6'
						],
						{ size: 17, highlight: 4 }
					),
					f: text(600, 340, '$\\ce{[Cu(H2O)6]^2+}$', { size: 26 })
				}
			}
		},
		{
			short: 'Swap the ligands',
			chapter: 'explore',
			title: 'Ammonia pushes water out',
			body: [
				'Drag the slider to add ammonia. Ammonia’s lone pair, on nitrogen, bonds more strongly to copper than water’s does, so ammonia molecules <b>replace</b> water ligands one by one. Chemists call this <b>ligand exchange</b>.',
				'After four swaps the ion is $\\ce{[Cu(NH3)4(H2O)2]^2+}$, and the colour has turned deep blue. Ammonia has no charge, just like water, so the complex stays 2+ throughout.'
			],
			callout: {
				kind: 'insight',
				text: 'The full swap: $\\ce{[Cu(H2O)6]^2+ + 4NH3 -> [Cu(NH3)4(H2O)2]^2+ + 4H2O}$. Count it: 1 Cu, 4 N, 24 H and 6 O on each side, and a 2+ charge on each side.'
			},
			changes: [
				'− the panel',
				'~ water ligands swap for ammonia',
				'+ a test tube that deepens in colour',
				'+ ammonia slider'
			],
			metrics: swapScene(0).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'n', label: 'Ammonia ligands', min: 0, max: 4, step: 1, value: 0 }]
			},
			scene: swapScene(0).scene,
			live: (v) => swapScene(Number(v.n))
		},
		{
			short: 'Counting the charge',
			chapter: 'derive',
			title: 'The charge of a complex',
			body: [
				'The charge on a complex is the metal ion’s charge plus the charges of all its ligands. Water and ammonia are neutral (0). Chloride and cyanide each bring −1.',
				'So you can also work backwards. Cobalt with four chloride ligands forms the blue $\\ce{[CoCl4]^2-}$ ion. What is cobalt’s oxidation state?'
			],
			revealBody: [
				'<b>+2.</b> The four chlorides bring $4 \\times (-1) = -4$. For the total to be −2, cobalt must be +2: $x - 4 = -2$, so $x = +2$.'
			],
			callout: {
				kind: 'warn',
				text: 'The charge outside the brackets belongs to the whole complex, not to the metal. In $\\ce{[CuCl4]^2-}$ the copper is +2 even though the ion is 2−.'
			},
			changes: [
				'− the tube',
				'~ the complex becomes [CoCl₄]²⁻',
				'+ charge panel',
				'~ (after you answer) cobalt’s +2 fills in'
			],
			metrics: { cn: 4, ch: '2−', ox: '?', lig: '4 Cl⁻' },
			interact: {
				kind: 'input',
				prompt: 'Oxidation state of Co in $\\ce{[CoCl4]^2-}$: …',
				answer: 2,
				tolerance: 0,
				hints: [
					{
						values: [-2],
						text: '−2 is the charge of the whole complex. The four chloride ligands carry −4 of it. What must cobalt carry?'
					},
					{
						values: [4],
						text: '4 is the number of chloride ligands. Each brings −1, so they bring −4 in total.'
					},
					{ values: [-6], text: 'Subtract the ligands’ charge from the total: −2 − (−4).' }
				],
				otherHint: 'Write $x + 4 \\times (-1) = -2$ and solve for $x$.'
			},
			scene: { entities: chargeScene(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: chargeScene(true) },
							metrics: { cn: 4, ch: '2−', ox: '+2', lig: '4 Cl⁻' }
						}
					: {}
		},
		{
			short: 'Shapes and numbers',
			chapter: 'technique',
			title: 'Coordination number decides the shape',
			body: [
				'The number of ligands that fit round a metal decides the complex’s shape, because the bonding pairs push as far apart as they can. <b>Six</b> gives an <b>octahedron</b>. <b>Four</b> gives a <b>tetrahedron</b>, or a flat <b>square planar</b> shape for some metals such as platinum(II) and nickel(II). <b>Two</b> gives a straight line.',
				'Choose a complex to see its shape. The wedges come towards you; the dashed bonds go behind the page.'
			],
			callout: {
				kind: 'tip',
				text: 'Tollens’ reagent, which coats a test tube with a silver mirror when it meets an aldehyde, is the linear $\\ce{[Ag(NH3)2]+}$ ion.'
			},
			changes: [
				'− the cobalt complex and panel',
				'+ a 3D complex',
				'+ formula, coordination number and shape',
				'+ complex toggle'
			],
			metrics: shapeScene('oct').metrics,
			interact: {
				kind: 'toggle',
				key: 's',
				label: 'Complex',
				value: 'oct',
				options: [
					{ value: 'oct', label: 'octahedral' },
					{ value: 'sq', label: 'square planar' },
					{ value: 'tet', label: 'tetrahedral' },
					{ value: 'lin', label: 'linear' }
				]
			},
			scene: shapeScene('oct').scene,
			live: (v) => shapeScene(String(v.s))
		},
		{
			short: 'Werner’s puzzle',
			chapter: 'predict',
			title: 'How Werner told ligands from free ions',
			body: [
				'In 1893 Alfred Werner studied cobalt chloride compounds that also held ammonia. He added silver nitrate, which turns <b>free</b> chloride ions into white silver chloride, and weighed the precipitate.',
				'With six ammonias, all 3 chlorides precipitated. With four, only 1 did. How many moles of AgCl does 1 mol of the purple $\\ce{CoCl3.5NH3}$ give?'
			],
			revealBody: [
				'<b>2 mol.</b> Cobalt always holds six ligands. With only five ammonias, one chloride must be the sixth ligand, bonded to the cobalt: $\\ce{[Co(NH3)5Cl]Cl2}$. Only the two chlorides outside the brackets are free to meet silver ions.'
			],
			callout: {
				kind: 'insight',
				text: 'Werner called the six bonds to cobalt its “secondary valence”; we call it the coordination number. He won the Nobel Prize in 1913, the first in inorganic chemistry.'
			},
			changes: [
				'− the 3D complex',
				'+ Werner’s table',
				'+ silver chloride test',
				'~ (after you answer) the purple compound’s row fills in'
			],
			metrics: { cn: 6, ch: '?', ox: '+3', lig: '5 NH₃ + ?' },
			predict: {
				question: '1 mol of $\\ce{CoCl3.5NH3}$ gives…',
				choices: [
					{
						text: '3 mol AgCl: there are three chlorides',
						hint: 'If all three chlorides were free, it would act like the six-ammonia compound. One ammonia is missing: something must take its place on the cobalt.'
					},
					{ text: '2 mol AgCl', correct: true },
					{
						text: '5 mol AgCl: one for each ammonia',
						hint: 'Ammonia makes no precipitate with silver ions. Only free chloride ions do.'
					},
					{
						text: '1 mol AgCl',
						hint: 'That is the four-ammonia compound, where two chlorides are ligands. Here only one ammonia is missing.'
					}
				]
			},
			scene: { entities: wernerScene(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: wernerScene(true) },
							metrics: { cn: 6, ch: '2+', ox: '+3', lig: '5 NH₃ + 1 Cl⁻' }
						}
					: {}
		},
		{
			short: 'Many-handed ligands',
			chapter: 'insight',
			title: 'Ligands with two, or six, lone pairs',
			body: [
				'Some ligands have <b>two</b> lone pairs far enough apart to grab the same metal twice. Ethane-1,2-diamine, nicknamed “en”, has a nitrogen at each end. It is <b>bidentate</b>, from the Latin for “two teeth”. EDTA has six, so it is <b>hexadentate</b>.',
				'A ligand that grips with more than one tooth forms a ring with the metal, called a <b>chelate</b>, from the Greek for “claw”. Chelates hold on very tightly. Doctors use EDTA to pull lead out of the body in lead poisoning.'
			],
			callout: {
				kind: 'concept',
				text: 'Nature uses chelates too. In haemoglobin, an $\\ce{Fe^2+}$ ion is held by four nitrogen atoms of a flat ring called haem, and oxygen binds to it as a ligand. Chlorophyll holds $\\ce{Mg^2+}$ in a very similar ring.'
			},
			changes: [
				'− Werner’s table and beaker',
				'+ nickel with an “en” chelate',
				'+ denticity panel'
			],
			metrics: { cn: 6, ch: '2+', ox: '+2', lig: '3 en' },
			scene: {
				entities: {
					niM: circle(200, 280, 30, { tone: 'blue', filled: true }),
					niT: text(200, 280, '$\\ce{Ni^2+}$', { size: 18 }),
					n1: text(110, 200, '$\\ce{H2N}$', { size: 18, tone: 'accent' }),
					n2: text(290, 200, '$\\ce{NH2}$', { size: 18, tone: 'accent' }),
					c1: text(145, 115, '$\\ce{CH2}$', { size: 18 }),
					c2: text(255, 115, '$\\ce{CH2}$', { size: 18 }),
					b1: segment(126, 220, 176, 258, { width: 2.2, arrow: 'end' }),
					b2: segment(274, 220, 224, 258, { width: 2.2, arrow: 'end' }),
					b3: segment(118, 182, 136, 135, { width: 2.2 }),
					b4: segment(172, 115, 228, 115, { width: 2.2 }),
					b5: segment(264, 135, 282, 182, { width: 2.2 }),
					ring: text(200, 345, 'a chelate ring: Ni, 2 N, 2 C', { size: 16, tone: 'muted' }),
					den: panel(
						400,
						80,
						375,
						[
							'monodentate: 1 ($\\ce{H2O}$, $\\ce{NH3}$, $\\ce{Cl-}$)',
							'bidentate: 2 (en, oxalate)',
							'hexadentate: 6 ($\\ce{EDTA^4-}$)',
							'$\\ce{[Ni(en)3]^2+}$: 3 ligands, 6 bonds'
						],
						{ title: 'Denticity', size: 17, highlight: 3 }
					)
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A <b>complex</b> is a central metal ion with <b>ligands</b> joined by dative bonds; each ligand lends a lone pair.</li><li>The <b>coordination number</b> is the number of dative bonds: 6 (octahedral), 4 (tetrahedral or square planar), 2 (linear).</li><li>Charge of the complex = metal’s oxidation state + ligands’ charges: $\\ce{[CoCl4]^2-}$ holds $\\ce{Co^2+}$.</li><li>Ligands can swap: ammonia replaces water to give deep blue $\\ce{[Cu(NH3)4(H2O)2]^2+}$.</li><li>Werner’s silver chloride counts showed which chlorides are ligands and which are free ions.</li><li>Bidentate and hexadentate ligands form <b>chelates</b>: en, EDTA, haem.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: how to name complexes, and the isomers they can form when the same ligands are arranged in different ways.'
			},
			changes: ['− the chelate', '+ the copper–ammonia complex', '+ rules card'],
			metrics: { cn: 6, ch: '2+', ox: '+2', lig: '4 NH₃, 2 H₂O' },
			scene: {
				entities: {
					...complex('cx', 200, 220, '$\\ce{Cu^2+}$', swapLigs(4, 100), '2+', 145),
					rules: panel(400, 70, 375, RULES, { title: 'Rules', size: 17 })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question: 'What is the oxidation state of chromium in $\\ce{[Cr(H2O)4Cl2]+}$?',
			answer: 3,
			explain: 'Water is neutral and each chloride is −1: $x + 2(-1) = +1$, so $x = +3$.'
		},
		{
			kind: 'choice',
			question: 'What shape is the complex ion $\\ce{[Ag(NH3)2]+}$?',
			choices: [
				{ text: 'linear', correct: true },
				{ text: 'tetrahedral' },
				{ text: 'square planar' },
				{ text: 'octahedral' }
			],
			explain: 'Two ligands push as far apart as they can, to opposite sides: a straight line.'
		},
		{
			kind: 'choice',
			question: 'Which of these is a bidentate ligand?',
			choices: [
				{ text: 'water' },
				{ text: 'ammonia' },
				{ text: 'chloride' },
				{ text: 'ethane-1,2-diamine (en)', correct: true }
			],
			explain:
				'“en” has a nitrogen with a lone pair at each end, so it grips the metal twice. The others bond through one atom only.'
		}
	]
};

export default lesson;
