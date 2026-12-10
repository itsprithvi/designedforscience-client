import type { Entity } from '@dfs/engine';
import {
	angle,
	arc,
	axes,
	circle,
	dot,
	line,
	machine,
	plot,
	point,
	polygon,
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
 * Storyboard: curriculum/08-trigonometry/10-inverse-trig-functions.md
 * The big sine graph uses the storyboard's frame (θ −360°…360° across
 * x 60…740, y −1.5…1.5 at 90 px per unit). Step 6 switches to equal-scale
 * radian axes. The ramp is drawn to scale (1 m up over 12 m), so its
 * angle is labelled beside the foot of the ramp rather than inside the
 * thin wedge. Step 7's "mini plots beside the rows" sit in a row under the
 * table.
 */

type Entities = Record<string, Entity>;

const G: Frame = { x: 60, y: 125, w: 680, h: 270, xmin: -360, xmax: 360, ymin: -1.5, ymax: 1.5 };
const F6: Frame = { x: 60, y: 25, w: 400, h: 400, xmin: -2, xmax: 2, ymin: -2, ymax: 2 };

const rad = (d: number) => (d * Math.PI) / 180;
const sinD = (d: number) => Math.sin(rad(d));
const n2 = (v: number) => String(Math.round(v * 100) / 100).replace('-', '−');

/** The ramp: 12 m along the ground, 1 m up, drawn to scale from (x0, y0) to (x1, y0). */
function ramp(
	x0: number,
	x1: number,
	y0: number,
	theta: string,
	tone: 'unknown' | 'result'
): Entities {
	const rise = (x1 - x0) / 12;
	return {
		ramp: polygon([x0, y0, x1, y0, x1, y0 - rise], { tone: 'given', fill: 0.3, width: 2.5 }),
		rampR: angle(x1, y0, 90, 180, { r: 16, tone: 'ink' }),
		rampA: arc(x0, y0, 110, 0, 4.76, { tone }),
		rampG: text((x0 + x1) / 2, y0 + 20, '12 m', { size: 18 }),
		rampH: text(x1 + 14, y0 - rise / 2, '1 m', { size: 18, anchor: 'start' }),
		rampT: text(x0 - 12, y0 - 8, theta, { size: 22, tone, anchor: 'end' })
	};
}

/** A small unit circle drawn in scene units, with points at the given angles. */
function inset(
	cx: number,
	cy: number,
	r: number,
	pts: [number, string][],
	height?: string
): Entities {
	const out: Entities = {
		ix: segment(cx - r - 14, cy, cx + r + 14, cy, { tone: 'muted', width: 1.5 }),
		iy: segment(cx, cy - r - 14, cx, cy + r + 14, { tone: 'muted', width: 1.5 }),
		ic: circle(cx, cy, r, { tone: 'ink' })
	};
	pts.forEach(([d, lab], i) => {
		const px = cx + r * Math.cos(rad(d));
		const py = cy - r * Math.sin(rad(d));
		out[`io${i}`] = segment(cx, cy, px, py, { tone: 'blue', width: 2.5 });
		out[`ip${i}`] = dot(px, py, { r: 6, tone: 'blue', label: lab, labelPos: 'above' });
	});
	if (pts.length === 2) {
		const y = cy - r * Math.sin(rad(pts[0]![0]));
		out.ih = segment(cx + r * Math.cos(rad(pts[1]![0])), y, cx + r * Math.cos(rad(pts[0]![0])), y, {
			dashed: true,
			tone: 'accent',
			width: 2
		});
	} else if (height) {
		const px = cx + r * Math.cos(rad(pts[0]![0]));
		// Drawn top to bottom so its label sits outside the circle, clear of the angle label.
		out.ih = segment(px, cy - r * Math.sin(rad(pts[0]![0])), px, cy, {
			dashed: true,
			tone: 'accent',
			width: 2.5,
			label: height
		});
	}
	return out;
}

/** Dots where y = 0.5 crosses the sine curve, each labelled with its angle. */
function crossings(angles: number[]): Entities {
	const out: Entities = {};
	for (const d of angles) {
		out[`x${d}`] = point(G, d, 0.5, { tone: 'result', r: 7 });
		out[`t${d}`] = text(sx(G, d), 185, `${String(d).replace('-', '−')}°`, {
			size: 16,
			tone: 'result'
		});
	}
	return out;
}

const sineAxes = (): Entities => ({ ax: axes(G, { xstep: 90, ystep: 0.5 }) });

/** Step 5: the bright −90°…90° piece and the line y = k crossing it once. */
function restrict(k: number) {
	const a = (Math.asin(k) * 180) / Math.PI;
	return {
		scene: {
			entities: {
				...sineAxes(),
				sine: { ...plot(G, sample(G, sinD, 240), { tone: 'accent', width: 2 }), alpha: 0.25 },
				bright: plot(G, sample(G, sinD, 60, -90, 90), { tone: 'accent', width: 5 }),
				half: line(G, 0, k, { dashed: true, tone: 'blue' }),
				cross: point(G, a, k, {
					tone: 'result',
					r: 9,
					label: `${a.toFixed(1).replace('-', '−')}°`,
					labelPos: 'nw'
				}),
				kl: text(745, sy(G, k) - 18, `y = ${n2(k)}`, { size: 16, tone: 'blue', anchor: 'end' })
			}
		},
		metrics: { ratio: n2(k), angle: `${a.toFixed(1).replace('-', '−')}°`, range: '−90° to 90°' }
	};
}

/** Step 7: a small equal-scale graph of a kept piece, its inverse and y = x. */
function mini(
	id: string,
	x: number,
	lo: number,
	hi: number,
	fn: (v: number) => number,
	inv: (v: number) => number,
	piece: [number, number],
	invDom: [number, number],
	caption: string
): Entities {
	const f: Frame = { x, y: 195, w: 200, h: 200, xmin: lo, xmax: hi, ymin: lo, ymax: hi };
	return {
		[`${id}ax`]: axes(f, { xstep: 1, ystep: 1 }),
		[`${id}yx`]: line(f, 1, 0, { dashed: true, tone: 'muted' }),
		[`${id}f`]: plot(f, sample(f, fn, 60, piece[0], piece[1]), { tone: 'accent', width: 3 }),
		[`${id}i`]: plot(f, sample(f, inv, 60, invDom[0], invDom[1]), { tone: 'result', width: 3 }),
		[`${id}c`]: text(x + 100, 160, caption, { size: 17 })
	};
}

const lesson: LessonInput = {
	id: 'inverse-trig-functions',
	title: 'Inverse trig functions',
	summary:
		'Turn a ratio back into an angle, and find out why the calculator picks only one answer.',
	minutes: 10,
	level: 'intermediate',
	version: 1,
	requires: ['trig-graphs', 'composite-and-inverse-functions'],
	metrics: [
		{ key: 'ratio', label: 'Ratio' },
		{ key: 'angle', label: 'Angle' },
		{ key: 'range', label: 'Output range' }
	],
	goals: [
		{ text: 'Use sin⁻¹, cos⁻¹ and tan⁻¹ to find an angle from a ratio', step: 2 },
		{
			text: 'Explain why each inverse gives only one angle, from a restricted piece of the graph',
			step: 5
		},
		{ text: 'Read the graphs, domains and ranges of the inverse functions', step: 7 }
	],
	steps: [
		{
			short: 'The ramp',
			chapter: 'problem',
			title: 'How steep is the ramp?',
			body: [
				'A wheelchair ramp rises 1 m over 12 m of ground. Many building rules ask for a gentle slope, so you need the angle.',
				'You know $\\tan\\theta = \\dfrac{1}{12} \\approx 0.0833$. But that is a ratio, not an angle. How do you go <b>backwards</b> from the ratio to θ?'
			],
			changes: ['+ ramp triangle', '+ θ = ?'],
			metrics: { ratio: '0.0833', angle: '?', range: '?' },
			scene: {
				entities: {
					...ramp(100, 700, 330, '?', 'unknown'),
					q: text(400, 120, 'θ = ?', { size: 40, tone: 'unknown' }),
					note: text(400, 190, 'tan θ = 1 ÷ 12 ≈ 0.0833', { size: 18, tone: 'muted', bold: false })
				}
			}
		},
		{
			short: 'A reverse machine',
			chapter: 'explore',
			title: 'tan⁻¹ undoes tan',
			body: [
				'The tan machine takes an angle and gives a ratio. The <b>inverse tangent</b> machine runs backwards: it takes a ratio and gives the angle. We write it $\\tan^{-1}$ (or arctan).',
				'$\\theta = \\tan^{-1}(0.0833) \\approx 4.76^\\circ$. In the same way, $\\sin^{-1}$ (arcsin) undoes sin and $\\cos^{-1}$ (arccos) undoes cos.'
			],
			callout: {
				kind: 'concept',
				text: 'An inverse function undoes a function: if tan θ = r, then θ = tan⁻¹ r.'
			},
			changes: ['+ forward machine', '+ reverse machine', '~ θ ? → 4.76°'],
			metrics: { ratio: '0.0833', angle: '4.76°', range: '?' },
			scene: {
				entities: {
					fwd: machine(400, 85, 'tan', { input: 'θ', output: 'ratio', h: 80 }),
					back: machine(400, 205, 'tan⁻¹', {
						input: '≈ 4.76°',
						output: '0.0833',
						reverse: true,
						h: 80,
						tone: 'result'
					}),
					...ramp(160, 640, 360, 'θ ≈ 4.76°', 'result')
				}
			}
		},
		{
			short: 'Not "one over"',
			chapter: 'predict',
			title: 'What is sin⁻¹(0.5)?',
			body: ['Which angle has a sine of 0.5?'],
			revealBody: [
				'<b>30°</b>, because sin 30° = 0.5. The little −1 means "undo", as for any inverse function. It does not mean "1 divided by".'
			],
			callout: {
				kind: 'warn',
				text: 'sin⁻¹x is not 1 ÷ sin x. Write (sin x)⁻¹ if you really mean 1 ÷ sin x.'
			},
			changes: [
				'− ramp',
				'+ question and choices',
				'+ unit circle at 30°',
				'+ comparison with (sin 30°)⁻¹ = 2'
			],
			metrics: { ratio: '0.5', angle: '?', range: '?' },
			predict: {
				question: 'What is sin⁻¹(0.5)?',
				choices: [
					{ text: '30°', correct: true },
					{
						text: '2',
						hint: "That is 1 ÷ 0.5. The −1 here means 'undo sin'. Which angle has sine 0.5?"
					},
					{
						text: '0.5',
						hint: 'That is the ratio you started with. The answer should be an angle.'
					}
				]
			},
			scene: {
				entities: { q: text(300, 110, 'sin⁻¹(0.5) = ?', { size: 40, tone: 'unknown' }) }
			},
			live: ({ revealed }) =>
				revealed
					? {
							scene: {
								entities: {
									q: text(300, 110, 'sin⁻¹(0.5) = 30°', { size: 40, tone: 'result' }),
									neq: text(300, 180, '≠', { size: 34, tone: 'error' }),
									inv: text(300, 250, '(sin 30°)⁻¹ = 1 ÷ 0.5 = 2', { size: 24, tone: 'muted' }),
									...inset(640, 250, 110, [[30, 'P']], '0.5'),
									ia: angle(640, 250, 0, 30, { r: 40, tone: 'unknown', label: '30°' })
								}
							},
							metrics: { ratio: '0.5', angle: '30°', range: '?' }
						}
					: {}
		},
		{
			short: 'Too many answers',
			chapter: 'explore',
			title: 'Which angle? There are lots',
			body: [
				'But 30° is not the only angle with sine 0.5. So is 150°, its mirror image on the unit circle. So are 390°, −210°, and infinitely many more.',
				'A function must give <b>exactly one output</b> for each input. A machine that answered "30°, 150°, 390°, …" would not be a function.'
			],
			changes: ['+ sine graph', '+ line y = 0.5', '+ crossing dots'],
			metrics: { ratio: '0.5', angle: '30°, 150°, …', range: '?' },
			scene: {
				entities: {
					...sineAxes(),
					sine: plot(G, sample(G, sinD, 240), { tone: 'accent' }),
					half: line(G, 0, 0.5, { dashed: true, tone: 'blue' }),
					...crossings([-330, -210, 30, 150]),
					more: segment(744, sy(G, 0.5), 778, sy(G, 0.5), {
						tone: 'blue',
						width: 2.5,
						arrow: 'end'
					}),
					morel: text(775, 414, '390°, 510°, … off-screen', {
						size: 15,
						anchor: 'end',
						tone: 'muted'
					}),
					...inset(690, 62, 40, [
						[30, ''],
						[150, '']
					]),
					il: text(632, 62, '30° and 150°: height 0.5', { size: 15, anchor: 'end', bold: false })
				}
			}
		},
		{
			short: 'Keep one piece',
			chapter: 'derive',
			title: 'Restrict the graph so each height appears once',
			body: [
				'The fix: keep only one piece of the sine graph, the piece from −90° to 90°. On it, sine climbs steadily from −1 to 1 and hits <b>every height exactly once</b>.',
				'Now each ratio has one angle, so the reverse machine is a true function. So $\\sin^{-1}$ always answers between −90° and 90° (−π⁄2 to π⁄2). This one answer is called the <b>principal value</b>.'
			],
			changes: ['~ sine graph dimmed except −90° to 90°'],
			metrics: { ratio: '0.5', angle: '30°', range: '−90° to 90°' },
			interact: {
				kind: 'slider',
				controls: [{ key: 'k', label: 'height k', min: -1, max: 1, step: 0.05, value: 0.5 }]
			},
			scene: { entities: {} },
			live: (v) => restrict(Number(v.k))
		},
		{
			short: 'Graph of sin⁻¹',
			chapter: 'explore',
			title: 'Reflect the piece in y = x',
			body: [
				'The graph of an inverse is the original graph <b>reflected in the line y = x</b>, because inputs and outputs swap.',
				'So $y = \\sin^{-1}x$ starts at (−1, −π⁄2) and rises to (1, π⁄2). It only takes inputs from −1 to 1, because a sine is never bigger than 1 or smaller than −1. So sin⁻¹(2) has no value.'
			],
			changes: ['~ axes in radians, equal scale', '+ line y = x', '+ reflected graph y = sin⁻¹ x'],
			metrics: { ratio: '–', angle: '–', range: '−π⁄2 to π⁄2' },
			scene: {
				entities: {
					ax: axes(F6, { xstep: 1, ystep: 1, xlabel: '$x$' }),
					yx: line(F6, 1, 0, { dashed: true, tone: 'muted' }),
					bright: plot(F6, sample(F6, Math.sin, 60, -Math.PI / 2, Math.PI / 2), {
						tone: 'accent',
						width: 4
					}),
					inv: plot(F6, sample(F6, Math.asin, 80, -1, 1), { tone: 'result', width: 4 }),
					e1: point(F6, -1, -Math.PI / 2, { tone: 'result', label: '(−1, −π⁄2)', labelPos: 'se' }),
					e2: point(F6, 1, Math.PI / 2, { tone: 'result', label: '(1, π⁄2)', labelPos: 'nw' }),
					k1: text(625, 90, 'y = sin⁻¹ x', { size: 22, tone: 'result' }),
					k2: text(625, 140, 'y = sin x, −π⁄2 to π⁄2', { size: 17, tone: 'accent' }),
					k3: text(625, 180, 'y = x (the mirror)', { size: 17, tone: 'muted' }),
					dom: text(625, 260, 'domain: −1 to 1', { size: 20 }),
					rng: text(625, 300, 'range: −π⁄2 to π⁄2', { size: 20 })
				}
			}
		},
		{
			short: 'cos⁻¹ and tan⁻¹',
			chapter: 'insight',
			title: 'Each inverse keeps a different piece',
			body: [
				'Cosine repeats too, so it also keeps one piece: from 0° to 180°, where it falls once from 1 to −1. So $\\cos^{-1}$ answers between 0° and 180°.',
				'Tangent keeps the piece strictly between −90° and 90°. There it rises once through every number, however big or small. So $\\tan^{-1}$ accepts <b>any</b> number and answers strictly between −90° and 90°.'
			],
			callout: {
				kind: 'tip',
				text: 'Example: cos⁻¹(−0.5) = 120°, which is inside 0° to 180°. And tan⁻¹(1) = 45°.'
			},
			changes: ['− big graph', '+ table of the three inverses', '+ mini plots'],
			metrics: { ratio: '–', angle: '–', range: 'depends on the inverse' },
			scene: {
				entities: {
					inv: table(
						40,
						25,
						[
							['sin⁻¹: input −1 to 1 → output −90° to 90°'],
							['cos⁻¹: input −1 to 1 → output 0° to 180°'],
							['tan⁻¹: any input → output between −90° and 90°']
						],
						{ colW: 720, header: false, rowH: 36 }
					),
					...mini(
						'ms',
						50,
						-2,
						2,
						Math.sin,
						Math.asin,
						[-Math.PI / 2, Math.PI / 2],
						[-1, 1],
						'sin and sin⁻¹'
					),
					...mini(
						'mc',
						300,
						-1.5,
						3.5,
						Math.cos,
						Math.acos,
						[0, Math.PI],
						[-1, 1],
						'cos and cos⁻¹'
					),
					...mini('mt', 550, -3, 3, Math.tan, Math.atan, [-1.5, 1.5], [-3, 3], 'tan and tan⁻¹'),
					key: text(400, 420, 'orange: the kept piece · green: its inverse · dashed: y = x', {
						size: 14,
						tone: 'muted',
						bold: false
					})
				}
			}
		},
		{
			short: 'Undo, but not quite',
			chapter: 'predict',
			title: 'What is sin⁻¹(sin 150°)?',
			body: ['Feed 150° into sin, then feed the answer into sin⁻¹. Do you get 150° back?'],
			revealBody: [
				'sin 150° = 0.5, and sin⁻¹(0.5) is the principal value, <b>30°</b>. sin⁻¹ can only answer between −90° and 90°, so it cannot give 150°. To find all angles, use the graph or the unit circle: here 30° and 180° − 30° = 150°.'
			],
			changes: ['+ chained machines', '+ inset circle with 150° and 30°'],
			metrics: { ratio: '0.5', angle: '?', range: '?' },
			predict: {
				question: 'What is sin⁻¹(sin 150°)?',
				choices: [
					{ text: '30°', correct: true },
					{
						text: '150°',
						hint: 'sin⁻¹ only answers between −90° and 90°. Which angle in that range has sine 0.5?'
					},
					{
						text: '0.5',
						hint: '0.5 is the ratio in the middle of the chain. The last machine turns it back into an angle.'
					}
				]
			},
			scene: {
				entities: {
					m1: machine(400, 75, 'sin', { input: '150°', output: '0.5', w: 150, h: 70 }),
					m2: machine(400, 185, 'sin⁻¹', {
						input: '0.5',
						output: '?',
						w: 150,
						h: 70,
						tone: 'unknown'
					}),
					...inset(400, 340, 70, [
						[30, '30°'],
						[150, '150°']
					])
				}
			},
			live: ({ revealed }) =>
				revealed
					? {
							scene: {
								entities: {
									m1: machine(400, 75, 'sin', { input: '150°', output: '0.5', w: 150, h: 70 }),
									m2: machine(400, 185, 'sin⁻¹', {
										input: '0.5',
										output: '30°',
										w: 150,
										h: 70,
										tone: 'result'
									}),
									...inset(400, 340, 70, [
										[30, '30°'],
										[150, '150°']
									])
								}
							},
							metrics: { ratio: '0.5', angle: '30°', range: '−90° to 90°' }
						}
					: {}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>sin⁻¹, cos⁻¹, tan⁻¹ turn a ratio back into an angle. The −1 means "undo", not "1 ÷".</li><li>Trig functions repeat, so each inverse keeps one piece of the graph and gives one principal value.</li><li>sin⁻¹: −90° to 90°. cos⁻¹: 0° to 180°. tan⁻¹: between −90° and 90°, for any input.</li><li>sin⁻¹ and cos⁻¹ only accept inputs from −1 to 1.</li><li>For every solution, use the graph or the unit circle as well as the calculator.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'You have finished trigonometry. Next, cos⁻¹ returns in the dot product, where it finds the angle between two arrows.'
			},
			changes: ['+ summary machines', '+ ramp'],
			metrics: { ratio: '0.0833', angle: '4.76°', range: '−90° to 90°' },
			scene: {
				entities: {
					s1: machine(360, 60, 'sin⁻¹', { input: '−1 to 1', output: '−90° to 90°', w: 150, h: 64 }),
					s2: machine(360, 150, 'cos⁻¹', { input: '−1 to 1', output: '0° to 180°', w: 150, h: 64 }),
					s3: machine(360, 240, 'tan⁻¹', { input: 'any', output: '(−90°, 90°)', w: 150, h: 64 }),
					...ramp(160, 640, 380, 'θ ≈ 4.76°', 'result')
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'What is $\\cos^{-1}(-0.5)$?',
			choices: [{ text: '−60°' }, { text: '60°' }, { text: '120°', correct: true }],
			explain:
				'cos⁻¹ gives an angle from 0° to 180°. cos 60° = 0.5, and cos is negative in quadrant II, so the answer is 180° − 60° = 120°.'
		},
		{
			kind: 'choice',
			question: 'What does $\\sin^{-1}(2)$ give?',
			choices: [
				{ text: 'no angle at all', correct: true },
				{ text: '30°, because $\\frac{1}{2}$ gives 30°' },
				{ text: '0.5, because the −1 means 1 ÷ 2' }
			],
			explain:
				'sin θ is never more than 1, so sin⁻¹ only accepts inputs from −1 to 1. And the −1 means undo, not 1 ÷.'
		}
	]
};

export default lesson;
