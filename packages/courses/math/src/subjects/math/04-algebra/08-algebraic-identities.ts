import type { Entity } from '@dfs/engine';
import { group, panel, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/04-algebra/08-algebraic-identities.md
 * Every piece is its own `rect`, so the a², ab, ab, b² pieces keep their
 * ids (pA, pB, pC, pD) as the square resizes. "Blinking" gaps are dashed red
 * outlines. The cut-and-turn of step 7 is shown as a before/after pair
 * (the L on the left, the rearranged rectangle on the right), since a
 * step is a single snapshot.
 */

type Entities = Record<string, Entity>;

/**
 * Square of side a + b, unit u, bottom-left corner (x0, yb): a² bottom-left,
 * b² top-right, the two ab rectangles in the other corners.
 */
function square(
	x0: number,
	yb: number,
	a: number,
	b: number,
	u: number,
	o: { a2?: string; b2?: string; ab?: string; gaps?: 'empty' | 'filled' | 'none' } = {}
): Entities {
	const A = a * u;
	const B = b * u;
	const y0 = yb - A - B;
	const gaps = o.gaps ?? 'filled';
	const out: Entities = {
		pOut: rect(x0, y0, A + B, A + B, { fill: 0 }),
		sA: segment(x0, yb, x0 + A, yb, { tone: 'blue', width: 6 }),
		sB: segment(x0 + A, yb, x0 + A + B, yb, { tone: 'accent', width: 6 }),
		sA2: segment(x0, yb, x0, yb - A, { tone: 'blue', width: 6 }),
		sB2: segment(x0, yb - A, x0, y0, { tone: 'accent', width: 6 })
	};
	if (gaps !== 'none') {
		out.pA = rect(x0, yb - A, A, A, { tone: 'blue', fill: 0.3, label: o.a2 });
		out.pD = rect(x0 + A, y0, B, B, { tone: 'accent', fill: 0.35, label: o.b2 });
	}
	if (gaps === 'filled') {
		out.pB = rect(x0, y0, A, B, { tone: 'result', fill: 0.3, label: o.ab });
		out.pC = rect(x0 + A, yb - A, B, A, { tone: 'result', fill: 0.3, label: o.ab });
	} else if (gaps === 'empty') {
		out.pB = rect(x0, y0, A, B, { tone: 'error', fill: 0, dashed: true });
		out.pC = rect(x0 + A, yb - A, B, A, { tone: 'error', fill: 0, dashed: true });
	}
	return out;
}

/** Side labels: a and b along the bottom and the left of a square. */
function sideLabels(
	x0: number,
	yb: number,
	a: number,
	b: number,
	u: number,
	la: string,
	lb: string
) {
	const A = a * u;
	const B = b * u;
	return {
		la: text(x0 + A / 2, yb + 22, la, { size: 18 }),
		lb: text(x0 + A + B / 2, yb + 22, lb, { size: 18 }),
		la2: text(x0 - 36, yb - A / 2, la, { size: 18 }),
		lb2: text(x0 - 36, yb - A - B / 2, lb, { size: 18 })
	};
}

const tick = '✓';
const cross = '✗';

const lesson: LessonInput = {
	id: 'algebraic-identities',
	title: '$(a+b)^2$ and $a^2-b^2$ as areas',
	summary: 'Cut up a square and see why $(a + b)^2$ is not $a^2 + b^2$.',
	minutes: 9,
	level: 'intermediate',
	version: 1,
	requires: ['expanding-brackets'],
	metrics: [
		{ key: 'a', label: '$a$' },
		{ key: 'b', label: '$b$' },
		{ key: 'area', label: 'Area' }
	],
	goals: [
		{ text: '$(a + b)^2 = a^2 + 2ab + b^2$, seen as a cut-up square', step: 4 },
		{ text: 'An identity is true for every value of its letters', step: 5 },
		{ text: '$(a - b)^2 = a^2 - 2ab + b^2$', step: 6 },
		{ text: '$(a + b)(a - b) = a^2 - b^2$', step: 7 }
	],
	steps: [
		{
			short: 'The question',
			chapter: 'problem',
			title: 'What is the area of a square with side $3 + 2$?',
			body: [
				'This square garden has side $a + b$, where $a = 3$ m and $b = 2$ m. Its area is $(a + b) \\times (a + b)$, written $(a + b)^2$.',
				'What is the area, and can we write $(a + b)^2$ <b>without the bracket</b>?'
			],
			changes: ['+ square with two-part sides', '+ labels', '+ question'],
			metrics: { a: 3, b: 2, area: '?' },
			scene: {
				entities: {
					...square(110, 350, 3, 2, 50, { gaps: 'none' }),
					...sideLabels(110, 350, 3, 2, 50, '$a = 3$', '$b = 2$'),
					q: text(590, 200, 'Area $= (a + b)^2 = ?$', { size: 28, tone: 'unknown' })
				}
			}
		},
		{
			short: 'A popular guess',
			chapter: 'predict',
			title: 'Is it $a^2 + b^2$?',
			body: ['A common guess: square each part and add, $a^2 + b^2 = 9 + 4 = 13$.'],
			revealBody: [
				'But the whole square is $5 \\times 5 = 25$. Look at the picture: the two small squares <b>do not cover the whole garden</b>.'
			],
			callout: { kind: 'warn', text: '$(a + b)^2$ is not $a^2 + b^2$. Two pieces are missing.' },
			changes: ['+ blue square a²', '+ orange square b²', '~ empty corners blink'],
			metrics: { a: 3, b: 2, area: '?' },
			predict: {
				question: 'Is the area $a^2 + b^2 = 13$?',
				choices: [
					{ text: 'Yes, 13', hint: 'Count the whole square: it is 5 by 5.' },
					{ text: 'No, it is 25', correct: true }
				]
			},
			scene: { entities: {} },
			live: ({ revealed }) => ({
				scene: {
					entities: {
						...square(110, 350, 3, 2, 50, { gaps: 'empty', a2: '$a^2 = 9$', b2: '$b^2 = 4$' }),
						...sideLabels(110, 350, 3, 2, 50, '$a = 3$', '$b = 2$'),
						q: text(590, 200, 'Area = 9 + 4 = 13?', { size: 28, tone: 'unknown' }),
						...(revealed
							? { q2: text(590, 270, '$5 \\times 5 = 25$', { size: 28, tone: 'result' }) }
							: {})
					}
				},
				metrics: { a: 3, b: 2, area: revealed ? 25 : '?' }
			})
		},
		{
			short: 'Missing pieces',
			chapter: 'explore',
			title: 'Two rectangles fill the gaps',
			body: [
				'The gaps are two rectangles, each $a$ long and $b$ wide. Each has area $ab = 3 \\times 2 = 6$.',
				'So the square is made of four pieces: $a^2$, $b^2$ and <b>two copies of $ab$</b>.'
			],
			changes: ['+ two green rectangles ab'],
			metrics: { a: 3, b: 2, area: 25 },
			scene: {
				entities: {
					...square(110, 350, 3, 2, 50, {
						a2: '$a^2 = 9$',
						b2: '$b^2 = 4$',
						ab: '$ab = 6$'
					}),
					...sideLabels(110, 350, 3, 2, 50, '$a = 3$', '$b = 2$'),
					q: text(590, 200, '$a \\times b = ab = 6$', { size: 28, tone: 'result' })
				}
			}
		},
		{
			short: 'The identity',
			chapter: 'prove',
			title: '$(a + b)^2 = a^2 + 2ab + b^2$',
			body: [
				'Add the four pieces: $(a + b)^2 = a^2 + 2ab + b^2$. With our numbers, $9 + 12 + 4 = 25$ ✓.',
				'Drag the sliders. The square changes size, but it <b>always</b> splits into the same four pieces. That is why the rule holds for any lengths.'
			],
			callout: {
				kind: 'tip',
				text: 'Expanding gives the same result: $(a + b)(a + b) = a^2 + ab + ba + b^2$.'
			},
			changes: ['+ panel p1', '+ sliders a, b'],
			metrics: { a: 3, b: 2, area: 25 },
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'a', label: '$a$', min: 1, max: 6, value: 3 },
					{ key: 'b', label: '$b$', min: 1, max: 4, value: 2 }
				]
			},
			scene: { entities: {} },
			live: (v) => {
				const a = Number(v.a);
				const b = Number(v.b);
				const u = 32;
				const lab = (t: string, w: number, h: number) => (Math.min(w, h) >= 40 ? t : undefined);
				const s = a + b;
				return {
					scene: {
						entities: {
							...square(110, 380, a, b, u, {
								a2: lab('$a^2$', a * u, a * u),
								b2: lab('$b^2$', b * u, b * u),
								ab: lab('$ab$', a * u, b * u)
							}),
							...sideLabels(110, 380, a, b, u, '$a$', '$b$'),
							p1: panel(
								440,
								80,
								330,
								[
									'$(a + b)^2 = a^2 + ab + ab + b^2$',
									'$= a^2 + 2ab + b^2$',
									`$(${a} + ${b})^2 = ${s * s}$`,
									`$${a * a} + ${2 * a * b} + ${b * b} = ${a * a + 2 * a * b + b * b}$ ✓`
								],
								{ size: 18, lineH: 40, highlight: 1 }
							)
						}
					},
					metrics: { a, b, area: s * s }
				};
			}
		},
		{
			short: 'Identity',
			chapter: 'insight',
			title: 'True for every value',
			body: [
				'An equation like $2x + 1 = 7$ is true only for $x = 3$. But $(a + b)^2 = a^2 + 2ab + b^2$ is true for <b>every</b> pair of numbers.',
				'An equation that is true for every value of its letters is called an <b>identity</b>.'
			],
			changes: ['− square', '+ two cards', '+ table of checks'],
			metrics: { a: '–', b: '–', area: '–' },
			scene: {
				entities: {
					c1: group(210, 235, 360, 330, { style: 'box', tone: 'result' }),
					c1t: text(210, 100, '$(a + b)^2 = a^2 + 2ab + b^2$', { size: 20 }),
					t1: table(
						45,
						130,
						[
							['$a$', '$b$', '$(a + b)^2$', '$a^2 + 2ab + b^2$', ''],
							['1', '1', '4', '4', tick],
							['3', '2', '25', '25', tick],
							['5', '4', '81', '81', tick],
							['10', '1', '121', '121', tick]
						],
						{ colW: [40, 40, 90, 120, 40], rowH: 40, size: 16 }
					),
					c2: group(590, 235, 360, 330, { style: 'box', tone: 'muted' }),
					c2t: text(590, 100, '$2x + 1 = 7$', { size: 20 }),
					t2: table(
						465,
						130,
						[
							['$x$', '$2x + 1$', ''],
							['1', '3', cross],
							['2', '5', cross],
							['3', '7', tick],
							['4', '9', cross]
						],
						{ colW: [70, 120, 60], rowH: 40, size: 16, highlightRow: 3, tone: 'result' }
					)
				}
			}
		},
		{
			short: 'The minus version',
			chapter: 'prove',
			title: '$(a - b)^2 = a^2 - 2ab + b^2$',
			body: [
				'Start with a square of side $a$, and cut off a strip of width $b$ on the right and another on top. Each strip has area $ab$.',
				'The corner $b^2$ sat in both strips, so it was <b>taken away twice</b>. Put it back once: $(a - b)^2 = a^2 - 2ab + b^2$. Check: $3^2 = 9$ and $25 - 20 + 4 = 9$ ✓.'
			],
			changes: ['− cards', '+ square s2', '+ strips removed', '+ corner added back', '+ panel p2'],
			metrics: { a: 5, b: 2, area: 9 },
			scene: {
				entities: {
					pA: rect(90, 200, 150, 150, { tone: 'blue', fill: 0.3, label: '$(a - b)^2$' }),
					pB: rect(240, 100, 100, 250, { tone: 'error', fill: 0.2, label: '$ab$' }),
					pC: rect(90, 100, 250, 100, { tone: 'error', fill: 0.2 }),
					pCl: text(165, 150, '$ab$', { size: 18 }),
					pD: rect(240, 100, 100, 100, { tone: 'given', fill: 0.7, label: '$b^2$' }),
					lt: text(215, 78, '$a = 5$', { size: 18 }),
					lab: text(165, 372, '$a - b$', { size: 18 }),
					lb: text(290, 372, '$b$', { size: 18 }),
					p2: panel(
						430,
						120,
						320,
						['$a^2 - ab - ab + b^2$', '$= a^2 - 2ab + b^2$', '$25 - 20 + 4 = 9$ ✓'],
						{
							size: 20,
							lineH: 42,
							highlight: 1
						}
					)
				}
			}
		},
		{
			short: 'Difference of squares',
			chapter: 'prove',
			title: '$(a + b)(a - b) = a^2 - b^2$',
			body: [
				'Take a square of side $a$ and remove a small square of side $b$ from a corner. The L-shape left has area $a^2 - b^2$.',
				'Cut the L in two and move one piece. It becomes a rectangle <b>$(a + b)$ long and $(a - b)$ wide</b>. So $(a + b)(a - b) = a^2 - b^2$. Check: $7 \\times 3 = 21 = 25 - 4$ ✓.'
			],
			changes: ['− s2', '+ L-shape s3', '~ piece slides into a rectangle'],
			metrics: { a: 5, b: 2, area: 21 },
			scene: {
				entities: {
					gone: rect(160, 120, 80, 80, { tone: 'muted', fill: 0, dashed: true, width: 1.5 }),
					pA: rect(40, 200, 200, 120, { tone: 'blue', fill: 0.3, label: '$5 \\times 3$' }),
					pB: rect(40, 120, 120, 80, { tone: 'accent', fill: 0.35, label: '$3 \\times 2$' }),
					lL: text(140, 350, '$a^2 - b^2 = 21$', { size: 20 }),
					arr: segment(262, 260, 318, 260, { arrow: 'end', tone: 'muted', width: 3 }),
					qA: rect(420, 200, 200, 120, { tone: 'blue', fill: 0.3, label: '$5 \\times 3$' }),
					qB: rect(620, 200, 80, 120, { tone: 'accent', fill: 0.35, label: '$2 \\times 3$' }),
					rTop: text(560, 178, '$a + b = 7$', { size: 18 }),
					rSide: text(370, 260, '$a - b = 3$', { size: 18 }),
					rEq: text(560, 350, '$7 \\times 3 = 21$', { size: 20, tone: 'result' })
				}
			}
		},
		{
			short: 'Mental maths',
			chapter: 'technique',
			title: 'Hard sums made quick',
			body: [
				'Identities turn hard sums into quick ones. $102^2 = (100 + 2)^2 = 100^2 + 2 \\times 100 \\times 2 + 2^2 = 10404$.',
				'And $47 \\times 53$: both are 3 away from 50, so it is $(50 - 3)(50 + 3) = 2500 - 9 =$ <b>2491</b>.'
			],
			changes: ['− s3', '+ panels p3, p4', '+ mini diagrams'],
			metrics: { a: '–', b: '–', area: '–' },
			scene: {
				entities: {
					p3: panel(30, 80, 500, ['$102^2 = (100 + 2)^2 = 10000 + 400 + 4 = 10404$'], {
						size: 19,
						lineH: 44
					}),
					p4: panel(30, 260, 500, ['$47 \\times 53 = (50 - 3)(50 + 3) = 2500 - 9 = 2491$'], {
						size: 19,
						lineH: 44
					}),
					mA: rect(600, 60, 100, 100, { tone: 'blue', fill: 0.3 }),
					mB: rect(700, 60, 30, 100, { tone: 'result', fill: 0.3 }),
					mC: rect(600, 160, 100, 30, { tone: 'result', fill: 0.3 }),
					mD: rect(700, 160, 30, 30, { tone: 'accent', fill: 0.35 }),
					nA: rect(600, 270, 130, 90, { tone: 'blue', fill: 0.3 }),
					nB: rect(600, 230, 90, 40, { tone: 'blue', fill: 0.3 }),
					nG: rect(690, 230, 40, 40, { tone: 'muted', fill: 0, dashed: true, width: 1.5 })
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>$(a + b)^2 = a^2 + 2ab + b^2$</b>, never $a^2 + b^2$.</li><li>$(a - b)^2 = a^2 - 2ab + b^2$.</li><li>$(a + b)(a - b) = a^2 - b^2$.</li><li>An identity is true for every value of the letters.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: run these backwards. Turning $x^2 + 5x + 6$ back into brackets is called factorising.'
			},
			changes: ['~ summary view'],
			metrics: { a: 3, b: 2, area: 25 },
			scene: {
				entities: {
					pA: rect(70, 150, 100, 100, { tone: 'blue', fill: 0.3 }),
					pB: rect(70, 100, 100, 50, { tone: 'result', fill: 0.3 }),
					pC: rect(170, 150, 50, 100, { tone: 'result', fill: 0.3 }),
					pD: rect(170, 100, 50, 50, { tone: 'accent', fill: 0.35 }),
					i1: text(145, 300, '$(a + b)^2 = a^2 + 2ab + b^2$', { size: 18 }),
					sA: rect(330, 150, 100, 100, { tone: 'blue', fill: 0.3 }),
					sB: rect(430, 100, 50, 150, { tone: 'error', fill: 0.2 }),
					sC: rect(330, 100, 150, 50, { tone: 'error', fill: 0.2 }),
					sD: rect(430, 100, 50, 50, { tone: 'given', fill: 0.7 }),
					i2: text(405, 300, '$(a - b)^2 = a^2 - 2ab + b^2$', { size: 18 }),
					qA: rect(560, 160, 150, 90, { tone: 'blue', fill: 0.3 }),
					qB: rect(710, 160, 60, 90, { tone: 'accent', fill: 0.35 }),
					i3: text(660, 300, '$(a + b)(a - b) = a^2 - b^2$', { size: 17 })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question: 'Use $(a + b)(a - b) = a^2 - b^2$ to work out $52 \\times 48$.',
			answer: 2496,
			explain: '$52 \\times 48 = (50 + 2)(50 - 2) = 2500 - 4 = 2496$.'
		},
		{
			kind: 'choice',
			question: 'Expand $(x - 3)^2$.',
			choices: [
				{ text: '$x^2 + 9$' },
				{ text: '$x^2 - 9$' },
				{ text: '$x^2 - 6x + 9$', correct: true }
			],
			explain:
				'$(a - b)^2 = a^2 - 2ab + b^2$, so $x^2 - 2 \\times 3x + 9$. Don’t forget the $2ab$ term.'
		},
		{
			kind: 'number',
			question: 'Use $(a + b)^2$ to work out $101^2$.',
			answer: 10201,
			explain: '$(100 + 1)^2 = 10000 + 200 + 1 = 10201$.'
		}
	]
};

export default lesson;
