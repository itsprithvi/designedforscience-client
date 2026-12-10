import type { Entity } from '@dfs/engine';
import {
	at,
	axes,
	balance,
	counter,
	dot,
	group,
	interval,
	jump,
	line,
	numberLine,
	panel,
	point,
	region,
	segment,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/04-algebra/10-linear-inequalities.md
 * The balance can't show "≤", so its own =/≠ sign is hidden and a "≤" text
 * sits between the pans. Dots d2/d5 keep their ids so they reflect in step 5.
 */

type Entities = Record<string, Entity>;

const L1 = { x: 80, y: 250, width: 640, min: 0, max: 10, step: 1 };
const L2 = { x: 120, y: 210, width: 560, min: -6, max: 6, step: 1 };
const L3 = { x: 100, y: 320, width: 600, min: -8, max: 2, step: 1 };

/** The plane for steps 7–8. */
const F: Frame = { x: 70, y: 50, w: 360, h: 360, xmin: -2, xmax: 6, ymin: -2, ymax: 6 };
/** Smaller plane for the recap. */
const G: Frame = { x: 450, y: 70, w: 300, h: 300, xmin: -2, xmax: 6, ymin: -2, ymax: 6 };

const plane = (f: Frame) => ({ a1: axes(f, { xlabel: '$x$', ylabel: '$y$' }) });

/** Whole-number dots 0…n on a number line. */
function wholeDots(l: typeof L1, n: number, tone: 'result' = 'result'): Entities {
	const out: Entities = {};
	for (let i = 0; i <= n; i++) out[`w${i}`] = dot(at(l, i), l.y, { r: 7, tone });
	return out;
}

/** Shaded ray from `v` to one end of the line, with an arrow beyond it. */
function ray(l: typeof L1, v: number, dir: 'left' | 'right', closed: boolean, id = 'iv'): Entities {
	const x = at(l, v);
	const endX = dir === 'left' ? l.x : l.x + l.width;
	const tip = dir === 'left' ? l.x - 18 : l.x + l.width + 18;
	const kind = closed ? 'closed' : 'open';
	return {
		[id]:
			dir === 'left'
				? interval(endX, x, l.y, { end: kind })
				: interval(x, endX, l.y, { start: kind }),
		[`${id}a`]: segment(endX, l.y, tip, l.y, { tone: 'result', width: 6, arrow: 'end' })
	};
}

const CASES: Record<string, { label: string; dir: 'left' | 'right'; closed: boolean }> = {
	lt: { label: '$x < 7$', dir: 'left', closed: false },
	le: { label: '$x \\le 7$', dir: 'left', closed: true },
	gt: { label: '$x > 7$', dir: 'right', closed: false },
	ge: { label: '$x \\ge 7$', dir: 'right', closed: true }
};

const dash = { pens: '–', cost: '–', ok: '–' };

const lesson: LessonInput = {
	id: 'linear-inequalities',
	title: 'Inequalities on a line and in the plane',
	summary:
		'When the answer is a whole range of numbers, shade it, and learn why a negative flips the sign.',
	minutes: 10,
	level: 'intermediate',
	version: 1,
	requires: ['solving-linear-equations', 'equation-of-a-line'],
	metrics: [
		{ key: 'pens', label: 'Pens' },
		{ key: 'cost', label: 'Cost' },
		{ key: 'ok', label: 'Allowed?' }
	],
	goals: [
		{ text: 'Read and draw $<$, $>$, $\\le$, $\\ge$ on a number line', step: 2 },
		{ text: 'Solve an inequality with the balancing moves', step: 3 },
		{ text: 'Multiplying or dividing by a negative flips the sign, and why', step: 5 },
		{ text: 'Shade the region of the plane that satisfies an inequality', step: 8 }
	],
	steps: [
		{
			short: 'The question',
			chapter: 'problem',
			title: 'How many pens can you buy with ₹100?',
			body: [
				'You have ₹100. You must buy one notebook for ₹30. Pens cost ₹10 each. Let $p$ be the number of pens.',
				'The total $30 + 10p$ must be <b>at most</b> 100. How many pens could you buy?'
			],
			changes: ['+ wallet', '+ notebook', '+ pens', '+ question'],
			metrics: { pens: '?', cost: '?', ok: '?' },
			scene: {
				entities: {
					wallet: counter(120, 190, { style: 'coin', r: 56, text: '₹100', tone: 'given' }),
					wl: text(120, 275, 'wallet', { size: 16, tone: 'muted', bold: false }),
					book: group(270, 190, 90, 120, {
						style: 'box',
						tone: 'blue',
						filled: true,
						label: 'notebook',
						labelPos: 'bottom'
					}),
					bp: text(270, 190, '₹30', { size: 22, tone: 'blue' }),
					...Object.fromEntries(
						Array.from({ length: 8 }, (_, i) => [
							`pen${i}`,
							segment(400 + i * 50, 140, 400 + i * 50, 230, { tone: 'accent', width: 8 })
						])
					),
					...Object.fromEntries(
						Array.from({ length: 8 }, (_, i) => [
							`pt${i}`,
							text(400 + i * 50, 255, '₹10', { size: 14, bold: false, w: 44 })
						])
					),
					q: text(400, 360, '$30 + 10p \\le 100$, $p = ?$', { size: 30, tone: 'unknown', w: 420 })
				}
			}
		},
		{
			short: 'New symbols',
			chapter: 'explore',
			title: '$\\le$ means “less than or equal to”',
			body: [
				'You know $<$ (less than) and $>$ (greater than). Two more: $\\le$ means <b>less than or equal to</b>, and $\\ge$ means greater than or equal to.',
				'On a number line, an open dot means the end number is not included. A filled dot means it is. A statement using these signs is called an <b>inequality</b>.'
			],
			changes: ['− shop', '+ number line', '+ interval with toggle'],
			metrics: dash,
			interact: {
				kind: 'toggle',
				key: 'sign',
				label: 'Inequality',
				value: 'le',
				options: Object.entries(CASES).map(([value, c]) => ({ value, label: c.label }))
			},
			scene: { entities: {} },
			live: (v) => {
				const c = CASES[String(v.sign)] ?? CASES.le!;
				return {
					scene: {
						entities: {
							l1: numberLine(L1),
							...ray(L1, 7, c.dir, c.closed),
							eq: text(400, 120, c.label, { size: 36, tone: 'result' }),
							note: text(
								400,
								360,
								c.closed ? 'filled dot: 7 is included' : 'open dot: 7 is not included',
								{ size: 18, tone: 'muted', bold: false }
							)
						}
					},
					metrics: dash
				};
			}
		},
		{
			short: 'Solve it',
			chapter: 'technique',
			title: 'Balance moves work here too',
			body: [
				'Think of a balance that leans or sits level. Take 30 from both pans: it leans the same way. $10p \\le 70$.',
				'Share both sides into 10: $p \\le 7$. You can buy <b>0 to 7 pens</b>. Check 7: $30 + 70 = 100$ ✓. Check 8: $30 + 80 = 110$, too much.'
			],
			changes: ['+ tilted balance', '+ panel p1', '~ number line shows p ≤ 7'],
			metrics: { pens: 7, cost: 100, ok: 'yes' },
			scene: {
				entities: {
					b1: balance(220, 70, 2, 4, {
						w: 240,
						leftItems: 0,
						rightItems: 0,
						leftLabel: '$30 + 10p$',
						rightLabel: '100',
						sign: false
					}),
					le: text(220, 250, '$\\le$', { size: 30, tone: 'accent' }),
					p1: panel(470, 50, 290, ['$30 + 10p \\le 100$', '$10p \\le 70$', '$p \\le 7$'], {
						highlight: 2,
						size: 20
					}),
					l1: numberLine({ ...L1, y: 340 }),
					...wholeDots({ ...L1, y: 340 }, 7),
					pl: text(at(L1, 3.5), 300, '$p \\le 7$ (whole pens)', { size: 18, tone: 'result' })
				}
			}
		},
		{
			short: 'Times −1',
			chapter: 'predict',
			title: '$2 < 5$. What about $-2$ and $-5$?',
			body: [
				'We know $2 < 5$. Now multiply both sides by $-1$. You get $-2$ and $-5$.',
				'Which sign goes between them? Choose before the dots move.'
			],
			changes: ['− balance', '+ number line −6 to 6', '+ dots at 2 and 5'],
			metrics: dash,
			predict: {
				question: 'Which is true?',
				choices: [
					{
						text: '$-2 < -5$',
						hint: 'Look at the number line: which is further right, $-2$ or $-5$?'
					},
					{ text: '$-2 > -5$', correct: true },
					{ text: '$-2 = -5$', hint: 'They are different points on the line.' }
				]
			},
			scene: { entities: {} },
			live: ({ revealed }) => ({
				scene: {
					entities: {
						l2: numberLine(L2),
						d2: dot(at(L2, revealed ? -2 : 2), L2.y, {
							tone: 'blue',
							label: revealed ? '−2' : '2'
						}),
						d5: dot(at(L2, revealed ? -5 : 5), L2.y, {
							tone: 'accent',
							label: revealed ? '−5' : '5'
						}),
						t1: text(400, 70, '$2 < 5$', { size: 28 }),
						t2: text(
							400,
							330,
							revealed
								? '$\\times (-1)$ on both sides: $-2 > -5$'
								: '$\\times (-1)$ on both sides: $-2 \\;?\\; -5$',
							{ size: 24, tone: revealed ? 'result' : 'unknown', w: 520 }
						)
					}
				},
				metrics: dash
			})
		},
		{
			short: 'Why it flips',
			chapter: 'prove',
			title: 'A mirror at zero swaps left and right',
			body: [
				'Multiplying by $-1$ <b>reflects</b> every number across 0. The number that was on the left ends up on the right. So the order reverses: $-2 > -5$.',
				'Adding or subtracting slides both numbers the same way, so their order stays. Dividing by $-2$ is the same as halving and then multiplying by $-1$, so dividing by a negative reflects too.'
			],
			callout: {
				kind: 'warn',
				text: 'When you multiply or divide both sides by a negative number, flip the inequality sign. Adding or subtracting, even a negative number, never flips it.'
			},
			changes: ['+ mirror at 0', '~ dots reflect', '+ slide row'],
			metrics: dash,
			scene: {
				entities: {
					l2: numberLine({ ...L2, y: 180 }),
					mirror: segment(at(L2, 0), 70, at(L2, 0), 200, { dashed: true, tone: 'muted' }),
					j2: jump(at(L2, 2), at(L2, -2), 180, { height: 50, tone: 'blue', dashed: true }),
					j5: jump(at(L2, 5), at(L2, -5), 180, { height: 100, tone: 'accent', dashed: true }),
					d2: dot(at(L2, -2), 180, { tone: 'blue', label: '−2', labelPos: 'below' }),
					d5: dot(at(L2, -5), 180, { tone: 'accent', label: '−5', labelPos: 'below' }),
					t1: text(650, 60, '$-2 > -5$', { size: 26, tone: 'result' }),
					l4: numberLine({ x: 120, y: 380, width: 560, min: 0, max: 9, step: 1 }),
					s2: jump(
						at({ x: 120, width: 560, min: 0, max: 9 }, 2),
						at({ x: 120, width: 560, min: 0, max: 9 }, 5),
						380,
						{
							height: 40,
							tone: 'blue'
						}
					),
					s5: jump(
						at({ x: 120, width: 560, min: 0, max: 9 }, 5),
						at({ x: 120, width: 560, min: 0, max: 9 }, 8),
						380,
						{
							height: 40,
							tone: 'accent'
						}
					),
					t3: text(400, 290, '$+3$: $2 < 5$ becomes $5 < 8$, order kept', { size: 20, w: 480 })
				}
			}
		},
		{
			short: 'Use it',
			chapter: 'technique',
			title: 'Solve $4 - 2x > 10$',
			body: [
				'Take 4 from both sides: $-2x > 6$. Halve both sides: $-x > 3$. Now multiply both sides by $-1$. That reflects across 0, so <b>flip the sign</b>: $x < -3$.',
				'Test it. $x = -4$ gives $4 + 8 = 12$, and $12 > 10$ ✓. $x = 0$ gives $4$, which is not more than 10 ✗.'
			],
			changes: ['− mirror', '+ panel p2', '+ number line l3 with interval', '+ test markers'],
			metrics: dash,
			scene: {
				entities: {
					p2: panel(
						30,
						30,
						420,
						[
							'$4 - 2x > 10$',
							'$-2x > 6$ (take 4 from both)',
							'$-x > 3$ (halve both)',
							'$x < -3$ (multiply both by $-1$: flip!)'
						],
						{ highlight: 3, size: 17 }
					),
					t1: text(620, 80, '$x = -4$: $4 + 8 = 12 > 10$ ✓', { size: 17, tone: 'result', w: 300 }),
					t2: text(620, 140, '$x = 0$: $4 > 10$ ✗', { size: 17, tone: 'error', w: 300 }),
					l3: numberLine(L3),
					...ray(L3, -3, 'left', false),
					m1: dot(at(L3, -4), L3.y - 40, { r: 7, tone: 'result', label: '✓' }),
					m2: dot(at(L3, 0), L3.y - 40, { r: 7, tone: 'error', label: '✗' })
				}
			}
		},
		{
			short: 'Two variables',
			chapter: 'explore',
			title: '$x + y \\le 4$ is a whole region',
			body: [
				'With two variables, each answer is a pair $(x, y)$: a point on the plane. Points on the line $x + y = 4$ make the two sides equal.',
				'Drag the point. Every point on one side of the line is green. The line <b>splits the plane into two halves</b>.'
			],
			changes: ['− number lines', '+ axes', '+ boundary line', '+ draggable point'],
			metrics: { pens: '–', cost: '–', ok: '?' },
			interact: {
				kind: 'drag',
				handles: [
					{
						target: 'P',
						label: 'point P',
						frame: F,
						x: { key: 'px', min: -2, max: 6, step: 1, value: 1 },
						y: { key: 'py', min: -2, max: 6, step: 1, value: 1 }
					}
				]
			},
			scene: { entities: {} },
			live: (v) => {
				const x = Number(v.px);
				const y = Number(v.py);
				const s = x + y;
				const good = s <= 4;
				return {
					scene: {
						entities: {
							...plane(F),
							b: line(F, -1, 4, { label: '$x + y = 4$', labelAt: 0.1, tone: 'blue' }),
							P: point(F, x, y, {
								tone: good ? 'result' : 'error',
								r: 10,
								label: `$x + y = ${s < 0 ? '-' + -s : s}$`,
								labelPos: x > 3 ? 'nw' : 'ne'
							}),
							verdict: text(610, 200, good ? `$${s} \\le 4$ ✓` : `$${s} > 4$ ✗`, {
								size: 28,
								tone: good ? 'result' : 'error'
							}),
							hint: text(610, 120, 'Drag the point.', { size: 18, tone: 'muted', bold: false })
						}
					},
					metrics: { pens: '–', cost: '–', ok: good ? 'yes' : 'no' }
				};
			}
		},
		{
			short: 'Shade a side',
			chapter: 'technique',
			title: 'Test one point, then shade',
			body: [
				'To find the right half, <b>test one point</b> not on the line. $(0, 0)$ is handy: $0 + 0 = 0 \\le 4$ ✓, so shade the side containing $(0, 0)$.',
				'For $\\le$ or $\\ge$, draw the boundary solid (it counts). For $<$ or $>$, draw it dashed (it does not). For $y > x + 1$, $(0, 0)$ fails, so shade the other side.'
			],
			changes: ['+ test point', '+ shaded region', '+ toggle to y > x + 1'],
			metrics: { pens: '–', cost: '–', ok: 'yes' },
			interact: {
				kind: 'toggle',
				key: 'ineq',
				label: 'Inequality',
				value: 'le',
				options: [
					{ value: 'le', label: '$x + y \\le 4$' },
					{ value: 'gt', label: '$y > x + 1$' }
				]
			},
			scene: { entities: {} },
			live: (v) => {
				const le = String(v.ineq) !== 'gt';
				return {
					scene: {
						entities: {
							r1: le
								? region(F, 1, 1, 4, { label: '$x + y \\le 4$' })
								: region(F, -1, 1, 1, { greater: true, strict: true, label: '$y > x + 1$' }),
							...plane(F),
							o: point(F, 0, 0, { tone: le ? 'result' : 'error', label: '(0, 0)', labelPos: 'se' }),
							check: panel(
								480,
								150,
								290,
								le
									? ['Test $(0, 0)$:', '$0 + 0 = 0 \\le 4$ ✓', 'shade the side with $(0, 0)$']
									: ['Test $(0, 0)$:', '$0 > 1$ ✗', 'shade the other side'],
								{ size: 17, highlight: 1 }
							),
							rule: text(625, 340, le ? 'solid line: it counts' : 'dashed line: it does not', {
								size: 16,
								tone: 'muted',
								bold: false
							})
						}
					},
					metrics: { pens: '–', cost: '–', ok: 'yes' }
				};
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>$<$, $>$, $\\le$, $\\ge$ describe ranges; open dot = not included, filled = included.</li><li>Solve with the balancing moves.</li><li><b>Multiply or divide by a negative: flip the sign.</b> It is a reflection across 0.</li><li>In the plane: draw the boundary line, test a point, shade the true side.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: several inequalities at once, and how to find the best point in the region they share.'
			},
			changes: ['~ summary view'],
			metrics: { pens: 7, cost: 100, ok: 'yes' },
			scene: {
				entities: {
					l1: numberLine({ x: 40, y: 230, width: 340, min: 0, max: 10, step: 1 }),
					...wholeDots({ x: 40, y: 230, width: 340, min: 0, max: 10, step: 1 }, 7),
					pl: text(210, 180, '$p \\le 7$', { size: 22, tone: 'result' }),
					r1: region(G, 1, 1, 4, { label: '$x + y \\le 4$' }),
					...plane(G)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Solve $-3x \\le 12$.',
			choices: [
				{ text: '$x \\le -4$' },
				{ text: '$x \\ge -4$', correct: true },
				{ text: '$x \\ge 4$' }
			],
			explain: 'Divide both sides by −3, and because it is negative, flip the sign: $x \\ge -4$.'
		},
		{
			kind: 'number',
			question: 'Pens cost ₹12 each. What is the largest number of pens you can buy with ₹100?',
			answer: 8,
			unit: 'pens',
			explain: '$12n \\le 100$ gives $n \\le 8.33\\ldots$, and you can only buy whole pens, so 8.'
		},
		{
			kind: 'choice',
			question: 'Is the point $(1, 2)$ in the region $x + y \\le 4$?',
			choices: [
				{ text: 'No, because $2 > 1$' },
				{ text: 'Yes, because $1 + 2 = 3 \\le 4$', correct: true },
				{ text: 'Only points on the line count' }
			],
			explain: 'Test the point in the inequality: $3 \\le 4$ is true, so it is on the shaded side.'
		}
	]
};

export default lesson;
