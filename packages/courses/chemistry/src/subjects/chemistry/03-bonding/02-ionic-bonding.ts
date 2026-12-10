import type { Entity } from '@dfs/engine';
import { atom, glass, shellAngles } from '@dfs/kit-chem-2d';
import { counter, panel, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/03-bonding/02-ionic-bonding.md
 * Same drawing style as why-atoms-bond: shells r0 30, gap 22; metals and
 * positive ions `accent` (their electrons are crosses), non-metals and
 * negative ions `teal` (electrons are blue dots).
 *
 * Numbers: Na⁺ 11 p − 10 e = +1; Cl⁻ 17 p − 18 e = −1; Mg²⁺ 12 − 10; O²⁻ 8 − 10;
 * 2Na + Cl2 → 2NaCl and 2Mg + O2 → 2MgO balance. Ion radii 102 and 181 pm → r 30, 53.
 */

type Entities = Record<string, Entity>;

const R = { r0: 30, gap: 22 };
const METAL = { nucleusTone: 'accent', electron: 'cross', electronTone: 'accent' } as const;
const NONMETAL = { nucleusTone: 'teal', crossTone: 'accent' } as const;

function saltGrid(): Entities {
	const out: Entities = {};
	for (let i = 0; i < 4; i++)
		for (let j = 0; j < 4; j++)
			out[`s${i}${j}`] = counter(561 + i * 26, 191 + j * 26, {
				r: 11,
				tone: (i + j) % 2 ? 'teal' : 'accent'
			});
	return out;
}

/** Sodium and chlorine before (atoms, with the arrow) or after (ions) the transfer. */
function pairScene(after: boolean): Entities {
	const out: Entities = {
		na: atom(220, 210, after ? [2, 8] : [2, 8, 1], {
			...R,
			...METAL,
			nucleus: 'Na',
			angles: [shellAngles(2, 30), shellAngles(8, 52), [0]],
			...(after ? { charge: '+' } : {})
		}),
		cl: atom(560, 210, after ? [2, 8, 8] : [2, 8, 7], {
			...R,
			...NONMETAL,
			nucleus: 'Cl',
			...(after ? { crosses: 1, charge: '−' } : {})
		}),
		naL: text(220, 322, after ? '$\\ce{Na+}$: 2, 8' : 'sodium 2, 8, 1', { size: 18 }),
		clL: text(560, 322, after ? '$\\ce{Cl-}$: 2, 8, 8' : 'chlorine 2, 8, 7', { size: 18 }),
		naN: text(220, 352, after ? '11 protons, 10 electrons' : '11 protons, 11 electrons', {
			size: 16,
			tone: 'muted'
		}),
		clN: text(560, 352, after ? '17 protons, 18 electrons' : '17 protons, 17 electrons', {
			size: 16,
			tone: 'muted'
		})
	};
	if (!after) out.move = segment(304, 210, 474, 210, { tone: 'accent', width: 2.5, arrow: 'end' });
	return out;
}

// ── Step 5: three pairs ─────────────────────────────────────────────────────
type Pair = 'nacl' | 'mgo' | 'lif';

const PAIRS: Record<
	Pair,
	{
		m: string;
		mShells: number[];
		mCharge: string;
		n: string;
		nShells: number[];
		nCharge: string;
		moved: number;
		lines: string[];
		metrics: Record<string, string | number>;
	}
> = {
	nacl: {
		m: 'Na',
		mShells: [2, 8],
		mCharge: '+',
		n: 'Cl',
		nShells: [2, 8, 8],
		nCharge: '−',
		moved: 1,
		lines: [
			'Na: 2, 8, 1 → $\\ce{Na+}$: 2, 8',
			'Cl: 2, 8, 7 → $\\ce{Cl-}$: 2, 8, 8',
			'1 electron moves: $\\ce{NaCl}$'
		],
		metrics: { pos: '+1', neg: '−1', total: 0 }
	},
	mgo: {
		m: 'Mg',
		mShells: [2, 8],
		mCharge: '2+',
		n: 'O',
		nShells: [2, 8],
		nCharge: '2−',
		moved: 2,
		lines: [
			'Mg: 2, 8, 2 → $\\ce{Mg^2+}$: 2, 8',
			'O: 2, 6 → $\\ce{O^2-}$: 2, 8',
			'2 electrons move: $\\ce{MgO}$'
		],
		metrics: { pos: '+2', neg: '−2', total: 0 }
	},
	lif: {
		m: 'Li',
		mShells: [2],
		mCharge: '+',
		n: 'F',
		nShells: [2, 8],
		nCharge: '−',
		moved: 1,
		lines: [
			'Li: 2, 1 → $\\ce{Li+}$: 2',
			'F: 2, 7 → $\\ce{F-}$: 2, 8',
			'1 electron moves: $\\ce{LiF}$'
		],
		metrics: { pos: '+1', neg: '−1', total: 0 }
	}
};

function pairsScene(p: Pair): Entities {
	const d = PAIRS[p];
	return {
		m: atom(260, 160, d.mShells, { ...R, ...METAL, nucleus: d.m, charge: d.mCharge }),
		n: atom(540, 160, d.nShells, {
			...R,
			...NONMETAL,
			nucleus: d.n,
			crosses: d.moved,
			charge: d.nCharge
		}),
		work: panel(100, 290, 600, d.lines, { size: 18, highlight: 2 })
	};
}

const lesson: LessonInput = {
	id: 'ionic-bonding',
	title: 'Ionic bonding: giving and taking electrons',
	summary:
		'A soft metal that fizzes in water and a poisonous green gas make the salt on your plate. Follow one electron to see how.',
	level: 'beginner',
	minutes: 8,
	version: 1,
	requires: ['why-atoms-bond', 'ions'],
	metrics: [
		{ key: 'pos', label: 'Metal ion' },
		{ key: 'neg', label: 'Non-metal ion' },
		{ key: 'total', label: 'Total charge' }
	],
	goals: [
		{ text: 'Follow one electron from a sodium atom to a chlorine atom', step: 2 },
		{
			text: 'Work out the charges of the ions formed, by counting protons and electrons',
			step: 4
		},
		{
			text: 'Show electron transfer for other metals and non-metals, including two electrons for magnesium oxide',
			step: 5
		},
		{ text: 'Describe the ionic bond as the attraction between oppositely charged ions', step: 6 },
		{ text: 'Explain why the ions in salt are safe when the elements are not', step: 7 }
	],
	steps: [
		{
			short: 'Poison to salt',
			chapter: 'problem',
			title: 'How do a dangerous metal and a poison make salt?',
			body: [
				'Sodium is a soft, shiny metal. It reacts so fast with water and air that it is kept under oil. Chlorine is a yellow-green gas that is poisonous to breathe.',
				'When they react, they make <b>sodium chloride</b>: white table salt, which you eat every day. How can two dangerous elements make something safe? And what holds the salt together?'
			],
			callout: {
				kind: 'concept',
				text: 'Teachers show this reaction with a tiny piece of sodium, in a fume cupboard behind a safety screen. Never try it yourself.'
			},
			changes: ['+ sodium', '+ chlorine', '+ salt', '+ the equation'],
			metrics: { pos: '?', neg: '?', total: '?' },
			scene: {
				entities: {
					sodium: rect(70, 240, 90, 50, { tone: 'muted', fill: 0.45 }),
					naL: text(115, 330, 'sodium', { size: 18 }),
					naN: text(115, 356, 'soft metal, kept in oil', { size: 15, tone: 'muted' }),
					plus: text(215, 250, '+', { size: 28 }),
					jar: glass('jar', 300, 300, { fill: 0.95, liquid: '#c5d94a', liquidAlpha: 0.45 }),
					clL: text(300, 330, 'chlorine', { size: 18 }),
					clN: text(300, 356, 'poisonous gas', { size: 15, tone: 'muted' }),
					arrow: segment(380, 230, 460, 230, { width: 2.5, arrow: 'end' }),
					...saltGrid(),
					sL: text(600, 330, 'salt', { size: 18 }),
					sN: text(600, 356, 'safe to eat', { size: 15, tone: 'muted' }),
					eq: text(400, 405, '$\\ce{2Na + Cl2 -> 2NaCl}$', { size: 22 })
				}
			}
		},
		{
			short: 'Meet the atoms',
			chapter: 'explore',
			title: 'One atom has one too many, the other one too few',
			body: [
				'Sodium has <b>1</b> outer electron. Chlorine has <b>7</b>, one short of a full shell. From the last lesson: sodium loses 1, chlorine gains 1.',
				'So the electron moves from sodium to chlorine. We draw sodium’s electrons as crosses and chlorine’s as dots, so you can follow the one that moves. Real electrons are all identical.'
			],
			changes: [
				'− sodium, chlorine and salt pictures',
				'+ sodium atom (crosses)',
				'+ chlorine atom (dots)',
				'+ arrow for the moving electron'
			],
			metrics: { pos: 0, neg: 0, total: 0 },
			scene: { entities: pairScene(false) }
		},
		{
			short: 'Plus or minus?',
			chapter: 'predict',
			title: 'What charges do they end up with?',
			body: [
				'The electron moves across. Electrons are negative, protons positive. What charge does each atom have now?'
			],
			revealBody: [
				'Sodium lost a negative electron, so it now has more positive protons than electrons: <b>+1</b>. Chlorine gained a negative electron: <b>−1</b>.',
				'Charged atoms are called <b>ions</b>. Both now have full outer shells: $\\ce{Na+}$ is 2, 8 and $\\ce{Cl-}$ is 2, 8, 8.'
			],
			changes: [
				'~ (after you answer) the electron moves',
				'~ sodium becomes $\\ce{Na+}$',
				'~ chlorine becomes $\\ce{Cl-}$'
			],
			metrics: { pos: '?', neg: '?', total: '?' },
			predict: {
				question: 'After the electron moves from sodium to chlorine…',
				choices: [
					{
						text: 'sodium is −1, chlorine is +1',
						hint: 'Electrons are negative. Losing a negative electron leaves sodium with more positive protons than electrons.'
					},
					{ text: 'sodium is +1, chlorine is −1', correct: true },
					{
						text: 'both stay neutral',
						hint: 'Count them: sodium now has 11 protons but only 10 electrons, so the charges no longer cancel.'
					},
					{
						text: 'only chlorine is charged, −1',
						hint: 'Sodium changed too: it lost a negative electron, so its 11 positive protons outnumber its 10 electrons.'
					}
				]
			},
			scene: { entities: pairScene(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: pairScene(true) },
							metrics: { pos: '+1', neg: '−1', total: 0 }
						}
					: {}
		},
		{
			short: 'Count the charges',
			chapter: 'derive',
			title: 'Protons minus electrons gives the charge',
			body: [
				'Each proton is +1 and each electron is −1. A sodium ion has 11 protons and 10 electrons: $+11 - 10 = +1$. A chloride ion has 17 protons and 18 electrons: $+17 - 18 = -1$.',
				'The charges add to <b>zero</b>. No charge was made or lost: one electron moved from one atom to the other. A negative ion from one element gets the ending <b>-ide</b>, so chlorine makes chloride.'
			],
			callout: {
				kind: 'tip',
				text: 'In each little equation, $\\ce{e-}$ is the electron. The charges balance: $0 = (+1) + (-1)$, and $0 + (-1) = -1$.'
			},
			changes: [
				'− the atoms',
				'+ table of protons, electrons and charge',
				'+ the two half-equations'
			],
			metrics: { pos: '+1', neg: '−1', total: 0 },
			scene: {
				entities: {
					count: table(
						95,
						70,
						[
							['Ion', 'Protons', 'Electrons', 'Charge'],
							['sodium ion', '11 (+11)', '10 (−10)', '+1'],
							['chloride ion', '17 (+17)', '18 (−18)', '−1'],
							['together', '', '', '0']
						],
						{ colW: [190, 150, 150, 120], rowH: 48, size: 17, highlightCol: 3 }
					),
					half1: text(400, 310, '$\\ce{Na -> Na+ + e-}$', { size: 22 }),
					half2: text(400, 360, '$\\ce{Cl + e- -> Cl-}$', { size: 22 })
				}
			}
		},
		{
			short: 'Other pairs',
			chapter: 'explore',
			title: 'Some metals give two electrons',
			body: [
				'Switch between the pairs. Each time the metal loses its outer electrons and the non-metal gains exactly that many.',
				'Magnesium has <b>2</b> outer electrons and oxygen needs <b>2</b>, so two electrons move. Magnesium becomes $\\ce{Mg^2+}$ and oxygen becomes the oxide ion, $\\ce{O^2-}$. The total charge is still zero.'
			],
			callout: {
				kind: 'insight',
				text: 'Magnesium burns with a dazzling white flame to make magnesium oxide, $\\ce{2Mg + O2 -> 2MgO}$. That is why it is used in fireworks.'
			},
			changes: [
				'− the table',
				'+ a metal ion and a non-metal ion',
				'+ panel of electron arrangements',
				'+ switch: three pairs'
			],
			metrics: PAIRS.nacl.metrics,
			interact: {
				kind: 'toggle',
				key: 'pair',
				value: 'nacl',
				options: [
					{ value: 'nacl', label: 'Sodium + chlorine' },
					{ value: 'mgo', label: 'Magnesium + oxygen' },
					{ value: 'lif', label: 'Lithium + fluorine' }
				]
			},
			scene: { entities: pairsScene('nacl') },
			live: (v) => {
				const p = String(v.pair) as Pair;
				return { scene: { entities: pairsScene(p) }, metrics: PAIRS[p].metrics };
			}
		},
		{
			short: 'The bond',
			chapter: 'insight',
			title: 'Opposite charges pull together',
			body: [
				'A positive ion and a negative ion <b>attract</b> each other, like a balloon rubbed on your hair sticks to the wall. This strong pull between oppositely charged ions is the <b>ionic bond</b>.',
				'The chloride ion is drawn much bigger than the sodium ion. Sodium lost its whole outer shell, so it shrank. Chlorine’s extra electron makes its ion bigger than the atom.'
			],
			callout: {
				kind: 'warn',
				text: 'The moving electron is not the bond; it only makes the ions. The bond is the pull between them. And each sodium ion pulls on every chloride ion near it, not only the one that took its electron, so salt is not made of separate NaCl pairs.'
			},
			changes: [
				'− the panel and ions',
				'+ $\\ce{Na+}$ and $\\ce{Cl-}$ to scale',
				'+ arrows: the pull between them'
			],
			metrics: { pos: '+1', neg: '−1', total: 0 },
			scene: {
				entities: {
					naIon: counter(290, 200, { r: 30, tone: 'accent', text: '+' }),
					clIon: counter(520, 200, { r: 53, tone: 'teal', text: '−' }),
					pullA: segment(326, 200, 388, 200, { tone: 'error', width: 3, arrow: 'end' }),
					pullB: segment(462, 200, 400, 200, { tone: 'error', width: 3, arrow: 'end' }),
					pullL: text(394, 168, 'pull', { size: 16, tone: 'error' }),
					naL: text(290, 290, '$\\ce{Na+}$', { size: 20 }),
					clL: text(520, 290, '$\\ce{Cl-}$', { size: 20 }),
					bond: text(400, 370, 'Opposite charges attract: the ionic bond', { size: 20 })
				}
			}
		},
		{
			short: 'Why salt is safe',
			chapter: 'insight',
			title: 'Full shells change everything',
			body: [
				'Chlorine gas is made of $\\ce{Cl2}$ molecules, pairs of chlorine atoms. So two sodium atoms react with each chlorine molecule, making two lots of NaCl: $\\ce{2Na + Cl2 -> 2NaCl}$. Count them: 2 Na and 2 Cl on each side.',
				'Sodium atoms and chlorine molecules are dangerous because they react so easily. But $\\ce{Na+}$ and $\\ce{Cl-}$ already have <b>full outer shells</b>. They behave completely differently from the elements, so salt is safe to eat.'
			],
			callout: {
				kind: 'concept',
				text: 'A chemical reaction keeps every nucleus but rearranges the electrons. A new arrangement is a new substance, with new properties.'
			},
			changes: [
				'− the two ions',
				'+ the balanced equation',
				'+ table: atoms and molecules against ions'
			],
			metrics: { pos: '+1', neg: '−1', total: 0 },
			scene: {
				entities: {
					eq: text(400, 70, '$\\ce{2Na + Cl2 -> 2NaCl}$', { size: 24 }),
					compare: table(
						100,
						120,
						[
							['Particle', 'Outer shell', 'Dangerous?'],
							['Na atom', '1 electron', 'yes: fizzes in water'],
							['$\\ce{Na+}$ ion', 'full: 2, 8', 'no'],
							['$\\ce{Cl2}$ molecule', 'grabs electrons', 'yes: poisonous gas'],
							['$\\ce{Cl-}$ ion', 'full: 2, 8, 8', 'no']
						],
						{ colW: [190, 190, 220], rowH: 44, size: 16 }
					),
					note: text(400, 395, 'Same nuclei, new electron arrangement, new behaviour', {
						size: 18,
						tone: 'result'
					})
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A metal atom <b>gives</b> its outer electrons to a non-metal atom.</li><li>Both become <b>ions</b> with full outer shells: the metal positive, the non-metal negative.</li><li>Charge = protons − electrons: $\\ce{Na+}$, $\\ce{Mg^2+}$, $\\ce{Cl-}$, $\\ce{O^2-}$.</li><li>The charges always add to zero: electrons only move.</li><li>The <b>ionic bond</b> is the pull between opposite charges, in every direction.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: why is magnesium chloride $\\ce{MgCl2}$, not MgCl? Balancing the charges.'
			},
			changes: ['− the table', '+ $\\ce{Na+}$ and $\\ce{Cl-}$ ions', '+ the equation'],
			metrics: { pos: '+1', neg: '−1', total: 0 },
			scene: {
				entities: {
					na: atom(240, 170, [2, 8], { ...R, ...METAL, nucleus: 'Na', charge: '+' }),
					cl: atom(540, 170, [2, 8, 8], {
						...R,
						...NONMETAL,
						nucleus: 'Cl',
						crosses: 1,
						charge: '−'
					}),
					naL: text(240, 300, '$\\ce{Na+}$', { size: 20 }),
					clL: text(540, 300, '$\\ce{Cl-}$', { size: 20 }),
					eq: text(400, 375, '$\\ce{2Na + Cl2 -> 2NaCl}$', { size: 22 })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'Potassium (group 1) reacts with fluorine (group 17). What happens to the electrons?',
			choices: [
				{ text: 'One electron moves from fluorine to potassium' },
				{ text: 'One electron moves from potassium to fluorine', correct: true },
				{ text: 'Seven electrons move from fluorine to potassium' },
				{ text: 'No electrons move' }
			],
			explain:
				'Potassium has 1 outer electron to lose and fluorine needs 1 more, so the electron moves to fluorine: $\\ce{K+}$ and $\\ce{F-}$.'
		},
		{
			kind: 'number',
			question: 'An oxide ion, $\\ce{O^2-}$, has 8 protons. How many electrons does it have?',
			answer: 10,
			unit: 'electrons',
			explain: 'A charge of 2− means 2 more electrons than protons: $8 + 2 = 10$.'
		}
	]
};

export default lesson;
