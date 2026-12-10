import type { Entity } from '@dfs/engine';
import {
	at,
	bar,
	counter,
	dot,
	grid,
	jump,
	numberLine,
	panel,
	rect,
	segment,
	table,
	text
} from '@dfs/kit-math-2d';
import { isoCube } from '@dfs/kit-iso-3d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/03-powers-roots-logs/04-fractional-exponents.md
 * The "Laws we trust" panel stays on the right and highlights the law in
 * use. The 2 × 2 × 2 cube is an isoCube of 8 unit blocks; the 4½ × 4½ square is an outline drawn to scale.
 */

type Entities = Record<string, Entity>;

const LAWS = [
	'$a^m \\times a^n = a^{m+n}$',
	'$(a^m)^n = a^{m \\times n}$',
	'$a^{-n} = \\frac{1}{a^n}$',
	'$a^{1/n} = \\sqrt[n]{a}$',
	'$a^{m/n} = (\\sqrt[n]{a})^m$'
];

const laws = (shown: number, highlight?: number, x = 520): Entities => ({
	laws: panel(x, 40, 260, LAWS, { title: 'Laws we trust', shown, highlight, size: 18 })
});

const chip = (x: number, y: number, t: string) => counter(x, y, { r: 30, text: t, tone: 'blue' });

/* The base-4 exponent line in half steps. */
const XS = [-1, -0.5, 0, 0.5, 1, 1.5, 2];
const EXP_TEX: Record<string, string> = {
	'-1': '-1',
	'-0.5': '-1/2',
	'0': '0',
	'0.5': '1/2',
	'1': '1',
	'1.5': '3/2',
	'2': '2'
};
const VAL_TEX: Record<string, string> = {
	'-1': '\\frac{1}{4}',
	'-0.5': '\\frac{1}{2}',
	'0': '1',
	'0.5': '2',
	'1': '4',
	'1.5': '8',
	'2': '16'
};
const VAL_TXT: Record<string, string> = {
	'-1': '1/4',
	'-0.5': '1/2',
	'0': '1',
	'0.5': '2',
	'1': '4',
	'1.5': '8',
	'2': '16'
};

function expLine(y: number, hot?: number, jumps = true, vOff = 85): Entities {
	const nl = { x: 100, y, width: 600, min: -1, max: 2, step: 0.5 };
	const out: Entities = { nl: numberLine(nl) };
	XS.forEach((x, i) => {
		out[`v${i}`] = text(at(nl, x), y - vOff, `$${VAL_TEX[String(x)]}$`, {
			size: 20,
			tone: x === hot ? 'result' : 'ink'
		});
		if (jumps && i > 0)
			out[`j${i}`] = jump(at(nl, XS[i - 1]!), at(nl, x), y, {
				height: 34,
				label: '× 2',
				tone: 'accent'
			});
	});
	if (hot !== undefined) out.hot = dot(at(nl, hot), y, { r: 10, tone: 'result' });
	return out;
}

const rootFirst = (): Entities => ({
	ex: panel(
		30,
		50,
		460,
		['$27^{2/3}$: $\\sqrt[3]{27} = 3$, $3^2 = 9$', '$4^{3/2}$: $\\sqrt{4} = 2$, $2^3 = 8$'],
		{ title: 'Root first, then power', size: 20 }
	),
	note: text(260, 215, 'power first: $27^2 = 729$, then $\\sqrt[3]{729} = 9$:', {
		size: 16,
		tone: 'muted'
	}),
	note2: text(260, 245, 'same answer, bigger numbers', { size: 16, tone: 'muted' }),
	...laws(5)
});

const lesson: LessonInput = {
	id: 'fractional-exponents',
	title: 'Roots as powers: a^(1/n)',
	summary:
		'What could 9 to the power ½ mean? The laws of powers leave only one possible answer, and it is a square root.',
	minutes: 9,
	level: 'beginner',
	version: 1,
	requires: ['laws-of-exponents', 'squares-cubes-and-roots'],
	metrics: [
		{ key: 'base', label: 'Base' },
		{ key: 'exp', label: 'Exponent' },
		{ key: 'value', label: 'Value' }
	],
	goals: [
		{ text: 'Use the product law to show that $9^{1/2} = \\sqrt{9}$', step: 2 },
		{ text: 'Show that $a^{1/n}$ is the $n$th root of $a$', step: 5 },
		{ text: 'Work out $a^{m/n}$ as a root, then a power', step: 7 },
		{ text: 'Handle a negative fractional exponent', step: 8 }
	],
	steps: [
		{
			short: 'The question',
			chapter: 'problem',
			title: 'What could $9^{1/2}$ mean?',
			body: [
				'$9^2$ means two 9s multiplied. But “half a 9 multiplied” doesn’t make sense as counting.',
				'When a new idea doesn’t fit the old meaning, mathematicians ask: what would it have to mean for the <b>laws we already trust</b> to keep working? Let’s ask the laws.'
			],
			changes: ['+ question 9^(1/2) = ?', '+ panel of known laws'],
			metrics: { base: 9, exp: '1/2', value: '?' },
			scene: {
				entities: {
					q: text(250, 200, '$9^{1/2} = ?$', { size: 56, tone: 'unknown' }),
					...laws(3)
				}
			}
		},
		{
			short: 'Two halves',
			chapter: 'derive',
			title: '$9^{1/2} \\times 9^{1/2} = 9^1$',
			body: [
				'The product law says: when you multiply, add the exponents. So $9^{1/2} \\times 9^{1/2} = 9^{\\frac{1}{2} + \\frac{1}{2}} = 9^1 = 9$.',
				'So $9^{1/2}$ is a number that, multiplied by itself, gives 9. That is exactly the square root: <b>$9^{1/2} = \\sqrt{9} = 3$</b>.'
			],
			changes: ['+ two 9^(1/2) chips multiplied', '+ worked line', '+ 3 × 3 grid'],
			metrics: { base: 9, exp: '1/2', value: 3 },
			scene: {
				entities: {
					c0: chip(170, 80, '$9^{1/2}$'),
					times: text(240, 80, '×', { size: 28 }),
					c1: chip(310, 80, '$9^{1/2}$'),
					work: text(
						250,
						170,
						'$9^{1/2} \\times 9^{1/2} = 9^{\\frac{1}{2} + \\frac{1}{2}} = 9^1 = 9$',
						{ size: 22 }
					),
					g3: grid(60, 240, 3, 3, { cell: 40, shaded: 9, tone: 'result' }),
					g3L: text(340, 300, 'the number that times itself is 9: 3', {
						size: 18,
						w: 260,
						tone: 'result'
					}),
					...laws(3, 0)
				}
			}
		},
		{
			short: 'Not half of 9',
			chapter: 'insight',
			title: 'Why $9^{1/2}$ is not $4\\frac{1}{2}$',
			body: [
				'It is tempting to think $9^{1/2}$ means half of 9. But an exponent was never a multiplier: $9^2$ isn’t $9 \\times 2$ either.',
				'Check: $4\\frac{1}{2} \\times 4\\frac{1}{2} = 20\\frac{1}{4}$, not 9. Only 3 passes the test $3 \\times 3 = 9$.'
			],
			callout: {
				kind: 'warn',
				text: 'A fraction in the exponent is a root, not a multiplier. $9^{1/2} = 3$, never $4\\frac{1}{2}$.'
			},
			changes: ['+ crossed-out “half of 9” with its check', '+ 4½ × 4½ square for comparison'],
			metrics: { base: 9, exp: '1/2', value: 3 },
			scene: {
				entities: {
					ghost: text(250, 45, '$9 \\times \\frac{1}{2} = 4\\frac{1}{2}$ ✗', {
						size: 22,
						tone: 'error'
					}),
					check: text(
						250,
						105,
						'$4\\frac{1}{2} \\times 4\\frac{1}{2} = 20\\frac{1}{4} \\neq 9$ ✗',
						{
							size: 20,
							tone: 'error'
						}
					),
					g3: grid(60, 220, 3, 3, { cell: 40, shaded: 9, tone: 'result' }),
					g3L: text(120, 370, '$3 \\times 3 = 9$', { size: 20, tone: 'result' }),
					big: rect(240, 160, 180, 180, { tone: 'error', fill: 0.12, dashed: true }),
					bigL: text(330, 375, '$4\\frac{1}{2} \\times 4\\frac{1}{2}$', {
						size: 20,
						tone: 'error'
					}),
					...laws(3)
				}
			}
		},
		{
			short: 'Thirds',
			chapter: 'derive',
			title: 'Three thirds make a whole: $8^{1/3}$',
			body: [
				'Try $8^{1/3}$. Three copies multiplied give $8^{\\frac13 + \\frac13 + \\frac13} = 8^1 = 8$.',
				'So $8^{1/3}$ is the number that, used three times in a multiplication, makes 8. That is the cube root: <b>$8^{1/3} = \\sqrt[3]{8} = 2$</b>.'
			],
			changes: ['− ghost', '+ three 8^(1/3) chips', '+ 2 × 2 × 2 cube'],
			metrics: { base: 8, exp: '1/3', value: 2 },
			scene: {
				entities: {
					c0: chip(110, 80, '$8^{1/3}$'),
					t0: text(170, 80, '×', { size: 28 }),
					c1: chip(230, 80, '$8^{1/3}$'),
					t1: text(290, 80, '×', { size: 28 }),
					c2: chip(350, 80, '$8^{1/3}$'),
					work: text(230, 170, '$8^{\\frac13 + \\frac13 + \\frac13} = 8^1 = 8$', { size: 24 }),
					k: isoCube({ ox: 150, oy: 300, s: 45 }, 2, { count: 8, tone: 'result' }),
					kL: text(370, 300, 'the number used three times to make 8: 2', {
						size: 18,
						w: 240,
						tone: 'result'
					}),
					...laws(3, 0)
				}
			}
		},
		{
			short: 'The rule',
			chapter: 'insight',
			title: '$a^{1/n}$ is the $n$th root of $a$',
			body: [
				'The same reasoning works for any whole number $n$: $n$ copies of $a^{1/n}$ multiply to $a^1 = a$. A number that makes $a$ when used $n$ times is called the <b>$n$th root</b> of $a$, written $\\sqrt[n]{a}$.',
				'So $16^{1/4} = \\sqrt[4]{16} = 2$, because four 2s multiply to 16.'
			],
			callout: {
				kind: 'concept',
				text: 'In this lesson the base is always positive. Roots of negative numbers need more care, which comes later.'
			},
			changes: ['+ table of roots as powers', '+ panel line a^(1/n)'],
			metrics: { base: 16, exp: '1/4', value: 2 },
			scene: {
				entities: {
					tab: table(
						25,
						50,
						[
							['As a power', 'Name'],
							['$a^{1/2} = \\sqrt{a}$', 'square root'],
							['$a^{1/3} = \\sqrt[3]{a}$', 'cube root'],
							['$a^{1/4} = \\sqrt[4]{a}$', 'fourth root'],
							['$16^{1/4} = 2$', 'because $2 \\times 2 \\times 2 \\times 2 = 16$']
						],
						{ colW: [190, 280], rowH: 42, size: 18, highlightRow: 4 }
					),
					...laws(4, 3)
				}
			}
		},
		{
			short: 'Two-thirds',
			chapter: 'predict',
			title: 'What is $8^{2/3}$?',
			body: ['What is $8^{2/3}$?'],
			revealBody: [
				'$\\frac{2}{3}$ is $\\frac{1}{3}$ taken twice. By the power law, $8^{2/3} = (8^{1/3})^2$: take the cube root, then square it. $8^{1/3} = 2$, and $2^2 = 4$.',
				'The other order works too: $(8^2)^{1/3} = 64^{1/3} = 4$. So <b>$a^{m/n}$ means: the $n$th root of $a$, raised to the power $m$</b>.'
			],
			changes: ['~ new question 8^(2/3)', '+ two routes meeting at 4', '+ panel line a^(m/n)'],
			metrics: { base: 8, exp: '2/3', value: '?' },
			predict: {
				question: 'What is $8^{2/3}$?',
				choices: [
					{
						text: '$5\\frac{1}{3}$',
						hint: 'That is $8 \\times \\frac{2}{3}$. The exponent isn’t a multiplier.'
					},
					{ text: '4', correct: true },
					{ text: '64', hint: 'That is $8^2$. You still need the cube root.' }
				]
			},
			scene: {
				entities: {
					q: text(250, 200, '$8^{2/3} = ?$', { size: 56, tone: 'unknown' }),
					...laws(4)
				}
			},
			live: ({ revealed }) =>
				revealed
					? {
							scene: {
								entities: {
									r1: text(250, 80, '$8^{2/3} = (8^{1/3})^2 = 2^2 = 4$', { size: 24 }),
									a1: segment(250, 110, 250, 160, { arrow: 'end', width: 2.5, tone: 'result' }),
									q: text(250, 195, '$4$', { size: 44, tone: 'result' }),
									a2: segment(250, 290, 250, 235, { arrow: 'end', width: 2.5, tone: 'result' }),
									r2: text(250, 320, '$(8^2)^{1/3} = 64^{1/3} = 4$', { size: 24 }),
									...laws(5, 1)
								}
							},
							metrics: { base: 8, exp: '2/3', value: 4 }
						}
					: {}
		},
		{
			short: 'Root first',
			chapter: 'technique',
			title: 'Take the root first: smaller numbers',
			body: [
				'Read $a^{m/n}$ as: the bottom number $n$ is the <b>root</b>, the top number $m$ is the <b>power</b>.',
				'Doing the root first keeps the numbers small. $27^{2/3}$: cube root of 27 is 3, and $3^2 = 9$. $4^{3/2}$: square root of 4 is 2, and $2^3 = 8$.'
			],
			changes: ['+ two worked examples, root first'],
			metrics: { base: 27, exp: '2/3', value: 9 },
			interact: {
				kind: 'input',
				prompt: 'Work out $16^{3/4}$.',
				answer: 8,
				otherHint: 'Fourth root of 16 first, then cube it.'
			},
			scene: { entities: rootFirst() },
			live: ({ revealed }) =>
				revealed
					? {
							scene: {
								entities: {
									...rootFirst(),
									ans: text(260, 320, '$16^{3/4}$: $\\sqrt[4]{16} = 2$, $2^3 = 8$', {
										size: 24,
										tone: 'result'
									})
								}
							}
						}
					: {}
		},
		{
			short: 'Negative fractions',
			chapter: 'derive',
			title: '$4^{-1/2} = \\frac{1}{2}$',
			body: [
				'The minus sign still means “1 divided by”, as before: $4^{-1/2} = \\frac{1}{4^{1/2}}$.',
				'And $4^{1/2} = \\sqrt{4} = 2$. So <b>$4^{-1/2} = \\frac{1}{2}$</b>, a small positive number, not $-2$.'
			],
			changes: ['− examples', '+ negative fractional example'],
			metrics: { base: 4, exp: '−1/2', value: '1/2' },
			scene: {
				entities: {
					q: text(250, 80, '$4^{-1/2}$', { size: 48 }),
					work: text(250, 190, '$4^{-1/2} = \\frac{1}{4^{1/2}} = \\frac{1}{2}$', {
						size: 30,
						tone: 'result'
					}),
					ghost: text(250, 300, '$-2$ ✗', { size: 30, tone: 'error' }),
					...laws(5, 2)
				}
			}
		},
		{
			short: 'Filling the gaps',
			chapter: 'insight',
			title: 'Fraction exponents fill in between the whole ones',
			body: [
				'Line up the powers of 4 in half steps. Each whole step multiplies by 4. Each half step multiplies by 2, and two half steps make $2 \\times 2 = 4$.',
				'So fraction exponents aren’t strange extras. They <b>fill in the gaps</b> between whole-number exponents, and every law still holds.'
			],
			changes: ['− example', '+ exponent line for base 4 with values'],
			metrics: { base: 4, exp: '−1 to 2', value: '1/4 to 16' },
			interact: {
				kind: 'slider',
				controls: [{ key: 'x', label: 'Exponent', min: -1, max: 2, step: 0.5, value: 0.5 }]
			},
			scene: { entities: {} },
			live: (v) => {
				const x = Number(v.x);
				const key = String(x);
				const val = 4 ** x;
				let picture: Entities;
				if (val >= 1) {
					// 4^x tiles: a 2^x-side square at whole x (1, 4, 16); at half steps
					// one side doubles, giving a 1 × 2 or 2 × 4 rectangle (2, 8).
					const rows = 2 ** Math.floor(x);
					const cols = val / rows;
					picture = {
						tiles: grid(560 - cols * 11, 330, rows, cols, {
							cell: 22,
							shaded: val,
							tone: 'given'
						})
					};
				} else
					picture = {
						fb: bar(460, 345, 200, Math.round(1 / val), { h: 34, shaded: 1, tone: 'given' })
					};
				return {
					scene: {
						entities: {
							...expLine(220, x),
							cap: text(400, 275, 'exponent $x$', { size: 16, tone: 'muted' }),
							capV: text(60, 135, '$4^x$', { size: 20, tone: 'muted' }),
							read: text(200, 370, `$4^{${EXP_TEX[key]}} = ${VAL_TEX[key]}$`, {
								size: 28,
								tone: 'result'
							}),
							...picture
						}
					},
					metrics: { base: 4, exp: EXP_TEX[key]!.replace('-', '−'), value: VAL_TXT[key]! }
				};
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>The product law forces $a^{1/2} \\times a^{1/2} = a$, so $a^{1/2} = \\sqrt{a}$.</li><li>$a^{1/n} = \\sqrt[n]{a}$: the number used $n$ times to make $a$.</li><li>$a^{m/n}$: the bottom is the root, the top is the power. Root first keeps numbers small.</li><li>$a^{-m/n} = \\frac{1}{a^{m/n}}$.</li><li>A fraction exponent is never a multiplier.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: powers of 10 let you write the size of an atom or a galaxy in a few symbols.'
			},
			changes: ['~ summary view'],
			metrics: { base: 8, exp: '2/3', value: 4 },
			scene: {
				entities: {
					...laws(5, undefined, 270),
					...expLine(395, undefined, false, 50)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question: 'What is $27^{2/3}$?',
			answer: 9,
			explain: 'Root first: $\\sqrt[3]{27} = 3$. Then square: $3^2 = 9$.'
		},
		{
			kind: 'choice',
			question: 'What is $25^{-1/2}$?',
			choices: [
				{ text: '−5' },
				{ text: '$\\frac{1}{5}$', correct: true },
				{ text: '$-12\\frac{1}{2}$' }
			],
			explain:
				'The minus sign means “one over”: $25^{-1/2} = \\frac{1}{\\sqrt{25}} = \\frac{1}{5}$. A fraction exponent is never a multiplier.'
		}
	]
};

export default lesson;
