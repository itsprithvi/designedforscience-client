import type { Entity, Tone } from '@dfs/engine';
import { circle, counter, panel, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/00-counting-and-operations/02-comparing-numbers.md
 * Riya's marbles are r0…r4 and Sam's are s0…s7 throughout, so they slide
 * between the spread, paired and "faded to the top" layouts.
 */

type Entities = Record<string, Entity>;

const RIYA_Y = 170;
const SAM_Y = 270;
const PACK = 34;
const SPREAD = 120;
const X0 = 200;

const packedX = (i: number) => X0 + i * PACK;
const spreadX = (i: number) => X0 + i * SPREAD;

const riya = (x: (i: number) => number, o: { tags?: boolean } = {}): Entities =>
	Object.fromEntries(
		Array.from({ length: 5 }, (_, i) => [
			`r${i}`,
			counter(x(i), RIYA_Y, {
				style: 'marble',
				tone: 'blue',
				text: o.tags ? String(i + 1) : undefined
			})
		])
	);

const sam = (n: number, o: { tags?: boolean; highlight?: boolean } = {}): Entities =>
	Object.fromEntries(
		Array.from({ length: n }, (_, i) => [
			`s${i}`,
			counter(packedX(i), SAM_Y, {
				style: 'marble',
				tone: o.highlight && i >= 5 ? 'accent' : 'given',
				text: o.tags ? String(i + 1) : undefined
			})
		])
	);

/** Pairing lines from Riya's marble i (at x(i)) down to Sam's marble i. */
const pairs = (x: (i: number) => number): Entities =>
	Object.fromEntries(
		Array.from({ length: 5 }, (_, i) => [
			`p${i}`,
			segment(x(i), RIYA_Y + 15, packedX(i), SAM_Y - 15, { tone: 'muted', width: 1.8 })
		])
	);

const names: Entities = {
	riyaName: text(110, RIYA_Y, 'Riya', { size: 20, tone: 'blue' }),
	samName: text(110, SAM_Y, 'Sam', { size: 20 })
};

/** Marbles shrunk and faded to the top (steps 6 and 7). */
const topMarbles = (): Entities => ({
	riyaName: text(250, 45, 'Riya', { size: 16, tone: 'blue', anchor: 'end' }),
	samName: text(250, 80, 'Sam', { size: 16, anchor: 'end' }),
	...Object.fromEntries(
		Array.from({ length: 5 }, (_, i) => [
			`r${i}`,
			counter(280 + i * 28, 45, { style: 'marble', tone: 'blue', r: 10, opacity: 0.6 })
		])
	),
	...Object.fromEntries(
		Array.from({ length: 5 }, (_, i) => [
			`s${i}`,
			counter(280 + i * 28, 80, { style: 'marble', tone: 'given', r: 10, opacity: 0.6 })
		])
	)
});

const SYMBOL_LINES = [
	'$8 > 5$ · 8 is greater than 5',
	'$5 < 8$ · 5 is less than 8',
	'$5 = 5$ · 5 is equal to 5'
];

/** A big "a ? b" made of three texts, so the numbers can swap places. */
const bigCompare = (
	left: { id: string; v: string },
	sym: string,
	right: { id: string; v: string },
	y = 150,
	symTone: Tone = 'result'
): Entities => ({
	[left.id]: text(330, y, left.v, { size: 48 }),
	sym: text(400, y, sym, { size: 48, tone: symTone }),
	[right.id]: text(470, y, right.v, { size: 48 })
});

/** Step 8: 4 green and 9 purple counters, paired after the reveal. */
function fourNine(revealed: boolean): Entities {
	const out: Entities = {
		gName: text(140, 230, '4', { size: 26, tone: 'result' }),
		pName: text(140, 320, '9', { size: 26, tone: 'unknown' })
	};
	if (revealed)
		for (let i = 0; i < 4; i++)
			out[`fp${i}`] = segment(200 + i * 40, 245, 200 + i * 40, 305, { tone: 'muted', width: 1.8 });
	for (let i = 0; i < 4; i++) out[`g${i}`] = counter(200 + i * 40, 230, { tone: 'result' });
	for (let i = 0; i < 9; i++)
		out[`v${i}`] = counter(200 + i * 40, 320, {
			tone: revealed && i >= 4 ? 'accent' : 'unknown'
		});
	return out;
}

const lesson: LessonInput = {
	id: 'comparing-numbers',
	title: 'Bigger, smaller, equal: <, >, =',
	summary:
		'Use matching to see which of two numbers is bigger, and learn the three symbols that say it.',
	minutes: 7,
	level: 'beginner',
	version: 1,
	requires: ['what-is-a-number'],
	metrics: [
		{ key: 'riya', label: 'Riya' },
		{ key: 'sam', label: 'Sam' },
		{ key: 'extra', label: 'Extra' }
	],
	goals: [
		{ text: 'Compare two collections by matching them one-to-one', step: 2 },
		{ text: 'A number that comes later in counting is bigger', step: 4 },
		{ text: 'Read and write <, > and =', step: 6 }
	],
	steps: [
		{
			short: 'Who has more?',
			chapter: 'problem',
			title: 'Who has more marbles?',
			body: [
				'Riya and Sam each put their marbles in a row. Riya’s row is longer. Does that mean Riya has more?',
				'Make a guess. Then we will find a way to be sure, without even counting.'
			],
			changes: ['+ Riya’s row of 5, spread out', '+ Sam’s row of 8, bunched up', '+ question text'],
			metrics: { riya: '?', sam: '?', extra: '?' },
			scene: {
				entities: {
					q: text(400, 80, 'Who has more?', { size: 30, tone: 'unknown' }),
					...names,
					...riya(spreadX),
					...sam(8)
				}
			}
		},
		{
			short: 'Match them',
			chapter: 'explore',
			title: 'Pair them up, one with one',
			body: [
				'Pair each of Riya’s marbles with one of Sam’s. When Riya runs out, Sam still has marbles with <b>no partner</b>.',
				'So Sam has more. The leftover marbles show how many more: 3.'
			],
			callout: {
				kind: 'concept',
				text: 'Matching one-to-one compares two collections without counting. Whichever side has leftovers has more.'
			},
			changes: [
				'~ Riya’s marbles move above Sam’s',
				'+ 5 pairing lines',
				'~ Sam’s 3 unpaired marbles highlighted'
			],
			metrics: { riya: '?', sam: '?', extra: 3 },
			scene: {
				entities: {
					q: text(400, 80, 'Who has more?', { size: 30, tone: 'unknown' }),
					...names,
					...pairs(packedX),
					...riya(packedX),
					...sam(8, { highlight: true })
				}
			}
		},
		{
			short: 'Looks can fool you',
			chapter: 'insight',
			title: 'A longer row is not always more',
			body: [
				'Spread the marbles out, then push them back. The pairs never change. Moving marbles around cannot add or remove any.',
				'So the length of a row tells you nothing. Only matching (or counting) tells you how many.'
			],
			callout: {
				kind: 'warn',
				text: 'Don’t judge “how many” by how much space things take up. A spread-out pile can have fewer than a tight one.'
			},
			changes: ['~ Riya’s marbles spread out and return, lines stretching'],
			metrics: { riya: '?', sam: '?', extra: 3 },
			scene: {
				entities: {
					...names,
					...pairs(spreadX),
					...riya(spreadX),
					...sam(8, { highlight: true })
				}
			}
		},
		{
			short: 'Count and compare',
			chapter: 'derive',
			title: 'Why the later number is bigger',
			body: [
				'Now count. Riya has <b>5</b>; Sam has <b>8</b>. When you count Sam’s marbles, you pass 5 and keep going: 6, 7, 8. Those extra words are the leftover marbles.',
				'So whenever one number comes <b>later</b> in counting than another, it is bigger. 8 comes after 5, so 8 is bigger than 5.'
			],
			callout: {
				kind: 'insight',
				text: 'Zero comes before every counting number, so zero is smaller than all of them.'
			},
			changes: ['+ counting tags on every marble', '+ numeral row with 5 and 8 circled'],
			metrics: { riya: 5, sam: 8, extra: 3 },
			scene: {
				entities: {
					...names,
					...pairs(packedX),
					...riya(packedX, { tags: true }),
					...sam(8, { highlight: true, tags: true }),
					ring5: circle(400, 380, 20, { tone: 'blue' }),
					ring8: circle(550, 380, 20, { tone: 'accent' }),
					...Object.fromEntries(
						Array.from({ length: 11 }, (_, i) => [
							`n${i}`,
							text(150 + 50 * i, 380, String(i), { size: 24 })
						])
					)
				}
			}
		},
		{
			short: 'Equal',
			chapter: 'explore',
			title: 'When nobody has leftovers',
			body: [
				'Sam puts 3 marbles away. Now every marble has a partner and nothing is left over.',
				'When two collections match exactly, they have the <b>same</b> number. We say the numbers are <b>equal</b>.'
			],
			changes: ['− Sam’s 3 extra marbles (slide away)', '+ "5 and 5" text'],
			metrics: { riya: 5, sam: 5, extra: 0 },
			scene: {
				entities: {
					q: text(400, 80, '5 and 5', { size: 30, tone: 'result' }),
					...names,
					...pairs(packedX),
					...riya(packedX, { tags: true }),
					...sam(5, { tags: true })
				}
			}
		},
		{
			short: 'Three symbols',
			chapter: 'technique',
			title: 'Writing it down: <, > and =',
			body: [
				'Mathematicians use three symbols. <b>></b> means “is greater than”. <b><</b> means “is less than”. <b>=</b> means “is equal to”.',
				'To tell < and > apart, look at the shape. The <b>wide open side faces the bigger number</b>. The narrow point faces the smaller number.'
			],
			callout: {
				kind: 'tip',
				text: 'Read from left to right. 8 > 5 is read “8 is greater than 5”.'
			},
			changes: ['+ panel with three symbol lines'],
			metrics: { riya: 5, sam: 5, extra: 0 },
			scene: {
				entities: {
					...topMarbles(),
					...bigCompare({ id: 'big8', v: '8' }, '>', { id: 'big5', v: '5' }),
					symbols: panel(190, 210, 420, SYMBOL_LINES, { lineH: 44, size: 22 })
				}
			}
		},
		{
			short: 'Same fact, two ways',
			chapter: 'insight',
			title: '8 > 5 and 5 < 8 say the same thing',
			body: [
				'Turn “8 > 5” around and you get “5 < 8”. It is the <b>same fact</b>, read from the other end.',
				'The wide side still faces 8, because 8 is still the bigger number.'
			],
			changes: ['~ "8 > 5" turns into "5 < 8"'],
			metrics: { riya: 5, sam: 5, extra: 0 },
			scene: {
				entities: {
					...topMarbles(),
					...bigCompare({ id: 'big5', v: '5' }, '<', { id: 'big8', v: '8' }),
					symbols: panel(190, 210, 420, SYMBOL_LINES, { lineH: 44, size: 22, highlight: 1 })
				}
			}
		},
		{
			short: 'Your turn',
			chapter: 'predict',
			title: 'Which symbol goes in the gap?',
			body: ['Which symbol fits between 4 and 9: <, > or =?'],
			revealBody: [
				'The counters pair up and 9 has 5 left over. So 9 is bigger, the wide side faces 9, and the answer is <b>4 < 9</b>.'
			],
			changes: [
				'+ "4 ☐ 9" text',
				'+ 4 and 9 counters',
				'~ (after you answer) pairing lines, ☐ → <'
			],
			metrics: { riya: 5, sam: 5, extra: 0 },
			predict: {
				question: '4 ☐ 9',
				choices: [
					{ text: '<', correct: true },
					{
						text: '>',
						hint: 'The wide side should face the bigger number. Which is bigger, 4 or 9?'
					},
					{ text: '=', hint: 'Pair them up: does anyone have leftovers?' }
				]
			},
			scene: {
				entities: {
					...bigCompare({ id: 'big4', v: '4' }, '☐', { id: 'big9', v: '9' }, 110, 'unknown'),
					...fourNine(false)
				}
			},
			live: ({ revealed }) =>
				revealed
					? {
							scene: {
								entities: {
									...bigCompare({ id: 'big4', v: '4' }, '<', { id: 'big9', v: '9' }, 110),
									...fourNine(true)
								}
							}
						}
					: {}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>To compare two collections, <b>match them one-to-one</b>. The side with leftovers has more.</li><li>How spread out things are does not change how many there are.</li><li>A number that comes <b>later</b> in counting is bigger.</li><li><b>></b> greater than, <b><</b> less than, <b>=</b> equal to. The wide side faces the bigger number.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: what happens when you put two collections together? That is addition.'
			},
			changes: ['− counters', '~ panel becomes recap'],
			metrics: { riya: 5, sam: 5, extra: 0 },
			scene: {
				entities: {
					symbols: panel(190, 110, 420, [...SYMBOL_LINES, '$4 < 9$'], {
						lineH: 44,
						size: 22,
						title: 'The wide side faces the bigger number'
					})
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Which statement is true?',
			choices: [{ text: '9 > 12' }, { text: '12 > 9', correct: true }, { text: '12 = 9' }],
			explain: '12 comes later than 9 when you count, so 12 is bigger: $12 > 9$.'
		},
		{
			kind: 'choice',
			question:
				'One plate has 6 laddoos in a row; another has 6 laddoos in a heap. Which sign goes between them?',
			choices: [{ text: '<' }, { text: '>' }, { text: '=', correct: true }],
			explain:
				'Both plates have 6. Matching them one-to-one leaves nothing over, however they are arranged.'
		}
	]
};

export default lesson;
