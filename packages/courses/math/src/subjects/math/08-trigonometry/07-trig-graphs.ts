import type { Entity } from '@dfs/engine';
import {
	axes,
	circle,
	counter,
	dot,
	line,
	panel,
	plot,
	point,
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
 * Storyboard: curriculum/08-trigonometry/07-trig-graphs.md
 * Unit circle on the left (centre (140, 260), 90 px per unit) and the graph
 * on the right with the same 90 px per unit, so a horizontal link line
 * carries P's height straight across. The sine curve keeps the id `trail`
 * in every step, so it extends, slides onto the cosine and stretches.
 * Radian names (π⁄2, π, …) sit in a row above the graph, because the axes
 * only print numbers.
 */

type Entities = Record<string, Entity>;

/** The unit circle's frame: equal scale, 90 px per unit. */
const CF: Frame = { x: 50, y: 170, w: 180, h: 180, xmin: -1, xmax: 1, ymin: -1, ymax: 1 };
const G360: Frame = { x: 280, y: 125, w: 480, h: 270, xmin: 0, xmax: 360, ymin: -1.5, ymax: 1.5 };
const G720: Frame = { ...G360, xmax: 720 };
const GT: Frame = { ...G360, ymin: -4, ymax: 4 };
/** Steps 7–8: the circle steps aside and the graph widens. */
const GA: Frame = { x: 120, y: 65, w: 640, h: 360, xmin: 0, xmax: 360, ymin: -3, ymax: 3 };
const G8: Frame = { x: 120, y: 125, w: 640, h: 270, xmin: 0, xmax: 360, ymin: -1.5, ymax: 1.5 };
/** Step 9: the Ferris wheel graph, t in seconds and h in metres. */
const GW: Frame = { x: 300, y: 175, w: 460, h: 220, xmin: 0, xmax: 120, ymin: 0, ymax: 24 };

const rad = (d: number) => (d * Math.PI) / 180;
const sinD = (d: number) => Math.sin(rad(d));
const cosD = (d: number) => Math.cos(rad(d));
const tanD = (d: number) => (Math.abs(cosD(d)) < 1e-9 ? NaN : Math.tan(rad(d)));

const n3 = (v: number) => {
	const r = Math.round(v * 1000) / 1000;
	return String(r === 0 ? 0 : r).replace('-', '−');
};

/** The unit circle with its two axis lines. */
const unitCircle = (): Entities => ({
	cx1: segment(30, 260, 250, 260, { tone: 'muted', width: 1.5 }),
	cy1: segment(140, 150, 140, 370, { tone: 'muted', width: 1.5 }),
	uc: circle(140, 260, 90, { tone: 'ink' })
});

/** P at `d` degrees on the unit circle, with its radius. */
const pointP = (d: number, label = 'P'): Entities => ({
	op: segment(140, 260, sx(CF, cosD(d)), sy(CF, sinD(d)), { tone: 'blue', width: 3 }),
	P: point(CF, cosD(d), sinD(d), {
		tone: 'blue',
		r: 9,
		label,
		labelPos: sinD(d) >= -1e-9 ? (cosD(d) >= 0 ? 'ne' : 'nw') : cosD(d) >= 0 ? 'se' : 'sw'
	})
});

/** Radian names above the graph at each multiple of `every` degrees. */
function radians(f: Frame, every: number): Entities {
	const names: Record<number, string> = {
		90: 'π⁄2',
		180: 'π',
		270: '3π⁄2',
		360: '2π',
		450: '5π⁄2',
		540: '3π',
		630: '7π⁄2',
		720: '4π'
	};
	const out: Entities = {};
	for (let d = every; d <= f.xmax; d += every)
		out[`r${d}`] = text(sx(f, d), f.y - 14, names[d] ?? '', { size: 15, tone: 'muted' });
	return out;
}

const sineCurve = (f: Frame, to = f.xmax, o: { a?: number; b?: number; shift?: number } = {}) =>
	sample(
		f,
		(t) => (o.a ?? 1) * sinD((o.b ?? 1) * t + (o.shift ?? 0)),
		Math.max(2, Math.ceil(to / 3)),
		0,
		to
	);

/** Step 2: P at θ, the link line and the traced curve up to θ. */
function trace(th: number) {
	const G = th <= 360 ? G360 : G720;
	const s = sinD(th);
	const gx = sx(G, th);
	const keys: Entities = {};
	const marks: [number, string, 'above' | 'below'][] = [
		[90, '1', 'above'],
		[180, '0', 'above'],
		[270, '−1', 'below'],
		[360, '0', 'above']
	];
	for (const [k, lab, pos] of marks)
		if (th >= k)
			keys[`k${k}`] = dot(sx(G, k), sy(G, sinD(k)), {
				r: 5,
				tone: 'accent',
				label: Math.abs(th - k) < 25 ? undefined : lab,
				labelPos: pos
			});
	return {
		scene: {
			entities: {
				ax: axes(G, { xstep: 90, ystep: 0.5 }),
				...radians(G, th <= 360 ? 90 : 180),
				...unitCircle(),
				trail: plot(G, sineCurve(G, th), { tone: 'accent' }),
				...keys,
				link: segment(sx(CF, cosD(th)), sy(CF, s), gx, sy(G, s), {
					dashed: true,
					tone: 'muted',
					width: 2
				}),
				...pointP(th),
				gdot: point(G, th, s, {
					tone: 'accent',
					r: 8,
					label: n3(s),
					labelPos: `${s >= 0 ? 'n' : 's'}${gx > 680 ? 'w' : 'e'}` as const
				})
			}
		},
		metrics: { theta: `${th}°`, amp: '?', period: '?' }
	};
}

/** Step 7: y = a sin θ with a grey ghost of y = sin θ. */
function stretch(a: number) {
	const top = a >= 0 ? 90 : 270;
	const out: Entities = {
		ax: axes(GA, { xstep: 90, ystep: 1 }),
		ghost: plot(GA, sineCurve(GA), { tone: 'muted', width: 2 }),
		trail: plot(GA, sineCurve(GA, 360, { a }), { tone: 'accent' }),
		lab: text(700, 90, `$y = ${n3(a)}\\sin\\theta$`, { size: 20, tone: 'accent' })
	};
	if (a !== 0) {
		out.amp = segment(sx(GA, top), sy(GA, 0), sx(GA, top), sy(GA, Math.abs(a)), {
			tone: 'result',
			width: 3,
			arrow: 'both'
		});
		out.ampl = text(sx(GA, top), sy(GA, Math.abs(a)) - 22, `amplitude ${n3(Math.abs(a))}`, {
			size: 16,
			tone: 'result'
		});
	}
	if (a < 0)
		out.tip = text(340, 36, 'A minus sign reflects the wave in the θ-axis', {
			size: 16,
			tone: 'accent',
			bold: false
		});
	return {
		scene: { entities: out },
		metrics: { theta: '–', amp: n3(Math.abs(a)), period: '360°' }
	};
}

const tanCurve = (f: Frame) => {
	const pts: number[] = [];
	for (let i = 0; i <= 720; i++) pts.push(i / 2, tanD(i / 2));
	return plot(f, pts, { tone: 'unknown' });
};

/** A small labelled graph for the recap. */
function mini(
	id: string,
	y: number,
	ymax: number,
	pts: (f: Frame) => number[],
	tone: 'accent' | 'blue' | 'unknown',
	name: string,
	period: string
): Entities {
	const f: Frame = { x: 330, y, w: 330, h: 100, xmin: 0, xmax: 360, ymin: -ymax, ymax };
	return {
		[`${id}ax`]: axes(f, { xstep: 90, ystep: ymax === 1.5 ? 1 : 3 }),
		[id]: plot(f, pts(f), { tone, width: 2.5 }),
		[`${id}n`]: text(722, y + 36, name, { size: 16, tone }),
		[`${id}p`]: text(722, y + 64, period, { size: 15, bold: false })
	};
}

const lesson: LessonInput = {
	id: 'trig-graphs',
	title: 'Unrolling the circle into waves',
	summary: 'Let a point go round the unit circle, plot its height, and watch the sine wave appear.',
	minutes: 10,
	level: 'intermediate',
	version: 1,
	requires: ['the-unit-circle', 'graph-transformations'],
	metrics: [
		{ key: 'theta', label: 'θ' },
		{ key: 'amp', label: 'Amplitude' },
		{ key: 'period', label: 'Period' }
	],
	goals: [
		{ text: 'Build the graph of y = sin θ from the height of a point on the unit circle', step: 2 },
		{ text: 'Read amplitude and period, and explain why the wave repeats', step: 4 },
		{ text: 'Draw y = cos θ and y = tan θ, and stretch waves with y = a sin(bθ)', step: 8 }
	],
	steps: [
		{
			short: 'Ferris wheel',
			chapter: 'problem',
			title: 'What shape does a Ferris wheel make in time?',
			body: [
				'A seat on a Ferris wheel starts level with the centre and goes round, anticlockwise, again and again.',
				"If you plot the seat's height against time, what shape do you get? A zigzag? Hills? Something smoother?"
			],
			changes: ['+ wheel with seat', '+ empty graph'],
			metrics: { theta: '0°', amp: '?', period: '?' },
			scene: {
				entities: {
					ax: axes(G360, { xstep: 1000, ystep: 10, grid: false, xlabel: 'time', ylabel: 'height' }),
					s1: segment(140, 260, 140, 170, { tone: 'muted', width: 2 }),
					s2: segment(140, 260, 50, 260, { tone: 'muted', width: 2 }),
					s3: segment(140, 260, 140, 350, { tone: 'muted', width: 2 }),
					s4: segment(140, 260, 230, 260, { tone: 'muted', width: 2 }),
					uc: circle(140, 260, 90, { tone: 'ink' }),
					hub: dot(140, 260, { r: 6, tone: 'ink' }),
					seat: counter(230, 260, { tone: 'given', r: 14 }),
					q: text(520, 70, 'graph = ?', { size: 26, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Trace the height',
			chapter: 'explore',
			title: 'Carry the height across to a graph',
			body: [
				'The height of P above the centre is its y-coordinate, sin θ. As P turns, carry that height across to the graph at the matching angle.',
				'Up to 1 at 90°, back to 0 at 180°, down to −1 at 270°, and back to 0 at 360°. The trail is a smooth wave called the <b>sine curve</b>.'
			],
			changes: ['~ wheel → unit circle with P', '+ link line', '+ traced sine curve'],
			metrics: { theta: '360°', amp: '?', period: '?' },
			interact: {
				kind: 'slider',
				controls: [{ key: 'th', label: 'θ (degrees)', min: 0, max: 720, step: 5, value: 360 }]
			},
			scene: { entities: {} },
			live: (v) => trace(Number(v.th))
		},
		{
			short: 'Where is the top?',
			chapter: 'predict',
			title: 'Where does the wave peak?',
			body: ['Without looking at the curve, at which angle is the wave highest?'],
			revealBody: [
				'P is highest at the top of the circle, a quarter turn round. So the peak is at <b>θ = 90°</b> (π⁄2), where sin θ = 1.'
			],
			changes: ['− curve (temporarily)', '+ three candidate dots', '~ peak at 90° confirmed'],
			metrics: { theta: '90°', amp: '?', period: '?' },
			predict: {
				question: 'At which angle is the wave highest?',
				choices: [
					{ text: '90°', correct: true },
					{
						text: '45°',
						hint: 'At 45°, P is still climbing. Where is the very top of the circle?'
					},
					{
						text: '180°',
						hint: 'At 180°, P is on the left, level with the centre. Its height is 0.'
					}
				]
			},
			scene: {
				entities: {
					ax: axes(G360, { xstep: 90, ystep: 0.5 }),
					...radians(G360, 90),
					...unitCircle(),
					trail: plot(G360, sineCurve(G360, 0), { tone: 'accent' }),
					...pointP(0),
					gdot: point(G360, 0, 0, { tone: 'accent', r: 8 }),
					c45: point(G360, 45, 0, { tone: 'unknown', r: 8, label: '?', labelPos: 'ne' }),
					c90: point(G360, 90, 0, { tone: 'unknown', r: 8, label: '?', labelPos: 'ne' }),
					c180: point(G360, 180, 0, { tone: 'unknown', r: 8, label: '?', labelPos: 'ne' })
				}
			},
			live: ({ revealed }) =>
				revealed
					? {
							scene: {
								entities: {
									ax: axes(G360, { xstep: 90, ystep: 0.5 }),
									...radians(G360, 90),
									...unitCircle(),
									trail: plot(G360, sineCurve(G360), { tone: 'accent' }),
									link: segment(140, 170, sx(G360, 90), sy(G360, 1), {
										dashed: true,
										tone: 'muted',
										width: 2
									}),
									...pointP(90),
									c90: point(G360, 90, 1, {
										tone: 'result',
										r: 12,
										label: '(90°, 1)',
										labelPos: 'ne'
									})
								}
							},
							metrics: { theta: '90°', amp: '?', period: '?' }
						}
					: {}
		},
		{
			short: 'Why it repeats',
			chapter: 'prove',
			title: 'Amplitude and period',
			body: [
				'The wave never goes higher than 1 or lower than −1, because P stays on a circle of radius 1. Its greatest distance from the middle line is called the <b>amplitude</b>: here, 1.',
				'After a full turn, P is back where it started. So $\\sin(\\theta + 360^\\circ) = \\sin\\theta$, and the wave repeats every 360° (2π). That length is the <b>period</b>.'
			],
			callout: { kind: 'insight', text: 'Every repeat of the wave is one more lap of the circle.' },
			changes: ['~ graph extended to 720°', '+ amplitude arrow', '+ period arrow'],
			metrics: { theta: '720°', amp: 1, period: '360°' },
			scene: {
				entities: {
					ax: axes(G720, { xstep: 90, ystep: 0.5 }),
					...radians(G720, 180),
					...unitCircle(),
					trail: plot(G720, sineCurve(G720), { tone: 'accent' }),
					amp: segment(sx(G720, 90), sy(G720, 0), sx(G720, 90), sy(G720, 1), {
						tone: 'result',
						width: 3,
						arrow: 'both'
					}),
					ampl: text(sx(G720, 90), sy(G720, 1) - 22, 'amplitude 1', { size: 16, tone: 'result' }),
					per: segment(sx(G720, 0), sy(G720, -1.25), sx(G720, 360), sy(G720, -1.25), {
						tone: 'blue',
						width: 3,
						arrow: 'both'
					}),
					perl: text(sx(G720, 180), sy(G720, -1.25) + 16, 'period 360° = 2π', {
						size: 16,
						tone: 'blue'
					}),
					ghost: {
						...point(CF, cosD(45), sinD(45), {
							tone: 'unknown',
							r: 14,
							hollow: true,
							label: 'θ + 360°',
							labelPos: 'se'
						}),
						alpha: 0.6
					},
					...pointP(45)
				}
			}
		},
		{
			short: 'Cosine wave',
			chapter: 'derive',
			title: 'Cos is the same wave, slid along',
			body: [
				'Now plot the x-coordinate, cos θ. It starts at 1, falls to −1 at 180°, and climbs back. Same shape as sine, starting from the top.',
				"Why? Turn P a further quarter turn. The quarter turn swings its old x-shadow up to vertical, so P's new height equals its old x. So $\\cos\\theta = \\sin(\\theta + 90^\\circ)$: the cos curve is the sin curve <b>slid 90° to the left</b>."
			],
			changes: ['+ cosine curve', '~ sine curve slides left 90° onto it', '+ check table'],
			metrics: { theta: '0°', amp: 1, period: '360°' },
			scene: {
				entities: {
					ax: axes(G360, { xstep: 90, ystep: 0.5 }),
					...unitCircle(),
					cos: plot(G360, sample(G360, cosD, 120), { tone: 'blue', width: 7 }),
					trail: plot(G360, sineCurve(G360, 360, { shift: 90 }), {
						tone: 'accent',
						dashed: true,
						width: 3
					}),
					xs: segment(140, 260, 230, 260, { tone: 'result', width: 5 }),
					...pointP(0),
					check: table(
						360,
						20,
						[
							['θ', '0°', '90°', '180°', '270°'],
							['cos θ', '1', '0', '−1', '0'],
							['sin(θ + 90°)', '1', '0', '−1', '0']
						],
						{ colW: [130, 60, 60, 60, 60], rowH: 30, size: 15 }
					)
				}
			}
		},
		{
			short: 'Tangent graph',
			chapter: 'explore',
			title: 'tan θ shoots off to infinity',
			body: [
				'tan θ = sin θ ÷ cos θ. Near 90°, cos θ gets very close to 0, and dividing by a tiny number gives a huge result. At exactly 90° there is <b>no value</b>.',
				'So the tan graph climbs up a wall at 90° and 270°. These walls are called <b>asymptotes</b>: lines the graph gets closer and closer to but never touches. Tan repeats every 180°.'
			],
			changes: ['~ sine and cosine dimmed', '+ tangent curve', '+ asymptotes at 90° and 270°'],
			metrics: { theta: '90°', amp: '–', period: '180°' },
			scene: {
				entities: {
					ax: axes(GT, { xstep: 90, ystep: 1 }),
					...radians(GT, 90),
					...unitCircle(),
					cos: { ...plot(GT, sample(GT, cosD, 120), { tone: 'blue', width: 2 }), alpha: 0.3 },
					trail: { ...plot(GT, sineCurve(GT), { tone: 'accent', width: 2 }), alpha: 0.3 },
					a90: line(GT, 0, 90, { vertical: true, dashed: true, tone: 'muted' }),
					a270: line(GT, 0, 270, { vertical: true, dashed: true, tone: 'muted' }),
					nv90: text(sx(GT, 90) + 8, 142, 'no value', { size: 15, anchor: 'start', tone: 'muted' }),
					nv270: text(sx(GT, 270) + 8, 142, 'no value', {
						size: 15,
						anchor: 'start',
						tone: 'muted'
					}),
					tan: tanCurve(GT),
					xs: segment(140, 260, sx(CF, cosD(85)), 260, { tone: 'result', width: 5 }),
					...pointP(85)
				}
			}
		},
		{
			short: 'Taller and shorter',
			chapter: 'technique',
			title: 'y = a sin θ: stretch up and down',
			body: [
				'Multiply the whole sine by a number a: $y = a\\sin\\theta$. Every height is multiplied by a, so the wave gets taller or shorter.',
				'With a = 3, the wave goes from −3 to 3: the amplitude is 3. The period does not change; the peaks stay at the same angles.'
			],
			changes: ['− tangent', '+ slider a', '~ curve stretches vertically'],
			metrics: { theta: '–', amp: 3, period: '360°' },
			interact: {
				kind: 'slider',
				controls: [{ key: 'a', label: 'a', min: -3, max: 3, step: 0.5, value: 3 }]
			},
			scene: { entities: {} },
			live: (v) => stretch(Number(v.a))
		},
		{
			short: 'Squash sideways',
			chapter: 'predict',
			title: 'What does the 2 do in y = sin 2θ?',
			body: [
				'In $y = \\sin 2\\theta$, the angle is doubled before taking the sine. What is its period?'
			],
			revealBody: [
				'P now goes round <b>twice as fast</b>, so it finishes a lap by θ = 180°. The period is 360° ÷ 2 = <b>180°</b>, and the height is still 1. In general, $y = a\\sin(b\\theta)$ (with b positive) has amplitude |a| and period 360° ÷ b.'
			],
			callout: {
				kind: 'warn',
				text: 'sin 2θ is not 2 sin θ. At θ = 45°: sin 90° = 1, but 2 × sin 45° ≈ 1.41. A number inside squashes the wave sideways; a number outside stretches it up and down.'
			},
			changes: ['+ curve y = sin 2θ', '~ period arrow 360° → 180°'],
			metrics: { theta: '45°', amp: '?', period: '?' },
			predict: {
				question: 'What is the period of y = sin 2θ?',
				choices: [
					{ text: '180°', correct: true },
					{
						text: '720°',
						hint: 'Doubling the angle makes P go round faster, not slower. Faster laps mean shorter repeats.'
					},
					{
						text: '360°, but twice as tall',
						hint: 'The 2 is inside the sine. It changes the angle, not the height.'
					}
				]
			},
			scene: {
				entities: {
					ax: axes(G8, { xstep: 90, ystep: 0.5 }),
					ghost: plot(G8, sineCurve(G8), { tone: 'muted', width: 2, label: 'sin θ' }),
					q: text(440, 90, '$y = \\sin 2\\theta$: period = ?', {
						size: 22,
						tone: 'unknown',
						w: 320
					})
				}
			},
			live: ({ revealed }) =>
				revealed
					? {
							scene: {
								entities: {
									ax: axes(G8, { xstep: 90, ystep: 0.5 }),
									ghost: plot(G8, sineCurve(G8), { tone: 'muted', width: 2, label: 'sin θ' }),
									trail: plot(G8, sineCurve(G8, 360, { b: 2 }), {
										tone: 'accent',
										dots: [45, 1, 225, 1]
									}),
									q: text(440, 90, '$y = \\sin 2\\theta$: period 180°', {
										size: 22,
										tone: 'accent',
										w: 320
									}),
									per: segment(sx(G8, 0), sy(G8, -1.25), sx(G8, 180), sy(G8, -1.25), {
										tone: 'blue',
										width: 3,
										arrow: 'both'
									}),
									perl: text(sx(G8, 90), sy(G8, -1.25) + 16, 'period 180°', {
										size: 16,
										tone: 'blue'
									})
								}
							},
							metrics: { theta: '45°', amp: 1, period: '180°' }
						}
					: {}
		},
		{
			short: 'Back to the wheel',
			chapter: 'technique',
			title: 'A formula for the Ferris wheel',
			body: [
				'The wheel has radius 10 m, its centre is 12 m up, and it turns once every 60 s. Each second it turns 360° ÷ 60 = 6°, so after t seconds the angle is 6t degrees.',
				"The seat's height is the centre's height plus 10 × sin of the angle: $h = 12 + 10\\sin(6t^\\circ)$. It peaks at <b>22 m</b> after 15 s and dips to 2 m at 45 s."
			],
			callout: {
				kind: 'tip',
				text: 'The + 12 slides the whole wave up (a translation), as in graph transformations.'
			},
			changes: ['− squash demo', '+ wheel model graph'],
			metrics: { theta: '6t°', amp: '10 m', period: '60 s' },
			scene: {
				entities: {
					ground: segment(25, 368, 270, 368, { width: 3 }),
					leg1: segment(160, 260, 115, 368, { tone: 'muted', width: 3 }),
					leg2: segment(160, 260, 205, 368, { tone: 'muted', width: 3 }),
					uc: circle(160, 260, 90, { tone: 'ink' }),
					rad10: segment(160, 260, 250, 260, { tone: 'blue', width: 3, label: '10 m' }),
					hub: dot(160, 260, { r: 6, tone: 'ink' }),
					seat: counter(250, 260, { tone: 'given', r: 14 }),
					up12: segment(40, 368, 40, 260, { tone: 'result', width: 2.5, arrow: 'both' }),
					up12l: text(52, 318, '12 m', { size: 16, tone: 'result', anchor: 'start' }),
					ax: axes(GW, { xstep: 15, ystep: 6, ylabel: 'h (m)' }),
					tl: text(770, 376, 't (s)', { size: 15, anchor: 'end', bold: true }),
					mid: line(GW, 0, 12, { dashed: true, tone: 'muted' }),
					trail: plot(
						GW,
						sample(GW, (t) => 12 + 10 * sinD(6 * t), 240),
						{ tone: 'accent' }
					),
					max: point(GW, 15, 22, { tone: 'result', label: 'max 22 m', labelPos: 'ne' }),
					min: point(GW, 45, 2, { tone: 'blue', label: 'min 2 m', labelPos: 'ne' }),
					model: panel(
						300,
						20,
						460,
						[
							'one turn = 60 s → θ = 6t degrees',
							'height = 12 + 10 sin θ',
							'$h = 12 + 10\\sin(6t^\\circ)$'
						],
						{ size: 17, lineH: 30, highlight: 2 }
					)
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>The height of a point going round the unit circle traces y = sin θ; its x-coordinate traces y = cos θ.</li><li>Both waves have amplitude 1 and period 360° (2π), because a full turn brings P back.</li><li>cos θ = sin(θ + 90°): the cos wave is the sin wave slid 90° left.</li><li>tan θ has period 180° and no value at 90°, 270°, … (asymptotes).</li><li>y = a sin(bθ): amplitude |a|, period 360° ÷ b. sin 2θ ≠ 2 sin θ.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: use the unit circle and Pythagoras to prove sin²θ + cos²θ = 1.'
			},
			changes: ['+ three mini graphs'],
			metrics: { theta: '–', amp: 1, period: '360°' },
			scene: {
				entities: {
					...unitCircle(),
					...pointP(30),
					...mini('trail', 30, 1.5, (f) => sineCurve(f), 'accent', 'y = sin θ', 'period 360°'),
					...mini('cos', 170, 1.5, (f) => sample(f, cosD, 120), 'blue', 'y = cos θ', 'period 360°'),
					...mini(
						'tan',
						310,
						3,
						() => {
							const pts: number[] = [];
							for (let i = 0; i <= 720; i++) pts.push(i / 2, tanD(i / 2));
							return pts;
						},
						'unknown',
						'y = tan θ',
						'period 180°'
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'What are the amplitude and period of $y = 3\\sin 2\\theta$?',
			choices: [
				{ text: 'amplitude 6, period 180°' },
				{ text: 'amplitude 3, period 180°', correct: true },
				{ text: 'amplitude 3, period 720°' }
			],
			explain:
				'In $y = a\\sin(b\\theta)$ the amplitude is |a| = 3 and the period is 360° ÷ b = 360° ÷ 2 = 180°.'
		},
		{
			kind: 'number',
			question: 'What is the period of $y = \\sin 3\\theta$, in degrees?',
			answer: 120,
			unit: '°',
			explain: 'The 3 squeezes the wave so it repeats 3 times per 360°: 360° ÷ 3 = 120°.'
		}
	]
};

export default lesson;
