import type { Entity } from '@dfs/engine';
import {
	axes,
	circle,
	machine,
	panel,
	plot,
	point,
	segment,
	sx,
	sy,
	table,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/10-calculus/01-limits-and-continuity.md
 * The main graph keeps one scene rectangle; zooming changes only the
 * frame's ranges, always keeping the hole (1, 2) at the same scene point,
 * so the axes rescale around it. The line y = x + 1 keeps the id `curve`
 * and the same five-point shape (with a NaN break at the hole) in every
 * step, so it tweens through the zooms.
 */

type Entities = Record<string, Entity>;

const RECT = { x: 60, y: 50, w: 400, h: 360 };
/** x from 1 − 2/z to 1 + 3/z and y from 2 − 3/z to 2 + 3/z: at z = 1, x −1…4 and y −1…5. */
const Z = (z: number): Frame => ({
	...RECT,
	xmin: 1 - 2 / z,
	xmax: 1 + 3 / z,
	ymin: 2 - 3 / z,
	ymax: 2 + 3 / z
});
const F = Z(1);
/** Parking graph: hours 0…3, rupees 0…50. */
const P: Frame = { x: 80, y: 60, w: 400, h: 340, xmin: 0, xmax: 3, ymin: 0, ymax: 50 };
/** Reciprocal graph: x −2…2, y −120…120. */
const R: Frame = { x: 60, y: 40, w: 420, h: 370, xmin: -2, xmax: 2, ymin: -120, ymax: 120 };

const d4 = (v: number) => v.toFixed(4).replace('-', '−');

/** y = x + 1 across the frame with a tiny NaN break at x = 1 (the hole). */
function lineWithHole(f: Frame) {
	const g = (0.06 * (f.xmax - f.xmin)) / 5;
	return [f.xmin, f.xmin + 1, 1 - g, 2 - g, 1, NaN, 1 + g, 2 + g, f.xmax, f.xmax + 1];
}

const curve = (f: Frame, o: Record<string, unknown> = {}) =>
	plot(f, lineWithHole(f), { tone: 'result', open: [1, 2], ...o });

const DOTS = [0, 1, 2, 3, 3, 4, -0.5, 0.5, 0.5, 1.5, 1.5, 2.5, 2.5, 3.5];

/** Arrows beside the line, pointing into the hole from both sides. */
function arrowsIn(f: Frame): Entities {
	const off = (x: number, y: number) => [sx(f, x) + 9, sy(f, y) + 12] as const;
	const [a0, a1] = off(-0.2, 0.8);
	const [a2, a3] = off(0.8, 1.8);
	const [b0, b1] = off(2.2, 3.2);
	const [b2, b3] = off(1.2, 2.2);
	return {
		inL: segment(a0, a1, a2, a3, { tone: 'accent', width: 4, arrow: 'end' }),
		inR: segment(b0, b1, b2, b3, { tone: 'accent', width: 4, arrow: 'end' })
	};
}

const LIMIT = '$\\displaystyle\\lim_{x \\to 1} \\frac{x^2 - 1}{x - 1} = 2$';

/** Parking step graph: closed dot on the right end of each step, open on the left. */
const parking = (f: Frame, o: Record<string, unknown> = {}) =>
	plot(f, [0, 20, 1, 20, 1, NaN, 1, 30, 2, 30, 2, NaN, 2, 40, 3, 40], {
		tone: 'blue',
		dots: [1, 20, 2, 30, 3, 40],
		open: [0, 20, 1, 30, 2, 40],
		...o
	});

/** y = 1/x with a break at 0, sampled up to 0.004 from the asymptote. */
function reciprocal(f: Frame) {
	const pts: number[] = [];
	const n = 80;
	for (let i = 0; i <= n; i++) {
		const x = -f.xmax + ((f.xmax - 0.004) * i) / n;
		pts.push(x, 1 / x);
	}
	pts.push(0, NaN);
	for (let i = 0; i <= n; i++) {
		const x = 0.004 + ((f.xmax - 0.004) * i) / n;
		pts.push(x, 1 / x);
	}
	return pts;
}

/** Step 4: the dot at x on the zoomed line. */
function approach(x: number, z: number) {
	const f = Z(z);
	const inView = x >= f.xmin && x <= f.xmax;
	const rows = [
		['x', 'f(x)', 'x', 'f(x)'],
		['0.9', '1.9', '1.1', '2.1'],
		['0.99', '1.99', '1.01', '2.01'],
		['0.999', '1.999', '1.001', '2.001']
	];
	const hit = [0.9, 0.99, 0.999].indexOf(x) + 1 || [1.1, 1.01, 1.001].indexOf(x) + 1;
	const step = 1 / z;
	const e: Entities = {
		ax: axes(f, { xstep: step, ystep: step }),
		curve: curve(f),
		near: table(490, 80, rows, {
			colW: 70,
			rowH: 36,
			highlightRow: hit || undefined,
			size: 16
		}),
		nearL: text(560, 58, 'from the left', { size: 15, tone: 'blue' }),
		nearR: text(700, 58, 'from the right', { size: 15, tone: 'accent' }),
		zoomL: text(620, 260, `zoom ${z}× around (1, 2)`, { size: 18, tone: 'muted' }),
		hole: text(sx(f, 1) + 30, sy(f, 2) + 30, 'hole', { size: 15, tone: 'muted', anchor: 'start' })
	};
	if (inView)
		e.P = point(f, x, x + 1, {
			tone: x < 1 ? 'blue' : 'accent',
			r: 8
		});
	else
		e.off = text(620, 300, 'The dot is outside this view. Zoom out.', {
			size: 15,
			tone: 'muted',
			bold: false,
			w: 280
		});
	return {
		scene: { entities: e },
		metrics: { x: d4(x), fx: d4(x + 1), limit: 2 }
	};
}

/** A small graph for step 8: axes, curve and a caption. */
function mini(id: string, f: Frame, curveE: Entity, caption: string, xstep: number, ystep: number) {
	return {
		[`${id}Ax`]: axes(f, { xstep, ystep, grid: false }),
		[id]: curveE,
		[`${id}L`]: text(f.x + f.w / 2, f.y + f.h + 34, caption, { size: 18, tone: 'ink' })
	};
}

const M1: Frame = { x: 50, y: 50, w: 190, h: 120, xmin: 0, xmax: 3, ymin: 0, ymax: 4 };
const M2: Frame = { ...M1, x: 310, ymin: 0, ymax: 50 };
const M3: Frame = { ...M1, x: 570, xmin: -2, xmax: 2, ymin: -10, ymax: 10 };
const M4: Frame = { ...M1, y: 260 };

const holeMini = (f: Frame, filled: boolean) =>
	plot(
		f,
		filled ? [0, 1, 1, 2, 3, 4] : [0, 1, 0.97, 1.97, 1, NaN, 1.03, 2.03, 3, 4],
		filled ? { tone: 'result', dots: [1, 2] } : { tone: 'result', open: [1, 2] }
	);

const lesson: LessonInput = {
	id: 'limits-and-continuity',
	title: 'Limits: zooming in on a hole',
	summary:
		'A formula breaks at one point, yet its graph still heads somewhere. That "somewhere" is a limit.',
	minutes: 10,
	level: 'advanced',
	version: 1,
	requires: ['other-graph-shapes', 'factorisation'],
	metrics: [
		{ key: 'x', label: 'x' },
		{ key: 'fx', label: 'f(x)' },
		{ key: 'limit', label: 'Limit' }
	],
	goals: [
		{
			text: 'Find a limit from a table and a zoomed graph, approaching from both sides',
			step: 4
		},
		{ text: 'Say what a limit means in words, and write lim notation', step: 5 },
		{ text: 'Tell when a graph is continuous, and spot holes, jumps and blow-ups', step: 8 }
	],
	steps: [
		{
			short: 'A broken formula',
			chapter: 'problem',
			title: 'What happens at x = 1?',
			body: [
				'Here is a function machine: $f(x) = \\dfrac{x^2 - 1}{x - 1}$. Put in 0 and you get 1. Put in 2 and you get 3. Put in 3 and you get 4.',
				'Put in 1, and the top is 0 and the bottom is 0. Dividing 0 by 0 has <b>no answer</b>. So what is going on near x = 1?'
			],
			changes: ['+ function machine', '+ table with x = 1 unknown'],
			metrics: { x: 1, fx: '?', limit: '?' },
			scene: {
				entities: {
					fm: machine(400, 120, '$f(x) = \\dfrac{x^2 - 1}{x - 1}$', {
						w: 250,
						h: 100,
						input: '1',
						output: '?'
					}),
					vals: table(
						195,
						240,
						[
							['x', '0', '2', '3', '1'],
							['f(x)', '1', '3', '4', '?']
						],
						{ colW: [90, 80, 80, 80, 80], rowH: 44, size: 20, header: false, highlightCol: 4 }
					),
					err: text(565, 354, '0 ÷ 0: error', { size: 18, tone: 'error' })
				}
			}
		},
		{
			short: 'Plot it',
			chapter: 'explore',
			title: 'A line with a hole in it',
			body: [
				'Plot more points and they all sit on one straight line. Everywhere except x = 1, where the formula has no value.',
				'So the graph is a line with a tiny <b>hole</b> in it at x = 1. We draw the hole as an open circle. It looks as if the hole should be at height 2.'
			],
			changes: ['+ axes', '+ plotted points', '+ line with hole at (1, 2)'],
			metrics: { x: 1, fx: 'no value', limit: '?' },
			scene: {
				entities: {
					ax: axes(F),
					curve: curve(F, { dots: DOTS }),
					vals: table(
						540,
						50,
						[
							['x', 'f(x)'],
							['−0.5', '0.5'],
							['0', '1'],
							['0.5', '1.5'],
							['1', 'no value'],
							['1.5', '2.5'],
							['2', '3'],
							['2.5', '3.5'],
							['3', '4']
						],
						{ colW: [90, 110], rowH: 36, size: 17, highlightRow: 4, tone: 'error' }
					)
				}
			}
		},
		{
			short: 'Why a line?',
			chapter: 'derive',
			title: 'Factorise the top',
			body: [
				'The top is a difference of two squares, which you have factorised before: $x^2 - 1 = (x + 1)(x - 1)$.',
				'So $f(x) = \\dfrac{(x + 1)(x - 1)}{x - 1}$. When $x \\ne 1$, the bottom is not 0, so we can cancel the $(x - 1)$ and get $f(x) = x + 1$. That is the straight line.'
			],
			callout: {
				kind: 'insight',
				text: 'At x = 1 we would be dividing by 0, and cancelling is not allowed. That is why the hole is there.'
			},
			changes: ['+ factorising panel', '~ line y = x + 1 glows'],
			metrics: { x: 1, fx: 'no value', limit: '?' },
			scene: {
				entities: {
					ax: axes(F),
					curve: curve(F, { width: 7, label: '$y = x + 1$' }),
					work: panel(
						480,
						60,
						300,
						[
							'$x^2 - 1 = (x + 1)(x - 1)$',
							'$\\dfrac{(x + 1)\\cancel{(x - 1)}}{\\cancel{x - 1}}$',
							'cancel $(x - 1)$: $f(x) = x + 1$',
							'only when $x \\ne 1$'
						],
						{ highlight: 2, size: 16 }
					)
				}
			}
		},
		{
			short: 'Zoom in',
			chapter: 'explore',
			title: 'Creep up on x = 1 from both sides',
			body: [
				'Try x values closer and closer to 1, from the left and from the right. From the left (0.9, 0.99, 0.999) the outputs are 1.9, 1.99, 1.999. From the right (1.1, 1.01, 1.001) they are 2.1, 2.01, 2.001.',
				'Zoom in again and again. From both sides, the outputs crowd in on <b>2</b>.'
			],
			changes: ['− panel', '+ approach table', '~ axes zoom 10×, 100×, 1000× around (1, 2)'],
			metrics: { x: 0.999, fx: 1.999, limit: 2 },
			interact: {
				kind: 'slider',
				controls: [
					{
						key: 'x',
						label: 'x (skips 1)',
						min: 0.5,
						max: 1.5,
						value: 0.999,
						snaps: [0.5, 0.6, 0.7, 0.8, 0.9, 0.99, 0.999, 1.001, 1.01, 1.1, 1.2, 1.3, 1.4, 1.5]
					},
					{ key: 'zoom', label: 'Zoom', min: 1, max: 1000, value: 1, snaps: [1, 10, 100, 1000] }
				]
			},
			scene: { entities: {} },
			live: (v) => approach(Number(v.x), Number(v.zoom))
		},
		{
			short: 'Name it',
			chapter: 'insight',
			title: 'The limit is 2',
			body: [
				'We say: "the <b>limit</b> of f(x) as x approaches 1 is 2." It means we can make f(x) as close to 2 as we like by taking x close enough to 1, but not equal to 1.',
				'We write $\\displaystyle\\lim_{x \\to 1} f(x) = 2$. The limit is about the journey towards x = 1, not about what happens exactly there.'
			],
			callout: {
				kind: 'warn',
				text: 'The limit is not "put x = 1 into the formula". Here f(1) has no value at all, and the limit is still 2.'
			},
			changes: ['− table', '+ limit notation', '+ arrows into the hole'],
			metrics: { x: '→ 1', fx: '→ 2', limit: 2 },
			scene: {
				entities: {
					ax: axes(F),
					curve: curve(F),
					...arrowsIn(F),
					pulse: circle(sx(F, 1), sy(F, 2), 16, { tone: 'accent' }),
					lim: panel(480, 90, 290, [LIMIT], { size: 24, lineH: 56 }),
					say: text(625, 240, 'the limit, as x approaches 1, is 2', {
						size: 17,
						tone: 'muted',
						bold: false,
						w: 300
					})
				}
			}
		},
		{
			short: 'A jump',
			chapter: 'predict',
			title: 'Parking price at exactly 1 hour',
			body: [
				'A car park charges ₹20 for up to 1 hour, ₹30 for up to 2 hours, and ₹40 for up to 3 hours. Its graph is a step graph. What is the limit of the price as the time approaches 1 hour?'
			],
			revealBody: [
				'From the left, the price heads to 20. From the right, it heads to 30. They <b>disagree</b>, so there is no limit at x = 1. The values from each side are called the <b>left-hand limit</b> (20) and the <b>right-hand limit</b> (30).'
			],
			changes: ['− line with hole', '+ parking step graph', '+ two approaching dots'],
			metrics: { x: '→ 1', fx: '?', limit: '?' },
			predict: {
				question: 'What is the limit of the price as the time approaches 1 hour?',
				choices: [
					{ text: 'There is no limit', correct: true },
					{
						text: '20',
						hint: 'That is where you head from the left. Where do you head from the right?'
					},
					{ text: '30', hint: 'That is the right side only. A limit needs both sides to agree.' },
					{
						text: '25',
						hint: 'No value near x = 1 is ever ₹25. A limit is where the outputs actually head.'
					}
				]
			},
			scene: {
				entities: {
					pax: axes(P, { xstep: 1, ystep: 10, xlabel: 'hours', ylabel: '₹' }),
					park: parking(P),
					fromL: point(P, 0.75, 20, { tone: 'teal', r: 8 }),
					fromR: point(P, 1.25, 30, { tone: 'accent', r: 8 }),
					arL: segment(sx(P, 0.45), sy(P, 20) + 20, sx(P, 0.85), sy(P, 20) + 20, {
						tone: 'teal',
						width: 3,
						arrow: 'end'
					}),
					arR: segment(sx(P, 1.55), sy(P, 30) + 20, sx(P, 1.15), sy(P, 30) + 20, {
						tone: 'accent',
						width: 3,
						arrow: 'end'
					}),
					q: text(640, 150, 'limit as $x \\to 1$: ?', { size: 22, tone: 'unknown', w: 260 })
				}
			},
			live: ({ revealed }) =>
				revealed
					? {
							scene: {
								entities: {
									pax: axes(P, { xstep: 1, ystep: 10, xlabel: 'hours', ylabel: '₹' }),
									park: parking(P),
									fromL: point(P, 0.95, 20, { tone: 'teal', r: 8 }),
									fromR: point(P, 1.05, 30, { tone: 'accent', r: 8 }),
									arL: segment(sx(P, 0.45), sy(P, 20) + 20, sx(P, 0.85), sy(P, 20) + 20, {
										tone: 'teal',
										width: 3,
										arrow: 'end'
									}),
									arR: segment(sx(P, 1.55), sy(P, 30) + 20, sx(P, 1.15), sy(P, 30) + 20, {
										tone: 'accent',
										width: 3,
										arrow: 'end'
									}),
									lhl: text(640, 110, 'left-hand limit: 20', { size: 18, tone: 'teal' }),
									rhl: text(640, 150, 'right-hand limit: 30', { size: 18, tone: 'accent' }),
									q: text(640, 210, 'they disagree: no limit', { size: 20, tone: 'error', w: 260 })
								}
							},
							metrics: { x: '→ 1', fx: '→ 20 (left), 30 (right)', limit: 'none' }
						}
					: {}
		},
		{
			short: 'A blow-up',
			chapter: 'explore',
			title: '1 ÷ x near 0',
			body: [
				'Now try $y = \\dfrac{1}{x}$ as x approaches 0. From the right, the outputs grow: 10, 100, 1000, … From the left, they plunge: −10, −100, …',
				'The outputs never settle near any number. So $\\displaystyle\\lim_{x \\to 0} \\frac{1}{x}$ <b>does not exist</b>.'
			],
			changes: ['− step graph', '+ reciprocal graph', '+ table near 0'],
			metrics: { x: '→ 0', fx: '→ runs off', limit: 'none' },
			scene: {
				entities: {
					rax: axes(R, { xstep: 1, ystep: 40 }),
					recip: plot(R, reciprocal(R), {
						tone: 'unknown',
						dots: [0.1, 10, 0.01, 100, -0.1, -10, -0.01, -100]
					}),
					rlab: text(sx(R, 1.4), sy(R, 1 / 1.4) - 30, '$y = 1 \\div x$', {
						size: 18,
						tone: 'unknown'
					}),
					zero: table(
						550,
						90,
						[
							['x', '1 ÷ x'],
							['0.1', '10'],
							['0.01', '100'],
							['−0.1', '−10'],
							['−0.01', '−100']
						],
						{ colW: [100, 100], rowH: 38, size: 17 }
					),
					runs: text(650, 320, 'no number to settle on', { size: 17, tone: 'error' })
				}
			}
		},
		{
			short: 'Continuity',
			chapter: 'insight',
			title: 'Draw it without lifting your pen',
			body: [
				'A graph is <b>continuous</b> at a point if you can draw through it without lifting your pen. In limit language: f(a) has a value, the limit as x → a exists, and the two are equal.',
				'Holes, jumps and blow-ups all break this. Fill our hole by declaring f(1) = 2, and the graph becomes continuous.'
			],
			callout: {
				kind: 'concept',
				text: 'Continuous at a: $\\displaystyle\\lim_{x \\to a} f(x) = f(a)$.'
			},
			changes: ['+ three break types', '~ hole filled at (1, 2)'],
			metrics: { x: 1, fx: 2, limit: 2 },
			scene: {
				entities: {
					...mini('m1', M1, holeMini(M1, false), 'hole', 1, 1),
					m1x: circle(sx(M1, 1), sy(M1, 2), 13, { tone: 'error' }),
					...mini('m2', M2, parking(M2), 'jump', 1, 10),
					m2x: circle(sx(M2, 1), (sy(M2, 20) + sy(M2, 30)) / 2, 18, { tone: 'error' }),
					...mini('m3', M3, plot(M3, reciprocal(M3), { tone: 'unknown' }), 'blow-up', 1, 5),
					m3x: circle(sx(M3, 0), sy(M3, 0), 16, { tone: 'error' }),
					...mini('m4', M4, holeMini(M4, true), 'continuous', 1, 1),
					fill: text(500, 330, 'declare f(1) = 2: the hole is filled', {
						size: 18,
						tone: 'result',
						w: 340
					})
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A limit is the value f(x) heads towards as x gets close to a, from both sides, without ever equalling a.</li><li>Find it with a table, a zoomed graph, or by rewriting the formula.</li><li>f(a) does not need a value for the limit to exist.</li><li>If left and right disagree (a jump) or outputs run off (a blow-up), there is no limit.</li><li>Continuous at a: the limit exists and equals f(a).</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: use limits to find the steepness of a curve at a single point.'
			},
			changes: ['− three break types', '+ summary'],
			metrics: { x: '→ 1', fx: '→ 2', limit: 2 },
			scene: {
				entities: {
					ax: axes(F),
					curve: curve(F),
					...arrowsIn(F),
					lim: panel(490, 30, 290, [LIMIT], { size: 22, lineH: 52 }),
					rules: panel(
						490,
						170,
						290,
						[
							'hole: the limit can still exist',
							'jump: left ≠ right, no limit',
							'blow-up: runs off, no limit',
							'continuous: $\\lim_{x \\to a} f(x) = f(a)$'
						],
						{ size: 16, lineH: 34, title: 'Limits' }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question: 'What is $\\displaystyle\\lim_{x \\to 3} \\frac{x^2 - 9}{x - 3}$?',
			answer: 6,
			explain:
				'Factorise the top: $\\frac{(x - 3)(x + 3)}{x - 3} = x + 3$ for $x \\ne 3$, which heads to $3 + 3 = 6$.'
		},
		{
			kind: 'choice',
			question: 'A function f is <b>continuous</b> at x = 2 when…',
			choices: [
				{ text: 'f(2) has a value' },
				{ text: 'the limit as x → 2 exists and equals f(2)', correct: true },
				{ text: 'the limit as x → 2 exists' }
			],
			explain:
				'Both are needed: the graph must head to one value from both sides, and f(2) must be exactly that value (no hole, no jump).'
		}
	]
};

export default lesson;
