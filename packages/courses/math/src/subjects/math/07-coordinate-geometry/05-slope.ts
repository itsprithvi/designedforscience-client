import type { Entity } from '@dfs/engine';
import {
	angle,
	axes,
	formatNumber,
	line,
	lineThrough,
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
 * Storyboard: curriculum/07-coordinate-geometry/05-slope.md
 * Steps 1–4 and 9 draw the ramps in scene units (22 units per metre);
 * steps 5–8 use the plane. Step 6 slides two measuring points along the
 * line y = 2x − 1 (x only; y follows the line).
 */

type Entities = Record<string, Entity>;
type P2 = [number, number];

// ---- Ramps -----------------------------------------------------------------

const M = 22;
const BASE = 210;

interface Ramp {
	id: string;
	x: number;
	run: number;
	rise: number;
	base?: number;
}
const RA: Ramp = { id: 'ra', x: 40, run: 6, rise: 2 };
const RB: Ramp = { id: 'rb', x: 290, run: 12, rise: 3 };
const RF: Ramp = { id: 'rf', x: 555, run: 10, rise: 1, base: 330 };

/** A ramp as a right triangle: bottom-left, bottom-right, top-right. */
function ramp(
	r: Ramp,
	name: string,
	o: { sides?: boolean; tag?: string; tone?: 'blue' | 'teal' | 'muted' } = {}
): Entities {
	const base = r.base ?? BASE;
	const x1 = r.x + r.run * M;
	const top = base - r.rise * M;
	const out: Entities = {
		[r.id]: polygon([r.x, base, x1, base, x1, top], {
			tone: o.tone ?? 'blue',
			fill: 0.2,
			sideLabels: o.sides ? [`${r.run} m`, `${r.rise} m`, ''] : undefined
		}),
		[`${r.id}n`]: text(r.x + (r.run * M) / 2, base + 48, name, { size: 17, tone: 'muted' })
	};
	if (o.tag)
		out[`${r.id}t`] = text(x1 - 20, top - 32, o.tag, {
			size: 18,
			tone: o.tag === '?' ? 'unknown' : 'result'
		});
	return out;
}

/** Rise and run arrows on a ramp with "rise = …" / "run = …" text. */
function arrows(r: Ramp): Entities {
	const x1 = r.x + r.run * M;
	const top = BASE - r.rise * M;
	return {
		[`${r.id}u`]: segment(x1 + 12, BASE, x1 + 12, top, {
			width: 2.5,
			tone: 'accent',
			arrow: 'both'
		}),
		[`${r.id}ut`]: text(x1 + 18, (BASE + top) / 2, `rise = ${r.rise} m`, {
			size: 15,
			tone: 'accent',
			anchor: 'start'
		}),
		[`${r.id}a`]: segment(r.x, BASE + 12, x1, BASE + 12, {
			width: 2.5,
			tone: 'teal',
			arrow: 'both'
		}),
		[`${r.id}at`]: text(r.x + (r.run * M) / 2, BASE + 30, `run = ${r.run} m`, {
			size: 15,
			tone: 'teal'
		})
	};
}

/** A 1 m staircase under the ramp's slope: run steps, each rising rise ÷ run. */
function stairs(r: Ramp): Entities {
	const out: Entities = {};
	const h = (r.rise / r.run) * M;
	for (let i = 0; i < r.run; i++) {
		const x0 = r.x + i * M;
		const y0 = BASE - i * h;
		out[`${r.id}h${i}`] = segment(x0, y0, x0 + M, y0, { width: 2, tone: 'ink' });
		out[`${r.id}v${i}`] = segment(x0 + M, y0, x0 + M, y0 - h, { width: 2, tone: 'ink' });
	}
	return out;
}

// ---- Plane -----------------------------------------------------------------

/** The plane: x −1…6, y −1…8, 40 scene units per unit. */
const F: Frame = { x: 60, y: 50, w: 280, h: 360, xmin: -1, xmax: 6, ymin: -1, ymax: 8 };
const X = (v: number) => sx(F, v);
const Y = (v: number) => sy(F, v);
const fmt = formatNumber;

const plane = () => ({ ax: axes(F, { xlabel: '$x$', ylabel: '$y$' }) });

/**
 * Rise/run triangle from p to q: run arrow along y = p.y, rise arrow at x = q.x,
 * with text labels and a right-angle mark at the corner.
 */
function riseRun(p: P2, q: P2, runText: string, riseText: string): Entities {
	const out: Entities = {};
	const run = q[0] - p[0];
	const rise = q[1] - p[1];
	if (run)
		out.runA = segment(X(p[0]), Y(p[1]), X(q[0]), Y(p[1]), {
			width: 3,
			tone: 'teal',
			arrow: 'end'
		});
	if (rise)
		out.riseA = segment(X(q[0]), Y(p[1]), X(q[0]), Y(q[1]), {
			width: 3,
			tone: 'accent',
			arrow: 'end'
		});
	if (run && riseText)
		out.runT = text(
			(X(p[0]) + X(q[0])) / 2,
			// Below the run arrow when the line rises (above it at the bottom of the plane).
			Y(p[1]) + (rise > 0 ? (p[1] === 0 ? 38 : Y(p[1]) + 22 > 415 ? -22 : 22) : -22),
			runText,
			{
				size: 15,
				tone: 'teal'
			}
		);
	// Outside the triangle: right of the rise arrow, or left of it when the run goes left.
	if (rise && riseText)
		out.riseT = text(X(q[0]) + (run < 0 ? -10 : 10), (Y(p[1]) + Y(q[1])) / 2, riseText, {
			size: 15,
			tone: 'accent',
			anchor: run < 0 ? 'end' : 'start'
		});
	if (run && rise) {
		const toP = run > 0 ? 180 : 0;
		const toQ = rise > 0 ? 90 : 270;
		const [from, to] = (((toQ - toP) % 360) + 360) % 360 === 90 ? [toP, toQ] : [toQ, toP];
		out.right = angle(X(q[0]), Y(p[1]), from, to, { r: 22, tone: 'muted' });
	}
	return out;
}

/** The four kinds of slope for step 8. */
const KINDS: Record<
	string,
	{ p: P2; q: P2; run: string; rise: string; slope: string; m: string | number }
> = {
	positive: {
		p: [0, 0],
		q: [3, 3],
		run: 'run = 3',
		rise: 'rise = 3',
		slope: 'slope = 3 ÷ 3 = 1',
		m: 1
	},
	negative: {
		p: [0, 4],
		q: [2, 0],
		run: 'run = 2',
		rise: 'rise = −4',
		slope: 'slope = −4 ÷ 2 = −2',
		m: -2
	},
	zero: {
		p: [0, 2],
		q: [4, 2],
		run: 'run = 4',
		rise: 'rise = 0',
		slope: 'slope = 0 ÷ 4 = 0',
		m: 0
	},
	undefined: {
		p: [3, 0],
		q: [3, 5],
		run: 'run = 0',
		rise: 'rise = 5',
		slope: '5 ÷ 0 = no answer',
		m: 'undefined'
	}
};

const SLOPE = '$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$';

const lesson: LessonInput = {
	id: 'slope',
	title: 'Slope: rise over run',
	summary: 'One number tells you how steep a line is, which way it tilts, and how fast it climbs.',
	minutes: 8,
	level: 'intermediate',
	version: 1,
	requires: ['the-cartesian-plane', 'rates-and-speed'],
	metrics: [
		{ key: 'rise', label: 'Rise' },
		{ key: 'run', label: 'Run' },
		{ key: 'slope', label: 'Slope' }
	],
	goals: [
		{ text: 'Describe steepness as rise ÷ run, “up per one across”', step: 3 },
		{ text: 'Find the slope between two points using coordinates', step: 5 },
		{ text: 'Tell positive, negative, zero and undefined slopes apart', step: 8 }
	],
	steps: [
		{
			short: 'The question',
			chapter: 'problem',
			title: 'Which ramp is steeper?',
			body: [
				'Ramp A rises 2 m over 6 m of ground. Ramp B rises 3 m over 12 m of ground.',
				'Ramp B is taller. Is it steeper? Make a guess before we measure.'
			],
			changes: ['+ ramp A', '+ ramp B', '+ question'],
			metrics: { rise: '?', run: '?', slope: '?' },
			scene: {
				entities: {
					...ramp(RA, 'Ramp A', { sides: true, tag: '?' }),
					...ramp(RB, 'Ramp B', { sides: true, tag: '?', tone: 'teal' }),
					q: text(640, 300, 'Which is steeper?', { size: 24, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Rise and run',
			chapter: 'explore',
			title: 'Two numbers describe a tilt',
			body: [
				'The <b>rise</b> is how far the ramp goes up. The <b>run</b> is how far it goes across.',
				'A tall rise feels steep, but a long run makes it gentle again. To compare, we need <b>both</b>.'
			],
			changes: ['+ rise and run arrows on both ramps'],
			metrics: { rise: 2, run: 6, slope: '?' },
			scene: {
				entities: {
					...ramp(RA, 'Ramp A', { tag: '?' }),
					...ramp(RB, 'Ramp B', { tag: '?', tone: 'teal' }),
					...arrows(RA),
					...arrows(RB)
				}
			}
		},
		{
			short: 'Up per one across',
			chapter: 'derive',
			title: 'How much do you rise for every 1 m across?',
			body: [
				'A fair comparison asks: <b>how far up for every 1 m across?</b> Share the rise equally across the run, the same way speed shares distance over time.',
				'Ramp A: 2 ÷ 6 = ⅓ m up per metre. Ramp B: 3 ÷ 12 = ¼ m up per metre. Ramp A is steeper, even though it is lower.'
			],
			callout: {
				kind: 'concept',
				text: '<b>Slope = rise ÷ run.</b> It is a rate: the rise for each 1 unit of run.'
			},
			changes: ['+ 1 m staircases under both ramps', '+ working panel'],
			metrics: { rise: 2, run: 6, slope: '⅓' },
			scene: {
				entities: {
					...ramp(RA, 'Ramp A', { tag: '⅓' }),
					...ramp(RB, 'Ramp B', { tag: '¼', tone: 'teal' }),
					...stairs(RA),
					...stairs(RB),
					calc: panel(
						60,
						272,
						460,
						[
							'A: $2 \\div 6 = \\frac{1}{3}$ m up per 1 m across',
							'B: $3 \\div 12 = \\frac{1}{4}$ m up per 1 m across',
							'$\\frac{1}{3} > \\frac{1}{4}$, so A is steeper'
						],
						{ size: 17, lineH: 26, highlight: 2 }
					)
				}
			}
		},
		{
			short: 'Upside down',
			chapter: 'insight',
			title: 'Why not run ÷ rise?',
			body: [
				'If you divide the other way, run ÷ rise, ramp A gets 3 and ramp B gets 4. That would call B steeper, which is wrong.',
				'Worse, a nearly flat road would get a huge number. Rise ÷ run behaves the way steepness should: <b>steeper means bigger</b>.'
			],
			callout: {
				kind: 'warn',
				text: 'Rise goes on top. Say it as “rise over run”: up first, across second.'
			},
			changes: ['+ crossed-out run ÷ rise card', '+ flat-road example'],
			metrics: { rise: 2, run: 6, slope: '⅓' },
			scene: {
				entities: {
					...ramp(RA, 'Ramp A', { tag: '⅓' }),
					...ramp(RB, 'Ramp B', { tag: '¼', tone: 'teal' }),
					...ramp(RF, 'flat road', { tone: 'muted' }),
					rft: text(665, 280, 'run ÷ rise = 10', { size: 17, tone: 'error' }),
					card: panel(
						60,
						285,
						460,
						['run ÷ rise: A = 6 ÷ 2 = 3, B = 12 ÷ 3 = 4', '→ says B is steeper ✗'],
						{ title: 'run ÷ rise ✗', size: 17 }
					),
					cross: segment(70, 295, 510, 395, { width: 3, tone: 'error' })
				}
			}
		},
		{
			short: 'On the plane',
			chapter: 'technique',
			title: 'Slope from two points',
			body: [
				'With coordinates, the run is the change in x and the rise is the change in y. From P (1, 1) to Q (4, 7): run = 3, rise = 6, so the slope is <b>2</b>.',
				'In letters: $m = \\frac{y_2 − y_1}{x_2 − x_1}$. The letter <b>m</b> is the usual name for slope. Take both differences in the same order: Q minus P on top and on the bottom.'
			],
			changes: [
				'− ramps',
				'+ axes and line through P, Q',
				'+ rise/run triangle',
				'+ slope formula'
			],
			metrics: { rise: 6, run: 3, slope: 2 },
			scene: {
				entities: {
					...plane(),
					L: lineThrough(F, [1, 1], [4, 7]),
					...riseRun([1, 1], [4, 7], 'run = 4 − 1 = 3', 'rise = 7 − 1 = 6'),
					P: point(F, 1, 1, { tone: 'given', label: 'P (1, 1)', labelPos: 'nw' }),
					Q: point(F, 4, 7, { tone: 'given', label: 'Q (4, 7)', labelPos: 'nw' }),
					formula: text(580, 110, SLOPE, { size: 24, w: 300 }),
					calc: panel(440, 200, 300, ['slope = 6 ÷ 3 = 2'], { highlight: 0 })
				}
			}
		},
		{
			short: 'Anywhere on the line',
			chapter: 'prove',
			title: 'The same slope wherever you measure',
			body: [
				'A straight line climbs by the same amount for every step across. Here it is always <b>up 2 for every 1 across</b>.',
				'So any two points give the same answer. From (2, 3) to (4, 7): 2 steps across, 4 up, 4 ÷ 2 = 2. One step: 2 ÷ 1 = 2. That steady climb is what makes the line straight.'
			],
			changes: ['+ unit staircase on the line', '+ second triangle'],
			metrics: { rise: 4, run: 2, slope: 2 },
			interact: {
				kind: 'drag',
				handles: [
					{
						target: 'P',
						label: 'first measuring point',
						frame: F,
						x: { key: 'px', min: 0, max: 4.5, step: 0.5, value: 2 }
					},
					{
						target: 'Q',
						label: 'second measuring point',
						frame: F,
						x: { key: 'qx', min: 0, max: 4.5, step: 0.5, value: 4 }
					}
				]
			},
			scene: { entities: {} },
			live: (v) => {
				const f = (x: number) => 2 * x - 1;
				const px = Number(v.px);
				const qx = Number(v.qx);
				const p: P2 = [px, f(px)];
				const q: P2 = [qx, f(qx)];
				const run = qx - px;
				const rise = q[1] - p[1];
				const steps: Entities = {};
				for (let i = 1; i <= 3; i++) {
					steps[`sh${i}`] = segment(X(i), Y(f(i)), X(i + 1), Y(f(i)), { width: 2, tone: 'muted' });
					steps[`sv${i}`] = segment(X(i + 1), Y(f(i)), X(i + 1), Y(f(i + 1)), {
						width: 2,
						tone: 'muted'
					});
				}
				return {
					scene: {
						entities: {
							...plane(),
							L: line(F, 2, -1),
							...steps,
							...riseRun(p, q, `run = ${fmt(run)}`, `rise = ${fmt(rise)}`),
							P: point(F, p[0], p[1], {
								tone: 'given',
								r: 10,
								label: `(${fmt(p[0])}, ${fmt(p[1])})`,
								// Away from the "run = …" text, which sits on Q's side of P. When the run
								// goes left that text is above P's height, so P's label goes under the
								// line (except down by the x-axis numbers).
								labelPos: run < 0 ? (p[1] >= 1 ? 'se' : 'ne') : 'nw'
							}),
							Q: point(F, q[0], q[1], {
								tone: 'given',
								r: 10,
								label: `(${fmt(q[0])}, ${fmt(q[1])})`,
								// A leftward run puts "rise = …" left of Q: then Q's label goes under the line.
								labelPos: run < 0 && Y(q[1]) + 30 < 400 ? 'se' : 'nw'
							}),
							calc: panel(
								440,
								110,
								300,
								[
									run ? `${fmt(rise)} ÷ ${fmt(run)} = 2` : 'pick two different points',
									'3 steps: 6 ÷ 3 = 2',
									'1 step: 2 ÷ 1 = 2'
								],
								{ highlight: 0 }
							),
							hint: text(590, 290, 'Drag either point along the line.', {
								size: 16,
								tone: 'muted',
								bold: false,
								w: 300
							})
						}
					},
					metrics: { rise, run, slope: run ? 2 : '?' }
				};
			}
		},
		{
			short: 'Going down',
			chapter: 'predict',
			title: 'What if the line falls?',
			body: [
				'This line goes <b>down</b> as you move right. From (0, 4) to (2, 0), the run is 2 and the rise is 0 − 4 = −4.',
				'Predict the slope.'
			],
			revealBody: [
				'−4 ÷ 2 = <b>−2</b>. A negative slope means the line falls as you read left to right.'
			],
			changes: ['− line PQ', '+ falling line', '+ rise/run arrows'],
			metrics: { rise: -4, run: 2, slope: '?' },
			predict: {
				question: 'What is the slope from (0, 4) to (2, 0)?',
				choices: [
					{ text: '2', hint: 'The line goes down. Is the rise positive?' },
					{ text: '−2', correct: true },
					{ text: '−1/2', hint: 'Rise goes on top: −4 over 2.' }
				]
			},
			scene: { entities: {} },
			live: ({ revealed }) => ({
				scene: {
					entities: {
						...plane(),
						L: lineThrough(F, [0, 4], [2, 0], { tone: 'error' }),
						...riseRun([0, 4], [2, 0], '+2', '−4'),
						P: point(F, 0, 4, { tone: 'given', label: '(0, 4)', labelPos: 'nw' }),
						Q: point(F, 2, 0, { tone: 'given', label: '(2, 0)', labelPos: 'se' }),
						calc: revealed
							? panel(440, 160, 300, ['slope = −4 ÷ 2 = −2'], { highlight: 0 })
							: text(590, 190, 'slope = ?', { size: 26, tone: 'unknown' })
					}
				},
				metrics: { rise: -4, run: 2, slope: revealed ? -2 : '?' }
			})
		},
		{
			short: 'Four kinds',
			chapter: 'explore',
			title: 'Up, down, flat and straight up',
			body: [
				'Uphill lines have a <b>positive</b> slope. Downhill lines have a <b>negative</b> slope. A flat line has rise 0, so its slope is <b>0</b>.',
				'A vertical line has run 0. Dividing by 0 has no answer, so a vertical line’s slope is <b>undefined</b>: it is too steep for any number.'
			],
			changes: ['+ four-way toggle', '~ line changes per case'],
			metrics: { rise: 3, run: 3, slope: 1 },
			interact: {
				kind: 'toggle',
				key: 'kind',
				label: 'Slope',
				value: 'positive',
				options: [
					{ value: 'positive', label: 'positive' },
					{ value: 'negative', label: 'negative' },
					{ value: 'zero', label: 'zero' },
					{ value: 'undefined', label: 'undefined' }
				]
			},
			scene: { entities: {} },
			live: (v) => {
				const k = KINDS[String(v.kind)] ?? KINDS.positive!;
				return {
					scene: {
						entities: {
							...plane(),
							L: lineThrough(F, k.p, k.q, {
								tone: typeof k.m === 'number' && k.m < 0 ? 'error' : 'blue'
							}),
							...riseRun(k.p, k.q, k.run, k.rise),
							...(k.p[0] === k.q[0]
								? {
										runT: text(X(k.p[0]) - 12, Y(k.p[1]) - 22, k.run, {
											size: 15,
											tone: 'teal',
											anchor: 'end'
										})
									}
								: {}),
							...(k.p[1] === k.q[1]
								? {
										riseT: text((X(k.p[0]) + X(k.q[0])) / 2, Y(k.p[1]) + 24, k.rise, {
											size: 15,
											tone: 'accent'
										})
									}
								: {}),
							P: point(F, k.p[0], k.p[1], { tone: 'given' }),
							Q: point(F, k.q[0], k.q[1], { tone: 'given' }),
							calc: panel(440, 160, 300, [k.slope], { highlight: 0 })
						}
					},
					metrics: {
						rise: k.q[1] - k.p[1],
						run: k.q[0] - k.p[0],
						slope: k.m
					}
				};
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Slope</b> measures steepness: rise ÷ run, the rise for every 1 across.</li><li>From two points: $m = \\frac{y_2 − y_1}{x_2 − x_1}$, subtracting in the same order.</li><li>A straight line has the same slope everywhere.</li><li>Positive = uphill, negative = downhill, 0 = flat, vertical = undefined.</li><li>Run ÷ rise is upside down and gives wrong comparisons.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: if you know a line’s slope and where it crosses the y-axis, you can write the whole line as one equation.'
			},
			changes: ['− toggle', '+ ramps with slopes'],
			metrics: { rise: 2, run: 6, slope: '⅓' },
			scene: {
				entities: {
					...ramp(RA, 'Ramp A', { sides: true, tag: 'slope ⅓' }),
					...ramp(RB, 'Ramp B', { sides: true, tag: 'slope ¼', tone: 'teal' }),
					formula: text(400, 340, SLOPE, { size: 26, w: 300 })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question: 'What is the slope of the line through (1, 2) and (4, 11)?',
			answer: 3,
			explain: '$m = \\frac{11 - 2}{4 - 1} = \\frac{9}{3} = 3$.'
		},
		{
			kind: 'choice',
			question:
				'Ramp P rises 3 m over 50 m across. Ramp Q rises 2 m over 25 m across. Which is steeper?',
			choices: [
				{ text: 'ramp P, because it rises more' },
				{ text: 'ramp Q', correct: true },
				{ text: 'they are equally steep' }
			],
			explain:
				'Compare rise ÷ run: P is $3 \\div 50 = 0.06$, Q is $2 \\div 25 = 0.08$. Q climbs more for every 1 m across.'
		}
	]
};

export default lesson;
