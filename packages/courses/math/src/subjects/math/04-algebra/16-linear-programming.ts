import type { Entity } from '@dfs/engine';
import {
	axes,
	group,
	line,
	panel,
	point,
	polygon,
	region,
	segment,
	sx,
	sy,
	table,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/04-algebra/16-linear-programming.md
 * Step 5's point is kept inside the feasible region by `project`, which
 * picks the nearest whole-number plan that obeys every constraint; `live`
 * applies the same rule so keyboard nudges can't leave the region either.
 * Step 7's bold overlap is a segment clipped to the region by hand.
 */

type Entities = Record<string, Entity>;

/** Cakes x across 0–9, pies y up 0–7, 45 units per item. */
const F: Frame = { x: 60, y: 45, w: 405, h: 315, xmin: 0, xmax: 9, ymin: 0, ymax: 7 };

const CORNERS: [number, number][] = [
	[0, 0],
	[6, 0],
	[4, 2],
	[0, 4]
];
const profit = (x: number, y: number) => 30 * x + 40 * y;
const feasible = (x: number, y: number) => x >= 0 && y >= 0 && x + y <= 6 && x + 2 * y <= 8;

/** Every whole-number plan in the region. */
const PLANS: [number, number][] = [];
for (let x = 0; x <= 6; x++) for (let y = 0; y <= 4; y++) if (feasible(x, y)) PLANS.push([x, y]);

/** The feasible plan nearest to (x, y), in graph units. */
function nearestPlan(x: number, y: number): [number, number] {
	let best = PLANS[0]!;
	let d = Infinity;
	for (const p of PLANS) {
		const e = (p[0] - x) ** 2 + (p[1] - y) ** 2;
		if (e < d) [best, d] = [p, e];
	}
	return best;
}

const plane = () => ({ a1: axes(F, { xlabel: '$x$ (cakes)', ylabel: '$y$ (pies)' }) });

const feasiblePoly = (o = {}) => ({
	f1: polygon([0, 0, 6, 0, 4, 2, 0, 4], { frame: F, tone: 'result', fill: 0.35, width: 2, ...o })
});

const oven = () => line(F, -1, 6, { tone: 'blue', label: '$x + y = 6$', labelAt: 0.88 });
const flour = () => line(F, -0.5, 4, { tone: 'accent', label: '$x + 2y = 8$', labelAt: 0.85 });

/** Corner dots, optionally labelled with their profits. */
function corners(withProfit: boolean, glow = false): Entities {
	const pos: ('ne' | 'nw' | 'se' | 'sw')[] = ['ne', 'ne', 'ne', 'ne'];
	const out: Entities = {};
	CORNERS.forEach(([x, y], i) => {
		const best = x === 4 && y === 2;
		out[`k${i}`] = point(F, x, y, {
			tone: best && glow ? 'result' : 'ink',
			r: best && glow ? 11 : 7,
			label: withProfit ? `(${x}, ${y}): ₹${profit(x, y)}` : `(${x}, ${y})`,
			labelPos: pos[i]
		});
	});
	return out;
}

/** Part of the line 30x + 40y = P inside the region, in scene units (or null). */
function overlap(P: number): [number, number, number, number] | null {
	const f = (p: [number, number]) => profit(p[0], p[1]) - P;
	const hits: [number, number][] = [];
	for (let i = 0; i < CORNERS.length; i++) {
		const p = CORNERS[i]!;
		const q = CORNERS[(i + 1) % CORNERS.length]!;
		const fp = f(p);
		const fq = f(q);
		if (fp === 0) hits.push(p);
		if (fp * fq < 0) {
			const t = fp / (fp - fq);
			hits.push([p[0] + t * (q[0] - p[0]), p[1] + t * (q[1] - p[1])]);
		}
	}
	if (hits.length < 2) return null;
	hits.sort((a, b) => a[0] - b[0]);
	const a = hits[0]!;
	const b = hits[hits.length - 1]!;
	if (Math.hypot(a[0] - b[0], a[1] - b[1]) < 1e-9) return null;
	return [sx(F, a[0]), sy(F, a[1]), sx(F, b[0]), sy(F, b[1])];
}

const lesson: LessonInput = {
	id: 'linear-programming',
	title: 'Linear programming: best corner wins',
	summary:
		'Shade every plan you can afford, then slide a profit line to see why the best plan sits at a corner.',
	minutes: 10,
	level: 'intermediate',
	version: 1,
	requires: ['linear-inequalities', 'simultaneous-equations'],
	metrics: [
		{ key: 'cakes', label: 'Cakes' },
		{ key: 'pies', label: 'Pies' },
		{ key: 'profit', label: 'Profit' }
	],
	goals: [
		{ text: 'Turn limits into inequalities called constraints', step: 2 },
		{ text: 'The feasible region is the overlap of all the constraints', step: 4 },
		{
			text: 'The best value of a straight-line objective is at a corner, and why',
			step: 7
		},
		{ text: 'Solve by checking every corner', step: 8 }
	],
	steps: [
		{
			short: 'The question',
			chapter: 'problem',
			title: 'How many cakes and pies should the bakery make?',
			body: [
				'A bakery makes cakes and pies each day. The oven has room for 6 items. There are 8 kg of flour: a cake uses 1 kg, a pie uses 2 kg.',
				'Each cake earns ₹30 profit and each pie ₹40. <b>How many of each should it bake to earn the most?</b>'
			],
			changes: ['+ cake and pie', '+ limit cards', '+ question'],
			metrics: { cakes: '?', pies: '?', profit: '?' },
			scene: {
				entities: {
					cake: group(130, 120, 120, 90, {
						style: 'box',
						tone: 'accent',
						filled: true,
						label: '₹30 profit',
						labelPos: 'bottom'
					}),
					ct: text(130, 120, 'cake', { size: 22, tone: 'accent' }),
					pie: group(300, 120, 120, 90, {
						style: 'box',
						tone: 'teal',
						filled: true,
						label: '₹40 profit',
						labelPos: 'bottom'
					}),
					pt: text(300, 120, 'pie', { size: 22, tone: 'teal' }),
					c1: panel(440, 70, 330, ['Oven: 6 slots (1 per item)'], { size: 17 }),
					c2: panel(440, 150, 330, ['Flour: 8 kg (cake 1 kg, pie 2 kg)'], { size: 17 }),
					q: text(400, 320, 'Cakes = ?, Pies = ?, Profit = ?', {
						size: 28,
						tone: 'unknown',
						w: 560
					})
				}
			}
		},
		{
			short: 'Constraints',
			chapter: 'explore',
			title: 'Write each limit as an inequality',
			body: [
				'Let $x$ be the number of cakes and $y$ the number of pies. Each limit becomes an inequality, called a <b>constraint</b>.',
				'Oven: $x + y \\le 6$. Flour: $x + 2y \\le 8$. And you cannot bake a negative number of anything: $x \\ge 0$ and $y \\ge 0$.'
			],
			changes: ['+ panel p1', '+ arrows to cards'],
			metrics: { cakes: '$x$', pies: '$y$', profit: '?' },
			scene: {
				entities: {
					p1: panel(
						30,
						80,
						400,
						[
							'Let $x$ = cakes, $y$ = pies',
							'Oven: $x + y \\le 6$',
							'Flour: $x + 2y \\le 8$',
							'Can’t bake negatives: $x \\ge 0$, $y \\ge 0$'
						],
						{ size: 17 }
					),
					c1: panel(500, 90, 270, ['Oven: 6 slots (1 per item)'], { size: 15 }),
					c2: panel(500, 200, 270, ['Flour: 8 kg (cake 1 kg, pie 2 kg)'], { size: 15 }),
					a1: segment(330, 141, 494, 117, { tone: 'muted', width: 1.5, arrow: 'end' }),
					a2: segment(330, 175, 494, 227, { tone: 'muted', width: 1.5, arrow: 'end' })
				}
			}
		},
		{
			short: 'First region',
			chapter: 'explore',
			title: 'Shade the oven limit',
			body: [
				'Draw $x + y = 6$. It passes through $(6, 0)$ and $(0, 6)$. Test $(0, 0)$: $0 \\le 6$ is true, so shade that side.',
				'Every point in the blue triangle <b>fits in the oven</b>.'
			],
			changes: ['~ cards shrink to a sidebar', '+ axes', '+ oven line', '+ blue region'],
			metrics: { cakes: '–', pies: '–', profit: '–' },
			scene: {
				entities: {
					r1: region(F, 1, 1, 6, { tone: 'blue', opacity: 0.2 }),
					...plane(),
					l1: oven(),
					o: point(F, 0, 0, { tone: 'result', label: '$0 \\le 6$ ✓', labelPos: 'ne' }),
					c: panel(520, 90, 250, ['Oven: $x + y \\le 6$', 'Flour: $x + 2y \\le 8$'], {
						size: 16,
						highlight: 0
					})
				}
			}
		},
		{
			short: 'Overlap',
			chapter: 'explore',
			title: 'Add the flour limit',
			body: [
				'Now draw $x + 2y = 8$, through $(8, 0)$ and $(0, 4)$, and shade its allowed side. The green part obeys <b>both</b> limits.',
				'This is the <b>feasible region</b>: every point in it is a plan you can actually bake. Its corners are $(0, 0)$, $(6, 0)$, $(4, 2)$ and $(0, 4)$.'
			],
			callout: {
				kind: 'tip',
				text: 'The corner $(4, 2)$ is where the two lines cross. Check: $4 + 2 = 6$ ✓ and $4 + 2 \\times 2 = 8$ ✓.'
			},
			changes: ['+ flour line', '+ yellow region', '+ green feasible polygon', '+ corner dots'],
			metrics: { cakes: '–', pies: '–', profit: '–' },
			scene: {
				entities: {
					r1: region(F, 1, 1, 6, { tone: 'blue', opacity: 0.15 }),
					r2: region(F, 1, 2, 8, { tone: 'given', opacity: 0.2 }),
					...feasiblePoly(),
					...plane(),
					l1: oven(),
					l2: flour(),
					...corners(false),
					c: panel(520, 90, 250, ['Oven: $x + y \\le 6$', 'Flour: $x + 2y \\le 8$'], {
						size: 16
					}),
					fr: text(645, 220, 'feasible region', { size: 20, tone: 'result' })
				}
			}
		},
		{
			short: 'Profit',
			chapter: 'explore',
			title: 'Every plan has a profit',
			body: [
				'The profit of a plan is $P = 30x + 40y$ rupees. The thing we want to make as big as possible is called the <b>objective</b>.',
				'Drag the point around the green region. 2 cakes and 2 pies earn ₹140. 5 cakes and 1 pie earn ₹190. Can you do better?'
			],
			changes: ['− yellow and blue shading (green stays)', '+ objective', '+ draggable point'],
			metrics: { cakes: 5, pies: 1, profit: 190 },
			interact: {
				kind: 'drag',
				handles: [
					{
						target: 'P',
						label: 'the plan',
						frame: F,
						x: { key: 'cx', min: 0, max: 6, step: 1, value: 5 },
						y: { key: 'cy', min: 0, max: 4, step: 1, value: 1 },
						project: ({ x, y }) => {
							const gx = F.xmin + ((x - F.x) / F.w) * (F.xmax - F.xmin);
							const gy = F.ymin + ((F.y + F.h - y) / F.h) * (F.ymax - F.ymin);
							const [px, py] = nearestPlan(gx, gy);
							return { cx: px, cy: py };
						}
					}
				]
			},
			scene: { entities: {} },
			live: (v) => {
				const [x, y] = nearestPlan(Number(v.cx), Number(v.cy));
				const P = profit(x, y);
				return {
					scene: {
						entities: {
							...feasiblePoly(),
							...plane(),
							l1: oven(),
							l2: flour(),
							obj: text(625, 100, 'Profit $P = 30x + 40y$', { size: 22, w: 300 }),
							now: text(625, 180, `$30 \\times ${x} + 40 \\times ${y} = ${P}$`, {
								size: 20,
								tone: 'result',
								w: 300
							}),
							hint: text(625, 250, 'Drag the point.', { size: 17, tone: 'muted', bold: false }),
							P: point(F, x, y, {
								tone: 'unknown',
								r: 10,
								label: `₹${P}`,
								labelPos: x >= 5 ? 'nw' : 'ne'
							})
						}
					},
					metrics: { cakes: x, pies: y, profit: P }
				};
			}
		},
		{
			short: 'Where is the best?',
			chapter: 'predict',
			title: 'Where will the best plan be?',
			body: [
				'Think about where the most profitable plan must be. In the middle, along an edge, or at a corner?',
				'Make your choice, then watch the next step.'
			],
			changes: ['− draggable point', '+ three highlighted zones'],
			metrics: { cakes: '?', pies: '?', profit: '?' },
			predict: {
				question: 'Where is the most profitable plan?',
				choices: [
					{
						text: 'In the middle of the region',
						hint: 'From the middle, you could always add one more pie and earn more.'
					},
					{
						text: 'Somewhere along an edge',
						hint: 'Along an edge, profit usually rises in one direction until the edge ends at a corner.'
					},
					{ text: 'At a corner', correct: true }
				]
			},
			scene: {
				entities: {
					...feasiblePoly(),
					...plane(),
					z1: group(sx(F, 2), sy(F, 1.5), 70, 70, {
						tone: 'accent',
						dashed: true,
						label: 'middle',
						labelPos: 'top'
					}),
					z2: group(sx(F, 5), sy(F, 1), 60, 60, {
						tone: 'accent',
						dashed: true,
						label: 'edge',
						labelPos: 'top'
					}),
					z3: group(sx(F, 0), sy(F, 4), 50, 50, {
						tone: 'accent',
						dashed: true,
						label: 'corner',
						labelPos: 'top'
					})
				}
			}
		},
		{
			short: 'Slide the line',
			chapter: 'prove',
			title: 'Push the line until it is about to leave',
			body: [
				'All plans with the same profit lie on one straight line. For ₹120: $30x + 40y = 120$, through $(4, 0)$ and $(0, 3)$. A bigger profit gives a <b>parallel line further out</b>.',
				'Slide it outward. While some of the green region lies beyond the line, a better plan exists. The last point it touches is a <b>corner</b>: $(4, 2)$, with $P = 200$.'
			],
			callout: {
				kind: 'insight',
				text: 'A straight line sliding across a shape with straight edges always leaves it at a corner. If the line is parallel to an edge, it leaves along that whole edge, and both corners tie.'
			},
			changes: ['− zones', '+ profit line', '+ slider P'],
			metrics: { cakes: '–', pies: '–', profit: 120 },
			interact: {
				kind: 'slider',
				controls: [{ key: 'P', label: '$P$ (₹)', min: 0, max: 240, step: 10, value: 120 }]
			},
			scene: { entities: {} },
			live: (v) => {
				const P = Number(v.P);
				const seg = overlap(P);
				const touch = P === 200;
				const out: Entities = {
					...feasiblePoly(),
					...plane(),
					L: line(F, -0.75, P / 40, { tone: 'accent', dashed: true, width: 2.5 }),
					eq: text(625, 100, `$30x + 40y = ${P}$`, { size: 22, w: 300 }),
					say: text(
						625,
						170,
						P > 200
							? 'misses the region'
							: touch
								? 'touches only at $(4, 2)$'
								: 'better plans lie beyond',
						{ size: 18, tone: P > 200 ? 'error' : touch ? 'result' : 'muted', w: 300 }
					),
					best: point(F, 4, 2, { tone: touch ? 'result' : 'ink', r: touch ? 12 : 7 })
				};
				if (seg) out.bold = segment(seg[0], seg[1], seg[2], seg[3], { tone: 'accent', width: 6 });
				return {
					scene: { entities: out },
					metrics: touch ? { cakes: 4, pies: 2, profit: 200 } : { cakes: '–', pies: '–', profit: P }
				};
			}
		},
		{
			short: 'Check every corner',
			chapter: 'technique',
			title: 'The corner method',
			body: [
				'So you only need the corners. Work out the profit at each one and pick the biggest: <b>4 cakes and 2 pies</b>, profit ₹200.',
				'Notice that filling the oven with 6 cakes earns only ₹180, and using all the flour on 4 pies earns only ₹160.'
			],
			callout: {
				kind: 'warn',
				text: 'Do not guess the “biggest-looking” corner, and do not stop after one or two. Work out the objective at every corner and compare.'
			},
			changes: ['− profit line', '+ table t1', '+ profit labels at corners'],
			metrics: { cakes: 4, pies: 2, profit: 200 },
			scene: {
				entities: {
					...feasiblePoly(),
					...plane(),
					...corners(true, true),
					t1: table(
						530,
						90,
						[
							['Corner', '$30x + 40y$'],
							['$(0, 0)$', '0'],
							['$(6, 0)$', '180'],
							['$(4, 2)$', '200'],
							['$(0, 4)$', '160']
						],
						{ colW: [100, 130], highlightRow: 3, tone: 'result' }
					)
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Write each limit as a <b>constraint</b> (an inequality), including $x \\ge 0$, $y \\ge 0$.</li><li>The <b>feasible region</b> is where all constraints overlap.</li><li>The objective is a straight-line formula; equal-profit lines are parallel.</li><li>The best value is always at a <b>corner</b>. Check them all.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: you have finished the algebra module. Functions and graphs build on everything here.'
			},
			changes: ['~ summary view'],
			metrics: { cakes: 4, pies: 2, profit: 200 },
			scene: {
				entities: {
					...feasiblePoly(),
					...plane(),
					L: line(F, -0.75, 5, {
						tone: 'accent',
						dashed: true,
						width: 2.5,
						label: '$P = 200$',
						labelAt: 0.4
					}),
					...corners(true, true)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'Profit is $P = 3x + 2y$. The corners of the feasible region are $(0, 0)$, $(4, 0)$, $(3, 2)$ and $(0, 4)$. What is the greatest profit?',
			answer: 13,
			explain: 'Check every corner: 0, 12, $9 + 4 = 13$ and 8. The best is 13, at $(3, 2)$.'
		},
		{
			kind: 'choice',
			question: 'Which constraint says “at most 10 cakes and pies in total”?',
			choices: [
				{ text: '$x + y \\ge 10$' },
				{ text: '$x + y < 10$' },
				{ text: '$x + y \\le 10$', correct: true }
			],
			explain: '“At most 10” allows 10 itself and anything smaller: $\\le$.'
		}
	]
};

export default lesson;
