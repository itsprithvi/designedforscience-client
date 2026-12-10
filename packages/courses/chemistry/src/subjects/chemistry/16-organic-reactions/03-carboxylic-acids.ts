import type { Entity } from '@dfs/engine';
import { glass, molecule, phColor, phScale, type MoleculeSpec } from '@dfs/kit-chem-2d';
import { panel, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/16-organic-reactions/03-carboxylic-acids.md
 * Molecules are letters and lines with every H. The COOH carbon sits at the
 * origin with C=O up-right and O–H down-right, the chain to the left. The
 * ethanoate ion draws its two shared C–O bonds in the kit's `aromatic` style.
 *
 * Numbers: Ka(ethanoic) = 1.8 × 10⁻⁵ mol/dm³ (as in strong-and-weak-acids);
 * x²/(c − x) = Ka gives pH 2.88 and 1.33% ionised at 0.1 mol/dm³.
 */

type Entities = Record<string, Entity>;
type Atom = [string, number, number];
type Bond = [number, number, number];

const KA = 1.8e-5;
const S = 0.866;

function spec(atoms: Atom[], bonds: Bond[], L: number): MoleculeSpec {
	return {
		els: atoms.map((a) => a[0]),
		xy: atoms.flatMap(([, x, y]) => [x * L, y * L]),
		bonds: bonds.flat()
	};
}

/** Alkyl chain of n carbons running left from (−1, 0), bonded to atom 0; every H drawn. */
function chainLeft(atoms: Atom[], bonds: Bond[], n: number) {
	let prev = 0;
	for (let k = 1; k <= n; k++) {
		const c = atoms.length;
		atoms.push(['C', -k, 0]);
		bonds.push([prev, c, 1]);
		atoms.push(['H', -k, -1], ['H', -k, 1]);
		bonds.push([c, c + 1, 1], [c, c + 2, 1]);
		if (k === n) {
			atoms.push(['H', -k - 1, 0]);
			bonds.push([c, c + 3, 1]);
		}
		prev = c;
	}
}

/** Carboxylic acid with n carbons (n = 1: methanoic). Atoms 0–3: C, O (=), O, H. */
function acid(n: number): [Atom[], Bond[]] {
	const atoms: Atom[] = [
		['C', 0, 0],
		['O', 0.5, -S],
		['O', 0.5, S],
		['H', 1.45, S]
	];
	const bonds: Bond[] = [
		[0, 1, 2],
		[0, 2, 1],
		[2, 3, 1]
	];
	if (n === 1) {
		atoms.push(['H', -1, 0]);
		bonds.push([0, 4, 1]);
	} else chainLeft(atoms, bonds, n - 1);
	return [atoms, bonds];
}

/** Ethanoate ion: atoms 0–2 C, O, O; both C–O bonds shared. */
function ethanoate(): [Atom[], Bond[]] {
	const atoms: Atom[] = [
		['C', 0, 0],
		['O', 0.5, -S],
		['O', 0.5, S]
	];
	const bonds: Bond[] = [
		[0, 1, 2],
		[0, 2, 2]
	];
	chainLeft(atoms, bonds, 1);
	return [atoms, bonds];
}

const ETHANOL: [Atom[], Bond[]] = [
	[
		['C', 0, 0],
		['O', 1, 0],
		['H', 2, 0],
		['H', 0, -1],
		['H', 0, 1],
		['C', -1, 0],
		['H', -2, 0],
		['H', -1, -1],
		['H', -1, 1]
	],
	[
		[0, 1, 1],
		[1, 2, 1],
		[0, 3, 1],
		[0, 4, 1],
		[0, 5, 1],
		[5, 6, 1],
		[5, 7, 1],
		[5, 8, 1]
	]
];
const ETHOXIDE: [Atom[], Bond[]] = [
	[
		['C', 0, 0],
		['O', 1, 0],
		['H', 0, -1],
		['H', 0, 1],
		['C', -1, 0],
		['H', -2, 0],
		['H', -1, -1],
		['H', -1, 1]
	],
	[
		[0, 1, 1],
		[0, 2, 1],
		[0, 3, 1],
		[0, 4, 1],
		[4, 5, 1],
		[4, 6, 1],
		[4, 7, 1]
	]
];
const ETHANAL: [Atom[], Bond[]] = [
	[
		['C', 0, 0],
		['O', 0.5, -S],
		['H', 0.5, S],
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

const draw = (m: [Atom[], Bond[]], L: number) => spec(m[0], m[1], L);
const tones = (n: number, ringed: number[], tone = 'accent') =>
	Array.from({ length: n }, (_, i) => (ringed.includes(i) ? tone : ''));

const acidMol = (x: number, y: number, n: number, L: number) => {
	const m = acid(n);
	return molecule(x, y, draw(m, L), {
		mode: 'letters',
		atomTones: tones(m[0].length, [0, 1, 2, 3])
	});
};

/** The ethanoate ion; `shared` draws the equal bonds and ½− charges. */
function ionMol(x: number, y: number, L: number, shared: boolean): Entity {
	const m = ethanoate();
	if (!shared) m[1][1] = [0, 2, 1];
	return molecule(x, y, draw(m, L), {
		mode: 'letters',
		atomTones: tones(m[0].length, [0, 1, 2]),
		bondStyles: shared ? ['aromatic', 'aromatic'] : ['', ''],
		charges: shared ? ['', '½−', '½−'] : ['', '', '−'],
		chargeAngles: shared ? [0, 90, 270] : [0, 0, 270]
	});
}

// ── Step 2: four acids ─────────────────────────────────────────────────────
const ACIDS = {
	methanoic: { n: 1, ce: '$\\ce{HCOOH}$', found: 'ant stings, nettles' },
	ethanoic: { n: 2, ce: '$\\ce{CH3COOH}$', found: 'vinegar' },
	propanoic: { n: 3, ce: '$\\ce{CH3CH2COOH}$', found: 'a bread preservative' },
	butanoic: { n: 4, ce: '$\\ce{CH3CH2CH2COOH}$', found: 'rancid butter' }
} as const;
type AcidName = keyof typeof ACIDS;

function acidScene(name: AcidName) {
	const a = ACIDS[name];
	return {
		scene: {
			entities: {
				[`acid-${name}`]: acidMol(330, 220, a.n, 55),
				acidName: text(250, 340, `${name} acid`, { size: 22 }),
				facts: panel(
					470,
					110,
					300,
					[`${name} acid`, `formula: ${a.ce}`, `carbons: ${a.n}`, `found in: ${a.found}`],
					{ title: 'Carboxylic acids', size: 17, highlight: 2 }
				)
			}
		},
		metrics: { ph: '?', ion: '?', grp: '–COOH' }
	};
}

// ── Step 6: concentration slider ───────────────────────────────────────────
function hPlus(c: number) {
	return (-KA + Math.sqrt(KA * KA + 4 * KA * c)) / 2;
}
const fmt = (v: number, dp: number) => (Math.abs(v) < 0.05 && dp === 1 ? 0 : v).toFixed(dp);

function weakScene(c: number) {
	const h = hPlus(c);
	const ph = -Math.log10(h);
	const phHcl = -Math.log10(c);
	const pct = (100 * h) / c;
	const phT = fmt(ph, 1);
	const hclT = fmt(phHcl, 1);
	const pctT = pct.toFixed(1);
	const cT = String(c);
	return {
		scene: {
			entities: {
				weakB: glass('beaker', 200, 250, {
					w: 120,
					h: 120,
					fill: 0.7,
					liquid: phColor(ph),
					liquidAlpha: 0.7
				}),
				weakT: text(200, 105, 'ethanoic acid', { size: 17 }),
				weakP: text(200, 278, `pH ${phT}`, { size: 18 }),
				strongB: glass('beaker', 400, 250, {
					w: 120,
					h: 120,
					fill: 0.7,
					liquid: phColor(phHcl),
					liquidAlpha: 0.7
				}),
				strongT: text(400, 105, 'hydrochloric acid', { size: 17 }),
				strongP: text(400, 278, `pH ${hclT}`, { size: 18 }),
				readout: panel(540, 70, 230, [`c = ${cT} mol/dm³`, `ionised: ${pctT}%`, `pH ${phT}`], {
					title: 'Ethanoic acid',
					size: 17,
					highlight: 1
				}),
				scale: phScale(80, 345, 640, {
					items: [ph, phHcl],
					itemLabels: ['ethanoic', 'HCl']
				})
			}
		},
		metrics: { ph: phT, ion: `${pctT}%`, grp: '–COOH' }
	};
}

const RECAP_RULES = [
	'–COOH: C=O + O–H; -oic acid',
	'1° alcohol → aldehyde → acid',
	'Ion: charge shared by 2 O',
	'Weak: 1.3% ionised at 0.1 M',
	'Weak ≠ dilute',
	'+ $\\ce{NaHCO3}$ → fizz of $\\ce{CO2}$'
];

const lesson: LessonInput = {
	id: 'carboxylic-acids',
	title: 'Carboxylic acids',
	summary:
		'Ethanol and vinegar both carry an O–H, yet only vinegar is sour. Put a C=O next to the O–H and the hydrogen lets go about a hundred billion times more easily.',
	level: 'advanced',
	minutes: 9,
	version: 1,
	requires: ['aldehydes-and-ketones', 'strong-and-weak-acids'],
	metrics: [
		{ key: 'ph', label: 'pH' },
		{ key: 'ion', label: 'Ionised' },
		{ key: 'grp', label: 'Group' }
	],
	goals: [
		{ text: 'Recognise the carboxyl group and name simple carboxylic acids', step: 2 },
		{ text: 'Explain how alcohols and aldehydes are oxidised to carboxylic acids', step: 3 },
		{ text: 'Explain the acidity of –COOH by the shared charge of the carboxylate ion', step: 5 },
		{
			text: 'Find the pH and percentage ionised of ethanoic acid, and tell weak from dilute',
			step: 6
		},
		{ text: 'Write the reaction of a carboxylic acid with a hydrogencarbonate', step: 7 }
	],
	steps: [
		{
			short: 'Two O–H groups',
			chapter: 'problem',
			title: 'Both have O–H. Why is only one an acid?',
			body: [
				'Add universal indicator to a solution of ethanol and to some ethanoic acid, the acid in vinegar, both 0.1 mol/dm³. Ethanol stays green: pH 7, neutral. Ethanoic acid turns orange: about <b>pH 3</b>, acidic.',
				'Both molecules have an O–H group, and an acid is something that gives away $\\ce{H+}$. <b>Why does only one of them let its hydrogen go?</b>'
			],
			callout: {
				kind: 'concept',
				text: 'Vinegar is about 5% ethanoic acid. It is safe to eat because ethanoic acid is a weak acid and vinegar is fairly dilute.'
			},
			changes: ['+ two beakers with indicator', '+ ethanol and ethanoic acid'],
			metrics: { ph: '7 or 3', ion: '?', grp: '?' },
			scene: {
				entities: {
					ethanol: molecule(200, 140, draw(ETHANOL, 40), {
						mode: 'letters',
						atomTones: tones(9, [1, 2])
					}),
					ethanoic: molecule(480, 140, draw(acid(2), 40), {
						mode: 'letters',
						atomTones: tones(8, [2, 3])
					}),
					b1: glass('beaker', 200, 365, {
						w: 140,
						h: 130,
						fill: 0.65,
						liquid: phColor(7),
						liquidAlpha: 0.7
					}),
					b1L: text(200, 395, 'ethanol solution', { size: 17 }),
					b2: glass('beaker', 460, 365, {
						w: 140,
						h: 130,
						fill: 0.65,
						liquid: phColor(2.9),
						liquidAlpha: 0.7
					}),
					b2L: text(460, 395, 'vinegar (ethanoic acid)', { size: 17 }),
					q: text(680, 250, '?', { size: 56, tone: 'unknown' })
				}
			}
		},
		{
			short: 'The COOH group',
			chapter: 'explore',
			title: 'The carboxyl group: C=O and O–H together',
			body: [
				'In ethanoic acid the O–H sits on a carbon that also has a C=O. Together, $\\ce{-COOH}$ is the <b>carboxyl group</b> (car-BOX-il), and molecules with it are <b>carboxylic acids</b>.',
				'Switch between four of them. Count all the carbons, including the one in COOH, and add <b>-oic acid</b>: methanoic acid has 1 carbon, butanoic acid has 4.'
			],
			callout: {
				kind: 'insight',
				text: 'Ethanoic acid boils at 118 °C, higher than ethanol (78 °C). Two acid molecules hydrogen-bond in pairs through both their C=O and their O–H.'
			},
			changes: ['− beakers', '+ an acid you can switch', '+ its panel'],
			metrics: acidScene('ethanoic').metrics,
			interact: {
				kind: 'toggle',
				key: 'acid',
				label: 'Acid',
				value: 'ethanoic',
				options: [
					{ value: 'methanoic', label: 'methanoic' },
					{ value: 'ethanoic', label: 'ethanoic' },
					{ value: 'propanoic', label: 'propanoic' },
					{ value: 'butanoic', label: 'butanoic' }
				]
			},
			scene: acidScene('ethanoic').scene,
			live: (v) => acidScene(String(v.acid) as AcidName)
		},
		{
			short: 'From alcohols',
			chapter: 'derive',
			title: 'Oxidising all the way',
			body: [
				'In the last lesson the aldehyde ethanal was oxidised to ethanoic acid: an oxygen slips in next to the H on the C=O carbon. Starting from the primary alcohol, two oxidations happen one after the other.',
				'To make sure the reaction goes all the way, chemists <b>heat under reflux</b>: a condenser above the flask turns the vapour back into liquid, so the ethanal can’t escape before it is oxidised again. With extra dichromate, the product is the acid.'
			],
			callout: {
				kind: 'tip',
				text: 'To stop at the aldehyde, distil it off as it forms. To reach the acid, heat under reflux. Same reagents, different apparatus.'
			},
			changes: ['− the switchable acid', '+ alcohol → aldehyde → acid', '+ the overall equation'],
			metrics: { ph: '?', ion: '?', grp: '–OH → –CHO → –COOH' },
			scene: {
				entities: {
					ox1: molecule(130, 150, draw(ETHANOL, 34), { mode: 'letters' }),
					ox1L: text(130, 225, 'ethanol (alcohol)', { size: 15, tone: 'muted' }),
					ox1A: segment(225, 150, 280, 150, { width: 2.5, arrow: 'end' }),
					ox1O: text(252, 128, '$\\ce{[O]}$', { size: 17 }),
					ox2: molecule(370, 150, draw(ETHANAL, 34), {
						mode: 'letters',
						atomTones: tones(7, [0, 1])
					}),
					ox2L: text(370, 225, 'ethanal (aldehyde)', { size: 15, tone: 'muted' }),
					ox2A: segment(445, 150, 500, 150, { width: 2.5, arrow: 'end' }),
					ox2O: text(472, 128, '$\\ce{[O]}$', { size: 17 }),
					ox3: acidMol(615, 150, 2, 38),
					ox3L: text(610, 225, 'ethanoic acid', { size: 15, tone: 'muted' }),
					overall: panel(
						120,
						285,
						560,
						[
							'$\\ce{CH3CH2OH + 2[O] -> CH3COOH + H2O}$',
							'heat under reflux with excess acidified dichromate'
						],
						{ size: 18, highlight: 0 }
					)
				}
			}
		},
		{
			short: 'Lengths of bonds',
			chapter: 'predict',
			title: 'What happens to the bonds when H⁺ leaves?',
			body: [
				'When ethanoic acid gives away $\\ce{H+}$, it leaves the <b>ethanoate ion</b>, $\\ce{CH3COO-}$. In the acid, the C=O bond is 0.121 nm long and the C–O bond is 0.134 nm. Measured in the ion, how long are the two carbon–oxygen bonds?'
			],
			revealBody: [
				'<b>Both are 0.126 nm, in between.</b> The ion’s negative charge and the extra pair of electrons are not stuck on one oxygen. They are <b>shared</b> over both oxygens and the carbon, so each C–O bond is “one and a half” bonds.'
			],
			callout: {
				kind: 'concept',
				text: 'Electrons spread over several atoms like this are called delocalised. Each oxygen carries about half of the negative charge.'
			},
			changes: [
				'− the oxidation row',
				'+ ethanoic acid and its bond lengths',
				'+ the ethanoate ion',
				'~ (after you answer) the ion’s bonds become equal'
			],
			metrics: { ph: '?', ion: '?', grp: '–COO⁻' },
			predict: {
				question: 'In the ethanoate ion, the two C–O bonds are…',
				choices: [
					{
						text: '0.121 nm and 0.134 nm, as in the acid',
						hint: 'If the charge sat on one oxygen, yes. But the two oxygens are joined to the same carbon in the same way. Is there any reason to prefer one?'
					},
					{ text: 'both 0.126 nm', correct: true },
					{
						text: 'both 0.134 nm: two single bonds',
						hint: 'Then the carbon would have only three bonds. The extra pair of electrons is still between C and the oxygens.'
					}
				]
			},
			scene: { entities: bondScene(false) },
			live: ({ revealed }) => (revealed ? { scene: { entities: bondScene(true) } } : {})
		},
		{
			short: 'Why it is acidic',
			chapter: 'prove',
			title: 'A shared charge makes a stable ion',
			body: [
				'Compare the ions left behind when each molecule loses $\\ce{H+}$. From ethanol you get the ethoxide ion, with the whole negative charge crammed onto <b>one oxygen</b>. It grabs a proton straight back, so ethanol hardly ionises at all.',
				'From ethanoic acid you get ethanoate, where the charge is <b>spread over two oxygens</b>. A spread-out charge is more stable, so the ion is happy to exist and the acid lets go of its $\\ce{H+}$. That is why carboxylic acids are acids and alcohols are not.'
			],
			callout: {
				kind: 'tip',
				text: 'The smaller the $\\mathrm{p}K_a$, the stronger the acid; each step of 1 is ten times. Ethanoic acid (4.7) gives up $\\ce{H+}$ about $10^{11}$ times more easily than ethanol (about 16).'
			},
			changes: [
				'− ethanoic acid and its labels',
				'+ the ethoxide ion',
				'~ the ethanoate ion moves right',
				'+ the comparison'
			],
			metrics: { ph: '?', ion: '?', grp: '–COOH vs –OH' },
			scene: {
				entities: {
					ethoxide: molecule(190, 150, draw(ETHOXIDE, 50), {
						mode: 'letters',
						atomTones: tones(8, [1], 'error'),
						charges: ['', '−'],
						chargeAngles: [0, 45]
					}),
					ethoxideL: text(180, 235, 'ethoxide: charge on one O', { size: 16 }),
					ion: ionMol(580, 150, 50, true),
					ionL: text(570, 235, 'ethanoate: charge shared by two O', { size: 16 }),
					compare: panel(
						120,
						285,
						560,
						[
							'$\\ce{CH3COOH <=> CH3COO- + H+}$',
							'ethanoic acid: pKa 4.7',
							'ethanol: pKa about 16 (about $10^{11}$ times weaker)'
						],
						{ size: 18, highlight: 0 }
					)
				}
			}
		},
		{
			short: 'How weak?',
			chapter: 'explore',
			title: 'Weak, even when concentrated',
			body: [
				'Drag the slider to change the concentration of both acids. Hydrochloric acid is <b>strong</b>: every HCl molecule gives away its $\\ce{H+}$. Ethanoic acid is <b>weak</b>: at 0.1 mol/dm³ only about 1.3% of its molecules are ionised, about 1 in 75, so its pH is 2.9, not 1.',
				'Make it more concentrated and the pH falls, but the share of molecules ionised gets <b>smaller</b>. At 1 mol/dm³ it is only 0.4%.'
			],
			callout: {
				kind: 'warn',
				text: 'Weak doesn’t mean dilute. “Weak” is about the share of molecules that ionise; “dilute” is about how much acid is in each dm³. 1 mol/dm³ ethanoic acid is concentrated and still weak.'
			},
			changes: [
				'− the ions',
				'+ two beakers with indicator',
				'+ concentration slider',
				'+ pH scale'
			],
			metrics: weakScene(0.1).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{
						key: 'c',
						label: 'Concentration (mol/dm³)',
						min: 0.01,
						max: 1,
						step: 0.01,
						value: 0.1,
						snaps: [0.01, 0.05, 0.1, 0.5, 1]
					}
				]
			},
			scene: weakScene(0.1).scene,
			live: (v) => weakScene(Number(v.c))
		},
		{
			short: 'Fizz with soda',
			chapter: 'insight',
			title: 'A test for carboxylic acids',
			body: [
				'Carboxylic acids react like other acids. Add baking soda, sodium hydrogencarbonate, to vinegar and it fizzes: the bubbles are <b>carbon dioxide</b>. The other product is a salt, sodium ethanoate.',
				'Alcohols are too weak to do this, so <b>fizzing with sodium hydrogencarbonate</b> is a quick test that tells a carboxylic acid from an alcohol.'
			],
			callout: {
				kind: 'tip',
				text: 'Baking soda (meetha soda) and vinegar make a safe fizz at home. Do it in a big bowl or sink: the foam spills over.'
			},
			changes: ['− beakers and pH scale', '+ a fizzing flask', '+ the equation'],
			metrics: { ph: '?', ion: '?', grp: '–COOH' },
			scene: {
				entities: {
					flask: glass('conical', 200, 340, {
						w: 150,
						h: 180,
						fill: 0.45,
						liquid: '#e9dcb5',
						liquidAlpha: 0.6,
						bubbles: 10,
						phase: 0.4,
						solid: 0.06,
						solidColor: '#f4f4f4'
					}),
					flaskL: text(200, 370, 'vinegar + baking soda', { size: 17 }),
					eq: panel(
						380,
						120,
						390,
						[
							'$\\ce{CH3COOH + NaHCO3 ->}$',
							'$\\ce{CH3COONa + H2O + CO2}$',
							'salt: sodium ethanoate',
							'ethanol: no fizz'
						],
						{ title: 'Acid + hydrogencarbonate', size: 18, highlight: 1 }
					)
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>The <b>carboxyl group</b> is $\\ce{-COOH}$: a C=O and an O–H on the same carbon. Names end in <b>-oic acid</b>.</li><li>Primary alcohols and aldehydes are oxidised to carboxylic acids (heat under reflux).</li><li>Losing $\\ce{H+}$ leaves a carboxylate ion whose charge is <b>shared</b> by two oxygens; both C–O bonds are equal. That shared charge makes –COOH acidic.</li><li>They are <b>weak</b> acids: 0.1 mol/dm³ ethanoic acid is only about 1.3% ionised, pH 2.9.</li><li>Weak is not the same as dilute.</li><li>With $\\ce{NaHCO3}$ they fizz out $\\ce{CO2}$ and make a salt: a test alcohols fail.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: a carboxylic acid joins an alcohol, and the smell of fruit appears.'
			},
			changes: ['− the flask', '+ acid and ion', '+ recap card'],
			metrics: { ph: '2.9', ion: '1.3%', grp: '–COOH' },
			scene: {
				entities: {
					recAcid: acidMol(230, 120, 2, 45),
					recAcidL: text(220, 195, 'acid', { size: 17 }),
					ion: ionMol(230, 300, 45, true),
					recIonL: text(220, 380, 'ion: charge shared', { size: 17 }),
					rules: panel(420, 60, 355, RECAP_RULES, { title: 'Rules', size: 18 })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'What is the name of $\\ce{CH3CH2CH2COOH}$?',
			choices: [
				{ text: 'propanoic acid' },
				{ text: 'butanoic acid', correct: true },
				{ text: 'butan-1-ol' },
				{ text: 'butanal' }
			],
			explain: 'Count every carbon, including the one in COOH: 4 carbons gives butanoic acid.'
		},
		{
			kind: 'choice',
			question: 'Which test tells ethanoic acid from ethanol?',
			choices: [
				{ text: 'Add sodium hydrogencarbonate: only the acid fizzes', correct: true },
				{ text: 'Add bromine water: only the acid decolourises it' },
				{ text: 'Smell them: only the acid has a smell' },
				{ text: 'Add water: only the acid dissolves' }
			],
			explain:
				'Carboxylic acids are strong enough to release carbon dioxide from hydrogencarbonate; alcohols are not.'
		},
		{
			kind: 'number',
			question:
				'6.0 g of ethanoic acid (Mr 60) reacts with excess sodium hydrogencarbonate: $\\ce{CH3COOH + NaHCO3 -> CH3COONa + H2O + CO2}$. What mass of carbon dioxide (Mr 44) forms?',
			answer: 4.4,
			tolerance: 0.05,
			unit: 'g',
			explain:
				'$6.0 \\div 60 = 0.10$ mol of acid gives 0.10 mol of $\\ce{CO2}$: $0.10 \\times 44 = 4.4$ g.'
		}
	]
};

// ── Step 4: bond lengths ───────────────────────────────────────────────────
function bondScene(revealed: boolean): Entities {
	return {
		acidB: acidMol(190, 210, 2, 60),
		acidB1: text(225, 182, 'C=O 0.121 nm', { size: 16, anchor: 'start' }),
		acidB2: text(225, 240, 'C–O 0.134 nm', { size: 16, anchor: 'start' }),
		lose: segment(375, 210, 445, 210, { width: 2.5, arrow: 'end' }),
		loseL: text(410, 188, 'lose $\\ce{H+}$', { size: 16 }),
		ion: ionMol(580, 210, 60, revealed),
		ionB1: text(615, 182, revealed ? '0.126 nm' : '? nm', {
			size: 16,
			anchor: 'start',
			tone: revealed ? 'result' : 'unknown'
		}),
		ionB2: text(615, 240, revealed ? '0.126 nm' : '? nm', {
			size: 16,
			anchor: 'start',
			tone: revealed ? 'result' : 'unknown'
		})
	};
}

export default lesson;
