import type { Entity } from '@dfs/engine';
import {
	at,
	block,
	grid,
	group,
	jump,
	numberLine,
	panel,
	segment,
	table,
	text,
	type GridRegion
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/02-fractions-ratios-percentages/10-decimal-operations.md
 * The column sums are drawn as a `table` (id `pc`) with a decimal-point
 * column, because a place chart holds only one row of digits.
 */

type Entities = Record<string, Entity>;

const HEAD = ['', 'Ones', '.', 'Tenths', 'Hundredths'];
const COLS = [110, 100, 30, 110, 150];

const chart = (
	x: number,
	y: number,
	rows: string[][],
	o: Partial<Parameters<typeof table>[3]> = {}
) => table(x, y, [HEAD, ...rows], { colW: COLS, rowH: 46, size: 22, ...o });

const ADD_ROWS = [
	['snack', '2', '.', '7', '5'],
	['juice', '1', '.', '5', '0']
];

/** Price tag: a box with text inside. */
const tag = (id: string, x: number, label: string): Entities => ({
	[`${id}Box`]: group(x, 170, 240, 90, { style: 'box', tone: 'given', filled: true }),
	[`${id}T`]: text(x, 170, label, { size: 26 })
});

/** The 10 × 10 unit square with 0.3 × 0.2 shaded. */
const overlapRegions: GridRegion[] = [
	{ r0: 0, c0: 0, r1: 2, c1: 3, tone: 'result' },
	{ r0: 0, c0: 0, r1: 10, c1: 3, tone: 'blue' },
	{ r0: 0, c0: 0, r1: 2, c1: 10, tone: 'accent' }
];

/** 1.2 ÷ 0.3 and 12 ÷ 3 on two lines. */
function twoLines(
	x: number,
	w: number,
	y1: number,
	y2: number,
	h: number,
	numbered = true
): Entities {
	const top = numberLine({ x, y: y1, width: w, min: 0, max: 1.2, step: 0.1, labelEvery: 3 });
	const bot = numberLine({ x, y: y2, width: w, min: 0, max: 12, step: 1, labelEvery: 3 });
	const out: Entities = { line: top, line2: bot };
	for (let i = 0; i < 4; i++) {
		out[`j${i}`] = jump(at(top, i * 0.3), at(top, (i + 1) * 0.3), y1, {
			height: h,
			label: numbered ? String(i + 1) : undefined
		});
		out[`k${i}`] = jump(at(bot, i * 3), at(bot, (i + 1) * 3), y2, {
			height: h,
			tone: 'blue',
			label: numbered ? String(i + 1) : undefined
		});
	}
	return out;
}

const lesson: LessonInput = {
	id: 'decimal-operations',
	title: 'Adding, multiplying and dividing decimals',
	summary:
		'Line up the points to add, use the grid to see why decimal places add when you multiply, and turn any decimal division into a whole-number one.',
	minutes: 10,
	level: 'beginner',
	version: 1,
	requires: ['decimals-and-place-value'],
	metrics: [
		{ key: 'a', label: 'First' },
		{ key: 'b', label: 'Second' },
		{ key: 'result', label: 'Result' }
	],
	goals: [
		{ text: 'Add and subtract by lining up the decimal points (place with place)', step: 4 },
		{ text: 'See on a grid why tenths × tenths = hundredths', step: 6 },
		{ text: 'Multiply decimals by counting decimal places', step: 7 },
		{ text: 'Divide by a decimal by scaling both numbers by 10', step: 9 }
	],
	steps: [
		{
			short: 'The question',
			chapter: 'problem',
			title: '\\$2.75 plus \\$1.5',
			body: [
				'A snack costs \\$2.75 and a juice costs \\$1.5 (that is, \\$1.50). How much do you pay altogether?',
				'Before calculating, estimate: about \\$3 + about \\$1.50 is about \\$4.50. Keep that in mind.'
			],
			changes: ['+ two price tags', '+ question'],
			metrics: { a: 2.75, b: 1.5, result: '?' },
			scene: {
				entities: {
					...tag('snack', 250, 'snack \\$2.75'),
					...tag('juice', 550, 'juice \\$1.5'),
					q: text(400, 320, '2.75 + 1.5 = ?', { size: 36, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Into the chart',
			chapter: 'explore',
			title: 'Put each digit in its place',
			body: [
				'Write both numbers in a place chart. 2.75 is 2 ones, 7 tenths, 5 hundredths. 1.5 is 1 one and 5 tenths.',
				'1.5 has no hundredths, so write a 0 there: <b>1.50</b>. That changes nothing, as you saw last lesson.'
			],
			changes: ['+ place chart with both numbers'],
			metrics: { a: 2.75, b: '1.50', result: '?' },
			scene: {
				entities: {
					pc: chart(170, 100, ADD_ROWS),
					zero: text(400 + 155, 270, 'the 0 changes nothing', {
						size: 15,
						anchor: 'start',
						tone: 'muted'
					})
				}
			}
		},
		{
			short: 'The trap',
			chapter: 'predict',
			title: 'What is 2.75 + 1.5?',
			body: [
				'Someone wrote the numbers lined up on the right, like whole numbers, and got 2.90.',
				'What is the correct total?'
			],
			callout: {
				kind: 'warn',
				text: 'Line up the decimal points, not the last digits. Then ones add to ones, tenths to tenths, hundredths to hundredths.'
			},
			changes: ['+ wrong right-aligned layout'],
			metrics: { a: 2.75, b: 1.5, result: '?' },
			predict: {
				question: '2.75 + 1.5 = ?',
				choices: [
					{ text: '4.25', correct: true },
					{
						text: '2.90',
						hint: 'Your estimate was about 4.50. Lining up on the right adds 5 tenths to 5 hundredths. Those are different sizes.'
					},
					{
						text: '3.80',
						hint: 'Check the ones: 2 + 1 is already 3, and 7 tenths + 5 tenths is more than 1.'
					}
				]
			},
			scene: { entities: {} },
			live: ({ revealed }) => ({
				scene: {
					entities: {
						pc: chart(30, 100, ADD_ROWS),
						wrongT: text(650, 75, 'lined up on the right', { size: 16, tone: 'error' }),
						wrong: table(
							560,
							100,
							[
								['2', '.', '7', '5'],
								['', '1', '.', '5'],
								['2', '.', '9', '0']
							],
							{
								colW: 45,
								rowH: 46,
								size: 22,
								header: false,
								highlightCol: revealed ? 1 : undefined,
								tone: 'error'
							}
						),
						...(revealed
							? {
									cross: text(650, 290, '✗', { size: 40, tone: 'error' }),
									why: text(650, 340, 'its 1 sits under the tenths', { size: 16, tone: 'error' })
								}
							: {})
					}
				}
			})
		},
		{
			short: 'Add',
			chapter: 'technique',
			title: 'Add column by column, and carry',
			body: [
				'Start at the right. 5 hundredths + 0 hundredths = 5 hundredths. 7 tenths + 5 tenths = 12 tenths, which is 1 one and 2 tenths: write 2, carry 1 to the ones.',
				'2 + 1 + 1 carried = 4 ones. The total is <b>\\$4.25</b>, close to the estimate of \\$4.50. Carrying works exactly as with whole numbers, because 10 of any place make 1 of the next.'
			],
			changes: ['− wrong layout', '+ column-by-column addition with carry'],
			metrics: { a: 2.75, b: '1.50', result: 4.25 },
			scene: {
				entities: {
					carry: jump(170 + 110 + 100 + 30 + 50, 170 + 110 + 50, 96, {
						height: 40,
						tone: 'accent',
						label: 'carry 1'
					}),
					pc: chart(170, 100, [...ADD_ROWS, ['total', '4', '.', '2', '5']], {
						highlightRow: 3,
						tone: 'result'
					}),
					work: text(400, 360, '5 + 0 = 5,  7 + 5 = 12,  2 + 1 + 1 = 4', {
						size: 18,
						tone: 'muted'
					})
				}
			}
		},
		{
			short: 'Subtract',
			chapter: 'explore',
			title: 'Taking away: fill the empty places',
			body: [
				'You have ₹5 and spend ₹2.36. Write 5 as <b>5.00</b> so every place has a digit.',
				'You can’t take 6 hundredths from 0, so break 1 one into 10 tenths, then 1 tenth into 10 hundredths. Now subtract: 10 − 6 = 4, 9 − 3 = 6, 4 − 2 = 2. You have <b>₹2.64</b> left.'
			],
			changes: ['~ new example 5.00 − 2.36', '+ borrowing animation'],
			metrics: { a: 5, b: 2.36, result: 2.64 },
			// The borrowing is shown as a "break up" row instead of an animation.
			scene: {
				entities: {
					story: text(400, 45, '₹5 note, spend ₹2.36', { size: 20, tone: 'accent' }),
					pc: chart(
						170,
						80,
						[
							['have', '5', '.', '0', '0'],
							['break up', '4', '.', '9', '10'],
							['spend', '2', '.', '3', '6'],
							['left', '2', '.', '6', '4']
						],
						{ highlightRow: 4, tone: 'result' }
					)
				}
			}
		},
		{
			short: 'Multiply',
			chapter: 'derive',
			title: 'Tenths times tenths: a grid picture',
			body: [
				'Multiplying works like area. A square 1 by 1 has area 1. Take 0.3 of its width and 0.2 of its height. The overlap is $0.3 \\times 0.2$.',
				'The overlap is $3 \\times 2 = 6$ small squares, and each small square is $\\frac{1}{100}$ of the whole. So $0.3 \\times 0.2 = 0.06$. <b>Tenths × tenths = hundredths</b>, because a tenth of a tenth is a hundredth.'
			],
			callout: {
				kind: 'insight',
				text: '0.06 is smaller than both 0.3 and 0.2. Multiplying by a number between 0 and 1 takes only a part.'
			},
			changes: ['− place chart', '+ 10 × 10 grid with overlap', '+ panel'],
			metrics: { a: 0.3, b: 0.2, result: 0.06 },
			scene: {
				entities: {
					sq: grid(70, 70, 10, 10, {
						cell: 30,
						regions: overlapRegions,
						topLabel: '1 × 1 = 1 whole'
					}),
					box: group(70 + 45, 70 + 30, 98, 68, { style: 'box', tone: 'error' }),
					w: text(115, 392, '0.3', { size: 18, tone: 'blue' }),
					h: text(45, 100, '0.2', { size: 18, tone: 'accent' }),
					calc: panel(
						420,
						120,
						340,
						['$0.3 \\times 0.2$ = overlap', 'overlap = 6 squares of 100', '= 6 hundredths = 0.06'],
						{ highlight: 2 }
					)
				}
			}
		},
		{
			short: 'Count places',
			chapter: 'technique',
			title: 'Multiply as whole numbers, then place the point',
			body: [
				'Step 6 shows why the rule works: each decimal place is a ÷ 10, and they add up. So multiply as if there were no points, then <b>count the decimal places in both numbers</b> and give the answer that many.',
				'$2.5 \\times 0.4$: $25 \\times 4 = 100$, and there are $1 + 1 = 2$ decimal places, so the answer is 1.00, which is 1. Check: 0.4 is less than half, so the answer should be less than half of 2.5 (1.25). ✓'
			],
			changes: ['~ grid to corner', '~ panel with two examples'],
			metrics: { a: 2.5, b: 0.4, result: 1 },
			scene: {
				entities: {
					sq: grid(40, 40, 10, 10, { cell: 14, regions: overlapRegions }),
					calc: panel(
						230,
						50,
						530,
						[
							'$2.5 \\times 0.4$',
							'ignore the points: $25 \\times 4 = 100$',
							'decimal places: $1 + 1 = 2$',
							'$100 \\to 1.00 = 1$',
							'$1.2 \\times 3 \\to 12 \\times 3 = 36 \\to$ 1 place $\\to 3.6$'
						],
						{ lineH: 40, highlight: 3 }
					)
				}
			}
		},
		{
			short: 'Divide by whole',
			chapter: 'explore',
			title: 'Sharing decimals',
			body: [
				'Dividing by a whole number is sharing, place by place. Share 4.8 among 4: the 4 ones give 1 each, and the 8 tenths give 2 tenths each.',
				'So $4.8 \\div 4 = 1.2$. Ones are shared as ones and tenths as tenths, so <b>each digit stays in its own place</b>.'
			],
			changes: ['− grid', '+ blocks shared into 4 groups'],
			metrics: { a: 4.8, b: 4, result: 1.2 },
			// A "one" is a 10 × 10 flat and a tenth is a thin rod slice of it.
			scene: {
				entities: {
					...Object.fromEntries(
						[110, 300, 490, 680].flatMap((cx, g): [string, Entity][] => [
							[`ring${g}`, group(cx, 200, 160, 120, { label: '1.2', tone: 'result' })],
							[`one${g}`, block(cx - 50, 170, 'flat', { s: 6, tone: 'given' })],
							[`t${g}a`, block(cx + 20, 170, 'rod', { s: 6, tone: 'blue' })],
							[`t${g}b`, block(cx + 36, 170, 'rod', { s: 6, tone: 'blue' })]
						])
					),
					key1: text(260, 300, '= 1 one', { size: 16, anchor: 'start' }),
					key1b: block(220, 285, 'flat', { s: 3, tone: 'given' }),
					key2: text(480, 300, '= 1 tenth', { size: 16, anchor: 'start' }),
					key2b: block(462, 285, 'rod', { s: 3, tone: 'blue' }),
					calc: panel(250, 340, 300, ['$4.8 \\div 4 = 1.2$'], { lineH: 44, size: 20 })
				}
			}
		},
		{
			short: 'Divide by decimal',
			chapter: 'derive',
			title: 'How many 0.3s fit in 1.2?',
			body: [
				'$1.2 \\div 0.3$ asks how many 0.3s fit in 1.2. The jumps show 4. In tenths, it is “12 tenths ÷ 3 tenths”, which is the same as $12 \\div 3$.',
				'So you can <b>multiply both numbers by 10</b> (or 100…) until the divisor is a whole number. The picture only gets 10 times bigger, and the number of jumps does not change.'
			],
			callout: {
				kind: 'concept',
				text: '$a \\div b$ stays the same if you multiply both $a$ and $b$ by the same number (not 0): $1.2 \\div 0.3 = 12 \\div 3 = 4$.'
			},
			changes: ['− blocks', '+ two number lines with matching jumps', '~ panel'],
			metrics: { a: 1.2, b: 0.3, result: 4 },
			scene: {
				entities: {
					...twoLines(70, 470, 160, 320, 45),
					link: segment(35, 175, 35, 300, {
						dashed: true,
						arrow: 'end',
						tone: 'accent',
						label: '× 10'
					}),
					calc: panel(
						570,
						130,
						210,
						['$1.2 \\div 0.3$', '= 12 tenths ÷ 3 tenths', '$= 12 \\div 3 = 4$'],
						{
							size: 16,
							highlight: 2
						}
					)
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Add and subtract: line up the decimal points; fill gaps with zeros.</li><li>Carry and borrow exactly as with whole numbers.</li><li>Multiply: multiply as whole numbers, then give the answer as many decimal places as both numbers together.</li><li>Divide by a whole number: share place by place; each digit stays in its place.</li><li>Divide by a decimal: multiply both numbers by 10 until the divisor is whole.</li><li>Always estimate first to check.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: rounding decimals, and how precise a measurement really is.'
			},
			metrics: { a: 2.75, b: 1.5, result: 4.25 },
			scene: {
				entities: {
					card1: group(145, 215, 240, 320, { style: 'box', tone: 'muted' }),
					card2: group(400, 215, 240, 320, { style: 'box', tone: 'muted' }),
					card3: group(655, 215, 240, 320, { style: 'box', tone: 'muted' }),
					pc: table(
						75,
						100,
						[
							['2', '.', '7', '5'],
							['1', '.', '5', '0'],
							['4', '.', '2', '5']
						],
						{ colW: 35, rowH: 36, size: 18, header: false, highlightRow: 2, tone: 'result' }
					),
					c1: text(145, 320, '$2.75 + 1.50 = 4.25$', { size: 16, w: 220 }),
					sq: grid(320, 90, 10, 10, { cell: 16, regions: overlapRegions }),
					c2: text(400, 320, '$0.3 \\times 0.2 = 0.06$', { size: 16, w: 220 }),
					...twoLines(565, 180, 140, 250, 26, false),
					c3: text(655, 320, '$1.2 \\div 0.3 = 12 \\div 3 = 4$', { size: 16, w: 220 })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question: 'Work out $0.4 \\times 0.3$.',
			answer: 0.12,
			explain: '$4 \\times 3 = 12$, and the answer needs 1 + 1 = 2 decimal places: 0.12.'
		},
		{
			kind: 'number',
			question: 'Work out $5 - 1.37$.',
			answer: 3.63,
			explain: 'Write 5 as 5.00, then borrow as usual: $5.00 - 1.37 = 3.63$.'
		},
		{
			kind: 'choice',
			question: '$3.6 \\div 0.4$ gives the same answer as…',
			choices: [
				{ text: '$3.6 \\div 4$' },
				{ text: '$36 \\div 0.4$' },
				{ text: '$36 \\div 4$', correct: true }
			],
			explain: 'Multiply both numbers by 10 so you divide by a whole number: $36 \\div 4 = 9$.'
		}
	]
};

export default lesson;
