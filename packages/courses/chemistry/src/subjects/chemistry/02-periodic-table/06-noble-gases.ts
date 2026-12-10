import type { Entity, Tone } from '@dfs/engine';
import { atom, periodicTable, shellsOf } from '@dfs/kit-chem-2d';
import { chart, circle, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/02-periodic-table/06-noble-gases.md
 * Balloons, the light bulb and the neon sign are built from math-2d
 * (circle, segment, rect, polygon, text). Noble gases are tinted 'teal',
 * as in lesson 01.
 *
 * Boiling points (data book, rounded): He −269, Ne −246, Ar −186, Kr −153,
 * Xe −108, Rn −62 °C. Shells: Na 2,8,1 → Na+ 2,8 (neon); Cl 2,8,7 → Cl− 2,8,8
 * (argon). 2H2 + O2 -> 2H2O balances (H 4, O 2).
 */

type Entities = Record<string, Entity>;

const NOBLE: Record<string, Tone> = Object.fromEntries(
	['He', 'Ne', 'Ar', 'Kr', 'Xe', 'Rn'].map((s) => [s, 'teal'])
);

const small = { size: 16, tone: 'muted' as Tone, bold: false };

// ── Step 1: two balloons ───────────────────────────────────────────────────
function balloon(id: string, x: number, y: number, r: number, tone: Tone, mark?: string): Entities {
	const out: Entities = {
		[id]: circle(x, y, r, { tone }),
		[`${id}S`]: segment(x, y + r, x, y + r + 80, { tone: 'muted', width: 2 })
	};
	if (mark) out[`${id}M`] = text(x, y, mark, { size: 24 });
	return out;
}

// ── Step 2–3: the table ────────────────────────────────────────────────────
const table18 = () =>
	periodicTable(40, 80, {
		layout: 'main',
		periods: 6,
		cell: 40,
		groupLabels: true,
		periodLabels: true,
		tones: NOBLE
	});

function whyScene(revealed: boolean): Entities {
	return {
		mt: table18(),
		q1: text(590, 150, 'He, Ne, Ar, Kr, Xe, Rn', { size: 18 }),
		q2: text(590, 190, 'almost never react', { size: 16, bold: false }),
		q3: text(590, 250, revealed ? 'because: full outer shell' : 'because … ?', {
			size: 18,
			tone: revealed ? 'result' : 'unknown'
		})
	};
}

// ── Step 4: a noble gas atom ───────────────────────────────────────────────
const GASES: Record<string, { z: number; name: string; bp: number }> = {
	helium: { z: 2, name: 'helium', bp: -269 },
	neon: { z: 10, name: 'neon', bp: -246 },
	argon: { z: 18, name: 'argon', bp: -186 }
};

const minus = (n: number) => (n < 0 ? `−${-n}` : String(n));

function gasScene(key: string) {
	const g = GASES[key] ?? GASES.argon!;
	const sh = shellsOf(g.z);
	const outer = sh.at(-1)!;
	const arr = sh.join(', ');
	return {
		scene: {
			entities: {
				big: atom(220, 210, sh, {
					nucleus: key === 'helium' ? 'He' : key === 'neon' ? 'Ne' : 'Ar',
					r0: 32,
					gap: 26,
					outerTone: 'teal',
					label: `${g.name}: ${arr}`
				}),
				facts: panel(
					430,
					110,
					340,
					[
						`shells: ${arr}`,
						`outer shell: ${outer} electrons`,
						'outer shell full: yes',
						`boils at ${minus(g.bp)} °C`
					],
					{ title: g.name, size: 17, highlight: 2 }
				)
			}
		},
		metrics: { el: g.name, shells: arr, outer: `${outer}, full`, bp: g.bp }
	};
}

// ── Step 5: atoms that become noble-gas-like ions ──────────────────────────
const ionOpts = { r0: 18, gap: 14 };

const copyScene: Entities = {
	na: atom(150, 130, [2, 8, 1], { ...ionOpts, nucleus: 'Na', crosses: 1, crossTone: 'accent' }),
	naA: segment(225, 130, 320, 130, { tone: 'accent', width: 2.5, arrow: 'end' }),
	naL: text(272, 105, 'loses 1', { size: 15, bold: false, w: 90 }),
	naI: atom(400, 130, [2, 8], { ...ionOpts, nucleus: 'Na', charge: '+' }),
	naT: text(630, 130, '2, 8: like neon', { size: 18, tone: 'teal' }),
	cl: atom(150, 320, [2, 8, 7], { ...ionOpts, nucleus: 'Cl' }),
	clA: segment(225, 320, 320, 320, { tone: 'accent', width: 2.5, arrow: 'end' }),
	clL: text(272, 295, 'gains 1', { size: 15, bold: false, w: 90 }),
	clI: atom(400, 320, [2, 8, 8], {
		...ionOpts,
		nucleus: 'Cl',
		charge: '−',
		crosses: 1,
		crossTone: 'accent'
	}),
	clT: text(630, 320, '2, 8, 8: like argon', { size: 18, tone: 'teal' })
};

// ── Step 7: uses ───────────────────────────────────────────────────────────
const usesScene: Entities = {
	...balloon('ub', 150, 150, 55, 'teal', 'He'),
	bulb: circle(400, 160, 50, { tone: 'given' }),
	bulbCap: rect(380, 212, 40, 34, { tone: 'muted', fill: 0.5 }),
	fil: polygon([375, 175, 385, 150, 395, 175, 405, 150, 415, 175, 425, 150], {
		open: true,
		tone: 'error',
		width: 2.5
	}),
	sign: rect(555, 125, 190, 90, { tone: 'ink', fill: 0.85 }),
	signT: text(650, 170, 'NEON', { size: 40, tone: 'error' }),
	u1: text(150, 320, 'helium', { size: 18 }),
	u1b: text(150, 350, 'light, never burns', { ...small, w: 210 }),
	u2: text(400, 320, 'argon', { size: 18 }),
	u2b: text(400, 350, 'glowing wire can’t burn', { ...small, w: 220 }),
	u3: text(650, 320, 'neon', { size: 18 }),
	u3b: text(650, 350, 'glows red with electricity', { ...small, w: 230 })
};

const RULES = [
	'Group 18: single atoms, colourless gases',
	'Full outer shell: almost never react',
	'Helium: 2 is full for the first shell',
	'Ions copy noble gas arrangements',
	'Boiling point rises down the group'
];

const lesson: LessonInput = {
	id: 'noble-gases',
	title: 'Group 18: the noble gases that won’t react',
	summary:
		'Hydrogen is lighter than helium, so why are party balloons filled with helium? Meet the family of elements that almost never react, and find out why.',
	level: 'beginner',
	minutes: 8,
	version: 1,
	requires: ['groups-and-periods'],
	metrics: [
		{ key: 'el', label: 'Element' },
		{ key: 'shells', label: 'Electrons' },
		{ key: 'outer', label: 'Outer shell' },
		{ key: 'bp', label: 'Boils at' }
	],
	goals: [
		{ text: 'Name the noble gases and say where they are in the periodic table', step: 2 },
		{ text: 'Explain why the noble gases are unreactive using their full outer shells', step: 4 },
		{
			text: 'Show that other atoms reach a noble gas arrangement when they form ions',
			step: 5
		},
		{ text: 'Describe the trend in boiling point down group 18', step: 6 },
		{ text: 'Link the uses of helium, neon and argon to their properties', step: 7 }
	],
	steps: [
		{
			short: 'Balloon puzzle',
			chapter: 'problem',
			title: 'Why do party balloons use helium, not hydrogen?',
			body: [
				'A balloon floats because the gas inside is lighter than air. Hydrogen is the lightest gas of all: a hydrogen molecule has half the mass of a helium atom. It is cheaper too.',
				'But hydrogen <b>burns</b> explosively in air. Old airships were filled with it, and one, the Hindenburg, burst into flames in 1937. Helium never burns. <b>Why is helium so calm?</b>'
			],
			callout: {
				kind: 'concept',
				text: 'Hydrogen burns by joining with oxygen: $\\ce{2H2 + O2 -> 2H2O}$. Helium does not join with oxygen, or with anything else.'
			},
			changes: ['+ hydrogen balloon', '+ helium balloon', '+ the question'],
			metrics: { el: 'helium', shells: '?', outer: '?', bp: '?' },
			scene: {
				entities: {
					...balloon('bH', 220, 150, 60, 'blue', '$\\ce{H2}$'),
					...balloon('bHe', 580, 150, 60, 'teal', 'He'),
					q: text(400, 160, '?', { size: 64, tone: 'unknown' }),
					cH: text(220, 320, 'hydrogen', { size: 18 }),
					cH2: text(220, 350, 'even lighter, but burns', { ...small, w: 230 }),
					cHe: text(580, 320, 'helium', { size: 18 }),
					cHe2: text(580, 350, 'never burns', small)
				}
			}
		},
		{
			short: 'The family',
			chapter: 'insight',
			title: 'The last column of the table',
			body: [
				'Helium belongs to <b>group 18</b>, the last column of the periodic table, with neon, argon, krypton, xenon and radon. They are called the <b>noble gases</b>.',
				'All of them are colourless gases made of single atoms, not molecules. They are not rare: <b>argon makes up almost 1 %</b> of the air you breathe, far more than carbon dioxide.'
			],
			callout: {
				kind: 'tip',
				text: '“Noble” here means standing apart: like nobles who would not mix with ordinary people, these gases do not mix chemically with other elements.'
			},
			changes: [
				'− balloons and question',
				'+ periodic table with group 18 marked',
				'+ uses of each gas'
			],
			metrics: { el: 'He to Rn', shells: '?', outer: '?', bp: '?' },
			scene: {
				entities: {
					mt: table18(),
					uses: panel(
						410,
						80,
						365,
						[
							'helium: balloons, divers’ air',
							'neon: glowing red signs',
							'argon: light bulbs, welding',
							'krypton, xenon: bright lamps',
							'radon: radioactive'
						],
						{ title: 'Group 18', size: 16 }
					)
				}
			}
		},
		{
			short: 'Why so calm?',
			chapter: 'predict',
			title: 'Why don’t noble gases react?',
			body: [
				'Oxygen and chlorine are gases that react with almost anything. The noble gases almost never react. What makes them different?'
			],
			revealBody: [
				'Their atoms have a <b>full outer shell</b>. The next step shows it: helium’s only shell is full with 2 electrons, and neon and argon have 8 in their outer shells. Being a gas has nothing to do with it.'
			],
			callout: {
				kind: 'insight',
				text: 'Every atom has electrons. What decides how an atom reacts is its <b>outer</b> shell, as you saw for group 1 and group 17.'
			},
			changes: [
				'− uses panel',
				'+ the question',
				'~ (after you answer) the answer replaces the question'
			],
			metrics: { el: 'He to Rn', shells: '?', outer: '?', bp: '?' },
			predict: {
				question: 'Why don’t noble gases react?',
				choices: [
					{
						text: 'because they are gases',
						hint: 'Oxygen, fluorine and chlorine are gases too, and they are very reactive. Being a gas can’t be the reason.'
					},
					{
						text: 'because they are rare',
						hint: 'Argon is almost 1 % of the air, more than carbon dioxide. And being rare wouldn’t stop an atom reacting.'
					},
					{ text: 'because their atoms have a full outer shell', correct: true },
					{
						text: 'because their atoms have no electrons',
						hint: 'Every atom has electrons: helium has 2, argon 18. Think about how they are arranged.'
					}
				]
			},
			scene: { entities: whyScene(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: whyScene(true) },
							metrics: { el: 'He to Rn', shells: '?', outer: 'full', bp: '?' }
						}
					: {}
		},
		{
			short: 'Full shells',
			chapter: 'explore',
			title: 'Look inside the atoms',
			body: [
				'Switch between helium, neon and argon and look at the outer shell.',
				'Helium’s only shell holds 2 electrons, and 2 fills it. Neon’s outer shell holds 8, and argon’s holds 8. Every noble gas atom has a <b>full outer shell</b>: there are no gaps to fill and no lonely extra electrons.'
			],
			callout: {
				kind: 'warn',
				text: 'Helium has 2 outer electrons, like group 2 metals, but it is not one of them. Its first shell can only hold 2, so 2 is full. That is why helium sits above neon, in group 18.'
			},
			changes: [
				'− periodic table and question',
				'+ a noble gas atom',
				'+ shell panel',
				'+ gas toggle'
			],
			metrics: gasScene('argon').metrics,
			interact: {
				kind: 'toggle',
				key: 'gas',
				label: 'Gas',
				value: 'argon',
				options: [
					{ value: 'helium', label: 'helium' },
					{ value: 'neon', label: 'neon' },
					{ value: 'argon', label: 'argon' }
				]
			},
			scene: gasScene('argon').scene,
			live: (v) => gasScene(String(v.gas))
		},
		{
			short: 'Others copy them',
			chapter: 'prove',
			title: 'Other atoms end up like noble gases',
			body: [
				'When sodium reacts, its atom loses its one outer electron: 2, 8, 1 becomes 2, 8, the same as <b>neon</b>. When chlorine reacts, its atom gains one: 2, 8, 7 becomes 2, 8, 8, the same as <b>argon</b>.',
				'Reacting atoms end up with a noble gas arrangement. A noble gas atom <b>already has it</b>, so it has no electron it can easily lose and no room for one more. That is why it does not react.'
			],
			callout: {
				kind: 'insight',
				text: 'Atoms don’t want anything. A full outer shell is a stable, low-energy arrangement, and reactions tend to end in stable arrangements, like a ball rolling to the bottom of a hill.'
			},
			changes: [
				'− noble gas atom and panel',
				'+ sodium atom becoming an ion',
				'+ chlorine atom becoming an ion'
			],
			metrics: { el: 'Ne, Ar', shells: '2, 8 and 2, 8, 8', outer: 'full', bp: '?' },
			scene: { entities: copyScene }
		},
		{
			short: 'Down the group',
			chapter: 'insight',
			title: 'Heavier atoms boil higher',
			body: [
				'The noble gases boil at very low temperatures: helium at −269 °C, only 4 degrees above the coldest temperature possible. Going down the group, the boiling point <b>rises</b> steadily, up to −62 °C for radon.',
				'They all stay gases at room temperature, and they all have full outer shells, so they all stay unreactive. Like every group, the family has one pattern that changes steadily as you go down.'
			],
			callout: {
				kind: 'tip',
				text: 'Liquid helium, at −269 °C, cools the powerful magnets inside hospital MRI scanners.'
			},
			changes: ['− atoms and ions', '+ boiling-point chart', '+ notes on the trend'],
			metrics: { el: 'He to Rn', shells: 'full', outer: 'full', bp: '−269 → −62' },
			scene: {
				entities: {
					bpChart: chart(
						90,
						80,
						380,
						260,
						['He', 'Ne', 'Ar', 'Kr', 'Xe', 'Rn'],
						[[-269, -246, -186, -153, -108, -62]],
						{
							min: -300,
							max: 0,
							ticks: 50,
							marks: ['−269', '−246', '−186', '−153', '−108', '−62'],
							yLabel: 'boiling point, °C',
							catTones: ['teal', 'teal', 'teal', 'teal', 'teal', 'teal']
						}
					),
					trend: panel(
						520,
						80,
						255,
						[
							'atoms get bigger',
							'boiling point rises',
							'all colourless gases',
							'full outer shells'
						],
						{ title: 'Down group 18', size: 15 }
					)
				}
			}
		},
		{
			short: 'Calm is useful',
			chapter: 'technique',
			title: 'Uses that need a gas that won’t react',
			body: [
				'Each use depends on the gas <b>not reacting</b>. Helium lifts balloons without catching fire. Argon fills light bulbs, so the white-hot wire inside cannot burn as it would in air. Welders blow argon over hot metal to keep oxygen away.',
				'Electricity passed through neon makes it glow red-orange. Other noble gases glow in other colours.'
			],
			callout: {
				kind: 'warn',
				text: '“Unreactive” is not quite “never reacts”. Helium and neon form no compounds in ordinary conditions, but in 1962 chemists made the first compounds of xenon, with fluorine, the fiercest halogen.'
			},
			changes: ['− chart and panel', '+ balloon, light bulb and neon sign'],
			metrics: { el: 'He, Ar, Ne', shells: 'full', outer: 'full', bp: '−269 → −62' },
			scene: { entities: usesScene }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Group 18 elements are the <b>noble gases</b>: helium, neon, argon, krypton, xenon and radon. They are colourless gases made of single atoms.</li><li>Their atoms have a <b>full outer shell</b> (2 for helium, 8 for the rest), so they almost never react.</li><li>Other atoms reach a noble gas arrangement when they react: $\\ce{Na+}$ is 2, 8 like neon; $\\ce{Cl-}$ is 2, 8, 8 like argon.</li><li>Down the group the boiling point <b>rises</b>, from −269 °C (helium) to −62 °C (radon).</li><li>Being unreactive makes them useful: helium balloons, argon-filled bulbs, neon signs.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: the transition metals, the big block in the middle of the table: hard, strong and full of colour.'
			},
			changes: ['− the three pictures', '+ group 18 on the table', '+ recap card'],
			metrics: { el: 'group 18', shells: 'full', outer: 'full', bp: '−269 → −62' },
			scene: {
				entities: {
					mt: periodicTable(60, 90, {
						layout: 'main',
						periods: 7,
						cell: 30,
						tones: NOBLE
					}),
					cap: text(180, 330, 'group 18: the noble gases', { size: 16 }),
					rules: panel(380, 70, 395, RULES, { title: 'Rules', size: 16 })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Which ion has the same electron arrangement as neon (2, 8)?',
			choices: [
				{ text: '$\\ce{K+}$' },
				{ text: '$\\ce{Cl-}$' },
				{ text: '$\\ce{Mg^2+}$', correct: true },
				{ text: '$\\ce{Ca^2+}$' }
			],
			explain:
				'Magnesium (12 electrons) loses 2 to become $\\ce{Mg^2+}$ with 10 electrons: 2, 8. The other three ions have 18 electrons, like argon.'
		},
		{
			kind: 'choice',
			question: 'Why are light bulbs filled with argon instead of air?',
			choices: [
				{ text: 'Argon makes the light brighter' },
				{ text: 'Argon does not react, so the hot wire cannot burn', correct: true },
				{ text: 'Argon is lighter than air' },
				{ text: 'Argon glows red-orange' }
			],
			explain:
				'In air, the white-hot wire would react with oxygen and burn. Argon has a full outer shell, so it does not react with the wire.'
		}
	]
};

export default lesson;
