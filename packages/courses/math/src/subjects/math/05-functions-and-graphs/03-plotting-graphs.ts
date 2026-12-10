import type { Entity } from '@dfs/engine';
import {
	axes,
	line,
	machine,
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
 * Storyboard: curriculum/05-functions-and-graphs/03-plotting-graphs.md
 * Rows "flying" to the axes are shown as the plotted points appearing with
 * guides while the row is highlighted. Step 7 shows the red ruler joins and
 * the smooth curve together, with the x = 0.5 comparison in a side panel
 * (the gap is too small to see without a zoom).
 */

type Entities = Record<string, Entity>;

const f = (x: number) => 2 * x + 1;
const sq = (x: number) => x * x;
const n = (v: number) => {
	const r = Math.round(v * 10) / 10;
	return r < 0 ? `−${-r}` : String(r);
};

/** Main graph: x −3…5, y −5…11, on the right of the stage. */
const F: Frame = { x: 400, y: 50, w: 370, h: 370, xmin: -3, xmax: 5, ymin: -5, ymax: 11 };
/** Graph for y = x²: x −4…4, y −1…10. */
const G: Frame = { x: 400, y: 50, w: 370, h: 370, xmin: -4, xmax: 4, ymin: -1, ymax: 10 };

const ax = (fr: Frame, ystep = 2) => axes(fr, { xlabel: '$x$', ylabel: '$y$', ystep });

const XS = [-2, -1, 0, 1, 2, 3];
const ID = (x: number) => (x < 0 ? `pm${-x}` : `p${x}`);

function valueTable(highlightRow?: number): Entities {
	return {
		t: table(60, 50, [['$x$', '$y = 2x + 1$'], ...XS.map((x) => [n(x), n(f(x))])], {
			colW: [70, 150],
			highlightRow
		})
	};
}

function points(xs: number[], guides = false): Entities {
	const out: Entities = {};
	for (const x of xs)
		out[ID(x)] = point(F, x, f(x), {
			tone: 'given',
			guides,
			label: guides ? `(${n(x)}, ${n(f(x))})` : undefined,
			labelPos: 'nw'
		});
	return out;
}

const XQ = [-3, -2, -1, 0, 1, 2, 3];

function squareScene(): Entities {
	const out: Entities = {
		ax: ax(G, 1),
		rule: text(290, 60, '$y = x^2$', { size: 28, tone: 'accent' }),
		t: table(30, 40, [['$x$', '$y = x^2$'], ...XQ.map((x) => [n(x), n(sq(x))])], {
			colW: [60, 90]
		}),
		cmp: panel(200, 110, 180, ['at $x = 0.5$:', 'ruler: 0.5', 'real: 0.25'], { highlight: 2 }),
		g: plot(G, sample(G, sq, 80, -3.2, 3.2), { tone: 'result' })
	};
	XQ.slice(1).forEach((x, i) => {
		const x0 = XQ[i]!;
		out[`j${i}`] = segment(sx(G, x0), sy(G, sq(x0)), sx(G, x), sy(G, sq(x)), {
			tone: 'error',
			width: 2,
			dashed: true
		});
	});
	XQ.forEach((x, i) => (out[`q${i}`] = point(G, x, sq(x), { tone: 'given', r: 6 })));
	return out;
}

const lesson: LessonInput = {
	id: 'plotting-graphs',
	title: 'From table to graph',
	summary:
		'Turn a rule into a table, the table into points, and the points into a picture of every answer at once.',
	minutes: 8,
	level: 'intermediate',
	version: 1,
	requires: ['what-is-a-function', 'the-cartesian-plane', 'multiplying-and-dividing-integers'],
	metrics: [
		{ key: 'x', label: 'Input' },
		{ key: 'y', label: 'Output' },
		{ key: 'points', label: 'Plotted' }
	],
	goals: [
		{ text: 'Make a table of values from a rule', step: 2 },
		{ text: 'Plot each pair as a point (x, y) and explain why the points may be joined', step: 6 },
		{ text: 'Draw curves smoothly and read a graph forwards and backwards', step: 8 }
	],
	steps: [
		{
			short: 'The question',
			chapter: 'problem',
			title: 'Can one picture show every answer?',
			body: [
				'The rule $y = 2x + 1$ turns every input into an output. There are endless pairs: 0 gives 1, 1 gives 3, 1.5 gives 4, and so on forever.',
				'You cannot list them all. Can you draw them all, in one picture?'
			],
			changes: ['+ machine with stream of inputs', '+ empty axes with ?'],
			metrics: { x: '?', y: '?', points: 0 },
			scene: {
				entities: {
					name: text(200, 120, '$f(x) = 2x + 1$', { size: 24, tone: 'accent' }),
					m: machine(200, 210, '$2x + 1$', { w: 120, h: 80 }),
					ins: text(200, 300, '0, 1, 1.5, −1, 3, …', { size: 18, tone: 'muted' }),
					outs: text(200, 340, '1, 3, 4, −1, 7, …', { size: 18, tone: 'result' }),
					ax: ax(F),
					q: text(sx(F, 2.5), sy(F, 6), '?', { size: 48, tone: 'unknown' })
				}
			}
		},
		{
			short: 'A table',
			chapter: 'technique',
			title: 'Start with a table of values',
			body: [
				'Pick a few friendly inputs, including some negatives, and run each through the rule. For x = 3: 2 × 3 + 1 = 7. For x = −2: 2 × (−2) + 1 = −4 + 1 = −3.',
				'This is a <b>table of values</b>: inputs on one side, outputs on the other.'
			],
			changes: ['+ table with six rows'],
			metrics: { x: 3, y: 7, points: 0 },
			scene: {
				entities: {
					...valueTable(6),
					w1: text(170, 350, '$2 \\times 3 + 1 = 7$', { size: 18, tone: 'muted' }),
					w2: text(170, 390, '$2 \\times (−2) + 1 = −3$', { size: 18, tone: 'muted' }),
					ax: ax(F)
				}
			}
		},
		{
			short: 'One pair, one point',
			chapter: 'explore',
			title: 'Each pair becomes a point',
			body: [
				'Each row is a pair of numbers, and a pair of numbers is a point. The input is the x-coordinate (across) and the output is the y-coordinate (up).',
				'So the row (3, 7) becomes the point (3, 7): <b>3 across, 7 up</b>. Input across, output up, every time.'
			],
			changes: ['+ point (0, 1)', '+ point (3, 7)', '+ guide arrows'],
			metrics: { x: 3, y: 7, points: 2 },
			scene: {
				entities: {
					...valueTable(6),
					ax: ax(F),
					...points([0, 3], true),
					across: segment(sx(F, 0), sy(F, 0), sx(F, 3), sy(F, 0), {
						arrow: 'end',
						width: 3,
						tone: 'blue'
					}),
					up: segment(sx(F, 3), sy(F, 0), sx(F, 3), sy(F, 7), {
						arrow: 'end',
						width: 3,
						tone: 'teal'
					})
				}
			}
		},
		{
			short: 'All the points',
			chapter: 'explore',
			title: 'Plot the whole table',
			body: [
				'Plot every row. Look at the six points together: they sit in a perfectly <b>straight line</b>, each one 1 across and 2 up from the last.',
				'That pattern was hidden in the table. The picture shows it at once.'
			],
			changes: ['+ four more points'],
			metrics: { x: 2, y: 5, points: 6 },
			scene: {
				entities: {
					...valueTable(),
					ax: ax(F),
					guide: line(F, 2, 1, { dashed: true, tone: 'muted', width: 1.5 }),
					...points(XS)
				}
			}
		},
		{
			short: 'Between the dots',
			chapter: 'predict',
			title: 'Where does $x = 1.5$ land?',
			body: [
				'We never put 1.5 into the table. But 1.5 is a perfectly good input. Predict its output, and where its point will land.'
			],
			revealBody: [
				'$2 × 1.5 + 1 = 4$. The point (1.5, 4) lands <b>exactly on the line</b> through the other points.'
			],
			changes: ['+ dashed line x = 1.5', '+ point (1.5, 4)'],
			metrics: { x: 1.5, y: '?', points: 6 },
			predict: {
				question: 'What is the output when $x = 1.5$?',
				choices: [
					{ text: '3.5', hint: 'Double 1.5 first. What is 2 × 1.5?' },
					{ text: '4', correct: true },
					{ text: '4.5', hint: '2 × 1.5 = 3. Then add 1.' }
				]
			},
			scene: { entities: {} },
			live: ({ revealed }) => ({
				scene: {
					entities: {
						...valueTable(),
						ax: ax(F),
						guide: line(F, 2, 1, { dashed: true, tone: 'muted', width: 1.5 }),
						...points(XS),
						v: line(F, 0, 1.5, { vertical: true, dashed: true, tone: 'accent', width: 2 }),
						...(revealed
							? {
									mid: point(F, 1.5, 4, { tone: 'result', r: 9, label: '(1.5, 4)', labelPos: 'nw' })
								}
							: { q: text(sx(F, 1.5) - 26, sy(F, 4) - 18, '?', { size: 30, tone: 'unknown' }) })
					}
				},
				metrics: revealed ? { x: 1.5, y: 4, points: 7 } : { x: 1.5, y: '?', points: 6 }
			})
		},
		{
			short: 'Why we join',
			chapter: 'derive',
			title: 'The graph is every pair that fits',
			body: [
				'Every number between our table values is also an input, and each one has its own point. Slide x and watch: each new point lands on the same line, and together they fill it in.',
				'So the <b>graph</b> of a function is the set of <b>all</b> points (x, y) where y is the output for x. Joining the dots draws the points we did not calculate.'
			],
			callout: {
				kind: 'concept',
				text: 'A point is on the graph exactly when its coordinates make the rule true. (3, 7) is on it, because 2 × 3 + 1 = 7. (3, 8) is not.'
			},
			changes: ['+ x slider', '+ trail filling in the full line'],
			metrics: { x: 1.5, y: 4, points: 'all' },
			interact: {
				kind: 'slider',
				controls: [{ key: 'x', label: '$x$', min: -2.5, max: 4.5, step: 0.1, value: 1.5 }]
			},
			scene: { entities: {} },
			live: (v) => {
				const x = Number(v.x);
				return {
					scene: {
						entities: {
							...valueTable(),
							work: text(170, 360, `$2 \\times ${n(x)} + 1 = ${n(f(x))}$`, {
								size: 20,
								tone: 'accent'
							}),
							ax: ax(F),
							f: plot(F, sample(F, f, 70, -2.5, x)),
							...points(XS),
							mid: point(F, x, f(x), {
								tone: 'accent',
								r: 9,
								guides: true,
								label: true,
								labelPos: 'nw'
							})
						}
					},
					metrics: { x: n(x), y: n(f(x)), points: 'all' }
				};
			}
		},
		{
			short: 'A curved rule',
			chapter: 'insight',
			title: 'Don’t use a ruler on a curve',
			body: [
				'Try $y = x^2$, where $x^2$ (said “x squared”) means x × x. Note $(−3) × (−3) = 9$: a negative times a negative is positive. Plot the table.',
				'If you join these points with a ruler, check x = 0.5: the ruler line says 0.5, but $0.5 × 0.5 = 0.25$. The real graph <b>bends</b> between the dots. Draw it as one smooth curve.'
			],
			callout: {
				kind: 'warn',
				text: 'Only join dots with straight lines if the rule really gives a straight line. When in doubt, plot an in-between value and see where it falls.'
			},
			changes: [
				'− straight-line function',
				'+ y = x² table and points',
				'+ straight joins, then smooth curve'
			],
			metrics: { x: 0.5, y: 0.25, points: 7 },
			scene: { entities: squareScene() }
		},
		{
			short: 'Reading backwards',
			chapter: 'technique',
			title: 'From an output back to its input',
			body: [
				'A graph works both ways. To find which input gives 9, go to 9 on the y-axis, slide across to the graph, then drop down to the x-axis: <b>x = 4</b>.',
				'Check with the rule: 2 × 4 + 1 = 9. ✓'
			],
			changes: ['− y = x²', '+ y = 2x + 1 back', '+ reading guide at y = 9'],
			metrics: { x: 4, y: 9, points: 'all' },
			scene: {
				entities: {
					ax: ax(F),
					f: plot(F, sample(F, f, 2, -3, 5)),
					across: segment(sx(F, 0), sy(F, 9), sx(F, 4) - 10, sy(F, 9), {
						arrow: 'end',
						dashed: true,
						tone: 'accent'
					}),
					down: segment(sx(F, 4), sy(F, 9) + 10, sx(F, 4), sy(F, 0), {
						arrow: 'end',
						dashed: true,
						tone: 'accent'
					}),
					hit: point(F, 4, 9, { tone: 'accent', label: '(4, 9)', labelPos: 'nw' }),
					read: text(190, 140, '$y = 9 \\;\\to\\; x = 4$', { size: 28, tone: 'result' }),
					check: text(190, 220, '$2 \\times 4 + 1 = 9$ ✓', { size: 22 })
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Make a <b>table of values</b>: pick inputs, work out outputs.</li><li>Each pair (input, output) is a point: input across, output up.</li><li>The <b>graph</b> is every point whose coordinates fit the rule, so joining the dots is allowed.</li><li>Join with straight lines only if the rule gives a line; otherwise draw a smooth curve.</li><li>Read a graph forwards (x → y) or backwards (y → x).</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: why some rules make straight lines and others make U-shaped curves.'
			},
			changes: ['+ two side-by-side graphs'],
			metrics: { x: '—', y: '—', points: 'all' },
			scene: {
				entities: (() => {
					const L: Frame = { ...F, x: 50, y: 70, w: 300, h: 330 };
					const R: Frame = { ...G, x: 450, y: 70, w: 300, h: 330 };
					return {
						ax: ax(L),
						f: plot(L, sample(L, f, 2), { label: '$y = 2x + 1$' }),
						d: plot(L, [], { dots: XS.flatMap((x) => [x, f(x)]) }),
						ax2: ax(R, 1),
						g: plot(R, sample(R, sq, 80, -3.2, 3.2), { tone: 'blue', label: '$y = x^2$' }),
						d2: plot(R, [], { tone: 'blue', dots: XQ.flatMap((x) => [x, sq(x)]) })
					};
				})()
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question: 'For $y = 2x - 1$, what is the y-coordinate of the point with $x = 3$?',
			answer: 5,
			explain: '$2 \\times 3 - 1 = 5$, so the point is $(3, 5)$.'
		},
		{
			kind: 'choice',
			question: 'Which point lies on the graph of $y = 3x + 2$?',
			choices: [{ text: '$(8, 2)$' }, { text: '$(1, 6)$' }, { text: '$(2, 8)$', correct: true }],
			explain: 'Check $x = 2$: $3 \\times 2 + 2 = 8$. Input across first, output up.'
		},
		{
			kind: 'choice',
			question: 'You plot a table for $y = x^2$. How should you join the points?',
			choices: [
				{ text: 'with straight ruler lines' },
				{ text: 'with a smooth curve', correct: true },
				{ text: 'do not join them' }
			],
			explain:
				'Every $x$ between the points also fits the rule, and $y = x^2$ is not a line, so draw a smooth curve.'
		}
	]
};

export default lesson;
