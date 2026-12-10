import type { Tone } from '@dfs/engine';
import {
	axes,
	circle,
	counter,
	line,
	panel,
	plot,
	point,
	segment,
	sample,
	slopeField,
	slopesOf,
	sx,
	sy,
	table,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/10-calculus/08-slope-fields.md
 * The kit's slopeField samples at cell centres, so each field gets its own
 * frame, padded by half a cell, to put the arrows exactly on the grid
 * x = −0.75, −0.5, …, 1.75 and y = −1.25, −1, …, 2.75 (including the flat
 * row y = 0). Particles are drawn with point + plot: their trails are the
 * exact solutions (y = y₀·e^(x − x₀) for dy/dx = y), and Euler paths are
 * computed step by step in the lesson. The field keeps the id `field`.
 */

const S: Frame = { x: 70, y: 35, w: 420, h: 380, xmin: -1, xmax: 2, ymin: -1.5, ymax: 3 };
/** Step 8: the cooling tea, t in minutes and T in °C. */
const TF: Frame = { ...S, h: 345, xmin: 0, xmax: 40, ymin: 0, ymax: 100 };

interface Grid {
	frame: Frame;
	cols: number;
	rows: number;
	x0: number;
	dx: number;
	y0: number;
	dy: number;
}

/** A field frame whose cell centres land on x0…x1 (nx points) and y0…y1 (ny points) of f. */
function grid(
	f: Frame,
	x0: number,
	x1: number,
	nx: number,
	y0: number,
	y1: number,
	ny: number
): Grid {
	const dx = (x1 - x0) / (nx - 1);
	const dy = (y1 - y0) / (ny - 1);
	const xmin = x0 - dx / 2;
	const xmax = x1 + dx / 2;
	const ymin = y0 - dy / 2;
	const ymax = y1 + dy / 2;
	return {
		frame: {
			x: sx(f, xmin),
			y: sy(f, ymax),
			w: sx(f, xmax) - sx(f, xmin),
			h: sy(f, ymin) - sy(f, ymax),
			xmin,
			xmax,
			ymin,
			ymax
		},
		cols: nx,
		rows: ny,
		x0,
		dx,
		y0,
		dy
	};
}

const BG = grid(S, -0.75, 1.75, 11, -1.25, 2.75, 17);
const TG = grid(TF, 2.5, 37.5, 15, 5, 95, 19);

const field = (g: Grid, fn: (x: number, y: number) => number, o: { highlight?: number[] } = {}) =>
	slopeField(g.frame, g.cols, g.rows, slopesOf(g.frame, g.cols, g.rows, fn), { len: 18, ...o });

const grow = (_x: number, y: number) => y;
/** Index of the row at height y (row 0 at the bottom). */
const rowOf = (g: Grid, y: number) => Math.round((y - g.y0) / g.dy);
/** Every arrow in the rows at these heights. */
const rows = (g: Grid, ys: number[]) =>
	ys.flatMap((y) => Array.from({ length: g.cols }, (_, i) => rowOf(g, y) * g.cols + i));

/** Arrows the trail y = fn(x) passes over (one per column, from x = from). */
function passed(g: Grid, fn: (x: number) => number, from: number): number[] {
	const out: number[] = [];
	for (let i = 0; i < g.cols; i++) {
		const x = g.x0 + i * g.dx;
		if (x < from - 1e-9) continue;
		const j = rowOf(g, fn(x));
		if (j >= 0 && j < g.rows) out.push(j * g.cols + i);
	}
	return out;
}

const n2 = (v: number, dp = 2) => {
	const r = Math.round(v * 10 ** dp) / 10 ** dp;
	return String(r === 0 ? 0 : r).replace('-', '−');
};
const at = (x: number, y: number, dp = 2) => `(${n2(x, dp)}, ${n2(y, dp)})`;

const bactAxes = () => axes(S, { xstep: 0.5, ystep: 0.5, xlabel: 'hours', ylabel: 'thousands' });

/** Where y = y0·e^(x − x0) leaves the view (or x = 2). */
function exitX(x0: number, y0: number) {
	if (Math.abs(y0) < 1e-9) return 2;
	const lim = y0 > 0 ? S.ymax : -S.ymin;
	return Math.min(2, Math.max(x0, x0 + Math.log(lim / Math.abs(y0))));
}

/** The trail of a particle dropped at (x0, y0) in dy/dx = y, up to where it leaves. */
function trail(x0: number, y0: number, tone: Tone = 'accent', width = 3.5) {
	const end = exitX(x0, y0);
	return plot(
		S,
		sample(S, (x) => y0 * Math.exp(x - x0), 80, x0, end),
		{ tone, width }
	);
}

const EQ = text(640, 60, '$\\dfrac{dy}{dx} = y$', { size: 28 });

/** Step 3: the particle dragged to (x0, y0) and let go. */
function flow(x0: number, y0: number) {
	const end = exitX(x0, y0);
	const px = Math.min(1, end);
	const py = y0 * Math.exp(px - x0);
	const fn = (x: number) => y0 * Math.exp(x - x0);
	const y1 = y0 * Math.exp(1 - x0);
	return {
		scene: {
			entities: {
				ax: bactAxes(),
				field: field(BG, grow, {
					highlight: passed(BG, (x) => (x <= end + 1e-9 ? fn(x) : NaN), x0)
				}),
				trail: trail(x0, y0),
				p: point(S, px, py, { tone: 'accent', r: 9 }),
				start: point(S, x0, y0, { tone: 'given', r: 10, hollow: true }),
				eq: EQ,
				hint: text(640, 140, 'drag the start point', { size: 16, tone: 'muted' })
			}
		},
		metrics: {
			point: at(px, py),
			slope: n2(py),
			y1: Math.abs(y1) < 100 ? `about ${n2(y1, 1)}` : 'off the view'
		}
	};
}

/** Euler's method for dy/dx = y from (0, 1) to x = 1 with step h: the nodes. */
function euler(h: number): number[] {
	const n = Math.round(1 / h);
	const pts = [0, 1];
	let y = 1;
	for (let k = 1; k <= n; k++) {
		y += y * h;
		pts.push(k * h, y);
	}
	return pts;
}
const eulerEnd = (h: number) => euler(h).at(-1)!;

const STEPS = [0.5, 0.25, 0.1, 0.01, 0.001];
const eulerTable = (x: number, y: number, h?: number) =>
	table(x, y, [['step', 'y at x = 1'], ...STEPS.map((s) => [String(s), n2(eulerEnd(s), 3)])], {
		colW: [110, 140],
		rowH: 34,
		size: 16,
		highlightRow: h === undefined ? -1 : STEPS.indexOf(h) + 1
	});

/** Step 5: Euler steps of size h, under the smooth trail. */
function eulerStep(h: number) {
	const pts = euler(h);
	const yE = pts.at(-1)!;
	const y1 = pts[3]!;
	const y2 = pts[5]!;
	return {
		scene: {
			entities: {
				ax: bactAxes(),
				field: field(BG, grow),
				trail: trail(0, 1, 'accent', 2.5),
				steps: plot(S, pts, { tone: 'blue', width: 3, dots: pts.length <= 22 ? pts : [] }),
				p: point(S, 1, yE, { tone: 'blue', r: 9 }),
				work: panel(
					505,
					35,
					275,
					[
						'new y = y + slope × step',
						`1 + 1 × ${h} = ${n2(y1, 4)}`,
						`${n2(y1, 4)} + ${n2(y1, 4)} × ${h} = ${n2(y2, 4)}`
					],
					{ size: 15, highlight: 0 }
				),
				euler: eulerTable(520, 200, h)
			}
		},
		metrics: { point: at(1, yE, 3), slope: n2(yE, 3), y1: n2(yE, 3) }
	};
}

/** The bacteria family through (0, y0) over the whole view. */
const family = (y0: number, tone: Tone, width = 3) =>
	plot(
		S,
		sample(S, (x) => y0 * Math.exp(x), 120),
		{ tone, width }
	);

const lesson: LessonInput = {
	id: 'slope-fields',
	title: 'Differential equations as slope fields',
	summary:
		'Know only the slope at every point? Drop a particle, let it follow the arrows, and the curve draws itself.',
	minutes: 10,
	level: 'advanced',
	version: 1,
	requires: ['fundamental-theorem-of-calculus'],
	metrics: [
		{ key: 'point', label: 'Particle' },
		{ key: 'slope', label: 'Slope here' },
		{ key: 'y1', label: 'y at x = 1' }
	],
	goals: [
		{
			text: 'Read a differential equation as a rule giving the slope at every point, and draw its slope field',
			step: 2
		},
		{
			text: "Follow the arrows (by hand and with Euler's steps) to sketch a solution curve",
			step: 5
		},
		{ text: 'Know that a starting point picks one solution from a whole family', step: 6 }
	],
	steps: [
		{
			short: 'Growing bacteria',
			chapter: 'problem',
			title: 'How many bacteria after 1 hour?',
			body: [
				'A dish starts with 1 thousand bacteria. The more bacteria there are, the faster they multiply: at every moment, the number grows (in thousands per hour) at a rate <b>equal to</b> how many there are (in thousands).',
				'Nobody gave you a formula, only this rule about the rate. How many bacteria are there after 1 hour?'
			],
			changes: ['+ dish', '+ the rule', '+ empty axes', '+ after 1 hour ?'],
			metrics: { point: '(0, 1)', slope: '?', y1: '?' },
			scene: {
				entities: {
					ax: bactAxes(),
					start: point(S, 0, 1, { tone: 'given', r: 10, hollow: true }),
					dish: circle(645, 120, 62, { tone: 'muted', filled: true }),
					...Object.fromEntries(
						[
							[-30, -18],
							[-8, -32],
							[18, -22],
							[36, 0],
							[-38, 10],
							[-14, 0],
							[10, 4],
							[26, 26],
							[-22, 30],
							[2, 34],
							[-2, -12],
							[16, -44]
						].map(([dx, dy], i) => [
							`bug${i}`,
							counter(645 + dx!, 120 + dy!, { r: 6, tone: 'result' })
						])
					),
					dishl: text(645, 210, '1 thousand', { size: 17 }),
					rule: text(645, 260, 'growth rate = current amount', {
						size: 18,
						tone: 'accent',
						w: 270
					}),
					q: text(645, 320, 'after 1 hour = ?', { size: 24, tone: 'unknown' })
				}
			}
		},
		{
			short: 'A slope everywhere',
			chapter: 'explore',
			title: 'Draw the rule as arrows',
			body: [
				'The rule says: the slope $\\frac{dy}{dx}$ equals y. An equation about a slope like this is called a <b>differential equation</b>.',
				'It does not tell us the curve, but it tells us the slope <b>at every point</b>. Draw a short arrow with that slope at each point: flat where y = 0, slope 1 where y = 1, slope 2 where y = 2. This picture is a <b>slope field</b>.'
			],
			changes: ['+ differential equation', '+ slope field arrows, row by row'],
			metrics: { point: '(0, 1)', slope: 1, y1: '?' },
			scene: {
				entities: {
					ax: bactAxes(),
					field: field(BG, grow, { highlight: rows(BG, [-1, 0, 1, 2]) }),
					start: point(S, 0, 1, { tone: 'given', r: 10, hollow: true }),
					eq: EQ,
					r2: text(505, sy(S, 2), 'y = 2: slope 2 (steep)', { size: 15, anchor: 'start' }),
					r1: text(505, sy(S, 1), 'y = 1: slope 1', { size: 15, anchor: 'start' }),
					r0: text(505, sy(S, 0), 'y = 0: flat', { size: 15, anchor: 'start', tone: 'muted' }),
					rm: text(505, sy(S, -1), 'y = −1: slope −1 (down)', { size: 15, anchor: 'start' }),
					same: text(640, 405, 'every arrow in a row is the same', {
						size: 15,
						tone: 'muted',
						w: 270
					})
				}
			}
		},
		{
			short: 'Follow the arrows',
			chapter: 'explore',
			title: 'Drop a particle and let it flow',
			body: [
				'Put a particle at the start: x = 0, y = 1. Let it drift along the arrows, always going the way the arrow under it points.',
				'It traces a curve that climbs faster and faster, exactly as the rule says. That curve is a <b>solution</b>: the answer to a differential equation is a whole curve, not one number.'
			],
			changes: ['+ particle at (0, 1)', '+ trail curve'],
			metrics: { point: '(1, 2.72)', slope: 2.72, y1: 'about 2.7' },
			interact: {
				kind: 'drag',
				handles: [
					{
						target: 'start',
						label: 'start point',
						frame: S,
						x: { key: 'x0', min: -1, max: 0, step: 0.05, value: 0 },
						y: { key: 'y0', min: -1.5, max: 3, step: 0.05, value: 1 }
					}
				]
			},
			scene: { entities: {} },
			live: (v) => flow(Number(v.x0), Number(v.y0))
		},
		{
			short: 'Start at zero',
			chapter: 'predict',
			title: 'What if there are no bacteria?',
			body: ['Drop a particle at (0, 0): zero bacteria. Which way will it go?'],
			revealBody: [
				'It moves <b>straight along the x-axis</b>. Every arrow on y = 0 is flat, so the particle never rises. Zero bacteria cannot multiply.'
			],
			changes: ['+ particle at (0, 0)', '+ flat trail along y = 0'],
			metrics: { point: '(0, 0)', slope: '?', y1: 'about 2.7' },
			predict: {
				question: 'Drop a particle at (0, 0). Which way will it go?',
				choices: [
					{ text: 'Stays flat at 0', correct: true },
					{
						text: 'Rises slowly',
						hint: 'Look at the arrows on the x-axis. What slope does y = 0 give?'
					},
					{
						text: 'Falls below 0',
						hint: 'To fall, the particle would need a downward arrow. Is there one at y = 0?'
					}
				]
			},
			scene: {
				entities: {
					ax: bactAxes(),
					field: field(BG, grow),
					trail: { ...trail(0, 1), alpha: 0.35 },
					p2: point(S, 0, 0, { tone: 'teal', r: 9, label: '?', labelPos: 'ne' }),
					eq: EQ
				}
			},
			live: ({ revealed }) =>
				revealed
					? {
							scene: {
								entities: {
									ax: bactAxes(),
									field: field(BG, grow, { highlight: rows(BG, [0]).slice(3) }),
									trail: { ...trail(0, 1), alpha: 0.35 },
									trail2: plot(S, [0, 0, 2, 0], { tone: 'teal', width: 4 }),
									p2: point(S, 1, 0, { tone: 'teal', r: 9, label: 'flat', labelPos: 'ne' }),
									eq: EQ
								}
							},
							metrics: { point: '(1, 0)', slope: 0, y1: 'about 2.7' }
						}
					: {}
		},
		{
			short: 'Small steps',
			chapter: 'technique',
			title: "Euler's method: walk the arrows in steps",
			body: [
				'To calculate, walk in straight steps. At each point, read the slope, then move along it: <b>new y = y + slope × step</b>. With steps of 0.5: 1 → 1.5 → 2.25.',
				'Straight steps cut the corner of a bending curve, so they fall a little short. Make the steps smaller and the answer climbs: 2.25, 2.441, 2.594, 2.705, 2.717. It is heading towards about <b>2.718</b>.'
			],
			callout: {
				kind: 'tip',
				text: "This is Euler's method. It is how computers solve differential equations that have no neat formula."
			},
			changes: ['+ two Euler steps', '+ step table'],
			metrics: { point: '(1, 2.25)', slope: 2.25, y1: 2.25 },
			interact: {
				kind: 'slider',
				controls: [
					{
						key: 'h',
						label: 'Step size',
						min: 0.01,
						max: 0.5,
						value: 0.5,
						step: 0.01,
						snaps: [0.01, 0.1, 0.25, 0.5]
					}
				]
			},
			scene: { entities: {} },
			live: (v) => eulerStep(Number(v.h))
		},
		{
			short: 'A family of answers',
			chapter: 'insight',
			title: 'Every start gives its own curve',
			body: [
				'Different starting points give different curves, all following the same arrows. A differential equation has a whole <b>family</b> of solutions.',
				'To pick one, you need a starting value, called an <b>initial condition</b>: here, y = 1 when x = 0. That gives the answer: after 1 hour, about <b>2.718 thousand</b> bacteria. This special number is called e, and the curve is the exponential curve.'
			],
			callout: {
				kind: 'warn',
				text: 'The rule alone does not give one answer. Always use the starting value to choose the right curve.'
			},
			changes: ['+ four more trails', '~ highlight the y(0) = 1 curve'],
			metrics: { point: '(1, 2.718)', slope: 2.718, y1: 2.718 },
			scene: {
				entities: {
					ax: bactAxes(),
					field: field(BG, grow),
					f2: family(2, 'teal', 2.5),
					f05: family(0.5, 'teal', 2.5),
					f0: family(0, 'muted', 2.5),
					fm05: family(-0.5, 'blue', 2.5),
					fm1: family(-1, 'blue', 2.5),
					trail: family(1, 'accent', 4),
					starts: plot(S, [], { tone: 'given', dots: [0, 2, 0, 0.5, 0, 0, 0, -0.5, 0, -1, 0, 1] }),
					p: point(S, 1, Math.E, { tone: 'accent', r: 9 }),
					elink: segment(sx(S, 1) + 10, sy(S, Math.E) + 6, 500, 160, {
						tone: 'accent',
						width: 1.5,
						dashed: true
					}),
					el: text(505, 160, 'y(1) ≈ 2.718 (the number e)', {
						size: 16,
						w: 270,
						anchor: 'start',
						tone: 'accent'
					}),
					eq: EQ
				}
			}
		},
		{
			short: 'Arrows set by x',
			chapter: 'derive',
			title: 'When the field is an antiderivative',
			body: [
				'Now try $\\frac{dy}{dx} = x$. The slope depends only on x, so every arrow in a column is the same. Sliding a solution up or down keeps it on the arrows.',
				'You already know how to solve this: find a function whose derivative is x. That is an antiderivative, $y = \\frac{x^2}{2} + C$. The <b>+ C</b> is exactly the family of slid-up and slid-down curves.'
			],
			changes: ['~ field dy/dx = y → dy/dx = x', '+ three parabola trails', '+ panel'],
			metrics: { point: '(0, 1)', slope: 0, y1: 1.5 },
			scene: {
				entities: {
					ax: bactAxes(),
					field: field(BG, (x) => x),
					fm1: plot(
						S,
						sample(S, (x) => (x * x) / 2 - 1, 80),
						{ tone: 'blue', width: 3 }
					),
					f0: plot(
						S,
						sample(S, (x) => (x * x) / 2, 80),
						{ tone: 'teal', width: 3 }
					),
					trail: plot(
						S,
						sample(S, (x) => (x * x) / 2 + 1, 80),
						{ tone: 'accent', width: 4 }
					),
					starts: plot(S, [], { tone: 'given', dots: [0, -1, 0, 0, 0, 1] }),
					eq: text(640, 60, '$\\dfrac{dy}{dx} = x$', { size: 28 }),
					work: panel(
						505,
						120,
						275,
						['need y with y′ = x', 'antiderivative: y = x²⁄2 + C', 'check: d/dx (x²⁄2 + C) = x ✓'],
						{ size: 15, highlight: 1 }
					),
					cl: text(640, 290, 'C = 1, 0, −1', { size: 17, tone: 'accent' })
				}
			}
		},
		{
			short: 'Cooling tea',
			chapter: 'explore',
			title: 'A field that levels off',
			body: [
				'Hot tea at 90 °C in a 20 °C room cools at a rate of 0.1 × (how much hotter it is than the room), in °C per minute: $\\frac{dT}{dt} = -0.1(T - 20)$. At the start, it cools at 7 °C per minute.',
				'Follow the arrows: the tea cools fast at first, then slower and slower, levelling off at <b>20 °C</b>. A cold drink warms up towards 20 °C too. The arrows on T = 20 are flat, so curves level off there.'
			],
			changes: ['− x-field', '+ cooling field', '+ two trails levelling at 20 °C'],
			metrics: { point: '(0, 90)', slope: '−7', y1: '–' },
			scene: {
				entities: {
					ax: axes(TF, { xstep: 5, ystep: 10, xlabel: 't (min)', ylabel: 'T (°C)' }),
					field: field(TG, (_t, T) => -0.1 * (T - 20)),
					room: line(TF, 0, 20, { dashed: true, tone: 'muted', width: 2.5 }),
					trail: plot(
						TF,
						sample(TF, (t) => 20 + 70 * Math.exp(-0.1 * t), 80),
						{
							tone: 'accent',
							width: 4
						}
					),
					drink: plot(
						TF,
						sample(TF, (t) => 20 - 15 * Math.exp(-0.1 * t), 80),
						{
							tone: 'blue',
							width: 4
						}
					),
					starts: plot(TF, [], { tone: 'given', dots: [0, 90, 0, 5] }),
					sl: text(sx(TF, 1.5), sy(TF, 96), 'slope = −0.1 × 70 = −7 °C/min', {
						size: 15,
						anchor: 'start',
						tone: 'accent'
					}),
					eq: text(640, 60, '$\\dfrac{dT}{dt} = -0.1(T - 20)$', { size: 22, w: 270 }),
					tea: text(505, 150, 'tea from 90 °C', { size: 16, anchor: 'start', tone: 'accent' }),
					cold: text(505, 185, 'cold drink from 5 °C', { size: 16, anchor: 'start', tone: 'blue' }),
					rooml: text(505, sy(TF, 20), 'room: 20 °C', { size: 16, anchor: 'start', tone: 'muted' })
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A differential equation gives the slope dy/dx at every point, not the curve itself.</li><li>Draw a short arrow of that slope at each point: a slope field.</li><li>A solution is a curve that follows the arrows; drop a particle and let it flow.</li><li>Euler\'s method: new y = y + slope × step. Smaller steps, better answers.</li><li>There is a family of solutions; a starting value (initial condition) picks one.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'You have built calculus from zooming, slopes, areas and arrows. Every rate and every total you meet from now on uses these ideas.'
			},
			changes: ['+ summary'],
			metrics: { point: '(1, 2.718)', slope: 2.718, y1: 2.718 },
			scene: {
				entities: {
					ax: bactAxes(),
					field: field(BG, grow),
					trail: trail(0, 1, 'accent', 4),
					p: point(S, 1, Math.E, { tone: 'accent', r: 9, label: '(1, 2.718)', labelPos: 'nw' }),
					eq: EQ,
					euler: eulerTable(520, 150)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'$\\frac{dy}{dx} = x + y$. Take one Euler step of size 0.5 from (0, 1). What is the new y?',
			answer: 1.5,
			explain: 'The slope at (0, 1) is $0 + 1 = 1$. New y $= 1 + 1 \\times 0.5 = 1.5$.'
		},
		{
			kind: 'choice',
			question: 'Which curve follows the arrows of the slope field $\\frac{dy}{dx} = 2x$?',
			choices: [
				{ text: '$y = 2x^2$' },
				{ text: '$y = x^2 + 3$', correct: true },
				{ text: '$y = 2$' }
			],
			explain:
				'$y = x^2 + 3$ has slope $2x$ everywhere, so it follows the arrows. $y = 2x^2$ has slope $4x$, and $y = 2$ is flat.'
		}
	]
};

export default lesson;
