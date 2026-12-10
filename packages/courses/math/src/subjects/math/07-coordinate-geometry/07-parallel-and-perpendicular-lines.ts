import type { Entity } from '@dfs/engine';
import {
	angle,
	axes,
	formatNumber,
	line,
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
 * Storyboard: curriculum/07-coordinate-geometry/07-parallel-and-perpendicular-lines.md
 * Equal unit spacing on both axes, so right angles look right. Step 5 shows
 * the slope triangle before (faint) and after the quarter turn side by side
 * rather than animating the rotation. Step 3 drags the gap marker's top end
 * along y = 2x + 1.
 */

type Entities = Record<string, Entity>;
type P2 = [number, number];

/** The plane: x −5…6, y −5…8, 28 scene units per unit on both axes. */
const F: Frame = { x: 50, y: 50, w: 308, h: 364, xmin: -5, xmax: 6, ymin: -5, ymax: 8 };
const X = (v: number) => sx(F, v);
const Y = (v: number) => sy(F, v);
const fmt = formatNumber;

const plane = () => ({ ax: axes(F, { xlabel: '$x$', ylabel: '$y$' }) });

const L1 = (tone: 'given' | 'muted' = 'given') =>
	line(F, 2, 1, { tone, label: '$y = 2x + 1$', labelAt: 0.95 });
const L2 = (tone: 'given' | 'muted' = 'given') =>
	line(F, 2, -3, { tone, label: '$y = 2x - 3$', labelAt: 0.8 });

/** Vertical gap marker between the two parallel lines at x. */
const gap = (id: string, x: number): Entities => ({
	[id]: segment(X(x), Y(2 * x - 3), X(x), Y(2 * x + 1), {
		width: 2.5,
		tone: 'accent',
		arrow: 'both'
	}),
	[`${id}t`]: text(X(x) - 8, Y(2 * x - 1), '4', { size: 17, tone: 'accent', anchor: 'end' })
});

/** Unit staircase (right 1, up 2) starting on a line at (x, y). */
const stair = (id: string, x: number, y: number): Entities => ({
	[`${id}r`]: segment(X(x), Y(y), X(x + 1), Y(y), { width: 2, tone: 'teal' }),
	[`${id}u`]: segment(X(x + 1), Y(y), X(x + 1), Y(y + 2), { width: 2, tone: 'teal' })
});

/** Direction of slope m in degrees, counter-clockwise from +x. */
const dir = (m: number) => (Math.atan(m) * 180) / Math.PI;

/**
 * Angle mark where y = 2x + 1 meets a line of slope s through `through`,
 * measured from L1 (63.4°) round to the other line. Nothing if they don't
 * meet inside the frame.
 */
function crossing(s: number, through: P2, r = 30): Entities {
	if (s === 2) return {};
	const c = through[1] - s * through[0];
	const x = (c - 1) / (2 - s);
	const y = 2 * x + 1;
	if (x < F.xmin || x > F.xmax || y < F.ymin || y > F.ymax) return {};
	const from = dir(2);
	let to = dir(s);
	while (to < from) to += 180;
	const sweep = to - from;
	return {
		cross: angle(X(x), Y(y), from, to, {
			r,
			tone: Math.abs(sweep - 90) < 0.01 ? 'result' : 'accent',
			label: `${Math.round(sweep)}°`
		})
	};
}

const PERP = (tone: 'result' | 'muted' = 'result') =>
	line(F, -0.5, 3, { tone, label: '$y = -\\tfrac{1}{2}x + 3$', labelAt: 0.1 });

const lesson: LessonInput = {
	id: 'parallel-and-perpendicular-lines',
	title: 'Parallel and perpendicular lines',
	summary:
		'Two slopes tell you whether lines will never meet or will cross at a perfect right angle, and a quarter turn shows why.',
	minutes: 9,
	level: 'intermediate',
	version: 1,
	requires: ['equation-of-a-line'],
	metrics: [
		{ key: 'm1', label: 'Slope 1' },
		{ key: 'm2', label: 'Slope 2' },
		{ key: 'product', label: 'm₁ × m₂' }
	],
	goals: [
		{ text: 'Show that lines with the same slope never meet', step: 3 },
		{
			text: 'Derive that perpendicular slopes multiply to −1 by rotating a slope triangle',
			step: 6
		},
		{
			text: 'Write the equation of a line parallel or perpendicular to a given line through a point',
			step: 8
		}
	],
	steps: [
		{
			short: 'The question',
			chapter: 'problem',
			title: 'Will these roads ever meet?',
			body: [
				'Two straight roads follow $y = 2x + 1$ and $y = 2x − 3$. If you extend them forever, do they ever meet?',
				'And a third road must pass through (4, 1) and cross the first road at a <b>right angle</b>. What is its equation?'
			],
			changes: ['+ axes', '+ two lines', '+ question'],
			metrics: { m1: 2, m2: 2, product: '?' },
			scene: {
				entities: {
					...plane(),
					L1: L1(),
					L2: L2(),
					L3: line(F, 1, -3, { tone: 'muted', dashed: true, label: '?', labelAt: 0.95 }),
					T: point(F, 4, 1, { tone: 'unknown', r: 6, label: '(4, 1)', labelPos: 'se' }),
					q: text(580, 150, 'Do they meet?', { size: 20 }),
					q2: text(580, 200, 'And which line crosses L1', { size: 18 }),
					q3: text(580, 230, 'at a right angle?', { size: 18 })
				}
			}
		},
		{
			short: 'Same stairs',
			chapter: 'explore',
			title: 'Same slope, same staircase',
			body: [
				'Both lines climb <b>2 for every 1 across</b>, so they tilt the same way and by the same amount.',
				'Measure the vertical gap between them at a few places. It is always 4.'
			],
			changes: ['+ staircases on both lines', '+ gap markers at x = −1, 1, 3'],
			metrics: { m1: 2, m2: 2, product: '?' },
			scene: {
				entities: {
					...plane(),
					L1: L1(),
					L2: L2(),
					...stair('a', -2, -3),
					...stair('b', 2, 1),
					...gap('g1', -1),
					...gap('g2', 1),
					...gap('g3', 3),
					note: text(580, 200, 'gap = 4 everywhere', { size: 22, tone: 'accent' })
				}
			}
		},
		{
			short: 'Why they never meet',
			chapter: 'derive',
			title: 'The gap can never close',
			body: [
				'At any x, the first line is at 2x + 1 and the second at 2x − 3. The 2x parts cancel, so the gap is always <b>4</b>.',
				'A gap that never changes can never become 0, so the lines never meet. Lines that never meet are called <b>parallel</b>. Same slope, different y-intercept: parallel.'
			],
			callout: {
				kind: 'insight',
				text: 'If the slopes differ, one line climbs faster, the gap changes, and at some point it hits 0. Different slopes always meet somewhere.'
			},
			changes: ['+ gap derivation', '~ gap marker draggable'],
			metrics: { m1: 2, m2: 2, product: '?' },
			interact: {
				kind: 'drag',
				handles: [
					{
						target: 'gh',
						label: 'gap marker',
						frame: F,
						x: { key: 'gx', min: -1, max: 3.5, step: 0.5, value: 1 }
					}
				]
			},
			scene: { entities: {} },
			live: (v) => {
				const x = Number(v.gx);
				return {
					scene: {
						entities: {
							...plane(),
							L1: L1(),
							L2: L2(),
							...gap('g2', x),
							// The grip sits on the lower line: at the top of y = 2x + 1 it would cover that line's label.
							gh: point(F, x, 2 * x - 3, { tone: 'accent', r: 9 }),
							calc: panel(
								425,
								110,
								345,
								['gap at any x = (2x + 1) − (2x − 3)', '= 2x + 1 − 2x + 3', '= 4, for every x'],
								{ highlight: 2 }
							),
							xnow: text(590, 300, `at x = ${fmt(x)}: gap = 4`, { size: 20, tone: 'accent' })
						}
					}
				};
			}
		},
		{
			short: 'Spot the parallel',
			chapter: 'predict',
			title: 'Which line is parallel to y = 3x + 5?',
			body: ['Three lines are offered. Which one runs parallel to $y = 3x + 5$?'],
			revealBody: [
				'Only the slope matters. $y = 3x − 2$ has slope 3, the same, so it is <b>parallel</b>. The others have slopes 5 and −3, so they cross it.'
			],
			changes: ['+ line y = 3x + 5', '+ three candidates'],
			metrics: { m1: 3, m2: '?', product: '?' },
			predict: {
				question: 'Which line is parallel to y = 3x + 5?',
				choices: [
					{ text: 'y = 5x + 3', hint: 'Which number is the slope? It multiplies x.' },
					{ text: 'y = 3x − 2', correct: true },
					{
						text: 'y = −3x + 5',
						hint: 'Slope −3 tilts downhill. Parallel lines tilt the same way.'
					}
				]
			},
			scene: { entities: {} },
			live: ({ revealed }) => ({
				scene: {
					entities: {
						...plane(),
						L1: L1('muted'),
						L2: L2('muted'),
						L0: line(F, 3, 5, { tone: 'given', label: '$y = 3x + 5$', labelAt: 0.75 }),
						...(revealed
							? {
									ca: line(F, 5, 3, { tone: 'error', dashed: true }),
									cb: line(F, 3, -2, { tone: 'result', width: 4 }),
									cc: line(F, -3, 5, { tone: 'error', dashed: true })
								}
							: {}),
						t1: text(590, 120, 'y = 5x + 3', { size: 20, tone: revealed ? 'error' : 'ink' }),
						t2: text(590, 170, 'y = 3x − 2', { size: 20, tone: revealed ? 'result' : 'ink' }),
						t3: text(590, 220, 'y = −3x + 5', { size: 20, tone: revealed ? 'error' : 'ink' })
					}
				},
				metrics: { m1: 3, m2: revealed ? 3 : '?', product: '?' }
			})
		},
		{
			short: 'A quarter turn',
			chapter: 'explore',
			title: 'Turn the staircase by a right angle',
			body: [
				'A right angle is a quarter turn. So take the slope triangle of the first line (1 across, 2 up) and <b>turn it a quarter turn</b>.',
				'After turning, it goes 2 to the <b>left</b> and 1 <b>up</b>. Its new slope is rise ÷ run = 1 ÷ (−2) = <b>−½</b>.'
			],
			changes: ['+ slope triangle', '~ triangle rotated 90°', '+ right-angle mark'],
			metrics: { m1: 2, m2: '−½', product: '?' },
			scene: {
				entities: {
					...plane(),
					L1: L1(),
					old: polygon([0, 1, 1, 1, 1, 3], { frame: F, tone: 'muted', fill: 0.15, dashed: true }),
					tri: polygon([0, 1, 0, 2, -2, 2], { frame: F, tone: 'blue', fill: 0.25 }),
					up: segment(X(0) + 6, Y(1), X(0) + 6, Y(2), { width: 3, tone: 'teal', arrow: 'end' }),
					upT: text(X(0) + 14, Y(1.5), 'up 1', { size: 15, tone: 'teal', anchor: 'start' }),
					left: segment(X(0), Y(2) - 6, X(-2), Y(2) - 6, {
						width: 3,
						tone: 'accent',
						arrow: 'end'
					}),
					leftT: text(X(-1), Y(2) - 24, 'left 2', { size: 15, tone: 'accent' }),
					hyp: line(F, -0.5, 1, { tone: 'result', dashed: true }),
					right: angle(X(0), Y(1), dir(2), dir(-0.5) + 180, { r: 30, tone: 'result' }),
					turn: text(590, 150, 'quarter turn about (0, 1)', { size: 20, w: 340 }),
					res: text(590, 210, 'slope = 1 ÷ (−2) = −½', { size: 22, tone: 'result' })
				}
			}
		},
		{
			short: 'Why −1',
			chapter: 'derive',
			title: 'The slopes multiply to −1',
			body: [
				'Any slope triangle has a run a and a rise b, so its slope is $\\frac{b}{a}$. A quarter turn swaps the two sides, and one of them now points the other way: run −b, rise a. The new slope is $−\\frac{a}{b}$.',
				'Multiply them: $\\frac{b}{a} × \\left(−\\frac{a}{b}\\right) = −1$. So <b>perpendicular lines have slopes that multiply to −1</b>. Perpendicular means meeting at a right angle.'
			],
			changes: ['~ triangle labels become letters', '+ derivation panel'],
			metrics: { m1: 2, m2: '−½', product: -1 },
			scene: {
				entities: {
					...plane(),
					L1: L1(),
					old: polygon([0, 1, 1, 1, 1, 3], {
						frame: F,
						tone: 'muted',
						fill: 0.15,
						sideLabels: ['$a$', '$b$', '']
					}),
					tri: polygon([0, 1, 0, 2, -2, 2], {
						frame: F,
						tone: 'blue',
						fill: 0.25,
						sideLabels: ['$a$', '$-b$', '']
					}),
					hyp: line(F, -0.5, 1, { tone: 'result', dashed: true }),
					right: angle(X(0), Y(1), dir(2), dir(-0.5) + 180, { r: 30, tone: 'result' }),
					calc: panel(
						410,
						90,
						360,
						[
							'$m_1 = b \\div a$',
							'$m_2 = a \\div (-b) = -a \\div b$',
							'$m_1 \\times m_2 = \\frac{b}{a} \\times \\left(-\\frac{a}{b}\\right) = -1$',
							'here: $2 \\times (-\\frac{1}{2}) = -1$ ✓'
						],
						{ highlight: 2 }
					)
				}
			}
		},
		{
			short: 'Flip and negate',
			chapter: 'insight',
			title: 'Two changes, not one',
			body: [
				'To find the perpendicular slope, do <b>two</b> things: flip the fraction upside down and change its sign. For 2 (which is $\\frac{2}{1}$), that gives $−\\frac{1}{2}$.',
				'Doing only one of them fails. Slope −2 crosses at about 53°, slope ½ at about 37°. Only −½ makes 90°.'
			],
			callout: {
				kind: 'warn',
				text: '“Negative” alone or “flip” alone is not enough. Check: the two slopes must multiply to −1.'
			},
			changes: ['+ three trial lines with angle marks'],
			metrics: { m1: 2, m2: '−½', product: -1 },
			scene: {
				entities: {
					...plane(),
					L1: L1(),
					ta: line(F, -2, 1, { tone: 'error', dashed: true, label: '−2', labelAt: 0.05 }),
					tb: line(F, 0.5, 1, { tone: 'error', dashed: true, label: '½', labelAt: 0.9 }),
					tc: line(F, -0.5, 1, { tone: 'result', label: '−½', labelAt: 0.05 }),
					aa: angle(X(0), Y(1), dir(2), dir(-2) + 180, { r: 52, tone: 'error', label: '53°' }),
					ab: angle(X(0), Y(1), dir(0.5), dir(2), { r: 74, tone: 'error', label: '37°' }),
					ac: angle(X(0), Y(1), dir(2), dir(-0.5) + 180, { r: 34, tone: 'result' }),
					calc: panel(430, 120, 300, ['2 × (−2) = −4 ✗', '2 × ½ = 1 ✗', '2 × (−½) = −1 ✓'], {
						highlight: 2
					})
				}
			}
		},
		{
			short: 'Build the third road',
			chapter: 'technique',
			title: 'A perpendicular line through (4, 1)',
			body: [
				'The third road must be perpendicular to $y = 2x + 1$, so its slope is −½. It must pass through (4, 1): 1 = −½ × 4 + c, so 1 = −2 + c and <b>c = 3</b>.',
				'The road is $y = −\\tfrac{1}{2}x + 3$. It crosses the first road at a right angle.'
			],
			changes: ['− trial lines', '+ point (4, 1)', '+ perpendicular line', '+ working'],
			metrics: { m1: 2, m2: '−½', product: -1 },
			interact: {
				kind: 'slider',
				controls: [
					{ key: 's', label: 'Slope of the third road', min: -3, max: 3, step: 0.5, value: -0.5 }
				]
			},
			scene: { entities: {} },
			live: (v) => {
				const s = Number(v.s);
				const perp = s === -0.5;
				return {
					scene: {
						entities: {
							...plane(),
							L1: L1(),
							L3: line(F, s, 1 - 4 * s, {
								tone: perp ? 'result' : 'accent',
								label: perp ? '$y = -\\tfrac{1}{2}x + 3$' : undefined,
								labelAt: 0.1
							}),
							...crossing(s, [4, 1]),
							T: point(F, 4, 1, { tone: 'given', label: 'T (4, 1)', labelPos: 'se' }),
							calc: panel(
								410,
								90,
								360,
								[
									'perpendicular slope: $-\\frac{1}{2}$',
									'$y = -\\frac{1}{2}x + c$; put in (4, 1): $1 = -2 + c$',
									'$c = 3$',
									'$y = -\\frac{1}{2}x + 3$'
								],
								{ size: 15, highlight: 3 }
							),
							now: text(
								590,
								380,
								`slope ${fmt(s)}: 2 × ${s < 0 ? `(${fmt(s)})` : fmt(s)} = ${fmt(2 * s)}`,
								{
									size: 18,
									tone: perp ? 'result' : 'accent'
								}
							)
						}
					},
					metrics: { m1: 2, m2: perp ? '−½' : fmt(s), product: fmt(2 * s) }
				};
			}
		},
		{
			short: 'The exception',
			chapter: 'insight',
			title: 'Flat meets upright',
			body: [
				'A horizontal line and a vertical line are perpendicular too. But the vertical one has no slope, so the rule “multiply to −1” cannot be used.',
				'Treat this pair separately: <b>y = a number</b> is always perpendicular to <b>x = a number</b>.'
			],
			changes: ['+ horizontal and vertical lines', '+ right-angle mark'],
			metrics: { m1: 0, m2: 'undefined', product: '—' },
			scene: {
				entities: {
					...plane(),
					h: line(F, 0, 2, { tone: 'given', label: 'slope 0', labelAt: 0.05 }),
					v: line(F, 0, 3, {
						vertical: true,
						tone: 'blue',
						label: 'slope undefined',
						labelAt: 0.9
					}),
					right: angle(X(3), Y(2), 0, 90, { r: 30, tone: 'result' }),
					eqs: text(590, 170, '$y = 2$  and  $x = 3$', { size: 24 })
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Parallel</b> lines have the same slope (and different y-intercepts). The gap between them never changes.</li><li><b>Perpendicular</b> lines have slopes that multiply to −1.</li><li>A quarter turn swaps run and rise and flips one sign: slope $\\frac{b}{a}$ becomes $−\\frac{a}{b}$.</li><li>To get the perpendicular slope: flip <b>and</b> change the sign.</li><li>Horizontal and vertical lines are perpendicular, but the −1 rule does not apply.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: not every set of points makes a straight line. The distance formula turns a circle into an equation too.'
			},
			changes: ['− exception lines', '+ all three roads'],
			metrics: { m1: 2, m2: '−½', product: -1 },
			scene: {
				entities: {
					...plane(),
					L1: L1(),
					L2: L2(),
					L3: PERP(),
					...gap('g2', 2.5),
					...crossing(-0.5, [4, 1]),
					rules: panel(410, 140, 360, [
						'parallel: $m_1 = m_2$',
						'perpendicular: $m_1 \\times m_2 = -1$'
					])
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'What is the slope of a line perpendicular to $y = 4x + 1$?',
			choices: [
				{ text: '$\\frac{1}{4}$' },
				{ text: '$-\\frac{1}{4}$', correct: true },
				{ text: '$-4$' }
			],
			explain:
				'Flip <b>and</b> change the sign: $4 \\times (-\\frac{1}{4}) = -1$. $\\frac{1}{4}$ only flips; $-4$ only changes the sign.'
		},
		{
			kind: 'choice',
			question: 'Which pair of lines is perpendicular?',
			choices: [
				{ text: '$y = 2x + 1$ and $y = -2x + 3$' },
				{ text: '$y = 2x + 1$ and $y = \\frac{1}{2}x - 1$' },
				{ text: '$y = 2x + 1$ and $y = -\\frac{1}{2}x + 3$', correct: true }
			],
			explain:
				'The slopes must multiply to −1: $2 \\times (-\\frac{1}{2}) = -1$. The other pairs give −4 and 1.'
		}
	]
};

export default lesson;
