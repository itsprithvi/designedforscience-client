import type { Entity } from '@dfs/engine';
import {
	axes,
	circle,
	line,
	machine,
	plot,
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
 * Storyboard: curriculum/05-functions-and-graphs/06-graph-transformations.md
 * The zigzag f keeps ids f/A–D, the transformed copy g/A2–D2, so changes
 * tween. Step 1's hovering ghost is shown as the rule label with a
 * two-headed arrow (a ghost drawn on top of f would hide it).
 */

type Entities = Record<string, Entity>;
type Pt = [number, number];
type Move = (p: Pt) => Pt;

/** x −6…6, y −4…7 at 34 units per step (equal scale). */
const F: Frame = { x: 50, y: 40, w: 408, h: 374, xmin: -6, xmax: 6, ymin: -4, ymax: 7 };
/** Smaller copy for step 5, under the machines. */
const F5: Frame = { ...F, y: 150, w: 300, h: 275 };

const CORNERS: Pt[] = [
	[-2, 0],
	[0, 2],
	[1, 1],
	[3, 3]
];
const NAMES = ['A', 'B', 'C', 'D'];

const num = (v: number) => {
	const r = Math.round(v * 100) / 100;
	return r < 0 ? `−${-r}` : String(r);
};
const pt = (p: Pt) => `(${num(p[0])}, ${num(p[1])})`;

const ax = (fr: Frame = F) => axes(fr, { xlabel: '$x$', ylabel: '$y$' });

/** The original zigzag with labelled corners. */
function zigzag(fr: Frame = F, ghost = false, labels = true): Entities {
	const out: Entities = {
		f: plot(fr, CORNERS.flat(), {
			tone: ghost ? 'muted' : 'given',
			width: ghost ? 2 : 3,
			dashed: ghost
		})
	};
	CORNERS.forEach((p, i) => {
		out[NAMES[i]!] = point(fr, p[0], p[1], {
			tone: ghost ? 'muted' : 'given',
			r: 6,
			label: labels ? NAMES[i] : undefined,
			// C is the valley: label it underneath, clear of B.
			labelPos: i === 2 ? 'se' : 'nw'
		});
	});
	return out;
}

type LabelPos = 'ne' | 'nw' | 'se' | 'sw' | 's' | 'n';

/** Copy labels: above a peak, below a valley, away from the original's labels. */
function copyLabelPos(pts: Pt[], i: number): 'ne' | 'se' {
	if (i === 0 || i === pts.length - 1) return 'se';
	const y = pts[i]![1];
	const peak = y > pts[i - 1]![1] && y > pts[i + 1]![1];
	return peak ? 'ne' : 'se';
}

/**
 * The preferred label corner for copy corner i, unless that label would sit
 * on another corner (original or copy, with its grab ring); then the first
 * place that is clear. 's' / 'n' are straight below / above, a little further out.
 */
function clearLabelPos(fr: Frame, pts: Pt[], i: number): LabelPos {
	const first = copyLabelPos(pts, i);
	const order: LabelPos[] = [first, first === 'ne' ? 'nw' : 'sw', 'ne', 'nw', 'se', 'sw', 's', 'n'];
	const x = sx(fr, pts[i]![0]);
	const y = sy(fr, pts[i]![1]);
	const others = [...CORNERS, ...pts.filter((_, j) => j !== i)]
		.map((p) => [sx(fr, p[0]), sy(fr, p[1])] as const)
		.filter(([ox, oy]) => Math.hypot(ox - x, oy - y) > 1);
	const clear = (pos: LabelPos) => {
		// Label box, about 22 × 22: 12 across and 18 up or down for a corner, 30 straight out otherwise.
		const x0 = pos.length === 1 ? x - 11 : pos.endsWith('e') ? x + 12 : x - 34;
		const yc = pos.startsWith('n')
			? y - (pos.length === 1 ? 30 : 18)
			: y + (pos.length === 1 ? 30 : 18);
		return others.every(([ox, oy]) => {
			const w = Math.max(0, Math.min(x0 + 22, ox + 18) - Math.max(x0, ox - 18));
			const h = Math.max(0, Math.min(yc + 11, oy + 18) - Math.max(yc - 11, oy - 18));
			return w * h < 60;
		});
	};
	return order.find(clear) ?? first;
}

/** The transformed copy with corners A′…D′ and arrows from each original corner. */
function copy(move: Move, fr: Frame = F, arrows = true): Entities {
	const pts = CORNERS.map(move);
	const out: Entities = { g: plot(fr, pts.flat(), { tone: 'result' }) };
	pts.forEach((p, i) => {
		const pos = clearLabelPos(fr, pts, i);
		if (pos === 's' || pos === 'n') {
			out[`${NAMES[i]}2`] = point(fr, p[0], p[1], { tone: 'result', r: 6 });
			out[`${NAMES[i]}2L`] = text(
				sx(fr, p[0]),
				sy(fr, p[1]) + (pos === 's' ? 30 : -30),
				`${NAMES[i]}′`,
				{
					size: 16,
					tone: 'result'
				}
			);
		} else
			out[`${NAMES[i]}2`] = point(fr, p[0], p[1], {
				tone: 'result',
				r: 6,
				label: `${NAMES[i]}′`,
				labelPos: pos
			});
		const o = CORNERS[i]!;
		const d = Math.hypot(p[0] - o[0], p[1] - o[1]);
		if (arrows && d > 0.3) {
			// Stop the arrow just short of the new corner.
			const t = 1 - 0.25 / d;
			out[`arr${i}`] = segment(
				sx(fr, o[0]),
				sy(fr, o[1]),
				sx(fr, o[0] + (p[0] - o[0]) * t),
				sy(fr, o[1] + (p[1] - o[1]) * t),
				{ arrow: 'end', tone: 'accent', width: 2, dashed: true }
			);
		}
	});
	return out;
}

const ruleText = (rule: string, tone: 'result' | 'unknown' = 'result') =>
	text(625, 80, rule, { size: 30, tone });

const lesson: LessonInput = {
	id: 'graph-transformations',
	title: 'Shifting, stretching, reflecting',
	summary:
		'Drag sliders to move, stretch and flip any graph, and discover why changes inside the brackets work “backwards”.',
	minutes: 10,
	level: 'intermediate',
	version: 1,
	requires: ['other-graph-shapes'],
	metrics: [
		{ key: 'rule', label: 'Rule' },
		{ key: 'B', label: 'B' },
		{ key: 'move', label: 'Move' }
	],
	goals: [
		{ text: 'Move a graph up and down with $f(x) + k$', step: 3 },
		{ text: 'Explain why $f(x + h)$ moves the graph left by h', step: 5 },
		{ text: 'Stretch with $a f(x)$ and $f(ax)$, and reflect with $−f(x)$ and $f(−x)$', step: 9 }
	],
	steps: [
		{
			short: 'The question',
			chapter: 'problem',
			title: 'Where does $f(x + 2)$ go?',
			body: [
				'Meet the graph of a function f. We chose a lopsided zigzag so you can see every move.',
				'The graph of $y = f(x + 2)$ is the same shape, moved. Does it move 2 to the <b>right</b> or 2 to the <b>left</b>? Make a guess now.'
			],
			changes: ['+ axes', '+ zigzag f with points A, B, C, D', '+ ghost with ?'],
			metrics: { rule: 'y = f(x + 2)', B: '?', move: '?' },
			scene: {
				entities: {
					ax: ax(),
					...zigzag(),
					rule: ruleText('$y = f(x + 2)$ ?', 'unknown'),
					both: segment(545, 150, 705, 150, { arrow: 'both', tone: 'unknown', width: 3 }),
					lr: text(625, 190, 'left or right?', { size: 20, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Read the graph',
			chapter: 'explore',
			title: 'Know your starting graph',
			body: [
				'You can read f’s values straight off the graph. $f(−2) = 0$, $f(0) = 2$, $f(1) = 1$, $f(3) = 3$.',
				'We will follow the four corner points A, B, C, D through every change. If you know where they go, you know where the whole graph goes.'
			],
			changes: ['− ghost', '+ table of corner values'],
			metrics: { rule: 'y = f(x)', B: '(0, 2)', move: 'none' },
			scene: {
				entities: {
					ax: ax(),
					...zigzag(),
					t: table(
						505,
						90,
						[
							['point', '$x$', '$f(x)$'],
							...CORNERS.map((p, i) => [NAMES[i]!, num(p[0]), num(p[1])])
						],
						{ colW: [80, 80, 90] }
					)
				}
			}
		},
		{
			short: 'Add outside',
			chapter: 'explore',
			title: '$f(x) + k$ moves it up or down',
			body: [
				'$f(x) + k$ takes every output of f and adds k. Same inputs, every height raised by k. So the whole graph moves <b>up by k</b> (down if k is negative).',
				'At k = 2, B (0, 2) moves to B′ (0, 4). This one behaves the way you would expect.'
			],
			changes: ['+ slider k', '+ transformed copy with corner arrows'],
			metrics: { rule: 'y = f(x) + 2', B: '(0, 4)', move: 'up 2' },
			interact: {
				kind: 'slider',
				controls: [{ key: 'k', label: '$k$', min: -3, max: 3, step: 1, value: 2 }]
			},
			scene: { entities: {} },
			live: (v) => {
				const k = Number(v.k);
				const rule = k === 0 ? 'y = f(x)' : `y = f(x) ${k > 0 ? '+' : '−'} ${Math.abs(k)}`;
				return {
					scene: {
						entities: {
							ax: ax(),
							...zigzag(F, true, false),
							...copy(([x, y]) => [x, y + k]),
							rule: ruleText(`$${rule}$`)
						}
					},
					metrics: {
						rule,
						B: pt([0, 2 + k]),
						move: k > 0 ? `up ${k}` : k < 0 ? `down ${-k}` : 'none'
					}
				};
			}
		},
		{
			short: 'Add inside',
			chapter: 'predict',
			title: '$f(x + 2)$: left or right?',
			body: [
				'Now the 2 is <b>inside</b> the brackets, added to x before f sees it. Predict which way the graph moves.'
			],
			revealBody: [
				'It moves <b>2 to the left</b>. B was at (0, 2); now it is at (−2, 2). Most people expect it to go right. The next step shows why left is correct.'
			],
			changes: ['− slider', '~ copy moves to y = f(x + 2)', '+ leftward arrows'],
			metrics: { rule: 'y = f(x + 2)', B: '?', move: '?' },
			predict: {
				question: 'Where does $y = f(x + 2)$ go?',
				choices: [
					{ text: '2 to the right', hint: 'Which x now gives f(0)? Solve x + 2 = 0.' },
					{ text: '2 to the left', correct: true },
					{
						text: '2 up',
						hint: 'The 2 is inside the brackets, so it changes the input, not the output.'
					}
				]
			},
			scene: { entities: {} },
			live: ({ revealed }) =>
				revealed
					? {
							scene: {
								entities: {
									ax: ax(),
									...zigzag(F, true, false),
									...copy(([x, y]) => [x - 2, y]),
									rule: ruleText('$y = f(x + 2)$')
								}
							},
							metrics: { rule: 'y = f(x + 2)', B: '(−2, 2)', move: 'left 2' }
						}
					: {
							scene: {
								entities: {
									ax: ax(),
									...zigzag(),
									rule: ruleText('$y = f(x + 2)$', 'unknown')
								}
							}
						}
		},
		{
			short: 'Why left',
			chapter: 'derive',
			title: 'The input gets there early',
			body: [
				'In $y = f(x + 2)$, the machine adds 2 to x <b>before</b> f works. To get f’s output 2 (point B), f must receive 0. That happens when x + 2 = 0, so x = <b>−2</b>.',
				'Every output now arrives at an x that is 2 smaller. Smaller x means further <b>left</b>. So + 2 inside moves the graph 2 the <b>other</b> way.'
			],
			callout: {
				kind: 'warn',
				text: 'Changes <b>inside</b> the brackets act on x, and they work the opposite way to how they look. $f(x + h)$ moves left by h; $f(x − h)$ moves right by h.'
			},
			changes: ['+ two-machine chain', '+ three-column table'],
			metrics: { rule: 'y = f(x + 2)', B: '(−2, 2)', move: 'left 2' },
			scene: {
				entities: {
					m1: machine(230, 80, '$+\\,2$', { w: 90, h: 70, input: '$x$' }),
					mid: text(365, 52, '$x + 2$', { size: 18, tone: 'muted' }),
					m2: machine(500, 80, '$f$', { w: 90, h: 70, output: '$f(x + 2)$' }),
					ax: ax(F5),
					...zigzag(F5, true, false),
					...copy(([x, y]) => [x - 2, y], F5, false),
					t2: table(
						400,
						170,
						[
							['$x$', '$x + 2$', '$f(x + 2)$'],
							['−4', '−2', '0'],
							['−2', '0', '2'],
							['−1', '1', '1'],
							['1', '3', '3']
						],
						{ colW: [90, 100, 120], highlightRow: 2 }
					),
					link: text(555, 390, 'row −2 → 0 → 2 is B′ (−2, 2)', { size: 16, tone: 'result' })
				}
			}
		},
		{
			short: 'Slide it',
			chapter: 'explore',
			title: 'Drag h and watch',
			body: [
				'Drag h. Positive h moves the graph left; negative h moves it right. So $f(x − 3)$ is f moved <b>3 to the right</b>.',
				'Combine both: $f(x − 3) + 1$ moves 3 right and 1 up. The point B would go to (3, 3).'
			],
			changes: ['+ slider h', '+ live rule text'],
			metrics: { rule: 'y = f(x + 2)', B: '(−2, 2)', move: 'left 2' },
			interact: {
				kind: 'slider',
				controls: [{ key: 'h', label: '$h$', min: -3, max: 3, step: 1, value: 2 }]
			},
			scene: { entities: {} },
			live: (v) => {
				const h = Number(v.h);
				const rule = h === 0 ? 'y = f(x)' : `y = f(x ${h > 0 ? '+' : '−'} ${Math.abs(h)})`;
				return {
					scene: {
						entities: {
							ax: ax(),
							...zigzag(F, true, false),
							...copy(([x, y]) => [x - h, y]),
							rule: ruleText(`$${rule}$`),
							chip: text(625, 150, 'inside: opposite', { size: 20, tone: 'accent' })
						}
					},
					metrics: {
						rule,
						B: pt([-h, 2]),
						move: h > 0 ? `left ${h}` : h < 0 ? `right ${-h}` : 'none'
					}
				};
			}
		},
		{
			short: 'Multiply outside',
			chapter: 'explore',
			title: '$a \\cdot f(x)$ stretches up and down',
			body: [
				'$2f(x)$ doubles every output: every point gets <b>twice as far from the x-axis</b>. B (0, 2) goes to (0, 4), D (3, 3) to (3, 6).',
				'Points on the x-axis, like A, have output 0, and 2 × 0 = 0, so they stay. With a = 0.5, the graph is squashed to half its height.'
			],
			changes: ['− slider h', '+ slider a', '~ copy is a vertical stretch'],
			metrics: { rule: 'y = 2f(x)', B: '(0, 4)', move: 'stretch up ×2' },
			interact: {
				kind: 'slider',
				controls: [{ key: 'a', label: '$a$', min: 0.5, max: 2, step: 0.5, value: 2 }]
			},
			scene: { entities: {} },
			live: (v) => {
				const a = Number(v.a);
				const rule = a === 1 ? 'y = f(x)' : `y = ${num(a)}f(x)`;
				return {
					scene: {
						entities: {
							ax: ax(),
							...zigzag(F, true, false),
							...copy(([x, y]) => [x, a * y]),
							ring: circle(sx(F, -2), sy(F, 0), 16, { tone: 'accent' }),
							stays: text(sx(F, -3.5), sy(F, -1.7), 'on the x-axis, stays', {
								size: 15,
								tone: 'accent'
							}),
							rule: ruleText(`$${rule}$`)
						}
					},
					metrics: {
						rule,
						B: pt([0, 2 * a]),
						move: a === 1 ? 'none' : a > 1 ? `stretch up ×${num(a)}` : `squash ×${num(a)}`
					}
				};
			}
		},
		{
			short: 'Multiply inside',
			chapter: 'insight',
			title: '$f(2x)$ squeezes sideways',
			body: [
				'Inside again, so expect the opposite. In $f(2x)$, to reach f(3) (point D), you need 2x = 3, so x = 1.5, not 3. Every point is pulled to <b>half</b> its distance from the y-axis.',
				'So $f(2x)$ <b>squeezes</b> the graph to half its width; $f(0.5x)$ stretches it to double width. Points on the y-axis, like B, stay.'
			],
			callout: {
				kind: 'insight',
				text: 'One idea covers every case: outside changes act on y as written; inside changes act on x in reverse.'
			},
			changes: ['− slider a', '+ slider b', '~ copy is a horizontal squeeze'],
			metrics: { rule: 'y = f(2x)', B: '(0, 2)', move: 'squeeze sideways ÷2' },
			interact: {
				kind: 'slider',
				controls: [{ key: 'b', label: '$b$', min: 0.5, max: 3, step: 0.5, value: 2 }]
			},
			scene: { entities: {} },
			live: (v) => {
				const b = Number(v.b);
				const rule = b === 1 ? 'y = f(x)' : `y = f(${num(b)}x)`;
				return {
					scene: {
						entities: {
							ax: ax(),
							...zigzag(F, true, false),
							...copy(([x, y]) => [x / b, y]),
							rule: ruleText(`$${rule}$`),
							stays: text(625, 150, 'B is on the y-axis: it stays', { size: 18, tone: 'accent' })
						}
					},
					metrics: {
						rule,
						B: '(0, 2)',
						move:
							b === 1
								? 'none'
								: b > 1
									? `squeeze sideways ÷${num(b)}`
									: `stretch sideways ×${num(1 / b)}`
					}
				};
			}
		},
		{
			short: 'Two mirrors',
			chapter: 'explore',
			title: '$−f(x)$ and $f(−x)$',
			body: [
				'$−f(x)$ changes the sign of every output: up becomes down. The graph <b>flips over the x-axis</b>.',
				'$f(−x)$ changes the sign of every input. To get f(3), you now need x = −3. The graph <b>flips over the y-axis</b>. Our lopsided zigzag shows these are two different flips.'
			],
			changes: ['− slider b', '+ toggle between two reflections', '+ glowing mirror axis'],
			metrics: { rule: 'y = −f(x)', B: '(0, −2)', move: 'flip over x-axis' },
			interact: {
				kind: 'toggle',
				key: 'flip',
				label: 'Reflection',
				value: 'out',
				options: [
					{ value: 'out', label: '$−f(x)$' },
					{ value: 'in', label: '$f(−x)$' }
				]
			},
			scene: { entities: {} },
			live: (v) => {
				const outside = String(v.flip) !== 'in';
				return {
					scene: {
						entities: {
							mirror: outside
								? line(F, 0, 0, { tone: 'accent', width: 7 })
								: line(F, 0, 0, { vertical: true, tone: 'accent', width: 7 }),
							ax: ax(),
							...zigzag(F, true, false),
							...copy(outside ? ([x, y]) => [x, -y] : ([x, y]) => [-x, y], F, false),
							rule: ruleText(outside ? '$y = −f(x)$' : '$y = f(−x)$'),
							mlabel: text(625, 150, outside ? 'mirror: the x-axis' : 'mirror: the y-axis', {
								size: 20,
								tone: 'accent'
							})
						}
					},
					metrics: outside
						? { rule: 'y = −f(x)', B: '(0, −2)', move: 'flip over x-axis' }
						: { rule: 'y = f(−x)', B: '(0, 2)', move: 'flip over y-axis' }
				};
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Outside changes act on <b>y</b>, as written: $f(x) + k$ moves up k; $a f(x)$ stretches vertically by a; $−f(x)$ flips over the x-axis.</li><li>Inside changes act on <b>x</b>, in reverse: $f(x + h)$ moves <b>left</b> h; $f(bx)$ squeezes horizontally by b; $f(−x)$ flips over the y-axis.</li><li>Why reverse? The input has to be changed back to reach the same output.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: chain two function machines together, and build machines that undo each other.'
			},
			changes: ['+ six mini-graphs'],
			metrics: { rule: 'all six', B: '—', move: '—' },
			scene: {
				entities: (() => {
					const cases: { label: string; move: Move }[] = [
						{ label: '$f(x) + 2$', move: ([x, y]) => [x, y + 2] },
						{ label: '$f(x + 2)$', move: ([x, y]) => [x - 2, y] },
						{ label: '$2f(x)$', move: ([x, y]) => [x, 2 * y] },
						{ label: '$f(2x)$', move: ([x, y]) => [x / 2, y] },
						{ label: '$−f(x)$', move: ([x, y]) => [x, -y] },
						{ label: '$f(−x)$', move: ([x, y]) => [-x, y] }
					];
					const out: Entities = {};
					cases.forEach((c, i) => {
						const fr: Frame = {
							...F,
							x: 30 + (i % 3) * 255,
							y: 35 + Math.floor(i / 3) * 205,
							w: 230,
							h: 185
						};
						out[`mx${i}`] = axes(fr, { xstep: 2, ystep: 2 });
						out[`mf${i}`] = plot(fr, CORNERS.flat(), { tone: 'muted', width: 2, dashed: true });
						out[`mg${i}`] = plot(fr, CORNERS.map(c.move).flat(), { tone: 'result', width: 2.5 });
						out[`ml${i}`] = text(fr.x + 45, fr.y + 16, c.label, { size: 16, tone: 'result' });
					});
					return out;
				})()
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'How does $y = f(x) - 3$ move the graph of $y = f(x)$?',
			choices: [{ text: '3 up' }, { text: '3 right' }, { text: '3 down', correct: true }],
			explain: 'A change outside acts on $y$ as written: every output goes down by 3.'
		},
		{
			kind: 'choice',
			question: 'How does $y = f(x - 4)$ move the graph of $y = f(x)$?',
			choices: [{ text: '4 left' }, { text: '4 right', correct: true }, { text: '4 down' }],
			explain:
				'Inside changes act in reverse: the input must be 4 bigger to give the same output, so the graph moves right.'
		},
		{
			kind: 'choice',
			question: 'What does $y = f(-x)$ do to the graph of $y = f(x)$?',
			choices: [
				{ text: 'reflects it in the x-axis' },
				{ text: 'reflects it in the y-axis', correct: true },
				{ text: 'moves it 1 left' }
			],
			explain: 'The minus sign is inside, acting on $x$, so left and right swap.'
		}
	]
};

export default lesson;
