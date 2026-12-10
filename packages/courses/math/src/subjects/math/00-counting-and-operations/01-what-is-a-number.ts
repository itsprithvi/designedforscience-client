import type { Entity, Tone } from '@dfs/engine';
import { counter, group, panel, segment, table, tally, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/00-counting-and-operations/01-what-is-a-number.md
 * The seven apples keep the ids a0…a6 (in counting order) all lesson long.
 * Each apple has its own row (y) and its own column (x), so the matching
 * lines in step 2 (down) and step 4 (across) never cross another apple.
 */

type Entities = Record<string, Entity>;

/** Apple offsets from the plate centre, in counting order (top to bottom). */
const OFF: [number, number][] = [
	[-35, -66],
	[70, -44],
	[-105, -22],
	[35, 0],
	[105, 22],
	[-70, 44],
	[0, 66]
];
const WORDS = ['one', 'two', 'three', 'four', 'five', 'six', 'seven'];

const A = { x: 215, y: 225 };
const B = { x: 625, y: 225 };

const plateA = (x = A.x, y = A.y, s = 1) =>
	group(x, y, 300 * s, 190 * s, { style: 'plate', tone: 'muted' });
const plateB = (o: { x?: number; y?: number; s?: number; glow?: boolean } = {}) => {
	const s = o.s ?? 1;
	return group(o.x ?? B.x, o.y ?? B.y, 260 * s, 170 * s, {
		style: 'plate',
		tone: o.glow ? 'result' : 'muted',
		filled: o.glow
	});
};

/** The seven apples on a plate centred at (cx, cy), scaled by s. */
function apples(
	cx: number,
	cy: number,
	o: { s?: number; tone?: (k: number) => Tone; label?: (k: number) => string | undefined } = {}
): Entities {
	const s = o.s ?? 1;
	const out: Entities = {};
	OFF.forEach(([dx, dy], k) => {
		out[`a${k}`] = counter(cx + dx * s, cy + dy * s, {
			style: 'apple',
			r: 13 * s,
			tone: o.tone ? o.tone(k) : 'accent',
			label: o.label?.(k)
		});
	});
	return out;
}

const q = (x: number, value: string, tone: Tone, y = 90, size = 36): Entity =>
	text(x, y, value, { size, tone });

/** The two plates with their "how many" labels, as in steps 1–5 and 8. */
const twoPlates = (qA: [string, Tone], qB: [string, Tone], glowB = false): Entities => ({
	plateA: plateA(),
	plateB: plateB({ glow: glowB }),
	qA: q(A.x, ...qA),
	qB: q(B.x, ...qB)
});

/** Pebble x positions: one under each apple column, left to right. */
const PEBBLE_Y = 375;

/** New counting order for step 5: starts at the bottom-right apple. */
const NEW_ORDER = [4, 1, 0, 2, 5, 6, 3];

/** Staircase of apple columns 1…6 (step 6). */
function staircase(): Entities {
	const out: Entities = {};
	for (let c = 0; c < 6; c++) {
		const x = 400 + c * 60;
		for (let k = 0; k <= c; k++)
			out[`st${c}_${k}`] = counter(x, 315 - k * 30, { style: 'apple', r: 11, tone: 'accent' });
		out[`stn${c}`] = text(x, 357, String(c + 1), { size: 22 });
	}
	return out;
}

/** Table of tally / word / numeral for 1…5, with real tally marks drawn in row 1. */
function numeralTable(): Entities {
	const out: Entities = {
		numerals: table(
			150,
			80,
			[
				['Tally', '', '', '', '', ''],
				['Word', 'one', 'two', 'three', 'four', 'five'],
				['Numeral', '1', '2', '3', '4', '5']
			],
			{ colW: [120, 100, 100, 100, 100, 100], rowH: 50, header: false, size: 18 }
		)
	};
	const h = 30;
	const step = h * 0.32;
	for (let n = 1; n <= 5; n++) {
		const cx = 320 + (n - 1) * 100;
		const w = (Math.min(n, 4) - 1) * step;
		out[`tally${n}`] = tally(cx - w / 2, 105, n, { h });
	}
	return out;
}

const digits = (): Entities =>
	Object.fromEntries(
		Array.from({ length: 10 }, (_, i) => [
			`d${i}`,
			text(130 + 60 * i, 320, String(i), { size: 40, tone: i === 0 ? 'muted' : 'ink' })
		])
	);

const lesson: LessonInput = {
	id: 'what-is-a-number',
	title: 'What is a number? Counting and zero',
	summary:
		'Find out what a number really is, why counting always works, and why “nothing” gets its own number.',
	minutes: 7,
	level: 'beginner',
	version: 1,
	requires: [],
	metrics: [
		{ key: 'apples', label: 'Apples' },
		{ key: 'plate2', label: 'Second plate' }
	],
	goals: [
		{ text: 'A number tells you “how many”', step: 2 },
		{
			text: 'Count by giving each object exactly one counting word; the last word is the answer',
			step: 4
		},
		{ text: 'The order you count in does not change the answer', step: 5 },
		{ text: 'Zero is the number for “none”, and it is a number like any other', step: 8 }
	],
	steps: [
		{
			short: 'How many?',
			chapter: 'problem',
			title: 'How many apples are on each plate?',
			body: [
				'Here are two plates. One has some apples, scattered about. The other has none.',
				'How many apples are on each plate? You may feel you already know how to answer. In this lesson we slow right down and ask what is <b>really happening</b> when you count.'
			],
			changes: ['+ two plates', '+ 7 apples on the left plate', '+ "?" above each plate'],
			metrics: { apples: '?', plate2: '?' },
			scene: {
				entities: {
					...twoPlates(['?', 'unknown'], ['?', 'unknown']),
					...apples(A.x, A.y)
				}
			}
		},
		{
			short: 'Matching',
			chapter: 'explore',
			title: 'Before counting words: matching',
			body: [
				'Long before people had counting words, shepherds kept a pebble for each sheep. If every sheep matched one pebble, with none left over on either side, no sheep was missing.',
				'That matching is the heart of a number. Seven apples and seven pebbles share something: they <b>match exactly</b>. That shared “how many” is what we call a <b>number</b>.'
			],
			callout: {
				kind: 'concept',
				text: 'A number tells you how many things are in a collection. Any two collections that match one-to-one have the same number.'
			},
			changes: ['+ row of 7 pebbles', '+ matching lines, one per apple'],
			metrics: { apples: '?', plate2: '?' },
			scene: {
				entities: {
					...twoPlates(['?', 'unknown'], ['?', 'unknown']),
					...Object.fromEntries(
						OFF.map(([dx, dy], k) => [
							`m${k}`,
							segment(A.x + dx, A.y + dy + 14, A.x + dx, PEBBLE_Y - 13, {
								tone: 'muted',
								width: 1.5
							})
						])
					),
					...apples(A.x, A.y),
					...Object.fromEntries(
						OFF.map(([dx], k) => [
							`pebble${k}`,
							counter(A.x + dx, PEBBLE_Y, { r: 12, tone: 'muted' })
						])
					)
				}
			}
		},
		{
			short: 'Counting words',
			chapter: 'technique',
			title: 'Counting is matching to words',
			body: [
				'Counting words do the pebbles’ job. Say the words in their fixed order: one, two, three, four… and touch <b>one apple per word</b>.',
				'Two rules keep it honest. Every apple gets a word. No apple gets two words.'
			],
			callout: {
				kind: 'warn',
				text: 'Most counting mistakes are one apple touched twice, or one skipped. Move each apple aside (or tick it) as you count it.'
			},
			changes: ['− pebbles and lines', '+ counting-word tag on each apple, one at a time'],
			metrics: { apples: '?', plate2: '?' },
			scene: {
				entities: {
					...twoPlates(['?', 'unknown'], ['?', 'unknown']),
					...apples(A.x, A.y, {
						tone: (k) => (k < 4 ? 'given' : 'accent'),
						label: (k) => (k < 4 ? WORDS[k] : undefined)
					})
				}
			}
		},
		{
			short: 'Why the last word',
			chapter: 'derive',
			title: 'Why the last word you say is the answer',
			body: [
				'Look at the words you said: one, two, three, four, five, six, seven. That list of words is itself a collection, and it has seven words in it. The word “seven” is the name for exactly that many.',
				'Each word went to one apple, and each apple got one word. So the words and the apples <b>match exactly</b>, like the pebbles did. Matching collections have the same number. So there are seven apples, and the <b>last word</b> names that number.',
				'We write it with the symbol <b>7</b>, called a <b>numeral</b> (a written sign for a number).'
			],
			changes: [
				'+ column of the seven words, each linked to its apple',
				'~ last tag "seven" highlighted',
				'~ qA "?" → "7"'
			],
			metrics: { apples: 7, plate2: '?' },
			scene: {
				entities: {
					...twoPlates(['7', 'result'], ['?', 'unknown']),
					...Object.fromEntries(
						OFF.map(([dx, dy], k) => [
							`l${k}`,
							segment(A.x + dx + 15, A.y + dy, 388, A.y + dy, { tone: 'muted', width: 1.5 })
						])
					),
					...apples(A.x, A.y, { tone: (k) => (k === 6 ? 'result' : 'given') }),
					...Object.fromEntries(
						OFF.map(([, dy], k) => [
							`w${k}`,
							text(395, A.y + dy, WORDS[k]!, {
								size: k === 6 ? 20 : 15,
								anchor: 'start',
								tone: k === 6 ? 'result' : 'ink'
							})
						])
					)
				}
			}
		},
		{
			short: 'A new order',
			chapter: 'predict',
			title: 'What if you count in a different order?',
			body: [
				'This time, start with a different apple and wander a different way round the plate. Will you get a different number?',
				'Think about it first.'
			],
			revealBody: [
				'Still seven. You matched the <b>same apples</b> to the same seven words. Only the order of touching changed, and every apple still got exactly one word. So the count must be the same.'
			],
			callout: {
				kind: 'insight',
				text: 'The number belongs to the collection, not to the way you count it.'
			},
			changes: [
				'− tags',
				'+ dashed counting path in a new order',
				'+ tags reappear along the new path, ending "seven"'
			],
			metrics: { apples: 7, plate2: '?' },
			predict: {
				question: 'Counting in a new order gives…',
				choices: [
					{ text: '7 again', correct: true },
					{
						text: 'a different number',
						hint: 'Did any apple get added or taken away? Each still gets one word.'
					},
					{
						text: 'it depends who counts',
						hint: 'Anyone who matches one word per apple ends on the same word.'
					}
				]
			},
			scene: {
				entities: {
					...twoPlates(['7', 'result'], ['?', 'unknown']),
					...Object.fromEntries(
						NEW_ORDER.slice(1).map((k, i) => {
							const from = OFF[NEW_ORDER[i]!]!;
							const to = OFF[k]!;
							return [
								`path${i}`,
								segment(A.x + from[0], A.y + from[1], A.x + to[0], A.y + to[1], {
									tone: 'muted',
									width: 2,
									dashed: true
								})
							];
						})
					),
					...apples(A.x, A.y, { tone: (k) => (k === NEW_ORDER[0] ? 'accent' : 'given') })
				}
			},
			live: ({ revealed }) =>
				revealed
					? {
							scene: {
								entities: {
									...twoPlates(['7', 'result'], ['?', 'unknown']),
									...apples(A.x, A.y, {
										tone: (k) => (k === NEW_ORDER[6] ? 'result' : 'given'),
										label: (k) => WORDS[NEW_ORDER.indexOf(k)]
									})
								}
							}
						}
					: {}
		},
		{
			short: 'One more',
			chapter: 'explore',
			title: 'Each number is one more than the one before',
			body: [
				'Put one apple down, then add one more each time. Each column is <b>one more</b> than the one before it.',
				'That is why counting words come in a fixed order. The next word always means “one more”. And there is no last number: you can always add one more.'
			],
			changes: ['+ staircase of apple columns 1 to 6 with numerals'],
			metrics: { apples: 7, plate2: '?' },
			scene: {
				entities: {
					plateA: plateA(180),
					qA: q(180, '7', 'result'),
					...apples(180, A.y, { tone: () => 'given' }),
					...staircase()
				}
			}
		},
		{
			short: 'Numerals',
			chapter: 'explore',
			title: 'Ten symbols for writing numbers',
			body: [
				'The same number can be written in many ways: tally marks, a word, or a numeral. They all mean the same “how many”.',
				'Most of the world writes numbers with ten symbols called <b>digits</b>: 0 1 2 3 4 5 6 7 8 9. Notice the first one. What could 0 count?'
			],
			changes: [
				'− staircase',
				'+ table of tally / word / numeral',
				'+ row of ten digits, 0 greyed'
			],
			metrics: { apples: 7, plate2: '?' },
			scene: { entities: { ...numeralTable(), ...digits() } }
		},
		{
			short: 'Zero',
			chapter: 'insight',
			title: 'Zero: the number for “none”',
			body: [
				'How many apples are on the empty plate? None. The number for “none” is <b>zero</b>, written 0.',
				'Zero is a number like any other. It answers the question “how many?”, the same job 7 does for the other plate. It also sits before 1: one more than zero is one.'
			],
			callout: {
				kind: 'warn',
				text: '“Zero means nothing, so it isn’t a number” is a very common idea, and it is wrong. “Nothing on the plate” is a fact about the plate. Zero is the number that describes it.'
			},
			changes: ['~ qB "?" → "0"', '~ digit 0 turns from grey to highlighted'],
			metrics: { apples: 7, plate2: 0 },
			scene: {
				entities: {
					...twoPlates(['7', 'result'], ['0', 'result'], true),
					...apples(A.x, A.y, { tone: () => 'given' }),
					d0: text(745, 45, '0', { size: 28, tone: 'result' })
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A <b>number</b> tells you how many things are in a collection.</li><li>To count, match each object to <b>exactly one</b> counting word, in order.</li><li>The <b>last word</b> you say is how many there are.</li><li>Counting in a different order gives the <b>same</b> number.</li><li><b>Zero</b> (0) is the number for “none”. It is a number like any other.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: with two piles in front of you, how do you tell which has more?'
			},
			changes: ['+ recap panel'],
			metrics: { apples: 7, plate2: 0 },
			scene: {
				entities: {
					plateA: plateA(120, 250, 0.6),
					plateB: plateB({ x: 310, y: 250, s: 0.7 }),
					qA: q(120, '7', 'result', 165, 32),
					qB: q(310, '0', 'result', 165, 32),
					...apples(120, 250, { s: 0.6, tone: () => 'given' }),
					rules: panel(
						430,
						110,
						340,
						[
							'A number tells how many.',
							'Match each object to one word.',
							'The last word is the answer.',
							'Any order gives the same count.',
							'0 is the number for none.'
						],
						{ title: 'Counting rules', size: 16 }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Riya’s box has no marbles in it. Which statement is true?',
			choices: [
				{ text: '0 is not a number, it just means empty' },
				{ text: 'She has 0 marbles, and 0 is a number', correct: true },
				{ text: 'She has 1 marble, the box itself' }
			],
			explain: '0 answers “how many?” when there are none, so it is a number like any other.'
		},
		{
			kind: 'number',
			question:
				'Aman counts 9 mangoes, but by mistake he says two counting words for one mango. Which number does he end on?',
			answer: 10,
			explain:
				'One mango got an extra word, so he ends one too far: 10 instead of 9. Each object must get exactly one word.'
		}
	]
};

export default lesson;
