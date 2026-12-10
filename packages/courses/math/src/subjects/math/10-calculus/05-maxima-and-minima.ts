import type { Entity, Tone } from '@dfs/engine';
import {
	axes,
	counter,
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
 * Storyboard: curriculum/10-calculus/05-maxima-and-minima.md
 * The garden (20 px per m, corner at (60, 50)) sits top-left and the area
 * graph on the right. The garden keeps the id `garden`, the curve `curve`,
 * the riding dot `pt` and its tangent `tan`, so they slide and turn between
 * steps. Tangents are short segments coloured by the sign of the slope.
 */

type Entities = Record<string, Entity>;

/** Area graph: width 0–10 m, area 0–30 m². */
const G: Frame = { x: 430, y: 50, w: 330, h: 330, xmin: 0, xmax: 10, ymin: 0, ymax: 30 };
/** Step 5: the little valley y = (x − 5)². */
const V: Frame = { x: 80, y: 258, w: 270, h: 140, xmin: 2, xmax: 8, ymin: 0, ymax: 9 };
/** Steps 6–7: the cubics. */
const C: Frame = { x: 70, y: 40, w: 340, h: 370, xmin: -3, xmax: 3, ymin: -20, ymax: 20 };
/** Step 8: the thrown ball, t in s and h in m. */
const B: Frame = { x: 150, y: 50, w: 270, h: 330, xmin: 0, xmax: 4, ymin: 0, ymax: 25 };
/** Step 9: the garden hill again, moved to the left. */
const G9: Frame = { ...G, x: 70 };

const SCALE = 20;
const GX = 60;
const GY = 50;

const area = (x: number) => 10 * x - x * x;
const fmt = (v: number) => {
	const r = Math.round(v * 100) / 100;
	return String(r === 0 ? 0 : r).replace('-', '−');
};

/** Tone of a tangent: orange going up, red going down, grey flat. */
const slopeTone = (m: number): Tone => (Math.abs(m) < 1e-9 ? 'muted' : m > 0 ? 'accent' : 'error');

/** A short tangent at (x, y) with slope m on frame f, `half` graph units each way. */
function tangent(f: Frame, x: number, y: number, m: number, half: number, tone?: Tone) {
	return segment(sx(f, x - half), sy(f, y - m * half), sx(f, x + half), sy(f, y + m * half), {
		tone: tone ?? slopeTone(m),
		width: 4
	});
}

/** The garden of width x m (length 10 − x m) with its area underneath. */
function garden(x: number): Entities {
	const w = x * SCALE;
	const h = (10 - x) * SCALE;
	return {
		garden: rect(GX, GY, w, h, {
			tone: 'result',
			fill: 0.35,
			sideLabels: [`${fmt(x)} m`, `${fmt(10 - x)} m`, '', '']
		}),
		area: text(GX, GY + h + 26, `area = ${fmt(area(x))} m²`, {
			size: 18,
			anchor: 'start',
			tone: 'result'
		})
	};
}

const hillAxes = (f: Frame = G) =>
	axes(f, { xstep: 1, ystep: 5, xlabel: 'width x (m)', ylabel: 'area A (m²)' });

const hill = (f: Frame = G) => plot(f, sample(f, area, 80), { tone: 'blue' });

/** Step 2: width x, with dots left by the whole-number widths tried so far. */
function tryWidth(x: number) {
	const tried: number[] = [];
	for (let k = 0; k <= x + 1e-9; k++) tried.push(k, area(k));
	return {
		scene: {
			entities: {
				...garden(x),
				ax: hillAxes(),
				curve: hill(),
				tried: plot(G, [], { tone: 'muted', dots: tried }),
				pt: point(G, x, area(x), { tone: 'accent', r: 9 }),
				work: panel(
					30,
					300,
					340,
					['2x + 2 × length = 20', 'length = 10 − x', 'A = x(10 − x) = 10x − x²'],
					{
						size: 17
					}
				)
			}
		},
		metrics: { x: `${fmt(x)} m`, value: `${fmt(area(x))} m²`, slope: '?' }
	};
}

/** The hill, its riding dot and tangent at width x. */
const onHill = (x: number, f: Frame = G): Entities => ({
	ax: hillAxes(f),
	curve: hill(f),
	tan: tangent(f, x, area(x), 10 - 2 * x, 1.6),
	pt: point(f, x, area(x), { tone: 'accent', r: 9 })
});

const lesson: LessonInput = {
	id: 'maxima-and-minima',
	title: 'Peaks, valleys and optimisation',
	summary:
		'At the very top of a hill the ground is flat. Use that to find the biggest garden a fence can hold.',
	minutes: 10,
	level: 'advanced',
	version: 1,
	requires: ['power-rule'],
	metrics: [
		{ key: 'x', label: 'Width x' },
		{ key: 'value', label: 'Area' },
		{ key: 'slope', label: 'Slope' }
	],
	goals: [
		{ text: 'See that the tangent is flat (slope 0) at a peak or valley', step: 3 },
		{ text: 'Find a maximum or minimum by solving f′(x) = 0 and checking signs', step: 5 },
		{ text: 'Solve a real optimisation problem from start to finish', step: 8 }
	],
	steps: [
		{
			short: 'The fence',
			chapter: 'problem',
			title: 'What shape holds the most garden?',
			body: [
				'You have 20 m of fence to make a rectangular garden. A long thin garden, 2 m by 8 m, uses all 20 m and holds 16 m².',
				'Can a different shape hold more? Which rectangle gives the <b>biggest</b> area?'
			],
			changes: ['+ fence roll', '+ 2 m × 8 m garden', '+ biggest area ?'],
			metrics: { x: '2 m', value: '16 m²', slope: '?' },
			scene: {
				entities: {
					roll: counter(560, 150, { style: 'coin', r: 34, tone: 'given', label: 'fence: 20 m' }),
					...garden(2),
					q: text(560, 270, 'biggest area = ?', { size: 28, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Try every shape',
			chapter: 'explore',
			title: 'Area as a function of the width',
			body: [
				'If the width is x, the two widths use 2x metres, so the two lengths share the rest: each length is 10 − x. The area is $A = x(10 - x) = 10x - x^2$.',
				'Try widths from 0 to 10. The area rises, then falls: the graph is a <b>hill</b>. The best garden is at the top.'
			],
			changes: ['+ resizable garden', '+ area formula', '+ area graph'],
			metrics: { x: '2 m', value: '16 m²', slope: '?' },
			interact: {
				kind: 'slider',
				controls: [{ key: 'x', label: 'Width x (m)', min: 0, max: 10, step: 0.5, value: 2 }]
			},
			scene: { entities: {} },
			live: (v) => tryWidth(Number(v.x))
		},
		{
			short: 'Flat at the top',
			chapter: 'predict',
			title: 'What is the slope at the very top?',
			body: [
				'Think of walking over the hill. On the way up, the ground slopes up. On the way down, it slopes down. What is the slope exactly at the top?'
			],
			revealBody: [
				'The slope is <b>0</b>. Between going up and going down, a smooth curve must pass through flat. The tangent at the top is horizontal.'
			],
			changes: ['+ tangent line on the dot', '~ tangent turns grey and flat at x = 5'],
			metrics: { x: '3 m', value: '21 m²', slope: '?' },
			predict: {
				question: 'What is the slope exactly at the top?',
				choices: [
					{ text: '0, it is flat', correct: true },
					{
						text: 'The biggest slope',
						hint: 'Imagine standing at the summit. Is the ground under your feet steep?'
					},
					{
						text: 'It has no slope',
						hint: 'The curve is smooth there, so it has a tangent. Look at which way it points.'
					}
				]
			},
			scene: {
				entities: {
					...garden(3),
					...onHill(3),
					top: text(sx(G, 5), sy(G, 25) - 30, 'slope at the top = ?', {
						size: 18,
						tone: 'unknown'
					})
				}
			},
			live: ({ revealed }) =>
				revealed
					? {
							scene: {
								entities: {
									...garden(5),
									...onHill(5),
									top: text(sx(G, 5), sy(G, 25) - 30, 'slope at the top = 0', {
										size: 18,
										tone: 'result'
									})
								}
							},
							metrics: { x: '5 m', value: '25 m²', slope: 0 }
						}
					: {}
		},
		{
			short: 'Find the top',
			chapter: 'derive',
			title: 'Solve slope = 0',
			body: [
				"The top is where the slope is 0. By the power rule, $A' = 10 - 2x$. Set it to 0: $10 - 2x = 0$, so $x = 5$.",
				'Width 5 m and length 10 − 5 = 5 m. The best garden is a <b>5 m × 5 m square</b>, holding 25 m².'
			],
			changes: ['+ derivative panel', '~ garden → 5 × 5 square'],
			metrics: { x: '5 m', value: '25 m²', slope: 0 },
			scene: {
				entities: {
					...garden(5),
					...onHill(5),
					work: panel(
						30,
						200,
						360,
						[
							'A = 10x − x²',
							'A′ = 10 − 2x',
							'top: A′ = 0',
							'10 − 2x = 0 → x = 5',
							'length = 10 − 5 = 5',
							'A = 5 × 5 = 25 m²'
						],
						{ size: 17, highlight: 3 }
					)
				}
			}
		},
		{
			short: 'Peak or valley?',
			chapter: 'insight',
			title: 'Check the signs on each side',
			body: [
				"A flat point could be a peak or a valley. Check the slope a little before and a little after. Here $A'(4) = 2$ (going up) and $A'(6) = -2$ (going down). Up, flat, down: a <b>maximum</b> (a peak).",
				'For a valley it is the other way round: down, flat, up: a <b>minimum</b>. Points where the slope is 0 are called <b>stationary points</b>.'
			],
			callout: {
				kind: 'tip',
				text: 'Another check: find the slope of the slope, f″(x). If it is negative, the slope is falling, so it is a peak. Here A″ = −2.'
			},
			changes: ['+ sign table', '+ valley mini graph'],
			metrics: { x: '5 m', value: '25 m²', slope: 0 },
			scene: {
				entities: {
					...onHill(5),
					signs: table(
						40,
						50,
						[
							['x', '4', '5', '6'],
							['A′', '+2', '0', '−2'],
							['', '↗', '→', '↘']
						],
						{ colW: [80, 80, 80, 80], rowH: 36, size: 18 }
					),
					maxl: text(200, 190, 'up, flat, down: maximum', { size: 16, tone: 'accent' }),
					vax: axes(V, { xstep: 1, ystep: 3, grid: false }),
					valley: plot(
						V,
						sample(V, (x) => (x - 5) ** 2, 60),
						{ tone: 'teal' }
					),
					vtan: tangent(V, 5, 0, 0, 0.9),
					vs4: text(sx(V, 4), sy(V, 7), '−', { size: 20, tone: 'error' }),
					vs5: text(sx(V, 5), sy(V, 7), '0', { size: 20, tone: 'muted' }),
					vs6: text(sx(V, 6), sy(V, 7), '+', { size: 20, tone: 'accent' }),
					va4: text(sx(V, 4), sy(V, 4.4), '↘', { size: 20 }),
					va5: text(sx(V, 5), sy(V, 4.4), '→', { size: 20 }),
					va6: text(sx(V, 6), sy(V, 4.4), '↗', { size: 20 }),
					minl: text(215, 222, 'valley: down, flat, up: minimum', { size: 16, tone: 'teal' })
				}
			}
		},
		{
			short: 'Hills and valleys',
			chapter: 'explore',
			title: 'A curve with both',
			body: [
				'Try $y = x^3 - 3x$. Its slope is $3x^2 - 3$, which is 0 when $x^2 = 1$: at x = −1 and x = 1. Signs show a peak at (−1, 2) and a valley at (1, −2).',
				'But at x = 3 the curve reaches 18, far above the peak. The peak is only the highest point <b>nearby</b>, so it is called a <b>local maximum</b>.'
			],
			changes: ['− garden and area graph', '+ cubic with a peak and a valley'],
			metrics: { x: '−1 and 1', value: '2 and −2', slope: 0 },
			scene: {
				entities: {
					ax: axes(C, { xstep: 1, ystep: 5 }),
					curve: plot(
						C,
						sample(C, (x) => x ** 3 - 3 * x, 120),
						{ tone: 'blue' }
					),
					tan: tangent(C, -1, 2, 0, 0.7),
					tan2: tangent(C, 1, -2, 0, 0.7),
					pt: point(C, -1, 2, { tone: 'accent', r: 8, label: '(−1, 2) peak', labelPos: 'nw' }),
					pt2: point(C, 1, -2, { tone: 'teal', r: 8, label: '(1, −2) valley', labelPos: 'se' }),
					far: point(C, 3, 18, { tone: 'result', r: 8, label: '(3, 18)', labelPos: 'nw' }),
					work: panel(
						440,
						60,
						340,
						[
							'y′ = 3x² − 3',
							'3x² − 3 = 0 → x² = 1 → x = −1 or 1',
							'x = −1: y = 2 (peak)',
							'x = 1: y = −2 (valley)'
						],
						{ size: 16 }
					)
				}
			}
		},
		{
			short: 'Flat, not a top',
			chapter: 'insight',
			title: 'Slope 0 is not always a peak or valley',
			body: [
				'The slope of $y = x^3$ is $3x^2$, which is 0 at x = 0. But a little before and a little after, the slope is positive. The curve <b>pauses</b> and then keeps climbing.',
				'It is a stationary point, but neither a peak nor a valley. It is called a <b>point of inflection</b>.'
			],
			callout: {
				kind: 'warn',
				text: 'Solving f′(x) = 0 only finds candidates. Always check the signs on both sides before calling it a maximum or minimum.'
			},
			changes: ['~ cubic → y = x³', '+ sign table'],
			metrics: { x: 0, value: 0, slope: 0 },
			scene: {
				entities: {
					ax: axes(C, { xstep: 1, ystep: 5 }),
					curve: plot(
						C,
						sample(C, (x) => x ** 3, 120),
						{ tone: 'blue' }
					),
					tan: tangent(C, 0, 0, 0, 0.8),
					pt: point(C, 0, 0, { tone: 'accent', r: 8, label: '(0, 0)', labelPos: 'nw' }),
					signs: table(
						440,
						60,
						[
							['x', '−0.5', '0', '0.5'],
							['y′', '+0.75', '0', '+0.75'],
							['', '↗', '→', '↗']
						],
						{ colW: [70, 90, 80, 90], rowH: 36, size: 18 }
					),
					inflect: text(605, 200, 'up, flat, up: neither', { size: 18, tone: 'accent' })
				}
			}
		},
		{
			short: 'A thrown ball',
			chapter: 'technique',
			title: 'How high does the ball go?',
			body: [
				'A ball is thrown straight up. Its height after t seconds is $h = 20t - 5t^2$ metres. How high does it go?',
				"Differentiate: $h' = 20 - 10t$. Flat when t = 2. The slope goes from + to −, so it is a peak. Height: $h(2) = 40 - 20 =$ <b>20 m</b>."
			],
			callout: {
				kind: 'concept',
				text: 'Recipe: write the quantity as a function of one variable, differentiate, set the derivative to 0, check the signs, then answer the question asked.'
			},
			changes: ['− cubic', '+ ball graph and recipe panel'],
			metrics: { x: '2 s', value: '20 m', slope: 0 },
			scene: {
				entities: {
					ax: axes(B, { xstep: 1, ystep: 5, xlabel: 't (s)', ylabel: 'h (m)' }),
					curve: plot(
						B,
						sample(B, (t) => 20 * t - 5 * t * t, 80),
						{ tone: 'blue' }
					),
					tan: tangent(B, 2, 20, 0, 0.6),
					pt: point(B, 2, 20, { tone: 'accent', r: 8, label: '(2, 20)', labelPos: 'ne' }),
					pole: numberLine({
						x: 70,
						y: sy(B, 0),
						width: B.h,
						min: 0,
						max: 25,
						step: 5,
						vertical: true
					}),
					ball: counter(70, sy(B, 20), { style: 'marble', r: 13, tone: 'accent' }),
					link: segment(86, sy(B, 20), sx(B, 2) - 12, sy(B, 20), {
						dashed: true,
						tone: 'muted',
						width: 2
					}),
					work: panel(
						450,
						60,
						330,
						[
							'1. h = 20t − 5t²',
							'2. h′ = 20 − 10t',
							'3. 20 − 10t = 0 → t = 2',
							'4. h′(1) = 10 > 0, h′(3) = −10 < 0 → peak',
							'5. h(2) = 40 − 20 = 20 m'
						],
						{ size: 15, lineH: 34, highlight: 4 }
					)
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>At a smooth peak or valley, the tangent is flat: f′(x) = 0.</li><li>Solve f′(x) = 0 to find stationary points.</li><li>Check signs: + then − is a maximum; − then + is a minimum; same sign both sides is neither.</li><li>A local maximum is highest only nearby; the graph may go higher elsewhere.</li><li>Optimise: write a function of one variable, differentiate, set to 0, check, answer.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: flip the question. Instead of slopes, find the area under a curve using thinner and thinner rectangles.'
			},
			changes: ['+ summary'],
			metrics: { x: '5 m', value: '25 m²', slope: 0 },
			scene: {
				entities: {
					...onHill(5, G9),
					peak: text(sx(G9, 5), sy(G9, 25) - 30, '(5, 25): slope 0', {
						size: 17,
						tone: 'accent'
					}),
					work: panel(
						450,
						90,
						330,
						[
							'1. write a function of one variable',
							'2. differentiate',
							'3. set the derivative to 0',
							'4. check the signs',
							'5. answer the question asked'
						],
						{ title: 'Optimisation recipe', size: 16 }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question: 'At what value of x does $f(x) = x^2 - 6x + 10$ have its stationary point?',
			answer: 3,
			explain: 'The slope is $2x - 6$. Setting it to 0 gives $x = 3$.'
		},
		{
			kind: 'choice',
			question:
				'The slope of a curve changes from negative to positive as x passes 3. At x = 3 the curve has…',
			choices: [{ text: 'a maximum' }, { text: 'a minimum', correct: true }, { text: 'neither' }],
			explain: 'Going down, then up, is a valley: − then + is a minimum.'
		}
	]
};

export default lesson;
