import type { Entity } from '@dfs/engine';
import { atom, shellsOf } from '@dfs/kit-chem-2d';
import { counter, panel, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/01-atoms-and-elements/06-atomic-and-mass-number.md
 * Atoms come from the chem kit with "Np\nNn" in the nucleus (as in lesson 05);
 * shells from `shellsOf`. Nuclide symbols are mhchem: \ce{^{23}_{11}Na}.
 *
 * Checks (python3): Na Z 11, A 11 + 12 = 23; C-12 6/6; O-16 8/8; Al-27 14 n;
 * F-19 10 n; Ca-40 20 n; P-31 31 − 15 = 16 (wrong: 31, 15, 46); Cl-35
 * 35 − 17 = 18 (wrong: 35, 17, 52); U-238 92 p, 146 n.
 */

type Entities = Record<string, Entity>;

const A = { r0: 40, gap: 22, nucleusR: 24 };

// ── Step 6: decode an atom ─────────────────────────────────────────────────
const DECODE: Record<string, { name: string; sym: string; z: number; a: number }> = {
	c: { name: 'carbon-12', sym: 'C', z: 6, a: 12 },
	f: { name: 'fluorine-19', sym: 'F', z: 9, a: 19 },
	al: { name: 'aluminium-27', sym: 'Al', z: 13, a: 27 },
	ca: { name: 'calcium-40', sym: 'Ca', z: 20, a: 40 }
};

function decode(k: string) {
	const d = DECODE[k] ?? DECODE.c!;
	const n = d.a - d.z;
	return {
		scene: {
			entities: {
				a: atom(220, 215, shellsOf(d.z), {
					...A,
					nucleus: `${d.z}p\n${n}n`,
					label: d.name
				}),
				sym: text(600, 105, `$\\ce{^{${d.a}}_{${d.z}}${d.sym}}$`, { size: 64 }),
				work: panel(
					420,
					190,
					360,
					[
						`protons = $Z$ = ${d.z}`,
						`neutrons = $A - Z$ = ${d.a} − ${d.z} = ${n}`,
						`electrons = protons = ${d.z}`
					],
					{ size: 16 }
				)
			}
		},
		metrics: { Z: d.z, A: d.a, n, e: d.z }
	};
}

// ── Step 7: phosphorus-31 ──────────────────────────────────────────────────
function phosphorus(revealed: boolean) {
	return {
		scene: {
			entities: {
				big: text(210, 190, '$\\ce{^{31}_{15}P}$', { size: 80 }),
				nn: revealed
					? text(210, 320, '16 neutrons', { size: 22, tone: 'result' })
					: text(210, 320, '? neutrons', { size: 22, tone: 'unknown' }),
				a: atom(570, 215, [2, 8, 5], {
					...A,
					nucleus: revealed ? '15p\n16n' : '15p\n?n',
					label: 'phosphorus-31'
				})
			}
		},
		metrics: { Z: 15, A: 31, n: revealed ? 16 : '?', e: 15 }
	};
}

// ── Step 8: chlorine-35 ────────────────────────────────────────────────────
function chlorine(revealed: boolean) {
	return {
		scene: {
			entities: {
				big: text(200, 110, '$\\ce{^{35}_{17}Cl}$', { size: 64 }),
				work: panel(
					50,
					190,
					320,
					[
						'protons: $Z$ = 17',
						'protons + neutrons: $A$ = 35',
						revealed ? 'neutrons: $35 - 17 = 18$' : 'neutrons: $A - Z$ = ?'
					],
					{ size: 18, highlight: 2 }
				),
				a: atom(590, 215, [2, 8, 7], {
					...A,
					nucleus: revealed ? '17p\n18n' : '17p\n?n',
					label: 'chlorine-35'
				})
			}
		},
		metrics: { Z: 17, A: 35, n: revealed ? 18 : '?', e: 17 }
	};
}

// ── Step 4: a row of 23 nucleons ───────────────────────────────────────────
function nucleonRow(): Entities {
	const e: Entities = {};
	for (let i = 0; i < 23; i++)
		e[`nu${i}`] = counter(92 + i * 28, 200, { r: 11, tone: i < 11 ? 'error' : 'muted' });
	return e;
}

const NA_PANEL = [
	'atomic number $Z$ = protons',
	'sodium: $Z = 11$',
	'neutral atom: 11 electrons',
	'mass number $A$ = protons + neutrons',
	'sodium: $A = 11 + 12 = 23$'
];

const sodiumAtom = atom(200, 215, [2, 8, 1], {
	...A,
	nucleus: '11p\n12n',
	label: 'a sodium atom'
});

const lesson: LessonInput = {
	id: 'atomic-and-mass-number',
	title: 'Atomic number and mass number',
	summary:
		'Every box of the periodic table carries two numbers. Learn what each one counts, and read off the protons, neutrons and electrons of any atom from a tiny symbol.',
	level: 'beginner',
	minutes: 8,
	version: 1,
	requires: ['protons-neutrons-electrons'],
	metrics: [
		{ key: 'Z', label: 'Atomic number' },
		{ key: 'A', label: 'Mass number' },
		{ key: 'n', label: 'Neutrons' },
		{ key: 'e', label: 'Electrons' }
	],
	goals: [
		{
			text: 'Say that the atomic number $Z$ is the number of protons, and that it decides the element',
			step: 2
		},
		{ text: 'Say that the mass number $A$ is the number of protons plus neutrons', step: 3 },
		{ text: 'Work out neutrons as $A - Z$', step: 4 },
		{
			text: 'Read protons, neutrons and electrons from a symbol like $\\ce{^{23}_{11}Na}$',
			step: 6
		}
	],
	steps: [
		{
			short: 'Two numbers',
			chapter: 'problem',
			title: 'What do the two numbers mean?',
			body: [
				'Find sodium on a periodic table poster. Its box shows the symbol Na, and two numbers: <b>11</b> at the top and <b>23.0</b> at the bottom.',
				'Every element’s box has numbers like these. <b>What do they count?</b>'
			],
			callout: {
				kind: 'concept',
				text: 'Sodium is the “Na” in table salt, sodium chloride. Its symbol comes from its Latin name, natrium.'
			},
			changes: ['+ sodium’s box', '+ two question marks'],
			metrics: { Z: '?', A: '?', n: '?', e: '?' },
			scene: {
				entities: {
					box: rect(100, 80, 200, 260, { tone: 'accent', fill: 0.12 }),
					bz: text(200, 120, '11', { size: 26 }),
					bs: text(200, 200, 'Na', { size: 72 }),
					bn: text(200, 262, 'sodium', { size: 20, bold: false }),
					bm: text(200, 305, '23.0', { size: 24 }),
					a1: segment(240, 120, 405, 120, { arrow: 'end', tone: 'muted' }),
					q1: text(500, 120, 'counts ?', { size: 22, tone: 'unknown' }),
					a2: segment(250, 305, 405, 305, { arrow: 'end', tone: 'muted' }),
					q2: text(500, 305, 'counts ?', { size: 22, tone: 'unknown' }),
					note: text(560, 212, 'two numbers in every box', { size: 20 })
				}
			}
		},
		{
			short: 'Atomic number',
			chapter: 'insight',
			title: 'The atomic number counts protons',
			body: [
				'The top number is the <b>atomic number</b>, written $Z$. It is the number of protons in the nucleus. Every sodium atom has 11 protons, so sodium’s atomic number is 11.',
				'The protons decide the element, so each element has its own atomic number: hydrogen 1, helium 2, lithium 3, all the way to 118. The periodic table is in this order.'
			],
			callout: {
				kind: 'tip',
				text: 'A neutral atom has as many electrons as protons, so the atomic number tells you the electrons too: sodium has 11.'
			},
			changes: ['− sodium’s box', '+ a sodium atom', '+ panel: atomic number'],
			metrics: { Z: 11, A: '?', n: '?', e: 11 },
			scene: {
				entities: {
					na: sodiumAtom,
					info: panel(400, 90, 380, NA_PANEL.slice(0, 3), { size: 16 })
				}
			}
		},
		{
			short: 'Mass number',
			chapter: 'insight',
			title: 'The mass number counts protons and neutrons',
			body: [
				'The second number is the <b>mass number</b>, written $A$. It is the number of protons plus the number of neutrons. Sodium has 11 protons and 12 neutrons, so $A = 11 + 12 = 23$.',
				'Protons and neutrons each have a mass of about 1 unit, and electrons hardly count. So the mass number is about the mass of the atom.'
			],
			callout: {
				kind: 'concept',
				text: 'A mass number always comes out whole, because it counts particles. The table’s 23.0 is a slightly different number, an average, and a later lesson shows why chlorine’s is 35.5.'
			},
			changes: ['~ panel: + mass number'],
			metrics: { Z: 11, A: 23, n: '?', e: 11 },
			scene: {
				entities: {
					na: sodiumAtom,
					info: panel(400, 90, 380, NA_PANEL, { size: 16, highlight: 4 })
				}
			}
		},
		{
			short: 'Find the neutrons',
			chapter: 'derive',
			title: 'Neutrons = mass number − atomic number',
			body: [
				'Line up sodium’s 23 nucleons, the protons and neutrons. The mass number counts all of them. The atomic number counts only the protons at the front.',
				'Take the protons away from the whole row and what is left is the neutrons: <b>neutrons $= A - Z$</b>. For sodium, $23 - 11 = 12$.'
			],
			callout: {
				kind: 'tip',
				text: 'Electrons aren’t in the nucleus, so they are not in this row. A neutral atom’s electrons equal $Z$.'
			},
			changes: ['− atom and panel', '+ a row of 23 nucleons', '+ neutrons = A − Z'],
			metrics: { Z: 11, A: 23, n: 12, e: 11 },
			scene: {
				entities: {
					...nucleonRow(),
					topB: segment(81, 172, 719, 172, { width: 2, tone: 'ink' }),
					topL: text(400, 140, '$A = 23$: protons + neutrons', { size: 20 }),
					pB: segment(81, 228, 383, 228, { width: 2, tone: 'error' }),
					pL: text(232, 256, '$Z = 11$ protons', { size: 18 }),
					nB: segment(389, 228, 719, 228, { width: 2, tone: 'muted' }),
					nL: text(554, 256, 'neutrons: $23 - 11 = 12$', { size: 18 }),
					rule: panel(200, 310, 400, ['protons + neutrons = $A$', 'neutrons = $A - Z$'], {
						highlight: 1
					})
				}
			}
		},
		{
			short: 'The symbol',
			chapter: 'technique',
			title: 'Writing both numbers on the symbol',
			body: [
				'Chemists write both numbers in front of the symbol: the mass number at the top, the atomic number at the bottom. Sodium is $\\ce{^{23}_{11}Na}$. You can also say its name with the mass number: <b>sodium-23</b>.',
				'The <b>top number is always the bigger one</b>, because it counts protons and neutrons, and the bottom number counts protons only. (Ordinary hydrogen, with no neutrons, is the one exception: both numbers are 1.)'
			],
			callout: {
				kind: 'tip',
				text: 'The symbol and the atomic number say the same thing: Na always means 11 protons. That’s why chemists sometimes leave the bottom number out and write $\\ce{^{23}Na}$.'
			},
			changes: ['− the row', '+ the symbol with both numbers', '+ three more atoms'],
			metrics: { Z: 11, A: 23, n: 12, e: 11 },
			scene: {
				entities: {
					big: text(280, 215, '$\\ce{^{23}_{11}Na}$', { size: 80 }),
					aL: text(250, 95, 'mass number $A$ = 23', { size: 18 }),
					aA: segment(240, 118, 229, 162, { arrow: 'end', tone: 'muted' }),
					zL: text(250, 340, 'atomic number $Z$ = 11', { size: 18 }),
					zA: segment(240, 316, 229, 274, { arrow: 'end', tone: 'muted' }),
					more: panel(
						470,
						90,
						300,
						[
							'$\\ce{^{12}_{6}C}$: 6 p, 6 n',
							'$\\ce{^{16}_{8}O}$: 8 p, 8 n',
							'$\\ce{^{27}_{13}Al}$: 13 p, 14 n'
						],
						{ title: 'More atoms', lineH: 44 }
					)
				}
			}
		},
		{
			short: 'Decode an atom',
			chapter: 'explore',
			title: 'Decode an atom',
			body: [
				'Switch between four atoms. For each one, read the two numbers off the symbol, then check the atom: the protons are $Z$, the neutrons are $A - Z$, and the electrons match the protons.',
				'Calcium-40 is a big one: 20 protons, 20 neutrons and 20 electrons, in four shells.'
			],
			callout: {
				kind: 'insight',
				text: 'Fluorine-19 has one more neutron (10) than protons (9). Heavy atoms have many more: uranium-238 has 92 protons and 146 neutrons.'
			},
			changes: ['− the symbol and panel', '+ an atom to decode', '+ toggle: four atoms'],
			metrics: decode('c').metrics,
			interact: {
				kind: 'toggle',
				key: 'el',
				label: 'Atom',
				value: 'c',
				options: [
					{ value: 'c', label: 'carbon-12' },
					{ value: 'f', label: 'fluorine-19' },
					{ value: 'al', label: 'aluminium-27' },
					{ value: 'ca', label: 'calcium-40' }
				]
			},
			scene: decode('c').scene,
			live: (v) => decode(String(v.el))
		},
		{
			short: 'Phosphorus',
			chapter: 'predict',
			title: 'How many neutrons in phosphorus-31?',
			body: [
				'Phosphorus, used on the striking strip of a matchbox, is $\\ce{^{31}_{15}P}$. How many neutrons are in its nucleus?'
			],
			revealBody: [
				'<b>16 neutrons.</b> The mass number 31 counts protons and neutrons; the atomic number 15 counts protons. So the neutrons are $31 - 15 = 16$.'
			],
			callout: {
				kind: 'warn',
				text: 'The mass number is not the number of neutrons. It counts protons and neutrons together, so always subtract: neutrons $= A - Z$.'
			},
			changes: [
				'− the atom to decode',
				'+ phosphorus-31',
				'~ (after you answer) the neutrons appear'
			],
			metrics: phosphorus(false).metrics,
			predict: {
				question: 'Phosphorus-31 has … neutrons.',
				choices: [
					{
						text: '31',
						hint: '31 is the mass number: protons and neutrons together. Take the protons away.'
					},
					{ text: '15', hint: '15 is the atomic number, the protons.' },
					{ text: '16', correct: true },
					{
						text: '46',
						hint: 'That adds the two numbers. The top number already includes the protons.'
					}
				]
			},
			scene: phosphorus(false).scene,
			live: ({ revealed }) => phosphorus(revealed === true)
		},
		{
			short: 'Your turn',
			chapter: 'technique',
			title: 'Neutrons in chlorine-35',
			body: [
				'Chlorine, used to make drinking water safe, is $\\ce{^{35}_{17}Cl}$. How many neutrons does a chlorine-35 atom have?'
			],
			revealBody: [
				'<b>18 neutrons</b>: $35 - 17 = 18$. It has 17 protons and, being neutral, 17 electrons.'
			],
			callout: {
				kind: 'tip',
				text: 'Big number on top, minus small number at the bottom, gives the neutrons.'
			},
			changes: [
				'− phosphorus',
				'+ chlorine-35 and working',
				'~ (after you answer) the neutrons appear'
			],
			metrics: chlorine(false).metrics,
			interact: {
				kind: 'input',
				prompt: 'Chlorine-35 has … neutrons.',
				answer: 18,
				tolerance: 0,
				hints: [
					{
						values: [35],
						text: '35 is the mass number, protons and neutrons together. Subtract the protons.'
					},
					{ values: [17], text: '17 is the atomic number, the protons.' },
					{ values: [52], text: 'That adds the numbers. Subtract instead: 35 − 17.' }
				],
				otherHint: 'Neutrons = mass number − atomic number.'
			},
			scene: chlorine(false).scene,
			live: ({ revealed }) => chlorine(revealed === true)
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>The <b>atomic number</b> $Z$ is the number of protons. It decides the element and orders the periodic table.</li><li>The <b>mass number</b> $A$ is protons + neutrons, always a whole number.</li><li>Neutrons $= A - Z$: sodium-23 has $23 - 11 = 12$.</li><li>In a neutral atom, electrons $= Z$.</li><li>$\\ce{^{23}_{11}Na}$: mass number on top, atomic number at the bottom.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: chlorine-35 has a twin, chlorine-37. Same element, different mass: isotopes.'
			},
			changes: ['− chlorine', '+ sodium-23', '+ rules'],
			metrics: { Z: 11, A: 23, n: 12, e: 11 },
			scene: {
				entities: {
					big: text(200, 200, '$\\ce{^{23}_{11}Na}$', { size: 80 }),
					cap: text(200, 320, 'sodium-23', { size: 22 }),
					rules: panel(
						395,
						80,
						380,
						[
							'Atomic number $Z$ = protons',
							'$Z$ decides the element',
							'Mass number $A$ = protons + neutrons',
							'Neutrons = $A - Z$',
							'Neutral atom: electrons = $Z$'
						],
						{ title: 'Rules', size: 16 }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question: 'Potassium-39 is $\\ce{^{39}_{19}K}$. How many neutrons does it have?',
			answer: 20,
			unit: 'neutrons',
			explain: 'Neutrons $= A - Z = 39 - 19 = 20$.'
		},
		{
			kind: 'choice',
			question: 'An atom has 8 protons, 9 neutrons and 8 electrons. How is it written?',
			choices: [
				{ text: '$\\ce{^{8}_{17}O}$' },
				{ text: '$\\ce{^{17}_{8}O}$', correct: true },
				{ text: '$\\ce{^{9}_{8}O}$' },
				{ text: '$\\ce{^{17}_{9}F}$' }
			],
			explain:
				'8 protons makes it oxygen with $Z = 8$ at the bottom; the mass number on top is $8 + 9 = 17$.'
		}
	]
};

export default lesson;
