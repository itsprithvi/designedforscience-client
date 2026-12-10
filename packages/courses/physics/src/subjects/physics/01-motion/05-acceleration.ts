import type { Entity, Tone } from '@dfs/engine';
import { circle, counter, numberLine, panel, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/01-motion/05-acceleration.md
 * No physics kit yet: vehicles are rects with circle wheels (ids carB body,
 * carC cabin/windows, carW1/carW2 wheels), so the car slides between steps and
 * stretches into the bus. Ghost copies (strobe picture) are faint body rects
 * gh0…gh10; their time labels tl0…, the gaps between them gp0….
 *
 * Car from rest at 2 m/s²: v = 2t, x = t² (0, 1, 4 … 100 m in 10 s).
 * Scooter 0 → 12 m/s in 4 s: 3 m/s²; at 4 s car 8 m/s at 16 m, scooter 12 m/s at 24 m.
 * Toggle (5 s, all 75 m): +2, 0, −2 m/s². Bus 15 → 0 m/s in 5 s: −3 m/s².
 * Train 0 → 20 m/s at 0.5 m/s²: 40 s.
 */

type Entities = Record<string, Entity>;

/** "+2 m/s²", "−3 m/s²", "0 m/s²" (true minus sign). */
const acc = (a: number, plus = false) =>
	a > 0 ? `${plus ? '+' : ''}${a} m/s²` : a < 0 ? `−${-a} m/s²` : '0 m/s²';
const ms = (v: number) => `${v} m/s`;
const metres = (d: number) => `${String(d).replace('-', '−')} m`;

// ── Road and vehicles ───────────────────────────────────────────────────────
const ROAD_Y = 110;
const LEFT = 60;
const RIGHT = 740;
const X = (d: number, max: number) => LEFT + ((RIGHT - LEFT) * d) / max;

const road = (y = ROAD_Y, id = 'road'): Entities => ({
	[id]: segment(30, y, 770, y, { width: 8, tone: 'muted' })
});

/** Road scale under the road, from 0 to `max` m. */
function scale(max: number): Entities {
	const every = max === 40 ? 10 : 20;
	const labels: Record<string, string> = {};
	for (let v = 0; v <= max; v += every) labels[String(v)] = `${v} m`;
	return {
		scale: numberLine({
			x: LEFT,
			y: 146,
			width: RIGHT - LEFT,
			min: 0,
			max,
			step: max === 40 ? 5 : 10,
			labelEvery: 0,
			labels,
			tone: 'muted'
		})
	};
}

type Kind = 'car' | 'bus';
const BODY: Record<Kind, number> = { car: 44, bus: 68 };

/** The car (or bus) centred at scene x, wheels on the road at `y`. */
function vehicle(x: number, kind: Kind = 'car', y = ROAD_Y): Entities {
	const w = BODY[kind];
	const tone: Tone = kind === 'car' ? 'accent' : 'given';
	return {
		carB: rect(x - w / 2, y - 32, w, 18, { tone, fill: 0.85, width: 2 }),
		carC:
			kind === 'car'
				? rect(x - 12, y - 42, 24, 10, { tone, fill: 0.5, width: 2 })
				: rect(x - 28, y - 29, 56, 8, { tone: 'blue', fill: 0.6, width: 1.5 }),
		carW1: circle(x - w / 2 + 10, y - 10, 6, { filled: true }),
		carW2: circle(x + w / 2 - 10, y - 10, 6, { filled: true })
	};
}

function ghost(id: string, x: number, kind: Kind = 'car'): Entities {
	const w = BODY[kind];
	const tone: Tone = kind === 'car' ? 'accent' : 'given';
	return {
		[id]: rect(x - w / 2, ROAD_Y - 32, w, 18, { tone, fill: 0.3, width: 1.5, alpha: 0.35 })
	};
}

/** The scooter in lane 2, centred at scene x. */
function scooter(x: number, y: number): Entities {
	return {
		scB: rect(x - 15, y - 25, 30, 11, { tone: 'teal', fill: 0.85, width: 2 }),
		scW1: circle(x - 10, y - 9, 5, { filled: true }),
		scW2: circle(x + 10, y - 9, 5, { filled: true }),
		scR: counter(x, y - 40, { r: 12, style: 'person', tone: 'teal' })
	};
}

// ── Steps 1 and 4: car and scooter side by side ─────────────────────────────
const LANE1 = 130;
const LANE2 = 240;
const greenLight = (): Entities => ({
	light: circle(60, 40, 12, { tone: 'result', filled: true }),
	lightT: text(82, 40, 'Green light!', { size: 17, anchor: 'start', tone: 'result' })
});

function lanes(after: number, revealed: boolean): Entities {
	const carX = X(after * after, 100); // x = t² for the car
	const scX = X(1.5 * after * after, 100); // x = 1.5 t² for the scooter
	const out: Entities = {
		...road(LANE1),
		...road(LANE2, 'road2'),
		...vehicle(carX, 'car', LANE1),
		...scooter(scX, LANE2),
		carInfo: text(560, 92, 'Car: 0 → 20 m/s in 10 s', { size: 17 }),
		scInfo: text(560, 202, 'Scooter: 0 → 12 m/s in 4 s', { size: 17 })
	};
	if (revealed) {
		out.carV = text(carX + 36, LANE1 - 22, ms(8), { size: 16, anchor: 'start', tone: 'accent' });
		out.scV = text(scX + 30, LANE2 - 18, ms(12), { size: 16, anchor: 'start', tone: 'teal' });
	}
	return out;
}

// ── Step 2: the car second by second ────────────────────────────────────────
const TIMES = Array.from({ length: 11 }, (_, i) => i);
function velocityTable(upTo: number) {
	return table(
		40,
		206,
		[
			['time (s)', ...TIMES.map(String)],
			['velocity (m/s)', ...TIMES.map((t) => (t <= upTo ? String(2 * t) : ''))]
		],
		{ colW: [150, ...TIMES.map(() => 52)], rowH: 36, size: 16, highlightRow: 1 }
	);
}

function carGhosts(t: number): Entities {
	let out: Entities = {};
	for (let i = 0; i < t; i++) out = { ...out, ...ghost(`gh${i}`, X(i * i, 100)) };
	return out;
}

function secondBySecond(t: number) {
	return {
		scene: {
			entities: {
				...road(),
				...scale(100),
				...carGhosts(t),
				...vehicle(X(t * t, 100)),
				read: text(400, 30, `t = ${t} s · velocity = ${ms(2 * t)}`, { size: 20, tone: 'accent' }),
				tbl: velocityTable(t)
			}
		},
		metrics: { u: ms(0), v: ms(2 * t), t: `${t} s`, a: '?' }
	};
}

/** "+2" between each pair of table columns. */
function jumps(): Entities {
	const out: Entities = {};
	for (let i = 0; i < 10; i++)
		out[`j${i}`] = text(40 + 150 + 52 * (i + 1), 194, '+2', { size: 14, tone: 'accent' });
	return out;
}

// ── Steps 5 and 6: strobe pictures ──────────────────────────────────────────
interface Run {
	kind: Kind;
	max: number;
	pos: number[];
	vel: number[];
	work: string[];
	a: string;
}
type RunKey = 'up' | 'steady' | 'down' | 'bus';
const RUNS: Record<RunKey, Run> = {
	up: {
		kind: 'car',
		max: 80,
		pos: [0, 11, 24, 39, 56, 75],
		vel: [10, 12, 14, 16, 18, 20],
		work: ['a = (20 m/s − 10 m/s) ÷ 5 s', '= +2 m/s²'],
		a: acc(2, true)
	},
	steady: {
		kind: 'car',
		max: 80,
		pos: [0, 15, 30, 45, 60, 75],
		vel: [15, 15, 15, 15, 15, 15],
		work: ['a = (15 m/s − 15 m/s) ÷ 5 s', '= 0 m/s²'],
		a: acc(0)
	},
	down: {
		kind: 'car',
		max: 80,
		pos: [0, 19, 36, 51, 64, 75],
		vel: [20, 18, 16, 14, 12, 10],
		work: ['a = (10 m/s − 20 m/s) ÷ 5 s', '= −2 m/s²'],
		a: acc(-2)
	},
	bus: {
		kind: 'bus',
		max: 40,
		pos: [0, 13.5, 24, 31.5, 36, 37.5],
		vel: [15, 12, 9, 6, 3, 0],
		work: ['a = (0 m/s − 15 m/s) ÷ 5 s', '= −3 m/s²'],
		a: acc(-3)
	}
};

function strobe(key: RunKey, showWork = true) {
	const r = RUNS[key];
	const xs = r.pos.map((d) => X(d, r.max));
	let out: Entities = { ...road(), ...scale(r.max) };
	xs.forEach((x, i) => {
		if (i < xs.length - 1) out = { ...out, ...ghost(`gh${i}`, x, r.kind) };
		// Labels closer than 40 units to the one before step up a row.
		const tight = i > 0 && x - xs[i - 1]! < 40;
		out[`tl${i}`] = text(x, tight ? 36 : 54, `${i} s`, { size: 14, tone: 'muted' });
		if (i > 0)
			out[`gp${i - 1}`] = text((xs[i - 1]! + x) / 2, 128, metres(r.pos[i]! - r.pos[i - 1]!), {
				size: 14,
				tone: 'blue'
			});
	});
	const secs = r.vel.map((_, i) => String(i));
	return {
		...out,
		...vehicle(xs.at(-1)!, r.kind),
		tbl: table(
			85,
			206,
			[
				['time (s)', ...secs],
				['velocity (m/s)', ...r.vel.map(String)]
			],
			{ colW: [150, ...secs.map(() => 80)], rowH: 36, size: 16, highlightRow: 1 }
		),
		...(showWork
			? { work: panel(150, 292, 500, r.work, { title: 'Acceleration', highlight: 1, lineH: 30 }) }
			: {})
	};
}

function runView(key: 'up' | 'steady' | 'down') {
	const r = RUNS[key];
	return {
		scene: { entities: strobe(key) },
		metrics: { u: ms(r.vel[0]!), v: ms(r.vel.at(-1)!), t: '5 s', a: r.a }
	};
}

function bus(revealed: boolean) {
	return {
		scene: { entities: strobe('bus', revealed) },
		metrics: { u: ms(15), v: ms(0), t: '5 s', a: revealed ? RUNS.bus.a : '?' }
	};
}

// ── Step 7: the train ───────────────────────────────────────────────────────
function train(): Entities {
	const out: Entities = { track: segment(30, 140, 770, 140, { width: 6, tone: 'muted' }) };
	for (let i = 0; i < 3; i++) {
		const x = 230 + i * 116;
		out[`tr${i}`] = rect(x, 92, 108, 36, { tone: 'blue', fill: 0.6, width: 2 });
		out[`tw${i}a`] = circle(x + 22, 132, 7, { filled: true });
		out[`tw${i}b`] = circle(x + 86, 132, 7, { filled: true });
	}
	out.trA = text(400, 60, 'a = 0.5 m/s²: +0.5 m/s every second', { size: 18, tone: 'accent' });
	return out;
}

const lesson: LessonInput = {
	id: 'acceleration',
	title: 'Acceleration: how fast velocity changes',
	summary:
		'The light turns green. A car reaches 20 m/s and a scooter only 12 m/s, yet the scooter has the bigger acceleration. Find out why.',
	level: 'beginner',
	minutes: 9,
	version: 1,
	requires: ['velocity'],
	metrics: [
		{ key: 'u', label: 'Start' },
		{ key: 'v', label: 'End' },
		{ key: 't', label: 'Time' },
		{ key: 'a', label: 'Acceleration' }
	],
	goals: [
		{ text: 'See velocity grow by the same amount every second', step: 2 },
		{ text: 'Find acceleration as change in velocity ÷ time, in m/s²', step: 3 },
		{ text: 'Tell a big acceleration from a big velocity', step: 4 },
		{ text: 'Recognise speeding up, steady and slowing down by +, 0 and −', step: 5 },
		{ text: 'Find a negative acceleration for slowing down', step: 6 },
		{ text: 'Rearrange to find the time a change takes', step: 7 }
	],
	steps: [
		{
			short: 'Green light',
			chapter: 'problem',
			title: 'Which one speeds up faster?',
			body: [
				'The light turns green. A car pulls away and reaches 20 m/s (metres per second) after 10 s. A scooter beside it reaches 12 m/s after only 4 s.',
				'The car ends up going faster. But which one <b>speeds up faster</b>? To answer, you need a way to measure how quickly velocity changes.'
			],
			callout: {
				kind: 'concept',
				text: 'We treat both as moving in a straight line, in the + direction, and ignore their size.'
			},
			changes: ['+ green light', '+ car and scooter at the start', '+ the question'],
			metrics: { u: ms(0), v: ms(20), t: '10 s', a: '?' },
			scene: {
				entities: {
					...greenLight(),
					...lanes(0, false),
					q1: text(400, 320, 'Which one speeds up faster?', { size: 20, tone: 'unknown' }),
					q2: text(400, 360, 'The car ends up faster. Does that settle it?', {
						size: 17,
						tone: 'muted',
						bold: false
					})
				}
			}
		},
		{
			short: 'Watch the car',
			chapter: 'explore',
			title: 'The velocity grows every second',
			body: [
				'Drag the slider to run the car second by second. Watch its velocity: 0, 2, 4, 6 m/s… Every second it goes <b>2 m/s faster</b>.',
				'The ghost cars show where it was each second. The gaps grow, because each second it is moving faster than the second before.'
			],
			changes: [
				'− scooter and light',
				'+ road scale',
				'+ ghost car each second',
				'+ time slider',
				'+ velocity table'
			],
			metrics: secondBySecond(4).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'time', label: 'Time (s)', min: 0, max: 10, step: 1, value: 4 }]
			},
			scene: secondBySecond(4).scene,
			live: (v) => secondBySecond(Math.max(0, Math.min(10, Math.round(Number(v.time)))))
		},
		{
			short: 'Change per second',
			chapter: 'derive',
			title: 'Acceleration: change in velocity ÷ time',
			body: [
				'The car’s velocity went from 0 m/s to 20 m/s in 10 s. That is 20 m/s of change, shared out as <b>2 m/s every second</b>.',
				'How fast velocity changes is called <b>acceleration</b>, $a$. Take the end velocity $v$, subtract the start velocity $u$, and divide by the time $t$: $a = (v - u) \\div t$.'
			],
			callout: {
				kind: 'tip',
				text: 'The unit: (m/s) ÷ s = m/s per second, written m/s² and said “metres per second squared”. It means “m/s gained every second”.'
			},
			changes: ['− slider', '+ “+2” between columns', '+ acceleration working'],
			metrics: { u: ms(0), v: ms(20), t: '10 s', a: acc(2) },
			scene: {
				entities: {
					...road(),
					...scale(100),
					...carGhosts(10),
					...vehicle(X(100, 100)),
					...jumps(),
					tbl: velocityTable(10),
					work: panel(
						150,
						292,
						500,
						['a = (v − u) ÷ t', '= (20 m/s − 0 m/s) ÷ 10 s', '= 2 m/s every second = 2 m/s²'],
						{ title: 'Acceleration', highlight: 2, lineH: 30 }
					)
				}
			}
		},
		{
			short: 'Car or scooter?',
			chapter: 'predict',
			title: 'Which has the bigger acceleration?',
			body: [
				'Back to the green light. The car goes from 0 to 20 m/s in 10 s. The scooter goes from 0 to 12 m/s in 4 s. Which has the bigger acceleration?'
			],
			revealBody: [
				'The <b>scooter</b>: 12 m/s ÷ 4 s = 3 m/s², against the car’s 2 m/s². After 4 s the scooter is already at 12 m/s and the car only at 8 m/s, so the scooter is ahead.'
			],
			callout: {
				kind: 'warn',
				text: 'A big acceleration is not the same as a big velocity. Acceleration says how quickly velocity changes, not how fast you are going.'
			},
			changes: [
				'− table and working',
				'+ both lanes again',
				'~ (after you answer) both move on 4 s',
				'~ (after you answer) + working for both'
			],
			metrics: { u: ms(0), v: ms(12), t: '4 s', a: '?' },
			predict: {
				question: 'Which has the bigger acceleration?',
				choices: [
					{
						text: 'the car: it ends up faster',
						hint: 'Ending faster isn’t the same as speeding up faster. How much velocity does each gain every second?'
					},
					{ text: 'the scooter', correct: true },
					{
						text: 'they are the same: both start from 0 m/s',
						hint: 'They start the same, but gain velocity at different rates. Divide each change in velocity by its time.'
					}
				]
			},
			scene: { entities: lanes(0, false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: {
								entities: {
									...lanes(4, true),
									work: panel(
										150,
										280,
										500,
										['Car: 20 m/s ÷ 10 s = 2 m/s²', 'Scooter: 12 m/s ÷ 4 s = 3 m/s²'],
										{ title: 'Acceleration', highlight: 1, lineH: 30 }
									)
								}
							},
							metrics: { u: ms(0), v: ms(12), t: '4 s', a: acc(3) }
						}
					: {}
		},
		{
			short: 'Up, steady, down',
			chapter: 'explore',
			title: 'Speeding up, steady, slowing down',
			body: [
				'Switch between the three runs. Growing gaps mean speeding up, and the acceleration is <b>positive</b>. Equal gaps mean a steady velocity, and the acceleration is <b>zero</b>.',
				'Shrinking gaps mean slowing down. The velocity falls, so $v - u$ is negative, and so is the acceleration.'
			],
			callout: {
				kind: 'insight',
				text: 'A car cruising at a steady 15 m/s has zero acceleration, however fast it goes. Velocity also has a direction, so turning a corner changes velocity too: that is acceleration as well, which you will meet later in the course.'
			},
			changes: [
				'− scooter lane',
				'+ ghost cars at each second with gaps',
				'+ toggle: speeding up, steady, slowing down'
			],
			metrics: runView('up').metrics,
			interact: {
				kind: 'toggle',
				key: 'run',
				label: 'Run',
				value: 'up',
				options: [
					{ value: 'up', label: 'Speeding up' },
					{ value: 'steady', label: 'Steady' },
					{ value: 'down', label: 'Slowing down' }
				]
			},
			scene: runView('up').scene,
			live: (v) => {
				const k = String(v.run);
				return runView(k === 'steady' || k === 'down' ? k : 'up');
			}
		},
		{
			short: 'The bus brakes',
			chapter: 'predict',
			title: 'What is the acceleration of a braking bus?',
			body: [
				'A bus moving at 15 m/s brakes and stops in 5 s. Its velocity drops by 3 m/s every second. What is its acceleration?'
			],
			revealBody: [
				'<b>−3 m/s²</b>. The change in velocity is 0 m/s − 15 m/s = −15 m/s, and −15 m/s ÷ 5 s = −3 m/s².',
				'The bus moves in the + direction, so a minus acceleration here means it is <b>slowing down</b>.'
			],
			callout: {
				kind: 'warn',
				text: 'In physics, slowing down is acceleration too. People often call it deceleration. Don’t drop the minus sign: it tells you the velocity is going down.'
			},
			changes: ['− toggle', '~ car → bus', '~ road scale 0–40 m', '~ (after you answer) + working'],
			metrics: bus(false).metrics,
			interact: {
				kind: 'input',
				prompt: 'The bus’s acceleration is … m/s².',
				answer: -3,
				tolerance: 0,
				hints: [
					{
						values: [3],
						text: 'Right size, but the velocity went down. The change is 0 − 15, which is negative.'
					},
					{
						values: [15, -15],
						text: 'That is the change in velocity. Divide it by the time, 5 s.'
					}
				],
				otherHint: 'a = (v − u) ÷ t, with u = 15 m/s, v = 0 m/s and t = 5 s.'
			},
			scene: bus(false).scene,
			live: ({ revealed }) => bus(revealed === true)
		},
		{
			short: 'How long?',
			chapter: 'technique',
			title: 'How long to reach 20 m/s?',
			body: [
				'A train pulls out of a station with an acceleration of 0.5 m/s². It gains 0.5 m/s every second. How long until it reaches 20 m/s?',
				'It needs 20 m/s of change, at 0.5 m/s each second: $20 \\div 0.5 = 40$ s. In symbols, swap $t$ and $a$ in the rule: $t = (v - u) \\div a$.'
			],
			callout: {
				kind: 'tip',
				text: 'Check the units: (m/s) ÷ (m/s²) = s. If your units come out as seconds, you divided the right way round.'
			},
			changes: ['− bus and table', '+ train on a track', '+ working for the time'],
			metrics: { u: ms(0), v: ms(20), t: '40 s', a: acc(0.5) },
			scene: {
				entities: {
					...train(),
					work: panel(
						150,
						190,
						500,
						['a = (v − u) ÷ t', 'so t = (v − u) ÷ a', '= (20 m/s − 0 m/s) ÷ 0.5 m/s²', '= 40 s'],
						{ title: 'Time', highlight: 3, lineH: 34 }
					)
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Acceleration</b> is how fast velocity changes: $a = (v - u) \\div t$.</li><li>Its unit is <b>m/s²</b>: metres per second gained every second.</li><li>Speeding up: $a$ is +. Steady velocity: $a = 0$. Slowing down (moving in the + direction): $a$ is −.</li><li>A big acceleration is not a big velocity: the scooter (3 m/s²) out-accelerates the car (2 m/s²).</li><li>To find the time: $t = (v - u) \\div a$.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: draw velocity against time. The steepness of that graph is the acceleration, and the area under it is the distance.'
			},
			changes: ['− train', '+ car with its ghosts', '+ recap card'],
			metrics: { u: ms(0), v: ms(20), t: '10 s', a: acc(2) },
			scene: {
				entities: {
					...road(),
					...scale(100),
					...carGhosts(10),
					...vehicle(X(100, 100)),
					rules: panel(
						120,
						200,
						560,
						[
							'a = (v − u) ÷ t, in m/s²',
							'+ speeding up · 0 steady · − slowing down',
							'Big acceleration ≠ big velocity',
							't = (v − u) ÷ a'
						],
						{ title: 'Rules', size: 17, lineH: 32 }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question: 'A bike speeds up from 4 m/s to 20 m/s in 8 s. What is its acceleration, in m/s²?',
			answer: 2,
			unit: 'm/s²',
			explain: '$a = (v - u) \\div t = (20 - 4) \\div 8 = 2$ m/s².'
		},
		{
			kind: 'choice',
			question: 'A plane cruises at a steady 250 m/s in a straight line. Its acceleration is…',
			choices: [
				{ text: 'very big, because it is so fast' },
				{ text: '250 m/s²' },
				{ text: '0 m/s²', correct: true },
				{ text: 'negative' }
			],
			explain:
				'Its velocity isn’t changing, so there is no acceleration. A big velocity is not a big acceleration.'
		}
	]
};

export default lesson;
