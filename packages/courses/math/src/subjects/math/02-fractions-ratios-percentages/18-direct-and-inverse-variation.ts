import type { Entity } from '@dfs/engine';
import {
	axes,
	bar,
	counter,
	dot,
	grid,
	group,
	panel,
	plot,
	sample,
	sx,
	sy,
	table,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/02-fractions-ratios-percentages/18-direct-and-inverse-variation.md
 * Graph points are `plot` dots on the same frame as the `axes`. The shaded
 * rectangles under the inverse curve are `group` boxes placed in scene units
 * with sx/sy. Workers are counters; the half-built wall is a small `grid`.
 */

type Entities = Record<string, Entity>;

const WORKERS = [1, 2, 3, 4, 6, 8, 12, 24];
const fmt = (v: number) => String(Math.round(v * 100) / 100);

/** A row of `n` worker counters starting at x. */
const workers = (id: string, n: number, x: number, y: number, gap = 40): Entities =>
	Object.fromEntries(
		Array.from({ length: n }, (_, i) => [
			`${id}${i}`,
			counter(x + i * gap, y, { r: 13, tone: 'blue' })
		])
	);

/** The rice table: kg and cost, optionally with the ratio row. */
function riceTable(x: number, y: number, ratio: boolean, k = 50, small = false) {
	const kg = [1, 2, 4, 8];
	return table(
		x,
		y,
		[
			['kg', ...kg.map(String)],
			['cost', ...kg.map((v) => `₹${v * k}`)],
			...(ratio ? [['cost ÷ kg', ...kg.map(() => String(k))]] : [])
		],
		small
			? { colW: [56, 46, 46, 46, 46], rowH: 30, size: 14 }
			: { colW: [110, 66, 66, 66, 66], rowH: 42, highlightRow: ratio ? 2 : undefined }
	);
}

/** Step 5's workers card, before and after the reveal. */
function wallCard(revealed: boolean): Entities {
	return {
		card: group(400, 200, 460, 240, { style: 'box', tone: 'muted' }),
		...workers('w', 4, 210, 140),
		row1: text(540, 140, '4 workers: 6 days', { size: 22 }),
		...workers('v', 8, 200, 260, 30),
		row2: text(540, 260, revealed ? '8 workers: 3 days' : '8 workers: ? days', {
			size: 22,
			tone: revealed ? 'result' : 'unknown'
		})
	};
}

/** Frame for the inverse graph (workers 0–24, days 0–24). */
const INV: Frame = { x: 90, y: 50, w: 420, h: 320, xmin: 0, xmax: 24, ymin: 0, ymax: 24 };

/** A rectangle from (0, 0) to the point (px, py) on frame f. */
function rect(f: Frame, px: number, py: number, filled: boolean) {
	const x0 = sx(f, 0);
	const x1 = sx(f, px);
	const y0 = sy(f, Math.min(py, f.ymax));
	const y1 = sy(f, 0);
	return group((x0 + x1) / 2, (y0 + y1) / 2, x1 - x0, y1 - y0, {
		style: 'box',
		tone: filled ? 'given' : 'accent',
		filled,
		dashed: !filled
	});
}

interface Case {
	first: string;
	second: string;
	xs: number[];
	ys: number[];
	frame: Frame;
	xstep: number;
	ystep: number;
	verdict: string;
	good?: 2 | 3;
	metrics: { first: number; second: number; constant: string };
}

const G: Omit<Frame, 'xmax' | 'ymax'> = { x: 470, y: 70, w: 280, h: 280, xmin: 0, ymin: 0 };

const CASES: Record<string, Case> = {
	A: {
		first: 'kg',
		second: 'cost (₹)',
		xs: [1, 2, 4],
		ys: [50, 100, 200],
		frame: { ...G, xmax: 4, ymax: 250 },
		xstep: 1,
		ystep: 50,
		verdict: 'ratio constant: direct ✓',
		good: 2,
		metrics: { first: 4, second: 200, constant: '50 (ratio)' }
	},
	B: {
		first: 'workers',
		second: 'days',
		xs: [2, 4, 8],
		ys: [12, 6, 3],
		frame: { ...G, xmax: 10, ymax: 14 },
		xstep: 2,
		ystep: 2,
		verdict: 'product constant: inverse ✓',
		good: 3,
		metrics: { first: 8, second: 3, constant: '24 (product)' }
	},
	C: {
		first: 'taxi km',
		second: 'fare (₹)',
		xs: [1, 2, 3],
		ys: [40, 60, 80],
		frame: { ...G, xmax: 4, ymax: 100 },
		xstep: 1,
		ystep: 20,
		verdict: 'neither',
		metrics: { first: 3, second: 80, constant: 'none' }
	}
};

const lesson: LessonInput = {
	id: 'direct-and-inverse-variation',
	title: 'Direct and inverse variation',
	summary:
		'Some quantities grow together and draw a straight line; others trade off and draw a curve that never touches the axes. See both on a graph.',
	minutes: 10,
	level: 'beginner',
	version: 1,
	requires: ['proportion-and-unitary-method', 'the-cartesian-plane'],
	metrics: [
		{ key: 'first', label: 'First' },
		{ key: 'second', label: 'Second' },
		{ key: 'constant', label: 'Constant' }
	],
	goals: [
		{ text: 'Direct variation: the ratio stays the same, $y = kx$', step: 3 },
		{ text: 'The graph of direct variation is a straight line through $(0, 0)$', step: 4 },
		{ text: 'Inverse variation: the product stays the same, $y = \\frac{k}{x}$', step: 7 },
		{ text: 'The graph of inverse variation is a curve that never touches the axes', step: 8 },
		{ text: 'Test a table or a graph: direct, inverse or neither', step: 9 }
	],
	steps: [
		{
			short: 'The question',
			chapter: 'problem',
			title: 'Double the rice, double the workers',
			body: [
				'4 kg of rice costs ₹200. How much do 8 kg cost?',
				'4 workers build a wall in 6 days. How long would 8 workers take, working at the same pace? Both questions double the first number. Do both answers double?'
			],
			changes: ['+ rice card', '+ workers card', '+ two questions'],
			metrics: { first: 4, second: '?', constant: '?' },
			scene: {
				entities: {
					riceCard: group(205, 200, 330, 250, { style: 'box', tone: 'muted' }),
					sack: group(205, 125, 80, 90, { style: 'jar', tone: 'given', filled: true }),
					rice1: text(205, 220, '4 kg = ₹200', { size: 24 }),
					rice2: text(205, 270, '8 kg = ₹ ?', { size: 24 }),
					q: text(205, 375, '?', { size: 34, tone: 'unknown' }),
					card: group(595, 200, 330, 250, { style: 'box', tone: 'muted' }),
					...workers('w', 4, 475, 110),
					wall: grid(650, 105, 3, 6, { cell: 16, shaded: [6, 7, 8, 12, 13, 14, 15, 16, 17] }),
					row1: text(595, 220, '4 workers: 6 days', { size: 24 }),
					row2: text(595, 270, '8 workers: ? days', { size: 24 }),
					q2: text(595, 375, '?', { size: 34, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Grow together',
			chapter: 'explore',
			title: 'Rice: double the kilograms, double the cost',
			body: [
				'Every kilogram costs the same: $200 \\div 4 = 50$ rupees. So 8 kg cost $8 \\times 50 =$ <b>₹400</b>. Doubling the rice doubles the cost; halving it halves the cost.',
				'When two quantities grow (or shrink) by the same factor like this, they are <b>directly proportional</b>. We also say they vary directly.'
			],
			changes: ['− workers card', '+ rice table', '+ block bars'],
			metrics: { first: 8, second: 400, constant: '?' },
			scene: {
				entities: {
					rice: riceTable(30, 90, false),
					...(Object.fromEntries(
						[1, 2, 4, 8].flatMap((n, i) => [
							[`bl${i}`, text(445, 108 + i * 60, `${n} kg`, { size: 17, anchor: 'end' })],
							[`bb${i}`, bar(455, 90 + i * 60, n * 40, n, { h: 36, shaded: n, tone: 'given' })]
						])
					) as Entities),
					each: text(615, 360, 'each block = ₹50', { size: 18 })
				}
			}
		},
		{
			short: 'The fixed ratio',
			chapter: 'derive',
			title: 'Cost ÷ kilograms is always 50',
			body: [
				'Divide each cost by its kilograms. You always get 50. That never-changing number is the <b>constant of proportionality</b>: here, ₹50 per kg. Because it never changes, cost = 50 × kg for any amount of rice.',
				'Short names help. Let $x$ stand for the kilograms and $y$ for the cost: letters that stand for numbers that can change. Call the constant $k$. Then $y = k \\times x$, written <b>$y = kx$</b> with the × sign left out. Here $k = 50$.'
			],
			callout: {
				kind: 'concept',
				text: 'Direct variation: $y \\div x$ is always the same number $k$, so $y = kx$. Double $x$ and $y$ doubles. (Some books write $y \\propto x$, read “$y$ is directly proportional to $x$”.)'
			},
			changes: ['− bars', '+ ratio row', '+ panel'],
			metrics: { first: 8, second: 400, constant: '50 (ratio)' },
			scene: {
				entities: {
					rice: riceTable(30, 60, true),
					rule: panel(
						30,
						220,
						600,
						[
							'cost ÷ kg = 50 (always)',
							'so cost = 50 × kg',
							'call kg $x$ and cost $y$: $y = 50 \\times x$',
							'any constant $k$: $y = kx$'
						],
						{ highlight: 3 }
					)
				}
			}
		},
		{
			short: 'Draw it',
			chapter: 'insight',
			title: 'A straight line through (0, 0)',
			body: [
				'Plot each column of the table as a point: $(1, 50)$ means 1 kg costs ₹50. The points sit on a <b>straight line</b>, because each extra kilogram adds the same ₹50: equal steps across give equal steps up. And 0 kg costs ₹0, so the line starts at $(0, 0)$, the point where the axes cross.',
				'Drag $k$, the price of 1 kg. Dearer rice gives a steeper line, cheaper rice a flatter one. But every line still passes through $(0, 0)$.'
			],
			callout: {
				kind: 'concept',
				text: 'The graph of $y = kx$ is always a straight line through $(0, 0)$.'
			},
			changes: ['+ axes with the table’s points and the line y = 50x', '+ slider for k'],
			metrics: { first: 8, second: 400, constant: '50 (ratio)' },
			interact: {
				kind: 'slider',
				controls: [{ key: 'k', label: '$k$', min: 25, max: 100, step: 25, value: 50 }]
			},
			scene: { entities: {} },
			live: (v) => {
				const k = Number(v.k);
				const f: Frame = { x: 100, y: 60, w: 400, h: 310, xmin: 0, xmax: 8, ymin: 0, ymax: 800 };
				return {
					scene: {
						entities: {
							rice: riceTable(530, 40, false, k, true),
							ax1: axes(f, { xstep: 1, ystep: 100, xlabel: 'kg ($x$)', ylabel: 'cost in ₹ ($y$)' }),
							line1: plot(f, [0, 0, 8, 8 * k], {
								dots: [0, 0, 1, k, 2, 2 * k, 4, 4 * k, 8, 8 * k],
								label: `$y = ${k}x$`
							})
						}
					},
					metrics: { first: 8, second: 8 * k, constant: `${k} (ratio)` }
				};
			}
		},
		{
			short: 'The wall',
			chapter: 'predict',
			title: '8 workers: how many days?',
			body: [
				'4 workers build a wall in 6 days. Now 8 workers share the same job, each working at the same pace. How many days will they take?'
			],
			callout: {
				kind: 'warn',
				text: 'Not every pair grows together. More workers on the same job means fewer days.'
			},
			changes: ['− axes and rice table', '+ workers card'],
			metrics: { first: 8, second: '?', constant: '?' },
			predict: {
				question: '8 workers take?',
				choices: [
					{ text: '3 days', correct: true },
					{
						text: '12 days',
						hint: 'More people are sharing the work. Will they finish sooner or later?'
					},
					{
						text: '6 days',
						hint: 'Each worker does less of the wall now. Does that change the time?'
					}
				]
			},
			scene: { entities: wallCard(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: wallCard(true) },
							metrics: { first: 8, second: 3, constant: '?' }
						}
					: {}
		},
		{
			short: 'Count the work',
			chapter: 'explore',
			title: 'The job is 24 worker-days',
			body: [
				'Think of the wall as blocks of work. One worker working for one day does one block: a “worker-day”. 4 workers for 6 days do $4 \\times 6 = 24$ worker-days. That is the size of the job.',
				'With 8 workers, the same 24 blocks are spread over 8 rows. Each row needs only 3 blocks, so the job takes <b>3 days</b>.'
			],
			changes: ['− card', '+ 4 × 6 grid of work', '~ rearranged to 8 × 3'],
			metrics: { first: 8, second: 3, constant: 24 },
			scene: {
				entities: {
					job: grid(130, 120, 4, 6, {
						cell: 40,
						shaded: 24,
						tone: 'accent',
						topLabel: '6 days',
						leftLabel: '4 workers'
					}),
					jobText: text(250, 320, '$4 \\times 6 = 24$', { size: 24 }),
					job2: grid(570, 50, 8, 3, {
						cell: 34,
						shaded: 24,
						tone: 'accent',
						topLabel: '3 days',
						leftLabel: '8 workers'
					}),
					job2Text: text(621, 350, '$8 \\times 3 = 24$', { size: 24 }),
					still: text(621, 395, 'still 24 cells', { size: 20, tone: 'result' }),
					unit: text(250, 375, '1 cell = 1 worker-day', { size: 18 })
				}
			}
		},
		{
			short: 'The fixed product',
			chapter: 'derive',
			title: 'Workers × days is always 24',
			body: [
				'Multiply workers by days in every column. The answer is always 24, because the size of the job doesn’t change. Double the workers and the days halve; triple the workers and the days become a third.',
				'When the <b>product</b> of two quantities stays the same, they are <b>inversely proportional</b> (they vary inversely). With $x$ for workers and $y$ for days, $x \\times y = 24$, so $y = 24 \\div x$. A fraction bar means “divided by”, so we write <b>$y = \\frac{k}{x}$</b>, here with $k = 24$.'
			],
			callout: {
				kind: 'concept',
				text: 'Inverse variation: $x \\times y$ is always the same number $k$, so $y = \\frac{k}{x}$. Double $x$ and $y$ halves.'
			},
			changes: ['~ grid to corner', '+ table with product row', '+ panel'],
			metrics: { first: 8, second: 3, constant: '24 (product)' },
			scene: {
				entities: {
					job2: grid(700, 30, 8, 3, { cell: 10, shaded: 24, tone: 'accent' }),
					wall: table(
						30,
						40,
						[
							['workers', ...WORKERS.map(String)],
							['days', ...WORKERS.map((w) => String(24 / w))],
							['workers × days', ...WORKERS.map(() => '24')]
						],
						{ colW: [150, 58, 58, 58, 58, 58, 58, 58, 58], rowH: 40, highlightRow: 2 }
					),
					rule2: panel(
						30,
						180,
						600,
						[
							'workers × days = 24 (always)',
							'so days = 24 ÷ workers',
							'call workers $x$ and days $y$: $y = \\frac{24}{x}$',
							'any constant $k$: $y = \\frac{k}{x}$'
						],
						{ lineH: 38, highlight: 3 }
					)
				}
			}
		},
		{
			short: 'Draw it too',
			chapter: 'insight',
			title: 'A curve that never touches the axes',
			body: [
				'Plot the table. These points do not make a straight line: they <b>bend into a curve</b>. Each dot’s rectangle, from $(0, 0)$ to the dot, holds $x \\times y = 24$ squares: the same 24 blocks of work, reshaped.',
				'The curve never touches the y-axis: 0 workers would never finish. It never touches the x-axis either: more workers make the days smaller and smaller, but $24 \\div x$ is never 0. Drag $k$: a bigger job pushes the curve further out, and it still never touches either axis.'
			],
			callout: {
				kind: 'tip',
				text: 'Workers come in whole numbers, so only the dots are real answers. The faint curve shows the shape of the pattern.'
			},
			changes: [
				'+ axes with the table’s points, rectangles and the curve y = 24/x',
				'+ slider for k'
			],
			metrics: { first: 8, second: 3, constant: '24 (product)' },
			interact: {
				kind: 'slider',
				controls: [{ key: 'k', label: '$k$', min: 12, max: 48, step: 12, value: 24 }]
			},
			scene: { entities: {} },
			live: (v) => {
				const k = Number(v.k);
				const dots = WORKERS.filter((w) => k / w <= 24).flatMap((w) => [w, k / w]);
				return {
					scene: {
						entities: {
							r4: rect(INV, 4, k / 4, true),
							r8: rect(INV, 8, k / 8, false),
							ax2: axes(INV, { xstep: 2, ystep: 2, xlabel: 'workers ($x$)', ylabel: 'days ($y$)' }),
							curve: plot(
								INV,
								sample(INV, (x) => k / x, 120, k / 24, 24),
								{
									dots,
									width: 2,
									label: `$y = \\frac{${k}}{x}$`
								}
							),
							wall: table(
								655,
								40,
								[['workers', 'days'], ...WORKERS.map((w) => [String(w), fmt(k / w)])],
								{ colW: [64, 50], rowH: 26, size: 14 }
							),
							leg4: text(712, 320, `$4 \\times ${fmt(k / 4)} = ${k}$`, {
								size: 16,
								tone: 'accent'
							}),
							leg8: text(712, 360, `$8 \\times ${fmt(k / 8)} = ${k}$`, { size: 16, tone: 'accent' })
						}
					},
					metrics: { first: 8, second: k / 8, constant: `${k} (product)` }
				};
			}
		},
		{
			short: 'Test it',
			chapter: 'technique',
			title: 'Direct, inverse, or neither?',
			body: [
				'To test a table, work out second ÷ first and first × second for each column. If the ratio is constant, it is <b>direct</b>. If the product is constant, it is <b>inverse</b>. If neither stays the same, it is neither.',
				'The taxi fare goes up with distance, and its points even lie on a straight line. But the line meets the y-axis at ₹20, a fixed starting charge, so 2 km does not cost double 1 km. Direct variation needs a straight line <b>through $(0, 0)$</b>.'
			],
			callout: {
				kind: 'warn',
				text: '“Both go up” is not enough for direct variation. Check that the ratio stays the same, or that the straight line passes through $(0, 0)$.'
			},
			changes: ['− curve, table and slider', '+ three cases with tables and graphs, and a toggle'],
			metrics: { first: 3, second: 80, constant: 'none' },
			interact: {
				kind: 'toggle',
				key: 'case',
				label: 'Case',
				value: 'C',
				options: [
					{ value: 'A', label: 'A: rice' },
					{ value: 'B', label: 'B: workers' },
					{ value: 'C', label: 'C: taxi' }
				]
			},
			scene: { entities: {} },
			live: (v) => {
				const key = String(v.case) in CASES ? String(v.case) : 'C';
				const c = CASES[key]!;
				const f = c.frame;
				const pts = c.xs.flatMap((x, i) => [x, c.ys[i]!]);
				const line =
					key === 'A'
						? plot(f, [0, 0, 4, 200], { dots: pts })
						: key === 'B'
							? plot(
									f,
									sample(f, (x) => 24 / x, 80, 24 / 14, 10),
									{ dots: pts, width: 2 }
								)
							: plot(f, [1, 40, 4, 100], { dots: pts });
				return {
					scene: {
						entities: {
							test: table(
								30,
								70,
								[
									[c.first, ...c.xs.map(String)],
									[c.second, ...c.ys.map(String)],
									['second ÷ first', ...c.xs.map((x, i) => fmt(c.ys[i]! / x))],
									['first × second', ...c.xs.map((x, i) => fmt(c.ys[i]! * x))]
								],
								{ colW: [150, 70, 70, 70], rowH: 42, highlightRow: c.good, tone: 'result' }
							),
							verdict: text(210, 290, c.verdict, {
								size: 24,
								tone: c.good ? 'result' : 'error'
							}),
							ax: axes(f, { xstep: c.xstep, ystep: c.ystep, xlabel: c.first, ylabel: c.second }),
							graph: line,
							...(key === 'C'
								? {
										back: plot(f, [0, 20, 1, 40], { dashed: true, tone: 'error' }),
										meet: dot(sx(f, 0), sy(f, 20), {
											r: 7,
											hollow: true,
											tone: 'error',
											label: '(0, 20)',
											labelPos: 'above'
										})
									}
								: {})
						}
					},
					metrics: c.metrics
				};
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Direct variation: $y \\div x$ stays the same ($k$), so $y = kx$. Double one, double the other.</li><li>Its graph is a straight line through $(0, 0)$.</li><li>Inverse variation: $x \\times y$ stays the same ($k$), so $y = \\frac{k}{x}$. Double one, halve the other.</li><li>Its graph is a curve that never touches either axis.</li><li>Test a table: is the ratio constant, the product constant, or neither? “Both go up” does not prove direct variation.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: simple and compound interest, where money grows by a percentage each year.'
			},
			metrics: { first: 8, second: 3, constant: 24 },
			scene: {
				entities: (() => {
					const d: Frame = { x: 90, y: 60, w: 260, h: 290, xmin: 0, xmax: 8, ymin: 0, ymax: 400 };
					const i: Frame = { x: 480, y: 60, w: 260, h: 290, xmin: 0, xmax: 24, ymin: 0, ymax: 24 };
					return {
						ax1: axes(d, { xstep: 2, ystep: 100, xlabel: 'kg ($x$)', ylabel: 'cost ($y$)' }),
						line1: plot(d, [0, 0, 8, 400], { label: '$y = 50x$' }),
						r4: rect(i, 4, 6, true),
						ax2: axes(i, { xstep: 4, ystep: 4, xlabel: 'workers ($x$)', ylabel: 'days ($y$)' }),
						curve: plot(
							i,
							sample(i, (x) => 24 / x, 120, 1, 24),
							{
								tone: 'blue',
								label: '$y = \\frac{24}{x}$'
							}
						)
					};
				})()
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question: '$y$ varies directly with $x$, and $y = 12$ when $x = 4$. Find $y$ when $x = 10$.',
			answer: 30,
			explain: '$k = 12 \\div 4 = 3$, so $y = 3x = 3 \\times 10 = 30$.'
		},
		{
			kind: 'number',
			question: '6 taps fill a tank in 8 hours. How long do 4 taps take?',
			answer: 12,
			unit: 'hours',
			explain: 'The job is $6 \\times 8 = 48$ tap-hours, so 4 taps take $48 \\div 4 = 12$ hours.'
		},
		{
			kind: 'choice',
			question: 'A table has $x$ = 1, 2, 3, 4 and $y$ = 5, 7, 9, 11. How does $y$ vary with $x$?',
			choices: [{ text: 'directly' }, { text: 'inversely' }, { text: 'neither', correct: true }],
			explain:
				'Both go up, but $y \\div x$ is 5, 3.5, 3, 2.75: not constant. The product is not constant either.'
		}
	]
};

export default lesson;
