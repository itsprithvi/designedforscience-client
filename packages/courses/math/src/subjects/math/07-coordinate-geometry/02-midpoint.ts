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
 * Storyboard: curriculum/07-coordinate-geometry/02-midpoint.md
 * The plane sits on the left; the number line of steps 2–4 sits under it.
 * Step 8 drags A and B on a half-unit grid; M, the tick marks and the
 * panel follow.
 */

type Entities = Record<string, Entity>;

/** The plane: x −5…10, y −3…7, 28 scene units per unit. */
const F: Frame = { x: 50, y: 50, w: 420, h: 280, xmin: -5, xmax: 10, ymin: -3, ymax: 7 };
const X = (v: number) => sx(F, v);
const Y = (v: number) => sy(F, v);

const fmt = formatNumber;
const pt = (x: number, y: number) => `(${fmt(x)}, ${fmt(y)})`;
/** A second term in a sum: negatives get brackets. */
const term = (v: number) => (v < 0 ? `(${fmt(v)})` : fmt(v));

const plane = () => ({ ax: axes(F, { xlabel: '$x$', ylabel: '$y$' }) });

/** The number line 0…10 under the plane (40 scene units per unit). */
const NL = { x: 60, y: 395, width: 400, min: 0, max: 10, step: 1 };
const N = (v: number) => NL.x + (v / 10) * NL.width;

/** A and B with the path between them. */
function ends(
	a: [number, number],
	b: [number, number],
	tone: 'given' | 'muted' = 'given',
	aPos: Corner = 'nw'
): Entities {
	return {
		AB: segment(X(a[0]), Y(a[1]), X(b[0]), Y(b[1]), {
			width: 3,
			tone: tone === 'muted' ? 'muted' : 'ink'
		}),
		A: point(F, a[0], a[1], { tone, label: `A ${pt(a[0], a[1])}`, labelPos: aPos }),
		B: point(F, b[0], b[1], { tone, label: `B ${pt(b[0], b[1])}`, labelPos: 'ne' })
	};
}

type Corner = 'ne' | 'nw' | 'se' | 'sw';

/**
 * Label corner for a dragged point at p: pointing away from `from` (or straight up
 * when there is none), flipped sideways if the label would run off the stage or into the panel.
 */
function labelCorner(
	p: [number, number],
	text: string,
	from?: [number, number],
	below = false
): Corner {
	const v = below || (from && p[1] < from[1]) ? 's' : 'n';
	let west = from ? p[0] < from[0] : false;
	const w = text.length * 9;
	if (west && X(p[0]) - 12 - w < 20) west = false;
	else if (!west && X(p[0]) + 12 + w > 495) west = true; // keep clear of the panel
	return `${v}${west ? 'w' : 'e'}`;
}

/** One short dash across the middle of a scene segment (equal-length mark). */
function tick(id: string, x1: number, y1: number, x2: number, y2: number): Entities {
	const mx = (x1 + x2) / 2;
	const my = (y1 + y2) / 2;
	const len = Math.hypot(x2 - x1, y2 - y1) || 1;
	const nx = (-(y2 - y1) / len) * 9;
	const ny = ((x2 - x1) / len) * 9;
	return { [id]: segment(mx - nx, my - ny, mx + nx, my + ny, { width: 3, tone: 'accent' }) };
}

/** The number line with dots at 2 and 8. */
const numberRow = (): Entities => ({
	nl: numberLine(NL),
	n2: dot(N(2), NL.y, { tone: 'given' }),
	n8: dot(N(8), NL.y, { tone: 'given' })
});

/** Unit steps inward from both ends: 2→3→4→5 and 8→7→6→5. */
function inwardSteps(): Entities {
	const out: Entities = {};
	for (let i = 0; i < 3; i++) {
		out[`jl${i}`] = jump(N(2 + i), N(3 + i), NL.y, { height: 24, tone: 'blue' });
		out[`jr${i}`] = jump(N(8 - i), N(7 - i), NL.y, { height: 24, tone: 'accent' });
	}
	return out;
}

const lesson: LessonInput = {
	id: 'midpoint',
	title: 'Midpoints',
	summary: 'Find the exact halfway spot between any two points by halving one line at a time.',
	minutes: 7,
	level: 'intermediate',
	version: 1,
	requires: ['the-cartesian-plane', 'fractions-as-parts'],
	metrics: [
		{ key: 'A', label: 'Friend A' },
		{ key: 'B', label: 'Friend B' },
		{ key: 'M', label: 'Meeting spot' }
	],
	goals: [
		{
			text: 'Find the halfway point between two numbers on a number line by adding and halving',
			step: 3
		},
		{ text: 'Find the midpoint of two points by doing x and y separately', step: 5 },
		{ text: 'Use the midpoint formula, including with negative coordinates', step: 7 }
	],
	steps: [
		{
			short: 'The question',
			chapter: 'problem',
			title: 'Where is exactly halfway?',
			body: [
				'Asha stands at A (2, 1). Ben stands at B (8, 5). They want to meet at the spot where <b>each walks the same distance</b> along the straight path.',
				'Where is that spot? We will find its coordinates without measuring anything.'
			],
			changes: ['+ axes', '+ A and B', '+ path AB', '+ unknown meeting point'],
			metrics: { A: '(2, 1)', B: '(8, 5)', M: '?' },
			scene: {
				entities: {
					...plane(),
					...ends([2, 1], [8, 5]),
					M: point(F, 3.5, 2, { tone: 'unknown', hollow: true, label: '?', labelPos: 'nw' }),
					q: text(630, 190, 'Where is halfway?', { size: 22, tone: 'unknown' })
				}
			}
		},
		{
			short: 'One line first',
			chapter: 'explore',
			title: 'Halfway on a number line',
			body: [
				'Start with something simpler: two numbers on a line, 2 and 8.',
				'Step inward from both ends at the same time, one step each. You meet at <b>5</b>. Each of you took 3 steps, so 5 is the <b>midpoint</b>: the point exactly halfway between two others.'
			],
			changes: ['+ number line', '+ dots at 2 and 8', '+ inward steps meeting at 5'],
			metrics: { A: '(2, 1)', B: '(8, 5)', M: '?' },
			scene: {
				entities: {
					...plane(),
					...ends([2, 1], [8, 5], 'muted'),
					...numberRow(),
					...inwardSteps(),
					n5: dot(N(5), NL.y, { tone: 'result' }),
					note: text(630, 330, 'meet at 5: 3 steps each', { size: 20, tone: 'result' })
				}
			}
		},
		{
			short: 'Add, then halve',
			chapter: 'derive',
			title: 'Why “add and halve” finds the middle',
			body: [
				'The gap from 2 to 8 is 6. Halfway means half of that gap, 3, added to the start: 2 + 3 = 5.',
				'There is a shortcut. <b>Add the two numbers and halve the total</b>: (2 + 8) ÷ 2 = 5. It works because the midpoint is as far above 2 as it is below 8, so it sits at their average (the total shared equally between them).'
			],
			callout: {
				kind: 'insight',
				text: 'Both ways always agree. The shortcut is quicker, and it still works when numbers are negative.'
			},
			changes: ['+ working panel', '+ gap bracket 3 + 3'],
			metrics: { A: '(2, 1)', B: '(8, 5)', M: '?' },
			scene: {
				entities: {
					...plane(),
					...ends([2, 1], [8, 5], 'muted'),
					...numberRow(),
					g1: jump(N(2), N(5), NL.y, { height: 26, tone: 'blue', label: '3' }),
					g2: jump(N(8), N(5), NL.y, { height: 26, tone: 'accent', label: '3' }),
					n5: dot(N(5), NL.y, { tone: 'result' }),
					calc: panel(
						500,
						130,
						280,
						[
							'gap = 8 − 2 = 6',
							'half the gap = 6 ÷ 2 = 3',
							'midpoint = 2 + 3 = 5',
							'shortcut:',
							'(2 + 8) ÷ 2 = 10 ÷ 2 = 5'
						],
						{ size: 16, highlight: 4 }
					)
				}
			}
		},
		{
			short: 'The trap',
			chapter: 'insight',
			title: 'Half the gap is not the meeting spot',
			body: [
				'A very common slip is to subtract: (8 − 2) ÷ 2 = 3. But 3 is <b>how far</b> each person walks, not <b>where</b> they meet.',
				'Check it: 3 is only 1 step from 2 but 5 steps from 8. That is not halfway.'
			],
			callout: {
				kind: 'warn',
				text: 'Midpoint: <b>add</b> then halve. Subtracting gives half the distance, which is a length, not a position.'
			},
			changes: ['+ wrong dot at 3, crossed out'],
			metrics: { A: '(2, 1)', B: '(8, 5)', M: '?' },
			scene: {
				entities: {
					...plane(),
					...ends([2, 1], [8, 5], 'muted'),
					...numberRow(),
					n5: dot(N(5), NL.y, { tone: 'result' }),
					n3: dot(N(3), NL.y, { tone: 'error' }),
					x3: text(N(3), NL.y, '✕', { size: 30, tone: 'error' }),
					wrong: text(630, 300, '$(8 - 2) \\div 2 = 3$', { size: 20, tone: 'error' }),
					wrong2: text(630, 335, '3 is a length, not a spot', {
						size: 16,
						tone: 'error',
						bold: false
					}),
					right: text(630, 385, '$(2 + 8) \\div 2 = 5$', { size: 20, tone: 'result' })
				}
			}
		},
		{
			short: 'Two directions',
			chapter: 'explore',
			title: 'Halve the x’s, then halve the y’s',
			body: [
				'On the plane, do the same thing <b>twice</b>. The x-coordinates are 2 and 8, and halfway is 5. The y-coordinates are 1 and 5, and halfway is 3.',
				'So the meeting spot is <b>M (5, 3)</b>. Because it is halfway across and halfway up, it lands exactly in the middle of the path.'
			],
			changes: ['+ shadows of A and B on both axes', '~ M revealed at (5, 3)'],
			metrics: { A: '(2, 1)', B: '(8, 5)', M: '(5, 3)' },
			scene: {
				entities: {
					...plane(),
					AB: segment(X(2), Y(1), X(8), Y(5), { width: 3 }),
					A: point(F, 2, 1, { tone: 'given', label: 'A (2, 1)', labelPos: 'nw', guides: true }),
					B: point(F, 8, 5, { tone: 'given', label: 'B (8, 5)', labelPos: 'ne', guides: true }),
					mx: dot(X(5), Y(0), { r: 6, tone: 'result' }),
					my: dot(X(0), Y(3), { r: 6, tone: 'result' }),
					M: point(F, 5, 3, { tone: 'result', label: 'M (5, 3)', labelPos: 'nw', guides: true }),
					calc: panel(500, 140, 280, ['x: 2 and 8 → 5', 'y: 1 and 5 → 3'], {
						title: 'Halfway, twice'
					})
				}
			}
		},
		{
			short: 'The formula',
			chapter: 'technique',
			title: 'Writing it for any two points',
			body: [
				'To talk about any two points, call them $(x_1, y_1)$ and $(x_2, y_2)$. The small 1 and 2 are labels (say “x one”, “x two”), not powers or multiplication.',
				'The midpoint is $\\left(\\frac{x_1 + x_2}{2}, \\frac{y_1 + y_2}{2}\\right)$. It is the add-and-halve rule, used once for x and once for y.'
			],
			changes: ['+ formula', '~ panel shows both coordinates'],
			metrics: { A: '(2, 1)', B: '(8, 5)', M: '(5, 3)' },
			scene: {
				entities: {
					...plane(),
					...ends([2, 1], [8, 5]),
					M: point(F, 5, 3, { tone: 'result', label: 'M (5, 3)', labelPos: 'nw' }),
					formula: text(
						640,
						90,
						'$M = \\left(\\frac{x_1 + x_2}{2}, \\frac{y_1 + y_2}{2}\\right)$',
						{
							size: 20,
							w: 280
						}
					),
					calc: panel(500, 170, 280, ['x: (2 + 8) ÷ 2 = 5', 'y: (1 + 5) ÷ 2 = 3'])
				}
			}
		},
		{
			short: 'Below zero',
			chapter: 'predict',
			title: 'What if the points are negative?',
			body: ['Now A is at (−4, 3) and B is at (2, −1). Predict the midpoint before you look.'],
			revealBody: [
				'Adding and halving works with negatives too: x is (−4 + 2) ÷ 2 = −1, and y is (3 − 1) ÷ 2 = 1. So <b>M = (−1, 1)</b>.'
			],
			changes: ['~ A to (−4, 3)', '~ B to (2, −1)', '~ M to (−1, 1)'],
			metrics: { A: '(−4, 3)', B: '(2, −1)', M: '?' },
			predict: {
				question: 'What is the midpoint of (−4, 3) and (2, −1)?',
				choices: [
					{ text: '(−1, 1)', correct: true },
					{
						text: '(3, −2)',
						hint: 'That is half of each gap. Add the coordinates instead of subtracting.'
					},
					{ text: '(−2, 2)', hint: 'You added, but did you halve both totals?' }
				]
			},
			scene: {
				entities: {
					...plane(),
					...ends([-4, 3], [2, -1], 'given', 'ne'),
					M: point(F, -2.5, 2, { tone: 'unknown', hollow: true, label: '?', labelPos: 'sw' })
				}
			},
			live: ({ revealed }) =>
				revealed
					? {
							scene: {
								entities: {
									...plane(),
									...ends([-4, 3], [2, -1], 'given', 'ne'),
									M: point(F, -1, 1, { tone: 'result', label: 'M (−1, 1)', labelPos: 'sw' }),
									calc: panel(
										500,
										150,
										280,
										['x: (−4 + 2) ÷ 2 = −2 ÷ 2 = −1', 'y: (3 + (−1)) ÷ 2 = 2 ÷ 2 = 1'],
										{ size: 16 }
									)
								}
							},
							metrics: { A: '(−4, 3)', B: '(2, −1)', M: '(−1, 1)' }
						}
					: {}
		},
		{
			short: 'Try it',
			chapter: 'explore',
			title: 'Drag the ends, watch the middle',
			body: [
				'Drag A or B anywhere. M always stays exactly in the middle, and the two halves of the path stay equal.',
				'Notice that M moves only <b>half as far</b> as the point you drag. That is the “halve” part of the rule at work.'
			],
			changes: ['~ A and B draggable', '+ equal-length tick marks'],
			metrics: { A: '(−4, 3)', B: '(2, −1)', M: '(−1, 1)' },
			interact: {
				kind: 'drag',
				handles: [
					{
						target: 'A',
						label: 'point A',
						frame: F,
						x: { key: 'ax', min: -5, max: 10, step: 0.5, value: -4 },
						y: { key: 'ay', min: -3, max: 7, step: 0.5, value: 3 }
					},
					{
						target: 'B',
						label: 'point B',
						frame: F,
						x: { key: 'bx', min: -5, max: 10, step: 0.5, value: 2 },
						y: { key: 'by', min: -3, max: 7, step: 0.5, value: -1 }
					}
				]
			},
			scene: { entities: {} },
			live: (v) => {
				const a: [number, number] = [Number(v.ax), Number(v.ay)];
				const b: [number, number] = [Number(v.bx), Number(v.by)];
				const m: [number, number] = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
				const aText = `A ${pt(a[0], a[1])}`;
				const bText = `B ${pt(b[0], b[1])}`;
				const mText = `M ${pt(m[0], m[1])}`;
				const slopeUp = (b[1] - a[1]) * (b[0] - a[0]) > 0;
				const level = Math.abs(b[1] - a[1]) < 1.5;
				return {
					scene: {
						entities: {
							...plane(),
							AB: segment(X(a[0]), Y(a[1]), X(b[0]), Y(b[1]), { width: 3 }),
							...tick('t1', X(a[0]), Y(a[1]), X(m[0]), Y(m[1])),
							...tick('t2', X(m[0]), Y(m[1]), X(b[0]), Y(b[1])),
							// A and B label away from each other (below a nearly level path); M labels above it.
							M: point(F, m[0], m[1], {
								tone: 'result',
								label: mText,
								labelPos: labelCorner(
									m,
									mText,
									slopeUp ? [m[0] + 1, m[1] - 1] : [m[0] - 1, m[1] - 1]
								)
							}),
							A: point(F, a[0], a[1], {
								tone: 'given',
								r: 10,
								label: aText,
								labelPos: labelCorner(a, aText, b, level)
							}),
							B: point(F, b[0], b[1], {
								tone: 'given',
								r: 10,
								label: bText,
								labelPos: labelCorner(b, bText, a, level)
							}),
							calc: panel(
								500,
								150,
								280,
								[
									`x: (${fmt(a[0])} + ${term(b[0])}) ÷ 2 = ${fmt(m[0])}`,
									`y: (${fmt(a[1])} + ${term(b[1])}) ÷ 2 = ${fmt(m[1])}`
								],
								{ title: 'Add, then halve', size: 16 }
							),
							hint: text(640, 110, 'Drag A or B.', { size: 18, tone: 'muted', bold: false })
						}
					},
					metrics: { A: pt(a[0], a[1]), B: pt(b[0], b[1]), M: pt(m[0], m[1]) }
				};
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>The <b>midpoint</b> is the point exactly halfway between two points.</li><li>On a line: <b>add, then halve</b>. (2 + 8) ÷ 2 = 5.</li><li>On a plane: do it for x, then for y: $\\left(\\frac{x_1 + x_2}{2}, \\frac{y_1 + y_2}{2}\\right)$.</li><li>Subtracting then halving gives half the distance, not the midpoint.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: halfway is one way to split a path. What if you need a spot one-third of the way along?'
			},
			changes: ['~ back to A (2, 1), B (8, 5), M (5, 3)'],
			metrics: { A: '(2, 1)', B: '(8, 5)', M: '(5, 3)' },
			scene: {
				entities: {
					...plane(),
					...ends([2, 1], [8, 5]),
					M: point(F, 5, 3, { tone: 'result', label: 'M (5, 3)', labelPos: 'nw' }),
					formula: text(
						640,
						200,
						'$M = \\left(\\frac{x_1 + x_2}{2}, \\frac{y_1 + y_2}{2}\\right)$',
						{
							size: 20,
							w: 280
						}
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'What is the midpoint of (2, 7) and (10, −1)?',
			choices: [{ text: '(4, −4)' }, { text: '(6, 3)', correct: true }, { text: '(12, 6)' }],
			explain:
				'Add, then halve: $\\frac{2 + 10}{2} = 6$ and $\\frac{7 + (-1)}{2} = 3$. (4, −4) is half the gap; (12, 6) forgot to halve.'
		},
		{
			kind: 'number',
			question: 'M (5, 6) is the midpoint of A (1, 4) and B. What is the x-coordinate of B?',
			answer: 9,
			explain:
				'M is as far beyond A as B is beyond M: from 1 to 5 is 4 across, so B is at 5 + 4 = 9. Check: $\\frac{1 + 9}{2} = 5$.'
		}
	]
};

export default lesson;
