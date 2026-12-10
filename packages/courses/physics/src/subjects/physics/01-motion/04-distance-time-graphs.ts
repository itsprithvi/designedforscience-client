import type { Entity, Tone } from '@dfs/engine';
import {
	axes,
	counter,
	panel,
	plot,
	point,
	sample,
	segment,
	sx,
	sy,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/01-motion/04-distance-time-graphs.md
 * No physics kit yet: the road is a thick segment with Asha as a `person`
 * counter (id `asha`) that slides along it. The ride is one `plot` (id `ride`);
 * `hl` is a thick two-point plot over one part, so it slides between parts.
 * Gradient triangles keep ids tAc/tUp (+ labels) so they move between parts.
 *
 * Ride (s → m from home): (0, 0) → (60, 300) → (90, 300) → (140, 700) → (240, 0).
 * Gradients: A +5 m/s, B 0 m/s, C +8 m/s, D −7 m/s.
 */

type Entities = Record<string, Entity>;

const RIDE: [number, number][] = [
	[0, 0],
	[60, 300],
	[90, 300],
	[140, 700],
	[240, 0]
];
type Part = 'A' | 'B' | 'C' | 'D';
const PARTS: Part[] = ['A', 'B', 'C', 'D'];
const partIndex = (p: Part) => PARTS.indexOf(p);
const ends = (p: Part) => [RIDE[partIndex(p)]!, RIDE[partIndex(p) + 1]!] as const;
const gradientOf = (p: Part) => {
	const [[t0, d0], [t1, d1]] = ends(p);
	return (d1 - d0) / (t1 - t0);
};

/** Distance from home at time t (s). */
function from(t: number) {
	for (let i = 0; i + 1 < RIDE.length; i++) {
		const [t0, d0] = RIDE[i]!;
		const [t1, d1] = RIDE[i + 1]!;
		if (t <= t1) return d0 + ((d1 - d0) * (t - t0)) / (t1 - t0);
	}
	return 0;
}

/** "+5 m/s", "−7 m/s", "0 m/s" (true minus sign). */
const vel = (v: number) => (v > 0 ? `+${v} m/s` : v < 0 ? `−${-v} m/s` : '0 m/s');
const m = (v: number) => `${Math.round(v)} m`;

// ── Graph ───────────────────────────────────────────────────────────────────
const F: Frame = { x: 90, y: 150, w: 420, h: 230, xmin: 0, xmax: 240, ymin: 0, ymax: 800 };
const graph = (): Entities => ({
	graph: axes(F, { xstep: 20, ystep: 100, xlabel: 'time (s)', ylabel: 'distance from home (m)' }),
	ride: plot(F, RIDE.flat(), { tone: 'blue', width: 3 })
});

/** Part letters (or, in the recap, each part's velocity). */
const LETTERS: Record<Part, { x: number; y: number }> = {
	A: { x: 125, y: 320 },
	B: { x: 221, y: 276 },
	C: { x: 272, y: 230 },
	D: { x: 388, y: 205 }
};
const letters = (): Entities =>
	Object.fromEntries(
		PARTS.map((p) => [`l${p}`, text(LETTERS[p].x, LETTERS[p].y, p, { size: 18, tone: 'muted' })])
	);

const VEL_LABELS: Record<Part, { x: number; y: number; anchor: 'start' | 'middle' | 'end' }> = {
	A: { x: 140, y: 350, anchor: 'start' },
	B: { x: 221, y: 276, anchor: 'middle' },
	C: { x: 282, y: 230, anchor: 'end' },
	D: { x: 400, y: 205, anchor: 'start' }
};
const velLabels = (): Entities =>
	Object.fromEntries(
		PARTS.map((p) => {
			const l = VEL_LABELS[p];
			return [
				`l${p}`,
				text(l.x, l.y, vel(gradientOf(p)), { size: 16, anchor: l.anchor, tone: 'accent' })
			];
		})
	);

/** Thick highlight over one part. */
const highlight = (p: Part): Entities => {
	const [a, b] = ends(p);
	return { hl: plot(F, [...a, ...b], { tone: 'accent', width: 6 }) };
};

// ── Road strip ──────────────────────────────────────────────────────────────
const RX = (d: number) => 90 + (d * 420) / 800;
const road = (): Entities => ({
	road: segment(70, 70, 530, 70, { width: 8, tone: 'muted' }),
	homeT: segment(RX(0), 60, RX(0), 80, { width: 3, tone: 'ink' }),
	postT: segment(RX(700), 60, RX(700), 80, { width: 3, tone: 'ink' }),
	homeN: text(RX(0), 96, 'Home', { size: 15 }),
	postN: text(RX(700), 96, 'Post box', { size: 15 })
});
const asha = (d: number): Entities => ({
	asha: counter(RX(d), 44, { r: 18, style: 'person', tone: 'accent' })
});

// ── Gradient triangles ──────────────────────────────────────────────────────
const dash = (t0: number, d0: number, t1: number, d1: number) =>
	segment(sx(F, t0), sy(F, d0), sx(F, t1), sy(F, d1), { width: 2.5, tone: 'accent', dashed: true });

/** Across, then up (or down) for one part; labels placed so they clear the ride line. */
function triangle(p: Part): Entities {
	if (p === 'A')
		return {
			tAc: dash(0, 0, 60, 0),
			tAcL: text(sx(F, 30), sy(F, 0) - 14, '60 s', { size: 15, tone: 'accent' }),
			tUp: dash(60, 0, 60, 300),
			tUpL: text(sx(F, 60) + 8, sy(F, 150), '300 m', { size: 15, anchor: 'start', tone: 'accent' })
		};
	if (p === 'B')
		return {
			tAc: dash(60, 300, 90, 300),
			tAcL: text(sx(F, 75), sy(F, 300) + 18, '30 s', { size: 15, tone: 'accent' })
		};
	if (p === 'C')
		return {
			tAc: dash(90, 300, 140, 300),
			tAcL: text(sx(F, 115), sy(F, 300) + 18, '50 s', { size: 15, tone: 'accent' }),
			tUp: dash(140, 300, 140, 700),
			tUpL: text(sx(F, 140) + 8, 270, '400 m', { size: 15, anchor: 'start', tone: 'accent' })
		};
	return {
		tAc: dash(140, 700, 240, 700),
		tAcL: text(sx(F, 190), sy(F, 700) - 13, '100 s', { size: 15, tone: 'accent' }),
		tUp: dash(240, 700, 240, 0),
		tUpL: text(sx(F, 240) - 8, 280, '−700 m', { size: 15, anchor: 'end', tone: 'accent' })
	};
}

const WORK: Record<Part, string[]> = {
	A: ['up ÷ across', '= 300 m ÷ 60 s', '= 5 m/s'],
	B: ['0 m ÷ 30 s', '= 0 m/s: stopped'],
	C: ['400 m ÷ 50 s', '= 8 m/s'],
	D: ['(0 m − 700 m) ÷ 100 s', '= −7 m/s']
};
const work = (p: Part) =>
	panel(555, 150, 220, WORK[p], { title: `Part ${p}`, highlight: WORK[p].length - 1, size: 17 });

// ── Step 2: read a moment ───────────────────────────────────────────────────
function moment(t: number) {
	const d = from(t);
	return {
		scene: {
			entities: {
				...road(),
				...asha(d),
				...graph(),
				...letters(),
				pt: point(F, t, d, { r: 7, tone: 'accent', guides: true }),
				read: text(665, 230, `${t} s → ${m(d)} from home`, { size: 18, tone: 'accent' })
			}
		},
		metrics: { time: `${t} s`, from: m(d), vel: '?' }
	};
}

// ── Step 4: steep part C ────────────────────────────────────────────────────
function steepC(revealed: boolean) {
	return {
		scene: {
			entities: {
				...road(),
				...asha(700),
				...graph(),
				...letters(),
				...highlight('C'),
				...(revealed
					? {
							...triangle('C'),
							work: work('C'),
							flat: text(660, 76, 'flat road: no hills', { size: 16, tone: 'result' })
						}
					: {})
			}
		},
		metrics: { time: '140 s', from: '700 m', vel: revealed ? vel(8) : '?' }
	};
}

// ── Step 5: three parts ─────────────────────────────────────────────────────
const TIMES: Record<Part, string> = { A: '0–60 s', B: '60–90 s', C: '90–140 s', D: '140–240 s' };
function partView(p: Part) {
	const end = ends(p)[1][1];
	return {
		scene: {
			entities: {
				...road(),
				...asha(end),
				...graph(),
				...letters(),
				...highlight(p),
				...triangle(p),
				work: work(p),
				flat: text(660, 76, 'flat road: no hills', { size: 16, tone: 'result' })
			}
		},
		metrics: { time: TIMES[p], from: m(end), vel: vel(gradientOf(p)) }
	};
}

// ── Step 6: heading home ────────────────────────────────────────────────────
function home(revealed: boolean) {
	return {
		scene: {
			entities: {
				...road(),
				...asha(0),
				...graph(),
				...letters(),
				...highlight('D'),
				...triangle('D'),
				flat: text(660, 76, 'flat road: no hills', { size: 16, tone: 'result' }),
				...(revealed ? { work: work('D') } : {})
			}
		},
		metrics: { time: '240 s', from: '0 m', vel: revealed ? vel(-7) : '?' }
	};
}

// ── Step 7: three small graphs ──────────────────────────────────────────────
interface Mini {
	id: string;
	x: number;
	title: string;
	fn: (t: number) => number;
	cap: [string, string];
	tone: Tone;
}
const MINIS: Mini[] = [
	{
		id: 'm1',
		x: 70,
		title: 'Steady',
		fn: (t) => 10 * t,
		cap: ['Same steepness', 'same speed'],
		tone: 'blue'
	},
	{
		id: 'm2',
		x: 330,
		title: 'Speeding up',
		fn: (t) => t * t,
		cap: ['Getting steeper', 'speeding up'],
		tone: 'result'
	},
	{
		id: 'm3',
		x: 590,
		title: 'Slowing down',
		fn: (t) => 20 * t - t * t,
		cap: ['Getting flatter', 'slowing down'],
		tone: 'accent'
	}
];
function minis(): Entities {
	const out: Entities = {};
	for (const g of MINIS) {
		const f: Frame = { x: g.x, y: 125, w: 170, h: 150, xmin: 0, xmax: 10, ymin: 0, ymax: 100 };
		const cx = g.x + 85;
		const dots = [0, 2, 4, 6, 8, 10].flatMap((t) => [t, g.fn(t)]);
		out[`${g.id}T`] = text(cx, 66, g.title, { size: 18 });
		out[`${g.id}Ax`] = axes(f, { xstep: 5, ystep: 50, xlabel: 'time (s)', ylabel: 'distance (m)' });
		out[`${g.id}P`] = plot(f, sample(f, g.fn, 41), { tone: g.tone, dots });
		out[`${g.id}C0`] = text(cx, 352, g.cap[0], { size: 15 });
		out[`${g.id}C1`] = text(cx, 376, g.cap[1], { size: 15, tone: 'muted', bold: false });
	}
	return out;
}

const lesson: LessonInput = {
	id: 'distance-time-graphs',
	title: 'Reading motion from a distance-time graph',
	summary:
		'One line on a graph tells the whole story of Asha’s bike ride. Learn to read when she was fast, when she stopped and when she turned for home.',
	level: 'beginner',
	minutes: 9,
	version: 1,
	requires: ['velocity', 'graphs-of-data'],
	metrics: [
		{ key: 'time', label: 'Time' },
		{ key: 'from', label: 'From home' },
		{ key: 'vel', label: 'Velocity' }
	],
	goals: [
		{ text: 'Read how far from home Asha is at any time', step: 2 },
		{ text: 'Find velocity as the gradient of a distance-time graph', step: 3 },
		{ text: 'Tell fast, slow and stopped apart by steepness', step: 5 },
		{ text: 'Read a line going down as coming back, with a negative velocity', step: 6 },
		{ text: 'Read a curve as a speed that is changing', step: 7 }
	],
	steps: [
		{
			short: 'Asha’s ride',
			chapter: 'problem',
			title: 'What does one line say about a whole ride?',
			body: [
				'Asha cycles along a flat, straight road to post a letter, then rides home. Her phone drew this graph of the ride.',
				'Across the bottom is time. Up the side is <b>how far from home</b> she is. When was she riding fastest? When did she stop? When did she turn back? It is all in this one line.'
			],
			changes: [
				'+ road with Asha at home',
				'+ graph of the ride, parts A to D',
				'+ three questions'
			],
			metrics: { time: '?', from: '?', vel: '?' },
			scene: {
				entities: {
					...road(),
					...asha(0),
					...graph(),
					...letters(),
					q1: text(665, 200, 'When was she fastest?', { size: 17, tone: 'unknown' }),
					q2: text(665, 240, 'When did she stop?', { size: 17, tone: 'unknown' }),
					q3: text(665, 280, 'When did she turn back?', { size: 17, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Read a moment',
			chapter: 'explore',
			title: 'Every point is one moment',
			body: [
				'Pick a time on the bottom axis. Go up to the line, then across: that is how far from home Asha is at that moment.',
				'Drag the slider and watch Asha ride. The point on the graph and Asha on the road always <b>tell the same story</b>.'
			],
			callout: {
				kind: 'concept',
				text: 'The up axis is her distance from home right now, not a step counter. That is why the line can come back down.'
			},
			changes: ['− questions', '+ point with guides', '+ time slider', '+ readout'],
			metrics: moment(60).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 't', label: 'Time (s)', min: 0, max: 240, step: 10, value: 60 }]
			},
			scene: moment(60).scene,
			live: (v) => moment(Math.max(0, Math.min(240, Math.round(Number(v.t) / 10) * 10)))
		},
		{
			short: 'Slope is velocity',
			chapter: 'derive',
			title: 'How steep is part A?',
			body: [
				'In part A the line rises 300 m while 60 s go by. You found gradients in the graphs lesson: up ÷ across. Here that is $300\\ \\text{m} \\div 60\\ \\text{s} = 5\\ \\text{m/s}$.',
				'But change in distance from home ÷ time taken is her velocity. So <b>the gradient of a distance-time graph is the velocity</b>: +5 m/s, away from home.'
			],
			callout: {
				kind: 'tip',
				text: 'The units work themselves out: metres ÷ seconds = metres per second, m/s.'
			},
			changes: ['− slider, point and readout', '+ gradient triangle on part A', '+ working'],
			metrics: { time: '60 s', from: '300 m', vel: vel(5) },
			scene: {
				entities: {
					...road(),
					...asha(300),
					...graph(),
					...letters(),
					...triangle('A'),
					work: work('A')
				}
			}
		},
		{
			short: 'Steep part C',
			chapter: 'predict',
			title: 'What was Asha doing in part C?',
			body: ['Part C is the steepest part of the graph. What was Asha doing then?'],
			revealBody: [
				'She was riding <b>fastest</b>: 400 m in 50 s is 8 m/s. She hurried because the post box was about to be emptied.',
				'The road is flat the whole way. The graph is not a picture of the road. Steep means <b>fast</b>, not uphill.'
			],
			callout: {
				kind: 'warn',
				text: 'Before you read any graph, read both axis labels. Ask yourself: what does “up” mean on this graph? Here up means farther from home.'
			},
			changes: [
				'− triangle on part A',
				'~ part C highlighted',
				'~ (after you answer) + triangle on part C and “8 m/s”'
			],
			metrics: steepC(false).metrics,
			predict: {
				question: 'In part C, Asha was…',
				choices: [
					{
						text: 'riding up a steep hill',
						hint: 'The graph shows distance from home against time, not the shape of the road. Her road is flat.'
					},
					{ text: 'riding faster than in any other part', correct: true },
					{
						text: 'slowing down',
						hint: 'Steeper means more metres every second. Is that slower or faster?'
					}
				]
			},
			scene: steepC(false).scene,
			live: ({ revealed }) => steepC(revealed === true)
		},
		{
			short: 'Steep, gentle, flat',
			chapter: 'explore',
			title: 'Steeper means faster; flat means stopped',
			body: [
				'Switch between the parts. The steeper the line, the more metres she covers each second, so the <b>faster</b> she goes.',
				'Part B is flat. Time passes, but her distance from home stays at 300 m. A gradient of zero means a velocity of zero: she was <b>stopped</b> at a red light for 30 s.'
			],
			callout: {
				kind: 'insight',
				text: 'Flat on a distance-time graph means stopped, not “moving steadily”. Moving steadily is a straight sloping line, like part A.'
			},
			changes: ['+ toggle: part A, B or C'],
			metrics: partView('B').metrics,
			interact: {
				kind: 'toggle',
				key: 'part',
				label: 'Part',
				value: 'B',
				options: [
					{ value: 'A', label: 'Part A' },
					{ value: 'B', label: 'Part B' },
					{ value: 'C', label: 'Part C' }
				]
			},
			scene: partView('B').scene,
			live: (v) => {
				const p = String(v.part);
				return partView(p === 'A' || p === 'C' ? p : 'B');
			}
		},
		{
			short: 'Heading home',
			chapter: 'predict',
			title: 'What is her velocity on the way home?',
			body: [
				'In part D the line goes <b>down</b>. Her distance from home shrinks from 700 m to 0 m in 100 s. What is her velocity?'
			],
			revealBody: [
				'<b>−7 m/s</b>. The gradient is (0 m − 700 m) ÷ 100 s. The minus sign means she is riding back towards home. Her speed is 7 m/s.',
				'Down the graph doesn’t mean slowing down. It means <b>coming back</b>.'
			],
			callout: {
				kind: 'insight',
				text: 'Asha rode 700 m out and 700 m back: 1400 m in all. But she ends at home, so her displacement is 0 m.'
			},
			changes: [
				'− toggle',
				'~ part D highlighted',
				'+ falling triangle',
				'~ Asha rides home',
				'~ (after you answer) + working'
			],
			metrics: home(false).metrics,
			interact: {
				kind: 'input',
				prompt: 'Asha’s velocity on the way home is … m/s.',
				answer: -7,
				tolerance: 0,
				hints: [
					{
						values: [7],
						text: '7 m/s is her speed. Which way is she riding? Towards home is the − direction.'
					},
					{
						values: [700, -700],
						text: 'That is how far she rode back. Divide it by the time it took, 100 s.'
					},
					{ values: [100], text: 'That is the time. Divide the change in distance by it.' }
				],
				otherHint: 'Gradient = (end − start) ÷ time, with the start at 700 m and the end at 0 m.'
			},
			scene: home(false).scene,
			live: ({ revealed }) => home(revealed === true)
		},
		{
			short: 'Curved lines',
			chapter: 'insight',
			title: 'A curve means the speed is changing',
			body: [
				'Asha’s graph was made of straight pieces, so her speed in each part stayed the same. Real journeys often curve.',
				'A line that gets <b>steeper</b> means the speed is growing: the dots get farther apart. A line that gets <b>flatter</b> means the speed is dropping. All three journeys go 100 m in 10 s, in very different ways.'
			],
			changes: ['− ride graph and road', '+ three small graphs: steady, speeding up, slowing down'],
			metrics: { time: '10 s', from: '100 m', vel: '?' },
			scene: { entities: minis() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>On a distance-time graph, time goes across and <b>distance from home</b> goes up. Each point is one moment.</li><li>The <b>gradient</b> (up ÷ across) is the velocity: 300 m ÷ 60 s = 5 m/s.</li><li>Steeper means faster. Flat means stopped.</li><li>Going down means coming back, with a negative velocity.</li><li>A curve means the speed is changing: steeper and steeper means speeding up.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: a changing speed has a name. How fast velocity changes is called acceleration.'
			},
			changes: ['− small graphs', '+ ride graph labelled with velocities', '+ recap card'],
			metrics: { time: '240 s', from: '0 m', vel: vel(-7) },
			scene: {
				entities: {
					...road(),
					...asha(0),
					...graph(),
					...velLabels(),
					rules: panel(
						555,
						150,
						220,
						[
							'Gradient = velocity',
							'Steeper = faster',
							'Flat = stopped',
							'Down = coming back',
							'Curve = changing speed'
						],
						{ title: 'Rules', size: 16 }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'On a distance-time graph, a part of the line is flat. There, the object is…',
			choices: [
				{ text: 'moving at a steady speed' },
				{ text: 'stopped', correct: true },
				{ text: 'speeding up' },
				{ text: 'coming back' }
			],
			explain: 'Flat means the distance isn’t changing as time goes on, so it isn’t moving.'
		},
		{
			kind: 'number',
			question:
				'A line on a distance-time graph rises from 0 m at 0 s to 240 m at 30 s. What is the velocity, in m/s?',
			answer: 8,
			unit: 'm/s',
			explain: 'Gradient = up ÷ across = 240 m ÷ 30 s = 8 m/s.'
		}
	]
};

export default lesson;
