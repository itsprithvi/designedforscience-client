import type { Entity, Tone } from '@dfs/engine';
import {
	at,
	axes,
	numberLine,
	panel,
	plot,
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
 * Storyboard: curriculum/05-functions-and-graphs/08-distance-time-graphs.md
 * The road strip with the bike sits on the right (below the working), not
 * above the graph, so it does not collide with the y-axis label. The bike is
 * a 🚲 text; the stopwatch in step 5 is a caption. Step 7's hill drawing is a
 * polygon crossed out by two red strokes.
 */

type Entities = Record<string, Entity>;

/** Distance-time graph: 0–4 h across, 0–22 km up. */
const F: Frame = { x: 70, y: 60, w: 390, h: 320, xmin: 0, xmax: 4, ymin: 0, ymax: 22 };
/** Speed-time graph: 0–10 s across, 0–14 m/s up. */
const G: Frame = { x: 70, y: 60, w: 330, h: 320, xmin: 0, xmax: 10, ymin: 0, ymax: 14 };

const RIDE = [0, 0, 1, 10, 1.5, 10, 2, 20, 4, 0];
const PARTS: { name: string; pts: number[]; at: [number, number] }[] = [
	{ name: 'A', pts: [0, 0, 1, 10], at: [0.35, 7] },
	{ name: 'B', pts: [1, 10, 1.5, 10], at: [1.25, 12] },
	{ name: 'C', pts: [1.5, 10, 2, 20], at: [1.55, 16] },
	{ name: 'D', pts: [2, 20, 4, 0], at: [3.2, 11] }
];

/** Distance from home after t hours. */
function dist(t: number): number {
	if (t <= 1) return 10 * t;
	if (t <= 1.5) return 10;
	if (t <= 2) return 10 + 20 * (t - 1.5);
	return 20 - 10 * (t - 2);
}

const num = (v: number) => String(Math.round(v * 100) / 100);

const ax = () =>
	axes(F, {
		xlabel: 'time (hours)',
		ylabel: 'distance from home (km)',
		ystep: 2
	});

/** The ride, part labels, and optionally one part glowing. */
function ride(glow?: string): Entities {
	const out: Entities = { ax: ax(), ride: plot(F, RIDE, { tone: 'blue' }) };
	for (const p of PARTS) {
		out[`l${p.name}`] = text(sx(F, p.at[0]), sy(F, p.at[1]), p.name, {
			size: 20,
			tone: glow === p.name ? 'result' : 'blue'
		});
	}
	if (glow) {
		const p = PARTS.find((q) => q.name === glow)!;
		out.glow = plot(F, p.pts, { tone: 'result', width: 6 });
	}
	return out;
}

/** A dashed leg of a slope triangle, in graph units. */
const leg = (x0: number, y0: number, x1: number, y1: number, tone: Tone, label?: string) =>
	segment(sx(F, x0), sy(F, y0), sx(F, x1), sy(F, y1), { tone, dashed: true, width: 2, label });

const triA = (): Entities => ({
	arun: leg(0, 0, 1, 0, 'accent', '1 h'),
	arise: leg(1, 0, 1, 10, 'accent', '10 km')
});
const triC = (): Entities => ({
	crun: leg(1.5, 10, 2, 10, 'accent'),
	crise: leg(2, 10, 2, 20, 'accent')
});
const triD = (): Entities => ({
	drun: leg(2, 20, 4, 20, 'teal', '2 h'),
	drise: leg(4, 20, 4, 0, 'teal', '20 km')
});

/** The flat road on the right, with the bike at distance d km. */
const ROAD = { x: 500, y: 370, width: 250, min: 0, max: 20 };
function road(d: number, label = true): Entities {
	return {
		road: numberLine({ ...ROAD, step: 5, labels: { 0: 'home' } }),
		bike: text(at(ROAD, d), ROAD.y - 26, '🚲', { size: 28 }),
		...(label ? { roadL: text(625, ROAD.y - 95, 'the road', { size: 16, tone: 'muted' }) } : {})
	};
}

const axG = () => axes(G, { xlabel: 'time (s)', ylabel: 'speed (m/s)', ystep: 2 });

const lesson: LessonInput = {
	id: 'distance-time-graphs',
	title: 'Distance-time and speed-time graphs',
	summary:
		'Read a whole journey from one line, where slope means speed, and discover that the area under a speed graph is the distance travelled.',
	minutes: 10,
	level: 'intermediate',
	version: 1,
	requires: ['rates-and-speed', 'slope'],
	metrics: [
		{ key: 'time', label: 'Time' },
		{ key: 'dist', label: 'Distance' },
		{ key: 'speed', label: 'Speed' }
	],
	goals: [
		{ text: 'Read a distance-time graph: position at a time, stops, and returning home', step: 6 },
		{ text: 'Show that the slope of a distance-time graph is the speed', step: 3 },
		{ text: 'Show that the area under a speed-time graph is the distance travelled', step: 9 }
	],
	steps: [
		{
			short: 'The question',
			chapter: 'problem',
			title: 'What does this graph say about Meera’s ride?',
			body: [
				'Meera went for a bike ride. Her app drew this graph of her <b>distance from home</b> over time.',
				'When was she riding fastest? Did she ever stop? When did she come home? Everything is in the graph.'
			],
			changes: ['+ axes with units', '+ journey graph, parts A to D', '+ questions'],
			metrics: { time: '?', dist: '?', speed: '?' },
			scene: {
				entities: {
					...ride(),
					q: text(625, 180, 'When was she fastest? When did she stop?', {
						size: 22,
						tone: 'unknown',
						w: 260
					})
				}
			}
		},
		{
			short: 'Reading a point',
			chapter: 'explore',
			title: 'Where was she after 1 hour?',
			body: [
				'Each point on the graph is a moment. Go to 1 hour on the time axis, up to the graph, then across: <b>10 km</b>. After 1 hour, Meera was 10 km from home.',
				'Time goes across. Distance from home goes up.'
			],
			changes: ['+ point (1, 10) with guides', '+ road strip with bike icon'],
			metrics: { time: '1 h', dist: '10 km', speed: '?' },
			interact: {
				kind: 'slider',
				controls: [{ key: 't', label: 'time (h)', min: 0, max: 4, step: 0.25, value: 1 }]
			},
			scene: { entities: {} },
			live: (v) => {
				const t = Number(v.t);
				const d = dist(t);
				return {
					scene: {
						entities: {
							...ride(),
							p: point(F, t, d, { tone: 'accent', r: 9, guides: true }),
							read: panel(500, 120, 250, [`time: ${num(t)} h`, `distance: ${num(d)} km`], {
								highlight: 1
							}),
							...road(d)
						}
					},
					metrics: { time: `${num(t)} h`, dist: `${num(d)} km`, speed: '?' }
				};
			}
		},
		{
			short: 'Slope is speed',
			chapter: 'derive',
			title: 'Rise over run, in km per hour',
			body: [
				'In part A, the graph rises 10 km over a run of 1 hour. Its slope is 10 ÷ 1 = 10, in <b>kilometres per hour</b>.',
				'But distance ÷ time is exactly how we work out speed. So the slope of a distance-time graph <b>is the speed</b>. In part A, Meera rode at 10 km/h.'
			],
			changes: ['+ slope triangle on part A', '+ panel'],
			metrics: { time: '1 h', dist: '10 km', speed: '10 km/h' },
			scene: {
				entities: {
					...ride('A'),
					...triA(),
					work: panel(
						480,
						110,
						290,
						[
							'slope = rise ÷ run = 10 km ÷ 1 h',
							'= 10 km per hour',
							'speed = distance ÷ time',
							'= 10 km ÷ 1 h = 10 km/h'
						],
						{ size: 15, highlight: 3 }
					)
				}
			}
		},
		{
			short: 'Fastest part',
			chapter: 'predict',
			title: 'Which part was fastest?',
			body: ['Which part shows the fastest riding? Look for the steepest line.'],
			revealBody: [
				'Part C rises 10 km in half an hour: 10 ÷ 0.5 = <b>20 km/h</b>. It is the steepest, so it is the fastest. Steeper line, faster speed.'
			],
			changes: ['+ triangles on C and D', '~ part C highlighted'],
			metrics: { time: '2 h', dist: '20 km', speed: '?' },
			predict: {
				question: 'Which part of the ride was fastest?',
				choices: [
					{ text: 'Part A', hint: 'Compare slopes: A is 10 km in 1 h. Is any part steeper?' },
					{ text: 'Part C', correct: true },
					{ text: 'Part D', hint: 'D is long, but it takes 2 hours for 20 km. Find its slope.' }
				]
			},
			scene: { entities: {} },
			live: ({ revealed }) => ({
				scene: {
					entities: {
						...ride(revealed ? 'C' : undefined),
						...triC(),
						...triD(),
						sc: text(625, 150, revealed ? 'C: 10 km in 0.5 h = 20 km/h' : 'C: 10 km in 0.5 h = ?', {
							size: 18,
							tone: revealed ? 'result' : 'unknown'
						}),
						sd: text(625, 210, revealed ? 'D: 20 km in 2 h = 10 km/h' : 'D: 20 km in 2 h = ?', {
							size: 18,
							tone: revealed ? 'teal' : 'unknown'
						})
					}
				},
				metrics: { time: '2 h', dist: '20 km', speed: revealed ? '20 km/h' : '?' }
			})
		},
		{
			short: 'Flat line',
			chapter: 'insight',
			title: 'A flat line means standing still',
			body: [
				'In part B the line is flat. Time passes (half an hour) but the distance from home stays at 10 km.',
				'Rise 0, so slope 0, so <b>speed 0</b>. Meera stopped, maybe for a drink, from 1 h to 1.5 h.'
			],
			changes: ['~ part B highlighted', '+ zero slope label'],
			metrics: { time: '1.5 h', dist: '10 km', speed: '0 km/h' },
			scene: {
				entities: {
					...ride('B'),
					zero: text(625, 150, '0 km ÷ 0.5 h = 0 km/h', { size: 22, tone: 'result' }),
					clock: text(625, 220, '⏱ 1 h → 1.5 h, bike still', { size: 18, tone: 'muted' }),
					...road(10)
				}
			}
		},
		{
			short: 'Heading home',
			chapter: 'explore',
			title: 'A line going down means coming back',
			body: [
				'In part D the line goes <b>down</b>: her distance from home shrinks from 20 km to 0. She is riding back home.',
				'The slope is −20 ÷ 2 = −10. The minus sign means “towards home”; her <b>speed</b> is 10 km/h. She arrives home at 4 hours, having ridden 20 km out and 20 km back: 40 km in all.'
			],
			changes: ['~ part D highlighted', '+ falling triangle', '~ bike rides home'],
			metrics: { time: '4 h', dist: '0 km', speed: '10 km/h' },
			scene: {
				entities: {
					...ride('D'),
					...triD(),
					sd: text(625, 150, 'slope −10, speed 10 km/h', { size: 22, tone: 'teal' }),
					...road(0),
					back: segment(at(ROAD, 18), ROAD.y - 56, at(ROAD, 3), ROAD.y - 56, {
						arrow: 'end',
						tone: 'teal',
						width: 2.5
					})
				}
			}
		},
		{
			short: 'Not a map',
			chapter: 'insight',
			title: 'The graph is not a picture of the road',
			body: [
				'It is tempting to read part C as “riding up a steep hill”. But the graph does not show the shape of the road at all. Meera’s road could be perfectly flat.',
				'The height of the graph is <b>distance from home</b>, and its steepness is speed. A steep part means fast, not uphill.'
			],
			callout: {
				kind: 'warn',
				text: 'Before reading any graph, read the labels on both axes. Ask: what does “up” mean here?'
			},
			changes: ['+ crossed-out hill drawing', '+ flat road strip'],
			metrics: { time: '2 h', dist: '20 km', speed: '20 km/h' },
			scene: {
				entities: {
					...ride('C'),
					hill: polygon(
						RIDE.flatMap((v, i) => (i % 2 === 0 ? [510 + v * 60] : [250 - v * 7.5])),
						{ tone: 'muted', fill: 0.25 }
					),
					hbike: text(615, 118, '🚲', { size: 24 }),
					x1: segment(520, 70, 740, 250, { tone: 'error', width: 4 }),
					x2: segment(740, 70, 520, 250, { tone: 'error', width: 4 }),
					...road(20, false),
					roadL: text(625, ROAD.y - 95, 'the real road is flat', { size: 16, tone: 'result' })
				}
			}
		},
		{
			short: 'Speed-time graph',
			chapter: 'derive',
			title: 'Area under the speed graph is distance',
			body: [
				'A different kind of graph: <b>speed</b> up, time across. A car drives at a steady 10 metres per second for 5 seconds. The line is flat, but the car is moving: flat here means steady speed.',
				'Distance = speed × time = 10 × 5 = 50 m. The shaded rectangle under the line is 5 wide and 10 tall, so its area is also 50. The <b>area under a speed-time graph is the distance travelled</b>.'
			],
			callout: {
				kind: 'warn',
				text: 'On a speed-time graph, flat means “steady speed”, not “stopped”. Stopped is a line lying along the time axis, at speed 0.'
			},
			changes: [
				'− journey graph',
				'+ speed-time axes',
				'+ flat line at 10 m/s',
				'+ shaded rectangle',
				'+ panel'
			],
			metrics: { time: '5 s', dist: '50 m', speed: '10 m/s' },
			scene: {
				entities: {
					ax2: axG(),
					area: polygon([0, 0, 5, 0, 5, 10, 0, 10], {
						frame: G,
						tone: 'teal',
						fill: 0.3,
						width: 0
					}),
					car: plot(G, [0, 10, 5, 10], { tone: 'blue' }),
					work: panel(
						440,
						110,
						330,
						[
							'distance = speed × time',
							'= 10 m/s × 5 s = 50 m',
							'rectangle area = width × height = 5 × 10 = 50'
						],
						{ size: 15, highlight: 2 }
					)
				}
			}
		},
		{
			short: 'Speeding up',
			chapter: 'technique',
			title: 'A triangle is half a rectangle',
			body: [
				'Now a car starts from rest and speeds up steadily to 10 m/s in 4 seconds. The area under the line is a triangle. Two copies of it make a 4 × 10 rectangle, so the triangle is <b>half</b> of 40: 20 m.',
				'The same answer comes from its average speed: halfway between 0 and 10 is 5 m/s, for 4 s, gives 20 m. And the slope, 2.5, tells how quickly the speed grows each second. This is called <b>acceleration</b>.'
			],
			changes: [
				'~ line rises from 0 to 10 m/s',
				'+ shaded triangle',
				'+ dashed rectangle split in two',
				'+ panel'
			],
			metrics: { time: '4 s', dist: '20 m', speed: '0 → 10 m/s' },
			interact: {
				kind: 'slider',
				controls: [{ key: 't', label: 'time $t$ (s)', min: 0, max: 4, step: 0.5, value: 4 }]
			},
			scene: { entities: {} },
			live: (v) => {
				const t = Number(v.t);
				const s = 2.5 * t;
				return {
					scene: {
						entities: {
							ax2: axG(),
							box: polygon([0, 0, 4, 0, 4, 10, 0, 10], {
								frame: G,
								tone: 'muted',
								dashed: true,
								width: 2
							}),
							area: polygon([0, 0, t, 0, t, s], { frame: G, tone: 'teal', fill: 0.35, width: 0 }),
							car: plot(G, [0, 0, 4, 10], { tone: 'blue' }),
							now: point(G, t, s, {
								tone: 'accent',
								r: 7,
								label: `${num(s)} m/s`,
								labelPos: t < 1 ? 'ne' : 'nw'
							}),
							work: panel(
								420,
								70,
								355,
								[
									'rectangle: $4 \\times 10 = 40$',
									'triangle = half: $40 \\div 2 = 20$ m',
									'or: average speed $(0 + 10) \\div 2$',
									'$= 5$ m/s, × 4 s = 20 m',
									'slope = $10 \\div 4 = 2.5$:',
									'speed grows 2.5 m/s every second'
								],
								{ size: 15 }
							),
							sofar: text(600, 330, `area so far: ${num(1.25 * t * t)} m`, {
								size: 22,
								tone: 'teal'
							})
						}
					},
					metrics: { time: `${num(t)} s`, dist: `${num(1.25 * t * t)} m`, speed: `${num(s)} m/s` }
				};
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>On a <b>distance-time</b> graph, the <b>slope is the speed</b>. Steeper means faster.</li><li>Flat means stopped. Going down means heading back.</li><li>The graph shows distance against time, not the shape of the road.</li><li>On a <b>speed-time</b> graph, the <b>area under the line is the distance</b>. Its slope is the acceleration.</li><li>A triangle’s area is half the rectangle around it.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Later, calculus uses this same “slope means rate” idea on curved graphs, where the speed keeps changing.'
			},
			changes: ['+ both graphs side by side'],
			metrics: { time: '—', dist: '—', speed: '—' },
			scene: {
				entities: (() => {
					const L: Frame = { ...F, x: 60, y: 60, w: 300, h: 300 };
					const R: Frame = { ...G, x: 460, y: 60, w: 300, h: 300 };
					const labels: [string, number, number][] = [
						['10 km/h', 0.15, 8],
						['0', 1.25, 12],
						['20 km/h', 1.3, 18],
						['10 km/h', 3.3, 11]
					];
					const out: Entities = {
						ax: axes(L, { xlabel: 'time (h)', ylabel: 'distance (km)', ystep: 4 }),
						ride: plot(L, RIDE, { tone: 'blue' })
					};
					labels.forEach(([s, x, y], i) => {
						out[`sp${i}`] = text(sx(L, x), sy(L, y), s, { size: 14, tone: 'accent' });
					});
					return {
						...out,
						ax2: axes(R, { xlabel: 'time (s)', ylabel: 'speed (m/s)', ystep: 2 }),
						area: polygon([0, 0, 4, 0, 4, 10], { frame: R, tone: 'teal', fill: 0.35, width: 0 }),
						car: plot(R, [0, 0, 4, 10], { tone: 'blue' }),
						al: text(sx(R, 3), sy(R, 2.5), '20 m', { size: 18, tone: 'teal' })
					};
				})()
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'A distance-time graph is a straight line from (0 h, 0 km) to (2 h, 90 km). What is the speed?',
			answer: 45,
			unit: 'km/h',
			explain: 'Slope = rise ÷ run = $90 \\div 2 = 45$ km/h.'
		},
		{
			kind: 'number',
			question:
				'On a speed-time graph, speed rises steadily from 0 to 20 m/s in 10 s. How far does it travel?',
			answer: 100,
			unit: 'm',
			explain: 'Area of the triangle: $\\frac{1}{2} \\times 10 \\times 20 = 100$ m.'
		},
		{
			kind: 'choice',
			question: 'A flat section on a distance-time graph means…',
			choices: [
				{ text: 'moving at a steady speed' },
				{ text: 'standing still', correct: true },
				{ text: 'going downhill' }
			],
			explain: 'Time passes but the distance does not change, so the object is not moving.'
		}
	]
};

export default lesson;
