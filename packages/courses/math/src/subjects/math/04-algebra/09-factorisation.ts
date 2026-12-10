import type { Entity } from '@dfs/engine';
import { grid, panel, polygon, table, text, tile } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/04-algebra/09-factorisation.md
 * Tiles keep ids (sq, x0…, u0…) so they slide from loose piles into
 * rectangles. Negative areas (step 7) use a 2 × 2 grid as the table method.
 */

type Entities = Record<string, Entity>;

const XL = 130;
const U = 32;

/**
 * The x² tile at (x0, y0), `p` x-tiles standing to its right, `q` lying
 * below, and units filling the corner gap (q rows × p cols). Extra units
 * (when `units` > p·q) are left over in a red pile to the right.
 */
function rectangle(x0: number, y0: number, p: number, q: number, units = p * q): Entities {
	const out: Entities = { sq: tile(x0, y0, 'x2', { xl: XL, ul: U }) };
	for (let i = 0; i < p; i++) out[`x${i}`] = tile(x0 + XL + i * U, y0, 'x', { xl: XL, ul: U });
	for (let j = 0; j < q; j++)
		out[`x${p + j}`] = tile(x0, y0 + XL + j * U, 'x', { xl: XL, ul: U, flat: true });
	let k = 0;
	for (let j = 0; j < q; j++)
		for (let i = 0; i < p && k < units; i++, k++)
			out[`u${k}`] = tile(x0 + XL + i * U, y0 + XL + j * U, '1', { xl: XL, ul: U });
	const extraX = x0 + XL + p * U + 30;
	for (let n = 0; k < units; k++, n++)
		out[`u${k}`] = tile(extraX + (n % 2) * (U + 6), y0 + XL + Math.floor(n / 2) * (U + 6), '1', {
			xl: XL,
			ul: U,
			tone: 'error'
		});
	return out;
}

/** Side labels of a tile rectangle. */
const edges = (x0: number, y0: number, p: number, q: number, top: string, left: string) => ({
	top: text(x0 + (XL + p * U) / 2, y0 - 24, top, { size: 22, tone: 'accent' }),
	left: text(x0 - 16, y0 + (XL + q * U) / 2, left, { size: 22, tone: 'accent', anchor: 'end' })
});

/** Loose tiles: one x², `nx` x-tiles, `nu` units, in a pile on the left. */
function loose(nx: number, nu: number, x0 = 50, y0 = 110): Entities {
	const out: Entities = { sq: tile(x0, y0, 'x2', { xl: XL, ul: U }) };
	for (let i = 0; i < nx; i++)
		out[`x${i}`] = tile(x0 + XL + 30 + i * (U + 6), y0, 'x', { xl: XL, ul: U });
	for (let i = 0; i < nu; i++)
		out[`u${i}`] = tile(
			x0 + XL + 30 + (i % 6) * (U + 6),
			y0 + XL + 30 + Math.floor(i / 6) * (U + 6),
			'1',
			{ xl: XL, ul: U }
		);
	return out;
}

const SPLITS: Record<string, { p: number; q: number }> = {
	'14': { p: 1, q: 4 },
	'23': { p: 2, q: 3 }
};

const lesson: LessonInput = {
	id: 'factorisation',
	title: 'Factorising with algebra tiles',
	summary: 'Arrange tiles into a rectangle and read the brackets off its sides.',
	minutes: 10,
	level: 'intermediate',
	version: 1,
	requires: ['algebraic-identities'],
	metrics: [
		{ key: 'tiles', label: 'Tiles' },
		{ key: 'width', label: 'Width' },
		{ key: 'height', label: 'Height' }
	],
	goals: [
		{
			text: 'Factorising means writing an expression as a product, the reverse of expanding',
			step: 2
		},
		{ text: 'Take out a common factor', step: 3 },
		{ text: 'Factorise $x^2 + bx + c$ by building a rectangle', step: 5 },
		{ text: 'Handle negative numbers and the difference of two squares', step: 8 }
	],
	steps: [
		{
			short: 'The question',
			chapter: 'problem',
			title: 'Can these tiles make a rectangle?',
			body: [
				'Algebra tiles are shapes whose areas are terms. The big square has side $x$, so its area is $x^2$. A long tile is $x$ by 1, area $x$. A small square is 1 by 1, area 1.',
				'These tiles show $x^2 + 5x + 6$. Can you fit them <b>all into one rectangle</b>? Its sides would be the brackets.'
			],
			changes: ['+ 1 x² tile', '+ 5 x tiles', '+ 6 unit tiles', '+ question'],
			metrics: { tiles: '$x^2 + 5x + 6$', width: '?', height: '?' },
			scene: {
				entities: {
					...loose(5, 6, 60, 130),
					q: text(400, 60, '$x^2 + 5x + 6 = (\\;?\\;)(\\;?\\;)$', {
						size: 28,
						tone: 'unknown',
						w: 520
					})
				}
			}
		},
		{
			short: 'Factors',
			chapter: 'explore',
			title: 'A product is a rectangle',
			body: [
				'Twelve dots can be arranged into a 3 by 4 rectangle. So $12 = 3 \\times 4$, and 3 and 4 are called <b>factors</b> of 12: numbers that multiply to make it.',
				'<b>Factorising</b> means writing something as a product of factors. For an expression, the rectangle’s two sides are the factors.'
			],
			changes: ['+ 3 × 4 dot rectangle', '+ text'],
			metrics: { tiles: 12, width: 4, height: 3 },
			scene: {
				entities: {
					g1: grid(140, 130, 3, 4, { cell: 60, dots: true, topLabel: '4', leftLabel: '3' }),
					eq: text(580, 220, '$12 = 3 \\times 4$', { size: 34, tone: 'result' })
				}
			}
		},
		{
			short: 'Common factor',
			chapter: 'technique',
			title: '$6x + 9$: share every tile in equal rows',
			body: [
				'Both 6 and 9 divide by 3, and 3 is the biggest number that divides both. So the tiles fit into <b>3 equal rows</b>, each holding $2x + 3$.',
				'So $6x + 9 = 3(2x + 3)$. Taking out the shared number like this is called taking out a <b>common factor</b>. Expand to check.'
			],
			changes: ['− dots', '+ 6x + 9 tiles in 3 rows', '+ side labels', '+ panel p1'],
			metrics: { tiles: '$6x + 9$', width: '$2x + 3$', height: 3 },
			scene: {
				entities: (() => {
					const R = 40;
					const x0 = 70;
					const y0 = 160;
					const out: Entities = {};
					for (let r = 0; r < 3; r++) {
						for (let i = 0; i < 2; i++)
							out[`x${r * 2 + i}`] = tile(x0 + i * XL, y0 + r * R, 'x', {
								xl: XL,
								ul: R,
								flat: true
							});
						for (let i = 0; i < 3; i++)
							out[`u${r * 3 + i}`] = tile(x0 + 2 * XL + i * R, y0 + r * R, '1', { xl: XL, ul: R });
					}
					return {
						...out,
						top: text(x0 + (2 * XL + 3 * R) / 2, y0 - 24, '$2x + 3$', {
							size: 22,
							tone: 'accent'
						}),
						left: text(x0 - 16, y0 + 1.5 * R, '3', { size: 22, tone: 'accent', anchor: 'end' }),
						p1: panel(
							480,
							150,
							300,
							['$6x + 9 = 3(2x + 3)$', 'Check: $3 \\times 2x + 3 \\times 3 = 6x + 9$ ✓'],
							{ size: 16, lineH: 40 }
						)
					};
				})()
			}
		},
		{
			short: 'Build the rectangle',
			chapter: 'explore',
			title: 'Square in the corner, strips along the sides',
			body: [
				'Put the big square in the corner and lay the $x$ tiles along its sides. Try 2 on the right and 3 below.',
				'The gap in the corner is 3 by 2, and <b>6 units fill it exactly</b>. The rectangle is $(x + 2)$ wide and $(x + 3)$ tall. So $x^2 + 5x + 6 = (x + 2)(x + 3)$.'
			],
			callout: {
				kind: 'tip',
				text: 'Something like $x(x + 5) + 6$ is not factorised: it is a product plus 6, not one rectangle.'
			},
			changes: ['− 6x + 9 tiles', '~ tiles arrange into rectangle', '+ edge labels'],
			metrics: { tiles: '$x^2 + 5x + 6$', width: '$x + 2$', height: '$x + 3$' },
			interact: {
				kind: 'toggle',
				key: 'split',
				label: 'Strips right + below',
				value: '23',
				options: [
					{ value: '14', label: '1 + 4' },
					{ value: '23', label: '2 + 3' }
				]
			},
			scene: { entities: {} },
			live: (v) => {
				const s = SPLITS[String(v.split)] ?? SPLITS['23']!;
				const ok = s.p * s.q === 6;
				return {
					scene: {
						entities: {
							...rectangle(110, 100, s.p, s.q, 6),
							...edges(110, 100, s.p, s.q, `$x + ${s.p}$`, `$x + ${s.q}$`),
							note: ok
								? panel(470, 150, 300, ['gap: 3 by 2 = 6 units', '6 units fill it exactly ✓'], {
										size: 17
									})
								: panel(470, 150, 300, ['gap: 4 by 1 = 4 units', '2 units left over ✗'], {
										size: 17
									}),
							res: text(620, 300, ok ? '$(x + 2)(x + 3)$' : 'not a rectangle', {
								size: 24,
								tone: ok ? 'result' : 'error'
							})
						}
					},
					metrics: ok
						? { tiles: '$x^2 + 5x + 6$', width: '$x + 2$', height: '$x + 3$' }
						: { tiles: '$x^2 + 5x + 6$', width: '?', height: '?' }
				};
			}
		},
		{
			short: 'The pattern',
			chapter: 'derive',
			title: 'Two numbers: multiply to $c$, add to $b$',
			body: [
				'Why did 2 and 3 work? Expand the general case: $(x + p)(x + q) = x^2 + (p + q)x + pq$.',
				'So the corner block is $p \\times q$ and the strips add up to $p + q$. To factorise $x^2 + bx + c$, look for <b>two numbers that multiply to $c$ and add to $b$</b>.'
			],
			changes: ['~ labels → p, q', '+ panel p2'],
			metrics: { tiles: '$x^2 + bx + c$', width: '$x + p$', height: '$x + q$' },
			scene: {
				entities: {
					...(() => {
						const r = rectangle(80, 100, 2, 3);
						for (const [id, e] of Object.entries(r)) if (id !== 'sq') r[id] = { ...e, label: '' };
						return r;
					})(),
					...edges(80, 100, 2, 3, '$x + p$', '$x + q$'),
					lpx: text(80 + XL + U, 100 + XL / 2, '$px$', { size: 20, w: 60 }),
					lqx: text(80 + XL / 2, 100 + XL + 1.5 * U, '$qx$', { size: 20, w: 60 }),
					// Beside the corner block, not on its unit tiles.
					lpq: text(80 + XL + 2 * U + 12, 100 + XL + 1.5 * U, '$pq$', {
						size: 20,
						anchor: 'start'
					}),
					p2: panel(
						380,
						110,
						400,
						[
							'$(x + p)(x + q) = x^2 + px + qx + pq$',
							'$= x^2 + (p + q)x + pq$',
							'$p = 2$, $q = 3$: $p + q = 5$, $pq = 6$'
						],
						{ size: 17, lineH: 42 }
					)
				}
			}
		},
		{
			short: 'Your turn',
			chapter: 'predict',
			title: 'Which pair works for $x^2 + 7x + 12$?',
			body: ['All three pairs multiply to 12. Which one also <b>adds to 7</b>?'],
			revealBody: [
				'$3 + 4 = 7$. So $x^2 + 7x + 12 = (x + 3)(x + 4)$. Check: $x^2 + 4x + 3x + 12$ ✓.'
			],
			changes: ['− old rectangle', '+ new tiles', '+ table t1', '~ tiles snap (after answer)'],
			metrics: { tiles: '$x^2 + 7x + 12$', width: '?', height: '?' },
			predict: {
				question: 'Which pair multiplies to 12 and adds to 7?',
				choices: [
					{ text: '(1, 12)', hint: '$1 + 12 = 13$, too many strips.' },
					{ text: '(2, 6)', hint: '$2 + 6 = 8$, one strip too many.' },
					{ text: '(3, 4)', correct: true }
				]
			},
			scene: { entities: {} },
			live: ({ revealed }) => {
				const t1 = table(
					490,
					130,
					[
						['pair', 'product', 'sum'],
						['(1, 12)', '12', revealed ? '13' : '?'],
						['(2, 6)', '12', revealed ? '8' : '?'],
						['(3, 4)', '12', revealed ? '7' : '?']
					],
					{ colW: [100, 90, 80], highlightRow: revealed ? 3 : undefined }
				);
				return revealed
					? {
							scene: {
								entities: {
									...rectangle(80, 110, 4, 3),
									...edges(80, 110, 4, 3, '$x + 4$', '$x + 3$'),
									t1
								}
							},
							metrics: { tiles: '$x^2 + 7x + 12$', width: '$x + 4$', height: '$x + 3$' }
						}
					: { scene: { entities: { ...loose(7, 12, 30, 110), t1 } } };
			}
		},
		{
			short: 'Negative numbers',
			chapter: 'technique',
			title: '$x^2 + x - 6$: one pair has a negative',
			body: [
				'Tiles cannot have negative area, so we use the same picture as a table. We need two numbers that multiply to $-6$ and add to $+1$.',
				'$3 \\times (-2) = -6$ and $3 + (-2) = 1$. So $x^2 + x - 6 = (x + 3)(x - 2)$.'
			],
			callout: {
				kind: 'warn',
				text: 'Signs matter. $x^2 - 5x + 6$ needs numbers that multiply to $+6$ and add to $-5$: that is $-2$ and $-3$, giving $(x - 2)(x - 3)$. Always expand to check.'
			},
			changes: ['− tiles', '+ grid g2', '+ panel p3'],
			metrics: { tiles: '$x^2 + x - 6$', width: '$x + 3$', height: '$x - 2$' },
			scene: {
				entities: {
					g2: grid(110, 140, 2, 2, {
						cell: 100,
						regions: [
							{ r0: 0, c0: 0, r1: 1, c1: 1, tone: 'blue', label: '$x^2$' },
							{ r0: 0, c0: 1, r1: 1, c1: 2, tone: 'result', label: '$3x$' },
							{ r0: 1, c0: 0, r1: 2, c1: 1, tone: 'error', label: '$-2x$' },
							{ r0: 1, c0: 1, r1: 2, c1: 2, tone: 'error', label: '$-6$' }
						]
					}),
					h1: text(160, 115, '$x$', { size: 22, tone: 'accent' }),
					h2: text(260, 115, '$+3$', { size: 22, tone: 'accent' }),
					h3: text(90, 190, '$x$', { size: 22, tone: 'accent', anchor: 'end' }),
					h4: text(90, 290, '$-2$', { size: 22, tone: 'error', anchor: 'end' }),
					p3: panel(
						360,
						130,
						420,
						[
							'multiply to $-6$, add to $+1$: $3$ and $-2$',
							'$x^2 + x - 6 = (x + 3)(x - 2)$',
							'Check: $x^2 - 2x + 3x - 6 = x^2 + x - 6$ ✓'
						],
						{ size: 16, lineH: 42, highlight: 1 }
					)
				}
			}
		},
		{
			short: 'Difference of squares',
			chapter: 'technique',
			title: '$x^2 - 9$ has no middle term',
			body: [
				'$x^2 - 9$ is “a square minus a square”. You saw this shape last lesson: $a^2 - b^2 = (a + b)(a - b)$.',
				'With the pair method: multiply to $-9$, add to 0 (no $x$ term). That is 3 and $-3$. So $x^2 - 9 = (x + 3)(x - 3)$.'
			],
			callout: {
				kind: 'warn',
				text: 'A sum like $x^2 + 9$ does not split like this: $(x + 3)(x - 3)$ expands to $x^2 - 9$, not $x^2 + 9$.'
			},
			changes: ['− grid', '+ L-shape rearrangement', '+ panel p4'],
			metrics: { tiles: '$x^2 - 9$', width: '$x + 3$', height: '$x - 3$' },
			scene: {
				entities: {
					// L-shape: x by x square with a 3 by 3 corner cut away (x = 150, 3 = 50).
					la: polygon([90, 100, 240, 100, 240, 200, 90, 200], { tone: 'blue', fill: 0.35 }),
					lb: polygon([90, 200, 190, 200, 190, 250, 90, 250], { tone: 'teal', fill: 0.35 }),
					gap: polygon([190, 200, 240, 200, 240, 250, 190, 250], {
						tone: 'error',
						fill: 0,
						dashed: true
					}),
					lx: text(165, 76, '$x$', { size: 20 }),
					ly: text(70, 175, '$x$', { size: 20, anchor: 'end' }),
					l3: text(258, 225, '3', { size: 18, tone: 'error', anchor: 'start' }),
					lt: text(165, 290, '$x^2 - 9$', { size: 22 }),
					arrow: text(345, 175, '→', { size: 34, tone: 'muted' }),
					ra: polygon([430, 100, 580, 100, 580, 200, 430, 200], { tone: 'blue', fill: 0.35 }),
					rb: polygon([580, 100, 630, 100, 630, 200, 580, 200], { tone: 'teal', fill: 0.35 }),
					rx: text(530, 76, '$x + 3$', { size: 20, tone: 'accent' }),
					ry: text(415, 150, '$x - 3$', { size: 20, tone: 'accent', anchor: 'end' }),
					rt: text(530, 240, '$(x + 3)(x - 3)$', { size: 22, tone: 'result' }),
					p4: panel(
						160,
						310,
						480,
						['multiply to $-9$, add to $0$: $3$ and $-3$', '$x^2 - 9 = (x + 3)(x - 3)$'],
						{ size: 17, highlight: 1 }
					)
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Factorising</b> writes an expression as a product; it undoes expanding.</li><li>First look for a common factor: $6x + 9 = 3(2x + 3)$.</li><li>For $x^2 + bx + c$, find two numbers that <b>multiply to $c$ and add to $b$</b>.</li><li>$a^2 - b^2 = (a + b)(a - b)$.</li><li>Expand your answer to check it.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: use factorising to solve equations like $x^2 + 3x = 40$.'
			},
			changes: ['~ summary view'],
			metrics: { tiles: '$x^2 + 5x + 6$', width: '$x + 2$', height: '$x + 3$' },
			scene: {
				entities: {
					...rectangle(90, 110, 2, 3),
					...edges(90, 110, 2, 3, '$x + 2$', '$x + 3$'),
					rules: panel(
						380,
						90,
						400,
						[
							'1. Common factor first',
							'2. Multiply to $c$, add to $b$',
							'3. $a^2 - b^2 = (a + b)(a - b)$',
							'4. Expand to check'
						],
						{ title: 'Checklist', size: 17 }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Factorise $x^2 + 2x - 15$.',
			choices: [
				{ text: '$(x - 5)(x + 3)$' },
				{ text: '$(x + 5)(x - 3)$', correct: true },
				{ text: '$(x + 15)(x - 1)$' }
			],
			explain: 'You need two numbers that multiply to −15 and add to 2: 5 and −3.'
		},
		{
			kind: 'choice',
			question: 'Factorise $x^2 - 49$.',
			choices: [
				{ text: '$(x - 7)^2$' },
				{ text: '$x(x - 49)$' },
				{ text: '$(x + 7)(x - 7)$', correct: true }
			],
			explain: 'A difference of two squares: $a^2 - b^2 = (a + b)(a - b)$ with $b = 7$.'
		},
		{
			kind: 'choice',
			question: 'Factorise $8x + 12$ fully.',
			choices: [
				{ text: '$2(4x + 6)$' },
				{ text: '$4(2x + 3)$', correct: true },
				{ text: '$8(x + 4)$' }
			],
			explain:
				'The highest common factor of 8 and 12 is 4. $2(4x + 6)$ is true but not fully factorised.'
		}
	]
};

export default lesson;
