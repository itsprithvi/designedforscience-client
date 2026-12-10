import type { Entity } from '@dfs/engine';
import {
	angle,
	axes,
	circle,
	dot,
	formatNumber,
	line,
	numberLine,
	panel,
	plot,
	point,
	polygon,
	rect,
	segment,
	sx,
	sy,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/07-coordinate-geometry/11-ellipse-and-hyperbola.md
 * Pins and string are drawn from points and two segments (no string
 * entity). The pencil P is dragged along the curve with a `project`
 * function: an angle for the ellipse; for the hyperbola one variable covers
 * both branches (h = ±10 + t, where t is the branch parameter).
 */

type Entities = Record<string, Entity>;
type P2 = [number, number];

/** The plane: x and y −7…7, 24 scene units per unit. */
const U = 24;
const F: Frame = { x: 40, y: 55, w: 14 * U, h: 14 * U, xmin: -7, xmax: 7, ymin: -7, ymax: 7 };
const X = (v: number) => sx(F, v);
const Y = (v: number) => sy(F, v);
const gx = (px: number) => F.xmin + ((px - F.x) / F.w) * (F.xmax - F.xmin);
const gy = (py: number) => F.ymin + ((F.y + F.h - py) / F.h) * (F.ymax - F.ymin);
const fmt = formatNumber;
const r2 = (v: number) => fmt(Math.round(v * 100) / 100);

const plane = () => ({ ax: axes(F, { xlabel: '$x$', ylabel: '$y$' }) });

/** Ellipse x²/a² + y²/b² = 1 as a closed curve. */
const ellipsePts = (a: number, b: number, n = 120) =>
	Array.from({ length: n + 1 }, (_, i) => {
		const t = (2 * Math.PI * i) / n;
		return [a * Math.cos(t), b * Math.sin(t)];
	}).flat();

/** Both branches of x²/a² − y²/b² = 1, |parameter| ≤ tmax, NaN between them. */
const hyperbolaPts = (a: number, b: number, tmax: number, n = 60) => {
	const branch = (s: number) =>
		Array.from({ length: n + 1 }, (_, i) => {
			const t = -tmax + (2 * tmax * i) / n;
			return [s * a * Math.cosh(t), b * Math.sinh(t)];
		}).flat();
	return [...branch(1), NaN, NaN, ...branch(-1)];
};

/**
 * The two pins. Labels sit to the left (so F₂'s stays clear of the right end (5, 0)),
 * on the side of the axis away from the pencil p, clear of the string.
 */
const pins = (c: number, p?: P2): Entities => {
	const labelPos = p && p[1] < 0 ? 'nw' : 'sw';
	return {
		F1: point(F, -c, 0, { tone: 'given', r: 7, label: '$F_1$', labelPos }),
		F2: point(F, c, 0, { tone: 'given', r: 7, label: '$F_2$', labelPos })
	};
};

/** The string from F₁ to P to F₂, with optional length labels. */
function string(p: P2, c: number, labels = false): Entities {
	const d1 = Math.hypot(p[0] + c, p[1]);
	const d2 = Math.hypot(p[0] - c, p[1]);
	return {
		// A piece too short to hold its number goes unlabelled (the HUD still shows it).
		s1: segment(X(-c), Y(0), X(p[0]), Y(p[1]), {
			width: 2.5,
			tone: 'blue',
			label: labels && d1 >= 1.5 ? r2(d1) : undefined
		}),
		s2: segment(X(p[0]), Y(p[1]), X(c), Y(0), {
			width: 2.5,
			tone: 'teal',
			label: labels && d2 >= 1.5 ? r2(d2) : undefined
		})
	};
}

const pencil = (p: P2, o: { label?: string; drag?: boolean } = {}) =>
	point(F, p[0], p[1], {
		tone: 'accent',
		r: o.drag ? 10 : 8,
		label: o.label,
		labelPos: p[1] >= 0 ? (p[0] >= 0 ? 'ne' : 'nw') : p[0] >= 0 ? 'se' : 'sw'
	});

const ELL = (a = 5, b = 3, tone: 'result' | 'muted' = 'result') =>
	plot(F, ellipsePts(a, b), { tone });
const HYP = (tone: 'result' | 'muted' = 'result') => plot(F, hyperbolaPts(3, 4, 1.32), { tone });

const lesson: LessonInput = {
	id: 'ellipse-and-hyperbola',
	title: 'Ellipse and hyperbola: pins and string',
	summary:
		'Two pins and a loop of string draw an ellipse; change “sum” to “difference” and the same pins give a hyperbola.',
	minutes: 10,
	level: 'intermediate',
	version: 1,
	requires: ['parabola-focus-directrix'],
	metrics: [
		{ key: 'd1', label: 'PF₁' },
		{ key: 'd2', label: 'PF₂' },
		{ key: 'rel', label: 'Sum / Diff' },
		{ key: 'e', label: 'e' }
	],
	goals: [
		{
			text: 'Define an ellipse as all points whose distances to two foci add to a fixed total, 2a',
			step: 3
		},
		{
			text: 'Prove $b^2 + c^2 = a^2$ with Pythagoras and use $\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$',
			step: 5
		},
		{
			text: 'Define a hyperbola by a fixed difference, use $\\frac{x^2}{a^2} − \\frac{y^2}{b^2} = 1$, and compare all conics by eccentricity',
			step: 9
		}
	],
	steps: [
		{
			short: 'The question',
			chapter: 'problem',
			title: 'Two pins, a string, a pencil: what shape?',
			body: [
				'Push two pins into a board, 8 units apart. Tie a string so that, going from one pin to the pencil and on to the other pin, it is always 10 units long. Keep it tight and move the pencil all the way round.',
				'What shape does the pencil draw?'
			],
			changes: ['+ axes', '+ pins F₁, F₂', '+ string and pencil', '+ question'],
			metrics: { d1: 5, d2: 5, rel: 10, e: '?' },
			scene: {
				entities: {
					...plane(),
					...string([0, 3], 4, true),
					...pins(4),
					P: pencil([0, 3], { label: 'pencil P' }),
					q: text(600, 120, 'String length 10.', { size: 20 }),
					q2: text(600, 155, 'Keep it tight and go round.', { size: 18 }),
					q3: text(600, 190, 'What do you draw?', { size: 18 }),
					out: text(600, 260, '?', { size: 60, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Draw it',
			chapter: 'explore',
			title: 'The pencil traces an ellipse',
			body: [
				'As the pencil moves, one part of the string gets longer and the other gets shorter, but together they stay <b>10</b>. The curve that appears is an <b>ellipse</b>.',
				'An ellipse is every point whose distances to two fixed points add up to the same total. The two pins are its <b>foci</b> (plural of focus).'
			],
			changes: ['~ pencil moves', '+ ellipse trail'],
			metrics: { d1: 9, d2: 1, rel: 10, e: '?' },
			interact: {
				kind: 'drag',
				handles: [
					{
						target: 'P',
						label: 'the pencil',
						x: { key: 't', min: 0, max: 360, step: 0, value: 0 },
						project: (p) => ({
							t: ((Math.atan2(gy(p.y) / 3, gx(p.x) / 5) * 180) / Math.PI + 360) % 360
						})
					}
				]
			},
			scene: { entities: {} },
			live: (v) => {
				const t = (Number(v.t) * Math.PI) / 180;
				const p: P2 = [5 * Math.cos(t), 3 * Math.sin(t)];
				const d1 = Math.hypot(p[0] + 4, p[1]);
				const d2 = Math.hypot(p[0] - 4, p[1]);
				return {
					scene: {
						entities: {
							...plane(),
							ell: ELL(),
							...string(p, 4, true),
							...pins(4, p),
							P: pencil(p, { drag: true }),
							sum: text(600, 150, `${r2(d1)} + ${r2(d2)} = 10`, { size: 26, w: 330 }),
							hint: text(600, 210, 'Drag the pencil round.', {
								size: 16,
								tone: 'muted',
								bold: false
							})
						}
					},
					metrics: { d1: r2(d1), d2: r2(d2), rel: 10, e: '?' }
				};
			}
		},
		{
			short: 'Measure the ellipse',
			chapter: 'explore',
			title: 'The total 10 is the long width',
			body: [
				'At the right end (5, 0), the string pieces are 9 and 1. They add to 10. So the ellipse is <b>10 wide</b>: we call half of that <b>a</b>, here a = 5. The total is always 2a.',
				'Each focus is <b>c</b> = 4 from the centre, inside the ellipse. At the top, P is at (0, 3): half the height is <b>b</b> = 3, and both string pieces are 5.'
			],
			changes: ['+ labels 2a, a, c', '~ P to (5, 0), then (0, 3)', '+ label b'],
			metrics: { d1: 5, d2: 5, rel: 10, e: '?' },
			scene: {
				entities: {
					...plane(),
					ell: ELL(),
					...string([0, 3], 4, true),
					...pins(4),
					P: pencil([0, 3]),
					end: point(F, 5, 0, { tone: 'muted', r: 6 }),
					w2a: segment(X(-5), Y(-4), X(5), Y(-4), { width: 2.5, tone: 'accent', arrow: 'both' }),
					w2aT: text(X(-2.5), Y(-4) + 20, '$2a = 10$', { size: 17, tone: 'accent' }),
					waT: text(X(2.5), Y(-4) + 20, '$a = 5$', { size: 17, tone: 'accent' }),
					cc: segment(X(0), Y(-1), X(4), Y(-1), { width: 2.5, tone: 'given', arrow: 'both' }),
					ccT: text(X(2), Y(-1) + 18, '$c = 4$', { size: 16, tone: 'given' }),
					bb: segment(X(-0.4), Y(0), X(-0.4), Y(3), { width: 2.5, tone: 'blue', arrow: 'both' }),
					bbT: text(X(-0.6), Y(1.2), '$b = 3$', { size: 16, tone: 'blue', anchor: 'end' }),
					calc: panel(420, 130, 340, ['at (5, 0): 9 + 1 = 10', 'at (0, 3): 5 + 5 = 10'], {
						title: 'The string'
					})
				}
			}
		},
		{
			short: 'Hidden right triangle',
			chapter: 'prove',
			title: 'Why a² = b² + c²',
			body: [
				'At the top point, the two pieces of string are equal (the picture is symmetric) and they add to 2a, so each piece is <b>a</b>.',
				'That piece, the half-height b, and the distance c make a right-angled triangle. Pythagoras gives <b>$b^2 + c^2 = a^2$</b>. Here $9 + 16 = 25$. So if you know any two of a, b, c, you can find the third.'
			],
			changes: ['+ triangle O-F₂-top', '+ proof panel'],
			metrics: { d1: 5, d2: 5, rel: 10, e: '?' },
			scene: {
				entities: {
					...plane(),
					ell: ELL(),
					tri: polygon([0, 0, 4, 0, 0, 3], {
						frame: F,
						tone: 'accent',
						fill: 0.2,
						sideLabels: ['', '$a = 5$', '$b = 3$']
					}),
					// c under the middle of its side, a little left, clear of F₂'s label.
					cL: text(X(1.6), Y(0) + 20, '$c = 4$', { size: 16 }),
					right: angle(X(0), Y(0), 0, 90, { r: 22, tone: 'accent' }),
					...pins(4),
					P: pencil([0, 3]),
					calc: panel(
						420,
						110,
						350,
						[
							'at the top, both pieces are equal',
							'and add to 2a, so each is a',
							'right triangle: $b^2 + c^2 = a^2$',
							'$3^2 + 4^2 = 9 + 16 = 25 = 5^2$ ✓'
						],
						{ size: 16, highlight: 2 }
					)
				}
			}
		},
		{
			short: 'The equation',
			chapter: 'derive',
			title: 'A circle, squashed',
			body: [
				'The ellipse is the circle of radius a = 5, squashed to 3/5 of its height. Following the panel, the squashed circle has equation <b>$\\frac{x^2}{25} + \\frac{y^2}{9} = 1$</b>, in general $\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$.',
				'Check a point: (4, 1.8) fits the equation, and its string pieces are 1.8 and 8.2, which add to 10. The squashed circle and the string curve agree.'
			],
			callout: {
				kind: 'tip',
				text: 'Proving that they agree at every point needs a longer piece of algebra (squaring twice). Here we check points instead; try a few more by dragging P.'
			},
			changes: ['+ dashed circle', '+ squash arrows', '+ equation panel'],
			metrics: { d1: 8.2, d2: 1.8, rel: 10, e: '?' },
			scene: {
				entities: {
					...plane(),
					circ: circle(X(0), Y(0), 5 * U, { tone: 'muted', dashed: true }),
					ell: ELL(),
					q1: segment(X(0) + 8, Y(5), X(0) + 8, Y(3), { width: 2.5, tone: 'accent', arrow: 'end' }),
					q2: segment(X(3), Y(4), X(3), Y(2.4), { width: 2.5, tone: 'accent', arrow: 'end' }),
					q3: segment(X(-3), Y(4), X(-3), Y(2.4), { width: 2.5, tone: 'accent', arrow: 'end' }),
					q4: segment(X(-3), Y(-4), X(-3), Y(-2.4), { width: 2.5, tone: 'accent', arrow: 'end' }),
					...string([4, 1.8], 4),
					...pins(4),
					P: pencil([4, 1.8], { label: '(4, 1.8)' }),
					calc: panel(
						410,
						60,
						370,
						[
							'circle: X² + Y² = 25',
							'squash: x = X, y = (3/5)Y,',
							'so Y = (5/3)y',
							'x² + (25/9)y² = 25',
							'divide by 25: x²/25 + y²/9 = 1',
							'check (4, 1.8):',
							'16/25 + 3.24/9 = 0.64 + 0.36 = 1 ✓',
							'its distances: 1.8 + 8.2 = 10 ✓'
						],
						{ size: 15, highlight: 4 }
					)
				}
			}
		},
		{
			short: 'Move the pins',
			chapter: 'predict',
			title: 'What if the pins come together?',
			body: [
				'Keep the string at 10 (a = 5) and slide the pins together. What does the ellipse become when both pins are at the centre?'
			],
			revealBody: [
				'When c = 0, every point is 5 from the single pin: a <b>circle</b>. The number <b>e = c ÷ a</b>, the eccentricity, measures how stretched it is. Circle: e = 0. Pins far apart: e close to 1, a long thin ellipse.'
			],
			changes: ['+ slider c', '~ foci and ellipse move'],
			metrics: { d1: 5, d2: 5, rel: 10, e: '?' },
			predict: {
				question: 'Both pins move to the centre. What shape is drawn?',
				choices: [
					{ text: 'A circle', correct: true },
					{
						text: 'A straight line',
						hint: 'That happens when the pins move apart, to the ends. Here they move together.'
					},
					{ text: 'A hyperbola', hint: 'The string still adds to 10, so the curve still closes.' }
				]
			},
			interact: {
				kind: 'slider',
				controls: [{ key: 'c', label: 'Pin distance c', min: 0, max: 4.8, step: 0.2, value: 4 }]
			},
			scene: { entities: {} },
			live: (v) => {
				// Before the answer the pins stay at ±4, so the slider can't give it away.
				const c = v.revealed ? Math.round(Number(v.c) * 10) / 10 : 4;
				const b = Math.sqrt(25 - c * c);
				return {
					scene: {
						entities: {
							...plane(),
							ell: ELL(5, b),
							...string([0, b], c),
							...pins(c),
							P: pencil([0, b]),
							calc: v.revealed
								? panel(
										420,
										120,
										340,
										[
											`$c = ${fmt(c)}$, $b = \\sqrt{25 - c^2} = ${r2(b)}$`,
											`$e = c \\div a = ${r2(c / 5)}$`
										],
										{
											title: 'a = 5 (string 10)'
										}
									)
								: text(600, 180, 'pins together: ?', { size: 22, tone: 'unknown' })
						}
					},
					metrics: { d1: 5, d2: 5, rel: 10, e: v.revealed ? r2(c / 5) : '?' }
				};
			}
		},
		{
			short: 'Subtract instead',
			chapter: 'explore',
			title: 'A fixed difference: the hyperbola',
			body: [
				'New rule, same idea: find every point where the two distances <b>differ</b> by a fixed amount, here 6. At (3, 0) they are 8 and 2. At (5, 5.33) they are 11.33 and 5.33.',
				'These points make a <b>hyperbola</b>: two separate branches, one nearer each focus. The difference is again called 2a, so a = 3, and the vertices are at (±3, 0).'
			],
			changes: ['− ellipse', '~ foci to (±5, 0)', '+ hyperbola trail'],
			metrics: { d1: 11.33, d2: 5.33, rel: 6, e: '?' },
			interact: {
				kind: 'drag',
				handles: [
					{
						target: 'P',
						label: 'point P on the hyperbola',
						x: { key: 'h', min: -11.3, max: 11.3, step: 0, value: 10 + Math.log(3) },
						project: (p) => {
							const x = gx(p.x);
							const t = Math.max(-1.3, Math.min(1.3, Math.asinh(gy(p.y) / 4)));
							return { h: (x >= 0 ? 10 : -10) + t };
						}
					}
				]
			},
			scene: { entities: {} },
			live: (v) => {
				const h = Number(v.h);
				const s = h >= 0 ? 1 : -1;
				const t = Math.max(-1.3, Math.min(1.3, h - s * 10));
				const p: P2 = [s * 3 * Math.cosh(t), 4 * Math.sinh(t)];
				const d1 = Math.hypot(p[0] + 5, p[1]);
				const d2 = Math.hypot(p[0] - 5, p[1]);
				return {
					scene: {
						entities: {
							...plane(),
							hyp: HYP(),
							...string(p, 5, true),
							...pins(5),
							v1: point(F, 3, 0, { tone: 'result', r: 5 }),
							v2: point(F, -3, 0, { tone: 'result', r: 5 }),
							P: pencil(p, { drag: true }),
							diff: text(600, 150, `${r2(Math.max(d1, d2))} − ${r2(Math.min(d1, d2))} = 6`, {
								size: 26,
								w: 330
							}),
							hint: text(600, 210, 'Drag P along either branch.', {
								size: 16,
								tone: 'muted',
								bold: false,
								w: 330
							})
						}
					},
					metrics: { d1: r2(d1), d2: r2(d2), rel: 6, e: '?' }
				};
			}
		},
		{
			short: 'Its equation',
			chapter: 'technique',
			title: 'A minus sign, and two guide lines',
			body: [
				'The hyperbola’s equation looks like the ellipse’s with a <b>minus sign</b>: $\\frac{x^2}{a^2} − \\frac{y^2}{b^2} = 1$. Here the foci are further out than the vertices, so b is defined by $b^2 = c^2 − a^2$, giving b = 4.',
				'Far out, the branches run alongside two straight lines, the <b>asymptotes</b> $y = \\pm\\frac{b}{a}x$. And e = 5/3, more than 1.'
			],
			changes: ['+ equation', '+ working panel', '+ asymptotes'],
			metrics: { d1: 11.33, d2: 5.33, rel: 6, e: '5/3' },
			scene: {
				entities: {
					...plane(),
					as1: line(F, 4 / 3, 0, { tone: 'muted', dashed: true, width: 2 }),
					as2: line(F, -4 / 3, 0, { tone: 'muted', dashed: true, width: 2 }),
					hyp: HYP(),
					...pins(5),
					P: pencil([5, 16 / 3]),
					eq: text(600, 75, '$\\dfrac{x^2}{9} - \\dfrac{y^2}{16} = 1$', { size: 24, w: 330 }),
					calc: panel(
						410,
						120,
						370,
						[
							'a = 3, c = 5',
							'for a hyperbola,',
							'b² = c² − a² = 25 − 9 = 16, b = 4',
							'check (5, 16/3):',
							'25/9 − (256/9)/16 = 25/9 − 16/9 = 1 ✓',
							'asymptotes: y = ±(b/a)x = ±(4/3)x',
							'e = c ÷ a = 5/3 ≈ 1.67'
						],
						{ size: 14, highlight: 5 }
					)
				}
			}
		},
		{
			short: 'Don’t mix them up',
			chapter: 'insight',
			title: 'Ellipse: c² = a² − b². Hyperbola: c² = a² + b².',
			body: [
				'In an ellipse, the foci are <b>inside</b>, so c is smaller than a: $c^2 = a^2 − b^2$. In a hyperbola, the foci are <b>beyond</b> the vertices, so c is bigger than a: $c^2 = a^2 + b^2$.'
			],
			callout: {
				kind: 'warn',
				text: 'Using $a^2 + b^2$ for an ellipse puts the foci outside the curve. Quick check: for an ellipse, c must come out smaller than a.'
			},
			changes: ['+ comparison cards'],
			metrics: { d1: '—', d2: '—', rel: '—', e: '—' },
			scene: { entities: cards() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap: one family, one number',
			body: [
				'<ul class="takeaways"><li><b>Ellipse</b>: distances to two foci <b>add</b> to 2a. $\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$, $c^2 = a^2 − b^2$.</li><li><b>Hyperbola</b>: distances <b>differ</b> by 2a. $\\frac{x^2}{a^2} − \\frac{y^2}{b^2} = 1$, $c^2 = a^2 + b^2$.</li><li>Eccentricity e = c ÷ a: circle 0, ellipse between 0 and 1, parabola exactly 1, hyperbola more than 1.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'This completes coordinate geometry. Earth’s orbit has e ≈ 0.017: nearly a circle, but not quite.'
			},
			changes: ['− cards', '+ eccentricity scale'],
			metrics: { d1: '—', d2: '—', rel: '—', e: '0 → 1 → >1' },
			scene: { entities: family() }
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'The ellipse $\\frac{x^2}{25} + \\frac{y^2}{9} = 1$ has its foci on the x-axis. How far is each focus from the centre?',
			answer: 4,
			explain: '$a = 5$ and $b = 3$, so $c^2 = a^2 - b^2 = 25 - 9 = 16$ and $c = 4$.'
		},
		{
			kind: 'choice',
			question: 'Which curve has an eccentricity greater than 1?',
			choices: [
				{ text: 'a circle' },
				{ text: 'an ellipse' },
				{ text: 'a parabola' },
				{ text: 'a hyperbola', correct: true }
			],
			explain: 'Circle 0, ellipse between 0 and 1, parabola exactly 1, hyperbola more than 1.'
		}
	]
};

/** Step 9: ellipse and hyperbola cards side by side. */
function cards(): Entities {
	const FL: Frame = { x: 45, y: 70, w: 320, h: 220, xmin: -6, xmax: 6, ymin: -4.125, ymax: 4.125 };
	const FR: Frame = { ...FL, x: 435 };
	return {
		cardL: rect(25, 30, 360, 395, { tone: 'muted', fill: 0.05, width: 1.5 }),
		cardR: rect(415, 30, 360, 395, { tone: 'muted', fill: 0.05, width: 1.5 }),
		tL: text(205, 50, 'Ellipse', { size: 18 }),
		tR: text(595, 50, 'Hyperbola', { size: 18 }),
		axL: segment(FL.x, sy(FL, 0), FL.x + FL.w, sy(FL, 0), { width: 1.5, tone: 'muted' }),
		axR: segment(FR.x, sy(FR, 0), FR.x + FR.w, sy(FR, 0), { width: 1.5, tone: 'muted' }),
		eL: plot(FL, ellipsePts(5, 3), { tone: 'result' }),
		triL: polygon([0, 0, 4, 0, 0, 3], {
			frame: FL,
			tone: 'accent',
			fill: 0.2,
			sideLabels: ['$c$', '$a$', '$b$']
		}),
		f1L: dot(sx(FL, -4), sy(FL, 0), { r: 6, tone: 'given' }),
		f2L: dot(sx(FL, 4), sy(FL, 0), { r: 6, tone: 'given' }),
		hR: plot(FR, hyperbolaPts(3, 4, 0.88), { tone: 'result' }),
		boxR: polygon([-3, -4, 3, -4, 3, 4, -3, 4], {
			frame: FR,
			tone: 'muted',
			fill: 0,
			dashed: true
		}),
		diagR: polygon([0, 0, 3, 4], {
			frame: FR,
			tone: 'accent',
			open: true,
			width: 3,
			sideLabels: ['$c$']
		}),
		asR1: line(FR, 4 / 3, 0, { tone: 'muted', dashed: true, width: 1.5 }),
		asR2: line(FR, -4 / 3, 0, { tone: 'muted', dashed: true, width: 1.5 }),
		f1R: dot(sx(FR, -5), sy(FR, 0), { r: 6, tone: 'given' }),
		f2R: dot(sx(FR, 5), sy(FR, 0), { r: 6, tone: 'given' }),
		rL1: text(205, 335, '$c^2 = a^2 - b^2$', { size: 22, tone: 'accent' }),
		rL2: text(205, 380, 'foci inside, c < a', { size: 17, bold: false }),
		rR1: text(595, 335, '$c^2 = a^2 + b^2$', { size: 22, tone: 'accent' }),
		rR2: text(595, 380, 'foci outside the vertices, c > a', { size: 17, bold: false, w: 340 })
	};
}

/** Recap: four small conics above an eccentricity scale 0…2. */
function family(): Entities {
	const NL = { x: 100, y: 340, width: 600, min: 0, max: 2, step: 0.5 };
	const at = (e: number) => NL.x + (e / 2) * NL.width;
	const icon = (cx: number, pts: [number, number][]) => pts.flatMap(([x, y]) => [cx + x, 190 + y]);
	const ring = (rx: number, ry: number) =>
		Array.from({ length: 41 }, (_, i): [number, number] => {
			const t = (2 * Math.PI * i) / 40;
			return [rx * Math.cos(t), ry * Math.sin(t)];
		});
	const para = Array.from({ length: 21 }, (_, i): [number, number] => {
		const x = -40 + 4 * i;
		return [x, 40 - (x * x) / 40];
	});
	const branch = (s: number) =>
		Array.from({ length: 21 }, (_, i): [number, number] => {
			const t = -1.2 + 0.12 * i;
			return [s * 16 * Math.cosh(t), -24 * Math.sinh(t)];
		});
	const items: [string, number, number, [number, number][][]][] = [
		['circle, e = 0', 0, 110, [ring(40, 40)]],
		['ellipse, e = 0.8', 0.8, 290, [ring(50, 30)]],
		['parabola, e = 1', 1, 470, [para]],
		['hyperbola, e = 5/3', 5 / 3, 650, [branch(1), branch(-1)]]
	];
	const out: Entities = {
		nl: numberLine(NL),
		et: text(400, 400, 'eccentricity $e = c \\div a$', { size: 18 })
	};
	items.forEach(([name, e, cx, curves], i) => {
		curves.forEach((c, j) => {
			out[`ic${i}${j}`] = polygon(icon(cx, c), { open: true, tone: 'result', width: 3 });
		});
		out[`il${i}`] = text(cx, 262, name, { size: 16 });
		out[`ip${i}`] = segment(cx, 280, at(e), NL.y - 12, { width: 1.5, tone: 'muted', dashed: true });
		out[`id${i}`] = dot(at(e), NL.y, { r: 6, tone: 'result' });
	});
	return out;
}

export default lesson;
