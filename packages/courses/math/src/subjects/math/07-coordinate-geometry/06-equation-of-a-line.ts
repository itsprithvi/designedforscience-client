import type { Entity } from '@dfs/engine';
import {
	axes,
	formatNumber,
	line,
	lineThrough,
	panel,
	point,
	segment,
	sx,
	sy,
	table,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/07-coordinate-geometry/06-equation-of-a-line.md
 * Plane on the left (x −3…6, y −4…12), working on the right. The
 * staircases are straight arrow segments (right, then up).
 */

type Entities = Record<string, Entity>;
type P2 = [number, number];

/** The plane: 23 scene units per unit. */
const F: Frame = { x: 60, y: 50, w: 207, h: 368, xmin: -3, xmax: 6, ymin: -4, ymax: 12 };
const X = (v: number) => sx(F, v);
const Y = (v: number) => sy(F, v);
const fmt = formatNumber;

const plane = () => ({ ax: axes(F, { xlabel: '$x$', ylabel: '$y$' }) });

/** Right-then-up arrows from p to q, with optional text labels. */
function stair(id: string, p: P2, q: P2, runText = '', riseText = ''): Entities {
	const out: Entities = {};
	if (q[0] !== p[0])
		out[`${id}r`] = segment(X(p[0]), Y(p[1]), X(q[0]), Y(p[1]), {
			width: 3,
			tone: 'teal',
			arrow: 'end'
		});
	if (q[1] !== p[1])
		out[`${id}u`] = segment(X(q[0]), Y(p[1]), X(q[0]), Y(q[1]), {
			width: 3,
			tone: 'accent',
			arrow: 'end'
		});
	if (runText) {
		// 26 below (or above) the arrow keeps the label off the start point's grab ring.
		// At the foot of the plane there is no room for that: the label stays 20 below,
		// moved along to just past the arrow's tip instead.
		const low = q[1] >= p[1] && Y(p[1]) + 26 + 11 > 430;
		const dy = q[1] >= p[1] ? (low ? 20 : 26) : -26;
		const x = low ? X(q[0]) + 2 : (X(p[0]) + X(q[0])) / 2;
		out[`${id}rt`] = text(x, Y(p[1]) + dy, runText, { size: 15, tone: 'teal' });
	}
	if (riseText)
		out[`${id}ut`] = text(X(q[0]) + 8, (Y(p[1]) + Y(q[1])) / 2, riseText, {
			size: 15,
			tone: 'accent',
			anchor: 'start'
		});
	return out;
}

/** "y = mx + c" written neatly. */
function eqText(m: number, c: number): string {
	const mx = m === 0 ? '' : m === 1 ? 'x' : m === -1 ? '−x' : `${fmt(m)}x`;
	if (!mx) return `y = ${fmt(c)}`;
	if (c === 0) return `y = ${mx}`;
	return `y = ${mx} ${c < 0 ? '−' : '+'} ${fmt(Math.abs(c))}`;
}

const lesson: LessonInput = {
	id: 'equation-of-a-line',
	title: 'The equation of a line, y = mx + c',
	summary:
		'A starting height and a steady climb are all you need to write down every point on a line at once.',
	minutes: 9,
	level: 'intermediate',
	version: 1,
	requires: ['slope', 'substitution'],
	metrics: [
		{ key: 'm', label: 'Slope' },
		{ key: 'c', label: 'y-intercept' },
		{ key: 'eq', label: 'Equation' }
	],
	goals: [
		{ text: 'Derive $y = mx + c$ from a starting point on the y-axis and a slope', step: 3 },
		{
			text: 'Read the slope and y-intercept from an equation, wherever the terms are written',
			step: 5
		},
		{
			text: 'Find the equation of a line through two points, and through one point with a known slope',
			step: 8
		}
	],
	steps: [
		{
			short: 'The question',
			chapter: 'problem',
			title: 'Is (50, 101) on this line?',
			body: [
				'This line crosses the y-axis at (0, 1) and climbs with slope 2: up 2 for every 1 across.',
				'Does it pass through (50, 101)? That point is far off the page. We need a <b>rule</b> that every point on the line obeys.'
			],
			changes: ['+ axes', '+ line', '+ start point (0, 1)', '+ question'],
			metrics: { m: 2, c: '?', eq: '?' },
			scene: {
				entities: {
					...plane(),
					L: line(F, 2, 1, { tone: 'given' }),
					S: point(F, 0, 1, { tone: 'given', label: 'start (0, 1)', labelPos: 'se' }),
					q: text(560, 80, 'Is (50, 101) on the line?', { size: 22, w: 400 }),
					far: segment(320, 200, 760, 200, {
						width: 2.5,
						tone: 'unknown',
						arrow: 'end',
						dashed: true
					}),
					farT: text(690, 230, '(50, 101)?', { size: 20, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Climbing the stairs',
			chapter: 'explore',
			title: 'Walk along the line, one step at a time',
			body: [
				'Start at (0, 1). Each step right by 1 lifts you up by 2. You pass (1, 3), (2, 5), (3, 7), (4, 9).',
				'Look at the table. Every y is <b>1 plus two lots of x</b>. At x = 3: 1 + 2 × 3 = 7.'
			],
			changes: ['+ staircase', '+ points (1, 3) … (4, 9)', '+ table'],
			metrics: { m: 2, c: '?', eq: '?' },
			scene: {
				entities: {
					...plane(),
					L: line(F, 2, 1, { tone: 'given' }),
					S: point(F, 0, 1, { tone: 'given' }),
					...[1, 2, 3, 4].reduce<Entities>(
						(o, x) => ({
							...o,
							...stair(`s${x}`, [x - 1, 2 * x - 1], [x, 2 * x + 1]),
							[`p${x}`]: point(F, x, 2 * x + 1, {
								tone: 'result',
								r: 6,
								label: `(${x}, ${2 * x + 1})`,
								labelPos: 'se'
							})
						}),
						{}
					),
					t: table(
						330,
						120,
						[
							['$x$', '0', '1', '2', '3', '4'],
							['$y$', '1', '3', '5', '7', '9']
						],
						{ colW: 56, header: false }
					),
					rule: text(498, 240, '$y = 1 + 2 \\times x$ ?', { size: 20, tone: 'muted' })
				}
			}
		},
		{
			short: 'The rule appears',
			chapter: 'derive',
			title: 'Why y = mx + c',
			body: [
				'Start at the y-axis, at height c. Walk x steps to the right. Each step rises m, so altogether you climb <b>m × x</b>. Your height is c + mx.',
				'So every point on the line obeys $y = mx + c$. Here $m = 2$ and $c = 1$, so the line is $y = 2x + 1$.'
			],
			callout: {
				kind: 'concept',
				text: 'An <b>equation of a line</b> is a rule that the coordinates of every point on the line make true, and no other points do.'
			},
			changes: ['+ general staircase S → P', '+ derivation panel', '− small staircase'],
			metrics: { m: 2, c: 1, eq: 'y = 2x + 1' },
			scene: {
				entities: {
					...plane(),
					L: line(F, 2, 1, { tone: 'given' }),
					...stair('g', [0, 1], [4, 9], '$x$', '$m \\times x$'),
					S: point(F, 0, 1, { tone: 'given', label: '$S\\,(0, c)$', labelPos: 'nw' }),
					P: point(F, 4, 9, { tone: 'result', label: '$P\\,(x, y)$', labelPos: 'nw' }),
					calc: panel(
						310,
						90,
						460,
						[
							'start height: $c$',
							'$x$ steps across, each rising $m$: climb $= m \\times x$',
							'height at $x$: $y = c + mx$',
							'usually written $y = mx + c$',
							'here: $y = 2x + 1$'
						],
						{ size: 16, highlight: 4 }
					)
				}
			}
		},
		{
			short: 'Test a point',
			chapter: 'technique',
			title: 'Substitute to check',
			body: [
				'To test a point, put its x into the rule. For (50, 101): 2 × 50 + 1 = 101. It matches, so <b>yes, it is on the line</b>.',
				'For (3, 8): 2 × 3 + 1 = 7, not 8. So (3, 8) sits slightly above the line. The number c, here 1, is the <b>y-intercept</b>: the y-value where the line crosses the y-axis, because x = 0 there.'
			],
			changes: ['+ two point checks', '+ y-intercept label'],
			metrics: { m: 2, c: 1, eq: 'y = 2x + 1' },
			scene: {
				entities: {
					...plane(),
					L: line(F, 2, 1, { tone: 'given' }),
					S: point(F, 0, 1, { tone: 'accent', r: 9, label: 'y-intercept', labelPos: 'se' }),
					P: point(F, 3, 7, { tone: 'result', label: '(3, 7) ✓', labelPos: 'se' }),
					W: point(F, 3, 8, { tone: 'error', label: '(3, 8) ✕', labelPos: 'nw' }),
					calc: panel(
						340,
						110,
						420,
						['x = 50: y = 2 × 50 + 1 = 101 ✓ on the line', '(3, 8)? 2 × 3 + 1 = 7 ≠ 8 ✗'],
						{ title: 'Check with $y = 2x + 1$', size: 17 }
					)
				}
			}
		},
		{
			short: 'Reading an equation',
			chapter: 'predict',
			title: 'Which number is the slope?',
			body: ['Here is a line written as $y = 3 − x$. What are its slope and y-intercept?'],
			revealBody: [
				'The slope is the number <b>multiplying x</b>, wherever it sits. “−x” means −1 × x, so m = −1. The number on its own is c = 3. It is the same as $y = −x + 3$.'
			],
			callout: {
				kind: 'warn',
				text: 'Don’t take the first number as the slope. Find the x, and read its multiplier, including its sign.'
			},
			changes: ['− line y = 2x + 1', '+ line y = 3 − x', '+ term highlights'],
			metrics: { m: '?', c: '?', eq: 'y = 3 − x' },
			predict: {
				question: 'For y = 3 − x, what are the slope and y-intercept?',
				choices: [
					{
						text: 'slope 3, y-intercept −1',
						hint: 'The slope multiplies x. What multiplies x here?'
					},
					{ text: 'slope −1, y-intercept 3', correct: true },
					{ text: 'slope 1, y-intercept 3', hint: 'Look at the sign in front of x.' }
				]
			},
			scene: { entities: {} },
			live: ({ revealed }) => ({
				scene: {
					entities: {
						...plane(),
						eq: text(540, 100, '$y = 3 - x$', { size: 34 }),
						...(revealed
							? {
									L: line(F, -1, 3, { tone: 'given' }),
									S: point(F, 0, 3, { tone: 'accent', label: '(0, 3)', labelPos: 'ne' }),
									Z: point(F, 3, 0, { tone: 'given', r: 6, label: '(3, 0)', labelPos: 'ne' }),
									hm: text(630, 170, '$-x$ → $m = -1$', { size: 22, tone: 'accent' }),
									hc: text(450, 170, '3 → $c = 3$', { size: 22, tone: 'teal' })
								}
							: {})
					}
				},
				metrics: revealed ? { m: -1, c: 3, eq: 'y = 3 − x' } : { m: '?', c: '?', eq: 'y = 3 − x' }
			})
		},
		{
			short: 'Play with m and c',
			chapter: 'explore',
			title: 'Two sliders, every line',
			body: [
				'Drag m: the line <b>turns</b> around its y-intercept. Bigger m is steeper; negative m tilts downhill; m = 0 is flat.',
				'Drag c: the line <b>slides</b> up and down without turning. Every non-vertical line is one of these.'
			],
			changes: ['+ m slider', '+ c slider', '~ line and equation are live'],
			metrics: { m: 2, c: 1, eq: 'y = 2x + 1' },
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'm', label: 'Slope m', min: -3, max: 3, step: 0.5, value: 2 },
					{ key: 'c', label: 'y-intercept c', min: -4, max: 4, step: 1, value: 1 }
				]
			},
			scene: { entities: {} },
			live: (v) => {
				const m = Number(v.m);
				const c = Number(v.c);
				return {
					scene: {
						entities: {
							...plane(),
							L: line(F, m, c, { tone: 'given' }),
							// A steep fall from a low intercept would leave the plane: step in from x = −1 instead.
							...(c + m < F.ymin
								? stair('g', [-1, c - m], [0, c], '1', fmt(m))
								: stair('g', [0, c], [1, c + m], '1', m ? fmt(m) : '')),
							S: point(F, 0, c, {
								tone: 'accent',
								// Small enough to keep clear of the "1" under the one-step stair.
								r: 6,
								label: `(0, ${fmt(c)})`,
								labelPos: 'nw'
							}),
							eq: text(540, 150, eqText(m, c), { size: 32 })
						}
					},
					metrics: { m, c, eq: eqText(m, c) }
				};
			}
		},
		{
			short: 'Through two points',
			chapter: 'technique',
			title: 'Find the rule from two points',
			body: [
				'A line passes through A (1, 4) and B (3, 8). First the slope: m = 4 ÷ 2 = 2. So the line is y = 2x + c for some c.',
				'Point A must obey it: 4 = 2 × 1 + c. What number added to 2 makes 4? <b>c = 2</b>. The line is $y = 2x + 2$, and B checks out: 2 × 3 + 2 = 8.'
			],
			changes: ['− sliders', '+ A and B', '+ triangle', '+ working panel', '+ line'],
			metrics: { m: 2, c: 2, eq: 'y = 2x + 2' },
			scene: {
				entities: {
					...plane(),
					L: lineThrough(F, [1, 4], [3, 8], { tone: 'given' }),
					...stair('g', [1, 4], [3, 8], 'run 2', 'rise 4'),
					S: point(F, 0, 2, { tone: 'accent', r: 6, label: '(0, 2)', labelPos: 'nw' }),
					A: point(F, 1, 4, { tone: 'given', label: 'A (1, 4)', labelPos: 'nw' }),
					B: point(F, 3, 8, { tone: 'given', label: 'B (3, 8)', labelPos: 'nw' }),
					calc: panel(
						340,
						90,
						420,
						[
							'm = (8 − 4) ÷ (3 − 1) = 4 ÷ 2 = 2',
							'y = 2x + c; put in A (1, 4): 4 = 2 × 1 + c',
							'4 = 2 + c, so c = 2',
							'y = 2x + 2',
							'check B: 2 × 3 + 2 = 8 ✓'
						],
						{ size: 17, highlight: 3 }
					)
				}
			}
		},
		{
			short: 'Start anywhere',
			chapter: 'derive',
			title: 'Climbing from any point',
			body: [
				'You do not have to start at the y-axis. Start at any known point $(x_1, y_1)$. To reach x you take $x − x_1$ steps, climbing $m(x − x_1)$.',
				'So $y = y_1 + m(x − x_1)$, often written $y − y_1 = m(x − x_1)$ (the <b>point-slope form</b>). From B: y = 8 + 2(x − 3) = 2x + 2. Same line, same rule.'
			],
			changes: ['~ staircase starts at B', '+ point-slope derivation'],
			metrics: { m: 2, c: 2, eq: 'y = 2x + 2' },
			scene: {
				entities: {
					...plane(),
					L: lineThrough(F, [1, 4], [3, 8], { tone: 'given' }),
					...stair('g', [3, 8], [5, 12], '$x - 3$', '$2(x - 3)$'),
					B: point(F, 3, 8, { tone: 'given', label: 'B (3, 8)', labelPos: 'nw' }),
					P: point(F, 5, 12, { tone: 'result', r: 6 }),
					calc: panel(
						340,
						90,
						420,
						[
							'start at $(x_1, y_1) = (3, 8)$',
							'steps across: $x - 3$, climb: $2(x - 3)$',
							'$y = 8 + 2(x - 3) = 8 + 2x - 6 = 2x + 2$ ✓',
							'in general: $y - y_1 = m(x - x_1)$'
						],
						{ size: 17, highlight: 3 }
					)
				}
			}
		},
		{
			short: 'Flat and upright',
			chapter: 'insight',
			title: 'Horizontal and vertical lines',
			body: [
				'A flat line has m = 0, so $y = 0x + c$ becomes <b>y = c</b>. Every point on y = 3 has y-coordinate 3.',
				'A vertical line has undefined slope, so it cannot be written as y = mx + c. Every point on it shares the same x, so its equation is <b>x = 2</b> (or whatever that x is).'
			],
			changes: ['+ toggle horizontal / vertical'],
			metrics: { m: 0, c: 3, eq: 'y = 3' },
			interact: {
				kind: 'toggle',
				key: 'dir',
				label: 'Line',
				value: 'h',
				options: [
					{ value: 'h', label: 'Horizontal' },
					{ value: 'v', label: 'Vertical' }
				]
			},
			scene: { entities: {} },
			live: (v) =>
				String(v.dir) === 'v'
					? {
							scene: {
								entities: {
									...plane(),
									L: line(F, 0, 2, { vertical: true, tone: 'given' }),
									p1: point(F, 2, -1, { tone: 'result', label: '(2, −1)', labelPos: 'ne' }),
									p2: point(F, 2, 4, { tone: 'result', label: '(2, 4)', labelPos: 'ne' }),
									p3: point(F, 2, 8, { tone: 'result', label: '(2, 8)', labelPos: 'ne' }),
									eq: text(540, 130, '$x = 2$', { size: 34 }),
									note: text(540, 190, 'slope undefined', { size: 20, tone: 'error' })
								}
							},
							metrics: { m: 'undefined', c: 'none', eq: 'x = 2' }
						}
					: {
							scene: {
								entities: {
									...plane(),
									L: line(F, 0, 3, { tone: 'given' }),
									// Centred under the point: a corner label would reach (1, 3).
									p1: point(F, -2, 3, { tone: 'result' }),
									p1L: text(X(-2), Y(3) + 30, '(−2, 3)', { size: 16, tone: 'result' }),
									p2: point(F, 1, 3, { tone: 'result', label: '(1, 3)', labelPos: 'ne' }),
									p3: point(F, 4, 3, { tone: 'result', label: '(4, 3)', labelPos: 'ne' }),
									eq: text(540, 130, '$y = 3$', { size: 34 })
								}
							},
							metrics: { m: 0, c: 3, eq: 'y = 3' }
						}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Every point on a line obeys one rule: $y = mx + c$.</li><li><b>m</b> is the slope (the number multiplying x); <b>c</b> is the y-intercept.</li><li>Test a point by substituting its x and comparing with its y.</li><li>Two points → find m, then find c by substituting one point.</li><li>From a point and a slope: $y − y_1 = m(x − x_1)$.</li><li>Horizontal: y = c. Vertical: x = a number.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: what do the slopes of two lines tell you about whether they ever meet, or cross at a right angle?'
			},
			changes: ['− toggle', '+ line y = 2x + 1'],
			metrics: { m: 2, c: 1, eq: 'y = 2x + 1' },
			scene: {
				entities: {
					...plane(),
					L: line(F, 2, 1, { tone: 'given' }),
					...stair('g', [0, 1], [1, 3], '1', '2'),
					S: point(F, 0, 1, { tone: 'accent', r: 6, label: 'y-intercept', labelPos: 'nw' }),
					eq: text(540, 180, '$y = mx + c$', { size: 34 })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Which point lies on the line $y = 2x - 3$?',
			choices: [{ text: '(5, 4)' }, { text: '(0, 3)' }, { text: '(4, 5)', correct: true }],
			explain:
				'Substitute x = 4: $2 \\times 4 - 3 = 5$, which matches y. For (5, 4) the rule gives 7, and for (0, 3) it gives −3.'
		},
		{
			kind: 'number',
			question: 'A line has slope 2 and passes through (3, 10). What is its y-intercept c?',
			answer: 4,
			explain: 'Put the point into $y = 2x + c$: $10 = 6 + c$, so $c = 4$.'
		}
	]
};

export default lesson;
