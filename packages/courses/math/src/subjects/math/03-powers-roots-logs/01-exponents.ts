import type { Entity } from '@dfs/engine';
import { bar, chart, counter, grid, rect, segment, table, text } from '@dfs/kit-math-2d';
import { isoCube } from '@dfs/kit-iso-3d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/03-powers-roots-logs/01-exponents.md
 * The paper is a stack of thin strips L0…L31 that keep their ids, so the
 * stack grows fold by fold. The 2 × 2 × 2 cube is an isoCube of 8 unit
 * blocks.
 */

type Entities = Record<string, Entity>;

const PITCH = 6;

/** A stack of `n` paper layers (n ≤ 32), bottom at y = `bottom`. */
function stack(n: number, x = 80, w = 200, bottom = 380): Entities {
	const out: Entities = {};
	for (let i = 0; i < n; i++)
		out[`L${i}`] = rect(x, bottom - (i + 1) * PITCH, w, 4, { tone: 'given', fill: 0.7, width: 1 });
	return out;
}

/** A cube of n × n × n unit blocks (isometric), bottom corner at (ox, oy + n·s). */
const blocks = (ox: number, oy: number, n: number, s: number) =>
	isoCube({ ox, oy, s }, n, { count: n ** 3, tone: 'given' });

const foldRows = (k: number) => [
	['Folds', 'Layers', ''],
	...Array.from({ length: k + 1 }, (_, i) => [String(i), String(2 ** i), i ? '× 2' : ''])
];

const lesson: LessonInput = {
	id: 'exponents',
	title: 'Powers: repeated multiplication',
	summary:
		'Fold a sheet of paper in half five times and count the layers. That count is a power, and powers grow astonishingly fast.',
	minutes: 8,
	level: 'beginner',
	version: 1,
	requires: ['multiplication-as-repeated-addition'],
	metrics: [
		{ key: 'base', label: 'Base' },
		{ key: 'exponent', label: 'Exponent' },
		{ key: 'value', label: 'Value' }
	],
	goals: [
		{ text: 'Write repeated multiplication as a power, and name the base and exponent', step: 3 },
		{ text: 'Work out a power by multiplying, not by multiplying base × exponent', step: 4 },
		{ text: 'Explain why a power of 10 is 1 followed by that many zeros', step: 8 },
		{ text: 'See how fast powers grow compared with multiplication', step: 9 }
	],
	steps: [
		{
			short: 'The question',
			chapter: 'problem',
			title: 'Fold paper in half 5 times. How many layers?',
			body: [
				'Take a sheet of paper. Fold it in half. Then fold the folded sheet in half again. Keep going until you have folded it 5 times.',
				'How many layers of paper are in the stack now?'
			],
			changes: ['+ one layer of paper', '+ question 5 folds → ? layers'],
			metrics: { base: '?', exponent: '?', value: '?' },
			scene: {
				entities: {
					...stack(1),
					folds: text(180, 405, 'folds: 0', { size: 18, tone: 'muted' }),
					q: text(560, 200, '5 folds → ? layers', { size: 32, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Doubling',
			chapter: 'explore',
			title: 'Every fold doubles the layers',
			body: [
				'One fold: 2 layers. Two folds: each of those 2 layers is doubled, so 4. Three folds: 8.',
				'Every fold <b>multiplies the layers by 2</b>. After 3 folds you have $2 \\times 2 \\times 2 = 8$ layers.'
			],
			changes: ['~ paper folds three times', '+ table rows for 0–3 folds'],
			metrics: { base: 2, exponent: 3, value: 8 },
			scene: {
				entities: {
					...stack(8),
					folds: text(180, 405, 'folds: 3', { size: 18, tone: 'muted' }),
					tab: table(420, 100, foldRows(3), { colW: [90, 90, 70], highlightRow: 4 })
				}
			}
		},
		{
			short: 'Short way',
			chapter: 'insight',
			title: '$2 \\times 2 \\times 2 \\times 2 \\times 2 = 2^5$',
			body: [
				'Five folds give $2 \\times 2 \\times 2 \\times 2 \\times 2 = 32$ layers. Mathematicians write this as $2^5$, said “2 to the power 5”.',
				'The big number, 2, is the <b>base</b>: the number being multiplied. The small raised number, 5, is the <b>exponent</b>: how many copies of the base are multiplied. The exponent is also called the <b>power</b> or <b>index</b>.'
			],
			callout: {
				kind: 'concept',
				text: 'A <b>power</b> is repeated multiplication: $2^5$ means five 2s multiplied together.'
			},
			changes: [
				'~ paper folds to 32 layers',
				'+ table rows 4 and 5',
				'+ power notation with labels'
			],
			metrics: { base: 2, exponent: 5, value: 32 },
			scene: {
				entities: {
					...stack(32, 50, 170),
					folds: text(135, 405, 'folds: 5', { size: 18, tone: 'muted' }),
					tab: table(260, 60, foldRows(5), {
						colW: [80, 80, 60],
						rowH: 36,
						highlightRow: 6
					}),
					long: text(650, 60, '$2 \\times 2 \\times 2 \\times 2 \\times 2$', { size: 22 }),
					twos: text(650, 100, '5 twos', { size: 16, tone: 'muted' }),
					big: text(600, 240, '$2$', { size: 72 }),
					exp: text(632, 200, '$5$', { size: 36, tone: 'accent' }),
					eq: text(705, 245, '$= 32$', { size: 36, tone: 'result' }),
					baseL: text(560, 345, 'base', { size: 18 }),
					baseA: segment(570, 325, 592, 285, { arrow: 'end', width: 2 }),
					expL: text(640, 145, 'exponent (power, index)', { size: 16, tone: 'accent' }),
					expA: segment(636, 160, 633, 180, { arrow: 'end', width: 2, tone: 'accent' })
				}
			}
		},
		{
			short: 'What is 2³?',
			chapter: 'predict',
			title: 'What is $2^3$?',
			body: ['What is $2^3$?'],
			revealBody: [
				'$2^3$ means three 2s <b>multiplied</b>: $2 \\times 2 \\times 2$. First $2 \\times 2 = 4$, then $4 \\times 2 = 8$. So $2^3 = 8$.',
				'It is not $2 \\times 3 = 6$. That would be three 2s <b>added</b>: $2 + 2 + 2$.'
			],
			callout: {
				kind: 'warn',
				text: 'The exponent counts how many times the base is multiplied. Never multiply the base by the exponent.'
			},
			changes: ['− paper and table', '+ 2 × 2 × 2 collapsing to 8', '+ crossed-out 6'],
			metrics: { base: 2, exponent: 3, value: '?' },
			predict: {
				question: 'What is $2^3$?',
				choices: [
					{ text: '6', hint: 'That is 2 × 3, three 2s added. A power multiplies: 2 × 2 × 2.' },
					{ text: '8', correct: true },
					{ text: '9', hint: 'That is 3 × 3. Which number is the base here?' }
				]
			},
			scene: { entities: { q: text(400, 200, '$2^3 = ?$', { size: 56, tone: 'unknown' }) } },
			live: ({ revealed }) =>
				revealed
					? {
							scene: {
								entities: {
									q: text(400, 80, '$2^3 = 8$', { size: 44, tone: 'result' }),
									c0: counter(200, 190, { r: 24, text: '2', tone: 'blue' }),
									x0: text(250, 190, '×', { size: 26 }),
									c1: counter(300, 190, { r: 24, text: '2', tone: 'blue' }),
									x1: text(350, 190, '×', { size: 26 }),
									c2: counter(400, 190, { r: 24, text: '2', tone: 'blue' }),
									w1: text(300, 280, '$2 \\times 2 = 4$', { size: 26 }),
									w2: text(300, 340, '$4 \\times 2 = 8$', { size: 26, tone: 'result' }),
									ghost: text(610, 270, '$2 \\times 3 = 6$ ✗', { size: 26, tone: 'error' }),
									strike: segment(530, 270, 690, 270, { tone: 'error', width: 2.5 })
								}
							},
							metrics: { base: 2, exponent: 3, value: 8 }
						}
					: {}
		},
		{
			short: 'A ladder',
			chapter: 'derive',
			title: 'Adding → multiplying → powers',
			body: [
				'Multiplication is a shorthand for repeated adding: five 2s added is $5 \\times 2 = 10$.',
				'A power is the next step up: a shorthand for repeated <b>multiplying</b>. Five 2s multiplied is $2^5 = 32$. Same five 2s, but multiplying grows much faster than adding.'
			],
			changes: ['+ two-rung ladder', '+ bars of 10 and 32'],
			metrics: { base: 2, exponent: 5, value: 32 },
			scene: {
				entities: {
					r1: text(250, 70, '$2 + 2 + 2 + 2 + 2 = 10 \\;\\to\\; 5 \\times 2$', { size: 22 }),
					arrow: segment(250, 100, 250, 170, { arrow: 'end', width: 2.5, tone: 'accent' }),
					how: text(270, 135, 'repeat it → new shorthand', {
						size: 16,
						tone: 'accent',
						anchor: 'start'
					}),
					r2: text(250, 200, '$2 \\times 2 \\times 2 \\times 2 \\times 2 = 32 \\;\\to\\; 2^5$', {
						size: 22
					}),
					b10: bar(120, 260, 200, 10, { h: 28, shaded: 10, tone: 'blue', below: '10' }),
					b32: bar(120, 345, 640, 32, { h: 28, shaded: 32, tone: 'given', below: '32' })
				}
			}
		},
		{
			short: 'Squared, cubed',
			chapter: 'explore',
			title: 'Why $3^2$ is “3 squared” and $2^3$ is “2 cubed”',
			body: [
				'An exponent of 2 has its own name. $3^2 = 3 \\times 3 = 9$, and 9 dots make a square 3 on each side. So $3^2$ is said “3 <b>squared</b>”.',
				'An exponent of 3 makes a cube: $2^3 = 2 \\times 2 \\times 2 = 8$ small blocks, 2 along each edge. So $2^3$ is said “2 <b>cubed</b>”.'
			],
			changes: ['− ladder', '+ 3 × 3 square', '+ 2 × 2 × 2 cube'],
			metrics: { base: 3, exponent: 2, value: 9 },
			scene: {
				entities: {
					sq: grid(130, 140, 3, 3, { cell: 50, dots: true }),
					sqEq: text(205, 330, '$3^2 = 3 \\times 3 = 9$', { size: 22 }),
					sqName: text(205, 370, '3 squared', { size: 20, tone: 'accent' }),
					cb: blocks(590, 180, 2, 55),
					cbEq: text(590, 330, '$2^3 = 2 \\times 2 \\times 2 = 8$', { size: 22 }),
					cbName: text(590, 370, '2 cubed', { size: 20, tone: 'accent' })
				}
			}
		},
		{
			short: 'Order matters',
			chapter: 'insight',
			title: '$2^3$ is not $3^2$',
			body: [
				'With adding and multiplying, order doesn’t matter: $2 \\times 3 = 3 \\times 2$. Powers are different.',
				'$2^3 = 8$ but $3^2 = 9$. And $2^5 = 32$ but $5^2 = 25$. Swapping the base and the exponent <b>changes the answer</b>, so read carefully which number is which.'
			],
			changes: ['+ “8 ≠ 9” comparison', '+ bars for 32 and 25'],
			metrics: { base: 2, exponent: 3, value: 8 },
			scene: {
				entities: {
					cb: blocks(185, 104, 2, 38),
					cbEq: text(185, 200, '$2^3 = 8$', { size: 22 }),
					sq: grid(330, 60, 3, 3, { cell: 36, dots: true }),
					sqEq: text(384, 200, '$3^2 = 9$', { size: 22 }),
					ne: text(620, 120, '$8 \\neq 9$', { size: 40, tone: 'error' }),
					b32: bar(120, 270, 576, 32, { h: 26, shaded: 32, tone: 'given' }),
					l32: text(120, 245, '$2^5 = 32$', { size: 20, anchor: 'start' }),
					b25: bar(120, 355, 450, 25, { h: 26, shaded: 25, tone: 'blue' }),
					l25: text(120, 330, '$5^2 = 25$', { size: 20, anchor: 'start' })
				}
			}
		},
		{
			short: 'Powers of 10',
			chapter: 'derive',
			title: 'Count the zeros',
			body: [
				'Each extra factor of 10 makes the number ten times bigger, which adds one zero on the end. So $10^3$ is 1 followed by <b>3 zeros</b>: 1000. And $10^6$ is 1 followed by 6 zeros: one million.',
				'The smallest exponent here is 1. $10^1$ means one 10, multiplied by nothing else, so $10^1 = 10$. In the same way $5^1 = 5$: any number to the power 1 is itself.'
			],
			changes: ['− shapes', '+ powers of 10 table'],
			metrics: { base: 10, exponent: 6, value: '1,000,000' },
			scene: {
				entities: {
					tab: table(
						140,
						70,
						[
							['Power', 'Factors', 'Value'],
							['$10^1$', '$10$', '10'],
							['$10^2$', '$10 \\times 10$', '100'],
							['$10^3$', '$10 \\times 10 \\times 10$', '1000'],
							['$10^6$', '$10 \\times 10 \\times \\dots \\times 10$', '1,000,000']
						],
						{ colW: [100, 260, 160], rowH: 46, size: 18, highlightRow: 1 }
					),
					note: text(400, 340, '$10^1$: one 10, so it is 10', { size: 20, tone: 'accent' })
				}
			}
		},
		{
			short: 'How fast',
			chapter: 'explore',
			title: 'Ten folds give over a thousand layers',
			body: [
				'Compare doubling with adding 2. After 10 steps, adding 2 each time gives $2 \\times 10 = 20$. Doubling 10 times gives $2^{10} = 1024$.',
				'That is why a folded sheet gets thick so quickly: 10 folds would make <b>1024 layers</b>. Growth by repeated multiplying is called <b>exponential growth</b>.'
			],
			changes: ['− powers of 10 table', '+ bar chart of 2 × n and 2ⁿ'],
			metrics: { base: 2, exponent: 10, value: 1024 },
			interact: {
				kind: 'slider',
				controls: [{ key: 'n', label: 'Exponent n', min: 1, max: 10, value: 10 }]
			},
			scene: { entities: {} },
			live: (v) => {
				const n = Number(v.n);
				const layers = 2 ** n;
				const ks = Array.from({ length: 10 }, (_, i) => i + 1);
				const paper: Entities =
					layers <= 32
						? stack(layers, 40, 150, 370)
						: {
								blk: rect(40, 370 - (192 + 30 * (n - 5)), 150, 192 + 30 * (n - 5), {
									tone: 'given',
									fill: 0.7
								})
							};
				return {
					scene: {
						entities: {
							...paper,
							count: text(115, 405, `${layers} layers`, { size: 18, tone: 'result' }),
							ch: chart(
								260,
								80,
								500,
								290,
								ks.map(String),
								[ks.map((k) => (k <= n ? 2 * k : 0)), ks.map((k) => (k <= n ? 2 ** k : 0))],
								{
									max: 1024,
									values: true,
									legend: ['$2 \\times n$', '$2^n$'],
									tones: ['blue', 'given']
								}
							)
						}
					},
					metrics: { base: 2, exponent: n, value: layers }
				};
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A power is repeated multiplication: $2^5 = 2 \\times 2 \\times 2 \\times 2 \\times 2 = 32$.</li><li>The base is the number multiplied; the exponent says how many copies.</li><li>$2^3 = 8$, not 6. Never multiply the base by the exponent.</li><li>Squared means exponent 2; cubed means exponent 3.</li><li>$10^n$ is 1 followed by $n$ zeros (the letter $n$ stands for any counting number). Any number to the power 1 is itself.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: what happens when you multiply or divide powers, and what $2^0$ could possibly mean.'
			},
			changes: ['~ summary view'],
			metrics: { base: 2, exponent: 5, value: 32 },
			scene: {
				entities: {
					...stack(32, 60, 200),
					folds: text(160, 405, '32 layers', { size: 18, tone: 'muted' }),
					eq: text(540, 180, '$2^5 = 2 \\times 2 \\times 2 \\times 2 \\times 2 = 32$', {
						size: 24
					}),
					baseL: text(470, 260, 'base: 2', { size: 20 }),
					expL: text(620, 260, 'exponent: 5', { size: 20, tone: 'accent' })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question: 'What is $3^4$?',
			answer: 81,
			explain: '$3 \\times 3 \\times 3 \\times 3 = 81$. Not $3 \\times 4$.'
		},
		{
			kind: 'choice',
			question: 'Which is bigger: $2^5$ or $5^2$?',
			choices: [{ text: '$5^2$' }, { text: '$2^5$', correct: true }, { text: 'They are equal' }],
			explain: '$2^5 = 32$ and $5^2 = 25$, so $2^5$ is bigger.'
		}
	]
};

export default lesson;
