import type { Entity } from '@dfs/engine';
import { glass, molecule, type MoleculeSpec } from '@dfs/kit-chem-2d';
import { circle, panel, polygon, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/16-organic-reactions/06-benzene.md
 * Rings are skeletal `molecule`s: six C on a hexagon (vertex 0 at the top,
 * the side length equal to the radius R), substituents 2R from the centre.
 * Real benzene is drawn with single lines and a `circle` inside. The tilted
 * side view and the p orbitals are many-sided `polygon` ellipses.
 *
 * Numbers: C–C 154 pm, C=C 134 pm, benzene 140 pm (as in resonance).
 * Hydrogenation: cyclohexene −120 kJ/mol; 3 × −120 = −360 expected,
 * −208 measured, 360 − 208 = 152 kJ/mol. Methylbenzene C₇H₈ = 92.0.
 */

type Entities = Record<string, Entity>;
type Atom = [string, number, number];
type Bond = [number, number, number];
type Form = 'k1' | 'k2' | 'real' | 'ane' | 'ene';

const ORDERS: Record<Form, number[]> = {
	k1: [2, 1, 2, 1, 2, 1],
	k2: [1, 2, 1, 2, 1, 2],
	real: [1, 1, 1, 1, 1, 1],
	ane: [1, 1, 1, 1, 1, 1],
	ene: [1, 2, 1, 1, 1, 1]
};

/** Unit vector from the ring centre to vertex i (vertex 0 at the top, y down). */
function vdir(i: number): [number, number] {
	const a = ((90 - 60 * i) * Math.PI) / 180;
	return [Math.cos(a), -Math.sin(a)];
}

function ringSpec(R: number, orders: number[], extra: Atom[] = [], extraBonds: Bond[] = []) {
	const atoms: Atom[] = Array.from({ length: 6 }, (_, i) => ['C', vdir(i)[0] * R, vdir(i)[1] * R]);
	const all = [...atoms, ...extra];
	const bonds: Bond[] = [...orders.map((o, i): Bond => [i, (i + 1) % 6, o]), ...extraBonds];
	const spec: MoleculeSpec = {
		els: all.map((a) => a[0]),
		xy: all.flatMap(([, x, y]) => [x, y]),
		bonds: bonds.flat()
	};
	return spec;
}

/** A six-carbon ring (and its circle when it is real benzene). */
function ring(id: string, cx: number, cy: number, R: number, form: Form): Entities {
	const out: Entities = {
		[id]: molecule(cx, cy, ringSpec(R, ORDERS[form]), { mode: 'skeletal' })
	};
	if (form === 'real') out[`${id}O`] = circle(cx, cy, R * 0.6, { tone: 'ink' });
	return out;
}

/** An aromatic ring with one group on the top carbon. */
function aromatic(
	id: string,
	cx: number,
	cy: number,
	R: number,
	extra: Atom[],
	extraBonds: Bond[],
	labels: string[]
): Entities {
	return {
		[id]: molecule(cx, cy, ringSpec(R, ORDERS.real, extra, extraBonds), {
			mode: 'skeletal',
			atomLabels: ['', '', '', '', '', '', ...labels]
		}),
		[`${id}O`]: circle(cx, cy, R * 0.6, { tone: 'ink' })
	};
}

/** Points of an ellipse, for `polygon`. */
function ellipse(cx: number, cy: number, rx: number, ry: number, n = 40): number[] {
	return Array.from({ length: n }, (_, k) => {
		const t = (2 * Math.PI * k) / n;
		return [cx + rx * Math.cos(t), cy + ry * Math.sin(t)];
	}).flat();
}

// ── Step 1 ─────────────────────────────────────────────────────────────────
function tubesScene(): Entities {
	return {
		...ring('ene', 150, 110, 38, 'ene'),
		eneL: text(150, 180, 'cyclohexene', { size: 17 }),
		...ring('bz', 360, 110, 38, 'k1'),
		bzL: text(360, 180, 'benzene', { size: 17 }),
		tube1: glass('tube', 150, 385, { fill: 0.55, liquid: '#dfe7ef', liquidAlpha: 0.35 }),
		tube1L: text(150, 410, '+ bromine water', { size: 15 }),
		tube2: glass('tube', 360, 385, { fill: 0.55, liquid: '#e8902a', liquidAlpha: 0.75 }),
		tube2L: text(360, 410, '+ bromine water', { size: 15 }),
		r1: text(615, 140, '1 C=C: colourless in seconds', { size: 18, tone: 'result' }),
		r2: text(615, 185, '3 C=C?: stays orange', { size: 18, tone: 'error' }),
		q: text(615, 285, '?', { size: 56, tone: 'unknown' })
	};
}

// ── Step 2 ─────────────────────────────────────────────────────────────────
type Drawing = 'k1' | 'k2' | 'real';
function bondsScene(form: Drawing) {
	const real = form === 'real';
	return {
		scene: {
			entities: {
				...ring('bz', 220, 215, 70, form),
				bzL: text(
					220,
					330,
					real ? 'real benzene: six alike' : form === 'k1' ? 'drawing 1' : 'drawing 2',
					{ size: 18, tone: real ? 'result' : 'ink' }
				),
				bData: panel(
					440,
					110,
					330,
					[
						'C–C single bond: 154 pm',
						'C=C double bond: 134 pm',
						real ? 'benzene: all six 140 pm' : 'drawing: 3 long, 3 short',
						'flat ring, every angle 120°'
					],
					{ title: 'Carbon–carbon bonds', size: 17, highlight: 2 }
				)
			}
		},
		metrics: { len: real ? '140 pm' : '154 or 134 pm', dh: '?', extra: '?' }
	};
}

// ── Step 3: side view ──────────────────────────────────────────────────────
function sideScene(): Entities {
	const cx = 230;
	const cy = 240;
	const rx = 130;
	const ry = 40;
	const pts = Array.from({ length: 6 }, (_, k) => {
		const t = (k * Math.PI) / 3;
		return [cx + rx * Math.cos(t), cy + ry * Math.sin(t)] as const;
	});
	const out: Entities = {
		sigma: polygon(
			pts.flatMap(([x, y]) => [x, y]),
			{ tone: 'ink', width: 2.5, fill: 0 }
		),
		cloudUp: polygon(ellipse(cx, cy - 30, rx, ry), {
			tone: 'blue',
			width: 14,
			alpha: 0.3,
			fill: 0
		}),
		cloudDown: polygon(ellipse(cx, cy + 30, rx, ry), {
			tone: 'blue',
			width: 14,
			alpha: 0.3,
			fill: 0
		})
	};
	pts.forEach(([x, y], k) => {
		out[`lobeU${k}`] = polygon(ellipse(x, y - 30, 11, 27, 24), { tone: 'muted', fill: 0.15 });
		out[`lobeD${k}`] = polygon(ellipse(x, y + 30, 11, 27, 24), { tone: 'muted', fill: 0.15 });
		out[`atom${k}`] = circle(x, y, 6, { filled: true, tone: 'ink' });
	});
	out.cloudL = text(cx, 352, '6 delocalised electrons', { size: 18, tone: 'blue' });
	out.cloudL2 = text(cx, 380, 'above and below the ring', { size: 16, tone: 'muted' });
	out.facts = panel(
		470,
		110,
		305,
		[
			'4 outer electrons',
			'3 in σ bonds: 2 C and 1 H',
			'1 in a p orbital, up and down',
			'6 p electrons shared by all'
		],
		{ title: 'Each carbon', size: 17, highlight: 3 }
	);
	return out;
}

// ── Step 4: hydrogenation ──────────────────────────────────────────────────
function hydroScene(revealed: boolean): Entities {
	return {
		...ring('ene', 130, 120, 38, 'ene'),
		h1: segment(195, 120, 285, 120, { width: 2.5, arrow: 'end' }),
		h1L: text(240, 98, '+ $\\ce{H2}$', { size: 16 }),
		...ring('ane1', 350, 120, 38, 'ane'),
		dh1: text(600, 120, '$\\Delta H = -120$ kJ/mol', { size: 20 }),
		...ring('bz', 130, 300, 38, 'k1'),
		h2: segment(195, 300, 285, 300, { width: 2.5, arrow: 'end' }),
		h2L: text(240, 278, '+ $\\ce{3H2}$', { size: 16 }),
		...ring('ane2', 350, 300, 38, 'ane'),
		dh2: text(600, 300, revealed ? '$\\Delta H = -208$ kJ/mol' : '$\\Delta H = ?$', {
			size: 20,
			tone: revealed ? 'result' : 'unknown'
		}),
		...(revealed
			? { dh3: text(600, 340, 'three C=C would give −360', { size: 16, tone: 'muted' }) }
			: {})
	};
}

// ── Step 5: energy diagram (0.9 scene units per kJ/mol) ────────────────────
const Y_ANE = 390;
const Y_REAL = Y_ANE - 0.9 * 208;
const Y_KEK = Y_ANE - 0.9 * 360;

function energyScene(): Entities {
	return {
		axis: segment(70, 410, 70, 50, { width: 2, arrow: 'end', tone: 'muted' }),
		axisL: text(70, 32, 'energy', { size: 16, tone: 'muted' }),
		kek: segment(110, Y_KEK, 300, Y_KEK, { width: 4 }),
		kekL: text(205, Y_KEK - 20, 'Kekulé benzene + 3H₂', { size: 16 }),
		kekX: segment(300, Y_KEK, 640, Y_KEK, { width: 1.5, dashed: true, tone: 'muted' }),
		real: segment(330, Y_REAL, 520, Y_REAL, { width: 4, tone: 'result' }),
		realL: text(425, Y_REAL - 20, 'real benzene + 3H₂', { size: 16, tone: 'result' }),
		realX: segment(520, Y_REAL, 640, Y_REAL, { width: 1.5, dashed: true, tone: 'muted' }),
		ane: segment(110, Y_ANE, 520, Y_ANE, { width: 4 }),
		aneL: text(315, Y_ANE + 22, 'cyclohexane', { size: 16 }),
		down1: segment(205, Y_KEK + 4, 205, Y_ANE - 4, { width: 2.5, arrow: 'end' }),
		down1L: text(215, 225, '−360 expected', { size: 16, anchor: 'start' }),
		down2: segment(425, Y_REAL + 4, 425, Y_ANE - 4, { width: 2.5, arrow: 'end' }),
		down2L: text(435, 300, '−208 measured', { size: 16, anchor: 'start' }),
		gap: segment(600, Y_KEK + 4, 600, Y_REAL - 4, { width: 3, arrow: 'both', tone: 'result' }),
		gapL: text(700, 125, '152 kJ/mol', { size: 20, tone: 'result' }),
		gapL2: text(700, 153, 'extra stability', { size: 16 })
	};
}

// ── Step 6: addition or substitution ───────────────────────────────────────
function keepScene(how: string) {
	const add = how === 'add';
	const R = 50;
	const [dx1, dy1] = vdir(1);
	const product: Entities = add
		? {
				prodAdd: molecule(
					470,
					190,
					ringSpec(
						R,
						[1, 1, 2, 1, 2, 1],
						[
							['Br', 0, -2 * R],
							['Br', dx1 * 2 * R, dy1 * 2 * R]
						],
						[
							[0, 6, 1],
							[1, 7, 1]
						]
					),
					{ mode: 'skeletal' }
				),
				prodL: text(470, 290, 'ring of 6 broken', { size: 18, tone: 'error' }),
				eq: text(400, 360, '$\\ce{C6H6 + Br2 -> C6H6Br2}$', { size: 22 })
			}
		: {
				...aromatic('prodSub', 470, 190, R, [['Br', 0, -2 * R]], [[0, 6, 1]], ['Br']),
				hbr: text(640, 190, '+ HBr', { size: 22 }),
				prodL: text(470, 290, 'ring of 6 kept', { size: 18, tone: 'result' }),
				eq: text(400, 360, '$\\ce{C6H6 + Br2 -> C6H5Br + HBr}$', { size: 22 })
			};
	return {
		scene: {
			entities: {
				...ring('bz', 130, 190, R, 'real'),
				arr: segment(215, 190, 305, 190, { width: 2.5, arrow: 'end' }),
				arrL: text(260, 168, '+ $\\ce{Br2}$', { size: 17 }),
				...product
			}
		},
		metrics: { len: '140 pm', dh: '−208 kJ/mol', extra: add ? 'lost' : 'kept' }
	};
}

// ── Step 7: aromatic family ────────────────────────────────────────────────
function familyScene(): Entities {
	const R = 32;
	const k = 0.866 * R;
	return {
		...aromatic('methyl', 130, 130, R, [['C', 0, -2 * R]], [[0, 6, 1]], ['CH₃']),
		methylL: text(130, 190, 'methylbenzene', { size: 16 }),
		...aromatic('chloro', 330, 130, R, [['Cl', 0, -2 * R]], [[0, 6, 1]], ['Cl']),
		chloroL: text(330, 190, 'chlorobenzene', { size: 16 }),
		...aromatic('phenol', 130, 310, R, [['O', 0, -2 * R]], [[0, 6, 1]], ['OH']),
		phenolL: text(130, 370, 'phenol', { size: 16 }),
		...aromatic(
			'benzoic',
			330,
			310,
			R,
			[
				['C', 0, -2 * R],
				['O', -k, -2.5 * R],
				['O', k, -2.5 * R]
			],
			[
				[0, 6, 1],
				[6, 7, 2],
				[6, 8, 1]
			],
			['', 'O', 'OH']
		),
		benzoicL: text(330, 370, 'benzoic acid', { size: 16 }),
		names: panel(
			470,
			100,
			305,
			[
				'methylbenzene: $\\ce{C6H5CH3}$',
				'chlorobenzene: $\\ce{C6H5Cl}$',
				'phenol: $\\ce{C6H5OH}$',
				'benzoic acid: $\\ce{C6H5COOH}$'
			],
			{ title: '$\\ce{C6H5}$– is phenyl', size: 17 }
		)
	};
}

const RECAP_RULES = [
	'Six equal bonds: 140 pm',
	'6 p electrons delocalised',
	'Hexagon with a circle',
	'152 kJ/mol more stable',
	'Substitution, not addition',
	'Benzene ring = aromatic'
];

const lesson: LessonInput = {
	id: 'benzene',
	title: 'Benzene and aromaticity',
	summary:
		'Cyclohexene wipes out the orange of bromine water in seconds. Benzene, drawn with three double bonds, doesn’t react at all. A ring of shared electrons explains why.',
	level: 'advanced',
	minutes: 9,
	version: 1,
	requires: ['resonance', 'alkenes-and-addition'],
	metrics: [
		{ key: 'len', label: 'Ring bonds' },
		{ key: 'dh', label: 'ΔH with H₂' },
		{ key: 'extra', label: 'Extra stability' }
	],
	goals: [
		{ text: 'Explain why all six ring bonds in benzene are the same length', step: 2 },
		{ text: 'Describe the six delocalised p electrons above and below the ring', step: 3 },
		{
			text: 'Use enthalpies of hydrogenation to find benzene’s extra stability, 152 kJ/mol',
			step: 5
		},
		{ text: 'Explain why benzene does substitution rather than addition', step: 6 },
		{ text: 'Name simple aromatic compounds', step: 7 }
	],
	steps: [
		{
			short: 'Bromine water',
			chapter: 'problem',
			title: 'Why doesn’t benzene take the colour away?',
			body: [
				'Shake orange bromine water with cyclohexene, a ring of six carbons with one C=C. The colour vanishes in seconds: bromine adds across the double bond, as it does with ethene.',
				'Kekulé’s drawing of benzene, $\\ce{C6H6}$, shows <b>three</b> C=C bonds, so it ought to react even more. It doesn’t react at all: the mixture stays orange. <b>Why doesn’t benzene behave like an alkene?</b>'
			],
			callout: {
				kind: 'concept',
				text: 'Benzene is harmful and can cause cancer, so schools don’t use it. Results like this come from labs with fume cupboards, gloves and tiny amounts.'
			},
			changes: ['+ cyclohexene and benzene', '+ two tubes of bromine water', '+ the puzzle'],
			metrics: { len: '?', dh: '?', extra: '?' },
			scene: { entities: tubesScene() }
		},
		{
			short: 'Six equal bonds',
			chapter: 'explore',
			title: 'No separate double bonds',
			body: [
				'In the resonance lesson you met benzene’s two Kekulé drawings. Switch between them and the real molecule. Measurements show all six ring bonds are <b>140 pm</b> long, between a C–C single bond (154 pm) and a C=C double bond (134 pm).',
				'So the real molecule has no separate double bonds. Chemists draw it as a hexagon with a <b>circle</b> inside: the circle stands for six electrons shared by the whole ring.'
			],
			callout: {
				kind: 'warn',
				text: 'Benzene does not flip back and forth between the two drawings. The real molecule is always the same blend, with six equal bonds.'
			},
			changes: [
				'− the tubes and cyclohexene',
				'+ one benzene you can switch',
				'+ bond-length panel'
			],
			metrics: bondsScene('real').metrics,
			interact: {
				kind: 'toggle',
				key: 'form',
				label: 'Benzene',
				value: 'real',
				options: [
					{ value: 'k1', label: 'drawing 1' },
					{ value: 'k2', label: 'drawing 2' },
					{ value: 'real', label: 'real' }
				]
			},
			scene: bondsScene('real').scene,
			live: (v) => bondsScene(String(v.form) as Drawing)
		},
		{
			short: 'A ring of electrons',
			chapter: 'insight',
			title: 'Six p orbitals join into one ring',
			body: [
				'Each carbon has four outer electrons. Three go into σ bonds, to its two neighbours and one hydrogen, all in the flat ring at 120°. The fourth sits in a <b>p orbital</b> standing up and down from the ring.',
				'Each p orbital overlaps side by side with both neighbours, not only one. So the six p electrons spread into two rings of charge, one above and one below the plane. They are <b>delocalised</b>: shared by all six carbons.'
			],
			callout: {
				kind: 'insight',
				text: 'In ethene the p orbitals overlap in one pair, making one π bond between two carbons. In benzene the overlap runs all the way round the ring.'
			},
			changes: [
				'− the flat drawing and bond panel',
				'+ the ring seen from the side, with p orbitals',
				'+ two rings of delocalised charge'
			],
			metrics: { len: '140 pm', dh: '?', extra: '?' },
			scene: { entities: sideScene() }
		},
		{
			short: 'Heat from hydrogen',
			chapter: 'predict',
			title: 'How much heat does benzene give out?',
			body: [
				'Hydrogen adds to a C=C when it is heated with a nickel catalyst, and heat is given out. For cyclohexene, with one C=C, $\\Delta H = -120$ kJ/mol.',
				'Benzene takes three molecules of hydrogen: $\\ce{C6H6 + 3H2 -> C6H12}$. If it had three separate C=C bonds, it would give out $3 \\times 120 = 360$ kJ/mol. What does the measurement say?'
			],
			revealBody: [
				'<b>Less: only 208 kJ/mol.</b> Benzene gives out 152 kJ/mol less heat than three C=C bonds would. Less heat out means benzene started lower in energy: it is more stable than Kekulé’s drawing.'
			],
			callout: {
				kind: 'tip',
				text: 'A negative ΔH means heat is given out. The more negative it is, the higher in energy the starting molecule was.'
			},
			changes: [
				'− the side view',
				'+ two hydrogenations',
				'~ (after you answer) the measured ΔH for benzene'
			],
			metrics: { len: '140 pm', dh: '?', extra: '?' },
			predict: {
				question: 'Benzene + 3H₂ → cyclohexane gives out…',
				choices: [
					{
						text: 'exactly 360 kJ/mol: three C=C, three times as much',
						hint: 'That is what three separate C=C bonds would give. Benzene’s bonds are not separate, so expect a different number.'
					},
					{
						text: 'more than 360 kJ/mol',
						hint: 'More heat out would mean benzene starts higher in energy and is less stable. But benzene is the one that refuses to react.'
					},
					{ text: 'less than 360 kJ/mol', correct: true }
				]
			},
			scene: { entities: hydroScene(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: hydroScene(true) },
							metrics: { len: '140 pm', dh: '−208 kJ/mol', extra: '?' }
						}
					: {}
		},
		{
			short: '152 kJ/mol',
			chapter: 'derive',
			title: 'Delocalisation makes benzene more stable',
			body: [
				'Put both on one energy diagram. Both routes end at the same place, cyclohexane. Kekulé’s benzene would sit 360 kJ/mol above it; real benzene sits only 208 kJ/mol above it.',
				'So real benzene is $360 - 208 =$ <b>152 kJ/mol</b> lower in energy than a ring with three separate C=C bonds. This extra stability comes from the six delocalised electrons, and is called the <b>delocalisation energy</b>.'
			],
			callout: {
				kind: 'insight',
				text: 'Lower in energy means more stable. Electrons spread over a bigger space have lower energy, so sharing them round the whole ring pays.'
			},
			changes: [
				'− the reactions',
				'+ energy levels for Kekulé benzene, real benzene and cyclohexane',
				'+ the 152 kJ/mol gap'
			],
			metrics: { len: '140 pm', dh: '−208 kJ/mol', extra: '152 kJ/mol' },
			scene: { entities: energyScene() }
		},
		{
			short: 'Keep the ring',
			chapter: 'explore',
			title: 'Why benzene swaps instead of adding',
			body: [
				'Switch between the two ways bromine could react. Addition would put Br on two carbons and use two of the ring’s six shared electrons. The rest could no longer go all the way round, so the 152 kJ/mol of extra stability would be lost.',
				'Substitution swaps one H for one Br. The ring and its six delocalised electrons stay whole. That is why benzene does <b>substitution</b>, not addition. It still needs a catalyst to get started, which is the next lesson.'
			],
			callout: {
				kind: 'warn',
				text: 'Benzene is not an alkene with three C=C bonds. It keeps its ring of electrons, so it swaps a hydrogen rather than adding across a bond.'
			},
			changes: [
				'− the energy diagram',
				'+ benzene and bromine',
				'+ a product you can switch',
				'+ the equation'
			],
			metrics: keepScene('sub').metrics,
			interact: {
				kind: 'toggle',
				key: 'how',
				label: 'Bromine could…',
				value: 'sub',
				options: [
					{ value: 'add', label: 'add' },
					{ value: 'sub', label: 'substitute' }
				]
			},
			scene: keepScene('sub').scene,
			live: (v) => keepScene(String(v.how))
		},
		{
			short: 'Aromatic family',
			chapter: 'technique',
			title: 'Naming benzene compounds',
			body: [
				'A compound with a benzene ring is called <b>aromatic</b>. The name began because many of them smell strongly; today it means a ring with six delocalised electrons.',
				'A group that takes the place of one hydrogen goes in front of “benzene”: methylbenzene, chlorobenzene. A few keep older names: phenol has an –OH, benzoic acid a –COOH. The $\\ce{C6H5}$– part is called <b>phenyl</b>.'
			],
			callout: {
				kind: 'tip',
				text: 'Each of these still has five H on its ring. Methylbenzene is $\\ce{C6H5CH3}$, $\\ce{C7H8}$, with Mr 92.0.'
			},
			changes: ['− the bromine reaction', '+ four aromatic compounds', '+ formula panel'],
			metrics: { len: '140 pm', dh: '−208 kJ/mol', extra: '152 kJ/mol' },
			scene: { entities: familyScene() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>All six ring bonds in benzene are <b>140 pm</b>, between single and double: there are no separate C=C bonds.</li><li>Each carbon gives one p electron; the six overlap into rings of charge above and below: they are <b>delocalised</b>.</li><li>Benzene is drawn as a hexagon with a circle.</li><li>Hydrogenation gives out 208 kJ/mol, not 360: benzene is <b>152 kJ/mol</b> more stable than Kekulé’s ring.</li><li>To keep that stability, benzene does <b>substitution</b>, not addition.</li><li>Compounds with a benzene ring are <b>aromatic</b>; $\\ce{C6H5}$– is phenyl.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: electrophilic substitution, the two steps that swap a hydrogen on benzene for a new group.'
			},
			changes: ['− the four compounds', '+ benzene, small', '+ recap card'],
			metrics: { len: '140 pm', dh: '−208 kJ/mol', extra: '152 kJ/mol' },
			scene: {
				entities: {
					...ring('bz', 200, 160, 60, 'real'),
					bzF: text(200, 260, '$\\ce{C6H6}$', { size: 22 }),
					bzS: text(200, 298, '152 kJ/mol more stable', { size: 17, tone: 'result' }),
					rules: panel(420, 60, 355, RECAP_RULES, { title: 'Rules', size: 18 })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question: 'How many delocalised electrons are shared around a benzene ring?',
			answer: 6,
			unit: 'electrons',
			explain: 'Each of the six carbons puts one electron, in its p orbital, into the shared ring.'
		},
		{
			kind: 'choice',
			question: 'Which statement about the six carbon–carbon bonds in benzene is true?',
			choices: [
				{ text: 'Three are 134 pm and three are 154 pm, alternating' },
				{ text: 'All are 154 pm, like single bonds' },
				{ text: 'All are 140 pm, between single and double', correct: true },
				{ text: 'They switch length many times a second' }
			],
			explain: 'Measurements show six equal bonds of 140 pm: there are no separate double bonds.'
		},
		{
			kind: 'choice',
			question: 'Why does benzene react by substitution rather than addition?',
			choices: [
				{ text: 'Benzene has no double bonds at all, so nothing can add' },
				{
					text: 'Addition would break up the delocalised ring and lose its extra stability',
					correct: true
				},
				{ text: 'Bromine is too big to add to a ring' },
				{ text: 'Substitution gives out more heat because C–Br bonds are strong' }
			],
			explain:
				'Substitution keeps the ring of six delocalised electrons, and its 152 kJ/mol of extra stability, whole.'
		}
	]
};

export default lesson;
