import type { Entity } from '@dfs/engine';
import {
	axes,
	counter,
	panel,
	plot,
	point,
	polygon,
	rect,
	segment,
	sx,
	sy,
	table,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/01-motion/06-velocity-time-graphs.md
 * No physics kit yet: the train is a box on a segment track, the ball a marble
 * counter on a polygon slope. The metro graph keeps fixed ids (graph, vt,
 * p0–p3, card) from step 2 on; shaded areas are polygons on the graph frame.
 *
 * Metro: 0 → 20 m/s in 20 s (1 m/s²), 20 m/s until 60 s, 0 m/s at 80 s
 * (−1 m/s²). Areas 200 + 800 + 200 = 1200 m. Ball: +6 → −6 m/s in 6 s
 * (−2 m/s²), areas +9 m and −9 m.
 */

type Entities = Record<string, Entity>;

// ── The metro trip ──────────────────────────────────────────────────────────
const TIMES = [0, 20, 60, 80];
const VELS = [0, 20, 20, 0];

/** Velocity (m/s) at time t (s). */
const vel = (t: number) => (t <= 20 ? t : t <= 60 ? 20 : 80 - t);
/** Acceleration (m/s²): the slope of the part the time is in. */
const acc = (t: number) => (t < 20 ? 1 : t < 60 ? 0 : -1);
/** Area under the graph from 0 to t (m). */
const area = (t: number) =>
	t <= 20 ? (t * t) / 2 : t <= 60 ? 200 + 20 * (t - 20) : 1000 + 20 * (t - 60) - (t - 60) ** 2 / 2;

/** "−1", "1150", "12.5" with a true minus sign. */
const num = (v: number) => {
	const s = String(Math.abs(Math.round(v * 100) / 100));
	return v < 0 ? `−${s}` : s;
};
const ms = (v: number) => `${num(v)} m/s`;
const ms2 = (v: number) => `${num(v)} m/s²`;
const m = (v: number) => `${num(v)} m`;

const F: Frame = { x: 80, y: 70, w: 400, h: 280, xmin: 0, xmax: 80, ymin: 0, ymax: 25 };

const metroGraph = (): Entities => {
	const out: Entities = {
		graph: axes(F, { xstep: 10, ystep: 5, xlabel: 'time (s)', ylabel: 'velocity (m/s)' }),
		vt: plot(
			F,
			TIMES.flatMap((t, i) => [t, VELS[i]!]),
			{ tone: 'accent', width: 3 }
		)
	};
	TIMES.forEach((t, i) => {
		out[`p${i}`] = point(F, t, VELS[i]!, { r: 6, tone: 'accent' });
	});
	return out;
};

const readingsTable = () =>
	table(
		530,
		90,
		[['Time (s)', 'Velocity (m/s)'], ...TIMES.map((t, i) => [String(t), String(VELS[i])])],
		{ colW: [100, 130], rowH: 36, size: 16 }
	);

const card = (title: string, lines: string[], highlight?: number) =>
	panel(530, 80, 240, lines, { title, size: 16, lineH: 32, highlight });

/** Text centred at a graph point. */
const gtext = (t: number, v: number, s: string, o: Parameters<typeof text>[3] = {}) =>
	text(sx(F, t), sy(F, v), s, { size: 18, ...o });

const rectArea = (): Entities => ({
	rectA: polygon([20, 0, 60, 0, 60, 20, 20, 20], { frame: F, tone: 'blue', fill: 0.3, width: 1.5 }),
	rectL: gtext(40, 10, '800 m', { size: 20, tone: 'blue' })
});
const triUp = (label: string, tone: 'unknown' | 'accent'): Entities => ({
	triA: polygon([0, 0, 20, 0, 20, 20], { frame: F, tone: 'accent', fill: 0.3, width: 1.5 }),
	triAL: gtext(13.5, 6, label, { tone })
});
const triDown = (): Entities => ({
	triB: polygon([60, 0, 80, 0, 60, 20], { frame: F, tone: 'accent', fill: 0.3, width: 1.5 }),
	triBL: gtext(66.5, 6, '200 m', { tone: 'accent' })
});

// ── Step 1: the stations ───────────────────────────────────────────────────
const stations = (): Entities => ({
	q: text(400, 70, 'How quickly does it speed up? How far apart are the stations?', {
		size: 18,
		tone: 'unknown'
	}),
	track: segment(40, 250, 760, 250, { width: 6, tone: 'muted' }),
	stA: rect(60, 170, 130, 50, { tone: 'given', fill: 0.3, width: 2, label: 'Station A' }),
	stB: rect(610, 170, 130, 50, { tone: 'given', fill: 0.3, width: 2, label: 'Station B' }),
	train: rect(80, 226, 90, 20, { tone: 'accent', fill: 0.8, width: 2 }),
	gap: segment(125, 300, 675, 300, { width: 2.5, arrow: 'both', tone: 'unknown' }),
	gapL: text(400, 282, '? m apart', { size: 18, tone: 'unknown' }),
	tbl: table(
		165,
		330,
		[
			['Time (s)', ...TIMES.map(String)],
			['Velocity (m/s)', ...VELS.map(String)]
		],
		{ colW: [150, 80, 80, 80, 80], rowH: 36, size: 16 }
	)
});

// ── Step 3: the flat part ───────────────────────────────────────────────────
function flatPart(revealed: boolean) {
	return {
		scene: {
			entities: {
				...metroGraph(),
				tbl: readingsTable(),
				...(revealed
					? {
							flat: segment(sx(F, 20), sy(F, 20), sx(F, 60), sy(F, 20), {
								width: 6,
								tone: 'result'
							}),
							flatL: gtext(40, 22, 'steady 20 m/s', { size: 17, tone: 'result' })
						}
					: {})
			}
		},
		metrics: { v: revealed ? ms(20) : '?', a: '?', disp: '?' }
	};
}

// ── Step 4: slope triangles ─────────────────────────────────────────────────
const dash = { width: 2.5, dashed: true, tone: 'blue' as const };
const slopes = (): Entities => ({
	runA: segment(sx(F, 5), sy(F, 5), sx(F, 15), sy(F, 5), dash),
	runAL: text(sx(F, 10), sy(F, 5) + 20, '10 s', { size: 15, tone: 'blue' }),
	riseA: segment(sx(F, 15), sy(F, 5), sx(F, 15), sy(F, 15), dash),
	riseAL: text(sx(F, 15) + 8, sy(F, 10), '10 m/s', { size: 15, tone: 'blue', anchor: 'start' }),
	runB: segment(sx(F, 65), sy(F, 15), sx(F, 75), sy(F, 15), dash),
	runBL: text(sx(F, 70), sy(F, 15) - 16, '10 s', { size: 15, tone: 'blue' }),
	riseB: segment(sx(F, 75), sy(F, 15), sx(F, 75), sy(F, 5), dash),
	riseBL: text(sx(F, 75) + 8, sy(F, 10), '−10 m/s', { size: 15, tone: 'blue', anchor: 'start' })
});

// ── Step 6: the triangles ───────────────────────────────────────────────────
function triangles(revealed: boolean) {
	return {
		scene: {
			entities: {
				...metroGraph(),
				...rectArea(),
				...(revealed ? triUp('200 m', 'accent') : triUp('? m', 'unknown')),
				...(revealed ? triDown() : {}),
				card: revealed
					? card(
							'Area under the graph',
							['speeding up: 200 m', 'steady: 800 m', 'braking: 200 m', 'total: 1200 m'],
							3
						)
					: card('Area of a triangle', [
							'$\\tfrac12$ × base × height',
							'base = 20 s',
							'height = 20 m/s'
						])
			}
		},
		metrics: { v: ms(20), a: ms2(1), disp: revealed ? m(1200) : '?' }
	};
}

// ── Step 7: area so far ─────────────────────────────────────────────────────
function soFar(tRaw: number) {
	const t = Math.max(0, Math.min(80, tRaw));
	const t1 = Math.min(t, 20);
	const t2 = Math.min(t, 60);
	const v = vel(t);
	return {
		scene: {
			entities: {
				...metroGraph(),
				area: polygon([0, 0, t1, vel(t1), t2, vel(t2), t, v, t, 0], {
					frame: F,
					tone: 'result',
					fill: 0.3,
					width: 1.5
				}),
				now: point(F, t, v, { r: 8, tone: 'result', guides: true }),
				card: card('So far', [
					`time = ${t} s`,
					`velocity = ${ms(v)}`,
					`area so far = ${m(area(t))}`
				])
			}
		},
		metrics: { v: ms(v), a: ms2(acc(t)), disp: m(area(t)) }
	};
}

// ── Step 8: a ball that comes back ──────────────────────────────────────────
const G: Frame = { x: 80, y: 70, w: 400, h: 280, xmin: 0, xmax: 6, ymin: -8, ymax: 8 };
type Part = 'up' | 'down' | 'whole';

function ball(part: Part) {
	const showUp = part !== 'down';
	const showDown = part !== 'up';
	const top = part === 'up';
	return {
		scene: {
			entities: {
				graphB: axes(G, { xstep: 1, ystep: 2, xlabel: 'time (s)', ylabel: 'velocity (m/s)' }),
				...(showUp
					? {
							upA: polygon([0, 0, 0, 6, 3, 0], { frame: G, tone: 'blue', fill: 0.3, width: 1.5 }),
							upL: text(sx(G, 1), sy(G, 2), '+9 m', { size: 18, tone: 'blue' })
						}
					: {}),
				...(showDown
					? {
							downA: polygon([3, 0, 6, -6, 6, 0], {
								frame: G,
								tone: 'error',
								fill: 0.3,
								width: 1.5
							}),
							downL: text(440, 278, '−9 m', { size: 18, tone: 'error' })
						}
					: {}),
				ballLine: plot(G, [0, 6, 6, -6], { tone: 'accent', width: 3 }),
				card: card(
					'Areas',
					['Above the axis: +9 m', 'Below the axis: −9 m', 'Displacement: 0 m', 'Distance: 18 m'],
					part === 'up' ? 0 : part === 'down' ? 1 : 2
				),
				slope: polygon([540, 410, 760, 410, 760, 330], { tone: 'muted', fill: 0.2, width: 2 }),
				ball: counter(top ? 712 : 576, top ? 335 : 384, { r: 12, style: 'marble', tone: 'accent' })
			}
		},
		metrics: {
			v: ms(top ? 0 : -6),
			a: ms2(-2),
			disp: part === 'up' ? '+9 m' : part === 'down' ? '−9 m' : '0 m'
		}
	};
}

const lesson: LessonInput = {
	id: 'velocity-time-graphs',
	title: 'Velocity-time graphs: slope and area',
	summary:
		'A metro train runs between two stations. One graph of its speedometer tells you how hard it sped up and how far apart the stations are.',
	level: 'beginner',
	minutes: 9,
	version: 1,
	requires: ['acceleration', 'distance-time-graphs'],
	metrics: [
		{ key: 'v', label: 'Velocity' },
		{ key: 'a', label: 'Acceleration' },
		{ key: 'disp', label: 'Displacement' }
	],
	goals: [
		{ text: 'Read a velocity-time graph, and tell it apart from a distance-time graph', step: 3 },
		{ text: 'Find acceleration as the slope of a velocity-time graph', step: 4 },
		{ text: 'Find the distance travelled as the area under the graph', step: 6 },
		{ text: 'Count area below the time axis as displacement backwards', step: 8 }
	],
	steps: [
		{
			short: 'Between two stations',
			chapter: 'problem',
			title: 'How far apart are the stations?',
			body: [
				'A metro train leaves Station A and stops at Station B. Its speedometer was read four times: 0 m/s (metres per second) at the start, 20 m/s after 20 s, still 20 m/s at 60 s, and 0 m/s when it stops at 80 s.',
				'How quickly did it speed up? And <b>how far apart are the stations</b>? Nobody measured the track. The readings are enough.'
			],
			callout: {
				kind: 'concept',
				text: 'We treat the train as a dot moving along a straight track, always forwards. So its distance and its displacement are the same here.'
			},
			changes: [
				'+ track, two stations and the train',
				'+ table of speedometer readings',
				'+ the two questions'
			],
			metrics: { v: '?', a: '?', disp: '?' },
			scene: { entities: stations() }
		},
		{
			short: 'A velocity-time graph',
			chapter: 'insight',
			title: 'Plot velocity against time',
			body: [
				'Put time across the bottom and velocity up the side. Each reading becomes a point. The driver changed speed smoothly, so we join the points with straight lines.',
				'This is a <b>velocity-time graph</b>. It looks like a distance-time graph, but the height now means velocity: how fast, and in which direction.'
			],
			changes: [
				'− track, stations and questions',
				'~ table turns upright, moves right',
				'+ axes: time across, velocity up',
				'+ four points joined by lines'
			],
			metrics: { v: '?', a: '?', disp: '?' },
			scene: { entities: { ...metroGraph(), tbl: readingsTable() } }
		},
		{
			short: 'The flat part',
			chapter: 'predict',
			title: 'What is the train doing from 20 s to 60 s?',
			body: ['From 20 s to 60 s the line is flat. What is the train doing?'],
			revealBody: [
				'It is moving at a <b>steady 20 m/s</b>. Flat means the velocity is not changing. The train covers 20 m every second.'
			],
			callout: {
				kind: 'warn',
				text: 'Don’t read a velocity-time graph like a distance-time graph. On a distance-time graph, flat means stopped. On a velocity-time graph, flat means a steady velocity. Stopped is a line along the time axis, at 0 m/s.'
			},
			changes: ['~ (after you answer) flat part highlighted: steady 20 m/s'],
			metrics: flatPart(false).metrics,
			predict: {
				question: 'From 20 s to 60 s, the train is…',
				choices: [
					{
						text: 'standing still at a station',
						hint: 'That is how you read a distance-time graph. Here the height is velocity, and it stays at 20 m/s.'
					},
					{ text: 'moving at a steady 20 m/s', correct: true },
					{
						text: 'slowing down',
						hint: 'The line stays at the same height, so the velocity stays the same. Slowing down would be a line going down.'
					}
				]
			},
			scene: flatPart(false).scene,
			live: ({ revealed }) => flatPart(revealed === true)
		},
		{
			short: 'Slope is acceleration',
			chapter: 'derive',
			title: 'The slope is the acceleration',
			body: [
				'Acceleration is how fast velocity changes: change in velocity ÷ time. On this graph, change in velocity is how far the line goes <b>up</b>, and time is how far it goes <b>across</b>. Up ÷ across is the slope.',
				'Speeding up, the velocity rises 10 m/s in 10 s: $10\\ \\text{m/s} \\div 10\\ \\text{s} = 1\\ \\text{m/s}^2$. While braking it falls 10 m/s in 10 s: $-1\\ \\text{m/s}^2$. The flat part has slope 0: no acceleration.'
			],
			callout: {
				kind: 'tip',
				text: 'Metres per second, divided by seconds, gives metres per second per second: m/s². The units of the slope are the units of acceleration.'
			},
			changes: ['− highlight and table', '+ two slope triangles', '+ slope card'],
			metrics: { v: ms(20), a: ms2(1), disp: '?' },
			scene: {
				entities: {
					...metroGraph(),
					...slopes(),
					card: card('Slope = up ÷ across', [
						'Speeding up:',
						'10 m/s ÷ 10 s',
						'= 1 m/s²',
						'Steady: 0 m/s²',
						'Braking:',
						'−10 m/s ÷ 10 s',
						'= −1 m/s²'
					])
				}
			}
		},
		{
			short: 'Area is distance',
			chapter: 'derive',
			title: 'The area under the flat part',
			body: [
				'From 20 s to 60 s the train goes a steady 20 m/s for 40 s. It covers $20\\ \\text{m/s} \\times 40\\ \\text{s} = 800\\ \\text{m}$.',
				'Look at the graph. 20 m/s is the height of the shaded rectangle, and 40 s is its width. Height × width is its area. So <b>the area under a velocity-time graph is the distance travelled</b>.'
			],
			callout: {
				kind: 'tip',
				text: 'Units cancel like numbers: $\\text{m/s} \\times \\text{s} = \\text{m}$. The seconds cancel, so the area comes out in metres, as a distance should.'
			},
			changes: [
				'− slope triangles',
				'+ shaded rectangle under the flat part: 800 m',
				'~ card: distance = velocity × time'
			],
			metrics: { v: ms(20), a: ms2(1), disp: '?' },
			scene: {
				entities: {
					...metroGraph(),
					...rectArea(),
					card: card(
						'Flat part',
						['distance = velocity × time', '= 20 m/s × 40 s', '= 800 m', 'height × width = area!'],
						3
					)
				}
			}
		},
		{
			short: 'The sloping parts',
			chapter: 'predict',
			title: 'How far while speeding up?',
			body: [
				'From 0 s to 20 s the train speeds up from 0 to 20 m/s. The area under this part is a triangle. How far does the train go while speeding up?'
			],
			revealBody: [
				'$\\tfrac12 \\times 20\\ \\text{s} \\times 20\\ \\text{m/s} = 200\\ \\text{m}$. Its average velocity was 10 m/s, halfway between 0 and 20, for 20 s. Braking is the same shape: another 200 m.',
				'So the stations are $200 + 800 + 200 = 1200\\ \\text{m}$ apart: <b>1.2 km</b>.'
			],
			changes: [
				'+ shaded triangle under the speeding-up part',
				'~ (after you answer) “? m” → “200 m”',
				'~ (after you answer) + braking triangle: 200 m, total 1200 m'
			],
			metrics: triangles(false).metrics,
			interact: {
				kind: 'input',
				prompt: 'Distance while speeding up = … m',
				answer: 200,
				tolerance: 0,
				hints: [
					{
						values: [400],
						text: 'That would be 20 m/s for the whole 20 s. The train started at 0 m/s, so it only covered half of that rectangle.'
					},
					{
						values: [20],
						text: '20 m/s is its top velocity. The distance is the area of the triangle, in metres.'
					},
					{
						values: [10],
						text: '10 m/s is its average velocity. Multiply it by the time, 20 s.'
					}
				],
				otherHint:
					'Area of a triangle = $\\tfrac12$ × base × height. The base is 20 s and the height is 20 m/s.'
			},
			scene: triangles(false).scene,
			live: ({ revealed }) => triangles(revealed === true)
		},
		{
			short: 'Watch the area grow',
			chapter: 'explore',
			title: 'Run the trip second by second',
			body: [
				'Drag the slider to run the train’s trip. The point shows the velocity at that moment, and the shaded area shows how far the train has gone so far.',
				'The area grows slowly at first, fastest during the flat part, then slowly again while braking. At 80 s it reaches <b>1200 m</b>, and the train is at Station B.'
			],
			changes: [
				'− rectangle and triangles',
				'+ time slider',
				'+ point on the line',
				'+ area so far, shaded'
			],
			metrics: soFar(30).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 't', label: 'Time (s)', min: 0, max: 80, step: 5, value: 30 }]
			},
			scene: soFar(30).scene,
			live: (v) => soFar(Math.round(Number(v.t) / 5) * 5)
		},
		{
			short: 'Below the time axis',
			chapter: 'explore',
			title: 'A ball that comes back',
			body: [
				'You roll a ball up a smooth slope at 6 m/s (ignore friction). It slows down, stops at 3 s, then rolls back down. Velocity up the slope is +, down the slope is −. Switch between the parts of its trip.',
				'Below the time axis the velocity is negative: the ball moves backwards. Area there counts as <b>negative displacement</b>. Up +9 m, back −9 m: displacement 0 m, though it rolled 18 m.'
			],
			callout: {
				kind: 'warn',
				text: 'A line sloping down does not mean moving backwards. From 0 s to 3 s the line slopes down but the ball still moves up the slope, getting slower. It moves backwards only below the time axis.'
			},
			changes: [
				'− metro graph and slider',
				'+ new graph: a ball rolled up a slope',
				'+ areas above and below the axis',
				'+ toggle: up, down, whole trip'
			],
			metrics: ball('whole').metrics,
			interact: {
				kind: 'toggle',
				key: 'part',
				label: 'Part of the trip',
				value: 'whole',
				options: [
					{ value: 'up', label: 'Up the slope (0–3 s)' },
					{ value: 'down', label: 'Back down (3–6 s)' },
					{ value: 'whole', label: 'Whole trip' }
				]
			},
			scene: ball('whole').scene,
			live: (v) => {
				const p = String(v.part);
				return ball(p === 'up' || p === 'down' ? p : 'whole');
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>On a <b>velocity-time graph</b>, the height is the velocity. Flat means steady velocity, not stopped.</li><li>The <b>slope</b> (up ÷ across) is the acceleration, in m/s². Sloping down means slowing down, or speeding up backwards.</li><li>The <b>area under</b> the graph is the displacement, in metres: velocity × time.</li><li>Area below the time axis counts as negative: moving backwards.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: the metro’s graph is made of straight lines. Their slopes and areas give three equations that work for any steady acceleration.'
			},
			changes: ['− ball graph', '+ metro graph with its three areas', '+ rules card'],
			metrics: { v: ms(0), a: ms2(-1), disp: m(1200) },
			scene: {
				entities: {
					...metroGraph(),
					...rectArea(),
					...triUp('200 m', 'accent'),
					...triDown(),
					card: card('Rules', [
						'Up the side: velocity',
						'Flat: steady velocity',
						'Slope = acceleration',
						'Area under = displacement',
						'Below the axis: backwards'
					])
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'A velocity-time graph slopes down in a straight line from 12 m/s to 0 m/s in 4 s. The acceleration is…',
			choices: [
				{ text: '3 m/s²' },
				{ text: '−3 m/s²', correct: true },
				{ text: '−48 m/s²' },
				{ text: '0 m/s²' }
			],
			explain: 'Slope = (0 − 12) ÷ 4 = −3 m/s². Sloping down means slowing down.'
		},
		{
			kind: 'number',
			question:
				'A scooter speeds up steadily from 4 m/s to 12 m/s in 5 s. Using the area under the graph, how far does it go, in metres?',
			answer: 40,
			unit: 'm',
			explain: 'Rectangle 4 × 5 = 20 m plus triangle ½ × 8 × 5 = 20 m, so 40 m.'
		}
	]
};

export default lesson;
