import type { Entity, Tone } from '@dfs/engine';
import { chart, jump, panel, rect, text, tileRow } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/09-sequences-vectors-matrices/03-geometric-progressions.md
 * The doubling chart keeps the id `bars`. The kit's chart has no "stack
 * bars into one column" mode, so the step 4 reveal swaps the chart for two
 * columns drawn with rectangles: days 1–9 stacked, and day 10 beside it.
 * The rows S and 2S are tileRows `rowS` / `row2S` that keep their ids
 * from the number version (step 5) to the symbol version (step 6).
 */

type Entities = Record<string, Entity>;

const DAYS = Array.from({ length: 10 }, (_, i) => String(i + 1));
const DOUBLING = Array.from({ length: 10 }, (_, i) => 2 ** i);
const range = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => a + i);

interface Box {
	x: number;
	y: number;
	w: number;
	h: number;
	max: number;
}
const C1: Box = { x: 60, y: 60, w: 680, h: 340, max: 560 };
const C2: Box = { x: 60, y: 90, w: 680, h: 300, max: 40 };

/** Centre x of bar i (0-based) of series k, and the top y of value v. */
const barCx = (c: Box, cats: number, sers: number, i: number, k = 0) => {
	const gw = c.w / cats;
	const bw = (gw * 0.7) / sers;
	return c.x + i * gw + gw * 0.15 + k * bw + (bw - 3) / 2;
};
const topY = (c: Box, v: number) => c.y + c.h - (v / c.max) * c.h;

function doubling(c: Box, o: Record<string, unknown> = {}) {
	return chart(c.x, c.y, c.w, c.h, DAYS, [DOUBLING], { max: c.max, ...o });
}

/** Jumps between the tops of consecutive bars (0-based from → to). */
function jumps(
	c: Box,
	values: number[],
	cats: number,
	sers: number,
	to: number,
	labels: (i: number) => string,
	tone: Tone = 'result'
): Entities {
	const out: Entities = {};
	for (let i = 0; i < to; i++)
		out[`j${i}`] = jump(
			barCx(c, cats, sers, i) + 3,
			barCx(c, cats, sers, i + 1) - 3,
			topY(c, values[i + 1]!) - 8,
			{ height: 20, label: labels(i), tone }
		);
	return out;
}

/** Days 1–9 stacked in one column next to day 10 (the step 4 reveal). */
function stacked(): Entities {
	const k = C1.h / C1.max;
	const base = C1.y + C1.h;
	const out: Entities = {};
	let y = base;
	for (let i = 0; i < 9; i++) {
		const h = DOUBLING[i]! * k;
		y -= h;
		out[`s${i}`] = rect(300, y, 90, h, { tone: i % 2 ? 'blue' : 'given', fill: 0.7, width: 1 });
	}
	out.s9 = rect(430, base - 512 * k, 90, 512 * k, { tone: 'result', fill: 0.7, width: 1.2 });
	out.base = rect(270, base, 280, 0, { tone: 'ink', width: 2 });
	out.lab1 = text(345, base + 22, 'days 1–9: 511', { size: 16 });
	out.lab2 = text(475, base + 22, 'day 10: 512', { size: 16 });
	out.gap = text(590, base - 512 * k, '← 1 rupee more', {
		size: 18,
		tone: 'accent',
		anchor: 'start'
	});
	return out;
}

/** Row S over row 2S (shifted one tile right), matching tiles struck out. */
function shiftRows(top: string[], bottom: string[], x: number, w: number, names: [string, string]) {
	const n = top.length;
	return {
		nS: text(x - 14, 145, names[0], { size: 22, anchor: 'end' }),
		n2S: text(x - 14, 215, names[1], { size: 22, anchor: 'end' }),
		rowS: tileRow(x, 120, top, { w, struck: range(1, n - 1), size: 20 }),
		row2S: tileRow(x + w, 190, bottom, { w, struck: range(0, n - 2), size: 20, tone: 'blue' }),
		keep1: rect(x, 120, w, 50, { tone: 'result', fill: 0, width: 3.5 }),
		keep2: rect(x + n * w, 190, w, 50, { tone: 'result', fill: 0, width: 3.5 })
	};
}

const lesson: LessonInput = {
	id: 'geometric-progressions',
	title: 'Geometric progressions',
	summary: 'Double ₹1 every day for 10 days, then add it all up with one shift-and-subtract trick.',
	minutes: 9,
	level: 'advanced',
	version: 1,
	requires: ['sequences-and-patterns', 'exponents', 'solving-linear-equations'],
	metrics: [
		{ key: 'a', label: 'First term' },
		{ key: 'r', label: 'Ratio' },
		{ key: 'term', label: 'Term' },
		{ key: 'sum', label: 'Total' }
	],
	goals: [
		{ text: 'Recognise a geometric progression, its first term $a$ and common ratio $r$', step: 2 },
		{ text: 'Find any term with $ar^{n-1}$', step: 3 },
		{
			text: 'Add the terms by shifting and subtracting: $S_n = \\dfrac{a(r^n - 1)}{r - 1}$',
			step: 7
		}
	],
	steps: [
		{
			short: 'Double it',
			chapter: 'problem',
			title: 'Double it every day',
			body: [
				'A friend offers you ₹1 today, ₹2 tomorrow, ₹4 the day after, <b>doubling</b> every day for 10 days.',
				'How much will you get on day 10? And how much will you get <b>in total</b>?'
			],
			changes: ['+ bar chart with bars 1–3', '+ question'],
			metrics: { a: '?', r: '?', term: '?', sum: '?' },
			scene: {
				entities: {
					bars: doubling(C1, {
						dashed: range(3, 9),
						marks: ['₹1', '₹2', '₹4', '?', '?', '?', '?', '?', '?', '?']
					}),
					q: text(70, 40, 'Total after 10 days = ₹?', {
						size: 22,
						tone: 'unknown',
						anchor: 'start'
					})
				}
			}
		},
		{
			short: 'Multiply',
			chapter: 'explore',
			title: 'Multiply by the same number',
			body: [
				'Each term is the one before <b>multiplied by 2</b>. A sequence that multiplies by the same number each time is a <b>geometric progression</b> (GP).',
				'The first term is $a$ (here 1). The number you multiply by is the <b>common ratio</b> $r$ (here 2). Compare it with a staircase that adds 2: the GP soon races far above it.'
			],
			callout: {
				kind: 'concept',
				text: 'You can find $r$ by dividing any term by the one before: $8 \\div 4 = 2$.'
			},
			changes: ['~ bars 4–6 filled', '+ "× 2" jumps', '+ faint AP bars'],
			metrics: { a: 1, r: 2, term: 32, sum: '?' },
			scene: {
				entities: {
					bars: chart(
						C2.x,
						C2.y,
						C2.w,
						C2.h,
						DAYS.slice(0, 6),
						[DOUBLING.slice(0, 6), [1, 3, 5, 7, 9, 11]],
						{
							max: C2.max,
							tones: ['given', 'muted'],
							legend: ['GP: × 2', 'AP: + 2']
						}
					),
					...jumps(C2, DOUBLING, 6, 2, 5, () => '× 2')
				}
			}
		},
		{
			short: 'Any term',
			chapter: 'derive',
			title: 'Count the multiplications',
			body: [
				'Day 4 is 1 multiplied by 2 three times: $1 \\times 2^3 = 8$. To reach position $n$ you multiply by $r$ exactly <b>$n - 1$</b> times.',
				'So the $n$th term is <b>$ar^{n-1}$</b>. Day 10 is $1 \\times 2^9 = 512$.'
			],
			changes: ['− AP bars', '+ panel days 1–4', '+ numbered jumps'],
			metrics: { a: 1, r: 2, term: 512, sum: '?' },
			scene: {
				entities: {
					bars: doubling(C1, {
						dashed: range(4, 8),
						marks: ['', '', '', '', '', '', '', '', '', '₹512']
					}),
					...jumps(C1, DOUBLING, 10, 1, 3, (i) => ['①', '②', '③'][i]!),
					work: panel(70, 20, 400, [
						'day 1: 1',
						'day 2: $1 \\times 2$',
						'day 3: $1 \\times 2 \\times 2 = 1 \\times 2^2$',
						'day 4: $1 \\times 2 \\times 2 \\times 2 = 1 \\times 2^3$'
					])
				}
			}
		},
		{
			short: 'Which is bigger?',
			chapter: 'predict',
			title: 'All the earlier days, or day 10 alone?',
			body: [
				'Day 10 alone gives ₹512. Days 1 to 9 together give $1 + 2 + 4 + \\dots + 256$.',
				'Which is bigger?'
			],
			changes: ['~ all bars filled', '+ comparison text'],
			metrics: { a: 1, r: 2, term: 512, sum: '?' },
			predict: {
				question: 'Days 1–9 together, compared with day 10:',
				choices: [
					{ text: 'one rupee less than day 10', correct: true },
					{
						text: 'much bigger than day 10',
						hint: 'Add the first few: 1 + 2 = 3, one less than 4. 1 + 2 + 4 = 7, one less than 8. See a pattern?'
					},
					{ text: 'exactly equal', hint: 'Close! Try 1 + 2 + 4 = 7 and compare with 8.' }
				]
			},
			scene: { entities: {} },
			live: ({ revealed }) => {
				const entities: Entities = revealed
					? {
							...stacked(),
							cmp: text(400, 40, '$1 + 2 + 4 + \\dots + 256 = 511$', { size: 24 })
						}
					: {
							bars: doubling(C1, {
								catTones: [...Array<Tone>(9).fill('given'), 'result'],
								marks: ['', '', '', '', '', '', '', '', '', '₹512']
							}),
							cmp: text(330, 40, '$1 + 2 + 4 + \\dots + 256$ ? $512$', { size: 24 })
						};
				return { scene: { entities } };
			}
		},
		{
			short: 'Shift, subtract',
			chapter: 'derive',
			title: 'Make the middle disappear',
			body: [
				'Call the total $S$. Multiply every term by 2 and you get $2S = 2 + 4 + \\dots + 512 + 1024$. It is the same list, <b>shifted one place along</b>.',
				'Subtract: almost everything cancels. Only 1024 and 1 are left. So $2S - S = 1024 - 1$, which means <b>$S = 1023$</b>. You get ₹1023 in total.'
			],
			callout: {
				kind: 'insight',
				text: 'Multiplying by $r$ slides the list one place. Subtracting removes everything they share.'
			},
			changes: ['− bar chart', '+ rows S and 2S', '+ cross-out strokes', '+ panel'],
			metrics: { a: 1, r: 2, term: 512, sum: 1023 },
			scene: {
				entities: {
					...shiftRows(
						['1', '2', '4', '8', '…', '256', '512'],
						['2', '4', '8', '…', '256', '512', '1024'],
						120,
						70,
						['$S$', '$2S$']
					),
					work: panel(240, 290, 320, ['$2S - S = 1024 - 1$', '$S = 1023$'], { highlight: 1 })
				}
			}
		},
		{
			short: 'Any GP',
			chapter: 'derive',
			title: 'The same trick with letters',
			body: [
				'Now the GP has $n$ terms. Multiply the whole sum by $r$: every term slides one place. Subtracting leaves $rS - S = ar^n - a$.',
				'On the left, $S$ is in both parts; on the right, $a$ is. Take them out: $S(r - 1) = a(r^n - 1)$. Divide both sides by $r - 1$. We write $S_n$ for the <b>sum of the first $n$ terms</b>:',
				'<b>$S_n = \\dfrac{a(r^n - 1)}{r - 1}$</b>. (This needs $r \\ne 1$; if $r = 1$, every term is $a$ and the sum is $na$.)'
			],
			changes: ['~ number rows → symbol rows', '~ panel to general formula'],
			metrics: { a: '$a$', r: '$r$', term: '$ar^{n-1}$', sum: '$S_n$' },
			scene: {
				entities: {
					...shiftRows(
						['$a$', '$ar$', '$ar^2$', '…', '$ar^{n-1}$'],
						['$ar$', '$ar^2$', '…', '$ar^{n-1}$', '$ar^n$'],
						140,
						90,
						['$S$', '$rS$']
					),
					work: panel(
						230,
						270,
						340,
						[
							'$rS - S = ar^n - a$',
							'$S(r - 1) = a(r^n - 1)$',
							'$S_n = \\dfrac{a(r^n - 1)}{r - 1}$'
						],
						{ highlight: 2 }
					)
				}
			}
		},
		{
			short: 'Ratio 3',
			chapter: 'technique',
			title: 'A GP with ratio 3',
			body: [
				'Try 2, 6, 18, 54, 162. Here $a = 2$ and $r = 3$, with 5 terms.',
				'$3^5 = 243$, so $S_5 = \\dfrac{2 \\times 242}{2} = $ <b>242</b>. Adding them by hand gives 242 too.'
			],
			changes: ['− symbol rows', '+ new bar chart', '~ panel to example'],
			metrics: { a: 2, r: 3, term: 162, sum: 242 },
			interact: {
				kind: 'input',
				prompt: 'Find 1 + 3 + 9 + 27 + 81 with the formula.',
				answer: 121,
				hints: [
					{ values: [242], text: 'That is $3^5 - 1$. Divide it by $r - 1 = 2$.' },
					{ values: [243], text: 'Take away 1 first: $3^5 - 1 = 242$. Then divide by 2.' }
				],
				otherHint: 'Use $a = 1$, $r = 3$, $n = 5$: $\\dfrac{1(3^5 - 1)}{3 - 1}$.'
			},
			scene: {
				entities: {
					bars: chart(50, 130, 260, 260, ['1', '2', '3', '4', '5'], [[2, 6, 18, 54, 162]], {
						max: 180,
						values: true
					}),
					work: panel(
						335,
						120,
						445,
						[
							'$a = 2$, $r = 3$, $n = 5$',
							'$S_5 = \\dfrac{2(3^5 - 1)}{3 - 1} = \\dfrac{2 \\times 242}{2} = 242$',
							'check: 2 + 6 + 18 + 54 + 162 = 242 ✓'
						],
						{ size: 17 }
					)
				}
			}
		},
		{
			short: 'Only r',
			chapter: 'insight',
			title: 'Only $r$ gets the power',
			body: [
				'In $ar^{n-1}$, the power belongs to $r$ only. You start with $a$ once, then multiply by $r$ again and again.',
				'For 3, 6, 12, …: the 6th term is $3 \\times 2^5 = 96$. Writing $(3 \\times 2)^5$ would give 7776, which is far too big.'
			],
			callout: {
				kind: 'warn',
				text: '$ar^{n-1}$ is $a \\times (r^{n-1})$, never $(ar)^{n-1}$.'
			},
			changes: ['~ panel to warning example', '~ bars to 3, 6, 12, 24, 48, 96'],
			metrics: { a: 3, r: 2, term: 96, sum: '?' },
			scene: {
				entities: {
					bars: chart(130, 50, 540, 180, ['1', '2', '3', '4', '5', '6'], [[3, 6, 12, 24, 48, 96]], {
						max: 100,
						values: true,
						catTones: ['given', 'given', 'given', 'given', 'given', 'result']
					}),
					work: panel(200, 270, 400, [
						'6th term of 3, 6, 12, …',
						'✓ $3 \\times 2^5 = 3 \\times 32 = 96$'
					]),
					wrong: text(400, 382, '✗ $(3 \\times 2)^5 = 6^5 = 7776$', { size: 20, tone: 'error' })
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A <b>geometric progression</b> starts at $a$ and multiplies by the same $r$ each time.</li><li>The $n$th term is $ar^{n-1}$: $n - 1$ multiplications.</li><li>Multiply the sum by $r$, subtract, and the middle cancels: $S_n = \\dfrac{a(r^n - 1)}{r - 1}$.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: what if $r$ is ½? The terms shrink, and adding <b>infinitely many</b> of them can still give a finite answer.'
			},
			changes: ['~ back to doubling chart', '+ formula text'],
			metrics: { a: 1, r: 2, term: 512, sum: 1023 },
			scene: {
				entities: {
					bars: chart(110, 30, 400, 150, DAYS, [DOUBLING], { max: 520 }),
					nS: text(96, 280, '$S$', { size: 20, anchor: 'end' }),
					n2S: text(96, 345, '$2S$', { size: 20, anchor: 'end' }),
					rowS: tileRow(110, 255, ['1', '2', '4', '8', '…', '256', '512'], {
						w: 52,
						struck: range(1, 6),
						size: 18
					}),
					row2S: tileRow(162, 320, ['2', '4', '8', '…', '256', '512', '1024'], {
						w: 52,
						struck: range(0, 5),
						size: 18,
						tone: 'blue'
					}),
					rule: text(650, 230, '$S_n = \\dfrac{a(r^n - 1)}{r - 1}$', { size: 26, tone: 'result' })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question: 'What is the 8th term of the GP 5, 10, 20, 40, …?',
			answer: 640,
			explain:
				'$a = 5$, $r = 2$: the 8th term is $5 \\times 2^7 = 5 \\times 128 = 640$ (7 multiplications).'
		},
		{
			kind: 'choice',
			question: 'Which is the nth term of 2, 6, 18, 54, …?',
			choices: [
				{ text: '$6^{n-1}$' },
				{ text: '$2 \\times 3^{n-1}$', correct: true },
				{ text: '$2 \\times 3^{n}$' }
			],
			explain:
				'$a = 2$ and $r = 3$, and only $r$ gets the power. Check $n = 1$: $2 \\times 3^0 = 2$. ($2 \\times 3^n$ gives 6 first.)'
		}
	]
};

export default lesson;
