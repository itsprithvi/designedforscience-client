import type { Entity } from '@dfs/engine';
import { glass, molecule, type MoleculeSpec } from '@dfs/kit-chem-2d';
import { panel, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/16-organic-reactions/04-esters.md
 * Steps 2–4 draw ethanoic acid, ethanol, ethyl ethanoate and water as letters
 * with every H (bond length 42); the ester's alcohol O sits where the acid's
 * O–H was. Steps 5, 7 and 8 use skeletal formulas built on a zigzag.
 *
 * Numbers: ethyl ethanoate Mr 88 (90 with one ¹⁸O); yields from
 * x²/((1 − x)(n − x)) = 4: 67%, 85%, 90%, 93%, 94% for n = 1…5.
 */

type Entities = Record<string, Entity>;
type Atom = [string, number, number];
type Bond = [number, number, number];

const S = 0.866;
const L = 42;

function spec(atoms: Atom[], bonds: Bond[], l: number): MoleculeSpec {
	return {
		els: atoms.map((a) => a[0]),
		xy: atoms.flatMap(([, x, y]) => [x * l, y * l]),
		bonds: bonds.flat()
	};
}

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
const ETHANOL: [Atom[], Bond[]] = [
	[
		['H', 0, 0],
		['O', 1, 0],
		['C', 2, 0],
		['H', 2, -1],
		['H', 2, 1],
		['C', 3, 0],
		['H', 4, 0],
		['H', 3, -1],
		['H', 3, 1]
	],
	[
		[0, 1, 1],
		[1, 2, 1],
		[2, 3, 1],
		[2, 4, 1],
		[2, 5, 1],
		[5, 6, 1],
		[5, 7, 1],
		[5, 8, 1]
	]
];
const ESTER: [Atom[], Bond[]] = [
	[
		['C', 0, 0],
		['O', 0.5, -S],
		['O', 0.5, S],
		['C', 1.5, S],
		['H', 1.5, S - 1],
		['H', 1.5, S + 1],
		['C', 2.5, S],
		['H', 3.5, S],
		['H', 2.5, S - 1],
		['H', 2.5, S + 1],
		['C', -1, 0],
		['H', -2, 0],
		['H', -1, -1],
		['H', -1, 1]
	],
	[
		[0, 1, 2],
		[0, 2, 1],
		[2, 3, 1],
		[3, 4, 1],
		[3, 5, 1],
		[3, 6, 1],
		[6, 7, 1],
		[6, 8, 1],
		[6, 9, 1],
		[0, 10, 1],
		[10, 11, 1],
		[10, 12, 1],
		[10, 13, 1]
	]
];
const draw = (m: [Atom[], Bond[]]) => spec(m[0], m[1], L);
const ring = (n: number, map: Partial<Record<number, string>>) =>
	Array.from({ length: n }, (_, i) => map[i] ?? '');

// ── Steps 2–4: the reaction ────────────────────────────────────────────────
type Marks = 'none' | 'label' | 'revealed' | 'proof';

function reactionScene(marks: Marks): Entities {
	const label = marks !== 'none';
	const after = marks === 'revealed' || marks === 'proof';
	const proof = marks === 'proof';
	const out: Entities = {
		acid: molecule(200, 100, draw(ACID), {
			mode: 'letters',
			atomTones: ring(8, proof ? { 2: 'error', 3: 'error' } : {})
		}),
		plus1: text(290, 112, '+', { size: 26 }),
		alcohol: molecule(330, 100 + S * L, draw(ETHANOL), {
			mode: 'letters',
			atomTones: ring(9, { ...(label ? { 1: 'accent' } : {}), ...(proof ? { 0: 'error' } : {}) })
		}),
		fwd: segment(292, 170, 292, 228, { width: 2.5, arrow: 'end' }),
		back: segment(310, 228, 310, 170, { width: 2.5, arrow: 'end' }),
		cat: text(330, 200, 'conc. $\\ce{H2SO4}$, warm', { size: 16, anchor: 'start', tone: 'muted' }),
		ester: molecule(200, 290, draw(ESTER), {
			mode: 'letters',
			atomTones: ring(14, after ? { 2: 'accent' } : {})
		}),
		plus2: text(385, 312, '+', { size: 26 }),
		water: molecule(455, 305, 'water', { mode: 'letters', spread: 0.8 })
	};
	if (label) out.o18a = text(372, 108, '¹⁸O', { size: 15, tone: 'accent' });
	if (after) {
		out.o18b = text(221, 354, '¹⁸O', { size: 15, tone: 'accent' });
		out.o16 = text(455, 350, 'ordinary O', { size: 15, tone: 'muted' });
	}
	if (!label)
		out.eq = text(400, 410, '$\\ce{CH3COOH + CH3CH2OH <=> CH3COOCH2CH3 + H2O}$', { size: 18 });
	return out;
}

// ── Skeletal esters ────────────────────────────────────────────────────────
const ZX = 39;
const ZY = 22.5;

/** Zigzag main chain (els), C=O on atom k, optional methyl branches; centred on (0, 0). */
function zig(els: string[], k: number, branches: number[] = []): MoleculeSpec {
	const xy: number[] = [];
	const bonds: number[] = [];
	const at = (i: number): [number, number] => [i * ZX, i % 2 ? -ZY : 0];
	els.forEach((_, i) => {
		xy.push(...at(i));
		if (i > 0) bonds.push(i - 1, i, 1);
	});
	const all = [...els];
	const off = (i: number) => (i % 2 ? -ZY - 45 : 45);
	all.push('O');
	xy.push(at(k)[0], off(k));
	bonds.push(k, all.length - 1, 2);
	for (const b of branches) {
		all.push('C');
		xy.push(at(b)[0], off(b));
		bonds.push(b, all.length - 1, 1);
	}
	const xs = xy.filter((_, i) => i % 2 === 0);
	const ys = xy.filter((_, i) => i % 2 === 1);
	const cx = (Math.min(...xs) + Math.max(...xs)) / 2;
	const cy = (Math.min(...ys) + Math.max(...ys)) / 2;
	return { els: all, xy: xy.map((v, i) => (i % 2 ? v - cy : v - cx)), bonds };
}

const ESTERS = {
	'ethyl ethanoate': {
		m: zig(['C', 'C', 'O', 'C', 'C'], 1),
		acid: 'ethanoic acid',
		alc: 'ethanol',
		smell: 'pear drops, glue',
		mr: 88
	},
	'ethyl butanoate': {
		m: zig(['C', 'C', 'C', 'C', 'O', 'C', 'C'], 3),
		acid: 'butanoic acid',
		alc: 'ethanol',
		smell: 'pineapple',
		mr: 116
	},
	'3-methylbutyl ethanoate': {
		m: zig(['C', 'C', 'O', 'C', 'C', 'C', 'C'], 1, [5]),
		acid: 'ethanoic acid',
		alc: '3-methylbutan-1-ol',
		smell: 'banana',
		mr: 130
	},
	'octyl ethanoate': {
		m: zig(['C', 'C', 'O', 'C', 'C', 'C', 'C', 'C', 'C', 'C', 'C'], 1),
		acid: 'ethanoic acid',
		alc: 'octan-1-ol',
		smell: 'orange',
		mr: 172
	}
} as const;
type EsterName = keyof typeof ESTERS;
const ESTER_IDS: Record<EsterName, string> = {
	'ethyl ethanoate': 'eEth',
	'ethyl butanoate': 'eBut',
	'3-methylbutyl ethanoate': 'eBan',
	'octyl ethanoate': 'eOct'
};

function esterScene(name: EsterName) {
	const e = ESTERS[name];
	return {
		scene: {
			entities: {
				[ESTER_IDS[name]]: molecule(240, 210, e.m, { mode: 'skeletal', spread: 1.1 }),
				esterName: text(240, 320, name, { size: 20 }),
				facts: panel(
					470,
					100,
					300,
					[`acid: ${e.acid}`, `alcohol: ${e.alc}`, `smells of: ${e.smell}`, `Mr: ${e.mr}`],
					{ title: 'Ester', size: 17, highlight: 2 }
				)
			}
		},
		metrics: { ester: name, mr: e.mr, yld: '?' }
	};
}

// ── Step 6: yield slider ───────────────────────────────────────────────────
function esterMoles(n: number) {
	return (4 * (1 + n) - Math.sqrt(16 * (1 + n) ** 2 - 48 * n)) / 6;
}

function yieldScene(n: number) {
	const x = esterMoles(n);
	const pct = Math.round(100 * x);
	const w = 400 * x;
	return {
		scene: {
			entities: {
				mix: text(280, 110, `1 mol ethanoic acid + ${n} mol ethanol`, { size: 18 }),
				barAll: rect(80, 160, 400, 50, { tone: 'muted', fill: 0.15 }),
				barEster: rect(80, 160, w, 50, { tone: 'result', fill: 0.6 }),
				barPct: text(80 + w / 2, 185, `${pct}%`, { size: 18 }),
				lblEster: text(80, 240, 'ester', { size: 16, tone: 'result', anchor: 'start' }),
				lblAcid: text(480, 240, 'acid left', { size: 16, tone: 'muted', anchor: 'end' }),
				eqm: panel(
					520,
					120,
					250,
					[`ethanol: ${n} mol`, `ester: ${x.toFixed(2)} mol`, `yield: ${pct}%`],
					{ title: 'At equilibrium', size: 18, highlight: 2 }
				),
				kc: text(280, 320, '$K_c \\approx 4$: the mixture settles', { size: 17, tone: 'muted' }),
				kc2: text(280, 350, 'before all the acid reacts', { size: 17, tone: 'muted' })
			}
		},
		metrics: { ester: 'ethyl ethanoate', mr: 88, yld: `${pct}%` }
	};
}

const RECAP_RULES = [
	'Acid + alcohol ⇌ ester + water',
	'Acid loses OH, alcohol loses H',
	'Name: alcohol-yl acid-oate',
	'Equilibrium: 67% at 1 : 1',
	'Extra alcohol: higher yield',
	'NaOH splits it completely'
];

const lesson: LessonInput = {
	id: 'esters',
	title: 'Esters: the smell of fruit',
	summary:
		'Warm the acid that makes rancid butter smell with a little alcohol, and the tube smells of pineapple. Two molecules join, a water molecule leaves, and a heavy-oxygen experiment shows exactly which one.',
	level: 'advanced',
	minutes: 9,
	version: 1,
	requires: ['carboxylic-acids'],
	metrics: [
		{ key: 'ester', label: 'Ester' },
		{ key: 'mr', label: 'Mr' },
		{ key: 'yld', label: 'Yield' }
	],
	goals: [
		{
			text: 'Write the equation for making an ester from a carboxylic acid and an alcohol',
			step: 2
		},
		{ text: 'Use oxygen-18 evidence to say which bonds break', step: 4 },
		{ text: 'Name esters and link names to their acid and alcohol', step: 5 },
		{ text: 'Explain why the yield is below 100% and how extra alcohol raises it', step: 6 },
		{ text: 'Describe hydrolysis of esters by acid and by alkali', step: 7 }
	],
	steps: [
		{
			short: 'Butter to pineapple',
			chapter: 'problem',
			title: 'How does a smelly acid become pineapple?',
			body: [
				'Butanoic acid is the carboxylic acid that makes rancid butter smell. A teacher mixes a little with ethanol, adds a few drops of concentrated sulfuric acid and warms the tube in hot water.',
				'After five minutes, the tube is poured into a beaker of water and you waft the smell towards you. It smells of <b>pineapple</b>. <b>What new molecule has formed?</b>'
			],
			callout: {
				kind: 'concept',
				text: 'Concentrated sulfuric acid is corrosive, so the teacher adds it, wearing goggles and gloves. The tube is warmed in hot water, not over a flame, because the liquids catch fire easily.'
			},
			changes: ['+ a test tube in hot water', '+ before and after smells'],
			metrics: { ester: '?', mr: '?', yld: '?' },
			scene: {
				entities: {
					bath: glass('beaker', 230, 390, {
						w: 260,
						h: 130,
						fill: 0.75,
						liquid: 'blue',
						liquidAlpha: 0.15
					}),
					tube: glass('tube', 230, 375, { fill: 0.4, liquid: '#e7ecef', liquidAlpha: 0.6 }),
					mix1: text(230, 150, 'butanoic acid + ethanol', { size: 18 }),
					mix2: text(230, 180, '+ a few drops of sulfuric acid', { size: 16, tone: 'muted' }),
					before: text(590, 140, 'before: rancid butter', { size: 19 }),
					after: text(590, 185, 'after 5 minutes: pineapple', { size: 19, tone: 'result' }),
					q: text(590, 290, '?', { size: 56, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Joining up',
			chapter: 'derive',
			title: 'Acid + alcohol → ester + water',
			body: [
				'The simplest case is ethanoic acid with ethanol. The two molecules join and a molecule of <b>water</b> leaves. The new molecule is an <b>ester</b>, ethyl ethanoate. A reaction where two molecules join and lose a small molecule is a <b>condensation</b>.',
				'Count the atoms: 4 C, 10 H and 3 O on each side, so the equation balances. With butanoic acid the same thing happens, and the ester is <b>ethyl butanoate</b>: the pineapple smell.'
			],
			callout: {
				kind: 'insight',
				text: 'The sulfuric acid is a catalyst: it speeds the reaction up and is not used up. The ⇌ sign means the reaction also runs backwards.'
			},
			changes: ['− the glassware', '+ acid and alcohol', '+ ester and water', '+ the equation'],
			metrics: { ester: 'ethyl ethanoate', mr: 88, yld: '?' },
			scene: { entities: reactionScene('none') }
		},
		{
			short: 'Which water?',
			chapter: 'predict',
			title: 'Where does the heavy oxygen go?',
			body: [
				'Which oxygen leaves in the water: the one from the acid’s O–H or the one from the alcohol’s O–H? Chemists found out with ethanol made from <b>oxygen-18</b>, a heavier isotope of oxygen that behaves the same in reactions but can be detected by its mass.',
				'After the reaction, where is the oxygen-18?'
			],
			revealBody: [
				'<b>In the ester.</b> The water that forms contains only ordinary oxygen-16. So the alcohol keeps its oxygen and loses only its hydrogen, while the acid loses its whole O–H group.'
			],
			callout: {
				kind: 'concept',
				text: 'An isotope used this way is a label: it lets you follow one atom through a reaction.'
			},
			changes: [
				'~ the ethanol’s oxygen is labelled oxygen-18',
				'~ (after you answer) the oxygen-18 appears in the ester'
			],
			metrics: { ester: 'ethyl ethanoate', mr: '?', yld: '?' },
			predict: {
				question: 'The oxygen-18 ends up…',
				choices: [
					{ text: 'in the ester', correct: true },
					{
						text: 'in the water',
						hint: 'That would mean the alcohol lost its whole O–H. Think about what the acid’s O–H could do instead.'
					},
					{
						text: 'half in the ester, half in the water',
						hint: 'Each molecule reacts in one particular way, and experiments find nearly all the oxygen-18 in one product.'
					}
				]
			},
			scene: { entities: reactionScene('label') },
			live: ({ revealed }) => (revealed ? { scene: { entities: reactionScene('revealed') } } : {})
		},
		{
			short: 'Following the atom',
			chapter: 'prove',
			title: 'The acid loses OH, the alcohol loses H',
			body: [
				'The evidence is in the masses. The ester made from oxygen-18 ethanol has Mr <b>90</b> instead of 88: it carries the two extra neutrons. The water has Mr 18, ordinary water.',
				'So the <b>C–O bond of the acid</b> breaks: the acid gives up OH, the alcohol gives up H, and they make water. The alcohol’s oxygen, with its lone pairs, bonds to the δ+ carbon of the acid’s C=O. That is why the alcohol part sits on the single-bonded oxygen of the ester.'
			],
			callout: {
				kind: 'tip',
				text: 'The ester link is $\\ce{-COO-}$: a C=O with an extra O that joins on to the alcohol’s carbon chain.'
			},
			changes: ['+ rings on the atoms that make the water', '+ mass evidence'],
			metrics: { ester: 'ethyl ethanoate', mr: '90 (with ¹⁸O)', yld: '?' },
			scene: {
				entities: {
					...reactionScene('proof'),
					mass: panel(
						540,
						245,
						235,
						['ester: Mr 90, not 88', 'water: Mr 18', 'acid’s C–O breaks'],
						{
							title: 'Mass evidence',
							size: 17,
							highlight: 2
						}
					)
				}
			}
		},
		{
			short: 'Names and smells',
			chapter: 'explore',
			title: 'Alcohol part first, acid part second',
			body: [
				'An ester’s name has two words. The first comes from the <b>alcohol</b>, ending in -yl: ethanol gives “ethyl”. The second comes from the <b>acid</b>, with -oic acid changed to <b>-oate</b>: butanoic acid gives “butanoate”.',
				'Switch between four esters. Small changes in the carbon chains change the smell completely, which is how food flavourings are made.'
			],
			callout: {
				kind: 'tip',
				text: 'In a skeletal formula, find the O that sits between two carbons. The C=O side is the acid part; the other side is the alcohol part.'
			},
			changes: ['− the reaction', '+ an ester you can switch', '+ its panel'],
			metrics: esterScene('ethyl butanoate').metrics,
			interact: {
				kind: 'toggle',
				key: 'ester',
				label: 'Ester',
				value: 'ethyl butanoate',
				options: [
					{ value: 'ethyl ethanoate', label: 'ethyl ethanoate' },
					{ value: 'ethyl butanoate', label: 'ethyl butanoate' },
					{ value: '3-methylbutyl ethanoate', label: '3-methylbutyl ethanoate' },
					{ value: 'octyl ethanoate', label: 'octyl ethanoate' }
				]
			},
			scene: esterScene('ethyl butanoate').scene,
			live: (v) => esterScene(String(v.ester) as EsterName)
		},
		{
			short: 'Never 100%',
			chapter: 'explore',
			title: 'Push the equilibrium with extra alcohol',
			body: [
				'Esterification is <b>reversible</b>: ester and water react back to acid and alcohol. With 1 mol of acid and 1 mol of ethanol, the mixture settles when only <b>two-thirds</b> of the acid has become ester: a yield of 67%.',
				'Drag the slider to add more ethanol. Extra alcohol pushes the equilibrium to the right, so more of the acid turns into ester: 85% with 2 mol, 94% with 5 mol. Removing the water as it forms helps too.'
			],
			callout: {
				kind: 'insight',
				text: 'Measurements give an equilibrium constant $K_c$ of about 4 for this reaction. The yields come from solving $\\dfrac{x^2}{(1 - x)(n - x)} = 4$, where $x$ is the moles of ester.'
			},
			changes: [
				'− the ester',
				'+ a bar for 1 mol of acid',
				'+ ethanol slider',
				'+ equilibrium panel'
			],
			metrics: yieldScene(1).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'n', label: 'Ethanol (mol)', min: 1, max: 5, step: 1, value: 1 }]
			},
			scene: yieldScene(1).scene,
			live: (v) => yieldScene(Number(v.n))
		},
		{
			short: 'Splitting esters',
			chapter: 'insight',
			title: 'Hydrolysis: water and alkali split esters',
			body: [
				'Running the reaction backwards splits an ester into its acid and alcohol. This is <b>hydrolysis</b> (“splitting with water”). With water and an acid catalyst it is reversible and never finishes.',
				'Boil the ester with sodium hydroxide instead and the hydrolysis goes <b>all the way</b>. The acid is turned into its salt, sodium ethanoate, whose ion can’t react with the alcohol. Boiling fats, which are esters, with alkali in this way makes soap.'
			],
			callout: {
				kind: 'warn',
				text: 'An ester is not a salt. “Ethyl ethanoate” sounds like “sodium ethanoate”, but the ester is a covalent molecule with no ions; the salt only forms when alkali splits the ester.'
			},
			changes: ['− the yield bar', '+ ester and salt compared', '+ two hydrolysis equations'],
			metrics: { ester: 'ethyl ethanoate', mr: 88, yld: '100% split (NaOH)' },
			scene: {
				entities: {
					eEth: molecule(200, 95, ESTERS['ethyl ethanoate'].m, { mode: 'skeletal' }),
					covL: text(200, 165, 'ethyl ethanoate: a covalent molecule', { size: 16 }),
					salt1: text(590, 95, 'sodium ethanoate:', { size: 17 }),
					salt2: text(590, 130, '$\\ce{Na+}$ and $\\ce{CH3COO-}$ ions', { size: 17 }),
					hyd: panel(
						60,
						215,
						680,
						[
							'water + acid: $\\ce{CH3COOCH2CH3 + H2O <=> CH3COOH + CH3CH2OH}$',
							'alkali: $\\ce{CH3COOCH2CH3 + NaOH -> CH3COONa + CH3CH2OH}$',
							'the acid becomes a salt, so it can’t react back'
						],
						{ title: 'Hydrolysis', size: 17, highlight: 1 }
					)
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Carboxylic acid + alcohol ⇌ <b>ester</b> + water, with a concentrated sulfuric acid catalyst: a <b>condensation</b>.</li><li>Oxygen-18 shows the acid loses OH and the alcohol loses H; the alcohol’s O joins the C=O carbon.</li><li>Names: alcohol part (-yl) then acid part (-oate): ethyl butanoate.</li><li>The reaction is an <b>equilibrium</b>: 67% with 1 mol of each; extra alcohol raises the yield.</li><li><b>Hydrolysis</b> splits esters: reversibly with acid, completely with alkali (giving a salt).</li><li>An ester is a covalent molecule, not a salt.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: swap the alcohol for an amine, and the acid makes an amide, the link that holds proteins together.'
			},
			changes: ['− the equations', '+ ethyl butanoate', '+ recap card'],
			metrics: { ester: 'ethyl butanoate', mr: 116, yld: '67%' },
			scene: {
				entities: {
					eBut: molecule(200, 150, ESTERS['ethyl butanoate'].m, { mode: 'skeletal', spread: 1.1 }),
					recL: text(200, 240, 'ethyl butanoate: pineapple', { size: 18 }),
					acidPart: text(130, 280, 'acid part', { size: 15, tone: 'muted' }),
					alcPart: text(285, 280, 'alcohol part', { size: 15, tone: 'muted' }),
					rules: panel(420, 60, 355, RECAP_RULES, { title: 'Rules', size: 18 })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Which ester forms from methanol and propanoic acid?',
			choices: [
				{ text: 'propyl methanoate' },
				{ text: 'methyl propanol' },
				{ text: 'methyl propanoate', correct: true },
				{ text: 'propyl propanoate' }
			],
			explain:
				'The alcohol part comes first (-yl) and the acid part second (-oate): methyl propanoate.'
		},
		{
			kind: 'number',
			question: 'What is the Mr of methyl ethanoate, $\\ce{CH3COOCH3}$? (C = 12, H = 1, O = 16)',
			answer: 74,
			explain: '$\\ce{C3H6O2}$: $3 \\times 12 + 6 \\times 1 + 2 \\times 16 = 74$.'
		},
		{
			kind: 'choice',
			question:
				'Why does boiling an ester with sodium hydroxide hydrolyse it completely, when acid hydrolysis does not?',
			choices: [
				{ text: 'Sodium hydroxide is a better catalyst' },
				{
					text: 'The acid made becomes its salt, whose ion can’t react back with the alcohol',
					correct: true
				},
				{ text: 'The alcohol boils away' },
				{ text: 'Esters are more polar in alkali' }
			],
			explain:
				'The carboxylate ion can’t re-form the ester, so the backward reaction stops and the hydrolysis goes all the way.'
		}
	]
};

export default lesson;
