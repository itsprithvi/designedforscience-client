import type { Entity } from '@dfs/engine';
import { at, dot, grid, numberLine, panel, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/04-algebra/12-solving-quadratics-by-factoring.md
 * The rug keeps the id "rug" so it resizes from the x by (x + 3) sketch to
 * the 5 by 8 answer. Side labels are polygon side labels.
 */

type Entities = Record<string, Entity>;

const P2 = [
	'$x^2 + 3x = 40$',
	'$x^2 + 3x - 40 = 0$ (take 40 from both)',
	'$(x + 8)(x - 5) = 0$ ($8 \\times -5 = -40$, $8 + (-5) = 3$)',
	'$x = -8$ or $x = 5$'
];

/** The 5 m by 8 m rug, 28 units per metre. */
const rug58 = (x: number, y: number): Entities => ({
	rug: rect(x, y, 224, 140, {
		tone: 'teal',
		fill: 0.3,
		sideLabels: ['8 m', '', '', '5 m'],
		label: '$5 \\times 8 = 40$ ✓'
	})
});

const L1 = { x: 120, y: 270, width: 560, min: 0, max: 8, step: 1 };
const L2 = { x: 120, y: 300, width: 560, min: -5, max: 5, step: 1 };

const lesson: LessonInput = {
	id: 'solving-quadratics-by-factoring',
	title: 'Quadratics: the zero-product idea',
	summary:
		'If two numbers multiply to zero, one of them must be zero, and that one fact solves quadratic equations.',
	minutes: 9,
	level: 'intermediate',
	version: 1,
	requires: ['factorisation'],
	metrics: [
		{ key: 'x', label: '$x$' },
		{ key: 'left', label: 'Value' },
		{ key: 'sols', label: 'Answers' }
	],
	goals: [
		{ text: 'A quadratic equation has an $x^2$ term and no higher power', step: 2 },
		{ text: 'If $A \\times B = 0$, then $A = 0$ or $B = 0$', step: 4 },
		{
			text: 'Solve by making one side 0, factorising, and setting each bracket to 0',
			step: 6
		},
		{ text: 'Never divide by $x$: you can lose a solution', step: 7 }
	],
	steps: [
		{
			short: 'The question',
			chapter: 'problem',
			title: 'How wide is the rug?',
			body: [
				'A rug is 3 m longer than it is wide. Its area is 40 m². Let the width be $x$ m, so the length is $x + 3$ m.',
				'Area is width × length, so $x(x + 3) = 40$. <b>What is $x$?</b>'
			],
			changes: ['+ rug rectangle', '+ labels', '+ equation'],
			metrics: { x: '?', left: '?', sols: '–' },
			scene: {
				entities: {
					rug: rect(240, 80, 320, 200, {
						tone: 'teal',
						fill: 0.3,
						sideLabels: ['$x + 3$', '', '', '$x$'],
						label: '40 m²'
					}),
					q: text(400, 360, '$x(x + 3) = 40$, $x = ?$', { size: 30, tone: 'unknown', w: 400 })
				}
			}
		},
		{
			short: 'Quadratic',
			chapter: 'explore',
			title: 'An equation with $x^2$',
			body: [
				'Expand the bracket: $x^2 + 3x = 40$. An equation whose highest power of $x$ is $x^2$ is called a <b>quadratic equation</b>.',
				'The balancing moves alone cannot free $x$ here, because $x$ appears both squared and on its own. We need a new idea.'
			],
			changes: ['+ panel p1'],
			metrics: { x: '?', left: '$x^2 + 3x$', sols: '–' },
			scene: {
				entities: {
					p1: panel(240, 120, 320, ['$x(x + 3) = 40$', '$x^2 + 3x = 40$'], {
						size: 24,
						lineH: 50,
						highlight: 1
					}),
					arrow: segment(300, 290, 280, 236, { arrow: 'end', tone: 'accent' }),
					note: text(320, 310, 'highest power: 2', { size: 18, tone: 'accent' })
				}
			}
		},
		{
			short: 'Zero',
			chapter: 'predict',
			title: 'Two numbers multiply to 0. What do you know?',
			body: [
				'Two numbers, $A$ and $B$, multiply to give 0. What must be true about them?',
				'Think about it before choosing.'
			],
			changes: ['− rug', '+ A × B = 0', '+ rectangle g1'],
			metrics: { x: '–', left: '–', sols: '–' },
			predict: {
				question: 'If $A \\times B = 0$, which must be true?',
				choices: [
					{ text: '$A = 0$ and $B = 0$', hint: '$0 \\times 7 = 0$ too. Only one needs to be 0.' },
					{ text: '$A = 0$ or $B = 0$ (or both)', correct: true },
					{ text: '$A = B$', hint: '$0 \\times 5 = 0$, but 0 and 5 are not equal.' }
				]
			},
			scene: {
				entities: {
					q: text(400, 80, '$A \\times B = 0$', { size: 40, tone: 'unknown' }),
					g1: grid(310, 170, 4, 4, {
						cell: 45,
						shaded: 16,
						tone: 'teal',
						topLabel: '$A$',
						leftLabel: '$B$'
					}),
					area: text(400, 260, 'area 0', { size: 22 })
				}
			}
		},
		{
			short: 'Why',
			chapter: 'prove',
			title: 'Only a zero side gives zero area',
			body: [
				'Picture $A \\times B$ as a rectangle. If both sides have some length, the rectangle has some area, so the product is not 0.',
				'The area only becomes 0 when a side <b>shrinks to 0</b>. So if $A \\times B = 0$, then $A = 0$ or $B = 0$. This is the <b>zero-product property</b>.'
			],
			callout: {
				kind: 'tip',
				text: 'This works with negative numbers too: a product of non-zero numbers is never 0. Only 0 makes 0.'
			},
			changes: ['+ sliders A and B'],
			metrics: { x: '–', left: '–', sols: '–' },
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'a', label: '$A$', min: 0, max: 6, value: 4 },
					{ key: 'b', label: '$B$', min: 0, max: 6, value: 3 }
				]
			},
			scene: { entities: {} },
			live: (v) => {
				const a = Number(v.a);
				const b = Number(v.b);
				return {
					scene: {
						entities: {
							g1: grid(90, 110, b, a, {
								cell: 45,
								shaded: a * b,
								tone: 'teal',
								topLabel: `$A = ${a}$`,
								leftLabel: `$B = ${b}$`
							}),
							area: text(600, 170, `$${a} \\times ${b} = ${a * b}$`, {
								size: 32,
								tone: a * b ? 'ink' : 'result'
							}),
							rule: text(600, 260, '$A \\ne 0$ and $B \\ne 0$ → $A \\times B \\ne 0$', {
								size: 18,
								w: 320
							})
						}
					},
					metrics: { x: '–', left: '–', sols: '–' }
				};
			}
		},
		{
			short: 'Use it',
			chapter: 'technique',
			title: 'Solve $(x - 2)(x - 5) = 0$',
			body: [
				'Two brackets multiply to 0. So one of them is 0. Either $x - 2 = 0$, giving $x = 2$, or $x - 5 = 0$, giving $x = 5$.',
				'Both work. A quadratic can have <b>two solutions</b>.'
			],
			changes: ['− grid', '+ e1 split into two cases', '+ number line with two dots', '+ checks'],
			metrics: { x: '2, 5', left: 0, sols: 2 },
			scene: {
				entities: {
					e1: text(400, 45, '$(x - 2)(x - 5) = 0$', { size: 30 }),
					a1: segment(360, 72, 230, 108, { arrow: 'end', tone: 'muted' }),
					a2: segment(440, 72, 570, 108, { arrow: 'end', tone: 'muted' }),
					c1: panel(70, 115, 300, ['$x - 2 = 0$ → $x = 2$'], { size: 20 }),
					c2: panel(430, 115, 300, ['$x - 5 = 0$ → $x = 5$'], { size: 20 }),
					l1: numberLine(L1),
					d1: dot(at(L1, 2), L1.y, { tone: 'result', label: '2' }),
					d2: dot(at(L1, 5), L1.y, { tone: 'result', label: '5' }),
					k1: text(220, 360, '$x = 2$: $0 \\times (-3) = 0$ ✓', {
						size: 18,
						tone: 'result',
						w: 300
					}),
					k2: text(580, 360, '$x = 5$: $3 \\times 0 = 0$ ✓', { size: 18, tone: 'result', w: 300 })
				}
			}
		},
		{
			short: 'Make it zero',
			chapter: 'technique',
			title: 'Back to the rug: get 0 on one side first',
			body: [
				'The zero-product idea needs a 0, so first take 40 from both sides: $x^2 + 3x - 40 = 0$. Factorise: $(x + 8)(x - 5) = 0$.',
				'So $x = -8$ or $x = 5$. A width cannot be negative, so the rug is <b>5 m wide</b> and 8 m long. Check: $5 \\times 8 = 40$ ✓.'
			],
			callout: {
				kind: 'warn',
				text: '$x(x + 3) = 40$ does not mean $x = 40$ or $x + 3 = 40$. Two numbers can multiply to 40 in many ways. Only 0 forces one factor to be 0.'
			},
			changes: ['− number line', '+ panel p2', '+ rug returns with numbers'],
			metrics: { x: 5, left: 40, sols: 2 },
			scene: {
				entities: {
					p2: panel(30, 40, 480, P2, { size: 16, lineH: 40, highlight: 3 }),
					...rug58(550, 70),
					neg: text(130, 290, '$x = -8$', { size: 22, tone: 'error' }),
					strike: segment(85, 290, 175, 290, { tone: 'error', width: 3 }),
					why: text(330, 290, 'a width cannot be negative', {
						size: 18,
						tone: 'error',
						bold: false
					})
				}
			}
		},
		{
			short: 'Never divide by x',
			chapter: 'insight',
			title: '$x^2 = 3x$: where did a solution go?',
			body: [
				'It is tempting to divide both sides of $x^2 = 3x$ by $x$ and get $x = 3$. But dividing by 0 is not allowed, and $x$ <b>might be 0</b>.',
				'Factorise instead: $x^2 - 3x = 0$, so $x(x - 3) = 0$. Then $x = 0$ or $x = 3$. Check $x = 0$: both sides are 0 ✓. Dividing threw that answer away.'
			],
			callout: {
				kind: 'warn',
				text: 'Never divide both sides by $x$ (or by a bracket with $x$ in it). Move everything to one side and factorise.'
			},
			changes: ['− rug and panel', '+ two columns', '+ check for x = 0'],
			metrics: { x: '0, 3', left: 0, sols: 2 },
			scene: {
				entities: {
					h1: text(210, 60, 'dividing', { size: 22, tone: 'error' }),
					h2: text(590, 60, 'factorising', { size: 22, tone: 'result' }),
					c1: panel(60, 90, 300, ['$x^2 = 3x$', '÷ $x$: $x = 3$'], { size: 20, lineH: 44 }),
					c2: panel(440, 90, 300, ['$x^2 - 3x = 0$', '$x(x - 3) = 0$', '$x = 0$ or $x = 3$'], {
						size: 20,
						lineH: 44,
						highlight: 2
					}),
					lost: text(210, 230, 'lost $x = 0$ ✗', { size: 20, tone: 'error' }),
					check: text(590, 280, '$0^2 = 0$ and $3 \\times 0 = 0$ ✓', {
						size: 18,
						tone: 'result',
						w: 300
					})
				}
			}
		},
		{
			short: 'Squares',
			chapter: 'technique',
			title: '$x^2 - 9 = 0$ and $x^2 - 6x + 9 = 0$',
			body: [
				'$x^2 - 9 = 0$ is a difference of squares: $(x + 3)(x - 3) = 0$, so $x = 3$ or $x = -3$. Both square to 9.',
				'But $x^2 - 6x + 9 = (x - 3)^2$. Both brackets give $x = 3$, so there is <b>only one solution</b>. Later you will meet quadratics with none.'
			],
			changes: ['− columns', '+ toggle of two cases', '+ number line'],
			metrics: { x: '−3 and 3', left: 0, sols: 2 },
			interact: {
				kind: 'toggle',
				key: 'case',
				label: 'Equation',
				value: 'A',
				options: [
					{ value: 'A', label: '$x^2 - 9 = 0$' },
					{ value: 'B', label: '$x^2 - 6x + 9 = 0$' }
				]
			},
			scene: { entities: {} },
			live: (v) => {
				const a = String(v.case) !== 'B';
				return {
					scene: {
						entities: {
							work: panel(
								200,
								50,
								400,
								a
									? ['$x^2 - 9 = 0$', '$(x + 3)(x - 3) = 0$', '$x = -3$ or $x = 3$']
									: ['$x^2 - 6x + 9 = 0$', '$(x - 3)(x - 3) = 0$', '$x = 3$'],
								{ size: 20, highlight: 2 }
							),
							l2: numberLine(L2),
							// Case B: d1 slides onto d2 (one repeated root), so only d2 keeps a label.
							d1: dot(at(L2, a ? -3 : 3), L2.y, { tone: 'result', label: a ? '−3' : undefined }),
							d2: dot(at(L2, 3), L2.y, { tone: 'result', label: '3' }),
							note: text(400, 380, a ? 'two solutions' : 'both brackets give the same answer', {
								size: 18,
								tone: 'muted',
								bold: false
							})
						}
					},
					metrics: a ? { x: '−3 and 3', left: 0, sols: 2 } : { x: 3, left: 0, sols: 1 }
				};
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A <b>quadratic equation</b> has $x^2$ as its highest power.</li><li>If $A \\times B = 0$, then $A = 0$ or $B = 0$.</li><li>Steps: make one side 0, factorise, set each bracket to 0.</li><li><b>Never divide by $x$</b>: you may lose $x = 0$.</li><li>Check answers, and reject any that make no sense in the story.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: what if the quadratic will not factorise nicely? Complete the square.'
			},
			changes: ['~ summary view'],
			metrics: { x: 5, left: 40, sols: 2 },
			scene: {
				entities: {
					...rug58(50, 80),
					card: text(160, 320, '$A \\times B = 0 \\Rightarrow A = 0$ or $B = 0$', {
						size: 18,
						tone: 'accent',
						w: 280
					}),
					p2: panel(320, 70, 460, P2, { size: 15, lineH: 40, highlight: 3 })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Solve $(x + 4)(x - 1) = 0$.',
			choices: [
				{ text: '$x = 4$ or $x = -1$' },
				{ text: '$x = -4$ or $x = 1$', correct: true },
				{ text: '$x = -4$ only' }
			],
			explain: 'Set each bracket to 0: $x + 4 = 0$ gives $-4$, and $x - 1 = 0$ gives $1$.'
		},
		{
			kind: 'choice',
			question: 'Solve $x^2 = 5x$.',
			choices: [
				{ text: '$x = 5$ only' },
				{ text: '$x = 0$ only' },
				{ text: '$x = 0$ or $x = 5$', correct: true }
			],
			explain: '$x^2 - 5x = 0$, so $x(x - 5) = 0$. Dividing by $x$ would lose the answer $x = 0$.'
		},
		{
			kind: 'number',
			question: 'A rug is $x$ m wide and $(x + 3)$ m long, with area 40 m². How wide is it?',
			answer: 5,
			unit: 'm',
			explain: '$x^2 + 3x - 40 = 0$ gives $(x + 8)(x - 5) = 0$. A width can’t be −8, so $x = 5$.'
		}
	]
};

export default lesson;
