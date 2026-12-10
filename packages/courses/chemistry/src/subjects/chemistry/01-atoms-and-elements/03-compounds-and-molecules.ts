import type { Entity } from '@dfs/engine';
import { glass, molecule, preset, type MoleculeSpec } from '@dfs/kit-chem-2d';
import { counter, panel, rect, segment, table, text } from '@dfs/kit-math-2d';
import { tapped } from '../../../live';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/01-atoms-and-elements/03-compounds-and-molecules.md
 * Step 2 is one six-atom molecule (H, H, H, H, O, O) whose positions and
 * bond orders tween from 2 H₂ + O₂ to 2 H₂O, so the atoms visibly swap
 * partners. Salt boxes and the Fe/S pictures are rects and counters.
 *
 * Checks: 2H₂ + O₂ → 2H₂O (4 H, 2 O each side); 2Na + Cl₂ → 2NaCl (2 Na,
 * 2 Cl); Fe + S → FeS (1 Fe, 1 S). H₂O 3 atoms, CO₂ 3, CH₄ 5, NH₃ 4.
 */

type Entities = Record<string, Entity>;

// ── Step 2: atoms swap partners ────────────────────────────────────────────
// Water geometry (bond 50, angle 104.5°): H at (∓39.5, +30.6) from O.
const HX = 39.5;
const HY = 30.6;
const BEFORE = [-260, -60, -200, -60, -260, 60, -200, 60, 140, 0, 210, 0];
const AFTER = [
	-120 - HX,
	-15 + HY,
	-120 + HX,
	-15 + HY,
	120 - HX,
	-15 + HY,
	120 + HX,
	-15 + HY,
	-120,
	-15,
	120,
	-15
];
function swap(after: boolean) {
	const b = after ? 0 : 1;
	const a = after ? 1 : 0;
	const e: Entities = {
		mix: molecule(
			400,
			220,
			{
				els: ['H', 'H', 'H', 'H', 'O', 'O'],
				xy: after ? AFTER : BEFORE,
				bonds: [0, 1, b, 2, 3, b, 4, 5, 2 * b, 4, 0, a, 4, 1, a, 5, 2, a, 5, 3, a]
			},
			{ r: 24 }
		)
	};
	if (after) e.wl = text(400, 350, '2 water molecules', { size: 18 });
	else {
		e.hl = text(170, 350, '2 hydrogen molecules', { size: 18 });
		e.ol = text(575, 350, '1 oxygen molecule', { size: 18 });
	}
	return {
		scene: { entities: e },
		metrics: { atoms: after ? 3 : 2, kinds: after ? 2 : 1, type: '?' }
	};
}

// ── Step 4: four compounds ─────────────────────────────────────────────────
const FOUR: Record<
	string,
	{
		name: string;
		formula: string;
		preset: 'water' | 'carbon-dioxide' | 'methane' | 'ammonia';
		rows: string[][];
		atoms: number;
	}
> = {
	water: {
		name: 'water',
		formula: '$\\ce{H2O}$',
		preset: 'water',
		rows: [
			['H', '2'],
			['O', '1']
		],
		atoms: 3
	},
	co2: {
		name: 'carbon dioxide',
		formula: '$\\ce{CO2}$',
		preset: 'carbon-dioxide',
		rows: [
			['C', '1'],
			['O', '2']
		],
		atoms: 3
	},
	ch4: {
		name: 'methane',
		formula: '$\\ce{CH4}$',
		preset: 'methane',
		rows: [
			['C', '1'],
			['H', '4']
		],
		atoms: 5
	},
	nh3: {
		name: 'ammonia',
		formula: '$\\ce{NH3}$',
		preset: 'ammonia',
		rows: [
			['N', '1'],
			['H', '3']
		],
		atoms: 4
	}
};
function count(key: string) {
	const c = FOUR[key] ?? FOUR.water!;
	return {
		scene: {
			entities: {
				name: text(230, 70, c.name, { size: 24 }),
				model: molecule(230, 215, preset(c.preset, 70), { r: 28, lonePairs: [] }),
				formula: text(230, 360, c.formula, { size: 44 }),
				counts: table(470, 120, [['element', 'atoms'], ...c.rows, ['total', String(c.atoms)]], {
					colW: [150, 120],
					rowH: 48,
					header: true,
					highlightRow: 3,
					size: 20
				})
			}
		},
		metrics: { atoms: c.atoms, kinds: 2, type: 'compound' }
	};
}

// ── Step 5: salt from poison ───────────────────────────────────────────────
function box(
	id: string,
	x: number,
	title: string,
	l1: string,
	l2: string,
	tone?: 'unknown' | 'result'
): Entities {
	return {
		[`${id}Box`]: rect(x, 110, 200, 150, { tone: tone ?? 'blue', fill: 0.08 }),
		[`${id}T`]: text(x + 100, 145, title, { size: 20 }),
		[`${id}1`]: text(x + 100, 195, l1, { size: l2 ? 16 : 40, tone, bold: !l2 }),
		...(l2 ? { [`${id}2`]: text(x + 100, 225, l2, { size: 16, tone, bold: false }) } : {})
	};
}
function salt(revealed: boolean) {
	return {
		scene: {
			entities: {
				...box('na', 40, 'sodium', 'a soft, shiny metal', 'fizzes in water'),
				plus: text(270, 185, '+', { size: 30 }),
				...box('cl', 300, 'chlorine', 'a poisonous', 'green-yellow gas'),
				arr: segment(510, 185, 550, 185, { arrow: 'end' }),
				...(revealed
					? box('nacl', 560, 'sodium chloride', 'white crystals', 'table salt', 'result')
					: box('nacl', 560, 'sodium chloride', '?', '', 'unknown')),
				...(revealed ? { eq: text(400, 340, '$\\ce{2Na + Cl2 -> 2NaCl}$', { size: 28 }) } : {})
			}
		},
		metrics: { atoms: '—', kinds: 2, type: 'compound' }
	};
}

// ── Step 6: mixture vs compound ────────────────────────────────────────────
/** Seeded jitter in [−a, a]. */
const jit = (i: number, k: number, a: number) => {
	const s = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453;
	return ((s - Math.floor(s)) * 2 - 1) * a;
};
function ironSulfur(): Entities {
	const e: Entities = {
		mixBox: rect(40, 80, 290, 220, { tone: 'muted', fill: 0.05 }),
		cmpBox: rect(460, 80, 290, 220, { tone: 'muted', fill: 0.05 })
	};
	// Mixture: a loose 5 × 4 grid, jittered, kinds shuffled.
	for (let i = 0; i < 20; i++) {
		const iron = [0, 3, 5, 6, 9, 10, 12, 15, 17, 18].includes(i);
		e[`mx${i}`] = counter(
			80 + (i % 5) * 52 + jit(i, 1, 9),
			115 + Math.floor(i / 5) * 50 + jit(i, 2, 8),
			{
				r: 15,
				tone: iron ? 'muted' : 'accent',
				text: iron ? 'Fe' : 'S'
			}
		);
	}
	// Compound: a regular, alternating pattern.
	for (let i = 0; i < 20; i++) {
		const c = i % 5;
		const r = Math.floor(i / 5);
		const iron = (c + r) % 2 === 0;
		e[`cp${i}`] = counter(500 + c * 52, 115 + r * 50, {
			r: 15,
			tone: iron ? 'muted' : 'accent',
			text: iron ? 'Fe' : 'S'
		});
	}
	e.heat = segment(345, 190, 445, 190, { arrow: 'end', tone: 'error' });
	e.heatL = text(395, 165, 'heat', { size: 16, tone: 'error' });
	e.mixL = text(185, 330, 'mixture: a magnet pulls the iron out', { size: 15 });
	e.cmpL = text(605, 330, 'iron sulfide: a magnet can’t', { size: 15 });
	e.eq = text(400, 390, '$\\ce{Fe + S -> FeS}$', { size: 26 });
	return e;
}

// ── Step 7: spot the compounds ─────────────────────────────────────────────
const pair = (el: string, order: number, L = 55): MoleculeSpec => ({
	els: [el, el],
	xy: [-L / 2, 0, L / 2, 0],
	bonds: [0, 1, order]
});
const SIX: { id: string; spec: MoleculeSpec; formula: string; compound: boolean }[] = [
	{ id: 'm_o2', spec: pair('O', 2), formula: '$\\ce{O2}$', compound: false },
	{ id: 'm_h2o', spec: preset('water'), formula: '$\\ce{H2O}$', compound: true },
	{ id: 'm_co2', spec: preset('carbon-dioxide'), formula: '$\\ce{CO2}$', compound: true },
	{ id: 'm_n2', spec: pair('N', 3), formula: '$\\ce{N2}$', compound: false },
	{ id: 'm_nh3', spec: preset('ammonia'), formula: '$\\ce{NH3}$', compound: true },
	{ id: 'm_h2', spec: pair('H', 1, 45), formula: '$\\ce{H2}$', compound: false }
];
const SX = [160, 400, 640];
function spot(picked: Set<string>, revealed: boolean) {
	const e: Entities = {};
	SIX.forEach((m, i) => {
		const x = SX[i % 3]!;
		const y = i < 3 ? 125 : 285;
		e[m.id] = molecule(x, y, m.spec, { r: 20, lonePairs: [], label: m.formula });
		if (revealed ? m.compound : picked.has(m.id))
			e[`ring${i}`] = rect(x - 85, y - 45, 170, 122, { tone: 'result', fill: 0.08, dashed: true });
		if (revealed && m.compound)
			e[`cmp${i}`] = text(x, y + 100, 'compound', { size: 16, tone: 'result' });
	});
	return {
		scene: { entities: e },
		metrics: revealed
			? { atoms: '3 or 4', kinds: 2, type: 'compound' }
			: { atoms: '?', kinds: '?', type: '?' }
	};
}

const lesson: LessonInput = {
	id: 'compounds-and-molecules',
	title: 'Atoms join up: molecules and compounds',
	summary:
		'Hydrogen burns and oxygen makes things burn, yet together they make water, which puts fires out. See atoms swap partners, and learn to read a formula like H₂O.',
	level: 'beginner',
	minutes: 9,
	version: 1,
	requires: ['atoms'],
	metrics: [
		{ key: 'atoms', label: 'Atoms per molecule' },
		{ key: 'kinds', label: 'Elements in it' },
		{ key: 'type', label: 'Element or compound' }
	],
	goals: [
		{ text: 'Describe a molecule as two or more atoms joined together', step: 2 },
		{
			text: 'Tell an element from a compound by the kinds of atom in it, and read a formula',
			step: 3
		},
		{ text: 'Count the atoms of each element in a formula', step: 4 },
		{
			text: 'Explain that a compound has its own properties, unlike its elements and unlike a mixture',
			step: 6
		}
	],
	steps: [
		{
			short: 'Fire and water',
			chapter: 'problem',
			title: 'How can two fire gases make water?',
			body: [
				'Hydrogen is a gas that burns with a squeaky pop. Oxygen is the gas that makes things burn. When hydrogen burns in oxygen, the only thing made is <b>water</b>, which puts fires out.',
				'How can two gases that feed a fire make a liquid that stops one?'
			],
			callout: {
				kind: 'tip',
				text: 'Teachers test for hydrogen with a lighted splint at the mouth of a small test tube of the gas. The amount is tiny, so it only pops.'
			},
			changes: ['+ jars of hydrogen and oxygen', '+ a beaker of water', '+ a question mark'],
			metrics: { atoms: '?', kinds: '?', type: '?' },
			scene: {
				entities: {
					h2: glass('jar', 120, 300, { label: 'hydrogen' }),
					h2d: text(120, 355, 'burns with a pop', { size: 15, bold: false }),
					plus: text(220, 230, '+', { size: 30 }),
					o2: glass('jar', 320, 300, { label: 'oxygen' }),
					o2d: text(320, 355, 'makes things burn', { size: 15, bold: false }),
					arr: segment(400, 230, 490, 230, { arrow: 'end' }),
					water: glass('beaker', 620, 300, { fill: 0.6, liquid: 'blue', label: 'water' }),
					wd: text(620, 355, 'puts fires out', { size: 15, bold: false }),
					q: text(620, 100, '?', { size: 60, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Atoms swap partners',
			chapter: 'explore',
			title: 'Atoms join into molecules',
			body: [
				'Zoom in on hydrogen gas and you find its atoms in pairs, held tightly together. Oxygen atoms pair up too. A group of two or more atoms joined together is a <b>molecule</b>.',
				'Switch to “after burning”: the atoms <b>swap partners</b>. Each oxygen atom takes two hydrogen atoms, and the new molecule is water. No atoms appear or vanish; they only rearrange.'
			],
			callout: {
				kind: 'insight',
				text: 'Water is a new substance, made of a new kind of molecule, so it has new properties. That is why it puts fires out.'
			},
			changes: [
				'− jars and beaker',
				'+ hydrogen and oxygen molecules',
				'+ switch: before or after burning'
			],
			metrics: swap(false).metrics,
			interact: {
				kind: 'toggle',
				key: 'when',
				value: 'before',
				options: [
					{ value: 'before', label: 'Before burning' },
					{ value: 'after', label: 'After burning' }
				]
			},
			scene: swap(false).scene,
			live: (v) => swap(String(v.when) === 'after')
		},
		{
			short: 'Compounds and formulas',
			chapter: 'derive',
			title: 'Compounds and their formulas',
			body: [
				'Water is a <b>compound</b>: a substance made of two or more elements chemically joined. Hydrogen gas is still an element, because its molecules contain only one kind of atom.',
				'Every water molecule has 2 hydrogen atoms and 1 oxygen atom, so water’s <b>formula</b> is $\\ce{H2O}$. A small number after a symbol counts that element’s atoms; no number means 1. All water molecules are identical, so every drop of water, anywhere, has exactly 2 H for every 1 O.'
			],
			callout: {
				kind: 'concept',
				text: 'Hydrogen is $\\ce{H2}$ and oxygen is $\\ce{O2}$. The burning in step 1 is written $\\ce{2H2 + O2 -> 2H2O}$: 4 H atoms and 2 O atoms on each side.'
			},
			changes: ['− the six atoms', '+ a water molecule and its formula', '+ rules panel'],
			metrics: { atoms: 3, kinds: 2, type: 'compound' },
			scene: {
				entities: {
					w: molecule(200, 160, preset('water', 70), {
						r: 34,
						lonePairs: [],
						label: '1 water molecule'
					}),
					f: text(200, 300, '$\\ce{H2O}$', { size: 48 }),
					fH: text(200, 350, '2 hydrogen atoms', { size: 16, tone: 'blue' }),
					fO: text(200, 380, '1 oxygen atom: no number means 1', { size: 15, bold: false }),
					rules: panel(
						410,
						60,
						360,
						[
							'Element: one kind of atom',
							'Compound: 2 or more elements joined',
							'$\\ce{H2}$: 2 H atoms, an element',
							'$\\ce{H2O}$: 2 H + 1 O, a compound',
							'$\\ce{2H2 + O2 -> 2H2O}$'
						],
						{ highlight: 1 }
					)
				}
			}
		},
		{
			short: 'Count the atoms',
			chapter: 'explore',
			title: 'Read a formula, count the atoms',
			body: [
				'Here are four common compounds. Switch between them, count the atoms of each element in the model, and check the formula.',
				'The formula tells you everything. Methane, $\\ce{CH4}$, the main gas in CNG used by many buses and autos, has 1 carbon atom and 4 hydrogen atoms: <b>5 atoms</b> in every molecule.'
			],
			callout: {
				kind: 'tip',
				text: 'A big number in front, like the 2 in $\\ce{2H2O}$, counts whole molecules. A small number after a symbol counts atoms inside one molecule.'
			},
			changes: [
				'− water and panel',
				'+ a model, its formula and an atom count',
				'+ switch: four compounds'
			],
			metrics: count('water').metrics,
			interact: {
				kind: 'toggle',
				key: 'mol',
				value: 'water',
				options: [
					{ value: 'water', label: 'water' },
					{ value: 'co2', label: 'carbon dioxide' },
					{ value: 'ch4', label: 'methane' },
					{ value: 'nh3', label: 'ammonia' }
				]
			},
			scene: count('water').scene,
			live: (v) => count(String(v.mol))
		},
		{
			short: 'Salt from poison',
			chapter: 'predict',
			title: 'What is sodium chloride like?',
			body: [
				'Sodium is a soft, shiny metal that fizzes and can catch fire in water. Chlorine is a poisonous green-yellow gas. They join to make a compound, sodium chloride. What is sodium chloride like?'
			],
			revealBody: [
				'<b>It is table salt</b>: white crystals you sprinkle on food.',
				'A compound has <b>its own properties</b>, not a mix of its elements’ properties. The sodium and chlorine atoms are still there, but joined together they behave completely differently.'
			],
			callout: {
				kind: 'tip',
				text: 'Sodium and chlorine are both dangerous, so this is never tried at home. The salt we eat comes from sea water or from rock salt mines.'
			},
			changes: [
				'− model and table',
				'+ sodium, chlorine and a mystery compound',
				'~ (after you answer) the compound and its equation appear'
			],
			metrics: salt(false).metrics,
			predict: {
				question: 'Sodium chloride is…',
				choices: [
					{
						text: 'a poisonous, shiny metal',
						hint: 'That mixes the properties of the two elements. A compound is a new substance with properties of its own.'
					},
					{
						text: 'a green gas that fizzes in water',
						hint: 'That is the elements’ properties again. Joined atoms make something new.'
					},
					{ text: 'white crystals you eat: table salt', correct: true },
					{
						text: 'nothing: the two cancel each other out',
						hint: 'Elements that join don’t cancel out; they make a new substance. You eat this one every day.'
					}
				]
			},
			scene: salt(false).scene,
			live: ({ revealed }) => salt(revealed === true)
		},
		{
			short: 'Mixture or compound',
			chapter: 'insight',
			title: 'A mixture is not a compound',
			body: [
				'Stir iron filings into yellow sulfur powder and you get a <b>mixture</b>: the two are only mingled. A magnet pulls the iron straight back out.',
				'Heat the mixture and it glows as the elements join into a compound, <b>iron sulfide</b>, a black solid. Now a magnet can’t pull the iron out, because every iron atom is joined to a sulfur atom. (A teacher does this in a fume cupboard, because some sulfur burns to a choking gas.)'
			],
			callout: {
				kind: 'warn',
				text: 'A compound is not a mixture. In a mixture the parts keep their own properties, come in any amounts and separate easily. In a compound the elements are joined in a fixed ratio, and only a chemical change can split them.'
			},
			changes: ['− the three boxes', '+ an iron–sulfur mixture', '+ iron sulfide'],
			metrics: { atoms: '—', kinds: 2, type: 'compound' },
			scene: { entities: ironSulfur() }
		},
		{
			short: 'Spot the compounds',
			chapter: 'technique',
			title: 'Tap the compounds',
			body: [
				'Tap every molecule that is a compound. Look for two or more <b>different</b> kinds of atom, not only two or more atoms.'
			],
			callout: {
				kind: 'concept',
				text: 'Not every compound is made of molecules. In salt and iron sulfide, huge numbers of atoms join into one giant regular pattern. A later module shows how.'
			},
			changes: ['− mixture and iron sulfide', '+ six molecules to sort'],
			metrics: spot(new Set(), false).metrics,
			interact: {
				kind: 'tap',
				key: 'cmp',
				label: 'molecules',
				targets: SIX.map((m) => m.id),
				mode: 'many',
				answer: ['m_h2o', 'm_co2', 'm_nh3'],
				hints: [
					{ targets: ['m_o2'], text: 'Both atoms are oxygen. One kind of atom means an element.' },
					{ targets: ['m_n2'], text: 'Both atoms are nitrogen, so nitrogen gas is an element.' },
					{ targets: ['m_h2'], text: 'Two atoms, but both are hydrogen: an element.' }
				]
			},
			scene: spot(new Set(), false).scene,
			live: (v) => spot(new Set(tapped(v.cmp)), v.revealed === true)
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A <b>molecule</b> is two or more atoms joined together.</li><li>An element has only one kind of atom ($\\ce{H2}$, $\\ce{O2}$); a <b>compound</b> has two or more elements chemically joined ($\\ce{H2O}$, $\\ce{CO2}$).</li><li>In a <b>formula</b>, a small number after a symbol counts atoms; no number means 1.</li><li>A compound has a fixed ratio of elements and properties of its own.</li><li>A mixture is only mingled: its parts keep their properties and separate easily.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: how did scientists find out what atoms are like, when nobody can see one?'
			},
			changes: ['− six models', '+ water and carbon dioxide', '+ rules'],
			metrics: { atoms: 3, kinds: 2, type: 'compound' },
			scene: {
				entities: {
					w: molecule(130, 150, preset('water', 55), {
						r: 26,
						lonePairs: [],
						label: '$\\ce{H2O}$'
					}),
					c: molecule(200, 300, preset('carbon-dioxide', 55), { r: 26, label: '$\\ce{CO2}$' }),
					rules: panel(
						400,
						60,
						370,
						[
							'Molecule: atoms joined together',
							'Element: one kind of atom',
							'Compound: elements joined',
							'$\\ce{H2O}$: 2 H and 1 O per molecule',
							'A compound has its own properties'
						],
						{ title: 'Rules', size: 18 }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question: 'Sulfuric acid has the formula $\\ce{H2SO4}$. How many atoms are in one molecule?',
			answer: 7,
			unit: 'atoms',
			explain: '2 hydrogen + 1 sulfur + 4 oxygen = 7 atoms. No number after S means 1.'
		},
		{
			kind: 'choice',
			question:
				'Ozone, $\\ce{O3}$, has 3 atoms in each molecule. Is ozone an element or a compound?',
			choices: [
				{ text: 'A compound, because it has 3 atoms' },
				{ text: 'A mixture of oxygen atoms' },
				{ text: 'An element, because it has only one kind of atom', correct: true },
				{ text: 'A compound, because it is a gas' }
			],
			explain:
				'A compound needs two or more different elements joined. Ozone has only oxygen atoms, so it is an element.'
		}
	]
};

export default lesson;
