import type { Entity } from '@dfs/engine';
import { counter, grid, group, panel, table, text, tile } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/04-algebra/15-polynomials.md
 * Area grids use coloured regions with labels; negative cells are red.
 * The table can highlight one row only, so step 9 stacks one-row tables
 * to light every row where p(a) = 0.
 */

type Entities = Record<string, Entity>;

const P2 = [
	'$p(x) = (x - a) \\times q(x) + r$',
	'Put $x = a$:',
	'$p(a) = (a - a) \\times q(a) + r$',
	'$= 0 \\times q(a) + r$',
	'$= r$'
];

/** A term chip: a box with the term inside. */
const chip = (id: string, x: number, y: number, term: string, tone: 'blue' | 'muted' = 'blue') => ({
	[`${id}b`]: group(x, y, 110, 60, { style: 'box', tone, filled: true }),
	[`${id}t`]: text(x, y, term, { size: 24, tone: tone === 'muted' ? 'muted' : 'ink', w: 100 })
});

/** Equation 17 = 5 × 3 + 2 built from pieces, with names under the numbers. */
function division(y: number, names: boolean): Entities {
	const parts: [string, number][] = [
		['17', 250],
		['=', 310],
		['5', 370],
		['×', 420],
		['3', 470],
		['+', 520],
		['2', 570]
	];
	const out: Entities = {};
	parts.forEach(([s, x], i) => (out[`q${i}`] = text(x, y, s, { size: 36, w: 50 })));
	if (names) {
		out.n0 = text(250, y + 45, 'dividend', { size: 15, tone: 'muted', w: 80 });
		out.n1 = text(370, y + 45, 'divisor', { size: 15, tone: 'muted', w: 80 });
		out.n2 = text(470, y + 45, 'quotient', { size: 15, tone: 'muted', w: 80 });
		out.n3 = text(570, y + 45, 'remainder', { size: 15, tone: 'muted', w: 80 });
	}
	return out;
}

const PX = '$p(x) = x^3 - 6x^2 + 11x - 6$';

const CASES: Record<string, { lines: string[]; rem: number; ok: boolean }> = {
	one: {
		lines: [PX, '$p(1) = 1 - 6 + 11 - 6 = 0$', 'remainder 0 → factor ✓'],
		rem: 0,
		ok: true
	},
	four: {
		lines: [PX, '$p(4) = 64 - 96 + 44 - 6 = 6$', 'remainder 6 → not a factor ✗'],
		rem: 6,
		ok: false
	}
};

const lesson: LessonInput = {
	id: 'polynomials',
	title: 'Polynomials; remainder and factor theorems',
	summary:
		'Find the remainder of a polynomial division without dividing, and use it to hunt down factors.',
	minutes: 10,
	level: 'intermediate',
	version: 1,
	requires: ['quadratic-formula'],
	metrics: [
		{ key: 'deg', label: 'Degree' },
		{ key: 'quot', label: 'Quotient' },
		{ key: 'rem', label: 'Remainder' }
	],
	goals: [
		{
			text: 'A polynomial is a sum of terms like $5x^3$; its degree is the highest power',
			step: 2
		},
		{
			text: 'Dividend = divisor × quotient + remainder, for numbers and for polynomials',
			step: 4
		},
		{
			text: 'Remainder theorem: dividing $p(x)$ by $(x - a)$ leaves remainder $p(a)$',
			step: 6
		},
		{ text: 'Factor theorem: $(x - a)$ is a factor exactly when $p(a) = 0$', step: 8 }
	],
	steps: [
		{
			short: 'The question',
			chapter: 'problem',
			title: 'What is left over?',
			body: [
				'You know that $17 \\div 5$ is 3 with 2 left over. Expressions can be divided too.',
				'When $x^3 + 2x^2 - 5x + 1$ is divided by $x - 2$, what is left over? And is there a way to know <b>without doing the division</b>?'
			],
			changes: ['+ division question', '+ number aside'],
			metrics: { deg: '?', quot: '?', rem: '?' },
			scene: {
				entities: {
					e1: text(400, 120, '$(x^3 + 2x^2 - 5x + 1) \\div (x - 2)$', { size: 30, w: 600 }),
					q: text(400, 210, 'remainder $= ?$', { size: 30, tone: 'unknown' }),
					aside: text(400, 340, '$17 \\div 5 = 3$ remainder 2', {
						size: 20,
						tone: 'muted',
						w: 360
					})
				}
			}
		},
		{
			short: 'Polynomial',
			chapter: 'explore',
			title: 'What counts as a polynomial?',
			body: [
				'A <b>polynomial</b> is a sum of terms, each a number times $x$ to a whole-number power: $x^3$, $x^2$, $x$, or a plain number (which counts as power 0). The highest power is its <b>degree</b>. This one has degree 3.',
				'We give it a name, $p(x)$, said “p of x”. Then $p(2)$ means “put 2 into every $x$ box”.'
			],
			callout: {
				kind: 'concept',
				text: 'A quadratic is a polynomial of degree 2. Terms like $\\frac{1}{x}$ or $\\sqrt{x}$ are not allowed in a polynomial.'
			},
			changes: ['+ term chips', '+ non-examples'],
			metrics: { deg: 3, quot: '?', rem: '?' },
			scene: {
				entities: {
					e2: text(330, 70, '$p(x) = x^3 + 2x^2 - 5x + 1$', { size: 30, w: 520 }),
					...chip('c0', 100, 200, '$x^3$'),
					...chip('c1', 240, 200, '$2x^2$'),
					...chip('c2', 380, 200, '$-5x$'),
					...chip('c3', 520, 200, '$1$'),
					w0: text(100, 270, 'power 3', { size: 16, tone: 'accent' }),
					w1: text(240, 270, 'power 2', { size: 16, tone: 'accent' }),
					w2: text(380, 270, 'power 1', { size: 16, tone: 'accent' }),
					w3: text(520, 270, 'power 0', { size: 16, tone: 'accent' }),
					...chip('n0', 690, 170, '$\\frac{1}{x}$', 'muted'),
					...chip('n1', 690, 280, '$\\sqrt{x}$', 'muted'),
					x0: text(760, 170, '✗', { size: 22, tone: 'error', w: 30 }),
					x1: text(760, 280, '✗', { size: 22, tone: 'error', w: 30 })
				}
			}
		},
		{
			short: 'Remainders',
			chapter: 'explore',
			title: 'Division with numbers, one more time',
			body: [
				'17 counters make 3 groups of 5, with 2 left over. So $17 = 5 \\times 3 + 2$.',
				'The number being divided is the <b>dividend</b>; we divide by the <b>divisor</b>. The <b>quotient</b> counts the groups, and the <b>remainder</b> is what is left, always smaller than the divisor.'
			],
			changes: ['− chips', '+ counters in groups', '+ labelled equation'],
			metrics: { deg: '–', quot: 3, rem: 2 },
			scene: {
				entities: {
					...Object.fromEntries(
						[130, 330, 530].map((cx, g) => [
							`g${g}`,
							group(cx, 140, 180, 64, { tone: 'blue', label: '5', labelPos: 'top' })
						])
					),
					...Object.fromEntries(
						Array.from({ length: 15 }, (_, i) => [
							`k${i}`,
							counter(130 + Math.floor(i / 5) * 200 + ((i % 5) - 2) * 32, 140, { r: 12 })
						])
					),
					k15: counter(670, 140, { r: 12, tone: 'accent' }),
					k16: counter(710, 140, { r: 12, tone: 'accent' }),
					left: text(690, 190, 'left over', { size: 15, tone: 'accent', w: 100 }),
					...division(290, true)
				}
			}
		},
		{
			short: 'Dividing expressions',
			chapter: 'technique',
			title: '$(x^2 + 5x + 9) \\div (x + 2)$ with an area grid',
			body: [
				'Think of it as a rectangle: one side is $x + 2$, and we build the other side to match $x^2 + 5x + 9$. An $x$ on top makes $x^2$ and $2x$. We need $3x$ more, so add $+3$: that makes $3x$ and $6$.',
				'The rectangle holds $x^2 + 5x + 6$. We wanted $+9$, so <b>3 is left over</b>: $x^2 + 5x + 9 = (x + 2)(x + 3) + 3$.'
			],
			callout: {
				kind: 'tip',
				text: 'Dividing by $(x - a)$ or $(x + a)$ always leaves a plain number as remainder, because anything with an $x$ in it could still go into the rectangle.'
			},
			changes: ['− counters', '+ grid g1 built column by column', '+ panel p1'],
			metrics: { deg: 2, quot: '$x + 3$', rem: 3 },
			scene: {
				entities: {
					g1: grid(110, 90, 2, 2, {
						cell: 100,
						regions: [
							{ r0: 0, c0: 0, r1: 1, c1: 1, tone: 'blue', label: '$x^2$' },
							{ r0: 1, c0: 0, r1: 2, c1: 1, tone: 'result', label: '$2x$' },
							{ r0: 0, c0: 1, r1: 1, c1: 2, tone: 'result', label: '$3x$' },
							{ r0: 1, c0: 1, r1: 2, c1: 2, tone: 'given', label: '$6$' }
						]
					}),
					h1: text(160, 68, '$x$', { size: 22, tone: 'accent' }),
					h2: text(260, 68, '$+3$', { size: 22, tone: 'accent' }),
					h3: text(95, 140, '$x$', { size: 22, tone: 'accent', anchor: 'end' }),
					h4: text(95, 240, '$+2$', { size: 22, tone: 'accent', anchor: 'end' }),
					r: tile(345, 215, '1', { w: 50, h: 50, label: '3', tone: 'error' }),
					rl: text(370, 290, 'remainder', { size: 15, tone: 'error', w: 100 }),
					work: panel(
						450,
						80,
						320,
						[
							'column 1: $x^2 + 2x$',
							'need $3x$ more: add $+3$',
							'total: $x^2 + 5x + 6$',
							'wanted $+9$: 3 left over'
						],
						{ size: 17 }
					),
					p1: panel(150, 330, 500, ['$x^2 + 5x + 9 = (x + 2)(x + 3) + 3$'], {
						size: 20,
						highlight: 0
					})
				}
			}
		},
		{
			short: 'A strange coincidence',
			chapter: 'predict',
			title: 'What is $p(-2)$?',
			body: ['Same polynomial, $p(x) = x^2 + 5x + 9$. Substitute $x = -2$. What do you get?'],
			revealBody: ['$4 - 10 + 9 = 3$. That is <b>the same as the remainder</b>. Coincidence?'],
			changes: ['+ substitution card', '~ remainder lights up (after answer)'],
			metrics: { deg: 2, quot: '$x + 3$', rem: 3 },
			predict: {
				question: '$p(-2) = ?$',
				choices: [
					{ text: '3', correct: true },
					{ text: '23', hint: 'That uses $x = +2$ for the middle term. $5 \\times (-2) = -10$.' },
					{ text: '0', hint: 'Work it out: $(-2)^2 = 4$, $5 \\times (-2) = -10$, plus 9.' }
				]
			},
			scene: { entities: {} },
			live: ({ revealed }) => ({
				scene: {
					entities: {
						px: text(400, 70, '$p(x) = x^2 + 5x + 9$', { size: 30, w: 400 }),
						q: text(400, 150, revealed ? '$p(-2) = 3$' : '$p(-2) = ?$', {
							size: 30,
							tone: revealed ? 'result' : 'unknown'
						}),
						p1: panel(150, 330, 500, ['$x^2 + 5x + 9 = (x + 2)(x + 3) + 3$'], { size: 20 }),
						...(revealed
							? {
									card: panel(150, 210, 500, ['$(-2)^2 + 5 \\times (-2) + 9 = 4 - 10 + 9 = 3$'], {
										size: 19,
										highlight: 0
									}),
									r: tile(680, 330, '1', { w: 50, h: 50, label: '3', tone: 'accent' })
								}
							: { r: tile(680, 330, '1', { w: 50, h: 50, label: '3', tone: 'muted' }) })
					}
				}
			})
		},
		{
			short: 'Why',
			chapter: 'prove',
			title: 'The remainder theorem',
			body: [
				'Any division can be written as $p(x) = (x - a) \\times q(x) + r$, where $q(x)$ is the quotient and $r$ the remainder. Now put $x = a$.',
				'The bracket becomes $a - a = 0$, and 0 times anything is 0. Only $r$ survives: <b>$p(a) = r$</b>. This is the <b>remainder theorem</b>.'
			],
			callout: {
				kind: 'warn',
				text: 'Match the divisor to $x - a$. For $x + 2$, write $x - (-2)$: so $a = -2$, not 2.'
			},
			changes: ['− substitution card', '+ panel p2', '+ (a − a) → 0 glow'],
			metrics: { deg: '–', quot: '$q(x)$', rem: '$p(a)$' },
			scene: {
				entities: {
					p2: panel(40, 60, 420, P2, { size: 19, highlight: 3 }),
					zero: text(610, 160, '$(a - a) = 0$', { size: 26, tone: 'result' }),
					side: text(610, 280, '$x + 2 = x - (-2)$, so $a = -2$', {
						size: 18,
						tone: 'accent',
						w: 320
					})
				}
			}
		},
		{
			short: 'Answer the question',
			chapter: 'technique',
			title: 'Back to $(x^3 + 2x^2 - 5x + 1) \\div (x - 2)$',
			body: [
				'The divisor is $x - 2$, so $a = 2$. Then $p(2) = 2^3 + 2 \\times 2^2 - 5 \\times 2 + 1 = 8 + 8 - 10 + 1 = 7$. The remainder is <b>7</b>.',
				'The full division agrees: the grid gives $(x - 2)(x^2 + 4x + 3) = x^3 + 2x^2 - 5x - 6$, and we needed $+1$, so 7 is left over.'
			],
			changes: ['− panel p2', '+ panel p3', '+ grid g2'],
			metrics: { deg: 3, quot: '$x^2 + 4x + 3$', rem: 7 },
			scene: {
				entities: {
					p3: panel(30, 80, 370, ['divisor $x - 2$ → $a = 2$', '$p(2) = 8 + 8 - 10 + 1 = 7$'], {
						size: 18,
						highlight: 1
					}),
					g2: grid(480, 110, 2, 3, {
						cell: 90,
						regions: [
							{ r0: 0, c0: 0, r1: 1, c1: 1, tone: 'blue', label: '$x^3$' },
							{ r0: 0, c0: 1, r1: 1, c1: 2, tone: 'blue', label: '$4x^2$' },
							{ r0: 0, c0: 2, r1: 1, c1: 3, tone: 'result', label: '$3x$' },
							{ r0: 1, c0: 0, r1: 2, c1: 1, tone: 'error', label: '$-2x^2$' },
							{ r0: 1, c0: 1, r1: 2, c1: 2, tone: 'error', label: '$-8x$' },
							{ r0: 1, c0: 2, r1: 2, c1: 3, tone: 'error', label: '$-6$' }
						]
					}),
					c1: text(525, 88, '$x^2$', { size: 20, tone: 'accent' }),
					c2: text(615, 88, '$+4x$', { size: 20, tone: 'accent' }),
					c3: text(705, 88, '$+3$', { size: 20, tone: 'accent' }),
					r1: text(465, 155, '$x$', { size: 20, tone: 'accent', anchor: 'end' }),
					r2: text(465, 245, '$-2$', { size: 20, tone: 'accent', anchor: 'end' }),
					tot: text(560, 340, 'total: $x^3 + 2x^2 - 5x - 6$', { size: 18, w: 380 }),
					need: text(560, 385, 'needed $+1$, so remainder $7$', {
						size: 18,
						tone: 'result',
						w: 380
					})
				}
			}
		},
		{
			short: 'Zero remainder',
			chapter: 'insight',
			title: 'The factor theorem',
			body: [
				'If $p(a) = 0$, the remainder is 0: $(x - a)$ divides exactly, so it is a <b>factor</b>. If $p(a)$ is not 0, there is something left over, so it is not.',
				'This is the <b>factor theorem</b>: $(x - a)$ is a factor of $p(x)$ exactly when $p(a) = 0$.'
			],
			changes: ['− grid', '+ toggle of two cases'],
			metrics: { deg: 3, quot: '–', rem: 0 },
			interact: {
				kind: 'toggle',
				key: 'div',
				label: 'Divide by',
				value: 'one',
				options: [
					{ value: 'one', label: '$(x - 1)$' },
					{ value: 'four', label: '$(x - 4)$' }
				]
			},
			scene: { entities: {} },
			live: (v) => {
				const c = CASES[String(v.div)] ?? CASES.one!;
				return {
					scene: {
						entities: {
							card: panel(170, 90, 460, c.lines, { size: 20, lineH: 46, highlight: 2 }),
							verdict: text(400, 330, c.ok ? 'factor ✓' : 'not a factor ✗', {
								size: 30,
								tone: c.ok ? 'result' : 'error'
							})
						}
					},
					metrics: { deg: 3, quot: '–', rem: c.rem }
				};
			}
		},
		{
			short: 'Hunt the factors',
			chapter: 'technique',
			title: 'Factorise $x^3 - 6x^2 + 11x - 6$',
			body: [
				'Which $a$ should you try? If $p(x)$ factorises as $(x - a)(\\ldots)$ with whole numbers, $a$ must divide the constant term, here $-6$. So try $\\pm 1, \\pm 2, \\pm 3, \\pm 6$.',
				'$p(1) = 0$, $p(2) = 0$, $p(3) = 0$. Three factors: <b>$p(x) = (x - 1)(x - 2)(x - 3)$</b>. Expand to check.'
			],
			callout: {
				kind: 'tip',
				text: 'Why divisors of the constant? Multiplying out $(x - a)(x^2 + \\ldots + k)$, the constant term is $-a \\times k$, so $a$ divides it.'
			},
			changes: ['− toggle', '+ table t1', '+ panel p4'],
			metrics: { deg: 3, quot: '–', rem: 0 },
			scene: {
				entities: {
					t1: table(60, 60, [['$a$', '$p(a)$']], { colW: [90, 110] }),
					...Object.fromEntries(
						[
							['1', '0'],
							['2', '0'],
							['3', '0'],
							['6', '60']
						].map((row, i) => [
							`t1r${i}`,
							table(60, 98 + i * 38, [row], {
								colW: [90, 110],
								header: false,
								tone: 'result',
								highlightRow: row[1] === '0' ? 0 : undefined
							})
						])
					),
					more: text(160, 270, '(and −1, −2, …)', { size: 15, tone: 'muted', bold: false }),
					p4: panel(
						300,
						60,
						480,
						[
							'$p(x) = (x - 1)(x - 2)(x - 3)$',
							'Check: $(x - 1)(x - 2) = x^2 - 3x + 2$;',
							'times $(x - 3)$: $x^3 - 6x^2 + 11x - 6$ ✓'
						],
						{ size: 17, highlight: 0 }
					)
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A <b>polynomial</b> is a sum of number × whole-number powers of $x$; the highest power is its degree.</li><li>$p(x) = (x - a)\\,q(x) + r$, with $r$ a plain number.</li><li><b>Remainder theorem</b>: the remainder is $p(a)$.</li><li><b>Factor theorem</b>: $(x - a)$ is a factor exactly when $p(a) = 0$.</li><li>Try divisors of the constant term to find factors.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: inequalities working together to find the best possible plan, in linear programming.'
			},
			changes: ['~ summary view'],
			metrics: { deg: 3, quot: '–', rem: 0 },
			scene: {
				entities: {
					p2: panel(190, 40, 420, P2, { size: 19, highlight: 3 }),
					f: text(400, 330, '$x^3 - 6x^2 + 11x - 6 = (x - 1)(x - 2)(x - 3)$', {
						size: 24,
						tone: 'result',
						w: 640
					})
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question: 'What is the remainder when $x^3 - 2x + 4$ is divided by $(x - 2)$?',
			answer: 8,
			explain: 'By the remainder theorem it is $p(2) = 8 - 4 + 4 = 8$.'
		},
		{
			kind: 'choice',
			question: 'Is $(x + 1)$ a factor of $x^3 + 1$?',
			choices: [
				{ text: 'No, because $p(1) = 2$' },
				{ text: 'Yes, because $p(-1) = 0$', correct: true },
				{ text: 'No, a cubic has no factors like that' }
			],
			explain: 'For the factor $(x + 1)$, test $x = -1$: $(-1)^3 + 1 = 0$, so it is a factor.'
		},
		{
			kind: 'choice',
			question: 'Which of these is a polynomial?',
			choices: [
				{ text: '$3x^2 - \\frac{1}{x}$' },
				{ text: '$x^3 + 4x - 7$', correct: true },
				{ text: '$\\sqrt{x} + 2$' }
			],
			explain:
				'Polynomials only use whole-number powers of $x$. $\\frac{1}{x}$ and $\\sqrt{x}$ are not allowed.'
		}
	]
};

export default lesson;
