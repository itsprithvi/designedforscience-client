import type { Entity } from '@dfs/engine';
import {
	at,
	box,
	counter,
	dot,
	jump,
	numberLine,
	panel,
	polygon,
	rect,
	text,
	tree
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/04-algebra/02-substitution.md
 * The kit has no car counter or `exprTree`, so the taxi is drawn from a
 * rectangle, a roof polygon and two wheel counters, and the expression
 * tree is the kit's `tree` with each collapsed value written beside its node.
 * "Lifting the box out" is shown by the box moving up above the expression
 * while the bracketed number takes its place.
 */

type Entities = Record<string, Entity>;

/** A taxi centred at (x, y): body, roof with a TAXI sign, two wheels. */
const taxi = (x: number, y: number): Entities => ({
	txBody: rect(x - 75, y - 20, 150, 46, { tone: 'given', fill: 0.8 }),
	txRoof: polygon([x - 42, y - 20, x - 26, y - 52, x + 30, y - 52, x + 46, y - 20], {
		tone: 'given',
		fill: 0.8
	}),
	txSign: text(x + 2, y - 36, 'TAXI', { size: 14 }),
	txW1: counter(x - 42, y + 28, { r: 14, tone: 'ink' }),
	txW2: counter(x + 42, y + 28, { r: 14, tone: 'ink' })
});

/** An expression tree; collapsed values are separate texts beside the nodes. */
type Node = { id: string; x: number; y: number; label: string };
const exprTree = (nodes: Node[], edges: [string, string][]) => tree(nodes, edges, { r: 24 });

const LINE = { x: 80, y: 330, width: 640, min: -5, max: 15 };

const lesson: LessonInput = {
	id: 'substitution',
	title: 'Substituting values',
	summary: 'Put a real number into the box and watch a recipe turn into an answer.',
	minutes: 8,
	level: 'intermediate',
	version: 1,
	requires: ['variables-and-expressions', 'order-of-operations'],
	metrics: [
		{ key: 'k', label: 'Distance' },
		{ key: 'fare', label: 'Fare' }
	],
	goals: [
		{ text: 'Substituting means replacing every copy of a box with its number', step: 2 },
		{ text: 'Use the order of operations after substituting', step: 3 },
		{ text: 'Wrap the number in brackets so negatives behave', step: 5 },
		{ text: 'Substitute into expressions with two variables', step: 7 }
	],
	steps: [
		{
			short: 'The question',
			chapter: 'problem',
			title: 'What does a 5 km taxi ride cost?',
			body: [
				'A taxi charges ₹30 to start, plus ₹12 for each kilometre. If the ride is $k$ km, the fare is $30 + 12k$ rupees.',
				'Your ride is 5 km. <b>How much will it cost?</b>'
			],
			changes: ['+ taxi', '+ fare expression', '+ question'],
			metrics: { k: '?', fare: '?' },
			scene: {
				entities: {
					...taxi(130, 230),
					e1: text(470, 230, 'Fare $= 30 + 12$', { size: 34, anchor: 'end' }),
					bk: box(508, 230, '$k$', { size: 50, tone: 'unknown' }),
					q: text(400, 360, '$k = 5$ km. Fare $= ?$', { size: 30, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Swap in the number',
			chapter: 'technique',
			title: 'Take out the box, put in the number',
			body: [
				'To <b>substitute</b> means to replace the box with the number it holds. Here $k$ holds 5.',
				'Remember that $12k$ means $12 \\times k$. When the box leaves, the hidden $\\times$ comes back: $12 \\times (5)$.'
			],
			callout: {
				kind: 'warn',
				text: '$12k$ with $k = 5$ is $12 \\times 5$, not 125. Writing the number next to 12 would make a different number.'
			},
			changes: ['− box k', '+ number (5)', '+ panel line 2'],
			metrics: { k: 5, fare: '?' },
			scene: {
				entities: {
					...taxi(110, 120),
					e1: text(390, 260, 'Fare $= 30 + 12 \\times$', { size: 30, anchor: 'end' }),
					n5: text(414, 260, '$(5)$', { size: 30, tone: 'result', anchor: 'start' }),
					bk: box(436, 170, '$k$', { size: 50, tone: 'muted' }),
					p1: panel(530, 90, 240, ['$30 + 12k$', '$= 30 + 12 \\times (5)$'], { highlight: 1 }),
					q: text(300, 370, '$k = 5$ km. Fare $= ?$', { size: 28, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Work it out',
			chapter: 'technique',
			title: 'Now follow the order of operations',
			body: [
				'Now it is an ordinary calculation. Multiplication comes before addition (BODMAS / PEMDAS): $12 \\times 5 = 60$.',
				'Then $30 + 60 = 90$. The 5 km ride costs <b>₹90</b>.'
			],
			changes: ['+ exprTree', '~ tree collapses', '+ panel lines 3–4'],
			metrics: { k: 5, fare: 90 },
			scene: {
				entities: {
					...taxi(110, 120),
					tag: text(110, 200, '₹90', { size: 26, tone: 'result' }),
					t1: exprTree(
						[
							{ id: 'add', x: 330, y: 170, label: '$+$' },
							{ id: 'a30', x: 260, y: 260, label: '30' },
							{ id: 'mul', x: 400, y: 260, label: '$\\times$' },
							{ id: 'm12', x: 360, y: 350, label: '12' },
							{ id: 'm5', x: 440, y: 350, label: '5' }
						],
						[
							['add', 'a30'],
							['add', 'mul'],
							['mul', 'm12'],
							['mul', 'm5']
						]
					),
					vMul: text(450, 260, '$= 60$', { size: 24, tone: 'result', anchor: 'start' }),
					vAdd: text(380, 170, '$= 90$', { size: 24, tone: 'result', anchor: 'start' }),
					p1: panel(
						530,
						90,
						240,
						['$30 + 12k$', '$= 30 + 12 \\times (5)$', '$= 30 + 60$', '$= 90$'],
						{ highlight: 3 }
					)
				}
			}
		},
		{
			short: 'Try one',
			chapter: 'predict',
			title: 'If $x = 4$, what is $10 - 2x$?',
			body: ['Put 4 into the box. What is the value of $10 - 2x$?'],
			revealBody: [
				'After substituting we get $10 - 2 \\times (4)$. Multiply first: $2 \\times 4 = 8$. Then $10 - 8 =$ <b>2</b>.'
			],
			changes: ['+ new expression', '~ tree collapses (after answer)'],
			metrics: { k: '–', fare: '–' },
			predict: {
				question: 'If $x = 4$, what is $10 - 2x$?',
				choices: [
					{ text: '32', hint: 'You did $10 - 2$ first. Multiplication comes before subtraction.' },
					{ text: '2', correct: true },
					{
						text: '6',
						hint: 'That is $10 - 4$. Remember $2x$ means $2 \\times x$, which is 8.'
					}
				]
			},
			scene: {
				entities: {
					e2: text(400, 110, '$10 - 2$', { size: 40, anchor: 'end' }),
					bx: box(436, 110, '$x$', { size: 54, tone: 'unknown' }),
					q: text(400, 210, '$x = 4$', { size: 30, tone: 'unknown' })
				}
			},
			live: ({ revealed }) =>
				revealed
					? {
							scene: {
								entities: {
									e2: text(400, 80, '$10 - 2 \\times$', { size: 36, anchor: 'end' }),
									n4: text(408, 80, '$(4)$', { size: 36, tone: 'result', anchor: 'start' }),
									t2: exprTree(
										[
											{ id: 'sub', x: 360, y: 180, label: '$-$' },
											{ id: 's10', x: 290, y: 270, label: '10' },
											{ id: 'mul', x: 430, y: 270, label: '$\\times$' },
											{ id: 'm2', x: 390, y: 360, label: '2' },
											{ id: 'm4', x: 470, y: 360, label: '4' }
										],
										[
											['sub', 's10'],
											['sub', 'mul'],
											['mul', 'm2'],
											['mul', 'm4']
										]
									),
									vMul: text(480, 270, '$= 8$', { size: 26, tone: 'result', anchor: 'start' }),
									vSub: text(410, 180, '$= 2$', { size: 26, tone: 'result', anchor: 'start' })
								}
							}
						}
					: {}
		},
		{
			short: 'Why brackets?',
			chapter: 'derive',
			title: 'Brackets keep a negative number in one piece',
			body: [
				'Now let $x = -3$. Without brackets we get "$10 - -3$": two signs crash together, and many people drop one and get 7.',
				'With brackets, $10 - (-3)$ is clear. Taking away a negative moves right: $10 - (-3) = 13$. So <b>always wrap the number in brackets</b> when it goes into a box.'
			],
			callout: {
				kind: 'tip',
				text: 'Same with multiplication: $2x$ with $x = -3$ is $2 \\times (-3)$, two lots of $-3$, which is $-6$. Without brackets, "$2 - 3$" looks like a subtraction.'
			},
			changes: ['+ toggle A/B', '+ number line walk'],
			metrics: { k: '–', fare: '–' },
			interact: {
				kind: 'toggle',
				key: 'form',
				label: 'Version',
				value: 'B',
				options: [
					{ value: 'A', label: 'A: no brackets' },
					{ value: 'B', label: 'B: brackets' }
				]
			},
			scene: { entities: {} },
			live: (v) => {
				const b = String(v.form) !== 'A';
				const end = b ? 13 : 7;
				return {
					scene: {
						entities: {
							e3: text(360, 60, '$10 -$', { size: 34, anchor: 'end' }),
							bx: box(394, 60, '$x$', { size: 48, tone: 'unknown' }),
							xv: text(540, 60, '$x = -3$', { size: 28, tone: 'given' }),
							form: b
								? text(400, 150, 'with brackets: $10 - (-3) = 13$', { size: 28, tone: 'result' })
								: text(380, 150, 'without brackets: $10 - -3$', { size: 28 }),
							...(b ? {} : { qm: text(620, 150, '?', { size: 36, tone: 'error' }) }),
							l1: numberLine({ ...LINE, labelEvery: 5 }),
							d0: dot(at(LINE, 10), LINE.y, { tone: 'given' }),
							j1: jump(at(LINE, 10), at(LINE, end), LINE.y, {
								height: 70,
								tone: b ? 'result' : 'error',
								dashed: !b,
								label: b ? '13' : '7?'
							}),
							d1: dot(at(LINE, end), LINE.y, { tone: b ? 'result' : 'error' })
						}
					},
					metrics: { k: '–', fare: '–' }
				};
			}
		},
		{
			short: 'Same box',
			chapter: 'prove',
			title: 'Every copy of the box gets the same number',
			body: [
				'If $x$ appears twice, both copies get the same number. Here is why it must be so.',
				'We know $x + x = 2x$. If we put 5 in the first box and something else in the second, the two sides would stop matching. Putting <b>the same number in every copy</b> keeps $x + x$ and $2x$ equal.'
			],
			changes: ['− number line', '+ two rows', '+ slider'],
			metrics: { k: '–', fare: '–' },
			interact: {
				kind: 'slider',
				controls: [{ key: 'x', label: '$x$', min: -5, max: 10, value: 5 }]
			},
			scene: { entities: {} },
			live: (v) => {
				const x = Number(v.x);
				const n = `(${x})`;
				return {
					scene: {
						entities: {
							bx: box(240, 130, '$x$', { size: 64, tone: 'unknown' }),
							plus: text(320, 130, '$+$', { size: 34 }),
							bx2: box(400, 130, '$x$', { size: 64, tone: 'unknown' }),
							eq: text(450, 130, '$= 2x$', { size: 34, anchor: 'start' }),
							r1: text(220, 290, `$${n} + ${n} = ${2 * x}$`, { size: 30, tone: 'result' }),
							r2: text(580, 290, `$2 \\times ${n} = ${2 * x}$`, { size: 30, tone: 'result' })
						}
					},
					metrics: { k: '–', fare: '–' }
				};
			}
		},
		{
			short: 'Two boxes',
			chapter: 'technique',
			title: 'A recipe with two variables',
			body: [
				'The <b>perimeter</b> of a shape is the distance all the way round it. For a rectangle with length $l$ and width $w$, it is $P = 2l + 2w$.',
				'Two boxes, two numbers. With $l = 7$ cm and $w = 3$ cm: $2 \\times 7 + 2 \\times 3 = 14 + 6 = 20$ cm.'
			],
			changes: ['− rows', '+ rectangle', '+ panel p2'],
			metrics: { k: '–', fare: '–' },
			scene: {
				entities: {
					e4: text(220, 80, '$P = 2l + 2w$', { size: 32 }),
					r1: rect(80, 170, 280, 120, {
						tone: 'blue',
						sideLabels: ['$l = 7$', '$w = 3$', '$l = 7$', '$w = 3$']
					}),
					p2: panel(
						470,
						110,
						290,
						['$l = 7$, $w = 3$', '$2 \\times (7) + 2 \\times (3)$', '$= 14 + 6$', '$= 20$'],
						{ highlight: 3, size: 20, lineH: 40 }
					)
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>To <b>substitute</b>, replace the box with its number.</li><li>The hidden $\\times$ comes back: $12k$ becomes $12 \\times (5)$.</li><li>Put the number in <b>brackets</b>, especially if it is negative.</li><li>Then follow the order of operations.</li><li>The same letter gets the same number everywhere.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: function machines, where a number goes in, a rule is applied, and a number comes out.'
			},
			changes: ['~ summary view'],
			metrics: { k: 5, fare: 90 },
			scene: {
				entities: {
					...taxi(150, 210),
					tag: text(150, 120, '₹90', { size: 28, tone: 'result' }),
					sum: text(530, 190, '$30 + 12 \\times (5) = 90$', { size: 32 }),
					neg: text(530, 300, '$x = -3$: $10 - (-3) = 13$', { size: 22, tone: 'muted' })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question: 'If $a = -3$, what is $a^2 + 2a$?',
			answer: 3,
			explain: '$(-3)^2 + 2 \\times (-3) = 9 - 6 = 3$. Brackets keep the negative in one piece.'
		},
		{
			kind: 'choice',
			question: 'If $x = -2$, what is $5 - x$?',
			choices: [{ text: '3' }, { text: '7', correct: true }, { text: '−7' }],
			explain: '$5 - (-2) = 5 + 2 = 7$.'
		}
	]
};

export default lesson;
