import type { Entity } from '@dfs/engine';
import { block, chart, jump, panel, polygon, rect, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/09-sequences-vectors-matrices/02-arithmetic-progressions.md
 * The savings chart keeps the id `bars` (it shrinks to make room for the
 * panel in steps 3–4). The 20-column flipped staircase is drawn as one
 * rectangle per half column (`lo<i>` / `hi<i>`) so it can shrink between
 * steps 6, 7 and 9. The 100-column staircase is two stepped polygons with a
 * single "every column = 101" label instead of 100 labels.
 */

type Entities = Record<string, Entity>;

const N = 20;
const week = (i: number) => 10 + 5 * (i - 1);
const WEEKS = Array.from({ length: N }, (_, i) => String(i + 1));
const VALUES = Array.from({ length: N }, (_, i) => week(i + 1));
const range = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => a + i);

interface ChartBox {
	x: number;
	y: number;
	w: number;
	h: number;
}
const MAX = 120;
const BIG: ChartBox = { x: 60, y: 100, w: 680, h: 300 };
const LOW: ChartBox = { x: 60, y: 200, w: 680, h: 210 };

/** Centre x of bar i (1-based) and the y of its top. */
const barX = (c: ChartBox, i: number) => c.x + (i - 0.5) * (c.w / N) - 1.5;
const barTop = (c: ChartBox, i: number) => c.y + c.h - (week(i) / MAX) * c.h;

function savings(c: ChartBox, o: { dashed?: number[]; marks?: string[]; highlight?: number[] }) {
	return chart(c.x, c.y, c.w, c.h, WEEKS, [VALUES], { max: MAX, ...o });
}

/** "+5" jumps between neighbouring bar tops, from bar 1 up to bar `to`. */
function stepJumps(c: ChartBox, to: number, labels?: string[]): Entities {
	const out: Entities = {};
	for (let i = 1; i < to; i++)
		out[`j${i}`] = jump(barX(c, i) + 3, barX(c, i + 1) - 3, barTop(c, i + 1) - 8, {
			height: 20,
			label: labels?.[i - 1] ?? '+5',
			tone: 'result'
		});
	return out;
}

/** The flipped-staircase rectangle for the savings: one column per week. */
function flipped(x: number, base: number, colW: number, scale: number, labels: boolean): Entities {
	const out: Entities = {};
	for (let i = 1; i <= N; i++) {
		const lo = week(i) * scale;
		const hi = week(N + 1 - i) * scale;
		const cx = x + (i - 1) * colW;
		out[`lo${i}`] = rect(cx, base - lo, colW, lo, { tone: 'given', fill: 0.75, width: 1.2 });
		out[`hi${i}`] = rect(cx, base - lo - hi, colW, hi, { tone: 'result', fill: 0.6, width: 1.2 });
		if (labels)
			out[`c${i}`] = text(cx + colW / 2, base - lo - hi - 13, '115', { size: 14, bold: false });
	}
	return out;
}

/** 1 + 2 + … + 5 as unit blocks (tone given), and its flipped copy on top (tone result). */
function blockStairs(x: number, base: number, s: number, withCopy: boolean): Entities {
	const out: Entities = {};
	for (let c = 1; c <= 5; c++) {
		const cx = x + (c - 1) * s;
		for (let j = 0; j < c; j++)
			out[`u${c}_${j}`] = block(cx, base - (j + 1) * s, 'unit', { s, tone: 'given' });
		if (withCopy)
			for (let j = 0; j < 6 - c; j++)
				out[`v${c}_${j}`] = block(cx, base - (c + j + 1) * s, 'unit', { s, tone: 'result' });
	}
	return out;
}

/** 1 + 2 + … + 100 as a stepped polygon, with its flipped copy above. */
function gauss(x: number, base: number, w: number, s: number): Entities {
	const n = 100;
	const lo: number[] = [x, base];
	for (let i = 1; i <= n; i++) lo.push(x + (i - 1) * w, base - i * s, x + i * w, base - i * s);
	lo.push(x + n * w, base);
	const top = base - (n + 1) * s;
	const hi: number[] = [x, top, x + n * w, top];
	for (let i = n; i >= 1; i--) hi.push(x + i * w, base - i * s, x + (i - 1) * w, base - i * s);
	return {
		glo: polygon(lo, { tone: 'given', fill: 0.75, width: 1.2 }),
		ghi: polygon(hi, { tone: 'result', fill: 0.6, width: 1.2 }),
		gl: text(x + (n * w) / 2, top - 18, 'every column = 101', { size: 18 }),
		gw: text(x + (n * w) / 2, base + 20, '100 columns', { size: 16, tone: 'muted' })
	};
}

const lesson: LessonInput = {
	id: 'arithmetic-progressions',
	title: 'Arithmetic progressions: staircases',
	summary: 'Add up 20 weeks of savings in one move by flipping a staircase.',
	minutes: 9,
	level: 'advanced',
	version: 1,
	requires: ['sequences-and-patterns', 'solving-linear-equations'],
	metrics: [
		{ key: 'a', label: 'First term' },
		{ key: 'd', label: 'Difference' },
		{ key: 'last', label: 'Last term' },
		{ key: 'sum', label: 'Total' }
	],
	goals: [
		{
			text: 'Recognise an arithmetic progression, its first term $a$ and common difference $d$',
			step: 2
		},
		{ text: 'Find any term with $a + (n - 1)d$', step: 3 },
		{ text: 'Add all the terms by pairing, $S_n = \\tfrac{n}{2}(a + l)$', step: 7 }
	],
	steps: [
		{
			short: '20 weeks?',
			chapter: 'problem',
			title: 'How much after 20 weeks?',
			body: [
				'You save ₹10 in week 1, ₹15 in week 2, ₹20 in week 3. Each week you save ₹5 more than the week before.',
				'How much will you have saved <b>after 20 weeks</b>?'
			],
			changes: ['+ bar chart, 3 solid bars, 17 dashed', '+ question'],
			metrics: { a: '?', d: '?', last: '?', sum: '?' },
			scene: {
				entities: {
					bars: savings(BIG, { dashed: range(3, 19), marks: ['₹10', '₹15', '₹20'] }),
					q: text(560, 55, 'Total after 20 weeks = ₹?', { size: 24, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Same step',
			chapter: 'explore',
			title: 'Same step every time',
			body: [
				'The savings make a <b>staircase</b>: every step goes up by the same amount, ₹5.',
				'A sequence that adds the same number every time is an <b>arithmetic progression</b> (AP). The first term is called $a$ (here 10). The amount added each time is the <b>common difference</b> $d$ (here 5).'
			],
			callout: {
				kind: 'concept',
				text: 'AP = start at $a$, keep adding $d$. The difference can be negative too: 20, 17, 14, … has $d = -3$.'
			},
			changes: ['~ bars 4–5 solid', '+ "+5" jumps'],
			metrics: { a: 10, d: 5, last: '?', sum: '?' },
			scene: {
				entities: {
					bars: savings(BIG, { dashed: range(5, 19) }),
					...stepJumps(BIG, 5),
					seq: text(400, 55, '10, 15, 20, 25, 30, …', { size: 26 })
				}
			}
		},
		{
			short: 'Any term',
			chapter: 'derive',
			title: 'How many steps to reach week n?',
			body: [
				'Week 4 is 10 plus three steps of 5: $10 + 3 \\times 5 = 25$. Count the jumps: to reach position 4 you take <b>3</b> steps, not 4. The first term has no step before it.',
				'So the term at position $n$ is <b>$a + (n - 1)d$</b>.'
			],
			callout: {
				kind: 'insight',
				text: 'The number of steps is always one less than the position, like fence panels and fence posts.'
			},
			changes: ['+ panel with weeks 1–4', '+ numbered jumps', '~ bar 4 highlighted'],
			metrics: { a: 10, d: 5, last: 25, sum: '?' },
			scene: {
				entities: {
					bars: savings(LOW, { dashed: range(5, 19) }),
					b4: rect(barX(LOW, 4) - 13, barTop(LOW, 4), 26, LOW.y + LOW.h - barTop(LOW, 4), {
						tone: 'accent',
						fill: 0.35,
						width: 3
					}),
					...stepJumps(LOW, 4, ['①', '②', '③']),
					work: panel(
						40,
						20,
						500,
						[
							'week 1: 10',
							'week 2: 10 + 5',
							'week 3: 10 + 5 + 5',
							'week 4: 10 + 5 + 5 + 5 = 10 + 3 × 5 = 25'
						],
						{ lineH: 30 }
					)
				}
			}
		},
		{
			short: 'Week 20?',
			chapter: 'predict',
			title: 'How much do you save in week 20?',
			body: [
				'Use the rule from the last step. How many steps of 5 are there between week 1 and week 20?'
			],
			callout: {
				kind: 'warn',
				text: 'The $n$th term is $a + (n - 1)d$, not $a + nd$. Check with $n = 1$: you should get $a$ back.'
			},
			changes: ['+ bar 20 "?"', '+ panel line for week 20'],
			metrics: { a: 10, d: 5, last: '?', sum: '?' },
			predict: {
				question: 'How much do you save in week 20?',
				choices: [
					{ text: '₹105', correct: true },
					{
						text: '₹110',
						hint: 'That is 20 steps of 5. Count again: week 1 has no step before it, so week 20 is 19 steps up.'
					},
					{
						text: '₹100',
						hint: 'That is 20 × 5. You forgot the starting ₹10, and there are 19 steps, not 20.'
					}
				]
			},
			scene: { entities: {} },
			live: ({ revealed }) => {
				const marks = Array<string>(N).fill('');
				marks[19] = revealed ? '₹105' : '?';
				return {
					scene: {
						entities: {
							bars: savings(LOW, {
								dashed: revealed ? range(5, 18) : range(5, 19),
								marks
							}),
							work: panel(
								40,
								20,
								500,
								[
									'week 1: 10',
									'week 2: 10 + 5',
									'week 3: 10 + 5 + 5',
									'week 4: 10 + 5 + 5 + 5 = 10 + 3 × 5 = 25',
									revealed ? 'week 20: 10 + 19 × 5 = 105' : 'week 20: 10 + ? × 5'
								],
								{ lineH: 30, highlight: 4 }
							)
						}
					},
					metrics: { a: 10, d: 5, last: revealed ? 105 : '?', sum: '?' }
				};
			}
		},
		{
			short: 'Flip it',
			chapter: 'derive',
			title: 'Add a staircase by flipping it',
			body: [
				'Try a small one first: 1 + 2 + 3 + 4 + 5. Build it as a staircase of blocks. Now take a <b>second copy</b>, turn it upside down and fit it on top.',
				'Every column is now 6 tall, and there are 5 columns. Two staircases make a $5 \\times 6$ rectangle of 30 blocks. So one staircase is <b>30 ÷ 2 = 15</b>.'
			],
			changes: [
				'− savings chart (dimmed)',
				'+ block staircase 1–5',
				'+ flipped copy',
				'+ rectangle outline',
				'+ panel'
			],
			metrics: { a: 1, d: 1, last: 5, sum: 15 },
			scene: {
				entities: {
					...blockStairs(80, 380, 40, true),
					box: rect(80, 140, 200, 240, { tone: 'ink', fill: 0, width: 3.5 }),
					wide: text(180, 405, '5 columns', { size: 16, tone: 'muted' }),
					tall: text(310, 260, '6 tall', { size: 16, tone: 'muted', anchor: 'start' }),
					work: panel(390, 170, 390, [
						'$2 \\times (1 + 2 + 3 + 4 + 5) = 5 \\times 6 = 30$',
						'$1 + 2 + 3 + 4 + 5 = 30 \\div 2 = 15$'
					])
				}
			}
		},
		{
			short: 'Always works',
			chapter: 'prove',
			title: 'Every column has the same height',
			body: [
				'Going up the bottom staircase adds 5 each column. Going along the flipped copy takes 5 away each column. So every column stays the same height: <b>first + last</b> = 10 + 105 = 115.',
				'Two copies make 20 columns of 115, which is 2300. One copy is half: <b>₹1150</b>. Because we used a whole second copy, it works for an odd number of terms too.'
			],
			callout: {
				kind: 'insight',
				text: 'Each column = first term + last term. That is why the flip makes a perfect rectangle.'
			},
			changes: ['+ 20-column flipped staircase', '+ column labels 115', '~ panel to savings'],
			metrics: { a: 10, d: 5, last: 105, sum: 1150 },
			scene: {
				entities: {
					...flipped(80, 385, 32, 2.2, true),
					wide: text(400, 408, '← 20 columns →', { size: 16, tone: 'muted' }),
					work: panel(220, 20, 360, ['$2S = 20 \\times 115 = 2300$', '$S = 2300 \\div 2 = 1150$'])
				}
			}
		},
		{
			short: 'Sum formula',
			chapter: 'derive',
			title: 'Write the flip as a rule',
			body: [
				'We write $S_n$ for the <b>sum</b> of the first $n$ terms ("S" for sum). The rectangle is $n$ columns wide and $a + l$ tall, where $l$ is the last term. Half of it is the sum:',
				'<b>$S_n = \\tfrac{n}{2}(a + l)$</b>. If you do not know the last term, put in $l = a + (n - 1)d$.'
			],
			changes: ['+ panel with formula lines', '+ labels n and a + l on rectangle'],
			metrics: { a: 10, d: 5, last: 105, sum: 1150 },
			scene: {
				entities: {
					...flipped(160, 395, 26, 1.55, false),
					wide: text(420, 415, '$n$', { size: 20 }),
					tall: text(140, 306, '$a + l$', { size: 20, anchor: 'end' }),
					work: panel(
						60,
						20,
						680,
						[
							'$S_n$ = (number of terms × (first + last)) ÷ 2',
							'$S_n = \\tfrac{n}{2}(a + l)$',
							'with $l = a + (n - 1)d$: $S_n = \\tfrac{n}{2}\\big(2a + (n - 1)d\\big)$'
						],
						{ highlight: 1 }
					)
				}
			}
		},
		{
			short: '1 to 100',
			chapter: 'technique',
			title: '1 + 2 + 3 + … + 100',
			body: [
				'A famous story says a young Carl Friedrich Gauss was asked to add the numbers 1 to 100, and answered in moments.',
				'Here $n = 100$, $a = 1$, $l = 100$. The sum is $\\tfrac{100}{2} \\times 101 = $ <b>5050</b>.'
			],
			changes: ['~ staircase to 100 columns', '~ panel to 1–100'],
			metrics: { a: 1, d: 1, last: 100, sum: 5050 },
			interact: {
				kind: 'input',
				prompt: 'Find 1 + 2 + … + 10.',
				answer: 55,
				hints: [
					{ values: [110], text: 'That is two staircases. Halve it.' },
					{ values: [50], text: 'Each column is 1 + 10 = 11, not 10.' }
				],
				otherHint: 'Use $\\tfrac{n}{2}(a + l)$ with $n = 10$, $a = 1$, $l = 10$.'
			},
			scene: {
				entities: {
					...gauss(100, 385, 6, 2.2),
					work: panel(200, 20, 400, [
						'$n = 100$, $a = 1$, $l = 100$',
						'$S = 100 \\times 101 \\div 2 = 5050$'
					])
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>An <b>arithmetic progression</b> starts at $a$ and adds the same $d$ each time.</li><li>The $n$th term is $a + (n - 1)d$: there are $n - 1$ steps.</li><li>Two copies of the staircase, one flipped, make a rectangle: $S_n = \\tfrac{n}{2}(a + l)$.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: sequences that <b>multiply</b> by the same number each time grow much faster.'
			},
			changes: ['− 100-column staircase', '~ back to savings picture'],
			metrics: { a: 10, d: 5, last: 105, sum: 1150 },
			scene: {
				entities: {
					...flipped(60, 390, 20, 2.2, false),
					wide: text(260, 412, '20 columns of 115', { size: 16, tone: 'muted' }),
					f1: text(610, 170, '$l = a + (n - 1)d$', { size: 28 }),
					f2: text(610, 260, '$S_n = \\tfrac{n}{2}(a + l)$', { size: 28, tone: 'result' })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Why is the nth term of an AP $a + (n - 1)d$ and not $a + nd$?',
			choices: [
				{ text: 'From the 1st term to the nth there are only $n - 1$ steps', correct: true },
				{ text: 'Because the first term is term number 0' },
				{ text: 'To make the sum formula come out right' }
			],
			explain:
				'The 1st term already is $a$, with no steps taken. Each later term adds one $d$, so the nth term has had $n - 1$ of them.'
		},
		{
			kind: 'number',
			question: 'Find the sum of the first 20 terms of 2, 5, 8, 11, …',
			answer: 610,
			explain:
				'The last term is $l = 2 + 19 \\times 3 = 59$, so $S_{20} = \\frac{20}{2}(2 + 59) = 10 \\times 61 = 610$.'
		}
	]
};

export default lesson;
