import type { Entity } from '@dfs/engine';
import {
	angle,
	axes,
	formatNumber,
	grid,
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
 * Storyboard: curriculum/07-coordinate-geometry/03-distance-formula.md
 * The plane sits on the left, working on the right. The points keep the ids
 * A and B throughout (also when they become P and Q) so they slide.
 * The drone is a ✈ glyph (no drone entity in the kit).
 */

type Entities = Record<string, Entity>;
type P2 = [number, number];

/** The plane: x −3…7, y −6…7, 28 scene units per unit. */
const F: Frame = { x: 60, y: 50, w: 280, h: 364, xmin: -3, xmax: 7, ymin: -6, ymax: 7 };
const X = (v: number) => sx(F, v);
const Y = (v: number) => sy(F, v);
const fmt = formatNumber;
const pt = (p: P2) => `(${fmt(p[0])}, ${fmt(p[1])})`;

const plane = () => ({ ax: axes(F, { xlabel: '$x$', ylabel: '$y$' }) });

/** Right-angle mark at corner c of the triangle a–c–b (c shares y with a and x with b). */
function corner(a: P2, b: P2): Entities {
	const c: P2 = [b[0], a[1]];
	if (a[0] === b[0] || a[1] === b[1]) return {};
	const toA = a[0] < c[0] ? 180 : 0;
	const toB = b[1] > c[1] ? 90 : 270;
	const [from, to] = (((toB - toA) % 360) + 360) % 360 === 90 ? [toA, toB] : [toB, toA];
	return { right: angle(X(c[0]), Y(c[1]), from, to, { r: 26, tone: 'accent' }) };
}

/** Triangle A–C–B with the hypotenuse AB, side labels and right-angle mark. */
function triangle(
	a: P2,
	b: P2,
	o: { across?: string; up?: string; hyp?: string; fill?: boolean; flip?: boolean } = {}
): Entities {
	const c: P2 = [b[0], a[1]];
	return {
		tri: polygon([a[0], a[1], c[0], c[1], b[0], b[1]], {
			frame: F,
			tone: 'blue',
			fill: o.fill === false ? 0 : 0.14,
			width: 0
		}),
		AC: segment(X(a[0]), Y(a[1]), X(c[0]), Y(c[1]), {
			width: 3,
			tone: 'blue',
			label: o.across
		}),
		CB: segment(X(c[0]), Y(c[1]), X(b[0]), Y(b[1]), { width: 3, tone: 'blue', label: o.up }),
		// The label sits to the left of the direction of travel; `flip` swaps sides.
		AB: segment(
			...(o.flip
				? ([X(b[0]), Y(b[1]), X(a[0]), Y(a[1])] as const)
				: ([X(a[0]), Y(a[1]), X(b[0]), Y(b[1])] as const)),
			{
				width: 3.5,
				tone: o.hyp?.includes('?') ? 'unknown' : 'result',
				label: o.hyp
			}
		),
		...corner(a, b)
	};
}

const ends = (a: P2, b: P2, la: string, lb: string): Entities => ({
	A: point(F, a[0], a[1], { tone: 'given', label: la, labelPos: 'sw' }),
	B: point(F, b[0], b[1], { tone: 'given', label: lb, labelPos: 'ne' })
});

/**
 * Label corner for a dragged point p: away from the other point q (so off the
 * triangle and its leg labels), flipped sideways at the plane's edges.
 */
function awayFrom(p: P2, q: P2, label: string, isA = false): 'ne' | 'nw' | 'se' | 'sw' {
	let v: 'n' | 's' = q[1] > p[1] ? 's' : 'n';
	let west = q[0] > p[0];
	const w = label.length * 9;
	let flipped = false;
	if (west && X(p[0]) - 12 - w < 20) [west, flipped] = [false, true];
	else if (!west && X(p[0]) + 12 + w > 428) [west, flipped] = [true, true];
	// A flipped towards its horizontal leg: go to the side away from that leg's label.
	if (isA && flipped) v = west ? 'n' : 's';
	if (v === 's' && Y(p[1]) + 30 > 430) v = 'n';
	else if (v === 'n' && Y(p[1]) - 30 < 20) v = 's';
	return `${v}${west ? 'w' : 'e'}`;
}

/** d as a metric: whole when it is, else "√n ≈ …". */
const dText = (d2: number) => {
	const r = Math.sqrt(d2);
	return Number.isInteger(r) ? r : `√${d2} ≈ ${r.toFixed(2)}`;
};
const dTex = (d2: number) => {
	const r = Math.sqrt(d2);
	return Number.isInteger(r)
		? `d = \\sqrt{${d2}} = ${r}`
		: `d = \\sqrt{${d2}} \\approx ${r.toFixed(2)}`;
};
const sq = (v: number) => (v < 0 ? `(${fmt(v)})^2` : `${fmt(v)}^2`);

const FORMULA = '$d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$';

const lesson: LessonInput = {
	id: 'distance-formula',
	title: 'Distance between two points',
	summary:
		'Every pair of points hides a right-angled triangle, and Pythagoras gives you the straight-line distance.',
	minutes: 8,
	level: 'intermediate',
	version: 1,
	requires: ['the-cartesian-plane', 'pythagoras-theorem'],
	metrics: [
		{ key: 'run', label: 'Across' },
		{ key: 'rise', label: 'Up' },
		{ key: 'd', label: 'Distance' }
	],
	goals: [
		{ text: 'See the right-angled triangle hidden between any two points', step: 3 },
		{ text: 'Use Pythagoras to find the straight-line distance', step: 4 },
		{ text: 'Use the distance formula, including with negative coordinates', step: 7 }
	],
	steps: [
		{
			short: 'The question',
			chapter: 'problem',
			title: 'How far does the drone fly?',
			body: [
				'A drone takes off at A (1, 1) and flies in a straight line to B (4, 5). Each grid square is 1 km.',
				'How far does it fly? The line goes slanting across squares, so you cannot count them.'
			],
			changes: ['+ axes', '+ A and B', '+ straight path, length ?'],
			metrics: { run: '?', rise: '?', d: '?' },
			scene: {
				entities: {
					...plane(),
					AB: segment(X(1), Y(1), X(4), Y(5), { width: 3.5, tone: 'unknown', label: '? km' }),
					...ends([1, 1], [4, 5], 'A (1, 1)', 'B (4, 5)'),
					drone: text(X(1) - 30, Y(1) - 22, '✈', { size: 26, tone: 'accent' }),
					km: text(570, 120, 'each square = 1 km', { size: 18, tone: 'muted', bold: false }),
					q: text(570, 200, 'How far is A to B?', { size: 22, tone: 'unknown' })
				}
			}
		},
		{
			short: 'The walker',
			chapter: 'explore',
			title: 'Walking along the streets',
			body: [
				'A walker must follow the grid lines. From A, walk 3 km across to (4, 1), then 4 km up to B. That is 7 km.',
				'The drone cuts the corner, so its trip must be <b>shorter than 7 km</b>. But how much shorter?'
			],
			changes: ['+ walking path A → C → B', '+ labels 3 km and 4 km'],
			metrics: { run: 3, rise: 4, d: '?' },
			scene: {
				entities: {
					...plane(),
					AC: segment(X(1), Y(1), X(4), Y(1), { width: 5, tone: 'blue', label: '3 km' }),
					CB: segment(X(4), Y(1), X(4), Y(5), { width: 5, tone: 'blue', label: '4 km' }),
					AB: segment(X(1), Y(1), X(4), Y(5), { width: 3.5, tone: 'unknown', label: '? km' }),
					...ends([1, 1], [4, 5], 'A (1, 1)', 'B (4, 5)'),
					walk: text(570, 200, 'walk: 3 + 4 = 7 km', { size: 22, tone: 'blue' })
				}
			}
		},
		{
			short: 'The hidden triangle',
			chapter: 'explore',
			title: 'A right-angled triangle appears',
			body: [
				'Look at the three points A, C and B together. They make a triangle with a <b>right angle</b> (a square corner) at C, because across and up are at right angles.',
				'The drone’s path is the <b>hypotenuse</b>: the longest side, opposite the right angle.'
			],
			changes: ['+ triangle ACB', '+ right-angle mark at C'],
			metrics: { run: 3, rise: 4, d: '?' },
			scene: {
				entities: {
					...plane(),
					...triangle([1, 1], [4, 5], { across: '3', up: '4', hyp: 'd ?' }),
					...ends([1, 1], [4, 5], 'A (1, 1)', 'B (4, 5)'),
					C: point(F, 4, 1, { tone: 'blue', r: 6, label: 'C', labelPos: 'se' }),
					note: text(570, 200, 'right angle at C', { size: 20, tone: 'accent' })
				}
			}
		},
		{
			short: 'Pythagoras',
			chapter: 'derive',
			title: 'Squares on the sides give the answer',
			body: [
				'Pythagoras’ theorem says: in a right-angled triangle, the square on the hypotenuse equals the two other squares added together.',
				'So $d^2 = 3^2 + 4^2 = 9 + 16 = 25$. The number that squares to 25 is 5, so the drone flies <b>5 km</b>.'
			],
			callout: {
				kind: 'warn',
				text: 'Adding the sides (3 + 4 = 7) gives the walking route, not the straight line. For a straight line, <b>square, add, then square-root</b>.'
			},
			changes: ['+ squares on the three sides', '+ working panel', '~ AB = 5 km'],
			metrics: { run: 3, rise: 4, d: 5 },
			scene: {
				entities: {
					...plane(),
					s3: grid(X(1), Y(1), 3, 3, { cell: 28, tone: 'blue', shaded: 9 }),
					s4: grid(X(4), Y(5), 4, 4, { cell: 28, tone: 'teal', shaded: 16 }),
					sd: polygon([1, 1, 4, 5, 0, 8, -3, 4], {
						frame: F,
						tone: 'result',
						fill: 0.18
					}),
					d2: text(X(-1.3), Y(4.8), '$d^2$', { size: 20, tone: 'result' }),
					...triangle([1, 1], [4, 5], { hyp: '5 km', fill: false, flip: true }),
					...ends([1, 1], [4, 5], 'A', 'B'),
					calc: panel(
						420,
						140,
						340,
						['$d^2 = 3^2 + 4^2$', '$d^2 = 9 + 16 = 25$', '$d = \\sqrt{25} = 5$'],
						{
							highlight: 2
						}
					),
					n9: text(X(2.5), Y(-1.2), '9', { size: 20, tone: 'blue' }),
					n16: text(X(6), Y(3), '16', { size: 20, tone: 'teal' })
				}
			}
		},
		{
			short: 'Any two points',
			chapter: 'derive',
			title: 'Turning the picture into a formula',
			body: [
				'For any two points, the across side is the difference in x, $x_2 − x_1$. The up side is the difference in y, $y_2 − y_1$.',
				'Pythagoras then gives the <b>distance formula</b>: $d = \\sqrt{(x_2 − x_1)^2 + (y_2 − y_1)^2}$. It is the same triangle every time, written with letters.'
			],
			changes: ['− squares', '~ side labels become differences', '+ distance formula'],
			metrics: { run: 3, rise: 4, d: 5 },
			scene: {
				entities: {
					...plane(),
					...triangle([1, 1], [4, 5], { across: '$x_2 - x_1$', up: '$y_2 - y_1$', hyp: 'd' }),
					...ends([1, 1], [4, 5], '$A\\,(x_1, y_1)$', '$B\\,(x_2, y_2)$'),
					C: point(F, 4, 1, { tone: 'blue', r: 6, label: '$C\\,(x_2, y_1)$', labelPos: 'se' }),
					formula: text(580, 110, FORMULA, { size: 22, w: 360 }),
					calc: panel(420, 180, 340, ['$\\sqrt{(4 - 1)^2 + (5 - 1)^2}$', '$= \\sqrt{9 + 16} = 5$'])
				}
			}
		},
		{
			short: 'Backwards',
			chapter: 'predict',
			title: 'What if you go from B to A?',
			body: [
				'Start from B instead. Now the differences are 1 − 4 = −3 and 1 − 5 = −4. Will the distance come out negative?'
			],
			revealBody: [
				'No. A negative number times itself is positive: (−3) × (−3) = 9. Squaring wipes out the sign, so <b>the order of the points does not matter</b>. Distance is never negative.'
			],
			changes: ['~ start point is B', '~ differences −3 and −4'],
			metrics: { run: -3, rise: -4, d: '?' },
			predict: {
				question: 'From B to A the differences are −3 and −4. What is the distance?',
				choices: [
					{ text: '−5', hint: 'What is (−3) × (−3)?' },
					{ text: '5', correct: true },
					{ text: '1', hint: 'Square each difference first, then add.' }
				]
			},
			scene: { entities: {} },
			live: ({ revealed }) => ({
				scene: {
					entities: {
						...plane(),
						...triangle([1, 1], [4, 5], { across: '−3', up: '−4', hyp: revealed ? '5' : 'd ?' }),
						...ends([1, 1], [4, 5], 'A (1, 1)', 'B (4, 5): first point'),
						calc: panel(
							420,
							140,
							340,
							[
								'across: 1 − 4 = −3',
								'up: 1 − 5 = −4',
								...(revealed ? ['$(-3)^2 = 9,\\ (-4)^2 = 16$', '$d = \\sqrt{9 + 16} = 5$'] : [])
							],
							{ highlight: revealed ? 3 : undefined }
						)
					}
				},
				metrics: { run: -3, rise: -4, d: revealed ? 5 : '?' }
			})
		},
		{
			short: 'Across the axes',
			chapter: 'technique',
			title: 'A worked example with negatives',
			body: [
				'P is at (−2, 3) and Q is at (4, −5). The x’s differ by 4 − (−2) = 6. The y’s differ by −5 − 3 = −8.',
				'Square and add: 36 + 64 = 100. The distance is <b>√100 = 10</b>.'
			],
			changes: ['~ points to P (−2, 3) and Q (4, −5)', '~ triangle and panel'],
			metrics: { run: 6, rise: -8, d: 10 },
			scene: {
				entities: {
					...plane(),
					...triangle([-2, 3], [4, -5], { across: '6', up: '8', hyp: '10' }),
					// P sits near the stage edge and the "6" leg label: label it straight above.
					A: point(F, -2, 3, { tone: 'given' }),
					AL: text(X(-2), Y(3) - 24, 'P (−2, 3)', { size: 16, tone: 'given' }),
					B: point(F, 4, -5, { tone: 'given', label: 'Q (4, −5)', labelPos: 'se' }),
					calc: panel(
						420,
						140,
						340,
						[
							'$x_2 - x_1 = 4 - (-2) = 6$',
							'$y_2 - y_1 = -5 - 3 = -8$',
							'$d^2 = 6^2 + (-8)^2 = 36 + 64 = 100$',
							'$d = \\sqrt{100} = 10$'
						],
						{ size: 17, highlight: 3 }
					)
				}
			}
		},
		{
			short: 'Not always whole',
			chapter: 'explore',
			title: 'Most distances are not whole numbers',
			body: [
				'From (1, 2) to (3, 3): across 2, up 1. So $d^2 = 4 + 1 = 5$ and $d = \\sqrt{5}$, about 2.24.',
				'That is fine. The formula still gives the exact answer, $\\sqrt{5}$. Drag the points and watch the triangle and distance change.'
			],
			changes: ['~ points to (1, 2) and (3, 3)', '~ panel shows √5'],
			metrics: { run: 2, rise: 1, d: '√5 ≈ 2.24' },
			interact: {
				kind: 'drag',
				handles: [
					{
						target: 'A',
						label: 'point A',
						frame: F,
						x: { key: 'ax', min: -3, max: 7, step: 1, value: 1 },
						y: { key: 'ay', min: -6, max: 7, step: 1, value: 2 }
					},
					{
						target: 'B',
						label: 'point B',
						frame: F,
						x: { key: 'bx', min: -3, max: 7, step: 1, value: 3 },
						y: { key: 'by', min: -6, max: 7, step: 1, value: 3 }
					}
				]
			},
			scene: { entities: {} },
			live: (v) => {
				const a: P2 = [Number(v.ax), Number(v.ay)];
				const b: P2 = [Number(v.bx), Number(v.by)];
				const run = b[0] - a[0];
				const rise = b[1] - a[1];
				const d2 = run * run + rise * rise;
				return {
					scene: {
						entities: {
							...plane(),
							...triangle(a, b, {
								across: Math.abs(run) > 1 ? fmt(Math.abs(run)) : undefined,
								up: Math.abs(rise) > 1 ? fmt(Math.abs(rise)) : undefined
							}),
							// A leg of length 1 is shorter than the two drag rings: its label goes
							// further out, on the side away from the other leg.
							...(Math.abs(run) === 1
								? {
										acL: text((X(a[0]) + X(b[0])) / 2, Y(a[1]) + (rise > 0 ? 32 : -32), '1', {
											size: 16,
											tone: 'blue'
										})
									}
								: {}),
							...(Math.abs(rise) === 1
								? {
										cbL: text(X(b[0]) + (a[0] < b[0] ? 32 : -32), (Y(a[1]) + Y(b[1])) / 2, '1', {
											size: 16,
											tone: 'blue'
										})
									}
								: {}),
							A: point(F, a[0], a[1], {
								tone: 'given',
								r: 10,
								label: `A ${pt(a)}`,
								labelPos: awayFrom(a, b, `A ${pt(a)}`, true)
							}),
							B: point(F, b[0], b[1], {
								tone: 'given',
								r: 10,
								label: `B ${pt(b)}`,
								labelPos: awayFrom(b, a, `B ${pt(b)}`)
							}),
							calc: panel(
								432,
								140,
								340,
								[`$d^2 = ${sq(run)} + ${sq(rise)} = ${d2}$`, `$${dTex(d2)}$`],
								{ title: 'Square, add, square-root' }
							),
							hint: text(590, 100, 'Drag A or B.', { size: 18, tone: 'muted', bold: false })
						}
					},
					metrics: { run, rise, d: dText(d2) }
				};
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Between any two points sits a right-angled triangle: across side and up side.</li><li>Across = difference in x. Up = difference in y.</li><li>Pythagoras gives $d = \\sqrt{(x_2 − x_1)^2 + (y_2 − y_1)^2}$.</li><li>Squaring removes minus signs, so the order of the points does not matter.</li><li>Across + up is the walking distance, not the straight line.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Later: every point at the same distance from a centre makes a circle, and this formula gives the circle’s equation.'
			},
			changes: ['~ back to A, B, 3-4-5 triangle'],
			metrics: { run: 3, rise: 4, d: 5 },
			scene: {
				entities: {
					...plane(),
					...triangle([1, 1], [4, 5], { across: '3', up: '4', hyp: '5' }),
					...ends([1, 1], [4, 5], 'A (1, 1)', 'B (4, 5)'),
					formula: text(580, 200, FORMULA, { size: 22, w: 360 })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question: 'How far apart are the points (1, 2) and (7, 10)?',
			answer: 10,
			explain: 'Across 6, up 8: $d = \\sqrt{6^2 + 8^2} = \\sqrt{100} = 10$.'
		},
		{
			kind: 'choice',
			question: 'What is the straight-line distance from (0, 0) to (3, 3)?',
			choices: [{ text: '6' }, { text: '3' }, { text: '$3\\sqrt{2}$', correct: true }],
			explain:
				'$\\sqrt{3^2 + 3^2} = \\sqrt{18} = 3\\sqrt{2} \\approx 4.24$. 6 is the walking distance, across plus up.'
		}
	]
};

export default lesson;
