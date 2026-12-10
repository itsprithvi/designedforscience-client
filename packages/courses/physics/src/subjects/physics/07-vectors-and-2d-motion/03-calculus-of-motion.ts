import type { Entity } from '@dfs/engine';
import {
	axes,
	counter,
	line,
	lineThrough,
	panel,
	plot,
	point,
	polygon,
	riemann,
	riemannHeights,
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
 * Storyboard: curriculum/07-vectors-and-2d-motion/03-calculus-of-motion.md
 * No physics kit yet: the auto is a polygon on a segment road, its strobe
 * dots are counters. The auto moves as x = t² (so v = 2t, a = 2 m/s²); the
 * sprinter's velocity is v = 11(1 − e^(−t/0.9)) m/s, whose area over 10 s is
 * 100.1 m. Persistent ids: graph, curve, P, Q, chord, tan, card (x–t steps);
 * vgraph, vline, vP (the auto's velocity-time graph); sgraph, scurve
 * (the sprinter).
 */

type Entities = Record<string, Entity>;

// ---- Physics (every number on screen comes from here) ----
const T0 = 4; // s, the moment we ask about
const pos = (t: number) => t * t; // m
const vel = (t: number) => 2 * t; // m/s
const V0 = vel(T0); // 8 m/s
const X0 = pos(T0); // 16 m

const VMAX = 11; // m/s
const TAU = 0.9; // s
const sprint = (t: number) => VMAX * (1 - Math.exp(-t / TAU));
const RACE = 10; // s
const RACE_X = VMAX * (RACE - TAU * (1 - Math.exp(-RACE / TAU))); // 100.1 m
/** Left-end strips over 0–10 s: total area in m. */
const strips = (n: number) =>
	riemannHeights(sprint, 0, RACE, n, 'left').reduce((s, h) => s + (h * RACE) / n, 0);

/** 2 → "2", 0.5 → "0.5", 4.25 → "4.25", 8.009… → "8.01". */
const num = (v: number) => String(Number(v.toFixed(2)));

const GAPS = [2, 1, 0.5, 0.1, 0.01];
const avgOver = (d: number) => (pos(T0 + d) - X0) / d;

// ---- Step 1: the road ----
const ROAD = 250;
const PX = 26; // scene units per metre
const RX = (m: number) => 70 + PX * m;

const road = (): Entities => {
	const out: Entities = {
		q: text(400, 70, 'How fast is it going at exactly 4 s?', { size: 22 }),
		qv: text(400, 125, '? m/s', { size: 40, tone: 'unknown' }),
		road: segment(40, ROAD, 760, ROAD, { width: 6, tone: 'muted' }),
		pole: segment(44, ROAD - 3, 44, 180, { width: 4, tone: 'muted' }),
		light: counter(44, 172, { r: 9, tone: 'error' }),
		auto: polygon([695, 238, 695, 216, 707, 200, 738, 200, 746, 216, 746, 238], {
			tone: 'accent',
			fill: 0.7
		}),
		wheelA: counter(705, 240, { r: 6, tone: 'ink' }),
		wheelB: counter(736, 240, { r: 6, tone: 'ink' }),
		tbl: table(
			120,
			320,
			[
				['Time (s)', '0', '1', '2', '3', '4', '5'],
				['Distance (m)', '0', '1', '4', '9', '16', '25']
			],
			{ colW: [140, 70, 70, 70, 70, 70, 70], rowH: 36, size: 16 }
		)
	};
	for (let t = 0; t <= 5; t++) {
		out[`d${t}`] = counter(RX(pos(t)), ROAD, { r: 7, tone: 'accent' });
		// The 0 s and 1 s dots are close: push their labels apart.
		const nudge = t === 0 ? -6 : t === 1 ? 6 : 0;
		out[`dL${t}`] = text(RX(pos(t)) + nudge, ROAD + 26, `${t} s`, {
			size: 15,
			anchor: t === 0 ? 'end' : t === 1 ? 'start' : 'middle'
		});
	}
	// The auto stands over the 5 s dot; draw that dot below it, not on top.
	out.d5 = counter(RX(25), ROAD, { r: 5, tone: 'accent' });
	return out;
};

// ---- Steps 2–5: the distance-time graph ----
const F: Frame = { x: 80, y: 60, w: 380, h: 300, xmin: 0, xmax: 6, ymin: 0, ymax: 40 };

const xtGraph = (f: Frame): Entities => ({
	graph: axes(f, { xstep: 1, ystep: 10, xlabel: 'time (s)', ylabel: 'distance (m)' }),
	curve: plot(f, sample(f, pos, 80), { tone: 'accent', width: 3 }),
	P: point(f, T0, X0, { r: 6, tone: 'accent' })
});

const dash = { width: 2.5, dashed: true, tone: 'blue' as const };

/** Dashed slope triangle on frame f from (t, x) across `dt`, up `dx`. */
const slopeTri = (
	f: Frame,
	t: number,
	x: number,
	dt: number,
	dx: number,
	a: string,
	u: string
) => ({
	run: segment(sx(f, t), sy(f, x), sx(f, t + dt), sy(f, x), dash),
	runL: text(sx(f, t + dt / 2), sy(f, x) + 20, a, { size: 15, tone: 'blue' }),
	rise: segment(sx(f, t + dt), sy(f, x), sx(f, t + dt), sy(f, x + dx), dash),
	riseL: text(sx(f, t + dt) + 8, sy(f, x + dx / 2), u, { size: 15, tone: 'blue', anchor: 'start' })
});

const chordSeg = () => ({
	Q: point(F, 6, pos(6), { r: 6, tone: 'blue' }),
	chord: segment(sx(F, T0), sy(F, X0), sx(F, 6), sy(F, pos(6)), { width: 3, tone: 'blue' })
});

const card = (title: string, lines: string[], highlight?: number) =>
	panel(520, 80, 250, lines, { title, size: 17, highlight });

function gaps(revealed: boolean) {
	return {
		scene: {
			entities: {
				...xtGraph(F),
				...chordSeg(),
				card: card(
					'Gap after 4 s → average',
					GAPS.map((d, i) =>
						revealed || i === 0 ? `${num(d)} s → ${num(avgOver(d))} m/s` : `${num(d)} s → ? m/s`
					),
					revealed ? 4 : undefined
				)
			}
		},
		metrics: { t: `${T0} s`, x: `${X0} m`, v: revealed ? `${V0} m/s` : '?' }
	};
}

/** Step 4: the chord over a gap d, stretched across the graph. */
function shrink(d: number) {
	const t1 = T0 + d;
	const dx = pos(t1) - X0;
	return {
		scene: {
			entities: {
				...xtGraph(F),
				tan: line(F, V0, X0 - V0 * T0, { tone: 'result', dashed: true, width: 2, alpha: 0.6 }),
				chord: lineThrough(F, [T0, X0], [t1, pos(t1)], { tone: 'blue', width: 3 }),
				Q: point(F, t1, pos(t1), { r: 6, tone: 'blue' }),
				card: card(
					'Shrink the gap',
					[`gap: ${num(d)} s`, `distance: ${num(dx)} m`, `average: ${num(dx / d)} m/s`],
					2
				)
			}
		},
		metrics: { t: `${T0} s`, x: `${X0} m`, v: `${V0} m/s` }
	};
}

// ---- Step 6: slopes at every moment ----
const F2: Frame = { x: 70, y: 70, w: 300, h: 280, xmin: 0, xmax: 6, ymin: 0, ymax: 40 };
const G: Frame = { x: 500, y: 70, w: 260, h: 280, xmin: 0, xmax: 6, ymin: 0, ymax: 14 };

const vtGraph = (): Entities => ({
	vgraph: axes(G, { xstep: 1, ystep: 2, xlabel: 'time (s)', ylabel: 'velocity (m/s)' })
});

function everyMoment(t: number) {
	return {
		scene: {
			entities: {
				...xtGraph(F2),
				P: point(F2, t, pos(t), { r: 7, tone: 'result' }),
				tan: line(F2, vel(t), pos(t) - vel(t) * t, { tone: 'result', width: 2.5 }),
				...vtGraph(),
				vline: plot(G, [0, 0, t, vel(t)], { tone: 'result', width: 3 }),
				vP: point(G, t, vel(t), { r: 7, tone: 'result', guides: true })
			}
		},
		metrics: { t: `${t} s`, x: `${num(pos(t))} m`, v: `${num(vel(t))} m/s` }
	};
}

// ---- Steps 7–8: the sprinter ----
const H: Frame = { x: 80, y: 60, w: 400, h: 300, xmin: 0, xmax: 10, ymin: 0, ymax: 12 };

const sprintGraph = (): Entities => ({
	sgraph: axes(H, { xstep: 1, ystep: 2, xlabel: 'time (s)', ylabel: 'velocity (m/s)' }),
	scurve: plot(H, sample(H, sprint, 120), { tone: 'accent', width: 3 })
});

function thinStrips(n: number) {
	const area = strips(n);
	return {
		scene: {
			entities: {
				...sprintGraph(),
				strips: riemann(H, 0, RACE, riemannHeights(sprint, 0, RACE, n, 'left'), { tone: 'blue' }),
				card: card(
					'Strips under the curve',
					[`strips: ${n}`, `each: ${num(RACE / n)} s wide`, `total area: ${area.toFixed(1)} m`],
					2
				)
			}
		},
		metrics: { t: `${RACE} s`, x: `${Number(area.toFixed(1))} m`, v: `${VMAX} m/s` }
	};
}

const underCurve = () =>
	polygon([...sample(H, sprint, 60, 0, RACE), RACE, 0, 0, 0], {
		frame: H,
		tone: 'blue',
		fill: 0.3,
		width: 1.5
	});

// ---- Step 9: the recap pair ----
const recapPair = (): Entities => ({
	...xtGraph(F2),
	tan: line(F2, V0, X0 - V0 * T0, { tone: 'result', width: 2.5 }),
	...vtGraph(),
	vArea: polygon([0, 0, T0, 0, T0, V0], { frame: G, tone: 'blue', fill: 0.3, width: 1.5 }),
	vAreaL: text(sx(G, 2.9), sy(G, 2), `${X0} m`, { size: 16, tone: 'blue' }),
	vline: plot(G, [0, 0, 6, vel(6)], { tone: 'result', width: 3 }),
	vP: point(G, T0, V0, { r: 7, tone: 'result' }),
	toV: segment(392, 170, 466, 170, { width: 2.5, arrow: 'end', tone: 'result' }),
	toVL: text(429, 152, 'slope', { size: 16, tone: 'result' }),
	toX: segment(466, 250, 392, 250, { width: 2.5, arrow: 'end', tone: 'blue' }),
	toXL: text(429, 274, 'area', { size: 16, tone: 'blue' })
});

const AT4 = { t: `${T0} s`, x: `${X0} m`, v: `${V0} m/s` };

const lesson: LessonInput = {
	id: 'calculus-of-motion',
	title: 'Velocity as a slope, distance as an area',
	summary:
		'An auto-rickshaw speeds away from a signal. How fast is it going at exactly 4 s, when its speed never stays the same for a moment?',
	level: 'intermediate',
	minutes: 10,
	version: 1,
	requires: ['velocity-time-graphs'],
	metrics: [
		{ key: 't', label: 'Time' },
		{ key: 'x', label: 'Distance' },
		{ key: 'v', label: 'Velocity' }
	],
	goals: [
		{ text: 'Read the average velocity over a time gap as the slope of a chord', step: 2 },
		{
			text: 'Find the velocity at one instant as the slope of the tangent, $v = \\dfrac{dx}{dt}$',
			step: 5
		},
		{ text: 'Build a velocity-time graph from the slopes of a distance-time graph', step: 6 },
		{
			text: 'Find the distance from a curved velocity-time graph by adding thin strips, $x = \\int v\\,dt$',
			step: 8
		}
	],
	steps: [
		{
			short: 'From the signal',
			chapter: 'problem',
			title: 'How fast is the auto going at exactly 4 s?',
			body: [
				'An auto-rickshaw pulls away from a traffic signal. A roadside camera marks where it is every second: 0 m, 1 m, 4 m, 9 m, 16 m, 25 m.',
				'The gaps grow every second, so its speed never stays the same. The auto’s speedometer is broken. <b>How fast is it going at exactly 4 s?</b>'
			],
			callout: {
				kind: 'concept',
				text: 'Treat the auto as a dot on a straight road. Its distance from the signal, in metres, is the time in seconds squared: $x = t^2$, so 4 s gives 16 m.'
			},
			changes: [
				'+ road, signal and auto',
				'+ a dot for every second',
				'+ table of distances',
				'+ the question'
			],
			metrics: { t: `${T0} s`, x: `${X0} m`, v: '?' },
			scene: { entities: road() }
		},
		{
			short: 'A curved graph',
			chapter: 'insight',
			title: 'The slope of a chord is the average velocity',
			body: [
				'Plot distance against time and the points lie on a curve that gets steeper: the auto is speeding up. On a distance-time graph, steeper means faster.',
				'From 4 s to 6 s the auto goes $36 - 16 = 20$ m in 2 s: an average of 10 m/s. That is the slope of the <b>chord</b>, the straight line joining the two points. But 10 m/s is an average over 2 s, not the speed at 4 s.'
			],
			changes: [
				'− road, dots, table and question',
				'+ distance-time graph: a curve',
				'+ chord from 4 s to 6 s',
				'+ average velocity card'
			],
			metrics: { t: `${T0} s`, x: `${X0} m`, v: '?' },
			scene: {
				entities: {
					...xtGraph(F),
					...chordSeg(),
					...slopeTri(F, T0, X0, 2, pos(6) - X0, '2 s', '20 m'),
					card: card(
						'Average velocity',
						[
							'from 4 s to 6 s',
							'$36 - 16 = 20$ m',
							'$20\\ \\text{m} \\div 2\\ \\text{s}$',
							`= ${num(avgOver(2))} m/s`
						],
						3
					)
				}
			}
		},
		{
			short: 'Your guess',
			chapter: 'predict',
			title: 'What happens as the gap shrinks?',
			body: [
				'To get closer to the speed at 4 s, use a shorter gap: 4 s to 5 s, then 4 s to 4.5 s, and so on. Make the gap smaller and smaller. What happens to the average velocity over it?'
			],
			revealBody: [
				'The averages creep towards <b>8 m/s</b>: 10, 9, 8.5, 8.1, 8.01. They never fall to 0 and never shoot up. The distance and the time shrink together, and their ratio settles.',
				'That value, 8 m/s, is the auto’s velocity at the instant 4 s: its <b>instantaneous velocity</b>, what a working speedometer would show.'
			],
			changes: [
				'− slope triangle',
				'~ card: shorter and shorter gaps',
				'~ (after you answer) the averages fill in'
			],
			metrics: gaps(false).metrics,
			predict: {
				question: 'As the gap after 4 s shrinks, the average velocity over it…',
				choices: [
					{
						text: 'falls towards 0 m/s: in almost no time it goes almost nowhere',
						hint: 'The distance shrinks, but so does the time. Try a 0.1 s gap: 0.81 m ÷ 0.1 s = 8.1 m/s, nowhere near 0.'
					},
					{
						text: 'grows without limit: you divide by a tinier and tinier time',
						hint: 'The time gets tiny, but so does the distance. A tiny distance ÷ a tiny time can be an ordinary number.'
					},
					{ text: 'settles down to one steady value', correct: true },
					{
						text: 'is always 4 m/s: 16 m ÷ 4 s',
						hint: '16 m ÷ 4 s is the average over the first 4 s, when the auto was still slow. Around 4 s it is moving faster than that.'
					}
				]
			},
			scene: gaps(false).scene,
			live: ({ revealed }) => gaps(revealed === true)
		},
		{
			short: 'Shrink the gap',
			chapter: 'explore',
			title: 'The chord turns into the tangent',
			body: [
				'Drag the slider to shrink the time gap. The second point slides down the curve towards the first, and the chord turns.',
				'When the gap is tiny, the chord lies along the curve at 4 s. That line, touching the curve at one point and running the same way as it there, is the <b>tangent</b>. Its slope is 8 m/s.'
			],
			callout: {
				kind: 'tip',
				text: 'Zoom in far enough on any smooth curve and it looks straight. The tangent is that straight piece, stretched out.'
			},
			changes: ['~ chord becomes a full line', '+ the tangent, faint', '+ gap slider'],
			metrics: shrink(2).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{
						key: 'gap',
						label: 'Time gap (s)',
						min: 0.1,
						max: 2,
						step: 0.1,
						value: 2,
						snaps: [0.1, 0.2, 0.5, 1, 2]
					}
				]
			},
			scene: shrink(2).scene,
			live: (v) => shrink(Number(v.gap))
		},
		{
			short: 'Slope of the tangent',
			chapter: 'derive',
			title: 'Velocity is the slope of the tangent',
			body: [
				'Algebra shows why the averages settle. Write $\\Delta t$ for the gap ($\\Delta$, “delta”, means “change in”). In it the auto goes $\\Delta x = (4 + \\Delta t)^2 - 16 = 8\\,\\Delta t + \\Delta t^2$ metres. Divide by the time: the average is $8 + \\Delta t$.',
				'As $\\Delta t$ shrinks to nothing, only 8 m/s is left. <b>Velocity is the slope of the tangent</b>, written $v = \\dfrac{dx}{dt}$: how fast the distance is changing. Finding a slope like this is called differentiation.'
			],
			callout: {
				kind: 'warn',
				text: 'Velocity at an instant is not distance ÷ total time. 16 m ÷ 4 s = 4 m/s is the average over the first 4 s. At 4 s the auto is doing 8 m/s, twice that.'
			},
			changes: [
				'− chord and second point',
				'~ tangent turns solid, with a slope triangle',
				'+ the algebra'
			],
			metrics: AT4,
			scene: {
				entities: {
					...xtGraph(F),
					tan: line(F, V0, X0 - V0 * T0, { tone: 'result', width: 3 }),
					...slopeTri(F, T0, X0, 1, V0, '1 s', `${V0} m`),
					card: card(
						'A tiny gap after 4 s',
						[
							'$\\Delta x = (4 + \\Delta t)^2 - 16$',
							'$= 8\\,\\Delta t + \\Delta t^2$',
							'$\\dfrac{\\Delta x}{\\Delta t} = 8 + \\Delta t$',
							`$\\Delta t \\to 0$: $v = ${V0}$ m/s`,
							'$v = \\dfrac{dx}{dt}$'
						],
						3
					)
				}
			}
		},
		{
			short: 'Every moment',
			chapter: 'explore',
			title: 'The slopes build the velocity-time graph',
			body: [
				'Drag the slider to move through time. At each moment the slope of the tangent is the velocity, and the right-hand graph plots it.',
				'The slope is always twice the time: $v = 2t$. So the velocity-time graph is a straight line, rising 2 m/s every second. Its slope is the acceleration: <b>2 m/s²</b>, the same at every moment.'
			],
			changes: [
				'− the algebra card',
				'~ distance-time graph moves left',
				'+ velocity-time graph',
				'+ time slider'
			],
			metrics: everyMoment(T0).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 't', label: 'Time (s)', min: 0, max: 6, step: 1, value: T0 }]
			},
			scene: everyMoment(T0).scene,
			live: (v) => everyMoment(Number(v.t))
		},
		{
			short: 'Thin strips',
			chapter: 'explore',
			title: 'From velocity back to distance',
			body: [
				'Now go the other way. A speed gun follows a sprinter, Arjun, and draws his velocity: it rises fast, then holds near 11 m/s. <b>How far does he run in 10 s?</b> The graph curves, so no rectangle or triangle fits.',
				'Cut the time into strips. Each strip’s area is a velocity × a short time: a distance. Add them up. Drag the slider to make the strips thinner and watch the total.'
			],
			changes: [
				'− both graphs of the auto',
				'+ the sprinter’s velocity-time graph',
				'+ strips under the curve',
				'+ strips slider'
			],
			metrics: thinStrips(5).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{
						key: 'n',
						label: 'Number of strips',
						min: 2,
						max: 100,
						step: 1,
						value: 5,
						snaps: [2, 5, 10, 20, 50, 100]
					}
				]
			},
			scene: thinStrips(5).scene,
			live: (v) => thinStrips(Math.round(Number(v.n)))
		},
		{
			short: 'Area is distance',
			chapter: 'derive',
			title: 'The area under the curve is the distance',
			body: [
				'The thinner the strips, the less they miss, and the total settles at about <b>100 m</b>: the area under the curve. Arjun runs 100 m in 10 s.',
				'Adding thinner and thinner strips is called integration, written $x = \\int v\\,dt$ (the ∫ is a stretched S, for “sum”). It undoes the slope. For the auto, the area under $v = 2t$ up to 4 s is $\\tfrac12 \\times 4 \\times 8 = 16$ m: exactly its distance at 4 s.'
			],
			callout: {
				kind: 'insight',
				text: 'Slope and area are opposites. The slope of the distance-time graph gives the velocity; the area under the velocity-time graph gives back the distance.'
			},
			changes: ['~ strips become one shaded area: about 100 m', '~ card: area = distance'],
			metrics: { t: `${RACE} s`, x: `${Math.round(RACE_X)} m`, v: `${VMAX} m/s` },
			scene: {
				entities: {
					...sprintGraph(),
					area: underCurve(),
					areaL: text(sx(H, 5.5), sy(H, 5), `about ${Math.round(RACE_X)} m`, {
						size: 20,
						tone: 'blue'
					}),
					card: card(
						'Area = distance',
						[
							'each strip: $v \\times \\Delta t$',
							'add them all: the area',
							`$x = \\int v\\,dt \\approx ${Math.round(RACE_X)}$ m`,
							`auto: $\\tfrac12 \\times ${T0} \\times ${V0} = ${X0}$ m`
						],
						2
					)
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Average velocity over a gap = the slope of the <b>chord</b> on a distance-time graph.</li><li>Shrink the gap and the chord becomes the <b>tangent</b>. Its slope is the velocity at that instant: $v = \\dfrac{dx}{dt}$.</li><li>For $x = t^2$, $v = 2t$: 8 m/s at 4 s, not 16 ÷ 4 = 4 m/s.</li><li>Distance is the <b>area</b> under a velocity-time graph, even a curved one: add thin strips, $x = \\int v\\,dt$.</li><li>Slope and area undo each other.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: projectiles. A ball’s across and up motions, each read with slopes and areas, at the same time.'
			},
			changes: ['− sprinter graph', '+ the auto’s two graphs, joined by slope and area'],
			metrics: AT4,
			scene: { entities: recapPair() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'On a distance-time graph, the velocity at one exact instant is…',
			choices: [
				{ text: 'the slope of the chord from the start' },
				{ text: 'the slope of the tangent at that instant', correct: true },
				{ text: 'the height of the graph at that instant' },
				{ text: 'the area under the graph up to that instant' }
			],
			explain:
				'A chord gives an average over a gap. Shrink the gap to nothing and the chord becomes the tangent: $v = \\dfrac{dx}{dt}$.'
		},
		{
			kind: 'number',
			question:
				'A cyclist’s velocity rises steadily from 0 to 6 m/s in 4 s. Using the area under the velocity-time graph, how far does she go in those 4 s?',
			answer: 12,
			unit: 'm',
			explain: 'The graph is a triangle: area $= \\tfrac12 \\times 4 \\times 6 = 12$ m.'
		}
	]
};

export default lesson;
