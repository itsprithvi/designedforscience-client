import type { Entity } from '@dfs/engine';
import { panel, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/04-algebra/04-expanding-brackets.md
 * Rectangles are `rect` polygons, one per piece, so pieces keep their ids
 * (pa/pb for one cut, qa…qd for the four-piece grid) and resize smoothly.
 * The curly brace over the length is a straight bracket of three segments.
 * The 1 × 2 "grid" of step 6 is a `table` with row and column headers.
 */

type Entities = Record<string, Entity>;

/** The garden: 3 tall, lawn x (drawn 5 units) + bed 4, with unit u, top-left (x0, y0). */
function garden(x0: number, y0: number, u: number, o: { cut?: boolean; areas?: boolean } = {}) {
	const h = 3 * u;
	const lw = 5 * u;
	const bw = 4 * u;
	const out: Entities = {
		pa: rect(x0, y0, lw, h, {
			tone: 'result',
			fill: 0.3,
			width: 0,
			label: o.areas ? '$3 \\times x = 3x$' : undefined
		}),
		pb: rect(x0 + lw, y0, bw, h, {
			tone: 'accent',
			fill: 0.3,
			width: 0,
			label: o.areas ? '$3 \\times 4 = 12$' : undefined
		}),
		pOut: rect(x0, y0, lw + bw, h, { fill: 0 })
	};
	if (o.cut)
		out.cut = segment(x0 + lw, y0 - 10, x0 + lw, y0 + h + 10, { dashed: true, width: 2.5 });
	return out;
}

/** A bracket over [x0, x1] at height y (ticks pointing down). */
const brace = (x0: number, x1: number, y: number): Entities => ({
	brA: segment(x0, y, x1, y, { width: 2, tone: 'muted' }),
	brB: segment(x0, y, x0, y + 10, { width: 2, tone: 'muted' }),
	brC: segment(x1, y, x1, y + 10, { width: 2, tone: 'muted' })
});

/** (x + 2)(x + 3) as four pieces: x drawn as `xs` units, unit u, top-left (x0, y0). */
function fourPieces(x0: number, y0: number, xs: number, u: number, labels = true): Entities {
	const X = xs * u;
	const two = 2 * u;
	const three = 3 * u;
	const lab = (t: string, w: number, h: number) => (labels && Math.min(w, h) >= 30 ? t : undefined);
	return {
		qa: rect(x0, y0, X, X, { tone: 'blue', fill: 0.3, label: lab('$x^2$', X, X) }),
		qb: rect(x0, y0 + X, X, three, { tone: 'result', fill: 0.3, label: lab('$3x$', X, three) }),
		qc: rect(x0 + X, y0, two, X, { tone: 'result', fill: 0.3, label: lab('$2x$', two, X) }),
		qd: rect(x0 + X, y0 + X, two, three, {
			tone: 'given',
			fill: 0.5,
			label: lab('$6$', two, three)
		})
	};
}

const lesson: LessonInput = {
	id: 'expanding-brackets',
	title: 'Expanding brackets with area',
	summary:
		'Cut a rectangle into pieces and see why the number outside a bracket multiplies everything inside.',
	minutes: 9,
	level: 'intermediate',
	version: 1,
	requires: ['simplifying-expressions', 'multiplying-and-dividing-integers', 'exponents'],
	metrics: [
		{ key: 'x', label: '$x$' },
		{ key: 'before', label: 'Before' },
		{ key: 'after', label: 'After' }
	],
	goals: [
		{ text: 'Brackets mean "treat this as one number"', step: 2 },
		{ text: '$a(b + c) = ab + ac$: the outside number multiplies every term inside', step: 3 },
		{ text: 'Handle minus signs inside and outside the bracket', step: 6 },
		{ text: 'Expand two brackets with a 2 × 2 area grid', step: 8 }
	],
	steps: [
		{
			short: 'The question',
			chapter: 'problem',
			title: 'What is the area of this garden?',
			body: [
				'A garden is 3 m wide. Its length is a lawn of $x$ m plus a flower bed of 4 m, so $x + 4$ m in total.',
				'Area of a rectangle is width × length, so the area is $3(x + 4)$. Can we write it <b>without the bracket</b>?'
			],
			changes: ['+ garden rectangle', '+ labels', '+ question'],
			metrics: { x: '?', before: '?', after: '?' },
			scene: {
				entities: {
					...garden(130, 140, 50),
					hL: text(105, 215, '3', { size: 24 }),
					top: text(355, 115, '$x + 4$', { size: 26 }),
					q: text(400, 370, 'Area $= 3(x + 4) = ?$', { size: 32, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Brackets',
			chapter: 'explore',
			title: 'A bracket means "one number"',
			body: [
				'A bracket says: <b>treat what is inside as one number</b>. $3(x + 4)$ means 3 times the whole of $x + 4$.',
				'As with $3x$, the $\\times$ sign is hidden when a number touches a bracket.'
			],
			changes: ['+ brace over length', '+ note'],
			metrics: { x: '?', before: '?', after: '?' },
			scene: {
				entities: {
					...garden(130, 140, 50),
					hL: text(105, 215, '3', { size: 24 }),
					...brace(130, 580, 118),
					top: text(355, 90, '$x + 4$', { size: 26 }),
					note: text(400, 370, '$3(x + 4)$ means $3 \\times (x + 4)$', { size: 30 })
				}
			}
		},
		{
			short: 'Cut it',
			chapter: 'derive',
			title: 'Cut the rectangle in two',
			body: [
				'Cut the garden where the lawn meets the flowers. The lawn is $3$ by $x$, area $3x$. The flower bed is $3$ by $4$, area $12$.',
				'The whole is the two parts together. So <b>$3(x + 4) = 3x + 12$</b>. The 3 multiplied both the $x$ and the 4.'
			],
			callout: {
				kind: 'concept',
				text: 'This is the splitting rule (the distributive law): $a(b + c) = ab + ac$. Removing the bracket is called <b>expanding</b>.'
			},
			changes: ['+ cut line', '+ part areas', '+ panel p1'],
			metrics: { x: '?', before: '?', after: '?' },
			scene: {
				entities: {
					...garden(80, 140, 50, { cut: true, areas: true }),
					hL: text(55, 215, '3', { size: 24 }),
					...brace(80, 530, 118),
					top: text(305, 90, '$x + 4$', { size: 26 }),
					bx: text(205, 330, '$x$', { size: 22 }),
					b4: text(430, 330, '4', { size: 22 }),
					p1: panel(570, 150, 200, ['$3(x + 4)$', '$= 3x + 12$'], {
						size: 22,
						lineH: 42,
						highlight: 1
					})
				}
			}
		},
		{
			short: 'Check yourself',
			chapter: 'predict',
			title: 'What is $5(x + 2)$?',
			body: ['The rectangle is 5 tall and $x + 2$ long. Expand $5(x + 2)$.'],
			revealBody: [
				'The two pieces are $5 \\times x = 5x$ and $5 \\times 2 = 10$. So $5(x + 2) =$ <b>$5x + 10$</b>.'
			],
			callout: {
				kind: 'warn',
				text: 'The outside number multiplies <b>every</b> term inside. $5(x + 2)$ is not $5x + 2$: the 2-wide piece is still 5 tall.'
			},
			changes: ['− garden', '+ rectangle g2', '~ labels revealed'],
			metrics: { x: '?', before: '?', after: '?' },
			predict: {
				question: '$5(x + 2) = ?$',
				choices: [
					{ text: '$5x + 2$', hint: 'Look at the small piece. It is 5 tall and 2 wide.' },
					{ text: '$5x + 10$', correct: true },
					{ text: '$7x$', hint: '$5x$ and $10$ are unlike terms; they cannot merge.' }
				]
			},
			scene: { entities: {} },
			live: ({ revealed }) => ({
				scene: {
					entities: {
						pa: rect(140, 110, 240, 200, {
							tone: 'result',
							fill: 0.3,
							label: revealed ? '$5x$' : '?'
						}),
						pb: rect(380, 110, 80, 200, {
							tone: 'accent',
							fill: 0.3,
							label: revealed ? '$10$' : '?'
						}),
						hL: text(115, 210, '5', { size: 24 }),
						top: text(300, 88, '$x + 2$', { size: 24 }),
						bx: text(260, 332, '$x$', { size: 22 }),
						b2: text(420, 332, '2', { size: 22 }),
						q: text(640, 210, revealed ? '$5(x + 2) = 5x + 10$' : '$5(x + 2) = ?$', {
							size: 26,
							tone: revealed ? 'result' : 'unknown'
						})
					}
				}
			})
		},
		{
			short: 'A minus inside',
			chapter: 'technique',
			title: 'Taking a strip away: $4(x - 3)$',
			body: [
				'Start with a rectangle 4 by $x$: area $4x$. Now cut off a strip 4 by 3, area 12.',
				'What is left is 4 by $x - 3$. So <b>$4(x - 3) = 4x - 12$</b>. The 4 still multiplies both terms; the minus sign stays with the 3.'
			],
			changes: ['− g2', '+ rectangle g3', '~ red strip slides away', '+ panel p2'],
			metrics: { x: '?', before: '?', after: '?' },
			scene: {
				entities: {
					ghost: rect(100, 110, 360, 160, { fill: 0, dashed: true, width: 1.5 }),
					pa: rect(100, 110, 240, 160, { tone: 'blue', fill: 0.3, label: '$4(x - 3)$' }),
					pb: rect(520, 110, 120, 160, {
						tone: 'error',
						fill: 0.35,
						label: '$4 \\times 3 = 12$'
					}),
					hL: text(75, 190, '4', { size: 24 }),
					...brace(100, 460, 88),
					top: text(280, 64, '$x$', { size: 24 }),
					bx: text(220, 292, '$x - 3$', { size: 22 }),
					b3: text(580, 292, '3', { size: 22 }),
					p2: panel(230, 340, 340, ['$4(x - 3) = 4x - 12$'], { size: 24, lineH: 44 })
				}
			}
		},
		{
			short: 'A minus outside',
			chapter: 'technique',
			title: '$-2(x - 5)$ and the sign rules',
			body: [
				'Lengths cannot be negative, so we keep the same idea in a table. $-2$ times $x$ is $-2x$.',
				'$-2$ times $-5$: a negative times a negative is <b>positive</b>, so $+10$. Answer: $-2x + 10$. Check with $x = 7$: both forms give $-4$.'
			],
			changes: ['− g3', '+ grid g4', '+ panel p3', '+ check line'],
			metrics: { x: 7, before: '−4', after: '−4' },
			scene: {
				entities: {
					g4: table(
						205,
						80,
						[
							['$\\times$', '$x$', '$-5$'],
							['$-2$', '$-2x$', '$+10$']
						],
						{ colW: 130, rowH: 60, size: 26 }
					),
					p3: panel(
						140,
						250,
						520,
						['$-2(x - 5) = -2x + 10$', '$x = 7$: $-2 \\times (2) = -4$ and $-14 + 10 = -4$ ✓'],
						{ size: 22, lineH: 44 }
					)
				}
			}
		},
		{
			short: 'Two brackets',
			chapter: 'explore',
			title: '$(x + 2)(x + 3)$: a rectangle with two cuts',
			body: [
				'Now both sides have two parts. Cut both ways and you get <b>four pieces</b>.',
				'The big corner is a square with side $x$. Its area is $x \\times x$. As with powers of numbers, we write this $x^2$ and say "$x$ squared". The others are $3x$, $2x$ and $6$.'
			],
			changes: ['− grid g4', '+ rectangle g5 with four pieces'],
			metrics: { x: '?', before: '?', after: '?' },
			scene: {
				entities: {
					...fourPieces(260, 60, 4, 40),
					wx: text(340, 362, '$x$', { size: 22 }),
					w2: text(460, 362, '2', { size: 22 }),
					hx: text(235, 140, '$x$', { size: 22 }),
					h3: text(235, 280, '3', { size: 22 })
				}
			}
		},
		{
			short: 'Collect',
			chapter: 'technique',
			title: 'Add the four pieces',
			body: [
				'Add the pieces: $x^2 + 3x + 2x + 6$. The two strips are like terms: $3x + 2x = 5x$.',
				'So <b>$(x + 2)(x + 3) = x^2 + 5x + 6$</b>. Check with $x = 1$: $3 \\times 4 = 12$ and $1 + 5 + 6 = 12$.'
			],
			callout: {
				kind: 'tip',
				text: 'Every term in the first bracket meets every term in the second. Two terms times two terms gives four products.'
			},
			changes: ['+ panel p4', '+ slider'],
			metrics: { x: 1, before: 12, after: 12 },
			interact: {
				kind: 'slider',
				controls: [{ key: 'x', label: '$x$', min: 1, max: 6, value: 1 }]
			},
			scene: { entities: {} },
			live: (v) => {
				const x = Number(v.x);
				const u = 32;
				const x0 = 90;
				const y0 = 60;
				const before = (x + 2) * (x + 3);
				const after = x * x + 5 * x + 6;
				return {
					scene: {
						entities: {
							...fourPieces(x0, y0, x, u),
							wx: text(x0 + (x * u) / 2, y0 + (x + 3) * u + 20, '$x$', { size: 20 }),
							w2: text(x0 + x * u + u, y0 + (x + 3) * u + 20, '2', { size: 20 }),
							hx: text(x0 - 22, y0 + (x * u) / 2, '$x$', { size: 20 }),
							h3: text(x0 - 22, y0 + x * u + 1.5 * u, '3', { size: 20 }),
							p4: panel(
								420,
								70,
								350,
								[
									'$(x + 2)(x + 3)$',
									'$= x^2 + 3x + 2x + 6$',
									'$= x^2 + 5x + 6$',
									`$x = ${x}$: $${x + 2} \\times ${x + 3} = ${before}$`,
									`$${x * x} + ${5 * x} + 6 = ${after}$`
								],
								{ size: 20, lineH: 40, highlight: 1 }
							)
						}
					},
					metrics: { x, before, after }
				};
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A number outside a bracket <b>multiplies every term inside</b>: $3(x + 4) = 3x + 12$.</li><li>Signs follow the integer rules: $-2(x - 5) = -2x + 10$.</li><li>Two brackets: every term meets every term, then collect like terms.</li><li>$x \\times x$ is written $x^2$, the area of a square of side $x$.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: squaring a whole bracket, $(a + b)^2$, and other patterns worth spotting.'
			},
			changes: ['~ summary view'],
			metrics: { x: 1, before: 12, after: 12 },
			scene: {
				entities: {
					pa: rect(40, 150, 150, 90, { tone: 'result', fill: 0.3, label: '$3x$' }),
					pb: rect(190, 150, 120, 90, { tone: 'accent', fill: 0.3, label: '$12$' }),
					gEq: text(175, 290, '$3(x + 4) = 3x + 12$', { size: 22 }),
					...fourPieces(480, 80, 4, 30),
					fEq: text(570, 380, '$x^2 + 5x + 6$', { size: 26, tone: 'result' })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Expand $-3(2x - 4)$.',
			choices: [
				{ text: '$-6x - 12$' },
				{ text: '$-6x + 12$', correct: true },
				{ text: '$-6x - 4$' }
			],
			explain: 'Multiply every term by −3: $-3 \\times 2x = -6x$ and $-3 \\times (-4) = +12$.'
		},
		{
			kind: 'choice',
			question: 'Expand $(x + 4)(x - 1)$.',
			choices: [
				{ text: '$x^2 - 4$' },
				{ text: '$x^2 + 5x - 4$' },
				{ text: '$x^2 + 3x - 4$', correct: true }
			],
			explain: 'Four pieces: $x^2 - x + 4x - 4$. Collect like terms: $x^2 + 3x - 4$.'
		}
	]
};

export default lesson;
