import type { Entity } from '@dfs/engine';
import {
	axes,
	line,
	machine,
	panel,
	plot,
	point,
	polygon,
	rect,
	riemann,
	riemannHeights,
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
 * Storyboard: curriculum/10-calculus/07-fundamental-theorem-of-calculus.md
 * The rate graph r = 2t keeps the ids `rax`/`rate`, the shaded area `area`
 * and the tank `tank`/`water`, so they shrink and slide when the amount
 * graph joins in step 3. The tank is a rectangle outline with a blue water
 * rectangle whose height is litres × (tank height ÷ 36 L).
 */

type Entities = Record<string, Entity>;

/** Steps 1–2: the rate graph, t 0–6 min, rate 0–12 L/min. */
const RT: Frame = { x: 70, y: 50, w: 420, h: 340, xmin: 0, xmax: 6, ymin: 0, ymax: 12 };
/** Steps 3–4: the rate graph above, the amount graph below. */
const RT3: Frame = { x: 70, y: 45, w: 300, h: 160, xmin: 0, xmax: 6, ymin: 0, ymax: 12 };
const AG: Frame = { x: 70, y: 275, w: 300, h: 130, xmin: 0, xmax: 6, ymin: 0, ymax: 36 };
/** Step 5: a general curve. */
const GF: Frame = { x: 70, y: 50, w: 400, h: 340, xmin: 0, xmax: 6, ymin: 0, ymax: 4 };
/** Step 6: y = x² on [0, 3]. */
const F6: Frame = { x: 70, y: 50, w: 400, h: 340, xmin: 0, xmax: 3.5, ymin: 0, ymax: 12 };
/** Step 7: the rectangle check on [1, 3]. */
const F7: Frame = { x: 60, y: 90, w: 290, h: 300, xmin: 0, xmax: 3.5, ymin: 0, ymax: 10 };
/** Step 8: three shifted antiderivatives of x². */
const F8: Frame = { x: 520, y: 40, w: 240, h: 370, xmin: -1.5, xmax: 2, ymin: -3, ymax: 5 };
/** Step 9: rate (left) and amount (right). */
const L9: Frame = { x: 60, y: 80, w: 270, h: 300, xmin: 0, xmax: 6, ymin: 0, ymax: 12 };
const R9: Frame = { x: 490, y: 80, w: 270, h: 300, xmin: 0, xmax: 6, ymin: 0, ymax: 36 };

interface Box {
	x: number;
	y: number;
	w: number;
	h: number;
}
const TANK_BIG: Box = { x: 580, y: 110, w: 130, h: 270 };
const TANK_SMALL: Box = { x: 620, y: 70, w: 110, h: 190 };
const CAP = 36;

const fmt = (v: number, dp = 2) => {
	const r = Math.round(v * 10 ** dp) / 10 ** dp;
	return String(r === 0 ? 0 : r).replace('-', '−');
};

/** The tank with `litres` of water, its tap and a litre label. */
function tank(litres: number | null, b: Box): Entities {
	const level = ((litres ?? 0) / CAP) * b.h;
	return {
		pipe: segment(b.x + 10, b.y - 34, b.x + b.w / 2, b.y - 34, { tone: 'muted', width: 8 }),
		spout: segment(b.x + b.w / 2, b.y - 34, b.x + b.w / 2, b.y - 14, { tone: 'muted', width: 8 }),
		water: rect(b.x, b.y + b.h - level, b.w, level, { tone: 'blue', fill: 0.5, width: 0 }),
		tank: rect(b.x, b.y, b.w, b.h, { fill: 0, width: 3 }),
		litres: text(
			b.x + b.w / 2,
			b.y + b.h + 24,
			litres === null ? 'water after 5 min = ?' : `${fmt(litres)} L`,
			{
				size: 18,
				tone: litres === null ? 'unknown' : 'blue'
			}
		)
	};
}

const rateAxes = (F: Frame, small = false) =>
	axes(F, {
		xstep: 1,
		ystep: small ? 4 : 2,
		xlabel: 't (min)',
		ylabel: 'rate (L/min)'
	});

const rateLine = (F: Frame) => plot(F, [0, 0, 6, 12], { tone: 'accent' });

/** Triangle under r = 2t from 0 to x. */
const areaTo = (F: Frame, x: number, fill = 0.35) =>
	polygon([0, 0, x, 2 * x, x, 0], { frame: F, tone: 'blue', fill, width: 0 });

/** Steps 3–4: the moving edge at x, with rate graph, amount graph, tank and table. */
function upTo(x: number): Entities {
	return {
		rax: rateAxes(RT3, true),
		area: areaTo(RT3, x),
		rate: rateLine(RT3),
		edge: line(RT3, 0, x, { vertical: true, dashed: true, tone: 'muted', width: 2 }),
		aax: axes(AG, { xstep: 1, ystep: 12, ylabel: 'amount so far A (L)' }),
		aedge: line(AG, 0, x, { vertical: true, dashed: true, tone: 'muted', width: 2 }),
		amount: plot(
			AG,
			sample(AG, (t) => t * t, 60, 0, x),
			{ tone: 'blue' }
		),
		adot: point(AG, x, x * x, { tone: 'blue', r: 8 }),
		...tank(x * x, TANK_SMALL),
		tab: table(
			420,
			330,
			[
				['x', '1', '2', '3', '4', '5'],
				['A(x)', '1', '4', '9', '16', '25']
			],
			{ colW: [70, 55, 55, 55, 55, 55], rowH: 34, size: 16, header: false }
		)
	};
}

/** Step 5: a curve that rises then falls, and its area function. */
const g = (x: number) => 1.5 + 1.2 * x - 0.2 * x * x;
const G = (x: number) => 1.5 * x + 0.6 * x * x - (0.2 / 3) * x ** 3;
const X5 = 2;

function sliver(h: number) {
	const I: Frame = {
		x: 540,
		y: 50,
		w: 220,
		h: 130,
		xmin: X5 - 0.15 * h,
		xmax: X5 + 1.15 * h,
		ymin: g(X5) - 0.5,
		ymax: g(X5) + 0.5
	};
	const quotient = (G(X5 + h) - G(X5)) / h;
	return {
		scene: {
			entities: {
				ax: axes(GF, { xstep: 1, ystep: 1 }),
				area: polygon([...sample(GF, g, 40, 0, X5), X5, 0, 0, 0], {
					frame: GF,
					tone: 'blue',
					fill: 0.35,
					width: 0
				}),
				sliver: polygon([...sample(GF, g, 20, X5, X5 + h), X5 + h, 0, X5, 0], {
					frame: GF,
					tone: 'accent',
					fill: 0.6,
					width: 1.5
				}),
				approx: polygon([X5, 0, X5, g(X5), X5 + h, g(X5), X5 + h, 0], {
					frame: GF,
					tone: 'ink',
					fill: 0,
					dashed: true,
					width: 1.5
				}),
				curve: plot(GF, sample(GF, g, 80), { tone: 'result', label: 'y = f(x)' }),
				xl: text(sx(GF, X5) - 4, 430, 'x', { size: 16, anchor: 'end', tone: 'accent' }),
				xhl: text(sx(GF, X5 + h) + 4, 430, 'x + h', { size: 16, anchor: 'start', tone: 'accent' }),
				lens: rect(I.x, I.y, I.w, I.h, { fill: 0, width: 2.5, tone: 'muted' }),
				zoom: polygon([...sample(I, g, 20, X5, X5 + h), X5 + h, I.ymin, X5, I.ymin], {
					frame: I,
					tone: 'accent',
					fill: 0.6,
					width: 1.5
				}),
				ztop: segment(sx(I, X5), sy(I, g(X5)), sx(I, X5 + h), sy(I, g(X5)), {
					tone: 'ink',
					dashed: true,
					width: 2
				}),
				zcurve: plot(I, sample(I, g, 30), { tone: 'result', width: 2.5 }),
				lensl: text(650, 200, 'magnified top of the sliver', { size: 15, tone: 'muted' }),
				work: panel(
					500,
					230,
					280,
					[
						'A(x + h) − A(x) = sliver',
						'sliver ≈ f(x) × h',
						'(A(x + h) − A(x)) ÷ h ≈ f(x)',
						'h → 0: A′(x) = f(x)'
					],
					{ size: 16, highlight: 3 }
				),
				quot: text(640, 410, `here: (A(x + h) − A(x)) ÷ h = ${fmt(quotient, 3)}`, {
					size: 15,
					tone: 'accent',
					w: 300
				})
			}
		},
		metrics: { x: X5, rate: fmt(g(X5)), amt: fmt(G(X5)) }
	};
}

/** Step 7: lower and upper sums of x² on [1, 3] with 1000 strips. */
const N7 = 1000;
const LO7 = riemannHeights((x) => x * x, 1, 3, N7, 'left');
const HI7 = riemannHeights((x) => x * x, 1, 3, N7, 'right');
const sum7 = (hs: number[]) => (hs.reduce((a, b) => a + b, 0) * 2) / N7;
const d4 = (v: number) => (Math.round(v * 1e4) / 1e4).toFixed(4);

/** Step 8: x³⁄3 + C with its tangent at x = 1 (slope 1). */
function shifted(c: number, id: string, tone: 'accent' | 'blue' | 'teal', name: string): Entities {
	const y1 = 1 / 3 + c;
	return {
		[id]: plot(
			F8,
			sample(F8, (x) => x ** 3 / 3 + c, 60),
			{ tone, width: 2.5 }
		),
		[`${id}n`]: text(515, sy(F8, -1.125 + c), name, { size: 15, anchor: 'end', tone }),
		[`${id}t`]: segment(sx(F8, 0.5), sy(F8, y1 - 0.5), sx(F8, 1.5), sy(F8, y1 + 0.5), {
			tone: 'ink',
			width: 2.5
		}),
		[`${id}d`]: point(F8, 1, y1, { tone, r: 6 })
	};
}

const lesson: LessonInput = {
	id: 'fundamental-theorem-of-calculus',
	title: 'Rate of change ↔ accumulated area',
	summary:
		'Fill a tank and watch the water pile up. The rate at which area grows is the height of the curve.',
	minutes: 10,
	level: 'advanced',
	version: 1,
	requires: ['integrals-and-riemann-sums', 'power-rule'],
	metrics: [
		{ key: 'x', label: 'Time x' },
		{ key: 'rate', label: 'Flow rate' },
		{ key: 'amt', label: 'Water in tank' }
	],
	goals: [
		{ text: 'See the area under a rate graph as the amount that has piled up', step: 2 },
		{ text: "Prove that the area function grows at a rate equal to the curve's height", step: 5 },
		{
			text: 'Find exact areas with an antiderivative: $\\int_a^b f(x)\\,dx = F(b) - F(a)$',
			step: 7
		}
	],
	steps: [
		{
			short: 'Filling a tank',
			chapter: 'problem',
			title: 'How much water after 5 minutes?',
			body: [
				'You open a tap slowly, so the water flows faster and faster. After t minutes, it flows at $2t$ litres per minute: 2 L/min after 1 minute, 10 L/min after 5 minutes.',
				'How much water is in the tank after 5 minutes? You cannot multiply rate × time, because the rate keeps changing.'
			],
			changes: ['+ rate graph r = 2t', '+ empty tank', '+ water ?'],
			metrics: { x: 5, rate: '10 L/min', amt: '?' },
			scene: {
				entities: {
					rax: rateAxes(RT),
					rate: rateLine(RT),
					rl: text(sx(RT, 4.6), sy(RT, 11), '$r = 2t$', { size: 20, tone: 'accent' }),
					...tank(null, TANK_BIG)
				}
			}
		},
		{
			short: 'Water is area',
			chapter: 'explore',
			title: 'Each thin strip is a little water',
			body: [
				'In a short time, the rate barely changes. In 0.1 minutes at 6 L/min, about 6 × 0.1 = 0.6 L flows in. That is a thin rectangle under the graph: <b>height × width = litres</b>.',
				'Add up all the strips and you get the area under the graph. Here it is a triangle: ½ × 5 × 10 = <b>25 litres</b>.'
			],
			changes: [
				'+ thin strip that drops into the tank',
				'+ shaded triangle',
				'~ tank fills to 25 L'
			],
			metrics: { x: 5, rate: '10 L/min', amt: '25 L' },
			scene: {
				entities: {
					rax: rateAxes(RT),
					area: areaTo(RT, 5),
					strip: rect(sx(RT, 3), sy(RT, 6), sx(RT, 3.1) - sx(RT, 3), sy(RT, 0) - sy(RT, 6), {
						tone: 'accent',
						fill: 0.8,
						width: 1.5
					}),
					rate: rateLine(RT),
					sl: text(sx(RT, 0.2), sy(RT, 11), '6 L/min × 0.1 min = 0.6 L', {
						size: 17,
						anchor: 'start',
						tone: 'accent'
					}),
					tl: text(sx(RT, 0.2), sy(RT, 9.8), '½ × 5 × 10 = 25 L', {
						size: 17,
						anchor: 'start',
						tone: 'blue'
					}),
					...tank(25, TANK_BIG)
				}
			}
		},
		{
			short: 'Track the total',
			chapter: 'explore',
			title: 'The amount-so-far function',
			body: [
				'Let A(x) be the area under the rate graph from 0 up to time x: the water so far. Each area is a triangle, ½ × x × 2x.',
				'The table gives 1, 4, 9, 16, 25. That is $A(x) = x^2$. Plot it, and you get a curve that grows faster and faster, as the tank fills faster and faster.'
			],
			changes: ['+ moving edge x and shaded area so far', '+ amount graph A(x)', '+ table'],
			metrics: { x: 5, rate: '10 L/min', amt: '25 L' },
			interact: {
				kind: 'slider',
				controls: [{ key: 'x', label: 'Time x (min)', min: 0, max: 6, step: 0.5, value: 5 }]
			},
			scene: { entities: {} },
			live: (v) => {
				const x = Number(v.x);
				return {
					scene: { entities: upTo(x) },
					metrics: { x, rate: `${fmt(2 * x)} L/min`, amt: `${fmt(x * x)} L` }
				};
			}
		},
		{
			short: 'Slope of the amount',
			chapter: 'predict',
			title: 'How steep is the amount graph at x = 3?',
			body: ['The amount graph is $A(x) = x^2$. What is its slope at x = 3?'],
			revealBody: [
				'By the power rule, the slope is 2x = <b>6</b>. And 6 L/min is exactly the <b>flow rate</b> at 3 minutes. The slope of the amount is the rate. That makes sense: the rate is how fast the water piles up.'
			],
			changes: ['+ tangent on the amount graph at x = 3'],
			metrics: { x: 3, rate: '?', amt: '9 L' },
			predict: {
				question: 'What is the slope of $A(x) = x^2$ at x = 3?',
				choices: [
					{ text: '6', correct: true },
					{
						text: '9',
						hint: '9 is the height, the water so far. The slope is how fast it is growing.'
					},
					{ text: '3', hint: 'Use the power rule on x².' }
				]
			},
			scene: {
				entities: {
					...upTo(3),
					atan: segment(sx(AG, 2), sy(AG, 3), sx(AG, 4), sy(AG, 15), {
						tone: 'accent',
						width: 3.5
					}),
					sl: text(sx(AG, 0.2), sy(AG, 27), 'slope at x = 3: ?', {
						size: 16,
						anchor: 'start',
						tone: 'unknown'
					})
				}
			},
			live: ({ revealed }) =>
				revealed
					? {
							scene: {
								entities: {
									...upTo(3),
									atan: segment(sx(AG, 2), sy(AG, 3), sx(AG, 4), sy(AG, 15), {
										tone: 'accent',
										width: 3.5
									}),
									sl: text(sx(AG, 0.2), sy(AG, 27), 'slope at x = 3: 6', {
										size: 16,
										anchor: 'start',
										tone: 'result'
									}),
									rl: text(sx(RT3, 3) + 8, sy(RT3, 6) - 16, 'rate 6', {
										size: 15,
										anchor: 'start',
										tone: 'accent'
									})
								}
							},
							metrics: { x: 3, rate: '6 L/min', amt: '9 L' }
						}
					: {}
		},
		{
			short: 'Why it always works',
			chapter: 'prove',
			title: 'Area grows at the height of the curve',
			body: [
				'Push the edge on by a tiny amount h. The area grows by a thin sliver. The sliver is almost a rectangle, with height f(x) and width h, so its area is about $f(x) \\times h$.',
				'Divide by h: the area grows at about f(x) per unit. As h shrinks, "about" becomes "exactly". So $A\'(x) = f(x)$: <b>the rate at which area piles up is the height of the curve</b>. This is the Fundamental Theorem of Calculus.'
			],
			callout: {
				kind: 'insight',
				text: 'Differentiating and finding area are opposite processes, like adding and subtracting.'
			},
			changes: ['− tank', '+ general curve with growing area and sliver', '+ proof panel'],
			metrics: { x: X5, rate: fmt(g(X5)), amt: fmt(G(X5)) },
			interact: {
				kind: 'slider',
				controls: [{ key: 'h', label: 'Sliver width h', min: 0.1, max: 1, step: 0.1, value: 0.5 }]
			},
			scene: { entities: {} },
			live: (v) => sliver(Number(v.h))
		},
		{
			short: 'From a to b',
			chapter: 'derive',
			title: 'Area between two points',
			body: [
				'So to find an area, look for a function F whose derivative is f. It is called an <b>antiderivative</b> of f. F(x) measures the area piled up to x (from some fixed start).',
				'The area from a to b is the area up to b, minus the area up to a. So $\\displaystyle\\int_a^b f(x)\\,dx = F(b) - F(a)$.'
			],
			changes: ['− general curve', '+ x² with area 0 to 3 minus area 0 to 1', '+ formula'],
			metrics: { x: 3, rate: 9, amt: 'F(3) − F(1)' },
			scene: {
				entities: {
					ax: axes(F6, { xstep: 0.5, ystep: 2 }),
					area: polygon([...sample(F6, (x) => x * x, 40, 1, 3), 3, 0, 1, 0], {
						frame: F6,
						tone: 'blue',
						fill: 0.35,
						width: 0
					}),
					lift: {
						...polygon([...sample(F6, (x) => x * x, 20, 0, 1), 1, 0, 0, 0], {
							frame: F6,
							tone: 'teal',
							fill: 0.7,
							width: 1.5
						}),
						ty: -120
					},
					liftl: text(sx(F6, 0.5), sy(F6, 1) - 142, 'area 0 to a = F(1)', {
						size: 15,
						tone: 'teal'
					}),
					curve: plot(
						F6,
						sample(F6, (x) => x * x, 80, 0, 3.45),
						{ tone: 'result' }
					),
					diff: text(sx(F6, 2.45), sy(F6, 1.8), 'F(3) − F(1)', { size: 17, tone: 'blue' }),
					al: text(sx(F6, 1), 430, 'a = 1', { size: 16, tone: 'teal' }),
					bl: text(sx(F6, 3), 430, 'b = 3', { size: 16, tone: 'blue' }),
					work: panel(
						490,
						80,
						290,
						[
							'F′(x) = f(x)',
							'area from a to b = F(b) − F(a)',
							'$\\displaystyle\\int_a^b f(x)\\,dx = F(b) - F(a)$'
						],
						{ size: 16, highlight: 2 }
					)
				}
			}
		},
		{
			short: 'The 8⁄3 mystery',
			chapter: 'technique',
			title: 'Exact area under x²',
			body: [
				'Which function has derivative $x^2$? Try $F(x) = \\frac{x^3}{3}$. The power rule gives $\\frac{3x^2}{3} = x^2$. It works.',
				'So $\\int_0^2 x^2\\,dx = \\frac{2^3}{3} - 0 = \\frac{8}{3}$, the number the rectangles were squeezing towards. And $\\int_1^3 x^2\\,dx = 9 - \\frac{1}{3} = \\frac{26}{3} \\approx$ <b>8.667</b>, with no rectangles at all.'
			],
			changes: ['+ worked panel', '+ rectangle check overlay'],
			metrics: { x: 3, rate: 9, amt: '26⁄3' },
			scene: {
				entities: {
					ax: axes(F7, { xstep: 0.5, ystep: 2 }),
					rects: riemann(F7, 1, 3, LO7, {
						tone: 'blue',
						excess: HI7.map((h, i) => h - LO7[i]!),
						excessTone: 'accent'
					}),
					curve: plot(
						F7,
						sample(F7, (x) => x * x, 80, 0, 3.15),
						{ tone: 'result' }
					),
					work: panel(
						368,
						40,
						412,
						[
							'need F with F′(x) = x²',
							'try F(x) = x³ ÷ 3: F′ = 3x² ÷ 3 = x² ✓',
							'$\\int_0^2 x^2\\,dx = \\frac{8}{3} - 0 = \\frac{8}{3}$ ✓ (Riemann table: 2.666…)',
							'$\\int_1^3 x^2\\,dx = \\frac{27}{3} - \\frac{1}{3} = \\frac{26}{3} \\approx 8.667$'
						],
						{ size: 15, highlight: 3 }
					),
					check: text(
						580,
						300,
						`n = 1000 on [1, 3]: lower ${d4(sum7(LO7))}, upper ${d4(sum7(HI7))}`,
						{
							size: 16,
							w: 400
						}
					),
					trap: text(580, 340, `${d4(sum7(LO7))} < 8.667 < ${d4(sum7(HI7))}`, {
						size: 18,
						tone: 'result'
					})
				}
			}
		},
		{
			short: 'Undo the power rule',
			chapter: 'insight',
			title: 'Antiderivatives of powers, and + C',
			body: [
				'To undo the power rule, <b>raise the power by one, then divide by the new power</b>: $x^n$ comes from $\\frac{x^{n+1}}{n+1}$ (for any n except −1). Always check by differentiating back.',
				'Adding a constant does not change slopes, so $\\frac{x^3}{3} + 2$ also works. We write $+ C$ for "any constant". In $F(b) - F(a)$ the C cancels, so it never changes an area.'
			],
			callout: {
				kind: 'warn',
				text: 'The antiderivative of x² is not x³. Differentiate x³ and you get 3x², three times too much. That is why we divide by 3.'
			},
			changes: ['− panel', '+ reverse machine', '+ crossed-out mistake', '+ three shifted curves'],
			metrics: { x: 1, rate: 1, amt: '–' },
			scene: {
				entities: {
					fwd: machine(260, 80, 'd/dx', {
						w: 120,
						h: 70,
						input: '$\\frac{x^{n+1}}{n+1}$',
						output: '$x^n$'
					}),
					back: machine(260, 200, 'undo', {
						w: 120,
						h: 70,
						input: '$\\frac{x^{n+1}}{n+1}$',
						output: '$x^n$',
						reverse: true,
						tone: 'blue'
					}),
					wrong: text(250, 320, 'x² → x³? d/dx x³ = 3x² ✗', { size: 20, tone: 'error' }),
					strike: segment(120, 320, 380, 320, { tone: 'error', width: 2.5 }),
					right: text(250, 380, 'x² → x³ ÷ 3 ✓', { size: 20, tone: 'result' }),
					ax: axes(F8, { xstep: 1, ystep: 1 }),
					...shifted(2, 'c2', 'accent', 'C = 2'),
					...shifted(0, 'c0', 'blue', 'C = 0'),
					...shifted(-1, 'cm', 'teal', 'C = −1')
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>The area under a rate graph is the amount that has piled up.</li><li>The area function grows at a rate equal to the curve\'s height: A′(x) = f(x).</li><li>An antiderivative F has F′ = f. Then $\\int_a^b f(x)\\,dx = F(b) - F(a)$.</li><li>Antiderivative of xⁿ: xⁿ⁺¹ ÷ (n + 1), plus any constant C. Check by differentiating.</li><li>Differentiating and integrating undo each other.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: slope fields, where you know only the slope everywhere and must find the curve.'
			},
			changes: ['+ two linked graphs'],
			metrics: { x: 5, rate: '10 L/min', amt: '25 L' },
			scene: {
				entities: {
					rax: rateAxes(L9, true),
					area: areaTo(L9, 5),
					rate: rateLine(L9),
					aax: axes(R9, { xstep: 1, ystep: 6, ylabel: 'amount F(x) = x²' }),
					amount: plot(
						R9,
						sample(R9, (t) => t * t, 60),
						{ tone: 'blue' }
					),
					atan: segment(sx(R9, 4.2), sy(R9, 17), sx(R9, 5.8), sy(R9, 33), {
						tone: 'accent',
						width: 3.5
					}),
					adot: point(R9, 5, 25, { tone: 'blue', r: 8 }),
					integ: segment(362, 200, 448, 200, { tone: 'blue', width: 3, arrow: 'end' }),
					integl: text(405, 178, 'integrate', { size: 15, tone: 'blue' }),
					diffr: segment(448, 262, 362, 262, { tone: 'accent', width: 3, arrow: 'end' }),
					diffl: text(405, 240, 'differentiate', { size: 15, tone: 'accent' })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question: 'Work out $\\int_1^3 2x\\,dx$.',
			answer: 8,
			explain: 'An antiderivative of $2x$ is $x^2$, so the integral is $3^2 - 1^2 = 9 - 1 = 8$.'
		},
		{
			kind: 'choice',
			question: 'Which is an antiderivative of $x^3$?',
			choices: [
				{ text: '$3x^2 + C$' },
				{ text: '$x^4 + C$' },
				{ text: '$\\frac{x^4}{4} + C$', correct: true }
			],
			explain:
				'Raise the power by 1 and divide by the new power. Check: the derivative of $\\frac{x^4}{4}$ is $x^3$. ($3x^2$ is the derivative, not the antiderivative.)'
		}
	]
};

export default lesson;
