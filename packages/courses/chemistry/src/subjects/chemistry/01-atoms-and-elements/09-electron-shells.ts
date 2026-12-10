import { atom, element, shellsOf } from '@dfs/kit-chem-2d';
import { panel, rect, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/01-atoms-and-elements/09-electron-shells.md
 * Atoms use the same shell radii as module 03 (30, 52, 74, 96) with the
 * element symbol in the nucleus; arrangements come from the kit's shellsOf.
 *
 * Checks (python3, shellsOf): Na 2,8,1 = 11; K 2,8,8,1 = 19; Ca 2,8,8,2;
 * S 2,8,6 (16 − 10 = 6); Ne 2,8; Li 2,1; C 2,4; Ar 2,8,8.
 */

const R = { r0: 30, gap: 22 };
const NAME = (z: number) => element(z)!.name.toLowerCase();

// ── Step 3: fill the shells ────────────────────────────────────────────────
function fill(z: number) {
	const sh = shellsOf(z);
	const out = sh.at(-1)!;
	return {
		scene: {
			entities: {
				a: atom(220, 225, sh, { ...R, nucleus: element(z)!.symbol, outerTone: 'accent' }),
				name: text(590, 95, NAME(z), { size: 26 }),
				arr: text(590, 160, sh.join(', '), { size: 40 }),
				info: panel(
					420,
					230,
					355,
					[
						`${z} proton${z === 1 ? '' : 's'} → ${z} electron${z === 1 ? '' : 's'}`,
						`shells used: ${sh.length}`,
						`outer shell: ${out} electron${out === 1 ? '' : 's'}`
					],
					{ size: 17 }
				)
			}
		},
		metrics: { Z: z, e: z, sh: sh.length, out }
	};
}

// ── Step 5: potassium ──────────────────────────────────────────────────────
function potassium(revealed: boolean) {
	return {
		scene: {
			entities: {
				a: atom(220, 225, revealed ? [2, 8, 8, 1] : [], {
					...R,
					nucleus: 'K',
					outerTone: 'accent',
					label: 'potassium'
				}),
				k19: text(580, 140, 'potassium: 19 electrons', { size: 20 }),
				arr: revealed
					? text(580, 225, '2, 8, 8, 1', { size: 40, tone: 'result' })
					: text(580, 225, '?', { size: 40, tone: 'unknown' })
			}
		},
		metrics: { Z: 19, e: 19, sh: revealed ? 4 : '?', out: revealed ? 1 : '?' }
	};
}

// ── Step 7: sulfur ─────────────────────────────────────────────────────────
function sulfur(revealed: boolean) {
	return {
		scene: {
			entities: {
				a: atom(220, 225, revealed ? [2, 8, 6] : [], {
					...R,
					nucleus: 'S',
					outerTone: 'accent',
					label: 'sulfur'
				}),
				work: panel(
					400,
					110,
					375,
					['shell 1: 2 → 14 left', 'shell 2: 8 → 6 left', revealed ? 'shell 3: 6' : 'shell 3: ?'],
					{ title: 'Placing 16 electrons', size: 17, highlight: 2 }
				)
			}
		},
		metrics: { Z: 16, e: 16, sh: 3, out: revealed ? 6 : '?' }
	};
}

const lesson: LessonInput = {
	id: 'electron-shells',
	title: 'Electrons in shells: 2, 8, 8',
	summary:
		'Neon glows quietly in shop signs and never reacts; sodium, with only one more electron, fizzes fiercely in water. Fill an atom’s shells yourself and see why one electron changes everything.',
	level: 'beginner',
	minutes: 8,
	version: 1,
	requires: ['atomic-and-mass-number'],
	metrics: [
		{ key: 'Z', label: 'Atomic number' },
		{ key: 'e', label: 'Electrons' },
		{ key: 'sh', label: 'Shells' },
		{ key: 'out', label: 'Outer electrons' }
	],
	goals: [
		{
			text: 'Describe electrons as arranged in shells around the nucleus, holding up to 2, 8 and 8',
			step: 2
		},
		{
			text: 'Write the electron arrangement of any of the first 20 elements, e.g. sodium 2, 8, 1',
			step: 4
		},
		{ text: 'Explain why electrons fill the inner shells first', step: 4 },
		{ text: 'Say that the outer-shell electrons decide how an atom reacts', step: 6 }
	],
	steps: [
		{
			short: 'One electron more',
			chapter: 'problem',
			title: 'Why is neon calm and sodium fierce?',
			body: [
				'The glowing gas in many shop signs is <b>neon</b>. It never reacts with anything. <b>Sodium</b> is a soft metal that fizzes and darts about on water, so it is kept under oil and handled only by chemists, in tiny pieces, behind a safety screen.',
				'Neon atoms have 10 electrons. Sodium atoms have 11. <b>How can one more electron make such a difference?</b>'
			],
			callout: {
				kind: 'concept',
				text: 'The answer is in how an atom’s electrons are arranged around its nucleus.'
			},
			changes: ['+ a neon sign', '+ a lump of sodium', '+ a question mark'],
			metrics: { Z: '?', e: '?', sh: '?', out: '?' },
			scene: {
				entities: {
					sign: rect(80, 110, 240, 120, { tone: 'error', fill: 0.12 }),
					open: text(200, 170, 'OPEN', { size: 48, tone: 'error' }),
					neL: text(200, 280, 'neon: 10 electrons', { size: 20 }),
					neD: text(200, 315, 'never reacts', { size: 18, bold: false }),
					na: rect(500, 130, 140, 80, { tone: 'muted', fill: 0.6 }),
					naL: text(570, 280, 'sodium: 11 electrons', { size: 20 }),
					naD: text(570, 315, 'reacts fiercely with water', { size: 18, bold: false }),
					q: text(410, 170, '?', { size: 64, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Shells',
			chapter: 'insight',
			title: 'Electrons live in shells',
			body: [
				'Electrons move around the nucleus in layers called <b>shells</b>. Each shell is a certain distance from the nucleus and can hold only so many electrons.',
				'The first shell holds <b>up to 2</b>. The second holds <b>up to 8</b>. In the first 20 elements, the third shell takes 8 too, and then a fourth shell starts.'
			],
			callout: {
				kind: 'concept',
				text: 'Shells are a model, not solid tracks. A circle shows how far out an electron is and how tightly it is held. A later lesson refines shells into orbitals.'
			},
			changes: ['− sign and sodium', '+ three empty shells', '+ how many each holds'],
			metrics: { Z: '?', e: '?', sh: 3, out: '?' },
			scene: {
				entities: {
					a: atom(220, 225, [0, 0, 0], { ...R, label: 'shells around a nucleus' }),
					cap: panel(
						400,
						110,
						375,
						[
							'shell 1 (nearest): up to 2',
							'shell 2: up to 8',
							'shell 3: up to 8',
							'then shell 4 starts'
						],
						{ size: 17 }
					)
				}
			}
		},
		{
			short: 'Fill the shells',
			chapter: 'explore',
			title: 'Fill an atom’s shells',
			body: [
				'Drag the slider to add protons, one at a time from hydrogen (1) to calcium (20). Each new proton brings one more electron, and it goes into the <b>innermost shell that still has room</b>.',
				'Watch the pattern: the second shell starts at lithium (3), the third at sodium (11), the fourth at potassium (19). We write the arrangement as numbers, innermost first: sodium is <b>2, 8, 1</b>.'
			],
			callout: {
				kind: 'tip',
				text: 'The numbers in an arrangement always add up to the atomic number: $2 + 8 + 1 = 11$.'
			},
			changes: ['− the empty shells', '+ an atom you fill', '+ slider: atomic number'],
			metrics: fill(11).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'z', label: 'Atomic number', min: 1, max: 20, step: 1, value: 11 }]
			},
			scene: fill(11).scene,
			live: (v) => fill(Math.min(20, Math.max(1, Math.round(Number(v.z)))))
		},
		{
			short: 'Inside first',
			chapter: 'derive',
			title: 'Why the inner shells fill first',
			body: [
				'Electrons are negative and the nucleus is positive, so every electron is pulled towards the nucleus. The nearer a shell is, the more tightly its electrons are held. So electrons <b>fill the nearest shell first</b>, like water filling a glass from the bottom.',
				'For sodium: the first shell takes 2, leaving 9. The second takes 8, leaving 1. That last electron starts the third shell: <b>2, 8, 1</b>.'
			],
			callout: {
				kind: 'concept',
				text: 'Why 2 and 8? That comes from how many orbitals each shell has, which you will meet in the intermediate layer.'
			},
			changes: ['− the atom you filled', '+ sodium', '+ placing its electrons'],
			metrics: { Z: 11, e: 11, sh: 3, out: 1 },
			scene: {
				entities: {
					a: atom(220, 225, [2, 8, 1], { ...R, nucleus: 'Na', label: 'sodium' }),
					work: panel(
						400,
						90,
						375,
						[
							'shell 1: 2 (full) → 9 left',
							'shell 2: 8 (full) → 1 left',
							'shell 3: 1',
							'sodium: 2, 8, 1'
						],
						{ title: 'Placing 11 electrons', size: 17, highlight: 3 }
					)
				}
			}
		},
		{
			short: 'Potassium',
			chapter: 'predict',
			title: 'Where does potassium’s 19th electron go?',
			body: [
				'Potassium has 19 electrons. Argon, the element before it, is 2, 8, 8. What is potassium’s arrangement?'
			],
			revealBody: [
				'<b>2, 8, 8, 1.</b> In the first 20 elements, a third shell of 8 is as full as it gets: the 19th electron starts the fourth shell. Calcium, with 20, is 2, 8, 8, 2.'
			],
			callout: {
				kind: 'warn',
				text: 'Potassium is not 2, 8, 9. After 8 electrons in the third shell, the next one goes into a new, fourth shell.'
			},
			changes: ['− sodium', '+ potassium', '~ (after you answer) its shells fill'],
			metrics: potassium(false).metrics,
			predict: {
				question: 'Potassium’s arrangement is…',
				choices: [
					{
						text: '2, 8, 9',
						hint: 'In the first 20 elements the third shell takes 8, then a fourth shell starts.'
					},
					{ text: '2, 8, 8, 1', correct: true },
					{ text: '2, 9, 8', hint: 'The second shell holds at most 8.' },
					{ text: '8, 8, 2, 1', hint: 'The innermost shell fills first, and it holds only 2.' }
				]
			},
			scene: potassium(false).scene,
			live: ({ revealed }) => potassium(revealed === true)
		},
		{
			short: 'The outer shell',
			chapter: 'insight',
			title: 'The outer shell decides',
			body: [
				'When atoms meet, it is the <b>outer-shell electrons</b> that touch and react. Neon’s outer shell is full, with 8. A full outer shell is very stable, so neon doesn’t react.',
				'Sodium has a full shell of 8 too, with <b>one lonely electron</b> outside it. That electron is easily lost, so sodium reacts fiercely. One electron, a completely different element.'
			],
			callout: {
				kind: 'tip',
				text: 'Lithium (2, 1), sodium (2, 8, 1) and potassium (2, 8, 8, 1) all have 1 outer electron, and all react in a similar way. The periodic table puts them in one column.'
			},
			changes: ['− potassium', '+ neon and sodium, outer shells outlined'],
			metrics: { Z: '10, 11', e: '10, 11', sh: '2, 3', out: '8, 1' },
			scene: {
				entities: {
					ne: atom(220, 200, [2, 8], {
						...R,
						nucleus: 'Ne',
						outerTone: 'result',
						label: 'neon: 2, 8'
					}),
					neD: text(220, 345, 'full outer shell', { size: 18, tone: 'result' }),
					a: atom(580, 200, [2, 8, 1], {
						...R,
						nucleus: 'Na',
						outerTone: 'accent',
						label: 'sodium: 2, 8, 1'
					}),
					naD: text(580, 345, '1 outer electron', { size: 18, tone: 'accent' })
				}
			}
		},
		{
			short: 'Your turn',
			chapter: 'technique',
			title: 'Sulfur’s outer electrons',
			body: [
				'Sulfur, the yellow element in matchsticks and volcano rocks, has atomic number 16. How many electrons are in its outer shell?'
			],
			revealBody: [
				'<b>6.</b> The first shell takes 2 and the second 8, which uses 10. That leaves $16 - 10 = 6$ for the third shell: sulfur is 2, 8, 6.'
			],
			callout: {
				kind: 'tip',
				text: 'A shell holds up to 8, but it only gets the electrons that are left.'
			},
			changes: ['− neon and sodium', '+ sulfur', '~ (after you answer) its shells fill'],
			metrics: sulfur(false).metrics,
			interact: {
				kind: 'input',
				prompt: 'Sulfur’s outer shell has … electrons.',
				answer: 6,
				tolerance: 0,
				hints: [
					{
						values: [8],
						text: 'The third shell can hold 8, but only 6 electrons are left for it.'
					},
					{
						values: [16],
						text: 'That is all of sulfur’s electrons. Take away the 2 + 8 in the inner shells.'
					},
					{
						values: [2],
						text: '2 is the first shell, the innermost. The outer shell is the last one.'
					}
				],
				otherHint: 'Place 2, then 8, then see how many are left.'
			},
			scene: sulfur(false).scene,
			live: ({ revealed }) => sulfur(revealed === true)
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Electrons sit in <b>shells</b> around the nucleus: up to 2 in the first, 8 in the second and, for the first 20 elements, 8 in the third.</li><li>Electrons fill the <b>innermost shell first</b>, because it holds them most tightly.</li><li>Write the arrangement innermost first: sodium 2, 8, 1. The numbers add up to the atomic number.</li><li>The <b>outer-shell electrons</b> decide how an atom reacts.</li><li>A full outer shell, like neon’s, makes an atom very stable.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: sodium loses its lonely electron and chlorine grabs one. Atoms that gain or lose electrons are called ions.'
			},
			changes: ['− sulfur', '+ sodium', '+ rules'],
			metrics: { Z: 11, e: 11, sh: 3, out: 1 },
			scene: {
				entities: {
					a: atom(200, 215, [2, 8, 1], {
						...R,
						nucleus: 'Na',
						outerTone: 'accent',
						label: 'sodium: 2, 8, 1'
					}),
					rules: panel(
						390,
						80,
						385,
						[
							'Shells hold up to 2, 8, 8',
							'Inner shells fill first',
							'Arrangement adds up to $Z$',
							'Outer electrons decide reactions',
							'Full outer shell: unreactive'
						],
						{ title: 'Rules', size: 17 }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Magnesium has 12 electrons. What is its arrangement?',
			choices: [
				{ text: '2, 10' },
				{ text: '2, 8, 2', correct: true },
				{ text: '8, 2, 2' },
				{ text: '2, 2, 8' }
			],
			explain:
				'The first shell holds 2 and the second 8, which uses 10. The last 2 go into the third shell.'
		},
		{
			kind: 'number',
			question: 'Nitrogen has atomic number 7. How many electrons are in its outer shell?',
			answer: 5,
			unit: 'electrons',
			explain:
				'The first shell takes 2, leaving $7 - 2 = 5$ for the second shell: nitrogen is 2, 5.'
		}
	]
};

export default lesson;
