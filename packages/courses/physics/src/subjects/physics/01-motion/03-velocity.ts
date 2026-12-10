import type { Entity, Tone } from '@dfs/engine';
import {
	at,
	circle,
	compassRose,
	counter,
	numberLine,
	panel,
	polygon,
	rect,
	segment,
	text
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/01-motion/03-velocity.md
 * No physics kit yet. The cyclone is two circles (ids cyc, cycEye) on a sea
 * with a 0–240 km number line measured from the coast (out to sea is +);
 * its hourly dots are counters h0…h7. Riya's road copies the first lesson's
 * street (−100 m to 500 m, east is +). The round track is a circle with a
 * `person` counter and a velocity arrow (ids runner, vArrow).
 *
 * Cyclone: 120 km out, 15 km/h for 8 h → end 0 km (−15 km/h) or 240 km (+15 km/h).
 * Riya: +400 m in 200 s (+2 m/s), 0 m in 150 s, −300 m in 150 s (−2 m/s);
 * whole trip +100 m in 500 s = +0.2 m/s (average speed 1.4 m/s).
 * Track: 400 m at 5 m/s, a lap in 80 s, turning 45° every 10 s.
 */

type Entities = Record<string, Entity>;

/** "+400 m", "−300 m", "0 m" (true minus sign). */
const signed = (v: number, unit: string) =>
	v > 0 ? `+${v} ${unit}` : v < 0 ? `−${-v} ${unit}` : `0 ${unit}`;

// ── The cyclone at sea ──────────────────────────────────────────────────────
const SEA = { x: 90, y: 235, width: 640, min: 0, max: 240 };
const CX = (v: number) => at(SEA, v);
const CY = 120;
const START = 120;
const HOURS = 8;
const SPEED = 15;
const seaLabels: Record<string, string> = {};
for (let v = 0; v <= 240; v += 40) seaLabels[String(v)] = `${v} km`;

const sea = (): Entities => ({
	land: polygon([20, 40, 90, 40, 90, 200, 20, 200], { tone: 'teal', fill: 0.35, width: 2 }),
	b1: rect(28, 120, 16, 40, { tone: 'ink', fill: 0.3, width: 1.5 }),
	b2: rect(48, 100, 16, 60, { tone: 'ink', fill: 0.3, width: 1.5 }),
	b3: rect(68, 130, 14, 30, { tone: 'ink', fill: 0.3, width: 1.5 }),
	cityN: text(55, 74, 'city', { size: 16, w: 60 }),
	water: rect(90, 40, 670, 160, { tone: 'blue', fill: 0.18, width: 2 }),
	seaN: text(720, 62, 'sea', { size: 16, tone: 'blue', w: 60 }),
	seaLine: numberLine({ ...SEA, step: 40, labels: seaLabels }),
	seaCap: text(730, 214, 'km from the coast', { size: 14, anchor: 'end', tone: 'muted' })
});

const cyclone = (km: number): Entities => ({
	cyc: circle(CX(km), CY, 22, { tone: 'unknown', filled: true }),
	cycEye: circle(CX(km), CY, 8, { tone: 'ink' })
});

/** Cyclone still at the start, with its speed and an unknown direction. */
const atStart = (q: string, tone: Tone = 'unknown'): Entities => ({
	...sea(),
	...cyclone(START),
	cycV: text(CX(START), 74, '15 km/h', { size: 17, tone: 'accent' }),
	cycDir: text(CX(START), 168, 'which way?', { size: 16, tone: 'unknown' }),
	q: text(400, 330, q, { size: 20, tone })
});

type Way = 'coast' | 'sea';
/** After 8 h in one direction: hourly dots, displacement arrow (if `arrow`) and readout. */
function journey(way: Way, readout: boolean): Entities {
	const sign = way === 'coast' ? -1 : 1;
	const end = START + sign * SPEED * HOURS;
	const out: Entities = {
		...sea(),
		ghost: circle(CX(START), CY, 22, { tone: 'muted', dashed: true }),
		...cyclone(end),
		dispA: segment(CX(START), 312, CX(end), 312, { width: 4, arrow: 'end', tone: 'result' }),
		dispL: text((CX(START) + CX(end)) / 2, 294, signed(sign * SPEED * HOURS, 'km'), {
			size: 17,
			tone: 'result'
		})
	};
	for (let h = 1; h < HOURS; h++)
		out[`h${h}`] = counter(CX(START + sign * SPEED * h), CY, { r: 5, tone: 'unknown' });
	if (readout)
		out.read = text(
			400,
			364,
			way === 'coast' ? 'after 8 h: it reaches the city' : 'after 8 h: 240 km out to sea',
			{ size: 19, tone: way === 'coast' ? 'error' : 'teal' }
		);
	return out;
}

const journeyStep = (way: Way) => ({
	scene: { entities: journey(way, true) },
	metrics: { speed: '15 km/h', disp: signed(way === 'coast' ? -120 : 120, 'km'), vel: '?' }
});

// ── Riya's road ─────────────────────────────────────────────────────────────
const NL = { x: 60, y: 250, width: 680, min: -100, max: 500 };
const X = (v: number) => at(NL, v);
const HOME = 0;
const FRIEND = 100;
const SHOP = 400;
const ROWS = [318, 356, 396];
const roadLabels: Record<string, string> = {};
for (let v = NL.min; v <= NL.max; v += 100)
	roadLabels[String(v)] = `${v < 0 ? '−' : ''}${Math.abs(v)} m`;

function house(cx: number, tone: Tone) {
	return polygon([cx - 30, 160, cx + 30, 160, cx + 30, 124, cx, 96, cx - 30, 124], {
		tone,
		fill: 0.35,
		width: 2
	});
}

const street = (riyaAt: number): Entities => ({
	road: segment(40, 214, 760, 214, { width: 8, tone: 'muted' }),
	home: house(X(HOME), 'accent'),
	homeN: text(X(HOME), 74, 'Home', { size: 16 }),
	friend: house(X(FRIEND), 'teal'),
	friendN: text(X(FRIEND), 74, 'Friend', { size: 16 }),
	shop: rect(X(SHOP) - 45, 106, 90, 54, { tone: 'given', fill: 0.4, width: 2 }),
	shopN: text(X(SHOP), 74, 'Shop', { size: 16 }),
	riya: counter(X(riyaAt), 188, { r: 22, style: 'person', tone: 'accent' }),
	line: numberLine({ ...NL, step: 100, labels: roadLabels })
});

function walk(id: string, a: number, b: number, row: number, label: string, tone: Tone = 'accent') {
	const y = ROWS[row]!;
	return {
		[id]: segment(X(a), y, X(b), y, { width: 3, arrow: 'end', tone }),
		[`${id}L`]: text((X(a) + X(b)) / 2, y - 16, label, { size: 16, tone })
	} as Entities;
}

type Part = 'out' | 'shop' | 'back';
const PARTS: Record<Part, { from: number; to: number; t: number; dir: string }> = {
	out: { from: HOME, to: SHOP, t: 200, dir: 'speed 2 m/s, heading east' },
	shop: { from: SHOP, to: SHOP, t: 150, dir: 'speed 0 m/s: standing still' },
	back: { from: SHOP, to: FRIEND, t: 150, dir: 'speed 2 m/s, heading west' }
};

function part(key: Part) {
	const p = PARTS[key];
	const d = p.to - p.from;
	const v = d / p.t;
	const out: Entities = { ...street(p.to) };
	if (d !== 0) Object.assign(out, walk('w0', p.from, p.to, 0, `${signed(d, 'm')} in ${p.t} s`));
	else out.w0L = text(X(SHOP), ROWS[0]!, '0 m in 150 s', { size: 16, tone: 'accent' });
	out.vRead = text(400, 362, `velocity = ${signed(d, 'm')} ÷ ${p.t} s = ${signed(v, 'm/s')}`, {
		size: 19,
		tone: 'result'
	});
	out.sRead = text(400, 398, p.dir, { size: 17, tone: 'muted' });
	return {
		scene: { entities: out },
		metrics: { speed: `${Math.abs(v)} m/s`, disp: signed(d, 'm'), vel: signed(v, 'm/s') }
	};
}

function wholeTrip(revealed: boolean) {
	return {
		scene: {
			entities: {
				...street(FRIEND),
				...walk('w0', HOME, SHOP, 0, '+400 m in 200 s, then 150 s in the shop'),
				...walk('w1', SHOP, FRIEND, 1, '−300 m in 150 s'),
				...(revealed
					? walk('disp', HOME, FRIEND, 2, '+100 m in 500 s: +0.2 m/s', 'result')
					: {
							dq: text(400, ROWS[2]!, 'average velocity = ? m/s', { size: 18, tone: 'unknown' })
						})
			}
		},
		metrics: {
			speed: '1.4 m/s',
			disp: revealed ? '+100 m' : '?',
			vel: revealed ? '+0.2 m/s' : '?'
		}
	};
}

// ── Round a track ───────────────────────────────────────────────────────────
const TC = { x: 450, y: 210, r: 120 };
const DIRS = [
	'east',
	'north-east',
	'north',
	'north-west',
	'west',
	'south-west',
	'south',
	'south-east'
];

function track(t: number) {
	const phi = (2 * Math.PI * t) / 80;
	// Start at the bottom, run anticlockwise as seen from above.
	const px = TC.x + TC.r * Math.sin(phi);
	const py = TC.y + TC.r * Math.cos(phi);
	const ux = Math.cos(phi);
	const uy = -Math.sin(phi);
	const dir = DIRS[Math.round(t / 10) % 8]!;
	const lap = t >= 80;
	return {
		scene: {
			entities: {
				rose: compassRose(110, 210, { r: 50 }),
				lane: circle(TC.x, TC.y, TC.r, { tone: 'muted' }),
				startLine: segment(TC.x, TC.y + TC.r - 14, TC.x, TC.y + TC.r + 14, {
					width: 4,
					tone: 'ink'
				}),
				startN: text(TC.x + 50, TC.y + TC.r + 26, 'start', { size: 14, tone: 'muted', w: 60 }),
				runner: counter(px, py, { r: 16, style: 'person', tone: 'accent' }),
				vArrow: segment(px, py, px + 80 * ux, py + 80 * uy, {
					width: 4,
					arrow: 'end',
					tone: 'result'
				}),
				vL: text(px + 118 * ux, py + 112 * uy, '5 m/s', { size: 16, tone: 'result', w: 60 }),
				read1: text(400, 392, `speed 5 m/s · velocity 5 m/s ${dir}`, { size: 18, tone: 'result' }),
				...(lap || t === 0
					? {
							read2: text(
								400,
								420,
								lap ? 'back at the start: average velocity 0 m/s' : 'at the start',
								{ size: 16, tone: 'muted' }
							)
						}
					: {})
			}
		},
		metrics: {
			speed: '5 m/s',
			disp: lap || t === 0 ? '0 m' : '—',
			vel: `5 m/s ${dir}`
		}
	};
}

const lesson: LessonInput = {
	id: 'velocity',
	title: 'Velocity: speed with a direction',
	summary:
		'A cyclone moves at 15 km/h. Will it reach the city? Speed alone can’t say. Velocity adds the one thing missing, the direction.',
	level: 'beginner',
	minutes: 8,
	version: 1,
	requires: ['speed'],
	metrics: [
		{ key: 'speed', label: 'Speed' },
		{ key: 'disp', label: 'Displacement' },
		{ key: 'vel', label: 'Velocity' }
	],
	goals: [
		{ text: 'Explain why speed alone can’t say where something will be', step: 3 },
		{ text: 'Work out velocity = displacement ÷ time, with a + or − for direction', step: 4 },
		{ text: 'Read a negative velocity as moving the other way, not slowing down', step: 5 },
		{ text: 'Tell average speed and average velocity apart', step: 6 }
	],
	steps: [
		{
			short: 'A cyclone at sea',
			chapter: 'problem',
			title: 'Will the cyclone reach the city?',
			body: [
				'A weather report says a cyclone (a huge spinning storm) is 120 km from the coast. It is moving at 15 km/h.',
				'Will it reach the city? If it does, when? You know how far away it is and how fast it moves. Is that enough?'
			],
			callout: {
				kind: 'concept',
				text: 'We treat the cyclone as a dot moving in a straight line, toward the coast or away from it.'
			},
			changes: ['+ coast, city and sea', '+ cyclone 120 km out, moving 15 km/h', '+ the question'],
			metrics: { speed: '15 km/h', disp: '?', vel: '?' },
			scene: { entities: atStart('Will it reach the city? When?') }
		},
		{
			short: 'Where in 8 hours?',
			chapter: 'predict',
			title: 'Where will it be in 8 hours?',
			body: [
				'In 8 hours, moving at 15 km/h, the cyclone travels 15 × 8 = 120 km. Where will it be?'
			],
			revealBody: [
				'<b>It depends on the direction.</b> 120 km toward the coast brings it to the city. 120 km the other way takes it far out to sea. The speed is the same either way.'
			],
			changes: [
				'~ question: where after 8 h?',
				'~ (after you answer) “That depends on which way it moves”'
			],
			metrics: { speed: '15 km/h', disp: '?', vel: '?' },
			predict: {
				question: 'After 8 hours, the cyclone is…',
				choices: [
					{
						text: 'At the coast: 120 km in 8 h',
						hint: 'Only if it moves toward the coast. 15 km/h says how fast, not which way.'
					},
					{
						text: 'Still 120 km out',
						hint: 'It moves 15 km every hour, so in 8 h it moves 120 km. It can’t stay where it is.'
					},
					{ text: 'We can’t tell without its direction', correct: true }
				]
			},
			scene: { entities: atStart('Where will it be after 8 h?') },
			live: ({ revealed }) =>
				revealed
					? { scene: { entities: atStart('That depends on which way it moves', 'result') } }
					: {}
		},
		{
			short: 'Two ways to go',
			chapter: 'explore',
			title: 'Same speed, different journeys',
			body: [
				'Switch the direction. Take <b>out to sea as +</b> and toward the coast as −, measured from the coast.',
				'Both journeys have a speed of 15 km/h. One ends at the city, with a displacement of −120 km. The other ends 240 km out, with a displacement of +120 km. To know where it goes, you need <b>speed and direction together</b>.'
			],
			changes: [
				'− the question',
				'+ direction switch',
				'+ a dot each hour and the displacement arrow'
			],
			metrics: journeyStep('coast').metrics,
			interact: {
				kind: 'toggle',
				key: 'way',
				label: 'Direction',
				value: 'coast',
				options: [
					{ value: 'coast', label: 'Toward the coast' },
					{ value: 'sea', label: 'Out to sea' }
				]
			},
			scene: journeyStep('coast').scene,
			live: (v) => journeyStep(String(v.way) === 'sea' ? 'sea' : 'coast')
		},
		{
			short: 'Velocity',
			chapter: 'derive',
			title: 'Velocity = displacement ÷ time',
			body: [
				'Speed used distance: speed = distance ÷ time. <b>Velocity</b> uses displacement instead: velocity = displacement ÷ time. Because displacement has a sign, so does velocity.',
				'Toward the coast: −120 km ÷ 8 h = <b>−15 km/h</b>. Out to sea: +15 km/h. The number 15 is the speed, and the sign is the direction.'
			],
			callout: {
				kind: 'insight',
				text: 'Speed is the size of the velocity without its sign. −15 km/h and +15 km/h are both a speed of 15 km/h.'
			},
			changes: ['− direction switch and readout', '+ velocity working'],
			metrics: { speed: '15 km/h', disp: '−120 km', vel: '−15 km/h' },
			scene: {
				entities: {
					...journey('coast', false),
					work: panel(
						140,
						326,
						520,
						[
							'toward the coast: $-120\\ \\text{km} \\div 8\\ \\text{h} = -15\\ \\text{km/h}$',
							'out to sea: $+120\\ \\text{km} \\div 8\\ \\text{h} = +15\\ \\text{km/h}$'
						],
						{ title: 'Velocity = displacement ÷ time', size: 17, lineH: 30 }
					)
				}
			}
		},
		{
			short: 'There and back',
			chapter: 'explore',
			title: 'A minus sign means the other way',
			body: [
				'Remember Riya’s real walk: 2 m/s to the shop, 150 s inside, then 2 m/s back to her friend’s house. East is +. Switch between the three parts.',
				'Walking back, her velocity is <b>−2 m/s</b>. She isn’t slower: her speed is 2 m/s both ways. The minus sign only says she is walking west.'
			],
			callout: {
				kind: 'warn',
				text: 'A negative velocity does not mean slowing down. −2 m/s is as fast as +2 m/s, in the opposite direction. Speed and velocity are not two names for the same thing.'
			},
			changes: [
				'− cyclone and sea',
				'+ Riya’s road',
				'+ switch between the three parts of her walk'
			],
			metrics: part('out').metrics,
			interact: {
				kind: 'toggle',
				key: 'part',
				label: 'Part of the walk',
				value: 'out',
				options: [
					{ value: 'out', label: 'To the shop' },
					{ value: 'shop', label: 'In the shop' },
					{ value: 'back', label: 'Back to the friend’s' }
				]
			},
			scene: part('out').scene,
			live: (v) => {
				const k = String(v.part);
				return part(k === 'shop' || k === 'back' ? k : 'out');
			}
		},
		{
			short: 'The whole trip',
			chapter: 'predict',
			title: 'What was her average velocity?',
			body: [
				'In the speed lesson you found Riya’s average speed: 700 m in 500 s, 1.4 m/s. What was her average velocity for the whole trip, in m/s?'
			],
			revealBody: [
				'<b>+0.2 m/s.</b> Her displacement is only +100 m: home to her friend’s house. So her average velocity is +100 m ÷ 500 s = +0.2 m/s, much smaller than her average speed.'
			],
			callout: {
				kind: 'insight',
				text: 'Average speed uses the whole path. Average velocity uses only where you started and finished. Run a lap and stop where you began: your average velocity is 0 m/s.'
			},
			changes: [
				'− switch and readouts',
				'+ both parts of the walk',
				'~ (after you answer) + displacement arrow'
			],
			metrics: wholeTrip(false).metrics,
			interact: {
				kind: 'input',
				prompt: 'Riya’s average velocity is … m/s.',
				answer: 0.2,
				tolerance: 0.001,
				hints: [
					{
						values: [1.4],
						text: '1.4 m/s is her average speed, from the 700 m path. Velocity uses displacement.'
					},
					{ values: [100], text: '+100 m is her displacement. Now divide it by the time, 500 s.' },
					{ values: [-0.2], text: 'Her friend’s house is east of home, the + direction.' },
					{
						values: [0.29, 0.286],
						text: 'That leaves out her 150 s in the shop. Use the whole 500 s.'
					}
				],
				otherHint:
					'Displacement ÷ time. Where did she start, where did she finish, and how long did it take?'
			},
			scene: wholeTrip(false).scene,
			live: ({ revealed }) => wholeTrip(revealed === true)
		},
		{
			short: 'Round a track',
			chapter: 'insight',
			title: 'Steady speed, changing velocity',
			body: [
				'A runner goes round a 400 m track at a steady 5 m/s. One lap takes 80 s. Drag the slider to move her round.',
				'Her speed never changes, but her arrow keeps turning: east, north, west, south. A change of direction is a <b>change of velocity</b>, even when the speed stays the same. After a full lap she is back at the start, so her average velocity is 0 m/s.'
			],
			callout: {
				kind: 'concept',
				text: 'Velocity is speed and direction together. Change either one, and you change the velocity.'
			},
			changes: ['− Riya’s road', '+ running track with a runner', '+ time slider'],
			metrics: track(10).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 't', label: 'Time (s)', min: 0, max: 80, step: 10, value: 10 }]
			},
			scene: track(10).scene,
			live: (v) => track(Number(v.t))
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Velocity</b> = displacement ÷ time: how fast, and which way.</li><li>A + or − sign gives the direction along a line. A negative velocity means moving the other way, not slowing down.</li><li><b>Speed</b> is the size of the velocity, without the sign.</li><li>Average speed uses the whole path; average velocity uses only start and finish.</li><li>Turning changes velocity, even at a steady speed.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: you will draw a trip as a graph of distance against time, and read the speed from the slope.'
			},
			changes: ['− track', '+ recap card', '+ +2 m/s and −2 m/s arrows'],
			metrics: { speed: '2 m/s', disp: '—', vel: '+2 m/s or −2 m/s' },
			scene: {
				entities: {
					rules: panel(
						150,
						25,
						500,
						[
							'Velocity = displacement ÷ time',
							'+ or − gives the direction',
							'Speed = size of the velocity, no sign',
							'Turning changes velocity'
						],
						{ title: 'Rules', size: 17, lineH: 30 }
					),
					riya: counter(400, 290, { r: 22, style: 'person', tone: 'accent' }),
					right: segment(432, 290, 600, 290, { width: 4, arrow: 'end', tone: 'result' }),
					rightL: text(516, 266, '+2 m/s', { size: 18, tone: 'result' }),
					left: segment(368, 290, 200, 290, { width: 4, arrow: 'end', tone: 'teal' }),
					leftL: text(284, 266, '−2 m/s', { size: 18, tone: 'teal' }),
					same: text(400, 350, 'same speed, 2 m/s', { size: 18, tone: 'muted' })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'In a lift, up is the + direction. The lift’s velocity is −2 m/s. The lift is…',
			choices: [
				{ text: 'slowing down' },
				{ text: 'moving down at 2 m/s', correct: true },
				{ text: 'moving up slowly' },
				{ text: 'stopped' }
			],
			explain:
				'A negative velocity means moving the other way, here downwards. It doesn’t mean slowing down.'
		},
		{
			kind: 'number',
			question:
				'A runner goes once round a 400 m track in 80 s and finishes where she started. What is her average velocity, in m/s?',
			answer: 0,
			unit: 'm/s',
			explain:
				'Her displacement is 0 m, so her average velocity is 0 m/s. (Her average speed is 400 ÷ 80 = 5 m/s.)'
		}
	]
};

export default lesson;
