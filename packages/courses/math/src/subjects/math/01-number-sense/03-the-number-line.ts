import type { Entity, Tone } from '@dfs/engine';
import { at, dot, interval, jump, numberLine, panel, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/01-number-sense/03-the-number-line.md
 * One line keeps the id `line` throughout, so it rescales between steps.
 */

type Entities = Record<string, Entity>;

const Y = 280;
const LINE = { x: 80, y: Y, width: 640, min: 0, max: 10 };
const X = (v: number) => at(LINE, v);

const line010 = (o: Record<string, unknown> = {}) => numberLine({ ...LINE, step: 1, ...o });

/** Step braces over each gap, drawn above the line (clear of the dots' labels). */
function braces(lit: number, tone: Tone = 'result', numbered = false): Entities {
	const out: Entities = {};
	for (let i = 0; i < 10; i++)
		out[`b${i}`] = interval(X(i) + 3, X(i + 1) - 3, 250, {
			style: 'brace',
			tone: i < lit ? tone : 'muted',
			label: numbered && i < lit ? String(i + 1) : undefined
		});
	return out;
}

/** Unit hops from `from`, numbered 1, 2, 3, … */
function hops(from: number, n: number, y = Y, x = X): Entities {
	const out: Entities = {};
	for (let i = 0; i < n; i++)
		out[`j${i}`] = jump(x(from + i), x(from + i + 1), y, { height: 40, label: String(i + 1) });
	return out;
}

/** A ghost line with uneven gaps, for contrast. */
function uneven(): Entities {
	const gaps = [0, 40, 70, 330, 352, 374, 396, 418, 440, 500, 560];
	const out: Entities = {
		ul: segment(80, 385, 640, 385, { tone: 'error', dashed: true }),
		ulab: text(700, 385, 'uneven', { size: 18, tone: 'error' })
	};
	gaps.forEach((g, i) => {
		out[`ut${i}`] = segment(80 + g, 377, 80 + g, 393, { tone: 'error', width: 2 });
		out[`un${i}`] = text(80 + g, 410, String(i), { size: 14, tone: 'error', bold: false });
	});
	return out;
}

const lesson: LessonInput = {
	id: 'the-number-line',
	title: 'The number line',
	summary:
		'Turn numbers into places on a line. Bigger means further right, adding means jumping, and any scale can be read once you find the size of one step.',
	minutes: 9,
	level: 'beginner',
	version: 1,
	requires: ['comparing-numbers', 'addition-as-combining'],
	metrics: [
		{ key: 'start', label: 'Start' },
		{ key: 'move', label: 'Move' },
		{ key: 'end', label: 'End' }
	],
	goals: [
		{ text: 'Build a number line with equal steps, starting from 0', step: 2 },
		{ text: 'Further right means bigger', step: 4 },
		{ text: 'Adding is jumping right; count the jumps, not the ticks', step: 6 },
		{ text: 'Read a scale that counts in 2s, 5s or 10s', step: 8 }
	],
	steps: [
		{
			short: 'Where is it?',
			chapter: 'problem',
			title: 'What number is the dot on?',
			body: [
				'Here is a line. The left end is 0 and the right end is 10. There’s a dot somewhere between them.',
				'What number is the dot on? It’s hard to say for sure. What would help you read it?'
			],
			changes: ['+ line with 0 and 10 labelled', '+ dot at 7 labelled "?"'],
			metrics: { start: '?', move: '?', end: '?' },
			scene: {
				entities: {
					line: line010({ step: 10 }),
					mystery: dot(X(7), Y, { label: '?', tone: 'unknown' })
				}
			}
		},
		{
			short: 'Equal steps',
			chapter: 'explore',
			title: 'Mark equal steps from 0',
			body: [
				'Mark ticks so that every gap is the <b>same size</b>. Start at 0. Each step to the right is “one more”: 1, 2, 3 and so on up to 10.',
				'Equal gaps matter. On a line with uneven gaps, the space from 2 to 3 might look bigger than the space from 3 to 8. Then the picture would lie about sizes.'
			],
			callout: {
				kind: 'concept',
				text: 'A <b>number line</b> is a straight line where each number is a place, with equal steps between whole numbers. 0 is where the counting starts.'
			},
			changes: [
				'+ ticks 1–9 with labels',
				'+ step braces showing equal gaps',
				'+ ghost uneven line (dashed)'
			],
			metrics: { start: '?', move: '?', end: '?' },
			scene: {
				entities: {
					line: line010(),
					...braces(10, 'accent'),
					mystery: dot(X(7), Y, { label: '?', tone: 'unknown' }),
					...uneven()
				}
			}
		},
		{
			short: 'Distance from zero',
			chapter: 'insight',
			title: 'A number tells you how far from 0',
			body: [
				'Now you can read the dot: it’s on <b>7</b>. Count the steps from 0 to the dot: seven equal steps.',
				'So on a number line, a number is a <b>distance from 0</b>. Like a ruler: the 7 cm mark is 7 cm from the end.'
			],
			changes: ['~ dot label "?" → "7"', '+ seven highlighted steps from 0'],
			metrics: { start: '?', move: '?', end: '?' },
			scene: {
				entities: {
					line: line010(),
					...braces(7, 'result', true),
					mystery: dot(X(7), Y, { label: '7', tone: 'result' })
				}
			}
		},
		{
			short: 'Bigger is further right',
			chapter: 'derive',
			title: 'Why further right means bigger',
			body: [
				'Put dots on 3 and 8. To reach 8 from 0 you take more steps than to reach 3, because you pass 3 on the way.',
				'Every step right is “one more”, so the further right a number is, the <b>bigger</b> it is. 8 is right of 3, so 8 > 3. Comparing becomes “which is further right?”.'
			],
			changes: ['− dot at 7', '+ dots at 3 and 8', '+ step brackets under each', '+ "3 < 8"'],
			metrics: { start: '?', move: '?', end: '?' },
			scene: {
				entities: {
					line: line010(),
					a: dot(X(3), Y, { tone: 'blue' }),
					b: dot(X(8), Y, { tone: 'given' }),
					ba: interval(X(0), X(3), 365, { tone: 'blue', label: '3 steps' }),
					bb: interval(X(0), X(8), 415, { tone: 'given', label: '8 steps' }),
					cmp: text(400, 150, '$3 < 8$', { size: 34 })
				}
			}
		},
		{
			short: 'Adding is jumping',
			chapter: 'technique',
			title: 'Adding means jumping to the right',
			body: [
				'Start at 3. “+ 4” means take <b>4 steps to the right</b>. Make four hops, counting each hop: one, two, three, four.',
				'You land on <b>7</b>. So 3 + 4 = 7. On a number line, adding is a walk: where you start, how far you move, and where you land.'
			],
			changes: ['− dot at 8', '+ jump 3 → 7 in four hops', '+ landing dot at 7', '+ "3 + 4 = 7"'],
			metrics: { start: 3, move: '+4', end: 7 },
			scene: {
				entities: {
					line: line010(),
					from: dot(X(3), Y, { tone: 'given' }),
					...hops(3, 4),
					to: dot(X(7), Y, { tone: 'result' }),
					eq: text(400, 140, '$3 + 4 = 7$', { size: 34 })
				}
			}
		},
		{
			short: 'Hops, not ticks',
			chapter: 'predict',
			title: 'Count the hops or the ticks?',
			body: [
				'Someone works out 5 + 3 like this: they put a finger on 5 and count “one” there, then “two” on 6, “three” on 7. They say the answer is 7. Are they right?'
			],
			revealBody: [
				'No, the answer is <b>8</b>. Standing on 5 is not a step. You count the <b>hops</b>: 5 to 6 is one, 6 to 7 is two, 7 to 8 is three.'
			],
			callout: {
				kind: 'warn',
				text: 'On a number line, count the jumps between ticks, never the tick you start on. Each jump is “one more”.'
			},
			changes: [
				'− 3 + 4 jump',
				'+ dot at 5',
				'+ ghost tick-counting',
				'~ (after you answer) jump 5 → 8 in three hops, dot at 8'
			],
			metrics: { start: 5, move: '+3', end: '?' },
			predict: {
				question: '$5 + 3$ lands on…',
				choices: [
					{ text: '7', hint: 'Did standing on 5 count as a step? Count the hops instead.' },
					{ text: '8', correct: true },
					{ text: '3', hint: '3 is how far you move, not where you land.' }
				]
			},
			scene: { entities: {} },
			live: ({ revealed }) => {
				const base: Entities = { line: line010(), from: dot(X(5), Y, { tone: 'given' }) };
				if (!revealed) {
					const ghost: Entities = {};
					['one', 'two', 'three'].forEach((w, i) => {
						ghost[`g${i}`] = text(X(5 + i), 240, w, { size: 18, tone: 'error' });
						ghost[`gd${i}`] = dot(X(5 + i), Y, { r: 6, tone: 'error', hollow: true });
					});
					return {
						scene: {
							entities: {
								...base,
								...ghost,
								eq: text(400, 140, '$5 + 3 = ?$', { size: 34, tone: 'unknown' })
							}
						}
					};
				}
				return {
					scene: {
						entities: {
							...base,
							...hops(5, 3),
							to: dot(X(8), Y, { tone: 'result' }),
							eq: text(400, 140, '$5 + 3 = 8$', { size: 34, tone: 'result' })
						}
					},
					metrics: { start: 5, move: '+3', end: 8 }
				};
			}
		},
		{
			short: 'Bigger steps',
			chapter: 'explore',
			title: 'Lines don’t always count in ones',
			body: [
				'Number lines can count in any equal steps. On this line, each step is worth <b>10</b>: 0, 10, 20, … 100. Seven steps from 0 is 70.',
				'What about the dot halfway between 40 and 50? Ten split into two equal halves is 5 and 5, so it is 40 + 5 = <b>45</b>.'
			],
			callout: {
				kind: 'tip',
				text: 'Before reading any scale, find the size of one step. Look at two labelled ticks next to each other.'
			},
			changes: [
				'~ line rescales to 0–100 in tens',
				'+ brace "1 step = 10"',
				'+ dot at 70',
				'+ dot at 45, labelled "45"'
			],
			metrics: { start: '?', move: '?', end: '?' },
			scene: {
				entities: {
					line: numberLine({ ...LINE, max: 100, step: 10 }),
					b0: interval(X(0) + 3, X(1) - 3, 250, {
						style: 'brace',
						tone: 'accent',
						label: '1 step = 10'
					}),
					seventy: dot(X(7), Y, { label: '70', tone: 'given' }),
					half: dot(X(4.5), Y, { label: '45', tone: 'result' })
				}
			}
		},
		{
			short: 'Read the scale',
			chapter: 'predict',
			title: 'What number is the arrow pointing to?',
			body: [
				'Here the labels go up in tens, but there’s a smaller tick in the middle of each gap. So each small step is worth 5.',
				'What number is the arrow pointing to?'
			],
			revealBody: ['Count in fives from 30: one small step to <b>35</b>.'],
			changes: ['~ line 0–50 with ticks every 5, labels every 10', '+ arrow at 35 "?"'],
			metrics: { start: '?', move: '?', end: '?' },
			interact: {
				kind: 'input',
				prompt: 'The arrow points to',
				answer: 35,
				hints: [
					{
						values: [31, 36],
						text: 'Each small tick is not 1. Find the step size: 30 to 40 has two small steps.'
					}
				],
				otherHint: 'Find the labelled number to the left of the arrow, then count small steps of 5.'
			},
			scene: { entities: {} },
			live: ({ revealed }) => {
				const ax = at({ ...LINE, max: 50 }, 35);
				return {
					scene: {
						entities: {
							line: numberLine({ ...LINE, max: 50, step: 5, labelEvery: 2 }),
							pointer: segment(ax, 180, ax, 262, {
								arrow: 'end',
								width: 4,
								tone: revealed ? 'result' : 'unknown'
							}),
							ans: text(ax, 155, revealed ? '35' : '?', {
								size: 30,
								tone: revealed ? 'result' : 'unknown'
							})
						}
					},
					metrics: { start: '?', move: '?', end: revealed ? 35 : '?' }
				};
			}
		},
		{
			short: 'Between and beyond',
			chapter: 'insight',
			title: 'The line keeps going, and fills in',
			body: [
				'The line has an arrow on the right because it <b>never ends</b>: there is always one more.',
				'Every point on the line is a number, even the ones between ticks. The point halfway between 2 and 3 is a number too. You’ll learn to name it when you meet fractions. And what’s to the <b>left</b> of 0? That’s the next lesson.'
			],
			changes: [
				'~ line back to 0–10',
				'+ right arrowhead and scroll',
				'+ dot halfway between 2 and 3',
				'+ dashed continuation left of 0'
			],
			metrics: { start: '?', move: '?', end: '?' },
			scene: {
				entities: {
					line: numberLine({ x: 80, y: Y, width: 650, min: 0, max: 13, step: 1 }),
					more: segment(730, Y, 765, Y, { arrow: 'end', width: 2.5 }),
					left: segment(75, Y, 30, Y, { dashed: true, tone: 'muted' }),
					leftQ: text(45, 245, '?', { size: 28, tone: 'unknown' }),
					between: dot(80 + 2.5 * 50, Y, { label: 'a number too', tone: 'accent' })
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A <b>number line</b> places numbers at <b>equal steps</b>, starting from 0.</li><li>A number is its <b>distance from 0</b>.</li><li>Further <b>right</b> means <b>bigger</b>.</li><li>Adding is <b>jumping right</b>. Count the jumps, not the ticks.</li><li>To read a scale, first find the size of one step.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: walk left past zero. Numbers below zero, the negative numbers.'
			},
			changes: ['− arrow, dashes', '+ 3 + 4 jump', '+ recap panel'],
			metrics: { start: 3, move: '+4', end: 7 },
			scene: {
				entities: {
					line: numberLine({ ...LINE, y: 380, step: 1 }),
					from: dot(X(3), 380, { tone: 'given' }),
					...hops(3, 4, 380),
					to: dot(X(7), 380, { tone: 'result' }),
					rules: panel(
						150,
						40,
						500,
						[
							'Equal steps, starting from 0',
							'A number is its distance from 0',
							'Further right means bigger',
							'Adding is jumping right: count the jumps',
							'Find the size of one step first'
						],
						{ title: 'Rules', size: 17 }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'Sana jumps from 3 to 7 on a number line. She counts the ticks 3, 4, 5, 6, 7 and says “5 jumps”. How many jumps did she really make?',
			answer: 4,
			unit: 'jumps',
			explain: 'Count the gaps, not the ticks: 3→4, 4→5, 5→6, 6→7 is 4 jumps.'
		},
		{
			kind: 'choice',
			question: 'On a number line, where is 14 compared with 9?',
			choices: [
				{ text: 'to the left of 9' },
				{ text: 'to the right of 9', correct: true },
				{ text: 'at the same place' }
			],
			explain: 'Bigger numbers are further right, and 14 is bigger than 9.'
		}
	]
};

export default lesson;
