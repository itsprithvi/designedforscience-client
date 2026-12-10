import type { Entity, Tone } from '@dfs/engine';
import { atom, glass, molecule, periodicTable, shellsOf } from '@dfs/kit-chem-2d';
import { chart, counter, panel, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/02-periodic-table/05-halogens.md
 * Gas jars and test tubes are chem-2d `glass`; the bromine vapour is a light
 * math-2d rect inside the jar, the incoming electrons are counters.
 * Halogens are tinted 'accent', as in lesson 01.
 *
 * Boiling points (data book, rounded): F2 −188, Cl2 −34, Br2 59, I2 184 °C.
 * Equations (atoms and charge balance): Cl2 + 2KBr -> 2KCl + Br2;
 * Cl2 + 2KI -> 2KCl + I2; Br2 + 2KI -> 2KBr + I2; Cl2 + 2e- -> 2Cl-;
 * 2Na + Cl2 -> 2NaCl.
 */

type Entities = Record<string, Entity>;

const HALOGENS: Record<string, Tone> = {
	F: 'accent',
	Cl: 'accent',
	Br: 'accent',
	I: 'accent',
	At: 'accent'
};

// Liquid colours for the jars and tubes.
const C = {
	chlorine: '#b9d531',
	bromine: '#a3361c',
	vapour: '#e07b1a',
	iodineSolid: '#3a3242',
	pale: '#c9d6df',
	orange: '#e07b1a',
	brown: '#7a3b10',
	paleBrown: '#b07a4a',
	yellowOrange: '#e6a640',
	paleGreen: '#d6e88a'
};

// ── Step 1: three jars ─────────────────────────────────────────────────────
const jars: Entities = {
	jCl: glass('jar', 200, 320, { fill: 0.92, liquid: C.chlorine, liquidAlpha: 0.35 }),
	jBr: glass('jar', 400, 320, { fill: 0.22, liquid: C.bromine, liquidAlpha: 0.85 }),
	jBrV: rect(366, 205, 68, 80, { tone: 'given', fill: 0.25, width: 0 }),
	jI: glass('jar', 600, 320, { solid: 0.14, solidColor: C.iodineSolid }),
	nCl: text(200, 355, 'chlorine', { size: 18 }),
	nBr: text(400, 355, 'bromine', { size: 18 }),
	nI: text(600, 355, 'iodine', { size: 18 }),
	sCl: text(200, 385, 'gas', { size: 16, tone: 'muted', bold: false }),
	sBr: text(400, 385, 'liquid', { size: 16, tone: 'muted', bold: false }),
	sI: text(600, 385, 'solid', { size: 16, tone: 'muted', bold: false })
};

// ── Step 3: group 17 on the table ──────────────────────────────────────────
function tableScene(revealed: boolean): Entities {
	return {
		mt: periodicTable(216, 70, {
			layout: 'main',
			periods: 5,
			cell: 46,
			groupLabels: true,
			periodLabels: true,
			tones: HALOGENS,
			highlight: revealed ? ['F'] : ['F', 'Cl', 'Br', 'I']
		}),
		cap1: text(400, 335, 'group 17: seven outer electrons', { size: 16, bold: false }),
		cap2: text(400, 380, revealed ? 'most reactive: fluorine' : 'most reactive: ?', {
			size: 18,
			tone: revealed ? 'result' : 'unknown'
		})
	};
}

// ── Step 4: the displacement tubes ─────────────────────────────────────────
interface Added {
	el: string;
	state: string;
	bp: number;
	react: string;
	heading: string;
	/** Colour and result for the KCl, KBr and KI tubes. */
	tubes: [string, string][];
}

const NONE = 'no reaction';

const ADDED: Record<string, Added> = {
	chlorine: {
		el: 'chlorine',
		state: 'gas',
		bp: -34,
		react: 'pushes out Br, I',
		heading: 'add a few drops of: chlorine water',
		tubes: [
			[C.paleGreen, NONE],
			[C.orange, 'bromine set free'],
			[C.brown, 'iodine set free']
		]
	},
	bromine: {
		el: 'bromine',
		state: 'liquid',
		bp: 59,
		react: 'pushes out I',
		heading: 'add a few drops of: bromine water',
		tubes: [
			[C.yellowOrange, NONE],
			[C.yellowOrange, NONE],
			[C.brown, 'iodine set free']
		]
	},
	iodine: {
		el: 'iodine',
		state: 'solid',
		bp: 184,
		react: 'pushes out none',
		heading: 'add a few drops of: iodine solution',
		tubes: [
			[C.paleBrown, NONE],
			[C.paleBrown, NONE],
			[C.paleBrown, NONE]
		]
	}
};

const SALTS = ['KCl', 'KBr', 'KI'];
const TUBE_X = [200, 400, 600];

function tube(i: number, x: number, liquid: string, result: string): Entities {
	return {
		[`tb${i}`]: glass('tube', x, 290, { fill: 0.55, liquid, liquidAlpha: 0.7 }),
		[`tbN${i}`]: text(x, 320, `$\\ce{${SALTS[i]}}$`, { size: 18 }),
		[`tbR${i}`]: text(x, 355, result, {
			size: 15,
			w: 170,
			tone: result === NONE ? 'muted' : 'result',
			bold: result !== NONE
		})
	};
}

function swapScene(key: string) {
	const a = ADDED[key] ?? ADDED.chlorine!;
	const entities: Entities = {
		head: text(400, 70, a.heading, { size: 18 })
	};
	a.tubes.forEach(([liq, res], i) => Object.assign(entities, tube(i, TUBE_X[i]!, liq, res)));
	return {
		scene: { entities },
		metrics: { el: a.el, state: a.state, bp: a.bp, react: a.react }
	};
}

// ── Step 6: two halogen atoms ──────────────────────────────────────────────
function halogenAtom(id: string, x: number, z: number, sym: string, nm: string): Entities {
	const sh = shellsOf(z);
	const R = 26 + (sh.length - 1) * 18;
	const ex = x + R + 40;
	const ey = 190 - R - 20;
	return {
		[id]: atom(x, 190, sh, {
			nucleus: sym,
			r0: 26,
			gap: 18,
			outerTone: 'accent',
			label: `${nm}: ${sh.join(', ')}`
		}),
		[`${id}E`]: counter(ex, ey, { r: 7, tone: 'accent' }),
		[`${id}A`]: segment(ex - 9, ey + 9, x + R * 0.78 + 6, 190 - R * 0.78 - 6, {
			tone: 'accent',
			width: 2.5,
			arrow: 'end'
		})
	};
}

const RULES = [
	'Molecules of two atoms: $\\ce{Cl2}$',
	'Darker, higher boiling down the group',
	'Seven outer electrons: gain one',
	'Less reactive down the group',
	'More reactive one displaces the other'
];

const lesson: LessonInput = {
	id: 'halogens',
	title: 'Group 17: the halogens',
	summary:
		'A green gas, a red-brown liquid and a black solid all belong to one family. Find out what they share, and why the smallest one is the fiercest.',
	level: 'beginner',
	minutes: 9,
	version: 1,
	requires: ['groups-and-periods', 'ions'],
	metrics: [
		{ key: 'el', label: 'Element' },
		{ key: 'state', label: 'At 20 °C' },
		{ key: 'bp', label: 'Boils at' },
		{ key: 'react', label: 'Reactivity' }
	],
	goals: [
		{
			text: 'Describe the halogens: two-atom molecules, darker and higher boiling down the group',
			step: 2
		},
		{ text: 'Predict which halogen is the most reactive', step: 3 },
		{
			text: 'Use displacement reactions to put the halogens in order of reactivity',
			step: 4
		},
		{ text: 'Write and balance the equation for a displacement reaction', step: 5 },
		{ text: 'Explain why reactivity decreases down group 17 using the outer shell', step: 6 }
	],
	steps: [
		{
			short: 'One odd family',
			chapter: 'problem',
			title: 'Can a gas, a liquid and a solid be one family?',
			body: [
				'Chlorine is a yellow-green gas. Bromine is a red-brown liquid that gives off an orange vapour. Iodine is a grey-black solid. They could hardly look more different.',
				'Yet all three sit in <b>group 17</b> of the periodic table. <b>What makes them one family?</b>'
			],
			callout: {
				kind: 'concept',
				text: 'Group 17 holds fluorine, chlorine, bromine, iodine and astatine. Together they are called the <b>halogens</b>, from Greek words meaning “salt makers”.'
			},
			changes: ['+ three gas jars: chlorine, bromine, iodine', '+ the question'],
			metrics: { el: 'Cl, Br, I', state: 'gas, liquid, solid', bp: '?', react: '?' },
			scene: {
				entities: {
					...jars,
					top: text(400, 70, 'all three: group 17', { size: 18 }),
					q: text(400, 125, '?', { size: 48, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Darker going down',
			chapter: 'insight',
			title: 'Two atoms, darker and darker',
			body: [
				'Every halogen is made of <b>molecules of two atoms</b> joined together: $\\ce{F2}$, $\\ce{Cl2}$, $\\ce{Br2}$, $\\ce{I2}$. That is why chemists write chlorine as $\\ce{Cl2}$, not Cl.',
				'Going down the group, the colour gets <b>darker</b> and the boiling point rises, from −188 °C for fluorine to 184 °C for iodine. So the top two are gases, bromine is a liquid and iodine is a solid.'
			],
			callout: {
				kind: 'tip',
				text: 'You meet halogens every day. Chlorine kills germs in drinking water and swimming pools, fluoride in toothpaste protects teeth, and iodised salt has a little iodine added to keep your thyroid healthy.'
			},
			changes: ['− jars and question', '+ table of halogen properties', '+ chlorine molecule'],
			metrics: { el: 'F, Cl, Br, I', state: 'gas → solid', bp: '−188 → 184', react: '?' },
			scene: {
				entities: {
					props: table(
						30,
						70,
						[
							['Halogen', 'Formula', 'At 20 °C', 'Colour', 'Boils at'],
							['fluorine', '$\\ce{F2}$', 'gas', 'pale yellow', '−188 °C'],
							['chlorine', '$\\ce{Cl2}$', 'gas', 'yellow-green', '−34 °C'],
							['bromine', '$\\ce{Br2}$', 'liquid', 'red-brown', '59 °C'],
							['iodine', '$\\ce{I2}$', 'solid', 'grey-black', '184 °C']
						],
						{ colW: [110, 90, 90, 130, 110], rowH: 44, size: 15 }
					),
					cl2: molecule(670, 150, 'chlorine', { label: 'two atoms joined' }),
					trend: text(295, 330, 'down the group: darker colour, higher boiling point', {
						size: 16,
						bold: false
					})
				}
			}
		},
		{
			short: 'Which is fiercest?',
			chapter: 'predict',
			title: 'Which halogen is the most reactive?',
			body: [
				'In group 1, the metals get more reactive as you go down: potassium is wilder than lithium. The halogens are reactive too. Which one reacts most fiercely?'
			],
			revealBody: [
				'<b>Fluorine</b>, at the top. In group 17 the trend runs the other way: reactivity <b>decreases</b> down the group. Fluorine reacts with almost everything, even glass. Iodine is the gentlest of the four.'
			],
			callout: {
				kind: 'insight',
				text: 'A trend down a group depends on what the atoms do when they react. Group 1 atoms lose an electron; halogen atoms gain one. You will see why that flips the trend in step 6.'
			},
			changes: [
				'− table and molecule',
				'+ periodic table with group 17 marked',
				'~ (after you answer) fluorine highlighted'
			],
			metrics: { el: 'F, Cl, Br, I', state: 'gas → solid', bp: '−188 → 184', react: '?' },
			predict: {
				question: 'Which halogen is the most reactive?',
				choices: [
					{ text: 'fluorine', correct: true },
					{
						text: 'chlorine',
						hint: 'Chlorine is very reactive, but one halogen is fiercer still. Look at the very top of the group.'
					},
					{
						text: 'iodine',
						hint: 'In group 1 the bottom element is the most reactive, but halogens react by gaining an electron, and that trend runs the other way.'
					},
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
								el: 'F, Cl, Br, I',
								state: 'gas → solid',
								bp: '−188 → 184',
								react: 'F most reactive'
							}
						}
					: {}
		},
		{
			short: 'Who pushes whom?',
			chapter: 'explore',
			title: 'Test the order with a swap',
			body: [
				'A teacher adds a few drops of a halogen dissolved in water to three salt solutions: potassium chloride, bromide and iodide. Switch between the three halogens.',
				'When a colour change shows a new halogen has appeared, the added halogen has <b>pushed it out</b> of its compound. Chlorine pushes out bromine and iodine. Bromine pushes out only iodine. Iodine pushes out nothing.'
			],
			callout: {
				kind: 'warn',
				text: 'Chlorine and bromine are poisonous to breathe. A teacher uses only weak solutions in water, a few drops at a time, with goggles and a fume cupboard. Fluorine is far too dangerous for any school.'
			},
			changes: ['− periodic table', '+ three test tubes of salt solution', '+ halogen toggle'],
			metrics: swapScene('chlorine').metrics,
			interact: {
				kind: 'toggle',
				key: 'add',
				label: 'Add',
				value: 'chlorine',
				options: [
					{ value: 'chlorine', label: 'chlorine water' },
					{ value: 'bromine', label: 'bromine water' },
					{ value: 'iodine', label: 'iodine solution' }
				]
			},
			scene: swapScene('chlorine').scene,
			live: (v) => swapScene(String(v.add))
		},
		{
			short: 'The swap equation',
			chapter: 'derive',
			title: 'Writing the swap',
			body: [
				'chlorine + potassium bromide → potassium chloride + bromine. The chlorine takes bromine’s place next to the potassium, and the bromine is left free, coloured orange. This is called a <b>displacement reaction</b>.',
				'One $\\ce{Cl2}$ molecule meets two KBr. It makes two KCl and one $\\ce{Br2}$. Count each kind of atom: the same on both sides.'
			],
			callout: {
				kind: 'tip',
				text: 'A more reactive halogen always displaces a less reactive one from its compound, never the other way round. So the swaps put the halogens in order: chlorine, then bromine, then iodine.'
			},
			changes: [
				'− KCl and KI tubes',
				'~ KBr tube moves left',
				'+ balanced equation and atom count'
			],
			metrics: { el: 'chlorine', state: 'gas', bp: -34, react: 'Cl > Br > I' },
			scene: {
				entities: {
					...tube(1, 140, C.orange, 'bromine set free'),
					work: panel(
						300,
						80,
						470,
						[
							'$\\ce{Cl2 + 2KBr -> 2KCl + Br2}$',
							'Cl: 2 on the left, 2 on the right',
							'K: 2 on the left, 2 on the right',
							'Br: 2 on the left, 2 on the right'
						],
						{ title: 'Count the atoms', size: 17, highlight: 0 }
					),
					rule: text(535, 330, 'the more reactive halogen takes the other’s place', {
						size: 16,
						bold: false
					})
				}
			}
		},
		{
			short: 'Why up is fiercer',
			chapter: 'derive',
			title: 'Why fluorine is fiercer than chlorine',
			body: [
				'A halogen atom has <b>seven</b> outer electrons, one short of a full shell of eight. When it reacts, each atom <b>gains one electron</b> and becomes an ion with a − charge: $\\ce{Cl2 + 2e- -> 2Cl-}$.',
				'The new electron is pulled in by the positive nucleus. In fluorine the outer shell is close to the nucleus, so the pull is strong. Down the group, each atom has one more shell, the outer shell is further out and shielded by inner shells, so the pull is weaker and the atom reacts <b>more slowly</b>.'
			],
			callout: {
				kind: 'insight',
				text: 'The chloride in table salt, $\\ce{Cl-}$, has already gained its extra electron, so it no longer reacts like chlorine gas. That is why salt is safe to eat.'
			},
			changes: [
				'− tube and panel',
				'+ fluorine and chlorine atoms with an incoming electron',
				'+ trend arrow and ion equation'
			],
			metrics: {
				el: 'F, Cl',
				state: 'gas',
				bp: '−188, −34',
				react: 'less reactive down the group'
			},
			scene: {
				entities: {
					...halogenAtom('f', 230, 9, 'F', 'fluorine'),
					...halogenAtom('cl', 540, 17, 'Cl', 'chlorine'),
					trend: segment(230, 330, 540, 330, {
						tone: 'accent',
						width: 2.5,
						arrow: 'end',
						label: 'outer shell further out: weaker pull on a new electron'
					}),
					ion: text(400, 395, '$\\ce{Cl2 + 2e- -> 2Cl-}$', { size: 22 })
				}
			}
		},
		{
			short: 'The last halogen',
			chapter: 'technique',
			title: 'Use the trends to predict astatine',
			body: [
				'The boiling point climbs steadily down the group: −188, −34, 59, 184 °C. Astatine sits below iodine, so it should boil <b>above 184 °C</b> and be a dark solid at room temperature.',
				'Reactivity falls down the group, so astatine should be the <b>least reactive</b> halogen. It could not push iodine out of potassium iodide. Astatine is radioactive and so rare that these predictions are hard to test.'
			],
			callout: {
				kind: 'tip',
				text: 'Every halogen reacts with metals to make salts, which is how the family got its name: $\\ce{2Na + Cl2 -> 2NaCl}$. Sodium gives an electron, chlorine takes it.'
			},
			changes: ['− the two atoms', '+ boiling-point chart', '+ predictions for astatine'],
			metrics: {
				el: 'F to At',
				state: 'gas → solid',
				bp: '−188 → above 184',
				react: 'least: astatine'
			},
			scene: {
				entities: {
					bpChart: chart(90, 80, 380, 260, ['F', 'Cl', 'Br', 'I'], [[-188, -34, 59, 184]], {
						min: -200,
						max: 200,
						ticks: 100,
						marks: ['−188', '−34', '59', '184'],
						yLabel: 'boiling point, °C',
						catTones: ['accent', 'accent', 'accent', 'accent']
					}),
					at: panel(
						520,
						80,
						255,
						[
							'below iodine in group 17',
							'boils above 184 °C',
							'a dark solid',
							'least reactive halogen',
							'cannot displace iodine'
						],
						{ title: 'Astatine, At', size: 15 }
					)
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Group 17 elements are the <b>halogens</b>: molecules of two atoms, $\\ce{F2}$, $\\ce{Cl2}$, $\\ce{Br2}$, $\\ce{I2}$.</li><li>Down the group the colour gets darker and the boiling point rises: two gases, a liquid (bromine) and a solid (iodine).</li><li>Each atom has seven outer electrons and <b>gains one</b> to form a − ion: $\\ce{Cl2 + 2e- -> 2Cl-}$.</li><li>Down the group the outer shell is further out and pulls a new electron more weakly, so reactivity <b>decreases</b>: fluorine is the fiercest.</li><li>A more reactive halogen <b>displaces</b> a less reactive one: $\\ce{Cl2 + 2KBr -> 2KCl + Br2}$.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: group 18, the noble gases, whose atoms already have a full outer shell.'
			},
			changes: ['− chart and panel', '+ group 17 on the table', '+ recap card'],
			metrics: {
				el: 'group 17',
				state: 'gas → solid',
				bp: '−188 → 184',
				react: 'less reactive down the group'
			},
			scene: {
				entities: {
					mt: periodicTable(60, 90, {
						layout: 'main',
						periods: 7,
						cell: 30,
						tones: HALOGENS
					}),
					cap: text(180, 330, 'group 17: the halogens', { size: 16 }),
					rules: panel(380, 70, 395, RULES, { title: 'Rules', size: 16 })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'A few drops of bromine water are added to potassium iodide solution. What happens?',
			choices: [
				{ text: 'Nothing: bromine is less reactive than iodine' },
				{ text: 'Bromine pushes out iodine, making potassium bromide', correct: true },
				{ text: 'Iodine pushes out bromine' },
				{ text: 'Chlorine is given off' }
			],
			explain:
				'Bromine is above iodine, so it is more reactive and displaces it: $\\ce{Br2 + 2KI -> 2KBr + I2}$.'
		},
		{
			kind: 'choice',
			question: 'When a fluorine atom reacts, it…',
			choices: [
				{ text: 'loses one electron to form $\\ce{F+}$' },
				{ text: 'gains one electron to form $\\ce{F-}$', correct: true },
				{ text: 'loses all seven outer electrons' },
				{ text: 'gains two electrons to form $\\ce{F^2-}$' }
			],
			explain:
				'A halogen atom has seven outer electrons, one short of a full shell, so it gains one electron and becomes a − ion.'
		}
	]
};

export default lesson;
