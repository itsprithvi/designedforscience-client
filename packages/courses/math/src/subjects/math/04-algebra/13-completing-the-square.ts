import type { Entity } from '@dfs/engine';
import { at, balance, dot, numberLine, panel, text, tile } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/04-algebra/13-completing-the-square.md
 * Tiles keep ids (sq, x0…, u0…, gap) so the strips slide from a row into
 * the almost-square and the units drop into the corner.
 */

type Entities = Record<string, Entity>;

const XL = 150;
const U = 30;

/**
 * x² at (x0, y0) with `h` strips standing on the right and `h` lying below,
 * all `u` units long. `corner`: 'gap' = dashed outline, 'fill' = h × h units.
 */
function almostSquare(
	x0: number,
	y0: number,
	h: number,
	corner: 'none' | 'gap' | 'fill',
	xl = XL,
	u = U
): Entities {
	const out: Entities = { sq: tile(x0, y0, 'x2', { xl, ul: u }) };
	for (let i = 0; i < h; i++) {
		out[`x${i}`] = tile(x0 + xl + i * u, y0, 'x', { xl, ul: u });
		out[`x${h + i}`] = tile(x0, y0 + xl + i * u, 'x', { xl, ul: u, flat: true });
	}
	if (corner === 'gap')
		out.gap = tile(x0 + xl, y0 + xl, '1', { xl, ul: u, w: h * u, h: h * u, ghost: true });
	if (corner === 'fill')
		for (let r = 0; r < h; r++)
			for (let c = 0; c < h; c++)
				out[`u${r * h + c}`] = tile(x0 + xl + c * u, y0 + xl + r * u, '1', { xl, ul: u });
	return out;
}

const edges = (x0: number, y0: number, side: number, lab: string, xl = XL) => ({
	top: text(x0 + (xl + side) / 2, y0 - 22, lab, { size: 22, tone: 'accent' }),
	left: text(x0 - 14, y0 + (xl + side) / 2, lab, { size: 22, tone: 'accent', anchor: 'end' })
});

const P1 = ['$x^2 + 6x + 9 = 16 + 9$', '$(x + 3)^2 = 25$'];

const L = { x: 80, y: 340, width: 640, min: -10, max: 4, step: 1 };

const lesson: LessonInput = {
	id: 'completing-the-square',
	title: 'Completing a real square',
	summary:
		'Fill the missing corner of a square made of tiles, and solve quadratics that will not factorise.',
	minutes: 10,
	level: 'intermediate',
	version: 1,
	requires: [
		'solving-quadratics-by-factoring',
		'algebraic-identities',
		'squares-cubes-and-roots',
		'fractions-as-parts'
	],
	metrics: [
		{ key: 'half', label: 'Half of $b$' },
		{ key: 'corner', label: 'Corner' },
		{ key: 'sols', label: 'Answers' }
	],
	goals: [
		{ text: 'Rearrange $x^2 + bx$ into a square with a missing corner', step: 3 },
		{
			text: 'Add $\\left(\\frac{b}{2}\\right)^2$ to both sides to complete the square',
			step: 4
		},
		{ text: 'Undo a square with $\\pm$ square roots', step: 5 },
		{ text: 'Solve quadratics that do not factorise', step: 8 }
	],
	steps: [
		{
			short: 'The question',
			chapter: 'problem',
			title: 'Can these tiles become a perfect square?',
			body: [
				'Here is $x^2 + 6x = 16$ as tiles: one big square and six long strips.',
				'A square can be undone in one move, as you will see. Can we rearrange these tiles into <b>one perfect square</b>?'
			],
			changes: ['+ tiles', '+ equation', '+ question'],
			metrics: { half: '?', corner: '?', sols: '?' },
			scene: {
				entities: {
					sq: tile(60, 130, 'x2', { xl: XL, ul: U }),
					...Object.fromEntries(
						Array.from({ length: 6 }, (_, i) => [
							`x${i}`,
							tile(240 + i * (U + 8), 130, 'x', { xl: XL, ul: U })
						])
					),
					eq: text(610, 150, '$x^2 + 6x = 16$', { size: 30 }),
					q: text(610, 240, 'Make a square?', { size: 26, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Split the strips',
			chapter: 'explore',
			title: 'Half the strips on each side',
			body: [
				'Put half the strips on the right and half below: 3 and 3.',
				'Now both sides of the shape are $x + 3$ long. It is <b>almost a square</b>.'
			],
			changes: ['~ strips split 3 and 3', '+ edge labels'],
			metrics: { half: 3, corner: '?', sols: '?' },
			scene: {
				entities: {
					...almostSquare(110, 80, 3, 'none'),
					...edges(110, 80, 90, '$x + 3$'),
					eq: text(610, 150, '$x^2 + 6x = 16$', { size: 30 })
				}
			}
		},
		{
			short: 'The missing corner',
			chapter: 'explore',
			title: 'One corner is empty',
			body: [
				'The bottom-right corner is empty. It is 3 by 3, so it needs <b>9 unit tiles</b>.',
				'With those 9 tiles, the shape would be a full square of side $x + 3$.'
			],
			changes: ['+ dashed corner outline', '+ label'],
			metrics: { half: 3, corner: 9, sols: '?' },
			scene: {
				entities: {
					...almostSquare(110, 80, 3, 'gap'),
					...edges(110, 80, 90, '$x + 3$'),
					eq: text(610, 150, '$x^2 + 6x = 16$', { size: 30 }),
					miss: text(610, 290, 'missing: $3 \\times 3 = 9$', { size: 24, tone: 'error', w: 300 })
				}
			}
		},
		{
			short: 'Fill it, both sides',
			chapter: 'derive',
			title: 'Add 9 to both sides',
			body: [
				'Add 9 tiles to complete the square. It is an equation, so add 9 to the other side as well: $16 + 9 = 25$.',
				'The tiles now form a square of side $x + 3$. From the identity $(a + b)^2 = a^2 + 2ab + b^2$: $x^2 + 6x + 9 = (x + 3)^2$. So <b>$(x + 3)^2 = 25$</b>.'
			],
			changes: ['+ 9 unit tiles', '+ balance', '+ panel p1'],
			metrics: { half: 3, corner: 9, sols: '?' },
			scene: {
				entities: {
					...almostSquare(70, 80, 3, 'fill'),
					...edges(70, 80, 90, '$x + 3$'),
					b1: balance(560, 60, 1, 1, {
						w: 220,
						leftItems: 9,
						rightItems: 9,
						leftLabel: '$x^2 + 6x$',
						rightLabel: '16',
						sign: false
					}),
					p1: panel(380, 300, 390, P1, { highlight: 1, size: 20 })
				}
			}
		},
		{
			short: 'Undo the square',
			chapter: 'predict',
			title: '$(x + 3)^2 = 25$. What is $x + 3$?',
			body: ['Some number, squared, gives 25. What could it be?'],
			revealBody: [
				'Both 5 and $-5$ work. A <b>square root</b> of 25 is a number that, multiplied by itself, gives 25. Every positive number has two: $\\sqrt{25} = 5$ and $-\\sqrt{25} = -5$. We write $\\pm 5$, “plus or minus 5”.'
			],
			callout: {
				kind: 'warn',
				text: 'Do not forget the negative root. If $(x + 3)^2 = 25$, then $x + 3 = 5$ or $x + 3 = -5$.'
			},
			changes: ['− balance', '+ (?)² = 25', '+ two cards (after answer)'],
			metrics: { half: 3, corner: 9, sols: '?' },
			predict: {
				question: 'If $(x + 3)^2 = 25$, then $x + 3$ is…',
				choices: [
					{ text: '5 only', hint: 'What is $(-5) \\times (-5)$?' },
					{ text: '5 or −5', correct: true },
					{
						text: '$\\frac{25}{2}$',
						hint: 'Squaring is not doubling. Half of 25, times itself, is far more than 25.'
					}
				]
			},
			scene: { entities: {} },
			live: ({ revealed }) => ({
				scene: {
					entities: {
						...almostSquare(70, 80, 3, 'fill'),
						...edges(70, 80, 90, '$x + 3$'),
						big: text(580, 110, '$(\\;?\\;)^2 = 25$', { size: 40, tone: 'unknown' }),
						...(revealed
							? {
									c1: panel(420, 190, 320, ['$5 \\times 5 = 25$'], { size: 22 }),
									c2: panel(420, 270, 320, ['$(-5) \\times (-5) = 25$'], { size: 22 })
								}
							: {})
					}
				}
			})
		},
		{
			short: 'Finish',
			chapter: 'technique',
			title: 'Two answers',
			body: [
				'Take 3 from both sides in each case. $x + 3 = 5$ gives $x = 2$. $x + 3 = -5$ gives $x = -8$.',
				'Check both in $x^2 + 6x = 16$: $4 + 12 = 16$ ✓ and $64 - 48 = 16$ ✓. <b>Two solutions</b>, as expected.'
			],
			changes: ['+ panel lines', '+ checks', '+ number line'],
			metrics: { half: 3, corner: 9, sols: '2, −8' },
			scene: {
				entities: {
					p1: panel(30, 40, 340, [P1[1]!, '$x + 3 = 5$ → $x = 2$', '$x + 3 = -5$ → $x = -8$'], {
						size: 19
					}),
					k1: text(590, 80, '$2^2 + 6 \\times 2 = 4 + 12 = 16$ ✓', {
						size: 17,
						tone: 'result',
						w: 360
					}),
					k2: text(590, 140, '$(-8)^2 + 6 \\times (-8) = 64 - 48 = 16$ ✓', {
						size: 17,
						tone: 'result',
						w: 360
					}),
					l: numberLine(L),
					d1: dot(at(L, -8), L.y, { tone: 'result', label: '−8' }),
					d2: dot(at(L, 2), L.y, { tone: 'result', label: '2' })
				}
			}
		},
		{
			short: 'Any b',
			chapter: 'derive',
			title: 'The corner is always $\\left(\\frac{b}{2}\\right)^2$',
			body: [
				'For $x^2 + bx$, each side gets half the strips, so each strip block is $\\frac{b}{2}$ wide. The corner is <b>$\\frac{b}{2}$ by $\\frac{b}{2}$</b>.',
				'So add $\\left(\\frac{b}{2}\\right)^2$: $x^2 + bx + \\left(\\frac{b}{2}\\right)^2 = \\left(x + \\frac{b}{2}\\right)^2$. For $x^2 + 10x$, add 25 to get $(x + 5)^2$.'
			],
			changes: ['− number line', '~ tiles general', '+ slider b'],
			metrics: { half: 5, corner: 25, sols: '–' },
			interact: {
				kind: 'slider',
				controls: [{ key: 'b', label: '$b$', min: 2, max: 10, step: 2, value: 10 }]
			},
			scene: { entities: {} },
			live: (v) => {
				const b = Number(v.b);
				const h = b / 2;
				const u = 26;
				return {
					scene: {
						entities: {
							...almostSquare(90, 70, h, 'gap', XL, u),
							...edges(90, 70, h * u, `$x + ${h}$`),
							t1: text(590, 120, `$x^2 + ${b}x$`, { size: 28 }),
							t2: text(590, 190, `half = ${h}, corner = ${h * h}`, { size: 22, tone: 'accent' }),
							t3: text(590, 260, `$x^2 + ${b}x + ${h * h} = (x + ${h})^2$`, {
								size: 22,
								tone: 'result',
								w: 360
							})
						}
					},
					metrics: { half: h, corner: h * h, sols: '–' }
				};
			}
		},
		{
			short: 'No nice factors',
			chapter: 'technique',
			title: 'Solve $x^2 + 4x = 1$',
			body: [
				'No two whole numbers, positive or negative, multiply to $-1$ and add to 4, so factorising is stuck. Complete the square: add 4 to both sides, giving $(x + 2)^2 = 5$.',
				'So $x + 2 = \\pm\\sqrt{5}$, and <b>$x = -2 \\pm \\sqrt{5}$</b>. Since $\\sqrt{5}$ is between 2 and 3, one answer is between 0 and 1, and the other is between −5 and −4.'
			],
			callout: {
				kind: 'tip',
				text: '$\\sqrt{5}$ is not a whole number, but it is still a point on the number line. Since $4 < 5 < 9$, it lies between $\\sqrt{4} = 2$ and $\\sqrt{9} = 3$.'
			},
			changes: ['− slider picture', '+ panel p2', '+ small tile picture'],
			metrics: { half: 2, corner: 4, sols: '$-2 \\pm \\sqrt{5}$' },
			scene: {
				entities: {
					p2: panel(
						30,
						30,
						500,
						[
							'$x^2 + 4x = 1$',
							'add $\\left(\\frac{4}{2}\\right)^2 = 4$ to both sides:',
							'$x^2 + 4x + 4 = 5$',
							'$(x + 2)^2 = 5$',
							'$x + 2 = \\sqrt{5}$ or $x + 2 = -\\sqrt{5}$',
							'$x = -2 + \\sqrt{5}$ (between 0 and 1)',
							'or $x = -2 - \\sqrt{5}$ (between −5 and −4)'
						],
						{ size: 17, lineH: 40, highlight: 3 }
					),
					...almostSquare(610, 110, 2, 'fill', 110, 26),
					...edges(610, 110, 52, '$x + 2$', 110)
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Split the $bx$ strips in half, one half on each side of $x^2$.</li><li>The missing corner is <b>$\\left(\\frac{b}{2}\\right)^2$</b>. Add it to both sides.</li><li>Write the left side as $\\left(x + \\frac{b}{2}\\right)^2$.</li><li>Take square roots: <b>$\\pm$</b>, never only $+$.</li><li>Works even when factorising does not.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: do this once with letters $a$, $b$, $c$, and get a formula for every quadratic.'
			},
			changes: ['~ summary view'],
			metrics: { half: 3, corner: 9, sols: '2, −8' },
			scene: {
				entities: {
					...almostSquare(90, 80, 3, 'fill'),
					...edges(90, 80, 90, '$x + 3$'),
					hl: tile(90 + XL, 80 + XL, '1', {
						xl: XL,
						ul: U,
						w: 90,
						h: 90,
						ghost: true,
						tone: 'accent'
					}),
					p1: panel(400, 100, 370, [...P1, '$x + 3 = 5$ → $x = 2$', '$x + 3 = -5$ → $x = -8$'], {
						size: 19
					})
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question: 'What number completes the square: $x^2 + 10x + ?$',
			answer: 25,
			explain: 'The corner is $\\left(\\frac{b}{2}\\right)^2 = 5^2 = 25$, giving $(x + 5)^2$.'
		},
		{
			kind: 'choice',
			question: 'Solve $(x - 2)^2 = 9$.',
			choices: [
				{ text: '$x = 5$ only' },
				{ text: '$x = 5$ or $x = -1$', correct: true },
				{ text: '$x = 11$ or $x = -7$' }
			],
			explain: '$x - 2 = 3$ or $x - 2 = -3$, so $x = 5$ or $x = -1$. Remember the $\\pm$.'
		}
	]
};

export default lesson;
