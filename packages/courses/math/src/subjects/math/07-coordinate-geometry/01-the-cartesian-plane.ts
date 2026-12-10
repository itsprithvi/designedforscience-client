import type { Entity } from '@dfs/engine';
import {
	axes,
	dot,
	grid,
	numberLine,
	panel,
	point,
	polygon,
	segment,
	sx,
	sy,
	table,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/07-coordinate-geometry/01-the-cartesian-plane.md
 * Reference lesson for drag: step 6 lets the learner drag the treasure to
 * any whole-number point; its label, walking arrows and metrics follow.
 */

type Entities = Record<string, Entity>;

/** The plane: −5…5 on both axes, 36 scene units per unit. */
const F: Frame = { x: 60, y: 45, w: 360, h: 360, xmin: -5, xmax: 5, ymin: -5, ymax: 5 };
const X = (v: number) => sx(F, v);
const Y = (v: number) => sy(F, v);

const plane = () => ({ ax: axes(F, { xlabel: '$x$', ylabel: '$y$' }) });

/** Walking arrows from the origin: across first, then up or down. Right/up green, left/down red. */
function walk(id: string, x: number, y: number): Entities {
	const out: Entities = {};
	if (x)
		out[`${id}a`] = segment(X(0), Y(0), X(x), Y(0), {
			arrow: 'end',
			width: 3,
			tone: x > 0 ? 'result' : 'error'
		});
	if (y)
		out[`${id}b`] = segment(X(x), Y(0), X(x), Y(y), {
			arrow: 'end',
			width: 3,
			tone: y > 0 ? 'result' : 'error'
		});
	return out;
}

const coords = (x: number, y: number) => `(${fmt(x)}, ${fmt(y)})`;
const fmt = (v: number) => (v < 0 ? `−${-v}` : String(v));

const treasure = (tone: 'unknown' | 'result' | 'muted' = 'unknown') =>
	text(X(-3), Y(2), '✕', { size: 32, tone });

const quadrantTint = (
	id: string,
	x0: number,
	y0: number,
	tone: 'given' | 'blue' | 'teal' | 'accent'
) => ({
	[id]: polygon([x0, y0, x0 + 5, y0, x0 + 5, y0 + 5, x0, y0 + 5], {
		frame: F,
		tone,
		fill: 0.16,
		width: 0
	})
});

/**
 * Where the dragged treasure's label goes: towards the middle of the plane, so it
 * never runs past its edge, and clear of the (−2, −3) and (3, −2) labels.
 */
function treasureLabelPos(x: number, y: number): 'ne' | 'nw' | 'se' | 'sw' {
	if (y === -3 && x <= -3) return x === -3 ? 'nw' : 'ne';
	const v = y === -3 || y === -4 ? 's' : 'n';
	return x >= 1 ? `${v}w` : `${v}e`;
}

const lesson: LessonInput = {
	id: 'the-cartesian-plane',
	title: 'The Cartesian plane',
	summary:
		'Two number lines, one crossing the other, and suddenly every spot on a page has its own address.',
	minutes: 8,
	level: 'intermediate',
	version: 1,
	requires: ['negative-numbers'],
	metrics: [
		{ key: 'x', label: 'Across' },
		{ key: 'y', label: 'Up' },
		{ key: 'quad', label: 'Where' }
	],
	goals: [
		{
			text: 'Explain why one number can only fix a spot on a line, and two numbers fix a spot on a flat surface',
			step: 3
		},
		{ text: 'Read and plot a point $(x, y)$: across first, then up or down', step: 4 },
		{ text: 'Use negative coordinates and name the four quadrants', step: 7 }
	],
	steps: [
		{
			short: 'The question',
			chapter: 'problem',
			title: 'How do you tell someone exactly where a spot is?',
			body: [
				'You buried a treasure at the ✕. Your friend has the same map but cannot see your ✕.',
				'You may only send <b>numbers</b>. Which numbers would let your friend find the exact spot?'
			],
			changes: ['+ map', '+ treasure mark', '+ question'],
			metrics: { x: '?', y: '?', quad: '?' },
			scene: {
				entities: {
					map: grid(F.x, F.y, 10, 10, { cell: 36 }),
					t: treasure(),
					q: text(605, 200, 'Where is the ✕? Use only numbers.', {
						size: 20,
						w: 330,
						tone: 'unknown'
					})
				}
			}
		},
		{
			short: 'One line',
			chapter: 'explore',
			title: 'One number works on a line, but not on a map',
			body: [
				'A number line (a straight line with numbers evenly spaced along it) lets one number pick one place. “3” means the dot at 3.',
				'But on a map, “3” could be any of these spots above or below the line. <b>One number is not enough</b> on a flat surface.'
			],
			changes: ['+ horizontal number line', '+ dot at 3', '+ three possible spots'],
			metrics: { x: 3, y: '?', quad: '?' },
			scene: {
				entities: {
					map: grid(F.x, F.y, 10, 10, { cell: 36 }),
					t: treasure(),
					xLine: numberLine({ x: F.x, y: Y(0), width: F.w, min: -5, max: 5, step: 1 }),
					p1: dot(X(3), Y(0), { label: '3', tone: 'given' }),
					g1: dot(X(3), Y(1.5), { tone: 'muted', label: '?' }),
					g2: dot(X(3), Y(-2), { tone: 'muted', label: '?' }),
					g3: dot(X(3), Y(3), { tone: 'muted', label: '?' })
				}
			}
		},
		{
			short: 'Two lines',
			chapter: 'derive',
			title: 'Why two numbers are enough',
			body: [
				'Add a second number line going <b>up</b>, crossing the first at 0. The flat line is the <b>x-axis</b>; the upright one is the <b>y-axis</b>. They meet at the <b>origin</b>, the point where both numbers are 0.',
				'Now drop a line from the ✕ straight down to the x-axis: it lands on −3. Slide across to the y-axis: it lands on 2. Every spot gets <b>exactly one</b> “across” number and <b>exactly one</b> “up” number, and no two spots share both. So two numbers always fix one spot.'
			],
			callout: {
				kind: 'concept',
				text: 'The two crossing number lines make the <b>Cartesian plane</b>, named after René Descartes, who used this idea in 1637.'
			},
			changes: [
				'+ vertical number line (y-axis)',
				'~ map becomes axes',
				'+ origin O',
				'+ guide lines from ✕'
			],
			metrics: { x: -3, y: 2, quad: '?' },
			scene: {
				entities: {
					...plane(),
					t: treasure(),
					down: segment(X(-3), Y(2), X(-3), Y(0), { dashed: true, tone: 'unknown', width: 2 }),
					across: segment(X(-3), Y(2), X(0), Y(2), { dashed: true, tone: 'unknown', width: 2 }),
					o: dot(X(0), Y(0), { r: 6, tone: 'ink', label: 'O (0, 0)', labelPos: 'below' }),
					l1: text(X(-3), Y(0) + 30, 'lands on −3', { size: 15, tone: 'unknown', bold: false }),
					l2: text(X(0) + 60, Y(2), 'lands on 2', { size: 15, tone: 'unknown', bold: false })
				}
			}
		},
		{
			short: 'Reading a point',
			chapter: 'technique',
			title: 'Across first, then up',
			body: [
				'We write a spot as two numbers in brackets: <b>(across, up)</b>. The pair is called its <b>coordinates</b>.',
				'The first number is the <b>x-coordinate</b>: how far across from the origin. The second is the <b>y-coordinate</b>: how far up. To plot (3, 2), start at O, walk 3 across, then 2 up.'
			],
			callout: {
				kind: 'tip',
				text: 'One way to remember: you walk along the corridor before you go up the stairs. Across, then up.'
			},
			changes: ['+ point (3, 2)', '+ two walking arrows'],
			metrics: { x: 3, y: 2, quad: '?' },
			scene: {
				entities: {
					...plane(),
					t: treasure('muted'),
					...walk('w', 3, 2),
					p: point(F, 3, 2, { tone: 'given', label: '(3, 2)' }),
					how: panel(470, 150, 300, ['3 across (x)', '2 up (y)', 'written $(3, 2)$'], {
						title: 'Plotting (3, 2)'
					})
				}
			}
		},
		{
			short: 'Does order matter?',
			chapter: 'predict',
			title: 'Is (2, 3) the same as (3, 2)?',
			body: ['Same two numbers, different order. Do they land on the same spot?'],
			revealBody: [
				'No. (2, 3) is 2 across and 3 up. (3, 2) is 3 across and 2 up. <b>Swapping the numbers moves the point.</b>'
			],
			callout: {
				kind: 'warn',
				text: 'The most common mistake is reading the up number first. Always: x first (across), y second (up or down). Alphabetical order helps: x comes before y.'
			},
			changes: ['+ point (2, 3)', '+ its walking arrows'],
			metrics: { x: 2, y: 3, quad: '?' },
			predict: {
				question: 'Are (2, 3) and (3, 2) the same point?',
				choices: [
					{ text: 'Yes, same numbers', hint: 'Walk them both. How far across is each one?' },
					{ text: 'No, they are different points', correct: true },
					{
						text: 'Only if the grid is square',
						hint: 'The grid’s shape doesn’t change which number means across.'
					}
				]
			},
			scene: {
				entities: {
					...plane(),
					...walk('w', 3, 2),
					p: point(F, 3, 2, { tone: 'given', label: '(3, 2)' }),
					q: text(600, 200, '(2, 3)  =  (3, 2) ?', { size: 26, tone: 'unknown' })
				}
			},
			live: ({ revealed }) =>
				revealed
					? {
							scene: {
								entities: {
									...plane(),
									...walk('w', 3, 2),
									p: point(F, 3, 2, { tone: 'given', label: '(3, 2)', labelPos: 'se' }),
									...walk('v', 2, 3),
									p2: point(F, 2, 3, { tone: 'blue', label: '(2, 3)', labelPos: 'nw' }),
									q: text(600, 200, '(2, 3)  ≠  (3, 2)', { size: 26, tone: 'result' })
								}
							}
						}
					: {}
		},
		{
			short: 'Below zero',
			chapter: 'explore',
			title: 'Left and down use negative numbers',
			body: [
				'The axes are number lines, so they already go below zero. A negative x means walk <b>left</b>. A negative y means walk <b>down</b>.',
				'Your treasure is at <b>(−3, 2)</b>: 3 left, then 2 up. Send your friend those two numbers, in that order, and they will dig in exactly the right place.'
			],
			changes: ['~ ✕ labelled (−3, 2)', '+ point (−2, −3)', '+ point (3, −2)'],
			metrics: { x: -3, y: 2, quad: '?' },
			interact: {
				kind: 'drag',
				handles: [
					{
						target: 'tp',
						label: 'the treasure',
						frame: F,
						x: { key: 'tx', min: -5, max: 5, step: 1, value: -3 },
						y: { key: 'ty', min: -5, max: 5, step: 1, value: 2 }
					}
				]
			},
			scene: { entities: {} },
			live: (v) => {
				const x = Number(v.tx);
				const y = Number(v.ty);
				return {
					scene: {
						entities: {
							...plane(),
							...walk('c', -2, -3),
							c: point(F, -2, -3, { tone: 'blue', label: '(−2, −3)', labelPos: 'sw' }),
							...walk('d', 3, -2),
							d: point(F, 3, -2, { tone: 'blue', label: '(3, −2)', labelPos: 'se' }),
							...walk('w', x, y),
							tp: point(F, x, y, {
								tone: 'result',
								r: 10,
								label: `✕ ${coords(x, y)}`,
								labelPos: treasureLabelPos(x, y)
							}),
							hint: text(640, 130, 'Drag the ✕ anywhere.', { size: 18, tone: 'muted', bold: false })
						}
					},
					metrics: { x, y, quad: '?' }
				};
			}
		},
		{
			short: 'Four rooms',
			chapter: 'explore',
			title: 'The axes cut the plane into four quadrants',
			body: [
				'The two axes split the plane into four parts called <b>quadrants</b>. They are numbered I, II, III, IV, going anticlockwise from the top right.',
				'You can tell the quadrant from the signs alone. In quadrant II, x is negative and y is positive, like the treasure at (−3, 2).'
			],
			changes: ['+ quadrant tints and labels', '+ signs table'],
			metrics: { x: -3, y: 2, quad: 'II' },
			scene: {
				entities: {
					...quadrantTint('q1', 0, 0, 'given'),
					...quadrantTint('q2', -5, 0, 'blue'),
					...quadrantTint('q3', -5, -5, 'teal'),
					...quadrantTint('q4', 0, -5, 'accent'),
					...plane(),
					n1: text(X(4), Y(4.2), 'I', { size: 26 }),
					n2: text(X(-4), Y(4.2), 'II', { size: 26 }),
					n3: text(X(-4), Y(-4.2), 'III', { size: 26 }),
					n4: text(X(4), Y(-4.2), 'IV', { size: 26 }),
					a: point(F, 3, 2, { tone: 'given' }),
					tp: point(F, -3, 2, { tone: 'result', label: '✕ (−3, 2)', labelPos: 'nw' }),
					c: point(F, -2, -3, { tone: 'blue' }),
					d: point(F, 3, -2, { tone: 'blue' }),
					signs: table(
						500,
						120,
						[
							['Quadrant', '$x$', '$y$'],
							['I', '+', '+'],
							['II', '−', '+'],
							['III', '−', '−'],
							['IV', '+', '−']
						],
						{ colW: [110, 70, 70] }
					)
				}
			}
		},
		{
			short: 'On the axes',
			chapter: 'insight',
			title: 'When one coordinate is 0',
			body: [
				'The point (0, 3) means 0 across, 3 up. It sits <b>on the y-axis</b>. The point (4, 0) sits on the x-axis.',
				'Points on an axis belong to no quadrant. And the origin is the point (0, 0), where everything starts.'
			],
			changes: ['+ point (0, 3)', '+ point (4, 0)', '− quadrant tints'],
			metrics: { x: 0, y: 3, quad: 'on the y-axis' },
			scene: {
				entities: {
					...plane(),
					...walk('e', 0, 3),
					e: point(F, 0, 3, { tone: 'given', label: '(0, 3)' }),
					...walk('f', 4, 0),
					f: point(F, 4, 0, { tone: 'blue', label: '(4, 0)', labelPos: 'nw' }),
					o: dot(X(0), Y(0), { r: 6, tone: 'ink', label: 'O (0, 0)', labelPos: 'below' }),
					how: panel(470, 150, 300, ['$(0, 3)$: 0 across, 3 up', '$(4, 0)$: 4 across, 0 up'], {
						title: 'On an axis'
					})
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Two crossing number lines make the <b>Cartesian plane</b>; they meet at the <b>origin</b> (0, 0).</li><li>A point is written <b>(x, y)</b>: across first, then up.</li><li>Negative x means left; negative y means down.</li><li>Swapping the numbers moves the point: (2, 3) ≠ (3, 2).</li><li>The axes split the plane into four <b>quadrants</b>, I to IV, anticlockwise.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: if two friends stand at two points, where exactly is halfway between them?'
			},
			changes: ['− extra points', '+ rule text'],
			metrics: { x: -3, y: 2, quad: 'II' },
			scene: {
				entities: {
					...plane(),
					a: point(F, 3, 2, { tone: 'given', label: '(3, 2)', labelPos: 'se' }),
					p2: point(F, 2, 3, { tone: 'blue', label: '(2, 3)', labelPos: 'nw' }),
					tp: point(F, -3, 2, { tone: 'result', label: '✕ (−3, 2)', labelPos: 'nw' }),
					o: dot(X(0), Y(0), { r: 6, tone: 'ink', label: 'O (0, 0)', labelPos: 'below' }),
					rule: text(605, 200, '(x, y) = (across, up)', { size: 24 })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'In which quadrant is the point (−3, 5)?',
			choices: [{ text: 'I' }, { text: 'II', correct: true }, { text: 'III' }, { text: 'IV' }],
			explain:
				'Negative x means left and positive y means up: top left, which is quadrant II (counting anticlockwise from the top right).'
		},
		{
			kind: 'choice',
			question: 'A point lies on the y-axis. Which must be true?',
			choices: [
				{ text: 'Its y-coordinate is 0' },
				{ text: 'Its two coordinates are equal' },
				{ text: 'Its x-coordinate is 0', correct: true }
			],
			explain: 'On the y-axis you have not moved left or right at all, so x = 0, like (0, 4).'
		}
	]
};

export default lesson;
