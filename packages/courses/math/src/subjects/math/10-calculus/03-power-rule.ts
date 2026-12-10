import type { Entity, Tone } from '@dfs/engine';
import { iso, isoBox, isoCube, type IsoFrame } from '@dfs/kit-iso-3d';
import {
	axes,
	card,
	formatNumber,
	line,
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
 * Storyboard: curriculum/10-calculus/03-power-rule.md
 * Graph on the left (frame A), shape pictures on the right. The curve keeps
 * the id `curve` (x³ → x² → x³), and the cube keeps the id `cube` so it
 * slides left when it starts to grow. The growing cube is built from
 * isoBoxes placed at offsets: 3 slabs, 3 rods and 1 tiny corner cube.
 */

type Entities = Record<string, Entity>;

const A: Frame = { x: 50, y: 50, w: 300, h: 360, xmin: -3, xmax: 3, ymin: -8, ymax: 10 };
const cube3 = (x: number) => x ** 3;
const sq = (x: number) => x * x;

/** The curve with its name in a clear spot (the curve's own end label would leave the stage). */
const graphOf = (fn: (x: number) => number, label: string): Entities => ({
	ax: axes(A, { xstep: 1, ystep: 2 }),
	curve: plot(A, sample(A, fn, 120), { tone: 'result' }),
	curveL: text(120, 100, label, { size: 16, tone: 'result', w: 80 })
});

/** P on the curve with its tangent. */
const tangentAt = (x: number, y: number, m: number, tone: Tone = 'accent'): Entities => ({
	tan: line(A, m, y - m * x, { tone, width: 3 }),
	P: point(A, x, y, { tone: 'blue', r: 8, label: 'P', labelPos: 'nw' })
});

/** Growing square: side 3 (40 px per unit) plus h on two sides. */
function square(h: number, labels = true): Entities {
	const u = 40;
	const x0 = 470;
	const y0 = 280;
	const s = 3 * u;
	const g = h * u;
	const out: Entities = {
		sqX: rect(x0, y0, s, s, { tone: 'blue', label: '$x^2$' }),
		sqR: rect(x0 + s, y0, g, s, { tone: 'accent', fill: 0.6 }),
		sqT: rect(x0, y0 - g, s, g, { tone: 'accent', fill: 0.6 }),
		sqC: rect(x0 + s, y0 - g, g, g, { tone: 'error', fill: 0.7 })
	};
	if (labels)
		Object.assign(out, {
			sqB: text(x0 + s / 2, y0 + s + 16, 'x', { size: 17 }),
			sqL: text(x0 - 16, y0 + s / 2, 'x', { size: 17 }),
			sqRL: text(x0 + s + g + 10, y0 + s / 2, 'x by h', {
				size: 16,
				tone: 'accent',
				anchor: 'start'
			}),
			sqTL: text(x0 + s / 2, y0 - g - 16, 'x by h', { size: 16, tone: 'accent' }),
			sqCL: text(x0 + s + g + 10, y0 - g - 16, 'h by h', {
				size: 16,
				tone: 'error',
				anchor: 'start'
			})
		});
	return out;
}

/** An isoBox w × d × ht whose floor corner sits at (a, b, c) of frame f. */
function boxAt(
	f: IsoFrame,
	a: number,
	b: number,
	c: number,
	w: number,
	d: number,
	ht: number,
	tone: Tone
) {
	const [ox, oy] = iso(f, a, b, c);
	return isoBox({ ox, oy, s: f.s }, w, d, ht, { tone });
}

/**
 * Cube of edge X grown by h: 3 slabs, 3 rods, 1 tiny cube, painted back to
 * front. The new pieces are pulled out by `e` (an exploded view), so the
 * blue cube still shows between them.
 */
function grownCube(f: IsoFrame, X: number, h: number, e = 0.45): Entities {
	const o = X + e;
	return {
		cube: isoCube(f, X, { tone: 'blue' }),
		slabX: boxAt(f, o, 0, 0, h, X, X, 'accent'),
		slabY: boxAt(f, 0, o, 0, X, h, X, 'accent'),
		slabZ: boxAt(f, 0, 0, o, X, X, h, 'accent'),
		rodZ: boxAt(f, o, o, 0, h, h, X, 'error'),
		rodY: boxAt(f, o, 0, o, h, X, h, 'error'),
		rodX: boxAt(f, 0, o, o, X, h, h, 'error'),
		tiny: boxAt(f, o, o, o, h, h, h, 'unknown')
	};
}

const SLOPES = [
	['x', '−2', '−1', '0', '1', '2', '3'],
	['slope', '−4', '−2', '0', '2', '4', '6']
];
const S: Frame = { x: 430, y: 170, w: 320, h: 220, xmin: -3, xmax: 3, ymin: -6, ymax: 6 };

/** A stretched/added/shifted mini graph for step 7. */
const MA: Frame = { x: 50, y: 80, w: 210, h: 240, xmin: 0, xmax: 2.6, ymin: 0, ymax: 16 };
const MB: Frame = { ...MA, x: 305, ymax: 12 };
const MC: Frame = { ...MA, x: 560, ymax: 14 };

/** Rise/run triangle on frame f from (x, y) with run 1 and the given rise. */
const tri = (id: string, f: Frame, x: number, y: number, rise: number, tone: Tone): Entities => ({
	[`${id}r`]: segment(sx(f, x), sy(f, y), sx(f, x + 1), sy(f, y), { tone, width: 2.5 }),
	[`${id}u`]: segment(sx(f, x + 1), sy(f, y), sx(f, x + 1), sy(f, y + rise), { tone, width: 2.5 }),
	[`${id}t`]: segment(sx(f, x), sy(f, y), sx(f, x + 1), sy(f, y + rise), {
		tone,
		width: 2,
		dashed: true
	})
});

const ISO4: IsoFrame = { ox: 590, oy: 170, s: 50 };
const ISO5: IsoFrame = { ox: 190, oy: 200, s: 50 };

const choices = (revealed: boolean): Entities => ({
	c1: card(500, 345, '$3x^2$', revealed ? { tone: 'result' } : {}),
	c2: card(600, 345, '$3x^3$', revealed ? { crossed: true } : {}),
	c3: card(700, 345, '$x^2$', revealed ? { crossed: true } : {})
});

const step4 = (revealed: boolean): Entities => ({
	...graphOf(cube3, '$y = x^3$'),
	...tangentAt(2, 8, 12),
	slopeQ: text(315, 120, revealed ? 'slope = $3x^2$' : 'slope = ?', {
		size: 17,
		tone: revealed ? 'result' : 'unknown',
		anchor: 'start'
	}),
	cube: isoCube(ISO4, 2, { tone: 'blue', labels: { w: 'x', d: 'x', h: 'x' } }),
	vol: text(590, 40, 'volume $x^3$', { size: 18, tone: 'blue' }),
	...choices(revealed)
});

const lesson: LessonInput = {
	id: 'power-rule',
	title: 'The power rule and basic rules',
	summary:
		'Grow a square and a cube by a sliver, and the slope of x² and x³ falls out of the picture.',
	minutes: 10,
	level: 'advanced',
	version: 1,
	requires: ['derivative-as-slope', 'laws-of-exponents'],
	metrics: [
		{ key: 'x', label: 'x' },
		{ key: 'fx', label: 'f(x)' },
		{ key: 'dfdx', label: 'f′(x)' }
	],
	goals: [
		{ text: 'Derive the slope of x² as 2x from a growing square', step: 3 },
		{
			text: 'Derive the slope of x³ as 3x² from a growing cube, and state the power rule',
			step: 6
		},
		{ text: 'Use the constant-multiple, sum and constant rules', step: 8 }
	],
	steps: [
		{
			short: 'Too many tables',
			chapter: 'problem',
			title: 'A slope for every point at once?',
			body: [
				'Last lesson, a table of shrinking gaps gave the slope of $y = x^2$ at one point. To get another point, you need another table.',
				'What is the slope of $y = x^3$ at x = 2? Is there a rule that gives the slope at <b>every</b> point at once?'
			],
			changes: ['+ graph of y = x³', '+ tangent at x = 2 with slope ?', '+ faded table stack'],
			metrics: { x: 2, fx: 'x³', dfdx: '?' },
			scene: {
				entities: {
					...graphOf(cube3, '$y = x^3$'),
					...tangentAt(2, 8, 12, 'unknown'),
					slopeQ: text(315, 120, 'slope = ?', { size: 17, tone: 'unknown', anchor: 'start' }),
					...Object.fromEntries(
						[1, 2, 3].map((a, i) => [
							`t${a}`,
							{
								...table(
									410 + (i % 2) * 184,
									30 + i * 120,
									[
										['h', `slope at x = ${a}`],
										['1', String(2 * a + 1)],
										['0.1', formatNumber(2 * a + 0.1)],
										['0.01', formatNumber(2 * a + 0.01)]
									],
									{ colW: [56, 130], rowH: 28, size: 15 }
								),
								alpha: 0.35 + i * 0.2
							}
						])
					),
					stackL: text(692, 80, 'one table per point', { size: 15, tone: 'muted' })
				}
			}
		},
		{
			short: 'A pattern',
			chapter: 'explore',
			title: 'The slopes of x² make a pattern',
			body: [
				'Collect the slopes of $y = x^2$ that you found by dragging the tangent: −4, −2, 0, 2, 4, 6.',
				'Every slope is <b>double the x-value</b>. Plot them, and they form the line y = 2x. This new graph, the slope at every x, is called the <b>derivative</b> of x².'
			],
			changes: ['~ graph y = x³ → y = x²', '+ slope table', '+ slope graph'],
			metrics: { x: 3, fx: 'x²', dfdx: 6 },
			scene: {
				entities: {
					...graphOf(sq, '$y = x^2$'),
					...tangentAt(3, 9, 6),
					slopes: table(400, 40, SLOPES, {
						colW: [70, 50, 50, 50, 50, 50, 50],
						rowH: 38,
						size: 16
					}),
					sAx: axes(S, { xstep: 1, ystep: 2 }),
					sLine: plot(S, [-3, -6, 3, 6], {
						tone: 'accent',
						dashed: true,
						width: 2.5,
						dots: [-2, -4, -1, -2, 0, 0, 1, 2, 2, 4, 3, 6],
						label: '$y = 2x$'
					}),
					sT: text(440, 150, 'slope at each x', { size: 15, tone: 'muted', anchor: 'start' })
				}
			}
		},
		{
			short: 'Grow a square',
			chapter: 'derive',
			title: 'Why the slope of x² is 2x',
			body: [
				'Think of x² as the area of a square with side x. Make the side a tiny bit longer, by h. The area grows by <b>two thin strips</b> (each x by h) and one tiny corner (h by h).',
				'Growth ÷ h $= \\dfrac{2xh + h^2}{h} = 2x + h$. As h shrinks to 0, the corner vanishes and the slope is exactly $2x$.'
			],
			callout: {
				kind: 'insight',
				text: 'The two strips are the "2" in 2x. The corner is too small to matter.'
			},
			changes: ['+ growing square with two strips and a corner', '+ derivation panel'],
			metrics: { x: 3, fx: 'x²', dfdx: '2x' },
			interact: {
				kind: 'slider',
				controls: [{ key: 'h', label: 'h', min: 0.01, max: 1, step: 0.01, value: 1 }]
			},
			scene: { entities: {} },
			live: (v) => {
				const h = Number(v.h);
				return {
					scene: {
						entities: {
							...graphOf(sq, '$y = x^2$'),
							...tangentAt(3, 9, 6),
							...square(h),
							work: panel(
								400,
								30,
								380,
								[
									'new area $= x^2 + 2xh + h^2$',
									'growth $= 2xh + h^2$',
									'growth ÷ h $= 2x + h$',
									'$h \\to 0$: slope $= 2x$',
									`at x = 3, h = ${formatNumber(h)}: growth ÷ h = ${formatNumber(6 + h)}`
								],
								{ size: 17, lineH: 28, highlight: 4 }
							)
						}
					},
					metrics: { x: 3, fx: 'x²', dfdx: '2x' }
				};
			}
		},
		{
			short: 'Guess for a cube',
			chapter: 'predict',
			title: 'What is the slope of x³?',
			body: [
				'Now x³ is the volume of a cube with edge x. If the edge grows by a tiny h, how fast does the volume grow?'
			],
			revealBody: ['<b>3x²</b>. Watch the cube grow in the next step to see why.'],
			changes: ['− square', '+ cube'],
			metrics: { x: 2, fx: 'x³', dfdx: '?' },
			predict: {
				question: 'The slope of $y = x^3$ is…',
				choices: [
					{ text: '$3x^2$', correct: true },
					{
						text: '$3x^3$',
						hint: 'The growth comes from thin slabs stuck on the faces. Each slab is x by x by h, not x by x by x.'
					},
					{
						text: '$x^2$',
						hint: 'How many faces does the cube grow out of when the edge gets longer? Count the slabs in the next step.'
					}
				]
			},
			scene: { entities: step4(false) },
			live: ({ revealed }) =>
				revealed
					? { scene: { entities: step4(true) }, metrics: { x: 2, fx: 'x³', dfdx: '3x²' } }
					: {}
		},
		{
			short: 'Grow a cube',
			chapter: 'derive',
			title: 'Three slabs: why it is 3x²',
			body: [
				'When the edge grows by h, the cube gains <b>three slabs</b> (each x × x × h), three thin rods (x × h × h), and one tiny cube (h × h × h).',
				'Growth ÷ h $= 3x^2 + 3xh + h^2$. As h → 0, the rods and tiny cube vanish, leaving $3x^2$. At x = 2: 3 × 4 = <b>12</b>, and the table of shrinking gaps agrees: 12.61, 12.06, 12.006.'
			],
			changes: ['+ 3 slabs, 3 rods, 1 tiny cube', '+ panel', '+ check table at x = 2'],
			metrics: { x: 2, fx: 'x³', dfdx: 12 },
			scene: {
				entities: {
					...grownCube(ISO5, 2, 0.35),
					k1: text(40, 360, '3 slabs: x × x × h', { size: 16, tone: 'accent', anchor: 'start' }),
					k2: text(40, 386, '3 rods: x × h × h', { size: 16, tone: 'error', anchor: 'start' }),
					k3: text(40, 412, '1 tiny cube: h × h × h', {
						size: 16,
						tone: 'unknown',
						anchor: 'start'
					}),
					work: panel(
						400,
						30,
						380,
						[
							'growth $= 3x^2h + 3xh^2 + h^3$',
							'growth ÷ h $= 3x^2 + 3xh + h^2$',
							'$h \\to 0$: slope $= 3x^2$'
						],
						{ size: 18, highlight: 2 }
					),
					check: table(
						460,
						175,
						[
							['h', 'growth ÷ h at x = 2'],
							['0.1', '12.61'],
							['0.01', '12.0601'],
							['0.001', '12.006001']
						],
						{ colW: [90, 180], rowH: 36, size: 16 }
					),
					twelve: text(595, 350, 'at x = 2: 3 × 4 = 12', { size: 20, tone: 'result' })
				}
			}
		},
		{
			short: 'The pattern',
			chapter: 'insight',
			title: 'The power rule',
			body: [
				'Line up the results. A flat line (x⁰ = 1) has slope 0. The line y = x has slope 1. Then 2x, then 3x². Each time, the power <b>comes down in front</b> and the power <b>drops by one</b>.',
				'This is the <b>power rule</b>: the derivative of $x^n$ is $nx^{n-1}$. It also works for negative and fractional powers. Check $\\frac{1}{x} = x^{-1}$ at x = 2: the rule gives $-x^{-2} = -0.25$, and a table of shrinking gaps gives −0.24988.'
			],
			callout: {
				kind: 'concept',
				text: '$\\dfrac{d}{dx}x^n = nx^{n-1}$. Here $\\frac{d}{dx}$ means "the derivative of".'
			},
			changes: ['− cube', '+ power rule table', '+ two check rows'],
			metrics: { x: 2, fx: 'xⁿ', dfdx: 'nxⁿ⁻¹' },
			scene: {
				entities: {
					rule: table(
						135,
						30,
						[
							['$f(x)$', '$x^0 = 1$', '$x^1$', '$x^2$', '$x^3$', '$x^n$'],
							["$f'(x)$", '$0$', '$1$', '$2x$', '$3x^2$', '$nx^{n-1}$']
						],
						{ colW: [90, 100, 80, 80, 80, 100], rowH: 44, size: 20, highlightCol: 5 }
					),
					down: text(400, 145, 'the power comes down in front, and the power drops by one', {
						size: 17,
						tone: 'accent',
						w: 560
					}),
					ex: text(620, 220, '$x^3 \\to 3x^2$', {
						size: 26,
						w: 200
					}),
					fAx: axes(
						{ x: 70, y: 180, w: 180, h: 90, xmin: -2, xmax: 2, ymin: -2, ymax: 2 },
						{
							xstep: 1,
							ystep: 1,
							grid: false
						}
					),
					fL: line({ x: 70, y: 180, w: 180, h: 90, xmin: -2, xmax: 2, ymin: -2, ymax: 2 }, 0, 1, {
						tone: 'blue'
					}),
					fC: text(160, 290, 'y = 1: slope 0', { size: 16, tone: 'blue' }),
					gAx: axes(
						{ x: 310, y: 180, w: 180, h: 90, xmin: -2, xmax: 2, ymin: -2, ymax: 2 },
						{
							xstep: 1,
							ystep: 1,
							grid: false
						}
					),
					gL: line({ x: 310, y: 180, w: 180, h: 90, xmin: -2, xmax: 2, ymin: -2, ymax: 2 }, 1, 0, {
						tone: 'blue'
					}),
					gC: text(400, 290, 'y = x: slope 1', { size: 16, tone: 'blue' }),
					checks: panel(
						60,
						312,
						680,
						[
							'$x^{-1} = \\frac{1}{x} \\to -x^{-2}$; at $x = 2$: $-0.25$ (table: $-0.24988$)',
							'$x^{\\frac12} = \\sqrt{x} \\to \\frac12 x^{-\\frac12}$; at $x = 4$: $0.25$ (table: $0.24998$)'
						],
						{ size: 18, lineH: 30 }
					)
				}
			}
		},
		{
			short: 'Stretch, add, shift',
			chapter: 'derive',
			title: 'Three more rules from the graph',
			body: [
				'<b>Stretch:</b> 5x² is x² stretched up by 5. Every rise is 5 times bigger, the runs stay the same, so slopes are 5 times bigger: $10x$. <b>Add:</b> the rise of x² + x³ is the rise of x² plus the rise of x³, so its slope is $2x + 3x^2$.',
				'<b>Shift:</b> x² + 7 is x² slid up by 7. Sliding does not tilt anything, so the slope is unchanged. A constant on its own, like 7, is a flat line: slope 0.'
			],
			changes: ['− table', '+ three mini graphs: stretch, add, shift'],
			metrics: { x: 1, fx: '5x²', dfdx: '10x' },
			scene: {
				entities: {
					aT: text(155, 40, 'Stretch: $5x^2$', { size: 18, w: 200 }),
					aAx: axes(MA, { xstep: 1, ystep: 4, grid: false }),
					aC1: plot(MA, sample(MA, sq, 60), { tone: 'blue', width: 2.5 }),
					aC2: plot(
						MA,
						sample(MA, (x) => 5 * x * x, 60),
						{ tone: 'accent', width: 2.5 }
					),
					...tri('aT1', MA, 1, 1, 2, 'blue'),
					...tri('aT2', MA, 1, 5, 10, 'accent'),
					aL: text(155, 365, 'rise 2 and rise 10, run 1', { size: 15, bold: false, w: 210 }),
					aR: text(155, 398, 'slope $10x$', { size: 18, tone: 'accent', w: 200 }),

					bT: text(410, 40, 'Add: $x^2 + x^3$', { size: 18, w: 200 }),
					bAx: axes(MB, { xstep: 1, ystep: 4, grid: false }),
					bC1: plot(MB, sample(MB, sq, 60), { tone: 'blue', width: 2.5 }),
					bC2: plot(MB, sample(MB, cube3, 60), { tone: 'teal', width: 2.5 }),
					bC3: plot(
						MB,
						sample(MB, (x) => x * x + x ** 3, 60),
						{ tone: 'accent', width: 2.5 }
					),
					...tri('bT1', MB, 1, 2, 5, 'accent'),
					bL: text(410, 365, 'rises add: 2 + 3 = 5', { size: 15, bold: false, w: 210 }),
					bR: text(410, 398, 'slope $2x + 3x^2$', { size: 18, tone: 'accent', w: 200 }),

					cT: text(665, 40, 'Shift: $x^2 + 7$', { size: 18, w: 200 }),
					cAx: axes(MC, { xstep: 1, ystep: 4, grid: false }),
					cC1: plot(MC, sample(MC, sq, 60), { tone: 'blue', width: 2.5 }),
					cC2: plot(
						MC,
						sample(MC, (x) => x * x + 7, 60),
						{ tone: 'accent', width: 2.5 }
					),
					cTan1: plot(MC, [0.5, 0, 1.8, 2.6], { tone: 'blue', width: 2, dashed: true }),
					cTan2: plot(MC, [0.3, 6.6, 1.7, 9.4], { tone: 'accent', width: 2, dashed: true }),
					cUp: segment(sx(MC, 2), sy(MC, 4), sx(MC, 2), sy(MC, 11), {
						tone: 'muted',
						width: 2.5,
						arrow: 'end'
					}),
					cUpL: text(sx(MC, 2) + 8, sy(MC, 7.5), 'up 7', {
						size: 15,
						tone: 'muted',
						anchor: 'start'
					}),
					cL: text(665, 365, 'parallel tangents at x = 1', { size: 15, bold: false, w: 210 }),
					cR: text(665, 398, 'slope still $2x$', { size: 18, tone: 'accent', w: 200 })
				}
			}
		},
		{
			short: 'Put it together',
			chapter: 'technique',
			title: 'Differentiate a whole expression',
			body: [
				'To differentiate (find the derivative of) $y = 4x^3 - 5x^2 + 7$, take each term on its own. $4x^3$ gives $12x^2$, $-5x^2$ gives $-10x$, and the 7 gives 0.',
				'So $\\frac{dy}{dx} = 12x^2 - 10x$. At x = 2, the slope is 48 − 20 = <b>28</b>.'
			],
			callout: {
				kind: 'warn',
				text: 'Two moves, both needed: bring the power down in front, then lower the power by one. The derivative of x³ is 3x², not 3x³ and not x².'
			},
			changes: ['− mini graphs', '+ worked panel', '+ graph with tangent at x = 2'],
			metrics: { x: 2, fx: '4x³ − 5x² + 7', dfdx: 28 },
			scene: {
				entities: (() => {
					const E: Frame = { x: 50, y: 40, w: 330, h: 340, xmin: -1, xmax: 3, ymin: -5, ymax: 40 };
					return {
						eAx: axes(E, { xstep: 1, ystep: 5 }),
						eC: plot(
							E,
							sample(E, (x) => 4 * x ** 3 - 5 * x * x + 7, 120),
							{ tone: 'result' }
						),
						eTan: line(E, 28, -37, { tone: 'accent', width: 3 }),
						eP: point(E, 2, 19, { tone: 'blue', r: 8, label: '(2, 19)', labelPos: 'nw' }),
						work: panel(
							410,
							40,
							370,
							[
								'$y = 4x^3 - 5x^2 + 7$',
								'$4x^3 \\to 4 \\times 3x^2 = 12x^2$',
								'$-5x^2 \\to -5 \\times 2x = -10x$',
								'$+7 \\to 0$',
								'$\\frac{dy}{dx} = 12x^2 - 10x$',
								'at $x = 2$: $48 - 20 = 28$'
							],
							{ size: 18, highlight: 5 }
						)
					};
				})()
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>The derivative of x² is 2x: a growing square gains two strips.</li><li>The derivative of x³ is 3x²: a growing cube gains three slabs.</li><li>Power rule: the derivative of xⁿ is nxⁿ⁻¹, for any power n.</li><li>Constant multiple: the derivative of 5x² is 5 × 2x. Sum: differentiate term by term.</li><li>A constant on its own has derivative 0.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: products, quotients and functions inside functions, with a growing rectangle and linked gears.'
			},
			changes: ['+ summary'],
			metrics: { x: 2, fx: 'xⁿ', dfdx: 'nxⁿ⁻¹' },
			scene: {
				entities: {
					sqX: rect(70, 180, 120, 120, { tone: 'blue', label: '$x^2$' }),
					sqR: rect(190, 180, 20, 120, { tone: 'accent', fill: 0.6 }),
					sqT: rect(70, 160, 120, 20, { tone: 'accent', fill: 0.6 }),
					sqC: rect(190, 160, 20, 20, { tone: 'error', fill: 0.7 }),
					sqCap: text(140, 340, 'two strips: $2x$', { size: 18, w: 200 }),
					rule: panel(290, 195, 220, ['$\\dfrac{d}{dx}x^n = nx^{n-1}$'], { size: 26, lineH: 50 }),
					...grownCube({ ox: 640, oy: 205, s: 40 }, 2, 0.35),
					cubeCap: text(640, 350, 'three slabs: $3x^2$', { size: 18, w: 220 })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question: '$y = 4x^3 - 5x + 7$. What is the slope $\\frac{dy}{dx}$ at $x = 2$?',
			answer: 43,
			explain:
				'Term by term: $\\frac{dy}{dx} = 12x^2 - 5$ (the 7 gives 0). At $x = 2$: $48 - 5 = 43$.'
		},
		{
			kind: 'choice',
			question:
				'Using the power rule, what is the derivative of $x^{-1}$ (that is, $\\frac{1}{x}$)?',
			choices: [{ text: '$x^{-2}$' }, { text: '$-x^{-2}$', correct: true }, { text: '$-1$' }],
			explain:
				'Bring the power down and subtract 1: $-1 \\times x^{-1-1} = -x^{-2} = -\\frac{1}{x^2}$.'
		}
	]
};

export default lesson;
