import type { Entity } from '@dfs/engine';
import {
	at,
	axes,
	counter,
	dot,
	formatNumber,
	line,
	numberLine,
	panel,
	plot,
	point,
	rect,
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
 * Storyboard: curriculum/10-calculus/02-derivative-as-slope.md
 * The distance–time graph keeps one scene rectangle (G). The deep zoom in
 * step 5 changes only the frame's ranges, keeping P = (3, 9) at the same
 * scene point, so the axes rescale around it. The curve keeps the id
 * `curve`, the point `P`, the secant `sec`.
 */

type Entities = Record<string, Entity>;

const RECT = { x: 70, y: 100, w: 400, h: 280 };
/** t from 3 − 3/z to 3 + 2/z, d from 9 − 9/z to 9 + 16/z: at z = 1, t 0…5 and d 0…25. */
const Zp = (z: number): Frame => ({
	...RECT,
	xmin: 3 - 3 / z,
	xmax: 3 + 2 / z,
	ymin: 9 - 9 / z,
	ymax: 9 + 16 / z
});
const G = Zp(1);
/** Step 8: y = x² for x from −3 to 3. */
const W: Frame = { x: 70, y: 40, w: 420, h: 340, xmin: -3, xmax: 3, ymin: -1, ymax: 9 };

const num = (v: number) => formatNumber(v);
const d4 = (v: number) => v.toFixed(4).replace('-', '−');
const sq = (t: number) => t * t;

const graph = (f: Frame = G, named = true): Entities => ({
	ax: axes(f, { xstep: 1, ystep: 5, xlabel: 't (s)', ylabel: 'd (m)' }),
	curve: plot(f, sample(f, sq, 80), { tone: 'result' }),
	...(named ? { curveL: text(395, 118, '$d = t^2$', { size: 16, tone: 'result', w: 70 }) } : {})
});

const pointP = (f: Frame = G, label = 'P') =>
	point(f, 3, 9, { tone: 'blue', r: 8, label, labelPos: 'nw' });

/** The ramp strip with the ball at `pos` metres. */
function ramp(pos: number): Entities {
	const L = { x: 150, y: 50, width: 560, min: 0, max: 25 };
	const out: Entities = {
		ramp: numberLine({ ...L, step: 5 }),
		rampM: text(724, 50, 'm', { size: 16, anchor: 'start' })
	};
	for (const t of [1, 2, 3, 4])
		out[`mk${t}`] = dot(at(L, t * t), 50, { r: 5, tone: 'muted', label: `${t} s` });
	out.ball = counter(at(L, pos), 50, { r: 11, tone: 'accent' });
	return out;
}

/** Secant through P and Q = (3 + h, (3 + h)²), drawn a little beyond both. */
function secant(f: Frame, h: number, o: Record<string, unknown> = {}): Entities {
	const m = 6 + h;
	const t0 = 2.2;
	const t1 = Math.min(4.7, 3 + h + 0.7);
	return {
		sec: segment(sx(f, t0), sy(f, 9 + m * (t0 - 3)), sx(f, t1), sy(f, 9 + m * (t1 - 3)), {
			tone: 'unknown',
			width: 3,
			...o
		})
	};
}

/** Rise/run triangle from P to Q on frame f. */
function triangle(f: Frame, h: number, labels: boolean): Entities {
	const q = 3 + h;
	const out: Entities = {
		run: segment(sx(f, 3), sy(f, 9), sx(f, q), sy(f, 9), { tone: 'blue', width: 3 }),
		rise: segment(sx(f, q), sy(f, 9), sx(f, q), sy(f, sq(q)), { tone: 'accent', width: 3 })
	};
	if (labels) {
		out.runL = text((sx(f, 3) + sx(f, q)) / 2, sy(f, 9) + 18, h === 1 ? '1 s' : 'h', {
			size: 16,
			tone: 'blue'
		});
		out.riseL = text(sx(f, q) + 10, (sy(f, 9) + sy(f, sq(q))) / 2, h === 1 ? '7 m' : 'rise', {
			size: 16,
			tone: 'accent',
			anchor: 'start'
		});
	}
	return out;
}

const GAPS: [number, string, string][] = [
	[1, '4', '7'],
	[0.1, '3.1', '6.1'],
	[0.01, '3.01', '6.01'],
	[0.001, '3.001', '6.001']
];

/** The gap table, filled down to gap h; `last` adds the "h → 0" row. */
function gapTable(h: number, last?: string, highlight?: number) {
	const rows = [
		['h', 'from t = 3 to', 'secant slope'],
		...GAPS.map(([g, to, s]) => (g >= h - 1e-12 ? [num(g), to, s] : [num(g), '', '']))
	];
	if (last !== undefined) rows.push(['$h \\to 0$', '', last]);
	return table(480, 100, rows, {
		colW: [56, 124, 120],
		rowH: 34,
		size: 15,
		highlightRow: highlight,
		tone: 'result'
	});
}

/** Step 3: Q slides towards P as the gap shrinks. */
function shrink(h: number) {
	const q = 3 + h;
	const e: Entities = {
		...graph(),
		...secant(G, h),
		...triangle(G, h, h >= 1),
		gap: gapTable(h)
	};
	// Once Q is within a few pixels of P it hides behind it; the magnifier shows it.
	if (h >= 0.1)
		e.Q = point(G, q, sq(q), {
			tone: 'unknown',
			r: 7,
			label: h >= 0.2 ? 'Q' : undefined,
			labelPos: 'se'
		});
	e.P = pointP();
	if (h <= 0.05) {
		const rise = 6 * h + h * h;
		const I: Frame = {
			x: 520,
			y: 310,
			w: 220,
			h: 100,
			xmin: 3 - 0.3 * h,
			xmax: 3 + 1.3 * h,
			ymin: 9 - 0.3 * rise,
			ymax: 9 + 1.3 * rise
		};
		Object.assign(e, {
			lens: rect(I.x - 6, I.y - 6, I.w + 12, I.h + 12, { tone: 'muted', fill: 0.06 }),
			lensL: text(I.x + I.w / 2, I.y - 22, 'magnifier: around P', { size: 15, tone: 'muted' }),
			lensC: plot(I, sample(I, sq, 40), { tone: 'result', width: 2.5 }),
			lensRun: segment(sx(I, 3), sy(I, 9), sx(I, q), sy(I, 9), { tone: 'blue', width: 3 }),
			lensRise: segment(sx(I, q), sy(I, 9), sx(I, q), sy(I, sq(q)), {
				tone: 'accent',
				width: 3
			}),
			lensP: point(I, 3, 9, { tone: 'blue', r: 6 }),
			lensQ: point(I, q, sq(q), { tone: 'unknown', r: 6 })
		});
	}
	return {
		scene: { entities: e },
		metrics: { h: num(h), slope: d4(6 + h), deriv: '?' }
	};
}

/** Step 5: zoom z× around P; the curve and its tangent become one line. */
function zoom(z: number) {
	const f = Zp(z);
	return {
		scene: {
			entities: {
				ax: axes(f, { xstep: 1 / z, ystep: 5 / z, xlabel: 't (s)', ylabel: 'd (m)' }),
				tan: line(f, 6, -9, { tone: 'accent', width: 3 }),
				curve: plot(f, sample(f, sq, 80), { tone: 'result' }),
				P: pointP(f),
				zoomL: text(630, 130, `zoom ${z}× around P`, { size: 20, tone: 'ink' }),
				keyC: text(630, 190, 'green: the curve $d = t^2$', { size: 16, tone: 'result', w: 280 }),
				keyT: text(630, 225, 'orange: the tangent, slope 6', { size: 16, tone: 'accent', w: 280 })
			} as Entities
		}
	};
}

/** Step 8: P at (a, a²) on y = x², with its tangent coloured by slope sign. */
function slide(a: number) {
	const hh = 0.0001;
	const s = (sq(a + hh) - sq(a)) / hh;
	const s2 = s.toFixed(2).replace('-', '−');
	const tone = a < 0 ? 'error' : a === 0 ? 'muted' : 'accent';
	return {
		scene: {
			entities: {
				ax: axes(W, { xstep: 1, ystep: 1 }),
				curve: plot(W, sample(W, sq, 80), { tone: 'result' }),
				curveL: text(130, 70, '$y = x^2$', { size: 16, tone: 'result', w: 80 }),
				tan: line(W, 2 * a, -a * a, { tone, width: 3 }),
				P: point(W, a, a * a, { tone: 'blue', r: 10, label: 'P', labelPos: a < 0 ? 'ne' : 'nw' }),
				at: text(645, 140, `slope at x = ${num(a)}`, { size: 18, tone: 'ink' }),
				val: text(645, 190, s2, { size: 36, tone }),
				note: text(645, 250, a < 0 ? 'going down' : a === 0 ? 'flat' : 'going up', {
					size: 18,
					tone
				})
			} as Entities
		},
		metrics: { h: '→ 0', slope: s2, deriv: s2 }
	};
}

const lesson: LessonInput = {
	id: 'derivative-as-slope',
	title: 'From secant to tangent',
	summary:
		'Speed at one instant sounds impossible to measure. Shrink the gap, watch a table of slopes, and it appears.',
	minutes: 10,
	level: 'advanced',
	version: 1,
	requires: ['limits-and-continuity', 'slope'],
	metrics: [
		{ key: 'h', label: 'Gap h' },
		{ key: 'slope', label: 'Secant slope' },
		{ key: 'deriv', label: 'Slope at t = 3' }
	],
	goals: [
		{
			text: 'See average speed as the slope of a line through two points on a curve (a secant)',
			step: 2
		},
		{ text: 'Shrink the gap and read the limit from a table of slopes', step: 4 },
		{
			text: 'Define the derivative as the slope of the tangent, and find it with a limit',
			step: 7
		}
	],
	steps: [
		{
			short: 'The rolling ball',
			chapter: 'problem',
			title: 'How fast is the ball at exactly 3 seconds?',
			body: [
				'A ball rolls down a ramp, speeding up. After t seconds it has rolled $d = t^2$ metres: 1 m after 1 s, 4 m after 2 s, 9 m after 3 s.',
				'How fast is it going at <b>exactly</b> 3 seconds? Speed is distance ÷ time, but in one instant there is no distance and no time.'
			],
			changes: ['+ ramp with ball', '+ distance-time graph d = t²', '+ point at t = 3'],
			metrics: { h: '?', slope: '?', deriv: '?' },
			scene: {
				entities: {
					...ramp(9),
					...graph(),
					P: pointP(),
					q: text(630, 220, 'speed at $t = 3$ = ?', { size: 22, tone: 'unknown', w: 260 })
				}
			}
		},
		{
			short: 'Average speed',
			chapter: 'explore',
			title: 'Between 3 s and 4 s',
			body: [
				'We can find the <b>average</b> speed between 3 s and 4 s. The ball goes from 9 m to 16 m: 7 m in 1 s, so 7 m/s.',
				'On the graph, that is the slope (rise ÷ run) of the line through P and Q. A line through two points on a curve is called a <b>secant</b>.'
			],
			changes: ['+ point Q at t = 4', '+ secant line', '+ rise/run triangle'],
			metrics: { h: 1, slope: 7, deriv: '?' },
			scene: {
				entities: {
					...ramp(9),
					...graph(),
					...secant(G, 1),
					...triangle(G, 1, true),
					P: pointP(),
					Q: point(G, 4, 16, { tone: 'unknown', r: 7, label: 'Q', labelPos: 'nw' }),
					avg: panel(
						490,
						150,
						290,
						['average speed $= \\dfrac{16 - 9}{4 - 3}$', '$= 7 \\div 1 = 7$ m/s'],
						{ size: 18, highlight: 1 }
					)
				}
			}
		},
		{
			short: 'Shrink the gap',
			chapter: 'explore',
			title: 'Move Q closer to P',
			body: [
				'Call the gap between the two times h. Make it smaller: 0.1 s, then 0.01 s, then 0.001 s. Each time, work out the average speed over that tiny gap.',
				'The secant line swings round as Q slides towards P. The slopes in the table get closer and closer to one number.'
			],
			changes: ['+ gap table', '~ Q slides towards P', '~ secant pivots'],
			metrics: { h: 0.001, slope: 6.001, deriv: '?' },
			interact: {
				kind: 'slider',
				controls: [
					{
						key: 'h',
						label: 'Gap h',
						min: 0.001,
						max: 1,
						value: 0.001,
						snaps: [0.001, 0.002, 0.005, 0.01, 0.02, 0.05, 0.1, 0.2, 0.5, 1]
					}
				]
			},
			scene: { entities: {} },
			live: (v) => shrink(Number(v.h))
		},
		{
			short: 'Where is it heading?',
			chapter: 'predict',
			title: 'What number are the slopes heading towards?',
			body: ['The slopes go 7, 6.1, 6.01, 6.001, … What number are they heading towards?'],
			revealBody: [
				'<b>6</b>. As the gap shrinks to nothing, the average speeds head to 6 m/s. That is the speed at exactly 3 seconds.'
			],
			changes: ['+ last table row h → 0'],
			metrics: { h: '→ 0', slope: '?', deriv: '?' },
			predict: {
				question: 'The secant slopes are heading towards…',
				choices: [
					{ text: '6', correct: true },
					{
						text: '6.001',
						hint: 'That is for h = 0.001. Make h even smaller: what happens to the last digit?'
					},
					{
						text: '0',
						hint: 'The rise shrinks, but so does the run. Their ratio does not shrink to 0. Look at the table.'
					}
				]
			},
			scene: {
				entities: {
					...graph(),
					...secant(G, 0.001),
					P: pointP(),
					gap: gapTable(0.001, '?')
				}
			},
			live: ({ revealed }) =>
				revealed
					? {
							scene: {
								entities: {
									...graph(),
									...secant(G, 0.001),
									P: pointP(),
									gap: gapTable(0.001, '6', 5),
									speed: text(630, 320, 'speed at 3 s = 6 m/s', { size: 20, tone: 'result' })
								}
							},
							metrics: { h: '→ 0', slope: '→ 6', deriv: '6 m/s' }
						}
					: {}
		},
		{
			short: 'Zoom in on the curve',
			chapter: 'insight',
			title: 'Up close, a curve looks straight',
			body: [
				'Zoom in on the curve at P. Zoom again. And again. The curve looks <b>straighter and straighter</b>, until it looks like a straight line with slope 6.',
				'That line is called the <b>tangent</b> at P: the line that touches the curve there and points the way the curve is going. The secants turned into the tangent as h shrank.'
			],
			changes: ['~ zoom 10×, 100×, 1000× around P, then back', '+ tangent line slope 6'],
			metrics: { h: '→ 0', slope: '→ 6', deriv: '6 m/s' },
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'zoom', label: 'Zoom', min: 1, max: 1000, value: 1, snaps: [1, 10, 100, 1000] }
				]
			},
			scene: { entities: {} },
			live: (v) => zoom(Number(v.zoom))
		},
		{
			short: 'Why exactly 6',
			chapter: 'derive',
			title: 'Work it out for any gap h',
			body: [
				'At time 3 + h, the distance is $(3 + h)^2$. Expanding the brackets (the square picture shows each part) gives $9 + 6h + h^2$. So the rise is $6h + h^2$, and the run is h.',
				'Slope $= \\dfrac{6h + h^2}{h} = 6 + h$. Now let h shrink to 0: the slope heads to exactly <b>6</b>. That matches the table: 6 + 0.001 = 6.001.'
			],
			callout: {
				kind: 'tip',
				text: 'Why not put h = 0 at the start? Then rise ÷ run is 0 ÷ 0, which has no answer. Simplify first, then let h → 0.'
			},
			changes: ['+ area picture of (3 + h)²', '+ algebra panel'],
			metrics: { h: '→ 0', slope: '6 + h', deriv: '6 m/s' },
			scene: {
				entities: {
					...graph(),
					tan: line(G, 6, -9, { tone: 'accent', width: 3 }),
					P: pointP(),
					a9: rect(520, 44, 135, 135, { tone: 'blue', label: '9' }),
					a3h1: rect(655, 44, 36, 135, { tone: 'accent', label: '3h' }),
					a3h2: rect(520, 179, 135, 36, { tone: 'accent', label: '3h' }),
					ah2: rect(655, 179, 36, 36, { tone: 'error', label: '$h^2$' }),
					s3t: text(587, 30, '3', { size: 16 }),
					sht: text(673, 30, 'h', { size: 16 }),
					s3l: text(504, 111, '3', { size: 16 }),
					shl: text(504, 197, 'h', { size: 16 }),
					alg: panel(
						480,
						236,
						300,
						[
							'$(3 + h)^2 = 9 + 6h + h^2$',
							'rise $= (3 + h)^2 - 9 = 6h + h^2$',
							'slope $= (6h + h^2) \\div h = 6 + h$',
							'as $h \\to 0$, slope $\\to 6$'
						],
						{ size: 17, highlight: 3 }
					)
				}
			}
		},
		{
			short: 'The derivative',
			chapter: 'insight',
			title: 'Name it: the derivative',
			body: [
				'The slope of the tangent at a point is called the <b>derivative</b> at that point. For a function f, we write it $f\'(3)$, said "f dash of 3" or "f prime of 3". Another way to write it is $\\frac{dy}{dx}$, "the rate y changes compared with x".',
				'In words: the derivative is the limit of rise ÷ run as the run shrinks to 0.'
			],
			callout: {
				kind: 'warn',
				text: 'f(3) = 9 is where the ball is (9 m). f′(3) = 6 is how fast it is going (6 m/s). The derivative is a slope, not a height.'
			},
			changes: ['+ definition', '+ height vs slope labels'],
			metrics: { h: '→ 0', slope: '→ 6', deriv: '6 m/s' },
			scene: {
				entities: {
					def: panel(
						250,
						20,
						440,
						["$f'(3) = \\displaystyle\\lim_{h \\to 0} \\frac{f(3 + h) - f(3)}{h} = 6$"],
						{ size: 20, lineH: 36 }
					),
					...graph(G, false),
					tan: line(G, 6, -9, { tone: 'accent', width: 3 }),
					ht: segment(sx(G, 3), sy(G, 0), sx(G, 3), sy(G, 9), { tone: 'blue', width: 5 }),
					htL: text(sx(G, 3) + 12, sy(G, 2.5), 'height f(3) = 9', {
						size: 16,
						tone: 'blue',
						anchor: 'start'
					}),
					P: pointP(),
					slL: text(630, 200, 'slope f′(3) = 6', { size: 20, tone: 'accent' }),
					slS: text(630, 235, 'how fast: 6 m/s', { size: 16, tone: 'accent', bold: false }),
					htS: text(630, 290, 'where it is: 9 m', { size: 16, tone: 'blue', bold: false })
				}
			}
		},
		{
			short: 'Slide the point',
			chapter: 'explore',
			title: 'Every point has its own slope',
			body: [
				'Drag P along the curve $y = x^2$. On the left the tangent slopes downwards (negative). At the bottom, x = 0, it is flat (slope 0). On the right it slopes upwards, steeper and steeper.',
				'Each point has its own slope. Notice the slope at x = 1, 2 and 3. Is there a pattern? You will find out next lesson.'
			],
			changes: ['~ axes widened to x from −3 to 3', '+ draggable tangent point'],
			metrics: { h: '→ 0', slope: '6.00', deriv: '6.00' },
			interact: {
				kind: 'drag',
				handles: [
					{
						target: 'P',
						label: 'point P',
						frame: W,
						x: { key: 'a', min: -3, max: 3, step: 1, value: 3 }
					}
				]
			},
			scene: { entities: {} },
			live: (v) => slide(Number(v.a))
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A secant joins two points on a curve. Its slope is the average rate of change.</li><li>Shrink the gap h: secants turn into the tangent, and their slopes head to a limit.</li><li>The derivative $f\'(a) = \\lim_{h \\to 0} \\frac{f(a + h) - f(a)}{h}$ is the slope of the tangent at x = a.</li><li>Up close, a smooth curve looks like a straight line: its tangent.</li><li>The derivative is a rate (like speed), not a height.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: find the pattern in the slopes, and get the power rule.'
			},
			changes: ['+ summary picture'],
			metrics: { h: '→ 0', slope: '→ 6', deriv: '6 m/s' },
			scene: {
				entities: {
					...graph(),
					...secant(G, 1, { alpha: 0.35, dashed: true }),
					tan: line(G, 6, -9, { tone: 'accent', width: 3 }),
					tanL: text(398, 232, 'tangent', { size: 16, tone: 'accent', anchor: 'start' }),
					P: pointP(),
					gap: gapTable(0.001, '6', 5)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'For $f(x) = x^2$, what is the slope of the secant from x = 1 to x = 3 (the average rate of change)?',
			answer: 4,
			explain: '$\\frac{f(3) - f(1)}{3 - 1} = \\frac{9 - 1}{2} = 4$.'
		},
		{
			kind: 'choice',
			question:
				'A ball’s height is $h(t)$ metres after $t$ seconds. What does the derivative at $t = 2$ tell you?',
			choices: [
				{ text: 'the height of the ball at 2 s' },
				{ text: 'how fast the height is changing at 2 s, in m/s', correct: true },
				{ text: 'the average height over the first 2 s' }
			],
			explain: 'The derivative is the slope of the tangent: a rate (here a speed), not a height.'
		}
	]
};

export default lesson;
