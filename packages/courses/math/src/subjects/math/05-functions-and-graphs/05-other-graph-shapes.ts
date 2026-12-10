import type { Entity } from '@dfs/engine';
import {
	at,
	axes,
	dot,
	interval,
	line,
	numberLine,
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
 * Storyboard: curriculum/05-functions-and-graphs/05-other-graph-shapes.md
 * The four mystery tiles sit in a row with the rule cards (shuffled) below.
 * Steps 2–8 use one main graph on the left and working on the right; the
 * tiles do not stay shrunk at the top. Step 5's log-spaced slider moves the
 * power n in x = 10ⁿ; off-graph points are shown by an arrow along the curve.
 * Step 7's fold is a still picture with a "fold" arrow.
 */

type Entities = Record<string, Entity>;

const cube = (x: number) => x * x * x;
const recip = (x: number) => (Math.abs(x) < 1e-9 ? NaN : 1 / x);
const floorPts = (from: number, to: number) => {
	const pts: number[] = [];
	for (let k = from; k <= to; k++) pts.push(k, k, k + 1, k, k + 1, NaN);
	return pts;
};
const range = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => a + i);

const num = (v: number) => {
	const r = Math.round(v * 1000) / 1000;
	return r < 0 ? `−${-r}` : String(r);
};

/* ---------- Tiles (steps 1 and 9) ---------- */

const tile = (i: number): Frame => ({
	x: 45 + i * 190,
	y: 50,
	w: 150,
	h: 150,
	xmin: -3,
	xmax: 3,
	ymin: -3,
	ymax: 3
});

function tileGraphs(revealed: boolean): Entities {
	const out: Entities = {};
	const curves: { points: (fr: Frame) => number[]; dots?: number[]; open?: number[] }[] = [
		{ points: (fr) => sample(fr, cube, 80, -1.44, 1.44) },
		{ points: (fr) => sample(fr, recip, 240) },
		{ points: () => [-3, 3, 0, 0, 3, 3] },
		{
			points: () => floorPts(-3, 2),
			dots: range(-3, 2).flatMap((k) => [k, k]),
			open: range(-3, 2).flatMap((k) => [k + 1, k])
		}
	];
	curves.forEach((c, i) => {
		const fr = tile(i);
		out[`ta${i}`] = axes(fr, { xstep: 3, ystep: 3, grid: false });
		out[`tg${i}`] = plot(fr, c.points(fr), {
			tone: revealed ? 'result' : 'muted',
			width: 2.5,
			dots: c.dots,
			open: c.open
		});
	});
	return out;
}

const RULES = ['$y = x^3$', '$y = 1 \\div x$', '$y = |x|$', '$y = \\lfloor x \\rfloor$'];
const SHORT = ['S: keeps sign', 'two pieces, asymptotes', 'V: distance', 'steps: round down'];

/* ---------- Main graph (steps 2–8) ---------- */

const M = { x: 60, y: 40, w: 380, h: 380 };
const F2: Frame = { ...M, xmin: -3, xmax: 3, ymin: -10, ymax: 10 };
const F3: Frame = { ...M, xmin: -3, xmax: 3, ymin: -30, ymax: 30 };
const F4: Frame = { ...M, xmin: -5, xmax: 5, ymin: -5, ymax: 5 };
const F6: Frame = { ...M, h: 290, xmin: -5, xmax: 5, ymin: -1, ymax: 5 };
const F7: Frame = { ...M, h: 290, xmin: -5, xmax: 5, ymin: -4, ymax: 5 };
const F8: Frame = { ...M, xmin: -3, xmax: 4, ymin: -3, ymax: 4 };

const ax = (fr: Frame, ystep = 1) => axes(fr, { xlabel: '$x$', ylabel: '$y$', ystep });

const valueTable = (head: string, xs: number[], fn: (x: number) => number, y = 60) =>
	table(510, y, [['$x$', head], ...xs.map((x) => [num(x), num(fn(x))])], { colW: [90, 110] });

const CUBE_X = [-2, -1, 0, 1, 2];
const RECIP_X = [0.25, 0.5, 1, 2, 4];

const recipPlot = (fr: Frame) => plot(fr, sample(fr, recip, 400), { tone: 'blue' });

/** Number line under the modulus graph, with the two "3 steps from 0" braces. */
const NL = { x: 60, y: 400, width: 380, min: -4, max: 4 };
const distances = (): Entities => ({
	nl: numberLine({ ...NL, step: 1 }),
	bl: interval(at(NL, -3), at(NL, 0), NL.y, {
		style: 'brace',
		tone: 'blue',
		label: '3 steps from 0'
	}),
	br: interval(at(NL, 0), at(NL, 3), NL.y, {
		style: 'brace',
		tone: 'teal',
		label: '3 steps from 0'
	})
});

const lesson: LessonInput = {
	id: 'other-graph-shapes',
	title: 'Cubic, reciprocal, modulus and step graphs',
	summary:
		'An S-curve, a curve that never touches its axes, a V and a staircase, each explained by what its rule does to negative numbers, zero and big numbers.',
	minutes: 10,
	level: 'intermediate',
	version: 1,
	requires: ['linear-and-quadratic-graphs'],
	metrics: [
		{ key: 'rule', label: 'Rule' },
		{ key: 'x', label: 'x' },
		{ key: 'y', label: 'y' }
	],
	goals: [
		{ text: 'Sketch $y = x^3$ and explain why it keeps its sign', step: 2 },
		{ text: 'Sketch $y = \\frac{1}{x}$ and explain why it never touches the axes', step: 5 },
		{
			text: 'Sketch $y = |x|$ and a step graph $y = \\lfloor x \\rfloor$, with correct open and closed dots',
			step: 8
		}
	],
	steps: [
		{
			short: 'The question',
			chapter: 'problem',
			title: 'Which rule drew which graph?',
			body: [
				'Here are four graphs and four rules. Each rule drew exactly one graph.',
				'By the end, you will be able to match them, and more importantly, explain <b>why</b> each rule makes its shape.'
			],
			changes: ['+ four mystery graphs', '+ four rule cards'],
			metrics: { rule: '?', x: '?', y: '?' },
			scene: {
				entities: {
					...tileGraphs(false),
					...Object.fromEntries(
						[0, 1, 2, 3].map((i) => [
							`tq${i}`,
							text(tile(i).x + tile(i).w - 16, tile(i).y + tile(i).h - 16, '?', {
								size: 24,
								tone: 'unknown'
							})
						])
					),
					...Object.fromEntries(
						[2, 0, 3, 1].map((r, i) => [
							`card${r}`,
							panel(45 + i * 190, 300, 150, [RULES[r]!], { size: 20 })
						])
					)
				}
			}
		},
		{
			short: 'Cubes',
			chapter: 'explore',
			title: '$y = x^3$, the S-curve',
			body: [
				'$x^3$ (said “x cubed”) means x × x × x. So $2^3 = 8$ and $(−2)^3 = (−2) × (−2) × (−2) = 4 × (−2) = −8$.',
				'Negative inputs give <b>negative</b> outputs, unlike $x^2$. So the left side goes down instead of up, and the curve makes an <b>S</b> shape through (0, 0). It is called a <b>cubic</b> graph.'
			],
			changes: ['+ main axes', '+ table and points', '+ cubic curve', '+ ghost of x²'],
			metrics: { rule: 'y = x³', x: -2, y: -8 },
			scene: {
				entities: {
					ax: ax(F2, 2),
					ghost: plot(
						F2,
						sample(F2, (x) => x * x, 80, -3, 3),
						{
							tone: 'muted',
							width: 2,
							dashed: true
						}
					),
					cubic: plot(F2, sample(F2, cube, 80, -2.15, 2.15), {
						dots: CUBE_X.flatMap((x) => [x, cube(x)])
					}),
					t: valueTable('$y = x^3$', CUBE_X, cube),
					gl: text(640, 330, 'dashed: $y = x^2$', { size: 18, tone: 'muted' })
				}
			}
		},
		{
			short: 'Predict a cube',
			chapter: 'predict',
			title: 'What is $(−3)^3$?',
			body: ['Predict the output of $y = x^3$ when x = −3.'],
			revealBody: [
				'$(−3) × (−3) = 9$, and $9 × (−3) = −27$. The point is <b>(−3, −27)</b>, far down on the left. A cube keeps the sign of what you put in.'
			],
			changes: ['~ axes extend to −30', '+ point (−3, −27)'],
			metrics: { rule: 'y = x³', x: -3, y: '?' },
			predict: {
				question: 'What is $(−3)^3$?',
				choices: [
					{ text: '27', hint: 'Count the minus signs: three negatives multiplied together.' },
					{ text: '−27', correct: true },
					{ text: '−9', hint: 'That is −3 × 3. Cubing means three factors of −3.' }
				]
			},
			scene: { entities: {} },
			live: ({ revealed }) => ({
				scene: {
					entities: {
						ax: ax(F3, 10),
						cubic: plot(F3, sample(F3, cube, 80, -3.1, 3.1), {
							dots: CUBE_X.flatMap((x) => [x, cube(x)])
						}),
						v: line(F3, 0, -3, { vertical: true, dashed: true, tone: 'accent', width: 2 }),
						...(revealed
							? {
									p: point(F3, -3, -27, {
										tone: 'result',
										r: 9,
										label: '(−3, −27)',
										labelPos: 'ne'
									})
								}
							: { q: text(sx(F3, -3) + 30, sy(F3, -27), '?', { size: 32, tone: 'unknown' }) }),
						eq: text(620, 150, revealed ? '$(−3)^3 = −27$' : '$(−3)^3 = ?$', {
							size: 30,
							tone: revealed ? 'result' : 'unknown'
						})
					}
				},
				metrics: { rule: 'y = x³', x: -3, y: revealed ? -27 : '?' }
			})
		},
		{
			short: 'Sharing',
			chapter: 'explore',
			title: '$y = 1 ÷ x$, the reciprocal',
			body: [
				'Share 1 whole pizza between x people: each gets $\\frac{1}{x}$. Twice as many people, half as much each. So 2 gives 0.5 and 4 gives 0.25. Dividing by a number less than 1 gives a bigger answer: $1 ÷ 0.5 = 2$, because two halves make 1.',
				'This is the <b>reciprocal</b> graph. It comes in <b>two separate pieces</b>: one for positive x, one for negative x.'
			],
			changes: ['− cubic', '~ axes reset', '+ reciprocal table, points and two-piece curve'],
			metrics: { rule: 'y = 1 ÷ x', x: 4, y: 0.25 },
			scene: {
				entities: {
					ax: ax(F4),
					recip: recipPlot(F4),
					pts: plot(F4, [], {
						tone: 'blue',
						dots: RECIP_X.flatMap((x) => [x, 1 / x, -x, -1 / x])
					}),
					t: table(
						480,
						60,
						[
							['$x$', '$y$', '$x$', '$y$'],
							...RECIP_X.map((x) => [num(x), num(1 / x), num(-x), num(-1 / x)])
						],
						{ colW: [70, 70, 70, 70] }
					)
				}
			}
		},
		{
			short: 'Never touching',
			chapter: 'prove',
			title: 'Why the curve never reaches the axes',
			body: [
				'Can $\\frac{1}{x}$ ever be 0? That would need 0 × x = 1, but 0 times anything is 0. So the curve <b>never touches the x-axis</b>; it only gets closer as x grows.',
				'And x = 0 is not allowed, because 1 ÷ 0 has no answer. So the curve <b>never touches the y-axis</b> either. A line that a curve gets closer and closer to but never reaches is called an <b>asymptote</b>.'
			],
			callout: {
				kind: 'warn',
				text: 'However far you zoom, $y = \\frac{1}{x}$ never meets its asymptotes. At x = 1000, y is 0.001: tiny, but not 0.'
			},
			changes: ['+ asymptote overlays', '+ slider toward large and small x', '+ proof panel'],
			metrics: { rule: 'y = 1 ÷ x', x: 100, y: 0.01 },
			interact: {
				kind: 'slider',
				controls: [{ key: 'n', label: '$n$ in $x = 10^n$', min: -2, max: 2, step: 1, value: 2 }]
			},
			scene: { entities: {} },
			live: (v) => {
				const n = Number(v.n);
				const x = 10 ** n;
				const y = 1 / x;
				let marker: Entities;
				if (x > 5)
					marker = {
						far: segment(sx(F4, 3), sy(F4, 1 / 3) - 6, sx(F4, 4.9), sy(F4, 1 / 4.9) - 6, {
							arrow: 'end',
							tone: 'accent',
							width: 3
						})
					};
				else if (y > 5)
					marker = {
						far: segment(sx(F4, 1 / 3) + 6, sy(F4, 3), sx(F4, 1 / 4.9) + 6, sy(F4, 4.9), {
							arrow: 'end',
							tone: 'accent',
							width: 3
						})
					};
				else marker = { p: point(F4, x, y, { tone: 'accent', r: 9 }) };
				return {
					scene: {
						entities: {
							ax: ax(F4),
							recip: recipPlot(F4),
							asx: line(F4, 0, 0, { dashed: true, tone: 'error', width: 2.5 }),
							asy: line(F4, 0, 0, { vertical: true, dashed: true, tone: 'error', width: 2.5 }),
							asl: text(sx(F4, -2.5), sy(F4, 0) - 22, 'asymptote', { size: 16, tone: 'error' }),
							asl2: text(sx(F4, 0) - 56, sy(F4, -3.5), 'asymptote', { size: 16, tone: 'error' }),
							...marker,
							inset: panel(
								480,
								50,
								280,
								[`$x = ${num(x)}$`, `$y = 1 \\div ${num(x)} = ${num(y)}$`],
								{
									title: 'Zoom',
									highlight: 1
								}
							),
							proof: panel(
								480,
								200,
								280,
								[
									'$1 \\div x = 0$? Then $0 \\times x = 1$.',
									'Impossible.',
									'$x = 0$? $1 \\div 0$ has no answer.'
								],
								{ size: 17 }
							)
						}
					},
					metrics: { rule: 'y = 1 ÷ x', x: num(x), y: num(y) }
				};
			}
		},
		{
			short: 'Distance from zero',
			chapter: 'explore',
			title: '$y = |x|$, the V',
			body: [
				'$|x|$, said “the <b>modulus</b> of x” or “absolute value of x”, means <b>how far x is from 0</b>, ignoring direction. Both 3 and −3 are 3 steps from 0, so $|3| = 3$ and $|−3| = 3$.',
				'Distances are never negative, so the graph never goes below the x-axis.'
			],
			changes: ['− reciprocal', '+ number line with distances', '+ modulus table and V'],
			metrics: { rule: 'y = |x|', x: -3, y: 3 },
			scene: {
				entities: {
					ax: ax(F6),
					mod: plot(F6, [-5, 5, 0, 0, 5, 5], { dots: [-3, 3, 3, 3] }),
					...distances(),
					t: valueTable('$y = |x|$', range(-3, 3), Math.abs, 50)
				}
			}
		},
		{
			short: 'Why a V',
			chapter: 'derive',
			title: 'Two straight lines meeting at a corner',
			body: [
				'For x of 0 or more, $|x|$ is x itself: the right arm is the line y = x. For negative x, $|x|$ is −x (for example, −(−3) = 3): the left arm is the line y = −x.',
				'So the modulus <b>folds</b> the part of y = x that was below the axis up above it. Two straight pieces meet at a <b>sharp corner</b>. Compare $x^2$, whose bottom is rounded.'
			],
			changes: ['+ arm colours', '+ fold animation of y = x'],
			metrics: { rule: 'y = |x|', x: -3, y: 3 },
			scene: {
				entities: {
					ax: ax(F7),
					gx: plot(F7, [-5, -5, 0, 0], { tone: 'muted', width: 2, dashed: true }),
					gnx: plot(F7, [0, 0, 5, -5], { tone: 'muted', width: 2, dashed: true }),
					right: plot(F7, [0, 0, 5, 5], { tone: 'blue', label: '$y = x$' }),
					mod: plot(F7, [-5, 5, 0, 0], { tone: 'teal' }),
					leftL: text(sx(F7, -3.6), sy(F7, 4.4), '$y = −x$', { size: 18, tone: 'teal' }),
					fold: segment(sx(F7, -3) - 14, sy(F7, -3), sx(F7, -3) - 14, sy(F7, 3) + 8, {
						arrow: 'end',
						dashed: true,
						tone: 'accent',
						label: 'fold'
					}),
					why: panel(
						480,
						90,
						290,
						['$x ≥ 0$: $|x| = x$', '$x < 0$: $|x| = −x$', '$|−3| = −(−3) = 3$'],
						{
							highlight: 2
						}
					)
				}
			}
		},
		{
			short: 'Staircase',
			chapter: 'explore',
			title: '$y = \\lfloor x \\rfloor$, the floor',
			body: [
				'$\\lfloor x \\rfloor$, the <b>floor</b> of x (also called the greatest integer function, sometimes written [x]), is the biggest integer (a whole number or its negative) at or below x. Your age in whole years works like this: at 12.75 years you say “12”.',
				'So $\\lfloor 2.7 \\rfloor = 2$ and $\\lfloor 3 \\rfloor = 3$. Each step has a <b>closed dot</b> (included) at its left end and an <b>open dot</b> (not included) at its right end, where the graph jumps up.'
			],
			callout: {
				kind: 'tip',
				text: 'For negatives, “down” means left on the number line: $\\lfloor −1.5 \\rfloor = −2$, not −1.'
			},
			changes: ['− modulus', '+ step graph with open and closed dots', '+ number-line inset'],
			metrics: { rule: 'y = ⌊x⌋', x: -1.5, y: -2 },
			interact: {
				kind: 'drag',
				handles: [
					{
						target: 'h',
						label: 'input x on the x-axis',
						frame: F8,
						x: { key: 'fx', min: -3, max: 3.9, step: 0.1, value: -1.5 }
					}
				]
			},
			scene: { entities: {} },
			live: (v) => {
				const x = Number(v.fx);
				const fl = Math.floor(x + 1e-9);
				const IN = { x: 490, y: 340, width: 270, min: -3, max: 3 };
				return {
					scene: {
						entities: {
							ax: ax(F8),
							floor: plot(F8, floorPts(-3, 3), {
								tone: 'blue',
								dots: range(-3, 3).flatMap((k) => [k, k]),
								open: range(-3, 3).flatMap((k) => [k + 1, k])
							}),
							drop: segment(sx(F8, x), sy(F8, 0), sx(F8, x), sy(F8, fl), {
								dashed: true,
								tone: 'accent',
								width: 2
							}),
							s: point(F8, x, fl, { tone: 'result', r: 7 }),
							h: point(F8, x, 0, {
								tone: 'accent',
								r: 10,
								label: true,
								labelPos: fl < 0 ? 'ne' : 'se'
							}),
							eq: text(625, 80, `$\\lfloor ${num(x)} \\rfloor = ${num(fl)}$`, {
								size: 32,
								tone: 'result'
							}),
							inl: numberLine({ ...IN, step: 1 }),
							i1: dot(at(IN, 2.7), IN.y, { r: 7, tone: 'given', label: '2.7' }),
							i1a: segment(at(IN, 2.7), IN.y + 42, at(IN, 2) + 4, IN.y + 42, {
								arrow: 'end',
								tone: 'given'
							}),
							i2: dot(at(IN, -1.5), IN.y, { r: 7, tone: 'blue', label: '−1.5' }),
							i2a: segment(at(IN, -1.5), IN.y + 42, at(IN, -2) + 4, IN.y + 42, {
								arrow: 'end',
								tone: 'blue'
							}),
							il: text(625, 260, 'round down: go left', { size: 18, tone: 'muted' })
						}
					},
					metrics: { rule: 'y = ⌊x⌋', x: num(x), y: num(fl) }
				};
			}
		},
		{
			short: 'Match them',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Cubic</b> $y = x^3$: negatives stay negative, so an S-curve through (0, 0).</li><li><b>Reciprocal</b> $y = \\frac{1}{x}$: two pieces; never touches the axes, which are its asymptotes.</li><li><b>Modulus</b> $y = |x|$: distance from 0, a V with a sharp corner.</li><li><b>Floor</b> $y = \\lfloor x \\rfloor$: round down; steps with a closed dot on the left and an open dot on the right.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: take any of these graphs and shift, stretch or flip it, by changing the rule.'
			},
			changes: ['+ matched tiles'],
			metrics: { rule: 'all four', x: '—', y: '—' },
			scene: {
				entities: {
					...tileGraphs(true),
					...Object.fromEntries(
						[0, 1, 2, 3].map((i) => [
							`card${i}`,
							panel(45 + i * 190, 260, 150, [RULES[i]!], { size: 20 })
						])
					),
					...Object.fromEntries(
						[0, 1, 2, 3].map((i) => [
							`tl${i}`,
							text(120 + i * 190, 360, SHORT[i]!, { size: 16, tone: 'accent', w: 160 })
						])
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'What is $\\lfloor -1.5 \\rfloor$?',
			choices: [{ text: '−1' }, { text: '−2', correct: true }, { text: '−1.5' }],
			explain:
				'Floor rounds <i>down</i>, and down from −1.5 is −2 (further left on the number line).'
		},
		{
			kind: 'number',
			question: 'On $y = |x|$, what is $y$ when $x = -4$?',
			answer: 4,
			explain: '$|x|$ is the distance from 0, and −4 is 4 away.'
		},
		{
			kind: 'choice',
			question: 'Which graph never touches either axis?',
			choices: [
				{ text: '$y = x^3$' },
				{ text: '$y = \\frac{1}{x}$', correct: true },
				{ text: '$y = |x|$' }
			],
			explain:
				'$\\frac{1}{x}$ is never 0, and $x = 0$ is not allowed, so the axes are its asymptotes.'
		}
	]
};

export default lesson;
