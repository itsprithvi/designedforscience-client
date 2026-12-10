import type { Entity } from '@dfs/engine';
import {
	axes,
	line,
	panel,
	plot,
	point,
	sample,
	segment,
	sx,
	sy,
	table,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/05-functions-and-graphs/04-linear-and-quadratic-graphs.md
 * The graph sits on the left; tables and working on the right. Step 7's
 * slider cannot skip 0, so a = 0 shows the flat line y = 0.
 */

type Entities = Record<string, Entity>;

const F: Frame = { x: 60, y: 50, w: 360, h: 370, xmin: -4, xmax: 4, ymin: -5, ymax: 10 };
const ax = (fr: Frame = F) => axes(fr, { xlabel: '$x$', ylabel: '$y$' });

const lin = (x: number) => 2 * x + 1;
const sq = (x: number) => x * x;

const signed = (v: number) => (v > 0 ? `+${v}` : v < 0 ? `−${-v}` : '0');
const num = (v: number) => (v < 0 ? `−${-v}` : String(v));

const linPlot = (fr: Frame = F, dim = false) =>
	plot(fr, sample(fr, lin, 2), {
		tone: dim ? 'muted' : 'blue',
		width: dim ? 2 : 3,
		label: dim ? undefined : '$y = 2x + 1$'
	});
const quadPlot = (fr: Frame = F, dim = false, fn = sq, label = '$y = x^2$', reach = 3.15) =>
	plot(fr, sample(fr, fn, 100, -reach, reach), {
		tone: dim ? 'muted' : 'accent',
		width: dim ? 2 : 3,
		label: dim ? undefined : label
	});

/** Staircase "right 1, then up" along y = fn(x) for whole x from a to b. */
function stairs(
	fr: Frame,
	fn: (x: number) => number,
	a: number,
	b: number,
	prefix = 'st'
): Entities {
	const out: Entities = {};
	for (let x = a; x < b; x++) {
		const y0 = fn(x);
		const y1 = fn(x + 1);
		out[`${prefix}r${x}`] = segment(sx(fr, x), sy(fr, y0), sx(fr, x + 1), sy(fr, y0), {
			tone: 'teal',
			width: 2.5
		});
		out[`${prefix}u${x}`] = segment(sx(fr, x + 1), sy(fr, y0), sx(fr, x + 1), sy(fr, y1), {
			tone: 'given',
			width: 2.5
		});
	}
	return out;
}

/** Steps for x² that go down to the vertex then up: left side uses "right 1, down". */
function sqStairs(fr: Frame): Entities {
	return { ...stairs(fr, sq, -3, 0, 'sl'), ...stairs(fr, sq, 0, 3, 'sr') };
}

const stepTable = (head: string, xs: number[], fn: (x: number) => number) =>
	table(
		480,
		70,
		[
			['$x$', head, 'step'],
			...xs.map((x, i) => [num(x), num(fn(x)), i ? signed(fn(x) - fn(xs[i - 1]!)) : ''])
		],
		{ colW: [70, 90, 80] }
	);

const quadratic = (a: number) => (x: number) => a * x * x;

const lesson: LessonInput = {
	id: 'linear-and-quadratic-graphs',
	title: 'Straight lines and parabolas',
	summary:
		'Steady steps make a straight line; growing steps make a U-shaped parabola. See why, and what each number in the rule controls.',
	minutes: 9,
	level: 'intermediate',
	version: 1,
	requires: ['plotting-graphs', 'slope'],
	metrics: [
		{ key: 'step', label: 'y-step' },
		{ key: 'shape', label: 'Shape' },
		{ key: 'point', label: 'Key point' }
	],
	goals: [
		{ text: 'Explain why equal steps in y give a straight line', step: 3 },
		{ text: 'Read the slope and y-intercept of a linear graph from its rule', step: 4 },
		{
			text: 'Describe a parabola: vertex, symmetry, opening up or down, and where it crosses the x-axis',
			step: 8
		}
	],
	steps: [
		{
			short: 'The question',
			chapter: 'problem',
			title: 'Why is one straight and one curved?',
			body: [
				'Here are two graphs you can already plot: $y = 2x + 1$ and $y = x^2$. One is a perfect straight line. The other is a U-shaped curve.',
				'Both rules are short. What makes one straight and the other bend?'
			],
			changes: ['+ axes', '+ two graphs', '+ question'],
			metrics: { step: '?', shape: '?', point: '?' },
			scene: {
				entities: {
					ax: ax(),
					lin: linPlot(),
					quad: quadPlot(),
					q: text(600, 220, 'Why so different?', { size: 28, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Steady steps',
			chapter: 'explore',
			title: 'Look at how y changes',
			body: [
				'In the table for $y = 2x + 1$, every time x goes up by 1, y goes up by <b>exactly 2</b>. The same step, every time.',
				'On the graph, that is a staircase with identical steps: right 1, up 2.'
			],
			changes: ['+ table with +2 steps', '+ staircase on the line'],
			metrics: { step: '+2', shape: '?', point: '?' },
			scene: {
				entities: {
					ax: ax(),
					quad: quadPlot(F, true),
					lin: linPlot(),
					...stairs(F, lin, 0, 4),
					t1: stepTable('$y = 2x + 1$', [0, 1, 2, 3, 4], lin)
				}
			}
		},
		{
			short: 'Why it is straight',
			chapter: 'derive',
			title: 'Why equal steps make a straight line',
			body: [
				'Every step has the same rise (2) for the same run (1), so the <b>slope</b> is 2 everywhere. A path that keeps exactly the same steepness never bends, so it is a straight line.',
				'A rule like $y = mx + c$, where x is only multiplied by a number and then has a number added, always gives equal steps of m. Its graph is a straight line, and it is called a <b>linear</b> function.'
			],
			changes: ['+ slope triangles'],
			metrics: { step: '+2', shape: 'line', point: '?' },
			scene: {
				entities: {
					ax: ax(),
					lin: linPlot(),
					...stairs(F, lin, 0, 1),
					run3: segment(sx(F, 1), sy(F, 3), sx(F, 4), sy(F, 3), {
						tone: 'teal',
						width: 2.5,
						dashed: true,
						label: '3'
					}),
					rise3: segment(sx(F, 4), sy(F, 3), sx(F, 4), sy(F, 9), {
						tone: 'given',
						width: 2.5,
						dashed: true,
						label: '6'
					}),
					work: panel(470, 120, 290, ['slope $= 2 \\div 1 = 2$', '$6 \\div 3 = 2$'], {
						title: 'Rise ÷ run'
					})
				}
			}
		},
		{
			short: 'What the numbers do',
			chapter: 'explore',
			title: 'Slide m and c',
			body: [
				'Change m: the line turns. m is the <b>slope</b>, the y-step for each 1 across. Negative m tilts it downhill.',
				'Change c: the line slides up or down. c is where the line crosses the y-axis, the <b>y-intercept</b>, because at x = 0 the rule gives y = c. For $y = 2x + 1$: slope 2, y-intercept 1.'
			],
			changes: ['+ m and c sliders', '+ y-intercept marker'],
			metrics: { step: '+2', shape: 'line', point: '(0, 1)' },
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'm', label: '$m$', min: -3, max: 3, step: 0.5, value: 2 },
					{ key: 'c', label: '$c$', min: -4, max: 4, step: 1, value: 1 }
				]
			},
			scene: { entities: {} },
			live: (v) => {
				const m = Number(v.m);
				const c = Number(v.c);
				const eq = `$y = ${m === 0 ? '' : `${m === 1 ? '' : m === -1 ? '−' : num(m)}x`}${
					m === 0 ? num(c) : c ? ` ${c > 0 ? '+' : '−'} ${Math.abs(c)}` : ''
				}$`;
				return {
					scene: {
						entities: {
							ax: ax(),
							lin: line(F, m, c, { tone: 'blue', width: 3 }),
							yint: point(F, 0, c, {
								tone: 'accent',
								label: 'y-intercept',
								labelPos: c >= 0 ? 'nw' : 'sw'
							}),
							eq: text(610, 140, eq, { size: 32, tone: 'blue' }),
							info: panel(470, 220, 290, [`slope $m = ${num(m)}$`, `y-intercept $(0, ${num(c)})$`])
						}
					},
					metrics: { step: signed(m), shape: 'line', point: `(0, ${num(c)})` }
				};
			}
		},
		{
			short: 'Growing steps',
			chapter: 'explore',
			title: 'For $y = x^2$, the steps keep changing',
			body: [
				'For $y = x^2$, the steps are +1, +3, +5, +7: each one <b>bigger than the last</b>. The steepness keeps growing, so the graph keeps bending upward.',
				'Near x = 0 the steps get small, so the bottom is <b>rounded</b>, not a sharp point. This U-shaped curve is called a <b>parabola</b>.'
			],
			changes: ['− sliders', '+ table for y = x² with growing steps', '+ growing staircase'],
			metrics: { step: '+1, +3, +5, +7', shape: 'parabola', point: '?' },
			scene: {
				entities: {
					ax: ax(),
					lin: linPlot(F, true),
					quad: quadPlot(),
					...sqStairs(F),
					t2: stepTable('$y = x^2$', [0, 1, 2, 3, 4], sq)
				}
			}
		},
		{
			short: 'The turning point',
			chapter: 'predict',
			title: 'Where is the lowest point?',
			body: ['Predict the lowest point of $y = x^2$. Then look at pairs like x = 3 and x = −3.'],
			revealBody: [
				'The lowest point is <b>(0, 0)</b>, because no number times itself is less than 0. And $3^2 = 9$ and $(−3)^2 = 9$, so the two sides are <b>mirror images</b> across the line x = 0. The lowest point is the <b>vertex</b>; the mirror line is the <b>axis of symmetry</b>.'
			],
			changes: ['+ vertex label', '+ mirror line x = 0', '+ matching pairs'],
			metrics: { step: '—', shape: 'parabola', point: '?' },
			predict: {
				question: 'What is the lowest point of $y = x^2$?',
				choices: [
					{ text: '(0, 0)', correct: true },
					{ text: '(−1, 1)', hint: 'What is 0 × 0? Is it smaller than 1?' },
					{ text: 'There is no lowest point', hint: 'Can x × x ever be negative?' }
				]
			},
			scene: { entities: {} },
			live: ({ revealed }) => {
				const base: Entities = { ax: ax(), quad: quadPlot() };
				if (!revealed)
					return {
						scene: {
							entities: {
								...base,
								q: text(sx(F, 0) + 30, sy(F, 0) - 30, '?', { size: 36, tone: 'unknown' })
							}
						}
					};
				const pairs: Entities = {};
				for (const x of [2, 3]) {
					pairs[`pl${x}`] = point(F, -x, sq(x), { tone: 'blue', r: 6 });
					pairs[`pr${x}`] = point(F, x, sq(x), { tone: 'blue', r: 6 });
					pairs[`pj${x}`] = segment(sx(F, -x), sy(F, sq(x)), sx(F, x), sy(F, sq(x)), {
						tone: 'blue',
						width: 1.8,
						dashed: true
					});
				}
				return {
					scene: {
						entities: {
							...base,
							mirror: line(F, 0, 0, { vertical: true, dashed: true, tone: 'teal', width: 2 }),
							...pairs,
							v: point(F, 0, 0, { tone: 'result', r: 9 }),
							vl: text(sx(F, 0) + 50, sy(F, 0) + 28, 'vertex', { size: 18, tone: 'result' }),
							sym: text(610, 160, 'axis of symmetry: $x = 0$', { size: 20, tone: 'teal' }),
							mir: text(610, 220, '$3^2 = 9$ and $(−3)^2 = 9$', { size: 20, tone: 'blue' })
						}
					},
					metrics: { step: '—', shape: 'parabola', point: 'vertex (0, 0)' }
				};
			}
		},
		{
			short: 'Narrow, wide, flipped',
			chapter: 'explore',
			title: 'The number in front of $x^2$',
			body: [
				'Multiply $x^2$ by a number a. Bigger a (like 2 or 3) makes a <b>narrower</b> parabola; a between 0 and 1 makes it wider.',
				'A <b>negative</b> a flips it upside down: $y = −x^2$ is a ∩ shape with its <b>highest</b> point at (0, 0). Any rule whose biggest power of x is $x^2$ is called <b>quadratic</b>, and its graph is a parabola.'
			],
			callout: {
				kind: 'warn',
				text: '$y = −x^2$ is not $y = x^2$ moved down. Every output changes sign, so the whole curve flips over the x-axis.'
			},
			changes: ['~ y = x² → y = a x²', '+ slider a', '+ ghost of y = x²'],
			metrics: { step: '—', shape: 'opens up', point: 'vertex (0, 0)' },
			interact: {
				kind: 'slider',
				controls: [{ key: 'a', label: '$a$', min: -3, max: 3, step: 0.5, value: 2 }]
			},
			scene: { entities: {} },
			live: (v) => {
				const a = Number(v.a);
				const coef = a === 1 ? '' : a === -1 ? '−' : num(a);
				return {
					scene: {
						entities: {
							ax: ax(),
							ghost: plot(F, sample(F, sq, 100), { tone: 'muted', width: 2, dashed: true }),
							quad: plot(F, sample(F, quadratic(a), 120), { tone: 'accent' }),
							...(a === 0 ? {} : { v: point(F, 0, 0, { tone: 'result', r: 7 }) }),
							eq: text(610, 150, a === 0 ? '$y = 0$' : `$y = ${coef}x^2$`, {
								size: 32,
								tone: 'accent'
							}),
							ghostL: text(610, 220, 'dashed: $y = x^2$', { size: 18, tone: 'muted' }),
							// a = 0 is on the slider, but y = 0·x² is the flat line y = 0.
							...(a === 0
								? {
										zero1: text(610, 290, '$a = 0$: no $x^2$ term,', { size: 20, tone: 'error' }),
										zero2: text(610, 322, 'so this is not a parabola', { size: 20, tone: 'error' })
									}
								: {})
						}
					},
					metrics: {
						step: '—',
						shape: a > 0 ? 'opens up' : a < 0 ? 'opens down' : 'flat line',
						point: a === 0 ? 'no vertex' : 'vertex (0, 0)'
					}
				};
			}
		},
		{
			short: 'Crossing the x-axis',
			chapter: 'technique',
			title: 'Where $y = x^2 − 4$ meets the x-axis',
			body: [
				'Subtracting 4 from every output moves $y = x^2$ down 4. Now the vertex is (0, −4), and the curve crosses the x-axis twice.',
				'A crossing point has y = 0, so $x^2 − 4 = 0$, meaning $x^2 = 4$. Both 2 and −2 work. These x-values, where the graph meets the x-axis, are called the <b>roots</b> (or zeros) of the function.'
			],
			changes: ['− slider', '~ y = a x² → y = x² − 4', '+ roots marked'],
			metrics: { step: '—', shape: 'parabola', point: 'vertex (0, −4)' },
			scene: {
				entities: {
					ax: ax(),
					ghost: plot(F, sample(F, sq, 100), { tone: 'muted', width: 2, dashed: true }),
					quad: quadPlot(F, false, (x) => x * x - 4, '$y = x^2 − 4$', 3.7),
					v: point(F, 0, -4, { tone: 'result', r: 7, label: '(0, −4)', labelPos: 'se' }),
					r1: point(F, -2, 0, { tone: 'blue', label: 'root', labelPos: 'nw' }),
					r2: point(F, 2, 0, { tone: 'blue', label: 'root', labelPos: 'ne' }),
					work: panel(
						450,
						140,
						320,
						[
							'$y = 0$ when $x^2 = 4$',
							'$2 \\times 2 = 4$ and $(−2) \\times (−2) = 4$',
							'roots: $x = −2$ and $x = 2$'
						],
						{ highlight: 2, size: 17 }
					)
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Equal y-steps → constant slope → <b>straight line</b>. $y = mx + c$: slope m, y-intercept c.</li><li>Growing y-steps → bending curve. $y = x^2$ makes a <b>parabola</b>.</li><li>A parabola has a <b>vertex</b> and an <b>axis of symmetry</b>.</li><li>$y = ax^2$: a > 0 opens up, a < 0 opens down; bigger size of a, narrower curve.</li><li><b>Roots</b> are where the graph crosses the x-axis (y = 0).</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: more shapes, like the S-curve of $x^3$, the split curve of $1 ÷ x$, the V of a distance, and a staircase.'
			},
			changes: ['+ side-by-side summary'],
			metrics: { step: '—', shape: 'line, parabola', point: '—' },
			scene: {
				entities: (() => {
					const L: Frame = { ...F, x: 50, y: 60, w: 310, h: 340 };
					const R: Frame = { ...F, x: 450, y: 60, w: 310, h: 340 };
					return {
						ax: ax(L),
						lin: linPlot(L),
						...stairs(L, lin, 0, 4),
						yint: point(L, 0, 1, { tone: 'accent', label: '(0, 1)', labelPos: 'nw' }),
						ax2: ax(R),
						quad: quadPlot(R, false, (x) => x * x - 4, '$y = x^2 − 4$', 3.7),
						mirror: line(R, 0, 0, { vertical: true, dashed: true, tone: 'teal', width: 2 }),
						v: point(R, 0, -4, { tone: 'result', r: 7, label: 'vertex', labelPos: 'se' }),
						r1: point(R, -2, 0, { tone: 'blue', r: 7 }),
						r2: point(R, 2, 0, { tone: 'blue', r: 7 })
					};
				})()
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'For the line $y = -2x + 5$, what are the slope and y-intercept?',
			choices: [
				{ text: 'slope 5, intercept −2' },
				{ text: 'slope −2, intercept 5', correct: true },
				{ text: 'slope 2, intercept 5' }
			],
			explain: 'In $y = mx + c$, $m$ is the slope and $c$ the y-intercept.'
		},
		{
			kind: 'number',
			question: '$y = x^2 - 9$ crosses the x-axis at two points. What is the positive one?',
			answer: 3,
			explain: 'Set $y = 0$: $x^2 = 9$, so $x = 3$ or $x = -3$.'
		},
		{
			kind: 'choice',
			question: 'Which parabola opens downward and is the narrowest?',
			choices: [
				{ text: '$y = 3x^2$' },
				{ text: '$y = -\\frac{1}{2}x^2$' },
				{ text: '$y = -3x^2$', correct: true }
			],
			explain:
				'A negative number in front opens down; a bigger size of that number makes it narrower.'
		}
	]
};

export default lesson;
