import type { Entity, Tone } from '@dfs/engine';
import {
	axes,
	card,
	formatNumber,
	gear,
	line,
	panel,
	plot,
	point,
	rect,
	sample,
	segment,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/10-calculus/04-product-quotient-chain-rules.md
 * The dough is 12 px per cm with its bottom-left corner at (130, 340). The
 * gears X, U, Y have 36, 12 and 6 teeth (ratios 3 and 2) and keep their ids
 * so step 6 spins them by 1, 3 and 6 turns. Each gear's resting `turn`
 * lines a tooth up with the neighbour's gap at the meshing point.
 */

type Entities = Record<string, Entity>;

const K = 12;
const BX = 130;
const BY = 340;
const U0 = 20;
const V0 = 10;

/** The dough rectangle u × v (in cm). */
const dough = (bx = BX): Entities => ({
	dough: rect(bx, BY - V0 * K, U0 * K, V0 * K, { tone: 'given', fill: 0.6 })
});

/** Strips added when u grows by du and v by dv (cm). */
function strips(du: number, dv: number, bx = BX): Entities {
	const w = U0 * K;
	const h = V0 * K;
	return {
		right: rect(bx + w, BY - h, du * K, h, { tone: 'accent', fill: 0.6 }),
		top: rect(bx, BY - h - dv * K, w, dv * K, { tone: 'blue', fill: 0.6 }),
		corner: rect(bx + w, BY - h - dv * K, du * K, dv * K, { tone: 'error', fill: 0.8 })
	};
}

const growthArrows = (): Entities => ({
	arU: segment(BX + U0 * K, 280, BX + U0 * K + 44, 280, { tone: 'accent', width: 3, arrow: 'end' }),
	arUL: text(BX + U0 * K + 52, 280, '+2 cm/s', { size: 16, tone: 'accent', anchor: 'start' }),
	arV: segment(250, BY - V0 * K, 250, BY - V0 * K - 40, { tone: 'blue', width: 3, arrow: 'end' }),
	arVL: text(250, BY - V0 * K - 54, '+1 cm/s', { size: 16, tone: 'blue' })
});

const numberLabels = (): Entities => ({
	uL: text(250, BY + 20, 'u = 20 cm', { size: 17 }),
	vL: text(BX - 10, BY - (V0 * K) / 2, 'v = 10 cm', { size: 17, anchor: 'end' })
});

const CARDS = ['2 cm²/s', '30 cm²/s', '40 cm²/s'];
const cards = (revealed: boolean): Entities =>
	Object.fromEntries(
		CARDS.map((c, i) => [
			`card${i}`,
			card(515 + i * 105, 110, c, {
				w: 96,
				...(revealed ? (i === 2 ? { tone: 'result' as Tone } : { crossed: true }) : {})
			})
		])
	);

/** Step 2: before and after one second of growth. */
function guess(revealed: boolean): Entities {
	if (!revealed)
		return {
			...dough(),
			...numberLabels(),
			...growthArrows(),
			...cards(false),
			q: text(625, 220, 'area grows at ? cm²/s', { size: 20, tone: 'unknown', w: 290 })
		};
	return {
		...dough(),
		...strips(2, 1),
		...numberLabels(),
		rightL: text(BX + U0 * K + 34, 300, '2 × 10 = 20', {
			size: 16,
			tone: 'accent',
			anchor: 'start'
		}),
		topL: text(250, BY - V0 * K - 30, '20 × 1 = 20', { size: 16, tone: 'blue' }),
		cornerL: text(BX + U0 * K + 34, BY - V0 * K - 14, '2 × 1 = 2', {
			size: 16,
			tone: 'error',
			anchor: 'start'
		}),
		...cards(true),
		q: text(625, 210, 'in 1 s: 20 + 20 = 40 cm²', { size: 18, tone: 'result', w: 290 }),
		q2: text(625, 240, 'plus a 2 cm² corner', { size: 16, tone: 'muted', w: 290 })
	};
}

/** Step 3: letters, strips scaled by Δt. */
function product(dt: number) {
	const du = 2 * dt;
	const dv = dt;
	const w = U0 * K;
	const h = V0 * K;
	// The dough slides left here so the strip labels clear the panel.
	const bx = 50;
	return {
		scene: {
			entities: {
				...dough(bx),
				...strips(du, dv, bx),
				uL: text(bx + w / 2, BY + 20, 'u', { size: 18 }),
				vL: text(bx - 12, BY - h / 2, 'v', { size: 18, anchor: 'end' }),
				rightL: text(bx + w + du * K + 10, 290, '$\\Delta u \\times v$', {
					size: 16,
					tone: 'accent',
					anchor: 'start',
					w: 90
				}),
				topL: text(bx + w / 2, BY - h - dv * K - 16, '$u \\times \\Delta v$', {
					size: 16,
					tone: 'blue',
					w: 90
				}),
				cornerL: text(bx + w + du * K + 10, BY - h - dv * K - 16, '$\\Delta u \\times \\Delta v$', {
					size: 16,
					tone: 'error',
					anchor: 'start',
					w: 100
				}),
				work: panel(
					460,
					30,
					320,
					[
						'growth $= v\\Delta u + u\\Delta v + \\Delta u\\Delta v$',
						'divide by $\\Delta t$',
						'rate $= v\\frac{\\Delta u}{\\Delta t} + u\\frac{\\Delta v}{\\Delta t} + \\Delta u\\frac{\\Delta v}{\\Delta t}$',
						'$\\Delta t \\to 0$: $\\Delta u \\to 0$,',
						'so the corner term $\\to 0$',
						"$(uv)' = u'v + uv'$",
						`$\\Delta t = ${formatNumber(dt)}$: growth ÷ $\\Delta t = ${formatNumber(40 + 2 * dt)}$`
					],
					{ size: 15, lineH: 32, highlight: 6 }
				),
				dough40: text(620, 325, 'dough: 2 × 10 + 20 × 1 = 40 cm²/s', {
					size: 16,
					tone: 'result',
					w: 300
				})
			} as Entities
		},
		metrics: { u: '2 cm/s', v: '1 cm/s', rate: '40 cm²/s' }
	};
}

/** A gear that spins about its own centre. */
const spin = (
	x: number,
	y: number,
	r: number,
	teeth: number,
	turn: number,
	tone: Tone,
	label: string
) => gear(x, y, r, teeth, { tone, label, turn, origin: [x, y] });

/** Steps 5–6: X (36 teeth), U (12), Y (6); `turns` of X so far. */
function gears(turns: number): Entities {
	return {
		gX: spin(175, 230, 135, 36, -5.5 + 360 * turns, 'blue', 'x'),
		gU: spin(347, 230, 45, 12, -1.5 - 1080 * turns, 'accent', 'u'),
		gY: spin(408.5, 230, 22.5, 6, -3 + 2160 * turns, 'teal', 'y'),
		r3: text(322, 150, '×3', { size: 20, tone: 'accent' }),
		r2: text(398, 172, turns ? '×2' : '×2u', { size: 20, tone: 'teal' })
	};
}

const C7: Frame = { x: 60, y: 40, w: 340, h: 340, xmin: -1, xmax: 1.5, ymin: -5, ymax: 35 };
const Q9: Frame = { x: 60, y: 40, w: 340, h: 340, xmin: 0, xmax: 4, ymin: 0, ymax: 1 };

const lesson: LessonInput = {
	id: 'product-quotient-chain-rules',
	title: 'Product, quotient and chain rules',
	summary:
		'Roll out a sheet of dough and turn some linked gears, and three big rules of calculus appear.',
	minutes: 10,
	level: 'advanced',
	version: 1,
	requires: ['power-rule', 'composite-and-inverse-functions'],
	metrics: [
		{ key: 'u', label: 'u′' },
		{ key: 'v', label: 'v′' },
		{ key: 'rate', label: 'Overall rate' }
	],
	goals: [
		{ text: 'Derive the product rule (uv)′ = u′v + uv′ from a growing rectangle', step: 3 },
		{ text: 'Derive the chain rule dy/dx = dy/du × du/dx from linked gears', step: 6 },
		{ text: 'Derive the quotient rule from the other two, and use all three', step: 9 }
	],
	steps: [
		{
			short: 'Rolling dough',
			chapter: 'problem',
			title: 'How fast is the area growing?',
			body: [
				'You roll out a rectangle of dough. Right now it is 20 cm long and 10 cm wide. The length is growing at 2 cm per second, and the width at 1 cm per second.',
				'The area is length × width. How fast is the <b>area</b> growing right now?'
			],
			changes: ['+ dough rectangle 20 × 10', '+ growth arrows', '+ rate ?'],
			metrics: { u: '2 cm/s', v: '1 cm/s', rate: '?' },
			scene: {
				entities: {
					...dough(),
					...numberLabels(),
					...growthArrows(),
					q: text(625, 220, 'area grows at ? cm²/s', { size: 20, tone: 'unknown', w: 290 })
				}
			}
		},
		{
			short: 'A tempting guess',
			chapter: 'predict',
			title: 'Is it 2 × 1?',
			body: ['The length grows at 2 and the width at 1. Is the area growing at 2 × 1 = 2 cm²/s?'],
			revealBody: [
				'No. In one second, the right strip adds 2 × 10 = 20 cm² and the top strip adds 20 × 1 = 20 cm². That is already 40 cm², far more than 2.'
			],
			callout: {
				kind: 'warn',
				text: 'The derivative of a product is not the product of the derivatives. Each part’s growth is multiplied by the <b>other</b> part’s size.'
			},
			changes: ['+ choice cards', '+ one second of growth: two strips and a corner'],
			metrics: { u: '2 cm/s', v: '1 cm/s', rate: '?' },
			predict: {
				question: 'How fast is the area growing?',
				choices: [
					{ text: '40 cm²/s', correct: true },
					{
						text: '2 cm²/s',
						hint: 'Look at the strip along the top. It is the whole 20 cm long, growing 1 cm taller.'
					},
					{
						text: '30 cm²/s',
						hint: 'Count the strips again: the right strip is 2 × 10, the top strip is 20 × 1.'
					}
				]
			},
			scene: { entities: guess(false) },
			live: ({ revealed }) => (revealed ? { scene: { entities: guess(true) } } : {})
		},
		{
			short: 'Growing rectangle',
			chapter: 'derive',
			title: 'The product rule',
			body: [
				'In a tiny time Δt (read "delta t", a small change in t), u grows by Δu and v grows by Δv. The added area is two strips plus a tiny corner: $v\\,\\Delta u + u\\,\\Delta v + \\Delta u\\,\\Delta v$.',
				"Divide by Δt and let it shrink to 0. The corner is tiny × tiny, so it vanishes. What remains is the <b>product rule</b>: $(uv)' = u'v + uv'$. For the dough: 2 × 10 + 20 × 1 = <b>40 cm²/s</b>."
			],
			callout: {
				kind: 'insight',
				text: 'Over a whole second the area grows by 42 cm²: 20 + 20 + the 2 cm² corner. For an instant, the corner disappears.'
			},
			changes: ['~ numbers → letters u, v, Δu, Δv', '+ derivation panel', '+ slider on Δt'],
			metrics: { u: '2 cm/s', v: '1 cm/s', rate: '40 cm²/s' },
			interact: {
				kind: 'slider',
				controls: [{ key: 'dt', label: 'Δt (s)', min: 0.01, max: 1, step: 0.01, value: 1 }]
			},
			scene: { entities: {} },
			live: (v) => product(Number(v.dt))
		},
		{
			short: 'Check it',
			chapter: 'technique',
			title: 'Test the rule on x² × x³',
			body: [
				'Test the rule where you already know the answer. $x^2 \\times x^3 = x^5$, and the power rule says its derivative is $5x^4$.',
				'Product rule: $2x \\cdot x^3 + x^2 \\cdot 3x^2 = 2x^4 + 3x^4 = 5x^4$. It <b>matches</b>. The wrong guess, $2x \\cdot 3x^2 = 6x^3$, does not.'
			],
			changes: ['− dough', '+ check panel'],
			metrics: { u: '2x', v: '3x²', rate: '5x⁴' },
			scene: {
				entities: {
					check: panel(
						130,
						60,
						540,
						[
							'$u = x^2$, $v = x^3$',
							"$u' = 2x$, $v' = 3x^2$",
							"$u'v + uv' = 2x \\cdot x^3 + x^2 \\cdot 3x^2 = 2x^4 + 3x^4 = 5x^4$",
							'and $x^2 \\cdot x^3 = x^5$, whose derivative is $5x^4$ ✓'
						],
						{ size: 18, lineH: 40, highlight: 3 }
					),
					wrong: text(400, 300, "the wrong guess: $u' \\cdot v' = 6x^3$ ✗", {
						size: 20,
						tone: 'muted',
						w: 400
					})
				}
			}
		},
		{
			short: 'Linked gears',
			chapter: 'explore',
			title: 'A function inside a function',
			body: [
				'In $y = (3x + 1)^2$, one function sits inside another: first make $u = 3x + 1$, then square it, $y = u^2$. This is a composite function.',
				'Picture linked gears. Turning x drives u, and u drives y. u changes <b>3 times</b> as fast as x. And y changes <b>2u times</b> as fast as u, by the power rule.'
			],
			changes: ['− panel', '+ three linked gears with rate labels'],
			metrics: { u: 'du/dx = 3', v: 'dy/du = 2u', rate: '?' },
			scene: {
				entities: {
					...gears(0),
					capU: text(347, 312, '$u = 3x + 1$', { size: 17, tone: 'accent', w: 110 }),
					capY: text(432, 276, '$y = u^2$', { size: 17, tone: 'teal', w: 70 }),
					eq: text(615, 140, '$y = (3x + 1)^2$', { size: 24, w: 300 }),
					inside: text(615, 190, '$u = 3x + 1$ is inside the square', { size: 17, w: 320 })
				}
			}
		},
		{
			short: 'Rates multiply',
			chapter: 'derive',
			title: 'The chain rule',
			body: [
				'If U turns 3 times for each turn of X, and Y turns 2 times for each turn of U, then Y turns 3 × 2 = <b>6 times</b> for each turn of X. Rates along a chain <b>multiply</b>.',
				"In symbols: $\\dfrac{\\Delta y}{\\Delta x} = \\dfrac{\\Delta y}{\\Delta u} \\times \\dfrac{\\Delta u}{\\Delta x}$, since the Δu's cancel. As the changes shrink, this becomes the <b>chain rule</b>: $\\dfrac{dy}{dx} = \\dfrac{dy}{du} \\times \\dfrac{du}{dx}$."
			],
			changes: ['~ gears turn with turn counters', '+ chain rule panel'],
			metrics: { u: 3, v: 2, rate: 6 },
			scene: {
				entities: {
					...gears(1),
					nX: text(175, 392, 'X turns 1', { size: 17, tone: 'blue' }),
					nU: text(347, 312, 'U turns 3', { size: 17, tone: 'accent' }),
					nY: text(440, 276, 'Y turns 6', { size: 17, tone: 'teal' }),
					chain: panel(
						440,
						40,
						340,
						[
							'$\\dfrac{\\Delta y}{\\Delta x} = \\dfrac{\\Delta y}{\\Delta u} \\times \\dfrac{\\Delta u}{\\Delta x}$',
							"the $\\Delta u$'s cancel, like fractions",
							'$\\Delta x \\to 0$: $\\dfrac{dy}{dx} = \\dfrac{dy}{du} \\times \\dfrac{du}{dx}$'
						],
						{ size: 16, highlight: 2 }
					),
					six: text(610, 250, '3 × 2 = 6', { size: 22, tone: 'result' }),
					fixed: text(610, 290, '(Y uses a fixed ratio of 2', {
						size: 14,
						tone: 'muted',
						bold: false,
						w: 300
					}),
					fixed2: text(610, 312, 'to keep the gears simple)', {
						size: 14,
						tone: 'muted',
						bold: false,
						w: 300
					})
				}
			}
		},
		{
			short: 'Use the chain rule',
			chapter: 'technique',
			title: 'Differentiate (3x + 1)²',
			body: [
				'Outside: the derivative of $u^2$ is $2u$. Inside: the derivative of $3x + 1$ is 3. Multiply: $\\dfrac{dy}{dx} = 2(3x + 1) \\times 3 = 6(3x + 1)$.',
				'At x = 1 the slope is 6 × 4 = <b>24</b>. Expanding first gives $9x^2 + 6x + 1$, with derivative $18x + 6 = 24$ at x = 1. The two ways agree.'
			],
			callout: {
				kind: 'tip',
				text: 'Work from the outside in: differentiate the outer function (leaving the inside alone), then multiply by the derivative of the inside.'
			},
			changes: ['− gears', '+ worked panel', '+ graph with tangent at x = 1'],
			metrics: { u: 3, v: '2u = 8', rate: 24 },
			scene: {
				entities: {
					ax7: axes(C7, { xstep: 0.5, ystep: 5 }),
					c7: plot(
						C7,
						sample(C7, (x) => (3 * x + 1) ** 2, 100),
						{
							tone: 'result',
							label: '$y = (3x + 1)^2$'
						}
					),
					t7: line(C7, 24, -8, { tone: 'accent', width: 3 }),
					p7: point(C7, 1, 16, { tone: 'blue', r: 8, label: '(1, 16)', labelPos: 'nw' }),
					s7: text(342, 232, 'slope 24', { size: 16, tone: 'accent', anchor: 'start' }),
					work: panel(
						430,
						40,
						350,
						[
							'$u = 3x + 1$, $y = u^2$',
							'$\\frac{dy}{du} = 2u$, $\\frac{du}{dx} = 3$',
							'$\\frac{dy}{dx} = 2u \\times 3 = 6(3x + 1)$',
							'at $x = 1$: $6 \\times 4 = 24$',
							'check: $(3x + 1)^2 = 9x^2 + 6x + 1$',
							'$\\to 18x + 6 \\to 24$ ✓'
						],
						{ size: 17, highlight: 3 }
					)
				}
			}
		},
		{
			short: 'Fractions for free',
			chapter: 'derive',
			title: 'The quotient rule from the other two',
			body: [
				"A fraction $\\frac{u}{v}$ is a product: $u \\times v^{-1}$. The chain rule gives the slope of $v^{-1}$: power rule outside ($-v^{-2}$), times the inside's rate ($v'$).",
				"Then the product rule does the rest. Over a common bottom, you get the <b>quotient rule</b>: $\\left(\\dfrac{u}{v}\\right)' = \\dfrac{u'v - uv'}{v^2}$."
			],
			changes: ['− graph', '+ derivation panel'],
			metrics: { u: 'u′', v: 'v′', rate: '(u′v − uv′) ÷ v²' },
			scene: {
				entities: {
					quot: panel(
						150,
						40,
						500,
						[
							'$\\frac{u}{v} = u \\times v^{-1}$',
							"chain rule: $(v^{-1})' = -v^{-2} \\times v'$",
							"product rule: $(uv^{-1})' = u'v^{-1} + u \\times (-v^{-2}v')$",
							"$= \\dfrac{u'}{v} - \\dfrac{uv'}{v^2}$",
							"$= \\dfrac{u'v - uv'}{v^2}$"
						],
						{ size: 20, lineH: 44, highlight: 4 }
					)
				}
			}
		},
		{
			short: 'Use the quotient rule',
			chapter: 'technique',
			title: 'Differentiate x ÷ (x + 1)',
			body: [
				'For $y = \\dfrac{x}{x + 1}$: top u = x and bottom v = x + 1, both with derivative 1.',
				'$\\dfrac{dy}{dx} = \\dfrac{1 \\cdot (x + 1) - x \\cdot 1}{(x + 1)^2} = \\dfrac{1}{(x + 1)^2}$. At x = 1 that is <b>0.25</b>, and a table of shrinking gaps agrees.'
			],
			callout: {
				kind: 'tip',
				text: 'Order matters on top: u′v comes first, then minus uv′. Swapping them flips the sign.'
			},
			changes: ['+ worked panel', '+ graph with tangent at x = 1'],
			metrics: { u: 1, v: 1, rate: 0.25 },
			scene: {
				entities: {
					ax9: axes(Q9, { xstep: 1, ystep: 0.25 }),
					c9: plot(
						Q9,
						sample(Q9, (x) => x / (x + 1), 100),
						{
							tone: 'result',
							label: '$y = \\dfrac{x}{x + 1}$'
						}
					),
					t9: line(Q9, 0.25, 0.25, { tone: 'accent', width: 3 }),
					p9: point(Q9, 1, 0.5, { tone: 'blue', r: 8, label: '(1, 0.5)', labelPos: 'se' }),
					work: panel(
						430,
						40,
						350,
						[
							'$u = x$, $v = x + 1$',
							"$u' = 1$, $v' = 1$",
							'$\\dfrac{1 \\cdot (x+1) - x \\cdot 1}{(x+1)^2} = \\dfrac{1}{(x+1)^2}$',
							'at $x = 1$: $\\frac{1}{4} = 0.25$',
							'table check ($h = 0.0001$): $0.24999$'
						],
						{ size: 17, highlight: 3 }
					)
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				"<ul class=\"takeaways\"><li>Product rule: $(uv)' = u'v + uv'$. Two strips grow; the tiny corner vanishes.</li><li>The derivative of a product is not the product of derivatives.</li><li>Chain rule: $\\frac{dy}{dx} = \\frac{dy}{du} \\times \\frac{du}{dx}$. Rates along a chain multiply, like gears.</li><li>Quotient rule: $\\left(\\frac{u}{v}\\right)' = \\frac{u'v - uv'}{v^2}$, from the product and chain rules.</li><li>Check a new rule on a case you already know.</li></ul>"
			],
			callout: {
				kind: 'next',
				text: 'Next: where the slope is zero, a curve has a peak or a valley. Use this to find the best possible answer.'
			},
			changes: ['+ three summary pictures'],
			metrics: { u: 'u′', v: 'v′', rate: '–' },
			scene: {
				entities: {
					dough: rect(50, 200, 120, 60, { tone: 'given', fill: 0.6 }),
					right: rect(170, 200, 12, 60, { tone: 'accent', fill: 0.6 }),
					top: rect(50, 194, 120, 6, { tone: 'blue', fill: 0.6 }),
					corner: rect(170, 194, 12, 6, { tone: 'error', fill: 0.8 }),
					pCap: text(116, 300, "$(uv)' = u'v + uv'$", { size: 17, w: 180 }),
					gX: spin(320, 230, 72, 24, -8.25, 'blue', 'x'),
					gU: spin(410, 230, 24, 8, -2.25, 'accent', 'u'),
					gY: spin(441, 230, 12, 4, -49.5, 'teal', ''),
					cCap: text(380, 340, '$\\frac{dy}{dx} = \\frac{dy}{du} \\times \\frac{du}{dx}$', {
						size: 18,
						w: 220
					}),
					qCap: panel(
						500,
						180,
						280,
						["$\\left(\\dfrac{u}{v}\\right)' = \\dfrac{u'v - uv'}{v^2}$"],
						{
							size: 22,
							lineH: 50
						}
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'What is the derivative of $(2x + 5)^3$?',
			choices: [
				{ text: '$3(2x + 5)^2$' },
				{ text: '$6(2x + 5)^2$', correct: true },
				{ text: '$2(2x + 5)^3$' }
			],
			explain:
				'Chain rule: the outside gives $3(2x + 5)^2$, then multiply by the inside’s rate, 2. Forgetting that 2 gives $3(2x + 5)^2$.'
		},
		{
			kind: 'number',
			question: 'Use the product rule on $y = x^2(x + 1)$. What is $\\frac{dy}{dx}$ at $x = 1$?',
			answer: 5,
			explain:
				'$u = x^2$, $v = x + 1$: $\\frac{dy}{dx} = 2x(x + 1) + x^2 \\times 1$. At $x = 1$: $4 + 1 = 5$. (Check: $x^3 + x^2$ gives $3x^2 + 2x = 5$.)'
		}
	]
};

export default lesson;
