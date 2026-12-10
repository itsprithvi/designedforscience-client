import type { Entity } from '@dfs/engine';
import {
	axes,
	panel,
	plot,
	polygon,
	riemann,
	riemannHeights,
	sample,
	sx,
	sy,
	table,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/10-calculus/06-integrals-and-riemann-sums.md
 * y = x² on [0, 2]. The rectangles keep the id `rects` (a riemann entity),
 * so they redraw smoothly as n changes. For lower/upper pictures, the
 * heights are the lower (left-edge) sums and the hatched `excess` band
 * reaches up to the upper (right-edge) sums. In step 6 the four excess
 * blocks are separate polygons b0…b3, so they slide right into one column.
 */

type Entities = Record<string, Entity>;

const R: Frame = { x: 90, y: 45, w: 400, h: 360, xmin: 0, xmax: 2.2, ymin: 0, ymax: 4.5 };
/** Steps 7 and 9: the same graph, smaller, bottom-left. */
const RS: Frame = { x: 70, y: 150, w: 260, h: 240, xmin: 0, xmax: 2.2, ymin: 0, ymax: 4.5 };
/** Step 8: y = x on [−1, 1]. */
const RN: Frame = { x: 90, y: 45, w: 400, h: 360, xmin: -1.2, xmax: 1.2, ymin: -1.2, ymax: 1.2 };

const f = (x: number) => x * x;

/** Exact lower (left-edge) and upper (right-edge) sums of x² on [0, 2] with n strips. */
const lowerSum = (n: number) => (8 * (n - 1) * n * (2 * n - 1)) / (6 * n ** 3);
const upperSum = (n: number) => (8 * n * (n + 1) * (2 * n + 1)) / (6 * n ** 3);

/** Round to 4 d.p., drop trailing zeros. */
const d4 = (v: number) => String(Math.round(v * 1e4) / 1e4);

const graphAxes = (F: Frame = R, grid = false) =>
	axes(F, { xstep: grid ? 1 : 0.5, ystep: 1, grid });

const curve = (F: Frame = R) => plot(F, sample(F, f, 80, 0, 2.1), { tone: 'blue' });

/** The region under y = x² from 0 to 2, as a polygon on the frame. */
const under = (F: Frame = R, fill = 0.3) =>
	polygon([...sample(F, f, 60, 0, 2), 2, 0, 0, 0], { frame: F, tone: 'blue', fill, width: 0 });

/** Lower rectangles with the hatched band up to the upper ones. */
const squeeze = (n: number, F: Frame = R) => {
	const lo = riemannHeights(f, 0, 2, n, 'left');
	const hi = riemannHeights(f, 0, 2, n, 'right');
	return riemann(F, 0, 2, lo, {
		tone: 'result',
		excess: hi.map((h, i) => h - lo[i]!),
		excessTone: 'accent'
	});
};

const ROWS: [number, string, string, string][] = [
	[4, '1.75', '3.75', '2'],
	[10, '2.28', '3.08', '0.8'],
	[100, '2.6268', '2.7068', '0.08'],
	[1000, '2.662668', '2.670668', '0.008']
];

/** The squeeze table, with rows filled up to n. */
const squeezeTable = (n: number, x: number, y: number, size = 15) =>
	table(
		x,
		y,
		[
			['n', 'lower', 'upper', 'gap'],
			...ROWS.map(([k, lo, hi, gap]) =>
				k <= n ? [String(k), lo, hi, gap] : [String(k), '', '', '']
			)
		],
		{ colW: [60, 85, 85, 60], rowH: 34, size }
	);

const INTEGRAL = '$\\displaystyle\\int_0^2 x^2\\,dx = \\frac{8}{3} \\approx 2.667$';

/** Step 5: n strips, with the table filled up to n. */
function strips(n: number) {
	const gap = upperSum(n) - lowerSum(n);
	return {
		scene: {
			entities: {
				ax: graphAxes(),
				rects: squeeze(n),
				curve: curve(),
				sums: squeezeTable(n, 510, 60),
				gap: text(655, 270, `gap = upper − lower = ${d4(gap)}`, { size: 17, tone: 'accent' }),
				nl: text(655, 310, `n = ${n} strips`, { size: 17 })
			}
		},
		metrics: { n, lower: d4(lowerSum(n)), upper: d4(upperSum(n)) }
	};
}

/** Step 6: the four excess blocks, in place or stacked in the last strip. */
function blocks(stacked: boolean): Entities {
	const out: Entities = {};
	for (let i = 0; i < 4; i++) {
		const x0 = stacked ? 1.5 : i * 0.5;
		const y0 = f(i * 0.5);
		const y1 = f((i + 1) * 0.5);
		out[`b${i}`] = polygon([x0, y1, x0 + 0.5, y1, x0 + 0.5, y0, x0, y0], {
			frame: R,
			tone: 'accent',
			fill: 0.45
		});
	}
	return out;
}

const lesson: LessonInput = {
	id: 'integrals-and-riemann-sums',
	title: 'Area under a curve with rectangles',
	summary:
		'No formula gives the area of a curved shape, so trap it between rectangles and squeeze.',
	minutes: 10,
	level: 'advanced',
	version: 1,
	requires: ['limits-and-continuity', 'perimeter-and-area'],
	metrics: [
		{ key: 'n', label: 'Rectangles' },
		{ key: 'lower', label: 'Lower sum' },
		{ key: 'upper', label: 'Upper sum' }
	],
	goals: [
		{ text: 'Estimate an area with rectangles, from above and below', step: 3 },
		{
			text: 'Watch the estimates squeeze to one number as the rectangles get thinner, and prove why',
			step: 6
		},
		{ text: 'Read the integral sign ∫ as the limit of a sum of rectangles', step: 7 }
	],
	steps: [
		{
			short: 'A curved shape',
			chapter: 'problem',
			title: 'What is the area under y = x²?',
			body: [
				'Here is the region under the curve $y = x^2$, from x = 0 to x = 2. It has a flat bottom, one straight side at x = 2, and one curved edge.',
				'There is no school formula for this shape. Counting grid squares gives a rough answer, but the curve cuts through squares. How can we find the area <b>exactly</b>?'
			],
			changes: ['+ curve y = x²', '+ shaded region', '+ area ?'],
			metrics: { n: '?', lower: '?', upper: '?' },
			scene: {
				entities: {
					ax: graphAxes(R, true),
					region: under(),
					curve: curve(),
					cl: text(sx(R, 1.7), sy(R, 4.1), '$y = x^2$', { size: 20, tone: 'blue' }),
					q: text(sx(R, 1.55), sy(R, 0.6), 'area = ?', { size: 22, tone: 'unknown' })
				}
			}
		},
		{
			short: 'From above',
			chapter: 'explore',
			title: 'Four rectangles that poke above',
			body: [
				"Cut the region into 4 strips, each 0.5 wide. Over each strip, stand a rectangle as tall as the curve at the strip's <b>right</b> edge.",
				"Each rectangle's area is width × height. Together: $0.5 \\times (0.25 + 1 + 2.25 + 4) = 3.75$. Since every rectangle pokes above the curve, the true area is <b>less than 3.75</b>."
			],
			changes: ['− grid', '+ 4 upper rectangles', '+ panel'],
			metrics: { n: 4, lower: '?', upper: 3.75 },
			scene: {
				entities: {
					ax: graphAxes(),
					rects: riemann(R, 0, 2, riemannHeights(f, 0, 2, 4, 'right'), {
						tone: 'accent',
						excess: [0, 0, 0, 0],
						excessTone: 'accent'
					}),
					...Object.fromEntries(
						[0, 1, 2, 3].map((i) => {
							const a = i * 0.5;
							const b = a + 0.5;
							return [
								`poke${i}`,
								polygon([...sample(R, f, 12, a, b), b, f(b), a, f(b)], {
									frame: R,
									tone: 'accent',
									fill: 0.55,
									width: 1.2
								})
							];
						})
					),
					curve: curve(),
					work: panel(
						520,
						70,
						260,
						['$0.5 \\times (0.25 + 1 + 2.25 + 4)$', '$= 0.5 \\times 7.5 = 3.75$'],
						{
							title: 'upper sum',
							size: 16
						}
					)
				}
			}
		},
		{
			short: 'From below',
			chapter: 'explore',
			title: 'Four rectangles that fit underneath',
			body: [
				"Now use each strip's <b>left</b> edge for the height. The curve is rising, so these rectangles fit entirely under it: $0.5 \\times (0 + 0.25 + 1 + 2.25) = 1.75$.",
				'So the true area is trapped: <b>more than 1.75 and less than 3.75</b>. These totals of rectangles are called <b>Riemann sums</b> (after the mathematician Bernhard Riemann).'
			],
			changes: ['~ upper rectangles → outlines', '+ 4 lower rectangles', '~ panel shows the trap'],
			metrics: { n: 4, lower: 1.75, upper: 3.75 },
			scene: {
				entities: {
					ax: graphAxes(),
					rects: squeeze(4),
					curve: curve(),
					work: panel(
						520,
						70,
						260,
						['$0.5 \\times (0 + 0.25 + 1 + 2.25)$', '$= 1.75$', '$1.75 < \\text{area} < 3.75$'],
						{ title: 'lower sum', size: 16, highlight: 2 }
					),
					key1: text(650, 260, 'green: lower rectangles', { size: 16, tone: 'result' }),
					key2: text(650, 295, 'hatched: extra for upper', { size: 16, tone: 'accent' })
				}
			}
		},
		{
			short: 'Thinner strips',
			chapter: 'predict',
			title: 'What happens with 10 strips?',
			body: [
				'Use 10 thinner strips instead of 4. Will the gap between the lower and upper sums get bigger or smaller?'
			],
			revealBody: [
				'<b>Smaller</b>. The lower sum rises to 2.28 and the upper sum falls to 3.08. Thinner rectangles hug the curve more closely.'
			],
			changes: ['~ n 4 → 10'],
			metrics: { n: 10, lower: '?', upper: '?' },
			predict: {
				question: 'Will the gap between the lower and upper sums get bigger or smaller?',
				choices: [
					{ text: 'The gap shrinks', correct: true },
					{
						text: 'The gap grows, because there are more pieces',
						hint: 'There are more pieces, but each poking-out bit is much smaller. Look at the hatched parts.'
					},
					{
						text: 'The gap stays the same',
						hint: 'Compare the hatched parts for 4 and for 10 strips.'
					}
				]
			},
			scene: {
				entities: {
					ax: graphAxes(),
					rects: squeeze(4),
					curve: curve(),
					work: panel(520, 70, 260, ['n = 4: gap = 3.75 − 1.75 = 2', 'n = 10: gap = ?'], {
						size: 16
					})
				}
			},
			live: ({ revealed }) =>
				revealed
					? {
							scene: {
								entities: {
									ax: graphAxes(),
									rects: squeeze(10),
									curve: curve(),
									work: panel(
										520,
										70,
										260,
										['n = 4: gap = 3.75 − 1.75 = 2', 'n = 10: gap = 3.08 − 2.28 = 0.8'],
										{ size: 16, highlight: 1 }
									)
								}
							},
							metrics: { n: 10, lower: 2.28, upper: 3.08 }
						}
					: {}
		},
		{
			short: 'Squeeze',
			chapter: 'explore',
			title: 'A table that closes in',
			body: [
				'Keep making the strips thinner: 100 strips, then 1000. The lower sums climb and the upper sums fall.',
				'Both are closing in on the same number: <b>2.666…</b> The gap gets 10 times smaller each time n gets 10 times bigger.'
			],
			changes: ['+ squeeze table', '~ n → 100 → 1000'],
			metrics: { n: 1000, lower: 2.6627, upper: 2.6707 },
			interact: {
				kind: 'slider',
				controls: [
					{
						key: 'n',
						label: 'Rectangles n',
						min: 4,
						max: 1000,
						value: 1000,
						snaps: [4, 10, 20, 50, 100, 1000]
					}
				]
			},
			scene: { entities: {} },
			live: (v) => strips(Number(v.n))
		},
		{
			short: 'Why the gap vanishes',
			chapter: 'prove',
			title: 'Stack the extra bits into one column',
			body: [
				'The difference between the upper and lower sums is the set of thin blocks between them. Slide them all into one column: they stack <b>exactly</b>, up to the full height of the curve at x = 2, which is 4.',
				'That column is one strip wide, $\\frac{2}{n}$, and 4 tall. So the gap is $\\frac{8}{n}$. As n grows without end, the gap shrinks to 0. The upper and lower sums are squeezed onto <b>one exact number</b>.'
			],
			callout: {
				kind: 'insight',
				text: 'The true area is always between the two sums, and the gap goes to 0. So the limit is not an estimate. It is the area.'
			},
			changes: ['~ n → 4', '+ excess blocks slide into one column', '+ gap panel'],
			metrics: { n: 4, lower: 1.75, upper: 3.75 },
			interact: {
				kind: 'toggle',
				key: 'stack',
				label: 'Blocks',
				value: 'apart',
				options: [
					{ value: 'apart', label: 'in place' },
					{ value: 'stacked', label: 'stacked' }
				]
			},
			scene: { entities: {} },
			live: (v) => {
				const stacked = String(v.stack) === 'stacked';
				return {
					scene: {
						entities: {
							ax: graphAxes(),
							curve: curve(),
							...blocks(stacked),
							tall: text(sx(R, 2) + 12, sy(R, 3.2), stacked ? 'height 4 = f(2) − f(0)' : '', {
								size: 15,
								anchor: 'start',
								tone: 'accent'
							}),
							work: panel(
								520,
								250,
								260,
								[
									'gap = width × (f(2) − f(0))',
									'$= (2 \\div n) \\times 4 = 8 \\div n$',
									'n = 4: 2 · n = 1000: 0.008',
									'n → ∞: gap → 0'
								],
								{ size: 15, highlight: stacked ? 1 : -1 }
							)
						}
					},
					metrics: { n: 4, lower: 1.75, upper: 3.75 }
				};
			}
		},
		{
			short: 'The integral sign',
			chapter: 'insight',
			title: 'Name it: the definite integral',
			body: [
				'The limit of the Riemann sums is called the <b>definite integral</b>. We write $\\int_0^2 x^2\\,dx$. The ∫ sign is a tall S, for "sum". The $x^2\\,dx$ is one thin rectangle: height $x^2$ times a tiny width $dx$.',
				'Here, $\\int_0^2 x^2\\,dx = \\frac{8}{3} \\approx 2.667$. The table already showed 2.666… In the next lesson, you will see where $\\frac{8}{3}$ comes from.'
			],
			changes: ['− gap panel', '+ integral notation with labels'],
			metrics: { n: '→ ∞', lower: '→ 8⁄3', upper: '→ 8⁄3' },
			scene: {
				entities: {
					ax: graphAxes(RS),
					rects: squeeze(1000, RS),
					curve: curve(RS),
					big: text(400, 70, INTEGRAL, { size: 30, w: 520 }),
					parts: table(
						370,
						140,
						[
							['$\\int$', 'a stretched S, for Sum'],
							['$0$ and $2$', 'where to start and stop'],
							['$x^2$', 'the height of each strip'],
							['$dx$', 'the width of a very thin strip']
						],
						{ colW: [100, 300], rowH: 40, size: 17, header: false }
					),
					sum: text(570, 350, 'sum of (height × width) → $\\int f(x)\\,dx$', {
						size: 19,
						tone: 'accent',
						w: 400
					})
				}
			}
		},
		{
			short: 'Below the axis',
			chapter: 'insight',
			title: 'What if the curve dips below zero?',
			body: [
				"A rectangle's height is the value of the function. Where the curve is below the x-axis, the height is <b>negative</b>, so those rectangles subtract.",
				'For $y = x$ from −1 to 1, the triangle above the axis gives +0.5, the triangle below gives −0.5, and the integral is 0, even though the shaded shapes cover 1 square unit.'
			],
			callout: {
				kind: 'warn',
				text: 'An integral adds up signed heights × widths. If you want the total area, find the parts above and below the axis separately and add their sizes.'
			},
			changes: ['− x² graph', '+ y = x with positive and negative rectangles'],
			metrics: { n: 10, lower: '–', upper: '–' },
			scene: {
				entities: {
					ax: axes(RN, { xstep: 0.5, ystep: 0.5 }),
					rects: riemann(
						RN,
						-1,
						1,
						riemannHeights((x) => x, -1, 1, 10, 'mid'),
						{
							tone: 'accent'
						}
					),
					curve: plot(
						RN,
						sample(RN, (x) => x, 2),
						{ tone: 'blue' }
					),
					plus: text(sx(RN, 0.5), sy(RN, 0.95), '+0.5', { size: 20, tone: 'accent' }),
					minus: text(sx(RN, -0.5), sy(RN, -0.95), '−0.5', { size: 20, tone: 'error' }),
					work: panel(
						520,
						80,
						260,
						['right part: +0.5', 'left part: −0.5', '$\\int_{-1}^{1} x\\,dx = 0$'],
						{ size: 17, highlight: 2 }
					)
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Fill the region with rectangles: width × height of the curve, then add them up (a Riemann sum).</li><li>Upper sums are too big, lower sums too small; the true area is trapped between them.</li><li>Thinner strips squeeze the two together; for x² on [0, 2] the gap is 8 ÷ n, which goes to 0.</li><li>The limit is the definite integral: $\\int_0^2 x^2\\,dx = \\frac{8}{3}$.</li><li>Parts below the x-axis count as negative.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: the Fundamental Theorem of Calculus, the surprising link between areas and slopes.'
			},
			changes: ['+ summary picture'],
			metrics: { n: 1000, lower: 2.6627, upper: 2.6707 },
			scene: {
				entities: {
					ax: graphAxes(RS),
					rects: squeeze(1000, RS),
					curve: curve(RS),
					big: text(400, 70, INTEGRAL, { size: 30, w: 520 }),
					sums: squeezeTable(1000, 400, 170)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'Estimate the area under $y = x$ from 0 to 2 with 2 strips of width 1, using the height at the <b>right</b> end of each strip.',
			answer: 3,
			explain:
				'Heights 1 and 2: $1 \\times 1 + 1 \\times 2 = 3$. This upper sum is too big; the true area is the triangle, 2.'
		},
		{
			kind: 'choice',
			question:
				'The graph of $y = x - 2$ lies below the x-axis from x = 0 to x = 2. The integral $\\int_0^2 (x - 2)\\,dx$ is…',
			choices: [{ text: 'negative', correct: true }, { text: 'positive' }, { text: 'zero' }],
			explain:
				'Parts below the x-axis count as negative. Here the region is a triangle of area 2, so the integral is −2.'
		}
	]
};

export default lesson;
