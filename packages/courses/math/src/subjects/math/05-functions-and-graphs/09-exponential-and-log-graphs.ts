import type { Entity } from '@dfs/engine';
import {
	axes,
	bar,
	circle,
	counter,
	line,
	panel,
	plot,
	point,
	region,
	sample,
	segment,
	sx,
	sy,
	table,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/05-functions-and-graphs/09-exponential-and-log-graphs.md
 * Dishes are circles holding one counter. Step 3's gap labels sit in a small
 * panel in the empty top-left of the graph. Step 5's zoom inset is a panel
 * that reads off the point once it leaves the graph on the left. Step 6's
 * halving dose is four bars (hours 0–3) rather than one animated bar.
 */

type Entities = Record<string, Entity>;

const pow2 = (x: number) => 2 ** x;
const num = (v: number) => {
	const r = Math.round(v * 1000) / 1000;
	return r < 0 ? `−${-r}` : String(r);
};

/* ---------- Dishes and table (steps 1–3) ---------- */

const HOURS = [0, 1, 2, 3, 4, 5];
const A = (h: number) => 2 * h + 1;

function dishTable(showA: boolean, showB: boolean, highlightRow?: number): Entities {
	return {
		t: table(
			30,
			60,
			[
				['hour', 'dish A', 'dish B'],
				...HOURS.map((h) => [
					String(h),
					h === 0 || showA ? String(A(h)) : '?',
					h === 0 || showB ? String(pow2(h)) : '?'
				])
			],
			{ colW: [70, 90, 90], highlightRow }
		)
	};
}

/** Growth graph for steps 2–3: 0–6 hours, 0–35 thousand. */
const F: Frame = { x: 360, y: 50, w: 400, h: 330, xmin: 0, xmax: 6, ymin: 0, ymax: 35 };
const growthAxes = () => axes(F, { xlabel: 'hours', ylabel: 'thousands', ystep: 5 });

/* ---------- Exponential graph (steps 4–7) ---------- */

const E: Frame = { x: 60, y: 50, w: 400, h: 360, xmin: -4, xmax: 4, ymin: -1, ymax: 17 };
const E6: Frame = { ...E, xmin: -1, xmax: 5, ymin: -0.2, ymax: 2.2 };
const E7: Frame = { ...E, xmin: -3, xmax: 3, ymin: -1, ymax: 10 };
const ax = (fr: Frame, ystep = 1) => axes(fr, { xlabel: '$x$', ylabel: '$y$', ystep });

/* ---------- Square axes (steps 8–10) ---------- */

const S: Frame = { x: 60, y: 40, w: 380, h: 380, xmin: -4, xmax: 10, ymin: -4, ymax: 10 };
const sqAxes = () => axes(S, { xlabel: '$x$', ylabel: '$y$', xstep: 2, ystep: 2 });
const expCurve = (a: number, tone: 'blue' | 'muted' = 'blue') =>
	plot(
		S,
		sample(S, (x) => a ** x, 160, -4, Math.log(10.3) / Math.log(a)),
		{
			tone,
			width: tone === 'muted' ? 2 : 3
		}
	);
/** y = log_a x, drawn as the mirror image of y = a^x (points (a^t, t)). */
function logCurve(a: number) {
	const t1 = Math.log(10.3) / Math.log(a);
	const pts: number[] = [];
	for (let i = 0; i <= 160; i++) {
		const t = -4.2 + ((t1 + 4.2) * i) / 160;
		pts.push(a ** t, t);
	}
	return plot(S, pts, { tone: 'result' });
}
const curveLabels = (): Entities => ({
	lb: text(sx(S, 2.4), sy(S, 7), '$y = 2^x$', { size: 18, tone: 'blue', anchor: 'end' }),
	lr: text(sx(S, 8), sy(S, 2.1), '$y = \\log_2 x$', { size: 18, tone: 'result' })
});

const lesson: LessonInput = {
	id: 'exponential-and-log-graphs',
	title: 'Exponential growth and log graphs',
	summary:
		'Doubling starts slowly and then beats any steady climb; reflect its curve in y = x and you get the log graph.',
	minutes: 10,
	level: 'intermediate',
	version: 1,
	requires: ['other-graph-shapes', 'laws-of-logarithms', 'composite-and-inverse-functions'],
	metrics: [
		{ key: 'a', label: 'Base' },
		{ key: 'x', label: 'Input' },
		{ key: 'y', label: 'Output' }
	],
	goals: [
		{ text: 'Plot $y = a^x$ and tell growth ($a > 1$) from decay ($0 < a < 1$)', step: 7 },
		{
			text: 'Explain why every $y = a^x$ passes through (0, 1) and never touches the x-axis',
			step: 5
		},
		{ text: 'Compare exponential growth with linear growth', step: 3 },
		{
			text: 'Draw $y = \\log_a x$ as the reflection of $y = a^x$ in $y = x$, with key points (1, 0) and (a, 1), and explain why $\\log_a 0$ and logs of negatives are undefined',
			step: 9
		}
	],
	steps: [
		{
			short: 'The question',
			chapter: 'problem',
			title: 'Which dish has more bacteria after 5 hours?',
			body: [
				'Two dishes each start with 1 thousand bacteria. In dish A, 2 thousand more appear every hour. In dish B, the bacteria <b>double</b> every hour.',
				'After 5 hours, which dish has more? Make a guess before you count.'
			],
			changes: ['+ two dishes', '+ growth tags', '+ table with ?'],
			metrics: { a: 2, x: '?', y: '?' },
			scene: {
				entities: {
					nA: text(430, 50, 'Dish A', { size: 20 }),
					dA: circle(430, 140, 60, { tone: 'muted', filled: true }),
					cA: counter(430, 150, { r: 16, tone: 'teal', label: '1 thousand bacteria' }),
					tagA: text(430, 235, '+ 2 thousand every hour', { size: 17, tone: 'teal' }),
					nB: text(660, 50, 'Dish B', { size: 20 }),
					dB: circle(660, 140, 60, { tone: 'muted', filled: true }),
					cB: counter(660, 150, { r: 16, tone: 'blue', label: '1 thousand bacteria' }),
					tagB: text(660, 235, '× 2 every hour', { size: 17, tone: 'blue' }),
					...dishTable(false, false)
				}
			}
		},
		{
			short: 'Doubling',
			chapter: 'explore',
			title: 'Multiply by 2, again and again',
			body: [
				'Dish B doubles each hour: 1, 2, 4, 8, 16, 32. After x hours there are $2^x$ thousand, because x hours means x doublings. At 0 hours there are $2^0 = 1$ thousand.',
				'A rule where x is the <b>power</b>, like $y = 2^x$, is called an <b>exponential</b> function. The number being multiplied, here 2, is its <b>base</b>.'
			],
			changes: ['+ dish B values', '+ axes', '+ six points'],
			metrics: { a: 2, x: 5, y: 32 },
			scene: {
				entities: {
					...dishTable(false, true, 6),
					ax: growthAxes(),
					B: plot(F, [], { tone: 'blue', dots: HOURS.flatMap((h) => [h, pow2(h)]) })
				}
			}
		},
		{
			short: 'Adding vs doubling',
			chapter: 'predict',
			title: 'Which dish wins after 5 hours?',
			body: [
				'Dish A adds 2 thousand each hour: $y = 2x + 1$, a straight line. Predict which dish has more after 5 hours.'
			],
			revealBody: [
				'At first, A is ahead. But B’s steps keep growing (+1, +2, +4, +8, +16) while A’s stay at +2. B passes A between hours 2 and 3. At 5 hours it is <b>32 thousand against 11</b>.'
			],
			callout: {
				kind: 'warn',
				text: 'Don’t judge growth by the first few steps. Adding the same amount gives a straight line. Multiplying by the same amount always overtakes it in the end.'
			},
			changes: ['+ dish A values and line', '+ gap labels'],
			metrics: { a: 2, x: 5, y: 32 },
			predict: {
				question: 'After 5 hours, which dish has more?',
				choices: [
					{
						text: 'Dish A, adding 2 thousand',
						hint: 'Check hour 5 in both columns. What is 2 × 16?'
					},
					{ text: 'Dish B, doubling', correct: true },
					{ text: 'They are equal', hint: 'Fill in the table: does A reach 32?' }
				]
			},
			scene: { entities: {} },
			live: ({ revealed }) => ({
				scene: {
					entities: {
						...dishTable(revealed, true, revealed ? 6 : undefined),
						ax: growthAxes(),
						...(revealed
							? {
									Acurve: plot(F, sample(F, A, 2, 0, 6), {
										tone: 'teal',
										label: 'A',
										dots: HOURS.flatMap((h) => [h, A(h)])
									}),
									Bcurve: plot(F, sample(F, pow2, 80, 0, 5.1), { tone: 'blue', label: 'B' }),
									gaps: panel(
										380,
										70,
										230,
										['2 h: A ahead: 5 > 4', '3 h: B ahead: 8 > 7', '5 h: 32 vs 11'],
										{ size: 16, highlight: 2 }
									)
								}
							: {}),
						B: plot(F, [], { tone: 'blue', dots: HOURS.flatMap((h) => [h, pow2(h)]) })
					}
				}
			})
		},
		{
			short: 'Back in time',
			chapter: 'explore',
			title: 'Going left: halving',
			body: [
				'One hour <b>before</b> the start, there were half as many: $2^{-1} = \\frac{1}{2}$ thousand. Each hour further back halves again: $\\frac{1}{4}$, then $\\frac{1}{8}$.',
				'In-between inputs have outputs too. By the add-the-powers law, $2^{0.5} × 2^{0.5} = 2^1 = 2$. So $2^{0.5}$ is the number that times itself makes 2, about 1.41. Every input has an output, so the points join into one <b>smooth curve</b>.'
			],
			changes: [
				'− dish A line',
				'~ axes rescale',
				'+ points for negative x and x = 0.5',
				'+ smooth curve'
			],
			metrics: { a: 2, x: -1, y: 0.5 },
			scene: {
				entities: {
					ax: ax(E, 2),
					Bcurve: plot(E, sample(E, pow2, 120), { tone: 'blue', label: '$y = 2^x$' }),
					B: plot(E, [], {
						tone: 'blue',
						dots: [-3, -2, -1, 0, 1, 2, 3, 4].flatMap((x) => [x, pow2(x)])
					}),
					half: point(E, 0.5, Math.SQRT2, {
						tone: 'accent',
						r: 7,
						label: '(0.5, 1.41)',
						labelPos: 'nw'
					}),
					vals: panel(
						500,
						90,
						260,
						[
							'$2^{-1} = \\frac{1}{2}$',
							'$2^{-2} = \\frac{1}{4}$',
							'$2^{-3} = \\frac{1}{8}$',
							'$2^{0.5} \\approx 1.41$'
						],
						{ highlight: 3 }
					)
				}
			}
		},
		{
			short: 'Never zero',
			chapter: 'prove',
			title: 'Why the curve passes (0, 1) and never touches the x-axis',
			body: [
				'Every exponential curve passes through <b>(0, 1)</b>. Dividing any power by itself gives 1, and the subtract-the-powers law says it is $a^0$. So $a^0 = 1$ for every base.',
				'Moving left divides by the base each step. Half of a positive amount is still positive. However far you go, $2^x$ gets <b>closer to 0 but never reaches it</b>. The x-axis is an asymptote, a line the curve approaches but never touches.'
			],
			changes: ['+ ring on (0, 1)', '+ asymptote overlay', '+ proof panel'],
			metrics: { a: 2, x: -10, y: '≈ 0.001' },
			interact: {
				kind: 'slider',
				controls: [{ key: 'x', label: '$x$', min: -10, max: 4, step: 1, value: -10 }]
			},
			scene: { entities: {} },
			live: (v) => {
				const x = Number(v.x);
				const y = pow2(x);
				// Show "=" only when the 3-decimal value is exact (2^−4 = 0.0625 is "≈ 0.063").
				const exact = Math.round(y * 1000) / 1000 === y;
				const yText = exact ? num(y) : `≈ ${y >= 0.01 ? num(y) : y.toPrecision(1)}`;
				const onGraph = x >= E.xmin;
				return {
					scene: {
						entities: {
							ax: ax(E, 2),
							asym: line(E, 0, 0, { dashed: true, tone: 'error', width: 3 }),
							asl: text(sx(E, -2.5), sy(E, 0) + 24, 'asymptote', { size: 16, tone: 'error' }),
							Bcurve: plot(E, sample(E, pow2, 120), { tone: 'blue' }),
							ring: circle(sx(E, 0), sy(E, 1), 14, { tone: 'result' }),
							one: text(sx(E, 0) - 40, sy(E, 1) - 24, '(0, 1)', { size: 16, tone: 'result' }),
							...(onGraph
								? { p: point(E, x, y, { tone: 'accent', r: 8 }) }
								: {
										away: segment(sx(E, -3.2), sy(E, 0) - 12, sx(E, -3.95), sy(E, 0) - 12, {
											arrow: 'end',
											tone: 'accent',
											width: 3
										})
									}),
							zoom: panel(
								490,
								50,
								280,
								[
									`$x = ${num(x)}$`,
									`$y = 2^{${num(x)}}$ ${yText.startsWith('≈') ? yText : `= ${yText}`}`
								],
								{
									title: 'Zoom',
									highlight: 1
								}
							),
							proof: panel(
								490,
								172,
								280,
								[
									'$a^0 = a^n ÷ a^n = 1$,',
									'for any base a',
									'going left 1 step: divide by a',
									'a positive number ÷',
									'a positive number is positive',
									'so $a^x$ is never 0',
									'and never negative'
								],
								{ size: 14, lineH: 28, highlight: 5 }
							)
						}
					},
					metrics: { a: 2, x: num(x), y: yText }
				};
			}
		},
		{
			short: 'Halving',
			chapter: 'explore',
			title: 'A medicine that halves every hour',
			body: [
				'A medicine leaves the blood so that half of what is left goes every hour. After x hours, the fraction left is $y = \\left(\\frac{1}{2}\\right)^x$: 1, ½, ¼, ⅛, …',
				'This curve <b>falls</b>. A base between 0 and 1 gives <b>exponential decay</b>; a base above 1 gives <b>exponential growth</b>. Since $\\left(\\frac{1}{2}\\right)^x = 2^{-x}$, this is $y = 2^x$ flipped over the y-axis.'
			],
			changes: ['+ halving bar', '+ decay curve', '~ y = 2^x becomes a ghost'],
			metrics: { a: '½', x: 3, y: '⅛' },
			scene: {
				entities: {
					ax: ax(E6, 0.5),
					Bcurve: plot(E6, sample(E6, pow2, 120), { tone: 'muted', width: 2, dashed: true }),
					decay: plot(
						E6,
						sample(E6, (x) => 0.5 ** x, 120),
						{
							tone: 'accent',
							dots: [0, 1, 1, 0.5, 2, 0.25, 3, 0.125]
						}
					),
					ghostL: text(sx(E6, 1.6), sy(E6, 2.05), 'ghost: $y = 2^x$', {
						size: 15,
						tone: 'muted',
						anchor: 'start'
					}),
					...Object.fromEntries(
						[0, 1, 2, 3].map((h) => [
							`dose${h}`,
							bar(520, 80 + h * 85, 240, 8, {
								h: 34,
								shaded: 8 / 2 ** h,
								tone: 'accent',
								label: `hour ${h}: ${['1 full dose', '½', '¼', '⅛'][h]}`
							})
						])
					)
				}
			}
		},
		{
			short: 'Any base',
			chapter: 'explore',
			title: 'Slide the base a',
			body: [
				'Slide a. Bigger than 1: the curve <b>rises</b>, and faster for bigger a. Between 0 and 1: it <b>falls</b>. At exactly a = 1 it is the flat line y = 1, since 1 times itself is always 1, so a = 1 is not counted as exponential.',
				'Two things never change: every curve passes through <b>(0, 1)</b>, and at x = 1 the height is the base, because $a^1 = a$.'
			],
			changes: ['− bar', '+ slider a', '+ points (0, 1) and (1, a)'],
			metrics: { a: 3, x: 1, y: 3 },
			interact: {
				kind: 'slider',
				controls: [{ key: 'a', label: '$a$', min: 0.2, max: 5, step: 0.1, value: 3 }]
			},
			scene: { entities: {} },
			live: (v) => {
				const a = Number(v.a);
				const flat = Math.abs(a - 1) < 1e-9;
				const kind = flat ? 'flat (a = 1)' : a > 1 ? 'growth' : 'decay';
				return {
					scene: {
						entities: {
							ax: ax(E7),
							Bcurve: plot(
								E7,
								sample(E7, (x) => a ** x, 160),
								{ tone: 'blue' }
							),
							p0: point(E7, 0, 1, {
								tone: 'result',
								r: 7,
								label: '(0, 1)',
								labelPos: a > 1 ? 'nw' : 'ne'
							}),
							p1: point(E7, 1, a, {
								tone: 'accent',
								r: 8,
								label: `(1, ${num(a)})`,
								labelPos: a > 1 ? 'se' : 'ne'
							}),
							eq: text(625, 120, `$y = ${num(a)}^x$`, { size: 32, tone: 'blue' }),
							kind: text(625, 200, kind, {
								size: 26,
								tone: flat ? 'muted' : a > 1 ? 'result' : 'accent'
							})
						}
					},
					metrics: { a: num(a), x: 1, y: num(a) }
				};
			}
		},
		{
			short: 'The mirror',
			chapter: 'derive',
			title: 'Undoing $2^x$ gives the log graph',
			body: [
				'$y = 2^x$ sends 3 to 8. The machine that undoes it sends 8 back to 3. That is the question “2 to what power makes 8?”, which is $\\log_2 8 = 3$. So the inverse of $y = 2^x$ is <b>$y = \\log_2 x$</b>.',
				'An inverse swaps every input with its output, and swapping x and y reflects a point in the line $y = x$. So the log graph is the exponential graph <b>mirrored in y = x</b>.'
			],
			changes: [
				'− slider',
				'~ axes square',
				'+ mirror line y = x',
				'+ swapped points and log curve'
			],
			metrics: { a: 2, x: 8, y: 3 },
			interact: {
				kind: 'drag',
				handles: [
					{
						target: 'p',
						label: 'point on y = 2^x',
						frame: S,
						x: { key: 'px', min: -2, max: 3, step: 0.5, value: 3 }
					}
				]
			},
			scene: { entities: {} },
			live: (v) => {
				const x = Number(v.px);
				const y = pow2(x);
				const pairs: Entities = {};
				[-1, 0, 1, 3].forEach((k, i) => {
					pairs[`m${i}`] = segment(sx(S, k), sy(S, pow2(k)), sx(S, pow2(k)), sy(S, k), {
						dashed: true,
						tone: 'muted',
						width: 1.5
					});
				});
				return {
					scene: {
						entities: {
							ax: sqAxes(),
							yx: line(S, 1, 0, {
								dashed: true,
								tone: 'muted',
								width: 2,
								label: '$y = x$',
								labelAt: 0.92
							}),
							Bcurve: expCurve(2),
							log: logCurve(2),
							...pairs,
							dots: plot(S, [], { tone: 'result', dots: [0.5, -1, 1, 0, 2, 1, 8, 3] }),
							link: segment(sx(S, x), sy(S, y), sx(S, y), sy(S, x), {
								dashed: true,
								tone: 'accent',
								width: 2
							}),
							// Keep the coordinate labels clear of the curve labels and the stage edge.
							q: point(S, y, x, {
								tone: 'result',
								r: 8,
								label: true,
								labelPos: x >= 2.5 ? 'nw' : 'se'
							}),
							p: point(S, x, y, {
								tone: 'blue',
								r: 10,
								label: true,
								labelPos: x >= 2 ? 'se' : x < -1 ? 'ne' : 'nw'
							}),
							t: table(
								480,
								60,
								[
									['$y = 2^x$', '$y = \\log_2 x$'],
									['(−1, 0.5)', '(0.5, −1)'],
									['(0, 1)', '(1, 0)'],
									['(1, 2)', '(2, 1)'],
									['(3, 8)', '(8, 3)']
								],
								{ colW: [140, 140] }
							),
							...curveLabels()
						}
					},
					metrics: { a: 2, x: num(y), y: num(x) }
				};
			}
		},
		{
			short: 'Where the log lives',
			chapter: 'insight',
			title: 'Key points, and no logs of 0 or negatives',
			body: [
				'Two points sit on every log graph. <b>(1, 0)</b>, because $a^0 = 1$. And <b>(a, 1)</b>, because $a^1 = a$. They are the mirror images of (0, 1) and (1, a).',
				'Can you find $\\log_2 0$ or $\\log_2(−4)$? You would need a power of 2 that equals 0 or −4. But $2^x$ is always positive. So there is no answer: <b>logs only take positive inputs</b>, and the graph never touches the y-axis.'
			],
			callout: {
				kind: 'warn',
				text: '$\\log_2 0$ is not 0. It has no value, because no power of 2 makes 0. The number whose log is 0 is 1.'
			},
			changes: [
				'+ key points ringed',
				'+ y-axis asymptote',
				'+ shaded “no graph” region',
				'+ crossed-out card'
			],
			metrics: { a: 2, x: 1, y: 0 },
			interact: {
				kind: 'slider',
				controls: [{ key: 'a', label: '$a$', min: 1.5, max: 5, step: 0.5, value: 2 }]
			},
			scene: { entities: {} },
			live: (v) => {
				const a = Number(v.a);
				return {
					scene: {
						entities: {
							none: region(S, 1, 0, 0, { tone: 'muted', opacity: 0.25 }),
							ax: sqAxes(),
							noL: text(sx(S, -2), sy(S, 7), 'no graph here', { size: 16, tone: 'muted' }),
							asym: line(S, 0, 0, { vertical: true, dashed: true, tone: 'error', width: 3 }),
							asl: text(sx(S, -2), sy(S, -2.5), 'asymptote', { size: 16, tone: 'error' }),
							yx: line(S, 1, 0, { dashed: true, tone: 'muted', width: 2 }),
							Bcurve: expCurve(a, 'muted'),
							log: logCurve(a),
							r1: circle(sx(S, 1), sy(S, 0), 13, { tone: 'result' }),
							k1: point(S, 1, 0, { tone: 'result', r: 6, label: '(1, 0)', labelPos: 'se' }),
							r2: circle(sx(S, a), sy(S, 1), 13, { tone: 'result' }),
							k2: point(S, a, 1, { tone: 'result', r: 6, label: `(${num(a)}, 1)`, labelPos: 'nw' }),
							eq: text(620, 80, `$y = \\log_{${num(a)}} x$`, { size: 28, tone: 'result' }),
							card: text(620, 180, `$\\log_{${num(a)}} 0 = 0$  ✗`, { size: 26, tone: 'error' }),
							strike: segment(540, 180, 700, 180, { tone: 'error', width: 3 })
						}
					},
					metrics: { a: num(a), x: 1, y: 0 }
				};
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>$y = a^x$ is <b>exponential</b>: growth if $a > 1$, decay if $0 < a < 1$.</li><li>Every $y = a^x$ passes through (0, 1) and (1, a). It is always positive, and the x-axis is its asymptote.</li><li>Multiplying each step always overtakes adding each step.</li><li>$y = \\log_a x$ is the inverse: the same curve reflected in $y = x$, through (1, 0) and (a, 1).</li><li>Logs only take positive inputs; $\\log_a 0$ and logs of negatives have no value.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: doubling one step at a time is also a sequence, 1, 2, 4, 8, …, called a geometric progression.'
			},
			changes: ['+ summary picture'],
			metrics: { a: 2, x: '—', y: '—' },
			scene: {
				entities: {
					ax: sqAxes(),
					yx: line(S, 1, 0, {
						dashed: true,
						tone: 'muted',
						width: 2,
						label: '$y = x$',
						labelAt: 0.92
					}),
					ghost: plot(
						S,
						sample(S, (x) => 0.5 ** x, 120, -3.3, 10),
						{
							tone: 'muted',
							width: 2,
							dashed: true
						}
					),
					Bcurve: expCurve(2),
					log: logCurve(2),
					k: plot(S, [], { tone: 'accent', dots: [0, 1, 1, 2, 1, 0, 2, 1] }),
					...curveLabels(),
					lg: text(625, 150, 'dashed: $y = (\\frac{1}{2})^x$', { size: 18, tone: 'muted' }),
					kp: panel(
						490,
						240,
						270,
						['$(0, 1)$ and $(1, 2)$ on $y = 2^x$', '$(1, 0)$ and $(2, 1)$ on $y = \\log_2 x$'],
						{
							size: 15
						}
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Which point lies on the graph of $y = a^x$ for every base $a$?',
			choices: [{ text: '$(1, 0)$' }, { text: '$(0, 0)$' }, { text: '$(0, 1)$', correct: true }],
			explain: '$a^0 = 1$ for any base, so every exponential graph passes through $(0, 1)$.'
		},
		{
			kind: 'number',
			question: 'A medicine dose of 80 mg halves every hour. How many mg are left after 3 hours?',
			answer: 10,
			unit: 'mg',
			explain: '$80 \\to 40 \\to 20 \\to 10$: $80 \\times \\left(\\frac{1}{2}\\right)^3 = 10$.'
		},
		{
			kind: 'choice',
			question: 'Which input does $y = \\log_2 x$ accept?',
			choices: [{ text: '$x = 0$' }, { text: '$x = -4$' }, { text: '$x = 0.5$', correct: true }],
			explain: 'Logs only take positive inputs. $\\log_2 0.5 = -1$, since $2^{-1} = 0.5$.'
		}
	]
};

export default lesson;
