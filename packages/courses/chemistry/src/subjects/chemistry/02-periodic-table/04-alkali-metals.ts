import type { Entity, Tone } from '@dfs/engine';
import { atom, glass, periodicTable, phColor, shellsOf } from '@dfs/kit-chem-2d';
import { chart, counter, panel, polygon, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/02-periodic-table/04-alkali-metals.md
 * Metal pieces, motion lines and the lilac flame are built from math-2d
 * (rect, counter, segment, polygon) on top of a chem-2d trough (glass).
 *
 * Data-book values: mp Li 181, Na 98, K 63, Rb 39, Cs 28 °C; density
 * Li 0.53, Na 0.97, K 0.86, Rb 1.53, Cs 1.93 g/cm³.
 * Equations: 2Na + 2H2O -> 2NaOH + H2; 4Na + O2 -> 2Na2O; Na -> Na+ + e-
 * (all balance in atoms and charge).
 */

type Entities = Record<string, Entity>;

interface Metal {
	name: string;
	mp: number;
	dens: number;
	react: string;
	caption: string;
	bubbles: number;
}

const METALS: Record<string, Metal> = {
	lithium: {
		name: 'lithium',
		mp: 181,
		dens: 0.53,
		react: 'fizzes steadily',
		caption: 'lithium: floats and fizzes steadily',
		bubbles: 3
	},
	sodium: {
		name: 'sodium',
		mp: 98,
		dens: 0.97,
		react: 'melts, whizzes',
		caption: 'sodium: melts into a ball, whizzes around',
		bubbles: 7
	},
	potassium: {
		name: 'potassium',
		mp: 63,
		dens: 0.86,
		react: 'lilac flame',
		caption: 'potassium: whizzes, bursts into lilac flame',
		bubbles: 12
	}
};

// ── Step 1: the oil jar ────────────────────────────────────────────────────
const jar: Entities = {
	jar: glass('beaker', 220, 340, { w: 170, h: 190, fill: 0.7, liquid: 'given', liquidAlpha: 0.25 }),
	lump0: rect(152, 318, 34, 20, { tone: 'muted', fill: 0.7 }),
	lump1: rect(194, 322, 30, 16, { tone: 'muted', fill: 0.7 }),
	lump2: rect(232, 316, 36, 22, { tone: 'muted', fill: 0.7 }),
	lump3: rect(204, 300, 26, 16, { tone: 'muted', fill: 0.7 }),
	jarN1: text(220, 375, 'sodium', { size: 18 }),
	jarN2: text(220, 400, 'stored under oil', { size: 16, tone: 'muted', bold: false })
};

// ── Step 4: the trough ─────────────────────────────────────────────────────
function trough(x: number, w: number, ph: number, bubbles: number): Entity {
	return glass('beaker', x, 330, {
		w,
		h: 150,
		fill: 0.7,
		liquid: phColor(ph),
		liquidAlpha: 0.45,
		bubbles,
		phase: 0.4
	});
}

/** The metal floating on the water surface (y ≈ 233), centred on x. */
function piece(key: string, x: number): Entities {
	if (key === 'lithium') return { li: rect(x - 11, 224, 22, 12, { tone: 'muted', fill: 0.8 }) };
	const out: Entities = {
		[key === 'sodium' ? 'na' : 'k']: counter(x, 228, { r: 9, tone: 'muted' }),
		mot0: segment(x - 40, 222, x - 20, 222, { tone: 'muted', width: 2.5 }),
		mot1: segment(x - 44, 234, x - 22, 234, { tone: 'muted', width: 2.5 })
	};
	if (key === 'potassium')
		out.flame = polygon(
			[x - 10, 218, x - 4, 190, x + 2, 204, x + 8, 180, x + 14, 204, x + 18, 218],
			{ tone: 'unknown', fill: 0.6 }
		);
	return out;
}

function waterScene(key: string) {
	const m = METALS[key] ?? METALS.sodium!;
	return {
		scene: {
			entities: {
				tr: trough(400, 300, 7, m.bubbles),
				...piece(m.name, 400),
				cap: text(400, 380, m.caption, { size: 17 })
			}
		},
		metrics: { el: m.name, mp: m.mp, dens: m.dens, react: m.react }
	};
}

// ── Step 3: the table with group 1 ─────────────────────────────────────────
const GROUP1: Record<string, Tone> = { Li: 'blue', Na: 'blue', K: 'blue' };

function tableScene(revealed: boolean): Entities {
	return {
		mt: periodicTable(200, 70, {
			layout: 'main',
			periods: 4,
			cell: 50,
			groupLabels: true,
			periodLabels: true,
			tones: GROUP1,
			highlight: revealed ? ['K'] : ['Li', 'Na', 'K']
		}),
		cap1: text(400, 300, 'same group, same one outer electron', { size: 16, bold: false }),
		cap2: text(400, 345, revealed ? 'most violent: potassium' : 'most violent: ?', {
			size: 18,
			tone: revealed ? 'result' : 'unknown'
		})
	};
}

// ── Step 6: three atoms ────────────────────────────────────────────────────
const alkaliAtom = (x: number, z: number, sym: string, nm: string) =>
	atom(x, 180, shellsOf(z), {
		nucleus: sym,
		r0: 26,
		gap: 18,
		crosses: 1,
		crossTone: 'accent',
		label: `${nm}: ${shellsOf(z).join(', ')}`
	});

const RULES = [
	'Soft, light, low melting points',
	'One outer electron, lost easily',
	'Metal + water → hydroxide + hydrogen',
	'Hydroxide solution is an alkali',
	'More reactive down the group'
];

const lesson: LessonInput = {
	id: 'alkali-metals',
	title: 'Group 1: metals that explode in water',
	summary:
		'Sodium is a metal you can cut with a butter knife, it floats on water, and it is kept under oil. Find out why group 1 metals are so wild, and why they get wilder down the group.',
	level: 'beginner',
	minutes: 9,
	version: 1,
	requires: ['groups-and-periods', 'ions'],
	metrics: [
		{ key: 'el', label: 'Element' },
		{ key: 'mp', label: 'Melting point' },
		{ key: 'dens', label: 'Density' },
		{ key: 'react', label: 'With water' }
	],
	goals: [
		{
			text: 'Describe the properties of group 1 metals: soft, low density, low melting point',
			step: 2
		},
		{ text: 'Describe how lithium, sodium and potassium react with water', step: 4 },
		{ text: 'Write and balance the equation for an alkali metal reacting with water', step: 5 },
		{ text: 'Explain why reactivity increases down group 1 using the outer electron', step: 6 },
		{ text: 'Use the trend to predict rubidium and caesium', step: 7 }
	],
	steps: [
		{
			short: 'Kept in oil',
			chapter: 'problem',
			title: 'Why is this metal kept under oil?',
			body: [
				'In a school lab, <b>sodium</b> is kept in a jar of oil. It is a metal, but you can cut it with a knife, and it is light enough to float on water.',
				'Iron and copper sit happily in the open air. <b>Why must sodium be kept away from air and water?</b>'
			],
			callout: {
				kind: 'concept',
				text: 'Sodium is in group 1 of the periodic table, with lithium, potassium, rubidium, caesium and francium. Together they are called the <b>alkali metals</b>.'
			},
			changes: ['+ jar of oil with sodium', '+ three facts and a question'],
			metrics: { el: 'sodium', mp: '?', dens: '?', react: '?' },
			scene: {
				entities: {
					...jar,
					f1: text(590, 120, 'cuts like cold butter', { size: 17 }),
					f2: text(590, 160, 'floats on water', { size: 17 }),
					f3: text(590, 200, 'kept away from air and water', { size: 17 }),
					q: text(590, 290, '?', { size: 64, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Soft and light',
			chapter: 'insight',
			title: 'Soft, light and quick to melt',
			body: [
				'Group 1 metals are unlike everyday metals. They are <b>soft</b> enough to cut with a knife, so light that they float on water, and they melt at low temperatures: potassium melts at 63 °C, cooler than a cup of tea.',
				'A freshly cut face shines like silver, then turns dull within a minute. The metal is reacting with oxygen in the air. That is why it is stored under oil.'
			],
			callout: {
				kind: 'tip',
				text: 'The dull coat is an oxide: $\\ce{4Na + O2 -> 2Na2O}$. Under oil, no air or water can reach the metal.'
			},
			changes: ['− jar and facts', '+ table of properties', '+ freshly cut and tarnished lumps'],
			metrics: { el: 'Li, Na, K', mp: '181, 98, 63', dens: '0.53, 0.97, 0.86', react: '?' },
			scene: {
				entities: {
					props: table(
						40,
						80,
						[
							['Metal', 'Density, g/cm³', 'Melting point, °C'],
							['lithium', '0.53', '181'],
							['sodium', '0.97', '98'],
							['potassium', '0.86', '63'],
							['water', '1.00', '0']
						],
						{ colW: [140, 150, 170], rowH: 44, size: 15, highlightRow: 4, tone: 'blue' }
					),
					cut: rect(595, 110, 110, 60, { tone: 'muted', fill: 0.6 }),
					cutFace: rect(595, 110, 36, 60, { tone: 'blue', fill: 0.35 }),
					cutN: text(650, 200, 'fresh cut: shiny', { size: 16 }),
					dull: rect(595, 250, 110, 60, { tone: 'muted', fill: 0.85 }),
					dullN: text(650, 340, 'a minute later: dull', { size: 16 })
				}
			}
		},
		{
			short: 'Which is wildest?',
			chapter: 'predict',
			title: 'Which reacts most violently with water?',
			body: [
				'Lithium, sodium and potassium are all in group 1, so they all react with water. But one reacts far more violently than the other two. Which?'
			],
			revealBody: [
				'<b>Potassium.</b> The reaction gets more violent as you go <b>down</b> the group. Lithium is the gentlest of the three. Watch them in the next step.'
			],
			callout: {
				kind: 'insight',
				text: 'Members of a family react in the same way, but not at the same speed. The trend down the group is part of the pattern.'
			},
			changes: [
				'− table and lumps',
				'+ periodic table with group 1 marked',
				'~ (after you answer) potassium highlighted'
			],
			metrics: { el: 'Li, Na, K', mp: '181, 98, 63', dens: '0.53, 0.97, 0.86', react: '?' },
			predict: {
				question: 'Which reacts most violently with water?',
				choices: [
					{
						text: 'lithium',
						hint: 'Lithium is the lightest, but light doesn’t mean reactive. It is actually the gentlest of the three.'
					},
					{
						text: 'sodium',
						hint: 'Sodium is fierce, but one of the others is fiercer still. Think about where it sits in the group.'
					},
					{ text: 'potassium', correct: true },
					{
						text: 'all the same: they are in the same group',
						hint: 'Same group means the same kind of reaction, but not the same speed. It changes steadily down the group.'
					}
				]
			},
			scene: { entities: tableScene(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: tableScene(true) },
							metrics: {
								el: 'Li, Na, K',
								mp: '181, 98, 63',
								dens: '0.53, 0.97, 0.86',
								react: 'K most violent'
							}
						}
					: {}
		},
		{
			short: 'Into the water',
			chapter: 'explore',
			title: 'Drop a tiny piece into water',
			body: [
				'A teacher drops a piece the size of a grain of rice into water. Switch between the three metals.',
				'<b>Lithium</b> floats and fizzes steadily. <b>Sodium</b> melts into a silvery ball and whizzes across the surface. <b>Potassium</b> whizzes too, and the gas it makes catches fire with a lilac flame. All three give off a gas and leave the water changed.'
			],
			callout: {
				kind: 'warn',
				text: 'This is a demonstration for a teacher only: a rice-grain-sized piece, a safety screen, goggles and a big trough of water. Rubidium and caesium react so violently that schools never use them.'
			},
			changes: ['− periodic table', '+ trough of water', '+ metal toggle'],
			metrics: waterScene('sodium').metrics,
			interact: {
				kind: 'toggle',
				key: 'metal',
				label: 'Metal',
				value: 'sodium',
				options: [
					{ value: 'lithium', label: 'lithium' },
					{ value: 'sodium', label: 'sodium' },
					{ value: 'potassium', label: 'potassium' }
				]
			},
			scene: waterScene('sodium').scene,
			live: (v) => waterScene(String(v.metal))
		},
		{
			short: 'The equation',
			chapter: 'derive',
			title: 'What the water turns into',
			body: [
				'The gas is <b>hydrogen</b>: collected in a test tube, it burns with a squeaky pop. What is left in the water is <b>sodium hydroxide</b>, which turns universal indicator purple. It is an <b>alkali</b>, which is how the alkali metals got their name.',
				'sodium + water → sodium hydroxide + hydrogen. Two sodium atoms and two water molecules make two NaOH and one $\\ce{H2}$: every atom is counted on both sides.'
			],
			callout: {
				kind: 'warn',
				text: 'The gas is hydrogen, not oxygen. The oxygen from the water stays behind, in the sodium hydroxide.'
			},
			changes: [
				'~ trough moves left',
				'~ water turns purple',
				'+ balanced equation and atom count'
			],
			metrics: { el: 'sodium', mp: 98, dens: 0.97, react: 'makes NaOH + H₂' },
			scene: {
				entities: {
					tr: trough(200, 260, 13, 7),
					...piece('sodium', 200),
					cap: text(200, 380, 'indicator turns purple: an alkali', { size: 16 }),
					work: panel(
						380,
						70,
						390,
						[
							'$\\ce{2Na + 2H2O -> 2NaOH + H2}$',
							'Na: 2 on the left, 2 on the right',
							'H: 4 on the left, 2 + 2 on the right',
							'O: 2 on the left, 2 on the right'
						],
						{ title: 'Count the atoms', size: 17, highlight: 0 }
					)
				}
			}
		},
		{
			short: 'Why down is wilder',
			chapter: 'derive',
			title: 'Why potassium is wilder than lithium',
			body: [
				'When an alkali metal reacts, each atom <b>gives away its one outer electron</b> and becomes an ion with a + charge: $\\ce{Na -> Na+ + e-}$.',
				'Going down the group, each atom has one more shell. The outer electron is further from the nucleus, and the inner shells shield it, so the nucleus holds it more weakly. It is <b>easier to lose</b>, so the metal reacts faster.'
			],
			callout: {
				kind: 'insight',
				text: 'The sodium in table salt and the potassium in a banana are ions, $\\ce{Na+}$ and $\\ce{K+}$. They have already given away their outer electron, so they are safe to eat.'
			},
			changes: [
				'− trough and panel',
				'+ three atoms with the outer electron marked',
				'+ trend arrow and ion equation'
			],
			metrics: {
				el: 'Li, Na, K',
				mp: '181, 98, 63',
				dens: '0.53, 0.97, 0.86',
				react: 'faster down the group'
			},
			scene: {
				entities: {
					li: alkaliAtom(140, 3, 'Li', 'lithium'),
					na: alkaliAtom(400, 11, 'Na', 'sodium'),
					k: alkaliAtom(660, 19, 'K', 'potassium'),
					trend: segment(140, 335, 660, 335, {
						tone: 'accent',
						width: 2.5,
						arrow: 'end',
						label: 'outer electron further out: easier to lose'
					}),
					ion: text(400, 395, '$\\ce{Na -> Na+ + e-}$', { size: 22 })
				}
			}
		},
		{
			short: 'The rest of the group',
			chapter: 'technique',
			title: 'Use the trend to predict',
			body: [
				'Down the group the melting point falls: 181 °C for lithium, 98 °C for sodium, 63 °C for potassium. Following the pattern, rubidium melts at 39 °C and <b>caesium at 28 °C</b>, so it would melt on a warm day.',
				'The reaction with water gets wilder too. Rubidium and caesium react explosively. Francium, at the bottom, is radioactive and so rare that almost none exists at any time.'
			],
			callout: {
				kind: 'tip',
				text: 'A trend lets you predict an element you have never seen, as Mendeleev did. Density mostly rises down the group, but potassium (0.86) is a little lighter than sodium (0.97): trends are a guide, not a law.'
			},
			changes: ['− the three atoms', '+ melting-point chart', '+ notes on Rb, Cs, Fr'],
			metrics: {
				el: 'Li to Cs',
				mp: '181 → 28',
				dens: '0.53 → 1.93',
				react: 'wilder down the group'
			},
			scene: {
				entities: {
					mpChart: chart(90, 80, 380, 260, ['Li', 'Na', 'K', 'Rb', 'Cs'], [[181, 98, 63, 39, 28]], {
						max: 200,
						values: true,
						ticks: 50,
						yLabel: 'melting point, °C',
						catTones: ['blue', 'blue', 'blue', 'accent', 'accent']
					}),
					notes: panel(
						520,
						80,
						260,
						['melting point falls', 'Rb, Cs: explode in water', 'Fr: radioactive, very rare'],
						{ title: 'Further down', size: 15 }
					)
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Group 1 metals are the <b>alkali metals</b>: soft, low density (Li, Na, K float on water) and low melting points.</li><li>They tarnish in air and are stored under oil.</li><li>With water they make a <b>hydroxide</b> and <b>hydrogen</b>: $\\ce{2Na + 2H2O -> 2NaOH + H2}$. The hydroxide solution is an alkali.</li><li>Each atom loses its one outer electron to form a + ion: $\\ce{Na -> Na+ + e-}$.</li><li>Down the group the outer electron is further out and easier to lose, so reactivity <b>increases</b>: lithium fizzes, potassium bursts into flame.</li><li>Melting point decreases down the group: caesium melts at 28 °C.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: group 17, the halogens, which do the opposite: they grab one electron.'
			},
			changes: ['− chart and notes', '+ group 1 on the table', '+ recap card'],
			metrics: {
				el: 'group 1',
				mp: '181 → 28',
				dens: '0.53 → 1.93',
				react: 'wilder down the group'
			},
			scene: {
				entities: {
					mt: periodicTable(60, 90, {
						layout: 'main',
						periods: 7,
						cell: 30,
						tones: { Li: 'blue', Na: 'blue', K: 'blue', Rb: 'blue', Cs: 'blue', Fr: 'blue' }
					}),
					cap: text(180, 330, 'group 1: the alkali metals', { size: 16 }),
					rules: panel(380, 70, 395, RULES, { title: 'Rules', size: 16 })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'Rubidium sits just below potassium in group 1. Compared with potassium, rubidium reacts with water…',
			choices: [
				{ text: 'more gently' },
				{ text: 'at the same speed' },
				{ text: 'more violently', correct: true },
				{ text: 'not at all' }
			],
			explain:
				'Down group 1 the outer electron is further from the nucleus and easier to lose, so rubidium reacts even more violently.'
		},
		{
			kind: 'choice',
			question: 'A tiny piece of lithium is dropped into water. What does it make?',
			choices: [
				{ text: 'Lithium hydroxide and hydrogen', correct: true },
				{ text: 'Lithium oxide and oxygen' },
				{ text: 'Lithium chloride and hydrogen' },
				{ text: 'Lithium hydroxide and oxygen' }
			],
			explain:
				'Every group 1 metal reacts with water to give its hydroxide, an alkali, and hydrogen gas.'
		}
	]
};

export default lesson;
