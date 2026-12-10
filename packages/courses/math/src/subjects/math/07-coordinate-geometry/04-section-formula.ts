import type { Entity } from '@dfs/engine';
import {
	axes,
	dot,
	formatNumber,
	jump,
	numberLine,
	panel,
	point,
	segment,
	sx,
	sy,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/07-coordinate-geometry/04-section-formula.md
 * Plane on the left; number lines and working on the right. The rope is
 * drawn as two coloured parts (A→P and P→B) with small cut marks.
 * Step 8's ratio slider runs over the five ratios 1 : 3 … 3 : 1 by position
 * (the slider value is an index; the ratio itself is shown on the stage).
 */

type Entities = Record<string, Entity>;
type P2 = [number, number];

/** The plane: x 0…10, y 0…12, 28 scene units per unit. */
const F: Frame = { x: 60, y: 50, w: 280, h: 336, xmin: 0, xmax: 10, ymin: 0, ymax: 12 };
const X = (v: number) => sx(F, v);
const Y = (v: number) => sy(F, v);
const fmt = formatNumber;
const pt = (p: P2) => `(${fmt(p[0])}, ${fmt(p[1])})`;

const A: P2 = [1, 2];
const B: P2 = [7, 11];
/** The point m pieces from A out of m + n. */
const divide = (m: number, n: number): P2 => [
	(m * B[0] + n * A[0]) / (m + n),
	(m * B[1] + n * A[1]) / (m + n)
];

const plane = () => ({ ax: axes(F, { xlabel: '$x$', ylabel: '$y$' }) });

const posts = (la = 'A (1, 2)', lb = 'B (7, 11)'): Entities => ({
	A: point(F, A[0], A[1], { tone: 'given', label: la, labelPos: 'se' }),
	B: point(F, B[0], B[1], { tone: 'given', label: lb, labelPos: 'nw' })
});

/**
 * The rope cut into m + n equal pieces: the part from A to P in one colour,
 * from P to B in another, with a small cut mark between pieces.
 */
function rope(m: number, n: number, labels = false): Entities {
	const k = m + n;
	const p = divide(m, n);
	const dx = X(B[0]) - X(A[0]);
	const dy = Y(B[1]) - Y(A[1]);
	const len = Math.hypot(dx, dy);
	const nx = (-dy / len) * 9;
	const ny = (dx / len) * 9;
	const out: Entities = {
		ropeA: segment(X(A[0]), Y(A[1]), X(p[0]), Y(p[1]), {
			width: 5,
			tone: 'blue',
			label: labels ? String(m) : undefined
		}),
		ropeB: segment(X(p[0]), Y(p[1]), X(B[0]), Y(B[1]), {
			width: 5,
			tone: 'accent',
			label: labels ? String(n) : undefined
		})
	};
	for (let i = 1; i < 6; i++) {
		const t = i < k ? i / k : 0;
		const cx = X(A[0]) + dx * t;
		const cy = Y(A[1]) + dy * t;
		// Unused marks shrink to nothing at A so the ids stay stable.
		const s = i < k ? 1 : 0;
		out[`cut${i}`] = segment(cx - nx * s, cy - ny * s, cx + nx * s, cy + ny * s, {
			width: 3,
			tone: 'ink'
		});
	}
	return out;
}

/** The x number line 0…8 in the right column, 40 units per unit. */
const NX = { x: 420, y: 330, width: 320, min: 0, max: 8, step: 1 };
const nx = (v: number) => NX.x + (v / 8) * NX.width;

/** The upright y number line 0…12, 28 units per unit (bottom at y 400). */
const NY = { x: 440, y: 400, width: 336, min: 0, max: 12, step: 1, vertical: true, labelEvery: 1 };
const ny = (v: number) => NY.y - (v / 12) * NY.width;

const SECTION = '$P = \\left(\\frac{m x_2 + n x_1}{m + n}, \\frac{m y_2 + n y_1}{m + n}\\right)$';

/** The five ratios of the step 8 slider. */
const RATIOS: [number, number][] = [
	[1, 3],
	[1, 2],
	[1, 1],
	[2, 1],
	[3, 1]
];

const lesson: LessonInput = {
	id: 'section-formula',
	title: 'Dividing a segment in a ratio',
	summary:
		'Cut a path into equal pieces and you can land a point anywhere along it, one-third, three-quarters, or any ratio you like.',
	minutes: 9,
	level: 'intermediate',
	version: 1,
	requires: ['midpoint', 'ratios', 'simplifying-expressions'],
	metrics: [
		{ key: 'ratio', label: 'Ratio' },
		{ key: 'piece', label: 'Pieces' },
		{ key: 'P', label: 'Point' }
	],
	goals: [
		{ text: 'Explain what “divides AB in the ratio m : n” means', step: 2 },
		{
			text: 'Find the point by splitting the path into m + n equal pieces, for x and y separately',
			step: 4
		},
		{ text: 'Use the section formula and see the midpoint formula as the 1 : 1 case', step: 8 }
	],
	steps: [
		{
			short: 'The question',
			chapter: 'problem',
			title: 'Where does the flag go?',
			body: [
				'A zip line runs from post A (1, 2) to post B (7, 11). You want a flag exactly <b>one-third of the way</b> from A to B.',
				'Where is the flag? Halving will not help this time, because one-third is not one-half.'
			],
			changes: ['+ axes', '+ A and B', '+ rope AB', '+ flag ?'],
			metrics: { ratio: '?', piece: '?', P: '?' },
			scene: {
				entities: {
					...plane(),
					rope: segment(X(A[0]), Y(A[1]), X(B[0]), Y(B[1]), { width: 4 }),
					...posts(),
					P: point(F, 3, 5, { tone: 'unknown', label: '⚑ ?', labelPos: 'se' }),
					q: text(580, 200, 'One-third of the way: where?', { size: 22, tone: 'unknown', w: 340 })
				}
			}
		},
		{
			short: 'Ratio split',
			chapter: 'explore',
			title: '“In the ratio 1 : 2”',
			body: [
				'The flag splits the rope into two parts: the part from A to the flag, and the part from the flag to B. The second part is twice as long as the first.',
				'We say P <b>divides AB in the ratio 1 : 2</b>. That means: cut the rope into 1 + 2 = <b>3 equal pieces</b>, and P is 1 piece from A.'
			],
			callout: {
				kind: 'concept',
				text: '“P divides AB in the ratio m : n” means AP : PB = m : n. Cut AB into m + n equal pieces; P is m pieces from A.'
			},
			changes: ['+ tick marks cutting AB into 3 equal pieces', '+ colours for 1 and 2'],
			metrics: { ratio: '1 : 2', piece: 3, P: '?' },
			scene: {
				entities: {
					...plane(),
					...rope(1, 2, true),
					...posts(),
					P: point(F, 3, 5, { tone: 'unknown', label: '⚑ P', labelPos: 'se' }),
					r: text(580, 150, 'AP : PB = 1 : 2', { size: 26 }),
					r2: text(580, 210, '3 equal pieces, P is 1 from A', {
						size: 18,
						tone: 'muted',
						bold: false,
						w: 340
					})
				}
			}
		},
		{
			short: 'Count pieces',
			chapter: 'derive',
			title: 'One number line at a time',
			body: [
				'Like the midpoint, do x first. A’s x is 1 and B’s x is 7. The gap is 6.',
				'Cut it into 3 equal pieces: each is 6 ÷ 3 = 2. The flag is 1 piece along from A: 1 + 2 = <b>3</b>. That is the flag’s x-coordinate.'
			],
			changes: ['+ x number line', '+ three equal jumps', '+ working panel'],
			metrics: { ratio: '1 : 2', piece: 3, P: '(3, ?)' },
			scene: {
				entities: {
					...plane(),
					...rope(1, 2),
					...posts(),
					P: point(F, 3, 5, { tone: 'unknown', label: '⚑ P', labelPos: 'se' }),
					calc: panel(
						420,
						70,
						340,
						['gap = 7 − 1 = 6', 'one piece = 6 ÷ 3 = 2', 'x = 1 + 1 × 2 = 3'],
						{
							highlight: 2
						}
					),
					nx: numberLine(NX),
					d1: dot(nx(1), NX.y, { tone: 'given' }),
					d7: dot(nx(7), NX.y, { tone: 'given' }),
					j0: jump(nx(1), nx(3), NX.y, { height: 40, tone: 'blue', label: '2' }),
					j1: jump(nx(3), nx(5), NX.y, { height: 40, tone: 'accent', label: '2' }),
					j2: jump(nx(5), nx(7), NX.y, { height: 40, tone: 'accent', label: '2' }),
					d3: dot(nx(3), NX.y, { tone: 'result' })
				}
			}
		},
		{
			short: 'Same for y',
			chapter: 'explore',
			title: 'Now the y-coordinate',
			body: [
				'Now y. A’s y is 2 and B’s y is 11. The gap is 9, so each piece is 9 ÷ 3 = 3. The flag is 1 piece up from A: 2 + 3 = 5.',
				'So the flag goes at <b>P (3, 5)</b>. Because x and y both moved one-third of their gap, P lands exactly on the rope.'
			],
			changes: ['+ y number line', '~ P revealed at (3, 5)'],
			metrics: { ratio: '1 : 2', piece: 3, P: '(3, 5)' },
			scene: {
				entities: {
					...plane(),
					...rope(1, 2),
					...posts(),
					P: point(F, 3, 5, { tone: 'result', label: '⚑ P (3, 5)', labelPos: 'se' }),
					ny: numberLine(NY),
					e2: dot(NY.x, ny(2), { tone: 'given' }),
					e11: dot(NY.x, ny(11), { tone: 'given' }),
					k0: segment(NY.x + 16, ny(2), NY.x + 16, ny(5), { width: 3, tone: 'blue', arrow: 'end' }),
					k1: segment(NY.x + 16, ny(5), NY.x + 16, ny(8), {
						width: 3,
						tone: 'accent',
						arrow: 'end'
					}),
					k2: segment(NY.x + 16, ny(8), NY.x + 16, ny(11), {
						width: 3,
						tone: 'accent',
						arrow: 'end'
					}),
					e5: dot(NY.x, ny(5), { tone: 'result' }),
					calc: panel(
						490,
						70,
						280,
						[
							'gap = 7 − 1 = 6',
							'one piece = 6 ÷ 3 = 2',
							'x = 1 + 1 × 2 = 3',
							'gap = 11 − 2 = 9',
							'one piece = 9 ÷ 3 = 3',
							'y = 2 + 1 × 3 = 5'
						],
						{ highlight: 5, size: 17 }
					)
				}
			}
		},
		{
			short: 'Change the ratio',
			chapter: 'predict',
			title: 'What about 2 : 1?',
			body: [
				'Now the ratio is 2 : 1. Still 3 equal pieces, but P is <b>2 pieces</b> from A. Where does it land?'
			],
			revealBody: [
				'x: 1 + 2 × 2 = 5. y: 2 + 2 × 3 = 8. So <b>P = (5, 8)</b>, two-thirds of the way from A.'
			],
			changes: ['~ ratio 1 : 2 → 2 : 1', '~ P to (5, 8)'],
			metrics: { ratio: '2 : 1', piece: 3, P: '?' },
			predict: {
				question: 'Where is the point dividing A (1, 2) to B (7, 11) in the ratio 2 : 1?',
				choices: [
					{ text: '(5, 8)', correct: true },
					{ text: '(3, 5)', hint: 'That one is 1 piece from A. Here P is 2 pieces from A.' },
					{ text: '(4, 6.5)', hint: 'That is the midpoint, which is the ratio 1 : 1.' }
				]
			},
			scene: { entities: {} },
			live: ({ revealed }) => ({
				scene: {
					entities: {
						...plane(),
						...rope(2, 1, true),
						...posts(),
						P: revealed
							? point(F, 5, 8, { tone: 'result', label: '⚑ P (5, 8)', labelPos: 'se' })
							: point(F, 3, 5, { tone: 'unknown', hollow: true, label: '⚑ ?', labelPos: 'se' }),
						r: text(580, 120, 'AP : PB = 2 : 1', { size: 26 }),
						...(revealed
							? {
									calc: panel(440, 180, 300, ['x = 1 + 2 × 2 = 5', 'y = 2 + 2 × 3 = 8'], {
										highlight: 1
									})
								}
							: {})
					}
				},
				metrics: { ratio: '2 : 1', piece: 3, P: revealed ? '(5, 8)' : '?' }
			})
		},
		{
			short: 'The general rule',
			chapter: 'derive',
			title: 'From counting pieces to a formula',
			body: [
				'In general there are m + n pieces, and P is m pieces from A. So $x = x_1 + \\frac{m(x_2 − x_1)}{m + n}$.',
				'Tidying it up (panel) gives the <b>section formula</b>: $P = \\left(\\frac{m x_2 + n x_1}{m + n}, \\frac{m y_2 + n y_1}{m + n}\\right)$. Check it with 2 : 1: x = 15 ÷ 3 = 5 and y = (22 + 2) ÷ 3 = 8. It matches.'
			],
			callout: {
				kind: 'insight',
				text: 'Both forms always give the same point. Use whichever feels clearer: “start at A and add m pieces” or the tidy formula.'
			},
			changes: ['~ labels become letters', '+ derivation in panel', '+ section formula'],
			metrics: { ratio: 'm : n', piece: 'm + n', P: 'formula' },
			scene: {
				entities: {
					...plane(),
					...rope(2, 1, true),
					...posts('$A\\,(x_1, y_1)$', '$B\\,(x_2, y_2)$'),
					P: point(F, 5, 8, { tone: 'result', label: '$P$', labelPos: 'se' }),
					formula: text(590, 60, SECTION, { size: 20, w: 360 }),
					calc: panel(
						400,
						100,
						380,
						[
							'one piece $= (x_2 - x_1) \\div (m + n)$',
							'$x = x_1 + m \\times (x_2 - x_1) \\div (m + n)$',
							'write $x_1$ as $(m + n) \\times x_1 \\div (m + n)$',
							'$x = ((m + n)x_1 + m x_2 - m x_1) \\div (m + n)$',
							'$x = (m x_2 + n x_1) \\div (m + n)$',
							'check 2 : 1 →',
							'$(2 \\times 7 + 1 \\times 1) \\div 3 = 15 \\div 3 = 5$ ✓'
						],
						{ size: 15, highlight: 4 }
					)
				}
			}
		},
		{
			short: 'The swap trap',
			chapter: 'insight',
			title: 'm goes with B, n goes with A',
			body: [
				'In the formula, <b>m multiplies B’s coordinates</b>, and n multiplies A’s. It feels backwards, but think about it: a bigger m means P is further from A, so it is closer to B, and B should get the bigger say.',
				'If you pair m with A by mistake, you land at the 2 : 1 point instead of the 1 : 2 point.'
			],
			callout: {
				kind: 'warn',
				text: 'Always sanity-check: a ratio 1 : 2 point must be <b>closer to A</b>. If your answer is closer to B, the m and n are swapped.'
			},
			changes: ['+ wrong flag at (5, 8), crossed out', '+ cross-over arrows in formula'],
			metrics: { ratio: '1 : 2', piece: 3, P: '(3, 5)' },
			scene: {
				entities: {
					...plane(),
					...rope(1, 2, true),
					...posts(),
					P: point(F, 3, 5, { tone: 'result', label: '⚑ P (3, 5)', labelPos: 'se' }),
					W: point(F, 5, 8, { tone: 'error' }),
					wx: text(X(5), Y(8), '✕', { size: 30, tone: 'error' }),
					formula: text(590, 70, SECTION, { size: 20, w: 360 }),
					pair: panel(420, 120, 340, ['$m$ pairs with $x_2$ (B)', '$n$ pairs with $x_1$ (A)'], {
						title: 'Cross over'
					}),
					ok: text(590, 290, '$(1 \\times 7 + 2 \\times 1) \\div 3 = 3$', {
						size: 18,
						tone: 'result',
						w: 340
					}),
					bad: text(590, 340, '$(1 \\times 1 + 2 \\times 7) \\div 3 = 5$ ✕', {
						size: 18,
						tone: 'error',
						w: 340
					})
				}
			}
		},
		{
			short: 'Midpoint as 1 : 1',
			chapter: 'insight',
			title: 'Ratio 1 : 1 is the midpoint',
			body: [
				'Set the ratio to 1 : 1. The formula gives $\\left(\\frac{x_1 + x_2}{2}, \\frac{y_1 + y_2}{2}\\right)$, exactly the midpoint rule.',
				'Here that is ((1 + 7) ÷ 2, (2 + 11) ÷ 2) = <b>(4, 6.5)</b>. The midpoint was the section formula all along.'
			],
			changes: ['+ ratio slider', '~ P moves with the ratio'],
			metrics: { ratio: '1 : 1', piece: 2, P: '(4, 6.5)' },
			interact: {
				kind: 'slider',
				controls: [{ key: 'r', label: 'Ratio: 1 : 3 → 3 : 1', min: 0, max: 4, step: 1, value: 2 }]
			},
			scene: { entities: {} },
			live: (v) => {
				const [m, n] = RATIOS[Math.round(Number(v.r))] ?? RATIOS[2]!;
				const p = divide(m, n);
				return {
					scene: {
						entities: {
							...plane(),
							...rope(m, n, true),
							...posts(),
							P: point(F, p[0], p[1], { tone: 'result', label: `⚑ P ${pt(p)}`, labelPos: 'se' }),
							r: text(590, 90, `AP : PB = ${m} : ${n}`, { size: 26 }),
							calc: panel(
								420,
								140,
								340,
								[
									`$x = (${m} \\times 7 + ${n} \\times 1) \\div ${m + n} = ${fmt(p[0])}$`,
									`$y = (${m} \\times 11 + ${n} \\times 2) \\div ${m + n} = ${fmt(p[1])}$`
								],
								{ size: 17 }
							),
							...(m === n
								? { badge: text(590, 300, 'midpoint', { size: 24, tone: 'result' }) }
								: {})
						}
					},
					metrics: { ratio: `${m} : ${n}`, piece: m + n, P: pt(p) }
				};
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>“P divides AB in the ratio m : n” means AP : PB = m : n.</li><li>Cut the path into <b>m + n equal pieces</b>; P is m pieces from A.</li><li>Do x and y separately.</li><li>Section formula: $P = \\left(\\frac{m x_2 + n x_1}{m + n}, \\frac{m y_2 + n y_1}{m + n}\\right)$; m pairs with B.</li><li>Ratio 1 : 1 gives the midpoint.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: how steep is the zip line? That number is called slope.'
			},
			changes: ['− slider', '~ ratio back to 1 : 2'],
			metrics: { ratio: '1 : 2', piece: 3, P: '(3, 5)' },
			scene: {
				entities: {
					...plane(),
					...rope(1, 2, true),
					...posts(),
					P: point(F, 3, 5, { tone: 'result', label: '⚑ P (3, 5)', labelPos: 'se' }),
					formula: text(590, 200, SECTION, { size: 20, w: 360 })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'P divides the segment from A (0, 0) to B (12, 6) in the ratio 1 : 2. Where is P?',
			choices: [{ text: '(4, 2)', correct: true }, { text: '(8, 4)' }, { text: '(6, 3)' }],
			explain:
				'Cut AB into 1 + 2 = 3 equal pieces; P is 1 piece from A, a third of the way: (4, 2). (8, 4) is the ratio 2 : 1 and (6, 3) is the midpoint.'
		},
		{
			kind: 'number',
			question:
				'P divides A (2, 5) to B (10, 1) in the ratio 3 : 1. What is the x-coordinate of P?',
			answer: 8,
			explain:
				'$x = \\frac{3 \\times 10 + 1 \\times 2}{3 + 1} = \\frac{32}{4} = 8$. The m = 3 goes with B.'
		}
	]
};

export default lesson;
