import {
	axes,
	circle,
	formatNumber,
	numberLine,
	panel,
	point,
	polygon,
	segment,
	sx,
	sy,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/07-coordinate-geometry/08-equation-of-a-circle.md
 * Equal scale on both axes (24 scene units per metre). Step 3 drags P round
 * the circle with a `project` that turns the pointer into an angle.
 * Step 7 asks for a centre drag plus a radius slider; a step has one
 * control, so the radius is a second drag handle on a small track under
 * the working (1 to 3).
 */

/** The plane: x and y −7…7. */
const U = 24;
const F: Frame = { x: 40, y: 55, w: 14 * U, h: 14 * U, xmin: -7, xmax: 7, ymin: -7, ymax: 7 };
const X = (v: number) => sx(F, v);
const Y = (v: number) => sy(F, v);
const fmt = formatNumber;
const pt = (x: number, y: number) => `(${fmt(x)}, ${fmt(y)})`;

const plane = () => ({ ax: axes(F, { xlabel: '$x$', ylabel: '$y$' }) });

const ring = (a: number, b: number, r: number, o: Parameters<typeof circle>[3] = {}) =>
	circle(X(a), Y(b), r * U, { tone: 'given', ...o });

const sprinkler = () => point(F, 0, 0, { tone: 'blue', label: 'sprinkler', labelPos: 'sw' });

/** "(x − a)²" with the sign flipped the way the equation shows it. */
const bracket = (v: string, a: number) =>
	a === 0 ? `${v}^2` : `(${v} ${a > 0 ? '-' : '+'} ${fmt(Math.abs(a))})^2`;
const circleEq = (a: number, b: number, r: number) =>
	`$${bracket('x', a)} + ${bracket('y', b)} = ${r * r}$`;

/** Track for the radius handle in step 7: r 1…3 across 160 scene units. */
const TR: Frame = { x: 520, y: 360, w: 160, h: 20, xmin: 1, xmax: 3, ymin: 0, ymax: 1 };

const lesson: LessonInput = {
	id: 'equation-of-a-circle',
	title: 'The equation of a circle',
	summary:
		'A circle is every point at one fixed distance from a centre, and the distance formula turns that sentence into an equation.',
	minutes: 8,
	level: 'intermediate',
	version: 1,
	requires: ['distance-formula', 'circles-and-pi'],
	metrics: [
		{ key: 'centre', label: 'Centre' },
		{ key: 'r', label: 'Radius' },
		{ key: 'test', label: 'Point' }
	],
	goals: [
		{ text: 'Derive $x^2 + y^2 = r^2$ from the distance formula', step: 3 },
		{ text: 'Use the equation to tell if a point is on, inside or outside a circle', step: 5 },
		{ text: 'Write and read $(x − a)^2 + (y − b)^2 = r^2$ for any centre', step: 8 }
	],
	steps: [
		{
			short: 'The question',
			chapter: 'problem',
			title: 'Which spots are on the edge?',
			body: [
				'A sprinkler at the origin (0, 0) wets the ground up to exactly 5 m away, in every direction.',
				'Is the point A (3, 4) on the edge of the wet patch? What about B (4, 2) and C (5, 5)? Let’s find a rule that answers it for <b>any</b> point.'
			],
			changes: ['+ axes', '+ sprinkler at origin', '+ three test points'],
			metrics: { centre: '(0, 0)', r: 5, test: '?' },
			scene: {
				entities: {
					...plane(),
					O: sprinkler(),
					A: point(F, 3, 4, { tone: 'unknown', label: 'A (3, 4) ?', labelPos: 'se' }),
					B: point(F, 4, 2, { tone: 'unknown', label: 'B (4, 2) ?', labelPos: 'se' }),
					C: point(F, 5, 5, { tone: 'unknown', label: 'C (5, 5) ?', labelPos: 'nw' }),
					q: text(600, 180, 'Wets up to 5 m away', { size: 22, tone: 'blue' })
				}
			}
		},
		{
			short: 'Same distance',
			chapter: 'explore',
			title: 'A circle is all points at one distance',
			body: [
				'The edge of the wet patch is every point exactly 5 m from the sprinkler. The quickest ones to find are (5, 0), (0, 5), (−5, 0) and (0, −5).',
				'Joining all such points makes a <b>circle</b>. The fixed point is the <b>centre</b>, and the fixed distance is the <b>radius</b>.'
			],
			changes: ['+ four points at distance 5', '+ circle radius 5'],
			metrics: { centre: '(0, 0)', r: 5, test: '?' },
			scene: {
				entities: {
					...plane(),
					C1: ring(0, 0, 5),
					r1: segment(X(0), Y(0), X(5), Y(0), { width: 2.5, tone: 'accent', label: '5' }),
					r2: segment(X(0), Y(0), X(0), Y(5), { width: 2.5, tone: 'accent' }),
					r3: segment(X(0), Y(0), X(-5), Y(0), { width: 2.5, tone: 'accent' }),
					r4: segment(X(0), Y(0), X(0), Y(-5), { width: 2.5, tone: 'accent' }),
					e1: point(F, 5, 0, { tone: 'result', r: 6 }),
					e2: point(F, 0, 5, { tone: 'result', r: 6 }),
					e3: point(F, -5, 0, { tone: 'result', r: 6 }),
					e4: point(F, 0, -5, { tone: 'result', r: 6 }),
					O: sprinkler(),
					cap: panel(440, 150, 320, ['centre (0, 0)', 'radius 5'], { title: 'Circle' })
				}
			}
		},
		{
			short: 'Distance to equation',
			chapter: 'derive',
			title: 'Pythagoras around the circle',
			body: [
				'Take any point P (x, y) on the circle. The distance formula says its distance from the origin is $\\sqrt{x^2 + y^2}$. That distance must be 5.',
				'If the square root of a number is 5, that number is 5 × 5 = 25. So $x^2 + y^2 = 25$. For any radius r: <b>$x^2 + y^2 = r^2$</b>. Drag P around: the triangle changes but $x^2 + y^2$ stays 25.'
			],
			callout: {
				kind: 'warn',
				text: 'The 25 is the radius <b>squared</b>. The radius of $x^2 + y^2 = 25$ is $\\sqrt{25} = 5$, not 25.'
			},
			changes: ['+ moving point P with triangle', '+ derivation panel'],
			metrics: { centre: '(0, 0)', r: 5, test: 25 },
			interact: {
				kind: 'drag',
				handles: [
					{
						target: 'P',
						label: 'point P on the circle',
						x: { key: 't', min: 0, max: 360, step: 0, value: 53.13 },
						project: (p) => ({
							t: ((Math.atan2(-(p.y - Y(0)), p.x - X(0)) * 180) / Math.PI + 360) % 360
						})
					}
				]
			},
			scene: { entities: {} },
			live: (v) => {
				const t = (Number(v.t) * Math.PI) / 180;
				const x = 5 * Math.cos(t);
				const y = 5 * Math.sin(t);
				const n = (u: number) => (u < 0 ? `(${u.toFixed(2)})` : u.toFixed(2)).replace('-', '−');
				return {
					scene: {
						entities: {
							...plane(),
							C1: ring(0, 0, 5),
							tri: polygon([0, 0, x, 0, x, y], {
								frame: F,
								tone: 'blue',
								fill: 0.15,
								// Short sides drop their label, so it can't sit on O or P.
								sideLabels: [Math.abs(x) > 1.2 ? '$x$' : '', Math.abs(y) > 1.2 ? '$y$' : '', '5']
							}),
							O: point(F, 0, 0, { tone: 'blue', r: 6 }),
							P: point(F, x, y, {
								tone: 'result',
								r: 10,
								label: 'P (x, y)',
								// Outward from the centre, but never off the stage's left edge.
								labelPos: `${y >= 0 ? 'n' : 's'}${x >= 0 || x < -4 ? 'e' : 'w'}` as 'ne'
							}),
							calc: panel(
								420,
								70,
								360,
								[
									'distance $= \\sqrt{(x - 0)^2 + (y - 0)^2}$',
									'$\\sqrt{x^2 + y^2} = 5$',
									'square both sides: $x^2 + y^2 = 25$',
									'any radius $r$: $x^2 + y^2 = r^2$'
								],
								{ size: 17, highlight: 2 }
							),
							live: text(600, 330, `${n(x)}² + ${n(y)}² = 25.00`, {
								size: 18,
								tone: 'result',
								w: 360
							})
						}
					},
					metrics: { centre: '(0, 0)', r: 5, test: 25 }
				};
			}
		},
		{
			short: 'Test a point',
			chapter: 'predict',
			title: 'On, inside or outside?',
			body: [
				'A (3, 4): $9 + 16 = 25$. It fits the equation exactly, so A is <b>on</b> the circle.',
				'Now B (4, 2). Work out $4^2 + 2^2$ and predict where B is.'
			],
			changes: ['+ check for A', '+ check for B'],
			metrics: { centre: '(0, 0)', r: 5, test: '?' },
			predict: {
				question: 'Is B (4, 2) on, inside or outside the circle?',
				choices: [
					{ text: 'On', hint: 'On means x² + y² is exactly 25. What is 16 + 4?' },
					{ text: 'Inside', correct: true },
					{ text: 'Outside', hint: 'Is 20 more or less than 25?' }
				]
			},
			scene: { entities: {} },
			live: ({ revealed }) => ({
				scene: {
					entities: {
						...plane(),
						C1: ring(0, 0, 5),
						O: point(F, 0, 0, { tone: 'blue', r: 6 }),
						...(revealed
							? {
									ob: segment(X(0), Y(0), X(4), Y(2), { width: 2.5, tone: 'accent' }),
									obt: text(X(2.2), Y(1.1) + 18, '√20 ≈ 4.47', { size: 15, tone: 'accent' })
								}
							: {}),
						A: point(F, 3, 4, { tone: 'result', label: 'A (3, 4)' }),
						B: point(F, 4, 2, {
							tone: revealed ? 'result' : 'unknown',
							label: revealed ? 'B (4, 2)' : 'B (4, 2) ?',
							labelPos: 'se'
						}),
						calc: panel(
							420,
							120,
							360,
							[
								'A: $3^2 + 4^2 = 9 + 16 = 25$ → on',
								revealed ? 'B: $4^2 + 2^2 = 16 + 4 = 20 < 25$ → inside' : 'B: ?'
							],
							{ size: 15, highlight: revealed ? 1 : undefined }
						)
					}
				},
				metrics: { centre: '(0, 0)', r: 5, test: revealed ? 20 : '?' }
			})
		},
		{
			short: 'Wet or dry',
			chapter: 'insight',
			title: 'Less, equal or more than r²',
			body: [
				'C (5, 5) gives 25 + 25 = 50, which is more than 25. C is <b>outside</b>, about 7.07 m away. It stays dry.',
				'So: if $x^2 + y^2$ is less than $r^2$, the point is inside. Equal: on the circle. More: outside.'
			],
			changes: ['+ check for C', '+ inside tint'],
			metrics: { centre: '(0, 0)', r: 5, test: 50 },
			scene: {
				entities: {
					...plane(),
					C1: ring(0, 0, 5, { tone: 'blue', filled: true }),
					O: point(F, 0, 0, { tone: 'blue', r: 6 }),
					oc: segment(X(0), Y(0), X(5), Y(5), { width: 2.5, tone: 'error' }),
					oct: text(X(2.2), Y(3.2) - 10, '√50 ≈ 7.07', { size: 15, tone: 'error', anchor: 'end' }),
					A: point(F, 3, 4, { tone: 'result', label: 'A on', labelPos: 'nw' }),
					B: point(F, 4, 2, { tone: 'result', label: 'B inside', labelPos: 'se' }),
					C: point(F, 5, 5, { tone: 'error', label: 'C outside', labelPos: 'nw' }),
					calc: panel(
						420,
						100,
						360,
						[
							'C: $5^2 + 5^2 = 50 > 25$ → outside',
							'$x^2 + y^2 < r^2$: inside',
							'$x^2 + y^2 = r^2$: on',
							'$x^2 + y^2 > r^2$: outside'
						],
						{ size: 17, highlight: 0 }
					)
				}
			}
		},
		{
			short: 'Move the centre',
			chapter: 'derive',
			title: 'A circle centred anywhere',
			body: [
				'Now the centre is at (2, 1) and the radius is 3. The across side of the triangle is no longer x; it is <b>x − 2</b>, the distance from the centre’s x. The up side is y − 1.',
				'The distance formula gives $(x − 2)^2 + (y − 1)^2 = 9$. For any centre (a, b) and radius r: <b>$(x − a)^2 + (y − b)^2 = r^2$</b>.'
			],
			changes: ['− circle C1', '~ centre to (2, 1)', '+ circle C2 radius 3', '+ new derivation'],
			metrics: { centre: '(2, 1)', r: 3, test: 9 },
			scene: {
				entities: {
					...plane(),
					C2: ring(2, 1, 3),
					tri: polygon([2, 1, 3.72, 1, 3.72, 3.46], {
						frame: F,
						tone: 'blue',
						fill: 0.15,
						sideLabels: ['', '', '3']
					}),
					// The legs are short: label them clear of O and P.
					triX: text(X(2.86), Y(1) + 26, '$x - 2$', { size: 16 }),
					triY: text(X(3.72) + 10, Y(2.23), '$y - 1$', { size: 16, anchor: 'start' }),
					e1: point(F, 5, 1, { tone: 'result', r: 6, label: '(5, 1)', labelPos: 'se' }),
					e2: point(F, 2, 4, { tone: 'result', r: 6, label: '(2, 4)', labelPos: 'nw' }),
					e3: point(F, -1, 1, { tone: 'result', r: 6, label: '(−1, 1)', labelPos: 'nw' }),
					e4: point(F, 2, -2, { tone: 'result', r: 6, label: '(2, −2)', labelPos: 'se' }),
					O: point(F, 2, 1, { tone: 'blue', r: 6 }),
					P: point(F, 3.72, 3.46, { tone: 'result', label: 'P (x, y)' }),
					calc: panel(
						420,
						80,
						360,
						[
							'distance from (2, 1) to (x, y)',
							'$= \\sqrt{(x - 2)^2 + (y - 1)^2} = 3$',
							'$(x - 2)^2 + (y - 1)^2 = 9$',
							'centre $(a, b)$: $(x - a)^2 + (y - b)^2 = r^2$'
						],
						{ size: 15, highlight: 3 }
					)
				}
			}
		},
		{
			short: 'Drag the circle',
			chapter: 'explore',
			title: 'Watch the equation follow the centre',
			body: [
				'Drag the centre around. When the centre’s x is positive, you see $(x − \\ldots)$. When it moves to a negative x, like −3, the bracket becomes $(x − (−3)) = (x + 3)$.',
				'Change the radius: the number on the right is always the radius <b>squared</b>.'
			],
			changes: ['~ centre draggable', '+ radius slider', '+ live equation'],
			metrics: { centre: '(2, 1)', r: 3, test: 9 },
			interact: {
				kind: 'drag',
				handles: [
					{
						target: 'O',
						label: 'the centre',
						frame: F,
						x: { key: 'a', min: -4, max: 4, step: 1, value: 2 },
						y: { key: 'b', min: -4, max: 4, step: 1, value: 1 }
					},
					{
						target: 'R',
						label: 'the radius',
						frame: TR,
						x: { key: 'r', min: 1, max: 3, step: 1, value: 3 }
					}
				]
			},
			scene: { entities: {} },
			live: (v) => {
				const a = Number(v.a);
				const b = Number(v.b);
				const r = Number(v.r);
				return {
					scene: {
						entities: {
							...plane(),
							C2: ring(a, b, r),
							rad: segment(X(a), Y(b), X(a + r), Y(b), { width: 2.5, tone: 'accent' }),
							// Under the radius, clear of the centre dot and its grab ring even when r = 1.
							radT: text(X(a + r / 2), Y(b) + 32, String(r), { size: 16, tone: 'accent' }),
							O: point(F, a, b, { tone: 'blue', r: 10, label: pt(a, b), labelPos: 'nw' }),
							eq: text(600, 150, circleEq(a, b, r), { size: 24, w: 360 }),
							track: numberLine({
								x: TR.x,
								y: TR.y + TR.h / 2,
								width: TR.w,
								min: 1,
								max: 3,
								step: 1
							}),
							trackT: text(600, 320, 'radius', { size: 16, tone: 'muted', bold: false }),
							R: point(TR, r, 0.5, { tone: 'accent', r: 10 }),
							hint: text(600, 100, 'Drag the centre, or the radius dot.', {
								size: 16,
								tone: 'muted',
								bold: false
							})
						}
					},
					metrics: { centre: pt(a, b), r, test: r * r }
				};
			}
		},
		{
			short: 'Read it backwards',
			chapter: 'insight',
			title: 'Find the centre from the equation',
			body: [
				'Given $(x − 2)^2 + (y + 1)^2 = 9$, where is the centre? Write it as $(x − 2)^2 + (y − (−1))^2 = 3^2$. The centre is <b>(2, −1)</b> and the radius is 3.'
			],
			callout: {
				kind: 'warn',
				text: 'The centre’s coordinates have the <b>opposite signs</b> to the numbers in the brackets. $(x − 2)$ means centre x = 2; $(y + 1)$ means centre y = −1.'
			},
			changes: ['+ equation to read', '+ circle centre (2, −1)', '+ crossed-out ghost circle'],
			metrics: { centre: '(2, −1)', r: 3, test: 9 },
			scene: {
				entities: {
					...plane(),
					ghost: ring(-2, 1, 3, { tone: 'error', dashed: true }),
					gx: text(X(-2), Y(1), '✕', { size: 30, tone: 'error' }),
					C2: ring(2, -1, 3),
					O: point(F, 2, -1, { tone: 'result', label: '(2, −1)', labelPos: 'se' }),
					eq: text(600, 90, '$(x - 2)^2 + (y + 1)^2 = 9$', { size: 24, w: 360 }),
					m1: text(600, 160, '$-2$ → $x = 2$', { size: 20, tone: 'result' }),
					m2: text(600, 205, '$+1$ → $y = -1$', { size: 20, tone: 'result' }),
					m3: text(600, 270, 'not (−2, 1) ✕', { size: 18, tone: 'error' })
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A <b>circle</b> is every point at distance r (the radius) from a centre.</li><li>Centre (0, 0): $x^2 + y^2 = r^2$, straight from the distance formula.</li><li>Centre (a, b): $(x − a)^2 + (y − b)^2 = r^2$.</li><li>Less than $r^2$: inside. Equal: on. More: outside.</li><li>The bracket signs are opposite to the centre’s signs. The right side is r squared.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: a circle is one slice of a cone. Tilt the slice and you get three more curves.'
			},
			changes: ['− drag controls', '+ both circles'],
			metrics: { centre: '(2, −1)', r: 3, test: 9 },
			scene: {
				entities: {
					...plane(),
					C1: ring(0, 0, 5, { tone: 'blue' }),
					r1: segment(X(0), Y(0), X(-3), Y(4), { width: 2.5, tone: 'blue', label: '5' }),
					C2: ring(2, -1, 3),
					rad: segment(X(2), Y(-1), X(5), Y(-1), { width: 2.5, tone: 'accent', label: '3' }),
					O0: point(F, 0, 0, { tone: 'blue', r: 6 }),
					O: point(F, 2, -1, { tone: 'given', r: 6 }),
					e1: text(600, 150, '$x^2 + y^2 = 25$', { size: 24, tone: 'blue' }),
					e2: text(600, 220, '$(x - 2)^2 + (y + 1)^2 = 9$', { size: 24, w: 360 })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'What are the centre and radius of $(x - 2)^2 + (y + 5)^2 = 49$?',
			choices: [
				{ text: 'centre (2, −5), radius 7', correct: true },
				{ text: 'centre (−2, 5), radius 7' },
				{ text: 'centre (2, −5), radius 49' }
			],
			explain:
				'The bracket signs are opposite to the centre’s signs, so the centre is (2, −5). The right side is $r^2$, so $r = \\sqrt{49} = 7$.'
		},
		{
			kind: 'choice',
			question: 'Is the point (3, 4) on, inside or outside the circle $x^2 + y^2 = 16$?',
			choices: [{ text: 'on' }, { text: 'inside' }, { text: 'outside', correct: true }],
			explain:
				'$3^2 + 4^2 = 25$, which is more than $r^2 = 16$, so the point is outside (it is 5 from the centre; the radius is 4).'
		}
	]
};

export default lesson;
