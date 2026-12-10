import type { Entity, Tone } from '@dfs/engine';
import { element, ELEMENTS, glass, periodicTable } from '@dfs/kit-chem-2d';
import { panel, rect, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/02-periodic-table/07-transition-metals.md
 * Element cards are built as in lesson 01 (rect + symbol + the kit's relative
 * atomic mass). Solutions are chem-2d beakers with CSS liquid colours.
 *
 * Data book: mp Na 98, Fe 1538, Co 1495 °C; density Na 0.97, Fe 7.87,
 * Co 8.90 g/cm³ (7.87 ÷ 0.97 = 8.1). FeCl2: 2 × (−1) → Fe 2+; FeCl3: 3 × (−1)
 * → Fe 3+. 2H2O2 -> 2H2O + O2 balances (H 4, O 4).
 */

type Entities = Record<string, Entity>;

/** Groups 3–12 (d-block) tinted blue. */
const D_BLOCK: Record<string, Tone> = Object.fromEntries(
	ELEMENTS.filter((e) => e.block === 'd').map((e) => [e.symbol, 'blue'])
);

const C = {
	clear: '#c9d6df',
	blue: '#2f7fd0',
	paleGreen: '#a8d58a',
	yellowBrown: '#c98a2a',
	purple: '#7b2a8f',
	pink: '#e48aa8',
	peroxide: '#c9d6df'
};

const muted = { size: 16, tone: 'muted' as Tone, bold: false };

// ── Step 1: two beakers ────────────────────────────────────────────────────
const twoBeakers: Entities = {
	bCu: glass('beaker', 230, 300, {
		fill: 0.65,
		liquid: C.blue,
		liquidAlpha: 0.7,
		solid: 0.08,
		solidColor: '#1f5fa8'
	}),
	bNa: glass('beaker', 570, 300, {
		fill: 0.65,
		liquid: C.clear,
		liquidAlpha: 0.25,
		solid: 0.08,
		solidColor: '#d8d8d8'
	}),
	nCu: text(230, 330, 'copper sulfate', { size: 18 }),
	nCu2: text(230, 360, 'neela thotha', muted),
	nNa: text(570, 330, 'sodium chloride', { size: 18 }),
	nNa2: text(570, 360, 'table salt', muted),
	q: text(400, 200, '?', { size: 64, tone: 'unknown' })
};

// ── Step 3: element cards (lesson 01 style) ────────────────────────────────
function card(id: string, sym: string, x: number, y: number, fill: number): Entities {
	return {
		[`c${id}`]: rect(x - 35, y - 35, 70, 70, { tone: 'blue', fill, width: 1.5 }),
		[`c${id}S`]: text(x, y - 9, sym, { size: 26 }),
		[`c${id}M`]: text(x, y + 20, element(sym)!.mass, { size: 14, tone: 'muted', bold: false })
	};
}

function compareScene(revealed: boolean): Entities {
	const lines = (id: string, x: number, v: [string, string, string]) => ({
		[`${id}1`]: text(x, 220, `melting point: ${revealed ? v[0] : '?'}`, { size: 17 }),
		[`${id}2`]: text(x, 260, `density: ${revealed ? v[1] : '?'}`, { size: 17 }),
		[`${id}3`]: text(x, 300, `hardness: ${revealed ? v[2] : '?'}`, { size: 17 })
	});
	return {
		...card('Na', 'Na', 220, 130, 0.12),
		...card('Fe', 'Fe', 580, 130, 0.3),
		nmNa: text(220, 185, 'sodium', muted),
		nmFe: text(580, 185, 'iron', muted),
		...lines('pNa', 220, ['98 °C', '0.97 g/cm³', 'soft']),
		...lines('pFe', 580, ['1538 °C', '7.87 g/cm³', 'hard'])
	};
}

// ── Step 4: six solutions ──────────────────────────────────────────────────
interface Sol {
	id: string;
	formula: string;
	liquid: string;
	alpha: number;
	name: string;
	from: string;
	metal: string;
	colour: string;
}

const SOLS: Sol[] = [
	{
		id: 'sNaCl',
		formula: 'NaCl',
		liquid: C.clear,
		alpha: 0.25,
		name: 'sodium chloride: colourless',
		from: 'sodium is in group 1: no colour',
		metal: 'sodium',
		colour: 'colourless'
	},
	{
		id: 'sCuSO4',
		formula: 'CuSO4',
		liquid: C.blue,
		alpha: 0.7,
		name: 'copper(II) sulfate: blue',
		from: 'colour from copper, a transition metal',
		metal: 'copper',
		colour: 'blue'
	},
	{
		id: 'sFeSO4',
		formula: 'FeSO4',
		liquid: C.paleGreen,
		alpha: 0.6,
		name: 'iron(II) sulfate: pale green',
		from: 'colour from iron, a transition metal',
		metal: 'iron',
		colour: 'pale green'
	},
	{
		id: 'sFeCl3',
		formula: 'FeCl3',
		liquid: C.yellowBrown,
		alpha: 0.7,
		name: 'iron(III) chloride: yellow-brown',
		from: 'colour from iron, a transition metal',
		metal: 'iron',
		colour: 'yellow-brown'
	},
	{
		id: 'sKMnO4',
		formula: 'KMnO4',
		liquid: C.purple,
		alpha: 0.75,
		name: 'potassium permanganate: purple',
		from: 'colour from manganese, a transition metal',
		metal: 'manganese',
		colour: 'purple'
	},
	{
		id: 'sCoCl2',
		formula: 'CoCl2',
		liquid: C.pink,
		alpha: 0.7,
		name: 'cobalt chloride: pink',
		from: 'colour from cobalt, a transition metal',
		metal: 'cobalt',
		colour: 'pink'
	}
];

const SOL_X = [100, 220, 340, 460, 580, 700];

function rainbowScene(pick: string) {
	const s = SOLS.find((x) => x.id === pick);
	const entities: Entities = {};
	SOLS.forEach((sol, i) => {
		entities[sol.id] = glass('beaker', SOL_X[i]!, 250, {
			w: 90,
			h: 110,
			fill: 0.65,
			liquid: sol.liquid,
			liquidAlpha: sol.alpha
		});
		entities[`${sol.id}F`] = text(SOL_X[i]!, 280, `$\\ce{${sol.formula}}$`, {
			size: 17,
			tone: sol.id === pick ? 'result' : undefined
		});
	});
	entities.cap1 = text(400, 340, s ? s.name : 'tap a beaker', {
		size: 18,
		tone: s ? undefined : 'unknown'
	});
	if (s) entities.cap2 = text(400, 375, s.from, { ...muted, w: 420 });
	return {
		scene: { entities },
		metrics: { el: s ? s.metal : '?', mp: '?', dens: '?', colour: s ? s.colour : '?' }
	};
}

// ── Step 6: catalyst tubes ─────────────────────────────────────────────────
const tubes: Entities = {
	t1: glass('tube', 200, 300, {
		fill: 0.6,
		liquid: C.peroxide,
		liquidAlpha: 0.35,
		bubbles: 2,
		phase: 0.3
	}),
	t2: glass('tube', 400, 300, {
		fill: 0.6,
		liquid: C.peroxide,
		liquidAlpha: 0.35,
		bubbles: 12,
		phase: 0.6,
		solid: 0.08,
		solidColor: '#222222'
	}),
	t1N: text(200, 330, 'on its own', { size: 16 }),
	t2N: text(400, 330, 'with manganese(IV) oxide', { size: 16, w: 230 }),
	eq: text(620, 150, '$\\ce{2H2O2 -> 2H2O + O2}$', { size: 20 }),
	left: text(620, 210, 'powder left at the end:', muted),
	left2: text(620, 240, 'all of it', muted)
};

const RULES = [
	'Middle block: groups 3 to 12',
	'Hard, dense, high melting points',
	'Coloured compounds',
	'Often more than one ion',
	'Good catalysts'
];

const lesson: LessonInput = {
	id: 'transition-metals',
	title: 'Transition metals: strong, coloured, useful',
	summary:
		'Copper sulfate is bright blue, but table salt is white. Meet the big middle block of the periodic table, whose metals are hard, dense, colourful and great at speeding up reactions.',
	level: 'beginner',
	minutes: 9,
	version: 1,
	requires: ['metals-and-non-metals'],
	metrics: [
		{ key: 'el', label: 'Metal' },
		{ key: 'mp', label: 'Melting point' },
		{ key: 'dens', label: 'Density' },
		{ key: 'colour', label: 'Compounds' }
	],
	goals: [
		{ text: 'Find the transition metals in the periodic table', step: 2 },
		{
			text: 'Compare the physical properties of transition metals with group 1 metals',
			step: 3
		},
		{ text: 'Recognise that transition metals form coloured compounds', step: 4 },
		{ text: 'Work out the charge of a transition metal ion from a formula', step: 5 },
		{ text: 'Describe transition metals as catalysts', step: 6 }
	],
	steps: [
		{
			short: 'Blue or white?',
			chapter: 'problem',
			title: 'Why is copper sulfate blue when salt is white?',
			body: [
				'Copper sulfate, sold as neela thotha, forms deep blue crystals. Dissolve them in water and the water turns blue. Table salt is white, and salt water is colourless.',
				'Both are compounds of a metal: copper in one, sodium in the other. <b>Why is one so colourful and the other not?</b>'
			],
			callout: {
				kind: 'concept',
				text: 'Sodium is a group 1 metal. Copper belongs to a different family: the <b>transition metals</b>.'
			},
			changes: ['+ blue copper sulfate solution', '+ colourless salt solution', '+ the question'],
			metrics: { el: 'copper, sodium', mp: '?', dens: '?', colour: 'blue, white' },
			scene: { entities: twoBeakers }
		},
		{
			short: 'The middle block',
			chapter: 'insight',
			title: 'The big block in the middle',
			body: [
				'Between group 2 and group 13 sits a wide block of ten columns, groups 3 to 12. These are the <b>transition metals</b>. They include the metals you know best: iron, copper, nickel, zinc, silver and gold.',
				'They are the everyday metals of buildings, wires, coins, pots and jewellery.'
			],
			callout: {
				kind: 'tip',
				text: 'Steel is mostly iron. Copper carries electricity in almost every wire in your home. Gold and silver are prized because they react very little: gold stays shiny for centuries, and silver only slowly tarnishes.'
			},
			changes: ['− beakers and question', '+ full periodic table', '+ transition metals tinted'],
			metrics: { el: 'groups 3–12', mp: '?', dens: '?', colour: '?' },
			scene: {
				entities: {
					pt: periodicTable(58, 60, {
						layout: 'full',
						periods: 7,
						cell: 38,
						cellH: 36,
						groupLabels: true,
						tones: D_BLOCK,
						highlight: ['Fe', 'Cu', 'Ag', 'Au']
					}),
					cap: text(400, 365, 'transition metals: groups 3 to 12', { size: 18 })
				}
			}
		},
		{
			short: 'Iron or sodium?',
			chapter: 'predict',
			title: 'How does iron compare with sodium?',
			body: [
				'Sodium and iron are both metals. Sodium is soft enough to cut with a knife and melts at 98 °C. What do you expect of iron?'
			],
			revealBody: [
				'Iron melts at <b>1538 °C</b>, it is hard and strong, and at 7.87 g/cm³ it is about <b>8 times as dense</b> as sodium. A lump of iron sinks; a lump of sodium floats.'
			],
			callout: {
				kind: 'insight',
				text: 'Transition metals are typical of what most people call “metal”: hard, strong, dense and with high melting points. Group 1 metals are the unusual ones.'
			},
			changes: [
				'− periodic table',
				'+ sodium and iron cards',
				'~ (after you answer) the properties fill in'
			],
			metrics: { el: 'Na, Fe', mp: '?', dens: '?', colour: '?' },
			predict: {
				question: 'Compared with sodium, iron is…',
				choices: [
					{ text: 'harder, denser and melts at a much higher temperature', correct: true },
					{
						text: 'soft and light too: they are both metals',
						hint: 'Being metals doesn’t make them alike. Think of an iron nail: could you cut it with a knife?'
					},
					{
						text: 'about the same in every way',
						hint: 'Group 1 metals are unusual metals. Think of an iron pan on a flame: it doesn’t melt.'
					},
					{
						text: 'softer, with a lower melting point',
						hint: 'An iron pan sits on a gas flame without melting. Sodium would melt at 98 °C.'
					}
				]
			},
			scene: { entities: compareScene(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: compareScene(true) },
							metrics: { el: 'Na, Fe', mp: '98, 1538', dens: '0.97, 7.87', colour: '?' }
						}
					: {}
		},
		{
			short: 'Coloured compounds',
			chapter: 'explore',
			title: 'A rainbow of compounds',
			body: [
				'Here are solutions of six compounds. Tap each beaker to see what it is.',
				'Only one is colourless: sodium chloride, from group 1. Every coloured one contains a <b>transition metal</b>: copper, iron, manganese or cobalt. Most transition metal compounds are coloured, so the colour often gives the metal away.'
			],
			callout: {
				kind: 'tip',
				text: 'The purple in potassium permanganate, used in India to wash vegetables, comes from manganese, a transition metal. Potassium compounds on their own are white.'
			},
			changes: ['− the two cards', '+ six coloured solutions', '+ caption for the tapped beaker'],
			metrics: rainbowScene('').metrics,
			interact: {
				kind: 'tap',
				key: 'pick',
				label: 'Tap a beaker',
				mode: 'one',
				targets: SOLS.map((s) => s.id)
			},
			scene: rainbowScene('').scene,
			live: (v) => rainbowScene(typeof v.pick === 'string' ? v.pick : '')
		},
		{
			short: 'Two kinds of iron',
			chapter: 'derive',
			title: 'One metal, two different ions',
			body: [
				'An <b>ion</b> is an atom that has lost or gained electrons, so it has a charge. A compound has no overall charge, so the charges of its ions must add up to zero.',
				'Each chloride ion is −1. In $\\ce{FeCl2}$ two of them make −2, so the iron must be +2. In $\\ce{FeCl3}$ three make −3, so the iron is +3. Iron can form <b>two different ions</b>, and their compounds have different colours.'
			],
			callout: {
				kind: 'insight',
				text: 'Sodium only ever forms $\\ce{Na+}$. Transition metals often form more than one ion, so names carry a Roman numeral for the charge: copper(I) oxide, $\\ce{Cu2O}$, is red; copper(II) oxide, $\\ce{CuO}$, is black.'
			},
			changes: ['− the other beakers', '+ iron(II) and iron(III) chloride', '+ charge count'],
			metrics: { el: 'iron', mp: 1538, dens: 7.87, colour: 'pale green, yellow-brown' },
			scene: {
				entities: {
					sFeSO4: glass('beaker', 110, 260, {
						w: 90,
						h: 110,
						fill: 0.65,
						liquid: C.paleGreen,
						liquidAlpha: 0.6
					}),
					sFeCl3: glass('beaker', 250, 260, {
						w: 90,
						h: 110,
						fill: 0.65,
						liquid: C.yellowBrown,
						liquidAlpha: 0.7
					}),
					sFeSO4F: text(110, 290, '$\\ce{FeCl2}$', { size: 18 }),
					sFeCl3F: text(250, 290, '$\\ce{FeCl3}$', { size: 18 }),
					work: panel(
						360,
						80,
						410,
						[
							'each chloride ion is $\\ce{Cl-}$',
							'$\\ce{FeCl2}$: 2 × (−1) = −2, so iron is 2+',
							'$\\ce{FeCl3}$: 3 × (−1) = −3, so iron is 3+',
							'iron(II) = $\\ce{Fe^2+}$, iron(III) = $\\ce{Fe^3+}$'
						],
						{ title: 'Count the charges', size: 17, highlight: 3 }
					)
				}
			}
		},
		{
			short: 'Speeding things up',
			chapter: 'insight',
			title: 'Transition metals as catalysts',
			body: [
				'Hydrogen peroxide slowly breaks down into water and oxygen. Add a pinch of black <b>manganese(IV) oxide</b> and it fizzes with oxygen at once. At the end, filter and dry the powder: it is <b>all still there</b>.',
				'A substance that speeds up a reaction without being used up is a <b>catalyst</b>. Transition metals and their compounds are some of the best catalysts. With goggles and dilute hydrogen peroxide, this is a safe class experiment.'
			],
			callout: {
				kind: 'tip',
				text: 'Iron is the catalyst for making ammonia for fertilisers. Nickel helps turn vegetable oil into solid vanaspati. Platinum in a car’s exhaust turns poisonous gases into safer ones.'
			},
			changes: ['− iron beakers and panel', '+ two tubes of hydrogen peroxide', '+ equation'],
			metrics: { el: 'manganese', mp: '?', dens: '?', colour: 'black oxide' },
			scene: { entities: tubes }
		},
		{
			short: 'Spot one',
			chapter: 'technique',
			title: 'How to spot a transition metal',
			body: [
				'The table sums up the differences. High melting point, high density, coloured compounds, more than one ion and use as a catalyst all point to a <b>transition metal</b>.',
				'Metal X melts at 1495 °C, has a density of 8.90 g/cm³ and makes pink and blue compounds. Every clue says transition metal. It is <b>cobalt</b>.'
			],
			callout: {
				kind: 'warn',
				text: 'Not every compound of a transition metal is coloured. Zinc, at the right edge of the block, makes white compounds, like the zinc oxide in calamine lotion and sunscreen.'
			},
			changes: ['− the two tubes', '+ comparison table', '+ mystery metal X'],
			metrics: { el: 'cobalt', mp: 1495, dens: 8.9, colour: 'pink, blue' },
			scene: {
				entities: {
					cmp: table(
						30,
						60,
						[
							['Property', 'Sodium (group 1)', 'Iron (transition)'],
							['melting point', '98 °C', '1538 °C'],
							['density', '0.97 g/cm³', '7.87 g/cm³'],
							['hardness', 'soft', 'hard, strong'],
							['with water', 'fizzes fast', 'rusts slowly'],
							['compounds', 'white', 'often coloured'],
							['ions', '$\\ce{Na+}$ only', '$\\ce{Fe^2+}$, $\\ce{Fe^3+}$'],
							['catalyst', 'no', 'yes']
						],
						{ colW: [140, 190, 200], rowH: 40, size: 15, highlightCol: 2, tone: 'blue' }
					),
					x: panel(
						580,
						60,
						195,
						['melts at 1495 °C', '8.90 g/cm³', 'pink, blue compounds', '→ transition metal'],
						{ title: 'Metal X', size: 15, highlight: 3 }
					)
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>The <b>transition metals</b> are the middle block of the periodic table, groups 3 to 12: iron, copper, nickel, silver, gold and more.</li><li>Compared with group 1 metals they are hard, strong, dense and have high melting points (iron: 1538 °C, 7.87 g/cm³).</li><li>Most of their compounds are <b>coloured</b>: copper sulfate blue, iron(II) pale green, iron(III) yellow-brown.</li><li>They often form <b>more than one ion</b>: $\\ce{Fe^2+}$ in $\\ce{FeCl2}$, $\\ce{Fe^3+}$ in $\\ce{FeCl3}$. The charges in a compound add up to zero.</li><li>They and their compounds are good <b>catalysts</b>: they speed up reactions without being used up.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: put the whole table together and find the trends in atom size and reactivity across it.'
			},
			changes: [
				'− comparison table and metal X',
				'+ transition block on the table',
				'+ recap card'
			],
			metrics: { el: 'groups 3–12', mp: 'high', dens: 'high', colour: 'mostly coloured' },
			scene: {
				entities: {
					pt: periodicTable(30, 90, {
						layout: 'full',
						periods: 7,
						cell: 20,
						show: 'blank',
						tones: D_BLOCK
					}),
					cap: text(210, 270, 'groups 3–12: transition metals', { size: 16 }),
					rules: panel(410, 70, 365, RULES, { title: 'Rules', size: 17 })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'Rust is mostly $\\ce{Fe2O3}$, and each oxide ion is $\\ce{O^2-}$. What is the charge on each iron ion?',
			choices: [
				{ text: '$\\ce{Fe^2+}$' },
				{ text: '$\\ce{Fe^3+}$', correct: true },
				{ text: '$\\ce{Fe^6+}$' },
				{ text: '$\\ce{Fe+}$' }
			],
			explain:
				'Three oxide ions give $3 \\times (-2) = -6$. Two iron ions must cancel that, so each is +3.'
		},
		{
			kind: 'choice',
			question:
				'Manganese(IV) oxide makes hydrogen peroxide fizz with oxygen, and is all still there at the end. It is…',
			choices: [
				{ text: 'a catalyst', correct: true },
				{ text: 'a reactant that is used up' },
				{ text: 'an indicator' },
				{ text: 'a product of the reaction' }
			],
			explain:
				'A catalyst speeds up a reaction without being used up. Transition metals and their compounds are often good catalysts.'
		}
	]
};

export default lesson;
