import type { Entity } from '@dfs/engine';
import { glass, molecule, type MoleculeSpec } from '@dfs/kit-chem-2d';
import { panel, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/16-organic-reactions/01-aldehydes-and-ketones.md
 * Molecules are drawn as letters and lines with every H (bond length 40–50),
 * the C=O pointing up so aldehydes and ketones line up; skeletal formulas for
 * the naming step. The boiling-point bars are `rect`s (the kit chart has no
 * negative bars).
 *
 * Numbers: C₃H₆O = 58.0, C₄H₁₀ = 58.0, C₃H₈O = 60.0; boiling points butane
 * −0.5 °C, propanal 48 °C, propanone 56 °C, propan-1-ol 97 °C.
 */

type Entities = Record<string, Entity>;
type Atom = [string, number, number];

/** A molecule spec from [element, x, y] atoms (unit grid) and [a, b, order] bonds, scaled by L. */
function spec(atoms: Atom[], bonds: [number, number, number][], L: number): MoleculeSpec {
	return {
		els: atoms.map((a) => a[0]),
		xy: atoms.flatMap(([, x, y]) => [x * L, y * L]),
		bonds: bonds.flat()
	};
}

// Every molecule: the C=O carbon at (0, 0), its O straight up at (0, −1).
const METHANAL: [Atom[], [number, number, number][]] = [
	[
		['C', 0, 0],
		['O', 0, -1],
		['H', -1, 0],
		['H', 1, 0]
	],
	[
		[0, 1, 2],
		[0, 2, 1],
		[0, 3, 1]
	]
];
const ETHANAL: [Atom[], [number, number, number][]] = [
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
const PROPANAL: [Atom[], [number, number, number][]] = [
	[
		['C', 0, 0],
		['O', 0, -1],
		['H', 1, 0],
		['C', -1, 0],
		['H', -1, -1],
		['H', -1, 1],
		['C', -2, 0],
		['H', -3, 0],
		['H', -2, -1],
		['H', -2, 1]
	],
	[
		[0, 1, 2],
		[0, 2, 1],
		[0, 3, 1],
		[3, 4, 1],
		[3, 5, 1],
		[3, 6, 1],
		[6, 7, 1],
		[6, 8, 1],
		[6, 9, 1]
	]
];
const PROPANONE: [Atom[], [number, number, number][]] = [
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
// Alcohols: the C–O carbon at (0, 0), O up, H on O above it; the two H that leave are atoms 2 and 3.
const PROPAN1OL: [Atom[], [number, number, number][]] = [
	[
		['C', 0, 0],
		['O', 0, -1],
		['H', 0, -2],
		['H', 0, 1],
		['H', 1, 0],
		['C', -1, 0],
		['H', -1, -1],
		['H', -1, 1],
		['C', -2, 0],
		['H', -3, 0],
		['H', -2, -1],
		['H', -2, 1]
	],
	[
		[0, 1, 1],
		[1, 2, 1],
		[0, 3, 1],
		[0, 4, 1],
		[0, 5, 1],
		[5, 6, 1],
		[5, 7, 1],
		[5, 8, 1],
		[8, 9, 1],
		[8, 10, 1],
		[8, 11, 1]
	]
];
const PROPAN2OL: [Atom[], [number, number, number][]] = [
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

const draw = (m: [Atom[], [number, number, number][]], L: number) => spec(m[0], m[1], L);
/** Rings on the C=O carbon (atom 0) and oxygen (atom 1). */
const carbonylRings = (n: number) => Array.from({ length: n }, (_, i) => (i < 2 ? 'accent' : ''));
/** Rings on the two hydrogens that leave when an alcohol is oxidised (atoms 2 and 3). */
const leavingRings = (n: number) =>
	Array.from({ length: n }, (_, i) => (i === 2 || i === 3 ? 'error' : ''));

// ── Step 1: the two tubes in hot water ─────────────────────────────────────
const SILVER = '#aab0ba';
const CLEAR = '#cfe3ef';
const ORANGE = '#e8892a';
const GREEN = '#3f9a57';

function tubes(
	bath: boolean,
	y: number,
	xa: number,
	xb: number,
	names: [string, string]
): Entities {
	return {
		...(bath
			? {
					bath: glass('beaker', 250, 400, {
						w: 300,
						h: 140,
						fill: 0.75,
						liquid: 'blue',
						liquidAlpha: 0.15
					})
				}
			: {}),
		tubeA: glass('tube', xa, y, { fill: 0.45, liquid: SILVER, liquidAlpha: 0.95 }),
		tubeB: glass('tube', xb, y, { fill: 0.45, liquid: CLEAR, liquidAlpha: 0.6 }),
		tubeAL: text(xa, bath ? 215 : y + 26, names[0], { size: bath ? 22 : 17 }),
		tubeBL: text(xb, bath ? 215 : y + 26, names[1], { size: bath ? 22 : 17 })
	};
}

// ── Step 2: the switchable molecule ────────────────────────────────────────
const CARBONYLS = {
	methanal: { m: METHANAL, f: 'CH₂O', ce: '$\\ce{HCHO}$', co: 'end', fam: 'aldehyde', dx: 0 },
	ethanal: { m: ETHANAL, f: 'C₂H₄O', ce: '$\\ce{CH3CHO}$', co: 'end', fam: 'aldehyde', dx: 30 },
	propanal: {
		m: PROPANAL,
		f: 'C₃H₆O',
		ce: '$\\ce{CH3CH2CHO}$',
		co: 'end',
		fam: 'aldehyde',
		dx: 60
	},
	propanone: {
		m: PROPANONE,
		f: 'C₃H₆O',
		ce: '$\\ce{CH3COCH3}$',
		co: 'middle',
		fam: 'ketone',
		dx: 0
	}
} as const;
type CarbonylName = keyof typeof CARBONYLS;

function carbonylScene(name: CarbonylName) {
	const c = CARBONYLS[name];
	const n = c.m[0].length;
	return {
		scene: {
			entities: {
				[`mol-${name}`]: molecule(230 + c.dx, 230, draw(c.m, 55), {
					mode: 'letters',
					atomTones: carbonylRings(n)
				}),
				molName: text(230, 340, name, { size: 22 }),
				facts: panel(
					470,
					110,
					300,
					[`name: ${name}`, `formula: ${c.ce}`, `C=O sits at the ${c.co}`, `family: ${c.fam}`],
					{ title: 'Carbonyl compounds', size: 18, highlight: 3 }
				)
			}
		},
		metrics: { f: c.f, co: c.co, tol: '?' }
	};
}

// ── Step 3: oxidising two alcohols ─────────────────────────────────────────
function oxidationRow(
	key: string,
	y: number,
	alcohol: [Atom[], [number, number, number][]],
	product: [Atom[], [number, number, number][]],
	pdx: number,
	names: [string, string]
): Entities {
	const L = 38;
	return {
		[`${key}Alc`]: molecule(190, y, draw(alcohol, L), {
			mode: 'letters',
			atomTones: leavingRings(alcohol[0].length)
		}),
		[`${key}AlcL`]: text(160, y + 66, names[0], { size: 16, tone: 'muted' }),
		[`${key}Arrow`]: segment(300, y, 400, y, { width: 2.5, arrow: 'end' }),
		[`${key}O`]: text(350, y - 20, '$\\ce{[O]}$', { size: 18 }),
		[`${key}Prod`]: molecule(540 + pdx, y, draw(product, L), {
			mode: 'letters',
			atomTones: carbonylRings(product[0].length)
		}),
		[`${key}ProdL`]: text(530, y + 66, names[1], { size: 16, tone: 'muted' }),
		[`${key}W`]: text(705, y, '+ $\\ce{H2O}$', { size: 20 })
	};
}

// ── Step 4: dichromate tubes ───────────────────────────────────────────────
function dichromateScene(revealed: boolean): Entities {
	return {
		smallAl: molecule(270, 115, draw(PROPANAL, 38), {
			mode: 'letters',
			atomTones: carbonylRings(10)
		}),
		smallKe: molecule(560, 115, draw(PROPANONE, 38), {
			mode: 'letters',
			atomTones: carbonylRings(10)
		}),
		dichA: glass('tube', 250, 370, {
			fill: 0.5,
			liquid: revealed ? GREEN : ORANGE,
			liquidAlpha: 0.75
		}),
		dichB: glass('tube', 560, 370, { fill: 0.5, liquid: ORANGE, liquidAlpha: 0.75 }),
		dichAL: text(250, 398, 'propanal', { size: 17 }),
		dichBL: text(560, 398, 'propanone', { size: 17 }),
		...(revealed
			? {
					resA: text(340, 300, 'oxidised', { size: 18, tone: 'result', anchor: 'start' }),
					resB: text(650, 300, 'no change', { size: 18, tone: 'muted', anchor: 'start' })
				}
			: {})
	};
}

// ── Step 6: skeletal formulas ──────────────────────────────────────────────
const ZX = 39;
const ZY = 22.5;
function chain(n: number, oAt: number, oDy: number, aldehyde = false): MoleculeSpec {
	const els: string[] = [];
	const xy: number[] = [];
	const bonds: number[] = [];
	for (let i = 0; i < n; i++) {
		els.push('C');
		xy.push(i * ZX, i % 2 ? -ZY : 0);
		if (i > 0) bonds.push(i - 1, i, 1);
	}
	els.push('O');
	if (aldehyde) xy.push(n * ZX, n % 2 ? -ZY : 0);
	else xy.push(oAt * ZX, (oAt % 2 ? -ZY : 0) + oDy);
	bonds.push(aldehyde ? n - 1 : oAt, n, 2);
	return { els, xy, bonds };
}

function namingScene(): Entities {
	return {
		butanal: molecule(110, 150, chain(4, 0, 0, true), { mode: 'skeletal', label: 'butanal' }),
		butanone: molecule(500, 150, chain(4, 1, -45), { mode: 'skeletal', label: 'butanone' }),
		pent2: molecule(110, 330, chain(5, 1, -45), { mode: 'skeletal', label: 'pentan-2-one' }),
		pent3: molecule(500, 300, chain(5, 2, 45), { mode: 'skeletal', label: 'pentan-3-one' })
	};
}

// ── Step 7: boiling points ─────────────────────────────────────────────────
const BP: [string, number, string, string][] = [
	['butane', -0.5, 'Mr 58', '−0.5 °C'],
	['propanal', 48, 'Mr 58', '48 °C'],
	['propanone', 56, 'Mr 58', '56 °C'],
	['propan-1-ol', 97, 'Mr 60', '97 °C']
];
function boilingScene(): Entities {
	const base = 345;
	const k = 2.6;
	const out: Entities = {
		bpAxis: segment(55, base, 445, base, { width: 2 }),
		bpTitle: text(250, 50, 'Boiling point', { size: 18, tone: 'muted' })
	};
	BP.forEach(([name, t, mr, label], i) => {
		const cx = 100 + i * 100;
		const h = Math.max(2, Math.abs(t) * k);
		out[`bp${i}`] = rect(cx - 30, t >= 0 ? base - h : base, 60, h, {
			tone: i === 3 ? 'result' : i === 0 ? 'muted' : 'blue',
			fill: 0.6
		});
		out[`bp${i}V`] = text(cx, base - Math.max(0, t) * k - 18, label, { size: 16 });
		out[`bp${i}N`] = text(cx, base + 24, name, { size: 15 });
		out[`bp${i}M`] = text(cx, base + 48, mr, { size: 14, tone: 'muted' });
	});
	out.polar = molecule(620, 190, draw(PROPANONE, 48), {
		mode: 'letters',
		charges: ['δ+', 'δ−'],
		chargeAngles: [-45, 0],
		atomTones: carbonylRings(10)
	});
	out.polarL = text(620, 290, 'propanone', { size: 18 });
	out.noOH = text(620, 320, 'no O–H to hydrogen-bond', { size: 16, tone: 'error' });
	return out;
}

const RECAP_RULES = [
	'C=O at the end: aldehyde',
	'C=O in the middle: ketone',
	'1° alcohol → aldehyde → acid',
	'2° alcohol → ketone (stops)',
	'Tollens’, Fehling’s: aldehydes',
	'Names: -al, -one'
];

const lesson: LessonInput = {
	id: 'aldehydes-and-ketones',
	title: 'Aldehydes and ketones',
	summary:
		'Two colourless liquids share the formula C₃H₆O, yet only one turns a test tube into a silver mirror. The difference is where one C=O sits.',
	level: 'advanced',
	minutes: 9,
	version: 1,
	requires: ['alcohols'],
	metrics: [
		{ key: 'f', label: 'Formula' },
		{ key: 'co', label: 'C=O sits' },
		{ key: 'tol', label: 'Tollens’' }
	],
	goals: [
		{ text: 'Recognise the carbonyl group and tell an aldehyde from a ketone', step: 2 },
		{
			text: 'Explain how primary and secondary alcohols are oxidised to aldehydes and ketones',
			step: 3
		},
		{
			text: 'Explain why aldehydes are oxidised further and ketones are not, and use Tollens’ and Fehling’s tests',
			step: 5
		},
		{ text: 'Name aldehydes and ketones with -al and -one', step: 6 },
		{ text: 'Explain their boiling points from the polar C=O bond', step: 7 }
	],
	steps: [
		{
			short: 'Two liquids',
			chapter: 'problem',
			title: 'Same formula, but only one makes a mirror',
			body: [
				'Two bottles of colourless liquid have the same formula, $\\ce{C3H6O}$. A teacher warms a little of each with <b>Tollens’ reagent</b>, a clear solution containing silver ions, in a beaker of hot water.',
				'Tube A turns into a shining <b>silver mirror</b>. Tube B stays clear. Same atoms, same numbers of each. <b>What is different about A?</b>'
			],
			callout: {
				kind: 'concept',
				text: 'To keep it safe, Tollens’ reagent is made fresh, used in small amounts, warmed in hot water (never over a flame) and washed away straight after, with goggles on.'
			},
			changes: ['+ two test tubes in hot water', '+ the puzzle'],
			metrics: { f: 'C₃H₆O', co: '?', tol: '?' },
			scene: {
				entities: {
					...tubes(true, 385, 190, 310, ['A', 'B']),
					q1: text(610, 110, 'Both are $\\ce{C3H6O}$', { size: 20 }),
					q2: text(610, 150, 'Warmed with Tollens’ reagent', { size: 18, tone: 'muted' }),
					q3: text(610, 200, 'A: a silver mirror', { size: 18 }),
					q4: text(610, 235, 'B: no change', { size: 18 }),
					q: text(610, 320, '?', { size: 56, tone: 'unknown' })
				}
			}
		},
		{
			short: 'The C=O group',
			chapter: 'explore',
			title: 'Meet the carbonyl group',
			body: [
				'Both liquids contain a carbon atom joined to an oxygen atom by a double bond, $\\ce{C=O}$. This is called the <b>carbonyl group</b> (say car-bon-EEL).',
				'Switch between the four molecules. When the C=O is at the <b>end</b> of the chain, its carbon also holds a hydrogen: that is an <b>aldehyde</b>, written $\\ce{-CHO}$. When the C=O is in the <b>middle</b>, joined to two carbons, it is a <b>ketone</b>.'
			],
			callout: {
				kind: 'tip',
				text: 'Methanal solution (formalin) preserves biology specimens. Propanone (acetone) is in nail-polish remover. Your liver makes ethanal when it breaks down alcohol.'
			},
			changes: ['− the glassware', '+ a carbonyl molecule you can switch', '+ its panel'],
			metrics: carbonylScene('propanal').metrics,
			interact: {
				kind: 'toggle',
				key: 'm',
				label: 'Molecule',
				value: 'propanal',
				options: [
					{ value: 'methanal', label: 'methanal' },
					{ value: 'ethanal', label: 'ethanal' },
					{ value: 'propanal', label: 'propanal' },
					{ value: 'propanone', label: 'propanone' }
				]
			},
			scene: carbonylScene('propanal').scene,
			live: (v) => carbonylScene(String(v.m) as CarbonylName)
		},
		{
			short: 'From alcohols',
			chapter: 'derive',
			title: 'Where they come from: oxidising alcohols',
			body: [
				'In the alcohols lesson you oxidised alcohols with acidified potassium dichromate, which turns from orange to green. Oxidising takes away <b>two hydrogen atoms</b>: one from the O–H and one from the carbon holding the O. The C–O becomes C=O.',
				'Propan-1-ol is a primary alcohol: its C–O carbon is at the end, so the C=O ends up at the end. It gives the aldehyde <b>propanal</b>. Propan-2-ol is secondary, so it gives the ketone <b>propanone</b>: $\\ce{CH3CH(OH)CH3 + [O] -> CH3COCH3 + H2O}$.'
			],
			callout: {
				kind: 'insight',
				text: '$\\ce{[O]}$ means “oxygen from the oxidising agent”. A tertiary alcohol has no hydrogen on its C–O carbon, so it can’t form a C=O this way.'
			},
			changes: [
				'− the switchable molecule',
				'+ two alcohols and their products',
				'+ the two hydrogens that leave, ringed'
			],
			metrics: { f: 'C₃H₆O', co: 'end or middle', tol: '?' },
			scene: {
				entities: {
					...oxidationRow('r1', 115, PROPAN1OL, PROPANAL, 0, [
						'propan-1-ol (primary)',
						'propanal (aldehyde)'
					]),
					...oxidationRow('r2', 315, PROPAN2OL, PROPANONE, -20, [
						'propan-2-ol (secondary)',
						'propanone (ketone)'
					])
				}
			}
		},
		{
			short: 'One step further?',
			chapter: 'predict',
			title: 'Which one can be oxidised again?',
			body: [
				'Warm each liquid with acidified potassium dichromate. Orange means nothing has happened; green means the liquid has been oxidised. Which turns green?'
			],
			revealBody: [
				'<b>Only propanal.</b> The hydrogen on its C=O carbon is replaced by O–H, making propanoic acid, a carboxylic acid: $\\ce{CH3CH2CHO + [O] -> CH3CH2COOH}$. To make the aldehyde itself, chemists distil it out as it forms.',
				'Propanone’s C=O carbon holds two carbons and no hydrogen. Oxidising it would mean breaking a strong C–C bond, which mild oxidising agents can’t do.'
			],
			callout: {
				kind: 'warn',
				text: 'Aldehydes and ketones both have C=O, but they don’t react alike. The H on an aldehyde’s C=O carbon lets aldehydes be oxidised; ketones resist.'
			},
			changes: [
				'− the alcohols',
				'+ two tubes of dichromate',
				'~ (after you answer) propanal’s tube turns green'
			],
			metrics: { f: 'C₃H₆O', co: 'end or middle', tol: '?' },
			predict: {
				question: 'Which turns the dichromate green?',
				choices: [
					{ text: 'Only propanal', correct: true },
					{
						text: 'Only propanone',
						hint: 'To be oxidised, the C=O carbon must lose a hydrogen. In propanone that carbon holds two carbons and no hydrogen.'
					},
					{
						text: 'Both: they both have C=O',
						hint: 'The C=O is the same, but what it is joined to differs. Look for a hydrogen on the C=O carbon.'
					},
					{
						text: 'Neither: a C=O is already oxidised',
						hint: 'The aldehyde still has an H on its C=O carbon. An oxygen can slip in there and make –COOH.'
					}
				]
			},
			scene: { entities: dichromateScene(false) },
			live: ({ revealed }) => (revealed ? { scene: { entities: dichromateScene(true) } } : {})
		},
		{
			short: 'The silver mirror',
			chapter: 'insight',
			title: 'Tollens’ test: the aldehyde gives away electrons',
			body: [
				'Now the puzzle from the start. Tollens’ reagent is a mild oxidising agent. The aldehyde is oxidised by it, and gives electrons to the silver ions, which are <b>reduced</b> to silver metal: $\\ce{Ag+ + e- -> Ag}$. The silver coats the glass as a mirror.',
				'So A is <b>propanal</b>, the aldehyde, and B is <b>propanone</b>, the ketone. <b>Fehling’s solution</b> works the same way: its blue copper(II) ions are reduced to a brick-red solid, copper(I) oxide.'
			],
			callout: {
				kind: 'tip',
				text: 'Both families give an orange solid with 2,4-DNP reagent, which shows a C=O is there. Only aldehydes pass Tollens’ or Fehling’s test.'
			},
			changes: ['− the dichromate tubes', '+ tubes A and B, named', '+ what happens in tube A'],
			metrics: { f: 'C₃H₆O', co: 'end (A)', tol: 'aldehydes only' },
			scene: {
				entities: {
					...tubes(false, 330, 150, 330, ['A: propanal', 'B: propanone']),
					tubeA: glass('tube', 150, 330, { fill: 0.45, liquid: SILVER, liquidAlpha: 0.95 }),
					inA: panel(
						450,
						110,
						320,
						[
							'aldehyde → carboxylic acid',
							'$\\ce{Ag+ + e- -> Ag}$',
							'silver coats the glass',
							'ketone: no reaction'
						],
						{ title: 'In tube A', size: 18, highlight: 1 }
					)
				}
			}
		},
		{
			short: 'Naming them',
			chapter: 'technique',
			title: 'Names: -al and -one',
			body: [
				'Count every carbon, including the C=O carbon, to find the stem: but- for 4, pent- for 5. Aldehydes end in <b>-al</b>, ketones in <b>-one</b>.',
				'An aldehyde’s C=O is always carbon 1, so butanal needs no number. A ketone’s C=O can sit in different places, so number from the nearer end: <b>pentan-2-one</b> and <b>pentan-3-one</b> are different molecules with the same formula, $\\ce{C5H10O}$.'
			],
			callout: {
				kind: 'concept',
				text: 'Butanone needs no number: carbon 2 from one end is carbon 3 from the other, so there is only one butanone.'
			},
			changes: ['− tubes and panel', '+ four named skeletal formulas'],
			metrics: { f: 'C₅H₁₀O', co: 'middle', tol: '?' },
			scene: { entities: namingScene() }
		},
		{
			short: 'Boiling points',
			chapter: 'insight',
			title: 'Why propanone boils lower than propanol',
			body: [
				'These four molecules have almost the same mass (Mr 58 to 60), but very different boiling points. The C=O bond is <b>polar</b>: oxygen pulls the shared electrons, so it is slightly negative (δ−) and the carbon slightly positive (δ+). Polar molecules attract each other, so propanal and propanone boil far above butane.',
				'But they have no O–H, so they can’t hydrogen-bond to each other. Propan-1-ol can, so it boils about 45 °C higher.'
			],
			callout: {
				kind: 'insight',
				text: 'Small aldehydes and ketones still mix with water: water’s O–H hydrogens bond to their C=O oxygen. Propanone mixes with water in any amount.'
			},
			changes: ['− the four formulas', '+ boiling-point bars', '+ propanone with δ+ and δ−'],
			metrics: { f: 'C₃H₆O', co: 'middle', tol: '?' },
			scene: { entities: boilingScene() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>The <b>carbonyl group</b> is C=O. An <b>aldehyde</b> has it at the end of the chain ($\\ce{-CHO}$); a <b>ketone</b> has it between two carbons.</li><li>Oxidising a <b>primary</b> alcohol gives an aldehyde; a <b>secondary</b> alcohol gives a ketone. Two H atoms leave.</li><li>Aldehydes are oxidised further to carboxylic acids; ketones are not.</li><li><b>Tollens’</b> (silver mirror) and <b>Fehling’s</b> (brick-red) tests pick out aldehydes.</li><li>Names end in <b>-al</b> or <b>-one</b>: propanal, pentan-2-one.</li><li>The polar C=O makes them boil above alkanes but below alcohols, which hydrogen-bond.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: the δ+ carbon of C=O attracts electron-rich particles, which add across the double bond.'
			},
			changes: ['− the bars', '+ propanal and propanone', '+ recap card'],
			metrics: { f: 'C₃H₆O', co: 'end or middle', tol: 'aldehydes only' },
			scene: {
				entities: {
					recAl: molecule(230, 120, draw(PROPANAL, 40), {
						mode: 'letters',
						atomTones: carbonylRings(10)
					}),
					recAlL: text(190, 190, 'aldehyde: C=O at the end', { size: 17 }),
					recKe: molecule(190, 305, draw(PROPANONE, 40), {
						mode: 'letters',
						atomTones: carbonylRings(10)
					}),
					recKeL: text(190, 375, 'ketone: C=O in the middle', { size: 17 }),
					rules: panel(420, 60, 355, RECAP_RULES, { title: 'Rules', size: 18 })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Which liquid gives a brick-red solid when warmed with Fehling’s solution?',
			choices: [
				{ text: 'butanone' },
				{ text: 'butanal', correct: true },
				{ text: 'propanone' },
				{ text: 'butan-2-ol' }
			],
			explain:
				'Only the aldehyde can be oxidised: it reduces blue copper(II) to brick-red copper(I) oxide. Ketones are not oxidised.'
		},
		{
			kind: 'choice',
			question: 'What is the name of $\\ce{CH3COCH2CH2CH3}$?',
			choices: [
				{ text: 'pentanal' },
				{ text: 'pentan-3-one' },
				{ text: 'butanone' },
				{ text: 'pentan-2-one', correct: true }
			],
			explain:
				'Five carbons in all, with the C=O on carbon 2 counting from the nearer end: pentan-2-one.'
		},
		{
			kind: 'choice',
			question: 'Propanal (Mr 58) boils at 48 °C, but butane (Mr 58) boils at −0.5 °C. Why?',
			choices: [
				{ text: 'Propanal molecules hydrogen-bond to each other' },
				{ text: 'The polar C=O makes propanal molecules attract each other more', correct: true },
				{ text: 'Propanal molecules are heavier' },
				{ text: 'Butane has weaker covalent bonds' }
			],
			explain:
				'The C=O bond is polar, so the molecules attract each other. With no O–H they can’t hydrogen-bond, which is why alcohols boil higher still.'
		}
	]
};

export default lesson;
