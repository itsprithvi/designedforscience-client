import type { Entity, Tone } from '@dfs/engine';
import { periodicTable } from '@dfs/kit-chem-2d';
import { balance, counter, panel, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/01-atoms-and-elements/08-relative-atomic-mass.md
 * The 100 atoms are a 10 × 10 grid of counters (ids g0…g99) whose tones
 * follow the slider; the 35–37 scale is a segment with a sliding dot.
 * Masses quoted match the kit (Cl 35.5, B 10.8, Mg 24.3, Cu 63.5, Na 23.0,
 * F 19.0, C 12.0).
 *
 * Checks (python3): (35·3 + 37)/4 = 35.5; 75·35 + 25·37 = 3550 → 35.5;
 * Ar(p) = (35p + 37(100 − p))/100: 0 → 37.0, 50 → 36.0, 100 → 35.0.
 * Boron 200 + 880 = 1080 → 10.8. Mg 18.96 + 2.5 + 2.86 = 24.32. C 12.011.
 */

type Entities = Record<string, Entity>;

// ── Chlorine's box ─────────────────────────────────────────────────────────
function clBox(solved: boolean): Entities {
	return {
		box: rect(100, 80, 200, 260, { tone: 'teal', fill: 0.12 }),
		bz: text(200, 120, '17', { size: 26 }),
		bs: text(200, 200, 'Cl', { size: 72 }),
		bn: text(200, 262, 'chlorine', { size: 20, bold: false }),
		bm: text(200, 305, '35.5', { size: 24, tone: solved ? 'result' : 'unknown' })
	};
}

// ── 100 atoms ──────────────────────────────────────────────────────────────
function grid(nLight: number, light: Tone, heavy: Tone): Entities {
	const e: Entities = {};
	for (let i = 0; i < 100; i++)
		e[`g${i}`] = counter(60 + (i % 10) * 22, 110 + Math.floor(i / 10) * 22, {
			r: 9,
			tone: i < nLight ? light : heavy
		});
	return e;
}

const SX = (v: number) => 360 + ((v - 35) / 2) * 380;
const fmt = (v: number) => v.toFixed(1);

function chlorineMix(p: number, withScale: boolean) {
	const ar = (35 * p + 37 * (100 - p)) / 100;
	const e: Entities = {
		...grid(p, 'teal', 'accent'),
		lg1: text(160, 345, `${p} × chlorine-35`, { size: 18, tone: 'teal' }),
		lg2: text(160, 378, `${100 - p} × chlorine-37`, { size: 18, tone: 'accent' }),
		work: panel(
			330,
			110,
			445,
			withScale
				? [
						`${p} atoms × 35 = ${35 * p}`,
						`${100 - p} atoms × 37 = ${37 * (100 - p)}`,
						`average: $${35 * p + 37 * (100 - p)} \\div 100 = ${fmt(ar)}$`
					]
				: [
						'total mass: $75 \\times 35 + 25 \\times 37$',
						'$= 2625 + 925 = 3550$',
						'average: $3550 \\div 100 = 35.5$'
					],
			{ title: 'Average of 100 atoms', size: 17, highlight: 2 }
		)
	};
	if (withScale) {
		e.nl = segment(360, 330, 740, 330, { width: 2, tone: 'ink' });
		for (const v of [35, 36, 37]) {
			e[`nt${v}`] = segment(SX(v), 322, SX(v), 338, { width: 2, tone: 'ink' });
			e[`nv${v}`] = text(SX(v), 355, String(v), { size: 16 });
		}
		e.nreal = segment(SX(35.5), 324, SX(35.5), 336, { width: 2, tone: 'muted' });
		e.nrealL = text(SX(35.5), 385, 'real chlorine', { size: 14, tone: 'muted', bold: false });
		e.dot = counter(SX(ar), 330, { r: 8, tone: 'result' });
		e.avg = text(550, 290, `average = ${fmt(ar)}`, { size: 20, tone: 'result' });
	}
	return {
		scene: { entities: e },
		metrics: { light: `${p}%`, heavy: `${100 - p}%`, Ar: fmt(ar) }
	};
}

// ── Step 3: four atoms ─────────────────────────────────────────────────────
function four(revealed: boolean) {
	const e: Entities = {};
	[35, 35, 35, 37].forEach((m, i) => {
		e[`f${i}`] = counter(220 + i * 120, 180, {
			r: 34,
			tone: m === 35 ? 'teal' : 'accent',
			text: String(m)
		});
	});
	e.fl1 = text(340, 255, '3 × chlorine-35', { size: 18 });
	e.fl2 = text(580, 255, '1 × chlorine-37', { size: 18 });
	e.favg = revealed
		? text(400, 340, '$(35 + 35 + 35 + 37) \\div 4 = 35.5$', { size: 24, tone: 'result' })
		: text(400, 340, 'average = ?', { size: 24, tone: 'unknown' });
	return {
		scene: { entities: e },
		metrics: { light: '75%', heavy: '25%', Ar: revealed ? '35.5' : '?' }
	};
}

// ── Step 6: boron ──────────────────────────────────────────────────────────
function boron(revealed: boolean) {
	return {
		scene: {
			entities: {
				...grid(20, 'blue', 'accent'),
				lg1: text(160, 345, '20 × boron-10', { size: 18, tone: 'blue' }),
				lg2: text(160, 378, '80 × boron-11', { size: 18, tone: 'accent' }),
				work: panel(
					330,
					110,
					445,
					[
						'20 atoms × 10 = 200',
						'80 atoms × 11 = 880',
						revealed ? 'average: $1080 \\div 100 = 10.8$' : 'average: $1080 \\div 100$ = ?'
					],
					{ title: 'Average of 100 atoms', size: 17, highlight: 2 }
				)
			}
		},
		metrics: { light: '20%', heavy: '80%', Ar: revealed ? '10.8' : '?' }
	};
}

const lesson: LessonInput = {
	id: 'relative-atomic-mass',
	title: 'Relative atomic mass: why chlorine is 35.5',
	summary:
		'No atom can hold half a neutron, yet the periodic table says chlorine’s mass is 35.5. Mix chlorine’s two isotopes yourself and watch the average land on it.',
	level: 'beginner',
	minutes: 8,
	version: 1,
	requires: ['isotopes'],
	metrics: [
		{ key: 'light', label: 'Lighter isotope' },
		{ key: 'heavy', label: 'Heavier isotope' },
		{ key: 'Ar', label: 'Relative atomic mass' }
	],
	goals: [
		{
			text: 'Say that relative atomic mass, $A_r$, compares an atom’s mass with carbon-12 (exactly 12) and has no unit',
			step: 2
		},
		{
			text: 'Explain that $A_r$ is the average mass of an element’s atoms, weighted by how common each isotope is',
			step: 4
		},
		{ text: 'Calculate $A_r$ from the isotopes and their percentages', step: 6 },
		{ text: 'Explain why most periodic-table masses aren’t whole numbers', step: 7 }
	],
	steps: [
		{
			short: 'Half a neutron?',
			chapter: 'problem',
			title: 'How can a mass be 35.5?',
			body: [
				'The periodic table gives chlorine’s mass as <b>35.5</b>. But you met chlorine’s atoms in the last lesson: chlorine-35 has 17 protons and 18 neutrons, and chlorine-37 has 17 protons and 20 neutrons.',
				'An atom can’t hold half a neutron. <b>So where does the .5 come from?</b>'
			],
			callout: {
				kind: 'concept',
				text: 'Most masses in the periodic table aren’t whole numbers: copper is 63.5 and magnesium 24.3.'
			},
			changes: ['+ chlorine’s box', '+ its two isotopes', '+ a question mark'],
			metrics: { light: '?', heavy: '?', Ar: '?' },
			scene: {
				entities: {
					...clBox(false),
					i35: text(545, 130, 'chlorine-35: 17 p + 18 n', { size: 20 }),
					i37: text(545, 185, 'chlorine-37: 17 p + 20 n', { size: 20 }),
					none: text(545, 265, 'no atom has 35.5 particles', { size: 20, tone: 'unknown' }),
					q: text(545, 345, '?', { size: 56, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Compared with carbon',
			chapter: 'insight',
			title: 'Relative means “compared with carbon-12”',
			body: [
				'One atom is far too light to weigh in grams, so chemists compare atoms with each other. They give a carbon-12 atom a mass of <b>exactly 12</b>. On this scale a proton or a neutron is about 1, and a hydrogen-1 atom is about 1: twelve of them balance one carbon-12 atom.',
				'An element’s <b>relative atomic mass</b>, $A_r$, is the average mass of its atoms on this scale. “Relative” means compared with carbon-12, so it has no unit.'
			],
			callout: {
				kind: 'tip',
				text: 'The mass of a carbon-12 atom is exactly 12 by choice, in the same way that a metre is exactly 100 cm. Everything else is measured against it.'
			},
			changes: [
				'− chlorine’s box',
				'+ a balance: carbon-12 against 12 hydrogens',
				'+ what relative atomic mass means'
			],
			metrics: { light: '?', heavy: '?', Ar: '?' },
			scene: {
				entities: {
					bal: balance(400, 120, 12, 12, {
						w: 320,
						leftItems: 1,
						rightItems: 12,
						leftLabel: '1 carbon-12 atom',
						rightLabel: '12 hydrogen-1 atoms',
						leftTone: 'ink',
						rightTone: 'blue'
					}),
					what: panel(
						150,
						280,
						500,
						[
							'carbon-12 atom: exactly 12',
							'a proton or neutron: about 1',
							'$A_r$ = average mass of an element’s atoms'
						],
						{ size: 17, highlight: 2 }
					)
				}
			}
		},
		{
			short: 'Guess the average',
			chapter: 'predict',
			title: 'Three of one, one of the other',
			body: [
				'In natural chlorine, <b>3 atoms out of every 4 are chlorine-35</b> and 1 is chlorine-37. Take four atoms like these. What is their average mass?'
			],
			revealBody: [
				'<b>35.5.</b> Add the four masses and share them out: $(35 + 35 + 35 + 37) \\div 4 = 142 \\div 4 = 35.5$.',
				'The average is not halfway (36). It sits closer to 35, because most of the atoms are chlorine-35.'
			],
			callout: {
				kind: 'concept',
				text: 'This kind of average, where the common things count for more, is called a weighted average.'
			},
			changes: [
				'− the balance',
				'+ four chlorine atoms',
				'~ (after you answer) the average appears'
			],
			metrics: four(false).metrics,
			predict: {
				question: 'The average mass of these four atoms is…',
				choices: [
					{
						text: '36',
						hint: '36 is halfway. That would be the average only if there were equal numbers of each.'
					},
					{ text: '35.5', correct: true },
					{
						text: '37',
						hint: 'Only 1 atom in 4 is chlorine-37, so the average sits nearer 35.'
					},
					{
						text: '72',
						hint: 'That adds 35 and 37. An average shares the total out between the atoms.'
					}
				]
			},
			scene: four(false).scene,
			live: ({ revealed }) => four(revealed === true)
		},
		{
			short: 'A hundred atoms',
			chapter: 'derive',
			title: 'The average of a hundred atoms',
			body: [
				'Percentages make it neat. Chlorine is 75% chlorine-35 and 25% chlorine-37, so take <b>100 atoms</b>: 75 of mass 35 and 25 of mass 37.',
				'Their total mass is $75 \\times 35 + 25 \\times 37 = 2625 + 925 = 3550$. Share it between 100 atoms: $3550 \\div 100 = 35.5$. That is chlorine’s relative atomic mass.'
			],
			callout: {
				kind: 'warn',
				text: 'No chlorine atom has a mass of 35.5. Each one is 35 or 37. The 35.5 is the average of the mix, like a class average mark of 7.5 when every student scored a whole number.'
			},
			changes: ['− four atoms', '+ 100 chlorine atoms', '+ the average, worked out'],
			metrics: chlorineMix(75, false).metrics,
			scene: chlorineMix(75, false).scene
		},
		{
			short: 'Change the mix',
			chapter: 'explore',
			title: 'What if the mix were different?',
			body: [
				'Drag the slider to change how many of the 100 atoms are chlorine-35. Watch the average slide between 35 and 37.',
				'All chlorine-35 gives exactly 35; all chlorine-37 gives 37. Half and half gives 36, halfway. The more common an isotope, the closer the average gets to its mass.'
			],
			callout: {
				kind: 'insight',
				text: 'Chlorine anywhere on Earth, in sea salt or in a swimming pool, has almost exactly the same mix, so its relative atomic mass is always 35.5.'
			},
			changes: [
				'~ the grid follows the slider',
				'+ a scale from 35 to 37',
				'+ slider: % chlorine-35'
			],
			metrics: chlorineMix(75, true).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'p', label: '% chlorine-35', min: 0, max: 100, step: 5, value: 75 }]
			},
			scene: chlorineMix(75, true).scene,
			live: (v) => chlorineMix(Math.round(Number(v.p) / 5) * 5, true)
		},
		{
			short: 'Your turn',
			chapter: 'technique',
			title: 'Boron’s relative atomic mass',
			body: [
				'Boron, used in heat-proof glass for ovens and laboratories, has two isotopes: <b>20% boron-10 and 80% boron-11</b>. What is boron’s relative atomic mass?'
			],
			revealBody: [
				'<b>10.8.</b> In 100 atoms: $20 \\times 10 + 80 \\times 11 = 200 + 880 = 1080$, and $1080 \\div 100 = 10.8$. It’s nearer 11 because most boron atoms are boron-11. The periodic table agrees: 10.8.'
			],
			callout: {
				kind: 'tip',
				text: 'Check your answer: it must lie between the two mass numbers, nearer the more common one.'
			},
			changes: [
				'− the scale',
				'~ the grid becomes boron',
				'~ (after you answer) the average appears'
			],
			metrics: boron(false).metrics,
			interact: {
				kind: 'input',
				prompt: 'Boron’s relative atomic mass is …',
				answer: 10.8,
				tolerance: 0.05,
				hints: [
					{
						values: [10.5],
						text: '10.5 is halfway, which needs equal numbers. Most boron atoms are boron-11.'
					},
					{
						values: [21],
						text: 'That adds the two mass numbers. Find the total mass of 100 atoms, then share it out.'
					},
					{ values: [1080], text: 'That is the total mass of 100 atoms. Divide by 100.' }
				],
				otherHint: 'Work out 20 × 10 + 80 × 11, then divide by 100.'
			},
			scene: boron(false).scene,
			live: ({ revealed }) => boron(revealed === true)
		},
		{
			short: 'Read the table',
			chapter: 'insight',
			title: 'The masses in the periodic table',
			body: [
				'Every mass in the periodic table is a <b>relative atomic mass</b>: an average over the element’s natural isotopes. Boron (10.8), magnesium (24.3), chlorine (35.5) and copper (63.5) are mixes.',
				'Sodium (23.0) and fluorine (19.0) look whole because nature has only one isotope of each. Carbon is 12.0: its 1.1% of carbon-13 only nudges the average to 12.011.'
			],
			callout: {
				kind: 'concept',
				text: 'Magnesium has three isotopes: 79% magnesium-24, 10% magnesium-25 and 11% magnesium-26. The same method gives $18.96 + 2.5 + 2.86 = 24.32$, which rounds to 24.3.'
			},
			changes: ['− grid and working', '+ periodic table with masses', '+ two kinds of mass'],
			metrics: { light: '−', heavy: '−', Ar: '−' },
			scene: {
				entities: {
					pt: periodicTable(40, 60, {
						layout: 'full',
						periods: 4,
						show: 'mass',
						cell: 40,
						cellH: 48,
						highlight: ['B', 'Mg', 'Cl', 'Cu']
					}),
					whole: text(400, 300, 'whole-looking: one main isotope (Na 23.0, F 19.0, C 12.0)', {
						size: 17
					}),
					mix: text(400, 345, 'in between: a mix (B 10.8, Mg 24.3, Cl 35.5, Cu 63.5)', {
						size: 17
					})
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Relative atomic mass</b>, $A_r$, compares an atom’s mass with carbon-12, which is exactly 12. It has no unit.</li><li>It is the <b>average</b> mass of an element’s atoms, over its natural mix of isotopes.</li><li>Common isotopes count for more: chlorine’s average is 35.5, not 36.</li><li>To work it out, take 100 atoms, add up their masses and divide by 100.</li><li>No single atom has the mass $A_r$; it is the average of the mix.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: inside the atom again. Electrons sit in shells, 2, then 8, then 8, and that pattern explains how atoms react.'
			},
			changes: ['− periodic table', '+ chlorine’s box, solved', '+ rules'],
			metrics: { light: '75%', heavy: '25%', Ar: '35.5' },
			scene: {
				entities: {
					...clBox(true),
					how: text(200, 380, '= 75% × 35 + 25% × 37', { size: 17 }),
					rules: panel(
						360,
						80,
						415,
						[
							'$A_r$: compared with carbon-12 = 12',
							'$A_r$ has no unit',
							'$A_r$ = average over the isotopes',
							'Common isotopes count for more',
							'100 atoms: add masses, ÷ 100'
						],
						{ title: 'Rules', size: 16 }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'Bromine is about half bromine-79 and half bromine-81. Its relative atomic mass is closest to…',
			choices: [{ text: '79' }, { text: '80', correct: true }, { text: '81' }, { text: '160' }],
			explain: 'With equal amounts of each, the average sits halfway between 79 and 81: 80.'
		},
		{
			kind: 'number',
			question:
				'Lithium is 7.5% lithium-6 and 92.5% lithium-7. What is its relative atomic mass, to 1 decimal place?',
			answer: 6.9,
			tolerance: 0.05,
			explain:
				'In 100 atoms: $7.5 \\times 6 + 92.5 \\times 7 = 45 + 647.5 = 692.5$, and $692.5 \\div 100 = 6.925$, about 6.9.'
		}
	]
};

export default lesson;
