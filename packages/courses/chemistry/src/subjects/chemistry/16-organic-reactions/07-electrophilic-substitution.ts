import type { Entity } from '@dfs/engine';
import { glass, molecule, type MoleculeSpec } from '@dfs/kit-chem-2d';
import { arc, circle, panel, polygon, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/16-organic-reactions/07-electrophilic-substitution.md
 * Rings are hexagons with vertex 0 at the top (side = radius R). The ring
 * that reacts is in 'letters' mode with blank C labels so its one H can be
 * drawn; products are skeletal with a `circle`. The intermediate's
 * horseshoe is an `arc`. Curly arrows: `curly()` as in nucleophilic-addition.
 *
 * Numbers: Mr benzene 78.0, bromobenzene 156.9, nitrobenzene 123.0,
 * methylbenzene 92.0, phenylethanone 120.0. Yield 98.4 / 123.0 = 80%.
 */

type Entities = Record<string, Entity>;
type Atom = [string, number, number];
type Bond = [number, number, number];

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

function vdir(i: number): [number, number] {
	const a = ((90 - 60 * i) * Math.PI) / 180;
	return [Math.cos(a), -Math.sin(a)];
}

function ringSpec(R: number, extra: Atom[] = [], extraBonds: Bond[] = []): MoleculeSpec {
	const atoms: Atom[] = Array.from({ length: 6 }, (_, i) => ['C', vdir(i)[0] * R, vdir(i)[1] * R]);
	const all = [...atoms, ...extra];
	const bonds: Bond[] = [
		...Array.from({ length: 6 }, (_, i): Bond => [i, (i + 1) % 6, 1]),
		...extraBonds
	];
	return {
		els: all.map((a) => a[0]),
		xy: all.flatMap(([, x, y]) => [x, y]),
		bonds: bonds.flat()
	};
}

/** Skeletal aromatic ring with a circle and an optional group on the top carbon. */
function aromatic(
	id: string,
	cx: number,
	cy: number,
	R: number,
	extra: Atom[] = [],
	extraBonds: Bond[] = [],
	labels: string[] = []
): Entities {
	return {
		[id]: molecule(cx, cy, ringSpec(R, extra, extraBonds), {
			mode: 'skeletal',
			atomLabels: ['', '', '', '', '', '', ...labels]
		}),
		[`${id}O`]: circle(cx, cy, R * 0.6, { tone: 'ink' })
	};
}

const BLANK6 = ['', '', '', '', '', ''];

/**
 * The reacting ring (letters, one H shown) with a Br that is either far away
 * as Br⁺ (stage 0) or bonded to the top carbon (stage 1: the intermediate).
 */
function reacting(cx: number, cy: number, R: number, stage: 0 | 1, L = 45): Entities {
	const k = L * Math.SQRT1_2;
	const H: Atom = stage === 0 ? ['H', 0, -R - L] : ['H', -k, -R - k];
	const Br: Atom = stage === 0 ? ['Br', 130, -130] : ['Br', k, -R - k];
	const out: Entities = {
		ring: molecule(
			cx,
			cy,
			ringSpec(
				R,
				[H, Br],
				[
					[0, 6, 1],
					[0, 7, stage]
				]
			),
			{
				mode: 'letters',
				atomLabels: [...BLANK6, 'H', 'Br'],
				charges: [...BLANK6, '', stage === 0 ? '+' : ''],
				chargeAngles: [0, 0, 0, 0, 0, 0, 0, 30]
			}
		)
	};
	if (stage === 0) out.ringO = circle(cx, cy, R * 0.6, { tone: 'ink' });
	else {
		out.horse = arc(cx, cy, R * 0.6, 120, 420, { tone: 'ink' });
		out.plus = text(cx, cy, '+', { size: 24, tone: 'error' });
	}
	return out;
}

// ── Step 1 ─────────────────────────────────────────────────────────────────
function fume(x: number): Entity {
	return polygon([x, 205, x + 8, 190, x, 175, x + 8, 160, x, 145], { open: true, tone: 'muted' });
}

function tubesScene(): Entities {
	return {
		tube1: glass('tube', 180, 370, { fill: 0.55, liquid: '#a0402a', liquidAlpha: 0.8 }),
		tube1L: text(180, 400, 'no iron', { size: 16 }),
		tube2: glass('tube', 380, 370, {
			fill: 0.55,
			liquid: '#d9a07a',
			liquidAlpha: 0.7,
			bubbles: 6,
			solid: 0.06,
			solidColor: '#555555'
		}),
		tube2L: text(380, 400, '+ iron filings', { size: 16 }),
		fume1: fume(366),
		fume2: fume(386),
		s1: text(610, 110, 'no iron: no change', { size: 18, tone: 'muted' }),
		s2: text(610, 150, '+ iron: colour fades', { size: 18 }),
		s3: text(610, 190, 'steamy HBr fumes', { size: 18 }),
		s4: text(610, 230, 'bromobenzene forms', { size: 18, tone: 'result' }),
		q: text(610, 320, '?', { size: 56, tone: 'unknown' })
	};
}

// ── Step 2: making Br⁺ ─────────────────────────────────────────────────────
function catalystScene(mode: string) {
	const withFe = mode === 'fe';
	const ents: Entities = withFe
		? {
				brFe: molecule(
					140,
					210,
					{
						els: ['Br', 'Br', 'Fe', 'Br', 'Br', 'Br'],
						xy: [0, 0, 65, 0, 140, 0, 205, 0, 140, -65, 140, 65],
						bonds: [0, 1, 1, 1, 2, 1, 2, 3, 1, 2, 4, 1, 2, 5, 1]
					},
					{
						mode: 'letters',
						bondStyles: ['', 'dashed', '', '', ''],
						charges: ['δ+', 'δ−'],
						chargeAngles: [90, 270]
					}
				),
				brArrow: curly(168, 201, 200, 196, -16),
				brOut: text(240, 330, '→ $\\ce{Br+}$ + $\\ce{FeBr4-}$', { size: 20 }),
				cat: panel(
					450,
					110,
					325,
					[
						'$\\ce{2Fe + 3Br2 -> 2FeBr3}$',
						'$\\ce{Br2 + FeBr3 -> Br+ + FeBr4-}$',
						'$\\ce{Br+}$: short of electrons',
						'a strong electrophile'
					],
					{ title: 'The catalyst', size: 17, highlight: 3 }
				)
			}
		: {
				br2: molecule(
					200,
					210,
					{ els: ['Br', 'Br'], xy: [0, 0, 65, 0], bonds: [0, 1, 1] },
					{ mode: 'letters' }
				),
				br2L: text(232, 290, 'both atoms the same: not polar', { size: 17, tone: 'muted' }),
				cat: panel(
					450,
					110,
					325,
					['$\\ce{Br2}$: both atoms the same', 'no δ+ or δ−', 'too weak to attack the ring'],
					{ title: 'The catalyst', size: 17, highlight: 2 }
				)
			};
	return {
		scene: { entities: ents },
		metrics: withFe
			? { E: 'Br⁺', cat: 'FeBr₃', prod: '?', yld: '?' }
			: { E: 'none', cat: 'none', prod: '?', yld: '?' }
	};
}

// ── Step 3 ─────────────────────────────────────────────────────────────────
function swapScene(revealed: boolean): Entities {
	return {
		...reacting(230, 250, 55, 0),
		...(revealed ? { attack: curly(245, 222, 345, 132, -25) } : {}),
		t1: text(600, 220, 'the ring: 6 shared electrons', { size: 17 }),
		t2: text(600, 260, '$\\ce{Br+}$: wants a pair', { size: 17 })
	};
}

// ── Step 5 ─────────────────────────────────────────────────────────────────
function restoreScene(): Entities {
	return {
		...reacting(200, 190, 50, 1),
		febr: text(85, 90, '$\\ce{FeBr4-}$', { size: 18 }),
		a1: curly(118, 92, 158, 106, -10),
		a2: curly(182, 130, 194, 168, 10),
		go: segment(300, 190, 450, 190, { width: 2.5, arrow: 'end' }),
		...aromatic('prod', 580, 200, 50, [['Br', 0, -100]], [[0, 6, 1]], ['Br']),
		hbr: text(715, 200, '+ HBr', { size: 20 }),
		sum: panel(
			100,
			290,
			600,
			[
				'C–H pair drops back into the ring',
				'$\\ce{H+ + FeBr4- -> HBr + FeBr3}$: catalyst back',
				'overall: $\\ce{C6H6 + Br2 -> C6H5Br + HBr}$'
			],
			{ size: 18, highlight: 2 }
		)
	};
}

// ── Step 6: four reactions ─────────────────────────────────────────────────
const R6 = 45;
const K6 = 0.866 * R6;
const REACTIONS = {
	brom: {
		reag: '$\\ce{Br2}$, $\\ce{FeBr3}$',
		cond: 'room temperature',
		E: 'Br⁺',
		Ece: '$\\ce{Br+}$',
		cat: 'FeBr₃',
		catce: '$\\ce{FeBr3}$',
		name: 'bromobenzene',
		mr: '156.9',
		make: '$\\ce{Br2 + FeBr3 -> Br+ + FeBr4-}$',
		all: '$\\ce{C6H6 + Br2 -> C6H5Br + HBr}$',
		extra: [['Br', 0, -2 * R6]] as Atom[],
		bonds: [[0, 6, 1]] as Bond[],
		labels: ['Br']
	},
	nitr: {
		reag: 'conc. $\\ce{HNO3}$ + $\\ce{H2SO4}$',
		cond: 'about 50 °C',
		E: 'NO₂⁺',
		Ece: '$\\ce{NO2+}$',
		cat: 'H₂SO₄',
		catce: '$\\ce{H2SO4}$',
		name: 'nitrobenzene',
		mr: '123.0',
		make: '$\\ce{HNO3 + H2SO4 -> NO2+ + HSO4- + H2O}$',
		all: '$\\ce{C6H6 + HNO3 -> C6H5NO2 + H2O}$',
		extra: [['N', 0, -2 * R6]] as Atom[],
		bonds: [[0, 6, 1]] as Bond[],
		labels: ['NO₂']
	},
	alk: {
		reag: '$\\ce{CH3Cl}$, $\\ce{AlCl3}$',
		cond: 'dry',
		E: 'CH₃⁺',
		Ece: '$\\ce{CH3+}$',
		cat: 'AlCl₃',
		catce: '$\\ce{AlCl3}$',
		name: 'methylbenzene',
		mr: '92.0',
		make: '$\\ce{CH3Cl + AlCl3 -> CH3+ + AlCl4-}$',
		all: '$\\ce{C6H6 + CH3Cl -> C6H5CH3 + HCl}$',
		extra: [['C', 0, -2 * R6]] as Atom[],
		bonds: [[0, 6, 1]] as Bond[],
		labels: ['CH₃']
	},
	acyl: {
		reag: '$\\ce{CH3COCl}$, $\\ce{AlCl3}$',
		cond: 'dry, warm',
		E: 'CH₃CO⁺',
		Ece: '$\\ce{CH3CO+}$',
		cat: 'AlCl₃',
		catce: '$\\ce{AlCl3}$',
		name: 'phenylethanone',
		mr: '120.0',
		make: '$\\ce{CH3COCl + AlCl3 -> CH3CO+ + AlCl4-}$',
		all: '$\\ce{C6H6 + CH3COCl -> C6H5COCH3 + HCl}$',
		extra: [
			['C', 0, -2 * R6],
			['O', -K6, -2.5 * R6],
			['C', K6 * 1.6, -2.8 * R6]
		] as Atom[],
		bonds: [
			[0, 6, 1],
			[6, 7, 2],
			[6, 8, 1]
		] as Bond[],
		labels: ['', 'O', 'CH₃']
	}
} as const;
type Rx = keyof typeof REACTIONS;

function reactionScene(which: Rx) {
	const r = REACTIONS[which];
	return {
		scene: {
			entities: {
				...aromatic('bz', 95, 200, R6),
				go: segment(165, 200, 320, 200, { width: 2.5, arrow: 'end' }),
				reag: text(242, 172, r.reag, { size: 15 }),
				cond: text(242, 228, r.cond, { size: 15, tone: 'muted' }),
				...aromatic(`p-${which}`, 400, 200, R6, [...r.extra], [...r.bonds], [...r.labels]),
				data: panel(
					500,
					95,
					275,
					[`electrophile: ${r.Ece}`, `catalyst: ${r.catce}`, `product: ${r.name}`, `Mr ${r.mr}`],
					{ title: 'This reaction', size: 17, highlight: 0 }
				),
				make: text(400, 330, r.make, { size: 18 }),
				all: text(400, 380, r.all, { size: 20 })
			}
		},
		metrics: { E: r.E, cat: r.cat, prod: r.name, yld: '?' }
	};
}

// ── Step 7: yield ──────────────────────────────────────────────────────────
function yieldScene(revealed: boolean): Entities {
	return {
		...aromatic('nitro', 180, 210, R6, [['N', 0, -2 * R6]], [[0, 6, 1]], ['NO₂']),
		nitroL: text(180, 300, 'nitrobenzene, Mr 123.0', { size: 17 }),
		calc: panel(
			380,
			80,
			395,
			[
				'$\\ce{C6H6 + HNO3 -> C6H5NO2 + H2O}$',
				'78.0 g benzene = 1.00 mol',
				'at most 1.00 mol = 123.0 g',
				'collected: 98.4 g',
				revealed ? 'yield = 98.4 ÷ 123.0 × 100 = 80%' : 'yield = 98.4 ÷ 123.0 × 100 = ?'
			],
			{ title: 'Yield', size: 17, highlight: 4 }
		)
	};
}

const RECAP_RULES = [
	'Catalyst makes E⁺',
	'Ring electrons attack E⁺',
	'Intermediate: horseshoe, +',
	'H⁺ leaves: ring restored',
	'Br⁺, NO₂⁺, CH₃⁺, CH₃CO⁺',
	'Yield = got ÷ most × 100'
];

const lesson: LessonInput = {
	id: 'electrophilic-substitution',
	title: 'Electrophilic substitution on benzene',
	summary:
		'Benzene ignores bromine until a pinch of iron goes in. Then a hydrogen on the ring is swapped for bromine in two steps, and the same two steps make dyes, medicines and plastics.',
	level: 'advanced',
	minutes: 9,
	version: 1,
	requires: ['benzene'],
	metrics: [
		{ key: 'E', label: 'Electrophile' },
		{ key: 'cat', label: 'Catalyst' },
		{ key: 'prod', label: 'Product' },
		{ key: 'yld', label: 'Yield' }
	],
	goals: [
		{ text: 'Explain how a catalyst turns bromine into the electrophile $\\ce{Br+}$', step: 2 },
		{
			text: 'Draw the first step: the ring’s electrons attack the electrophile, giving a positive intermediate',
			step: 4
		},
		{
			text: 'Draw the second step: $\\ce{H+}$ leaves and the ring is restored, and the catalyst is given back',
			step: 5
		},
		{ text: 'Apply the same mechanism to nitration and Friedel–Crafts reactions', step: 6 },
		{ text: 'Calculate a percentage yield', step: 7 }
	],
	steps: [
		{
			short: 'A pinch of iron',
			chapter: 'problem',
			title: 'What does a pinch of iron do?',
			body: [
				'Mix benzene with bromine and nothing happens, as the last lesson predicted. Add a pinch of iron filings and the red-brown colour starts to fade. Steamy fumes of hydrogen bromide come off.',
				'The liquid left is bromobenzene, $\\ce{C6H5Br}$: one hydrogen on the ring has been swapped for bromine. A pinch of iron does this for a lot of bromine. <b>What does the iron do, and how does the swap happen?</b>'
			],
			callout: {
				kind: 'concept',
				text: 'Bromine and benzene are both toxic. This reaction is only done by trained chemists in a fume cupboard; here you study it on paper.'
			},
			changes: ['+ two tubes of benzene and bromine', '+ iron in one of them', '+ what you see'],
			metrics: { E: '?', cat: '?', prod: '?', yld: '?' },
			scene: { entities: tubesScene() }
		},
		{
			short: 'Making Br⁺',
			chapter: 'explore',
			title: 'The catalyst makes an electrophile',
			body: [
				'The iron first reacts with a little bromine to make iron(III) bromide: $\\ce{2Fe + 3Br2 -> 2FeBr3}$. Switch it on. The iron in $\\ce{FeBr3}$ has room for one more pair of electrons, so it pulls on a bromine molecule.',
				'The Br–Br pair moves onto the bromine next to the iron, which leaves as $\\ce{FeBr4-}$. The other bromine is left as $\\ce{Br+}$, short of electrons: a strong <b>electrophile</b>, a particle that seeks a pair of electrons.'
			],
			callout: {
				kind: 'tip',
				text: 'Bromine on its own is not polar, so it can’t break into benzene’s stable ring. The catalyst turns it into something the ring’s electrons are strongly drawn to.'
			},
			changes: ['− the tubes', '+ bromine, which you can pair with FeBr₃', '+ catalyst panel'],
			metrics: catalystScene('fe').metrics,
			interact: {
				kind: 'toggle',
				key: 'cat',
				label: 'Bromine',
				value: 'fe',
				options: [
					{ value: 'alone', label: 'Br₂ alone' },
					{ value: 'fe', label: 'with FeBr₃' }
				]
			},
			scene: catalystScene('fe').scene,
			live: (v) => catalystScene(String(v.cat))
		},
		{
			short: 'Swap how?',
			chapter: 'predict',
			title: 'How does Br⁺ take the place of an H?',
			body: [
				'A $\\ce{Br+}$ meets a benzene ring. At the end, a Br sits where an H was. In what order do things happen?'
			],
			revealBody: [
				'<b>The ring attacks first; the H leaves second.</b> Two of the ring’s six delocalised electrons form a bond to $\\ce{Br+}$. Only then does the carbon holding the Br let go of its H, as $\\ce{H+}$.'
			],
			callout: {
				kind: 'warn',
				text: 'The H doesn’t fall off first, and nothing adds for good. The order is: ring electrons attack, then $\\ce{H+}$ leaves, and the ring is whole again.'
			},
			changes: [
				'− the catalyst picture',
				'+ benzene with one H shown',
				'+ a Br⁺ nearby',
				'~ (after you answer) a curly arrow from the ring to Br⁺'
			],
			metrics: { E: 'Br⁺', cat: 'FeBr₃', prod: '?', yld: '?' },
			predict: {
				question: 'Br⁺ ends up where an H was. How?',
				choices: [
					{
						text: 'The H leaves first, then Br⁺ fills the gap',
						hint: 'Nothing pulls the H off on its own: a C–H bond is strong. Something has to happen to the ring first.'
					},
					{
						text: 'Br⁺ adds, then a Br⁻ adds to the next carbon',
						hint: 'That is addition. It would break the ring of six electrons and lose 152 kJ/mol of stability.'
					},
					{ text: 'The ring’s electrons bond to Br⁺, then the H leaves as H⁺', correct: true }
				]
			},
			scene: { entities: swapScene(false) },
			live: ({ revealed }) => (revealed ? { scene: { entities: swapScene(true) } } : {})
		},
		{
			short: 'The ring attacks',
			chapter: 'derive',
			title: 'Step 1: two ring electrons grab Br⁺',
			body: [
				'Two electrons from the ring make a new C–Br bond. That carbon now has four bonds, to H, Br and two ring carbons, so it drops out of the ring of shared electrons.',
				'The other five carbons share the remaining four electrons, drawn as a horseshoe, and together carry a <b>positive charge</b>. This intermediate has lost the ring’s extra stability, so it doesn’t last long.'
			],
			callout: {
				kind: 'insight',
				text: 'Making this intermediate is the slow, uphill step. That is why benzene needs a strong electrophile like $\\ce{Br+}$, and a catalyst to make it.'
			},
			changes: [
				'~ Br⁺ bonds to the top carbon',
				'~ the circle becomes a horseshoe with +',
				'+ mechanism panel'
			],
			metrics: { E: 'Br⁺', cat: 'FeBr₃', prod: '?', yld: '?' },
			scene: {
				entities: {
					...reacting(230, 250, 55, 1),
					mech: panel(
						470,
						110,
						305,
						[
							'1. ring pair → $\\ce{Br+}$',
							'top C: H, Br, 2 ring C',
							'4 electrons over 5 C: charge +'
						],
						{ title: 'Mechanism', size: 17, highlight: 0 }
					)
				}
			}
		},
		{
			short: 'Back to the ring',
			chapter: 'derive',
			title: 'Step 2: H⁺ leaves and the ring returns',
			body: [
				'$\\ce{FeBr4-}$ takes the $\\ce{H+}$. The pair of electrons from the C–H bond drops back into the ring, so the ring of six delocalised electrons is whole again and the charge is gone.',
				'$\\ce{H+}$ and $\\ce{FeBr4-}$ make HBr, the steamy fumes, and give back $\\ce{FeBr3}$, so it is a true <b>catalyst</b>. One H has been swapped for one Br: <b>electrophilic substitution</b>.'
			],
			callout: {
				kind: 'concept',
				text: '“Electrophilic”: started by an electron-seeker. “Substitution”: one atom swapped for another. The name describes the mechanism.'
			},
			changes: [
				'~ the intermediate moves up',
				'+ FeBr₄⁻ and two curly arrows',
				'+ bromobenzene and HBr',
				'+ summary panel'
			],
			metrics: { E: 'Br⁺', cat: 'FeBr₃', prod: 'C₆H₅Br', yld: '?' },
			scene: { entities: restoreScene() }
		},
		{
			short: 'Other electrophiles',
			chapter: 'explore',
			title: 'Same two steps, different electrophile',
			body: [
				'Switch between four reactions. Each uses a catalyst to make a different electrophile, and each follows the same two steps: the ring attacks, then $\\ce{H+}$ leaves.',
				'Nitration puts on an $\\ce{NO2}$ group, the first step towards many dyes and medicines. The two <b>Friedel–Crafts</b> reactions, with $\\ce{AlCl3}$, join a new <b>carbon</b> group to the ring: that is how chemists build bigger aromatic molecules.'
			],
			callout: {
				kind: 'tip',
				text: 'Nitration is kept at about 50 °C so that only one $\\ce{NO2}$ group goes onto each ring.'
			},
			changes: ['− the mechanism', '+ one reaction you can switch', '+ its panel and equations'],
			metrics: reactionScene('nitr').metrics,
			interact: {
				kind: 'toggle',
				key: 'rx',
				label: 'Reaction',
				value: 'nitr',
				options: [
					{ value: 'brom', label: 'bromination' },
					{ value: 'nitr', label: 'nitration' },
					{ value: 'alk', label: 'alkylation' },
					{ value: 'acyl', label: 'acylation' }
				]
			},
			scene: reactionScene('nitr').scene,
			live: (v) => reactionScene(String(v.rx) as Rx)
		},
		{
			short: 'How much product?',
			chapter: 'technique',
			title: 'The percentage yield of nitrobenzene',
			body: [
				'Chemists judge a reaction by its <b>percentage yield</b>: the mass you get as a percentage of the most you could get.',
				'Benzene’s Mr is 78.0, so 78.0 g is 1.00 mol. One mole of benzene gives at most one mole of nitrobenzene, 123.0 g. A chemist collects 98.4 g. What is the percentage yield?'
			],
			revealBody: [
				'<b>80%.</b> $98.4 \\div 123.0 \\times 100 = 80$. Some benzene doesn’t react, a little turns into other products, and some nitrobenzene is lost when it is separated and purified.'
			],
			callout: {
				kind: 'insight',
				text: 'Nitrobenzene is turned into phenylamine (aniline), the starting point for many bright dyes for cloth.'
			},
			changes: [
				'− the reaction switch',
				'+ nitrobenzene',
				'+ yield calculation',
				'~ (after you answer) the yield'
			],
			metrics: { E: 'NO₂⁺', cat: 'H₂SO₄', prod: 'nitrobenzene', yld: '?' },
			interact: {
				kind: 'input',
				prompt: 'Percentage yield (%)',
				answer: 80,
				tolerance: 0.5,
				hints: [
					{ values: [0.8], text: 'That is the fraction. Multiply by 100 to make a percentage.' },
					{
						values: [125],
						text: 'Divide what you got by the most you could get, not the other way round.'
					}
				],
				otherHint: 'Divide 98.4 by 123.0, then multiply by 100.'
			},
			scene: { entities: yieldScene(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: yieldScene(true) },
							metrics: { E: 'NO₂⁺', cat: 'H₂SO₄', prod: 'nitrobenzene', yld: '80%' }
						}
					: {}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A catalyst makes a strong <b>electrophile</b>: $\\ce{Br+}$ from $\\ce{Br2}$ and $\\ce{FeBr3}$, $\\ce{NO2+}$ from $\\ce{HNO3}$ and $\\ce{H2SO4}$.</li><li>Step 1: two of the ring’s electrons bond to the electrophile, giving a positive intermediate.</li><li>Step 2: $\\ce{H+}$ leaves, its C–H pair returns to the ring, and the ring is whole again.</li><li>The catalyst is given back: $\\ce{H+ + FeBr4- -> HBr + FeBr3}$.</li><li>Friedel–Crafts reactions with $\\ce{AlCl3}$ join carbon groups to the ring.</li><li>Percentage yield = mass got ÷ most possible × 100.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: polymers, where thousands of small molecules join into one long chain.'
			},
			changes: ['− nitrobenzene and the yield', '+ the intermediate, small', '+ recap card'],
			metrics: {
				E: 'Br⁺, NO₂⁺, …',
				cat: 'FeBr₃ or AlCl₃',
				prod: 'substituted benzene',
				yld: '80%'
			},
			scene: {
				entities: {
					...reacting(190, 190, 45, 1, 40),
					ringL: text(190, 290, 'the intermediate: + on 5 carbons', { size: 16 }),
					rules: panel(420, 60, 355, RECAP_RULES, { title: 'Rules', size: 18 })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'In the nitration of benzene, which particle attacks the ring?',
			choices: [
				{ text: '$\\ce{NO2-}$' },
				{ text: '$\\ce{HNO3}$' },
				{ text: '$\\ce{NO2+}$', correct: true },
				{ text: '$\\ce{H+}$' }
			],
			explain:
				'Concentrated sulfuric and nitric acids make the electrophile $\\ce{NO2+}$, which takes a pair of electrons from the ring.'
		},
		{
			kind: 'number',
			question:
				'Bromination of 78.0 g of benzene (1.00 mol) could give at most 156.9 g of bromobenzene. A chemist collects 117.7 g. What is the percentage yield? Round to a whole number.',
			answer: 75,
			tolerance: 0.5,
			unit: '%',
			explain: '$117.7 \\div 156.9 \\times 100 = 75$%.'
		},
		{
			kind: 'choice',
			question: 'Why is $\\ce{FeBr3}$ called a catalyst in the bromination of benzene?',
			choices: [
				{ text: 'It is made again at the end of the reaction', correct: true },
				{ text: 'It provides the bromine atom in the product' },
				{ text: 'It takes the hydrogen atom permanently' },
				{ text: 'It reacts with the benzene ring first' }
			],
			explain:
				'$\\ce{FeBr4-}$ takes the $\\ce{H+}$ to make HBr and gives back $\\ce{FeBr3}$, ready to make the next $\\ce{Br+}$.'
		}
	]
};

export default lesson;
