import type { Entity, Tone } from '@dfs/engine';
import {
	at,
	circle,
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
 * Storyboard: curriculum/01-motion/02-speed.md
 * No physics kit yet. Each walk is a "distance walked" bar (a thick segment,
 * ids barR / barA) on a shared 0–800 m number line, with the walker (a
 * `person` counter, ids riya / arjun) standing above its end. The bars grow
 * with the time slider in step 3. Step 5 is a strobe strip (dots d0…d10, one
 * every 50 s); step 6 a car with an "in 1 s" arrow; step 7 a bus trip.
 *
 * Riya 700 m in 500 s = 1.4 m/s; Arjun 400 m in 250 s = 1.6 m/s.
 * Real walk: 2 m/s for 200 s, 150 s in the shop, 2 m/s for 150 s.
 * Bus: 30 km at 60 km/h (0.5 h) + 30 km at 30 km/h (1 h) = 60 km in 1.5 h = 40 km/h.
 */

type Entities = Record<string, Entity>;

const RIYA = { d: 700, t: 500 };
const ARJUN = { d: 400, t: 250 };

/** 1 decimal place at most: 105.00000001 → "105", 1.4 → "1.4". */
const num = (v: number) => String(Math.round(v * 10) / 10);

// ── The two walks as bars ───────────────────────────────────────────────────
const NL = { x: 150, y: 255, width: 600, min: 0, max: 800 };
const X = (v: number, nl = NL) => at(nl, v);
const distLabels: Record<string, string> = {};
for (let v = 0; v <= 800; v += 100) distLabels[String(v)] = `${v} m`;

interface Layout {
	r: number;
	a: number;
	nl: number;
}
const TOP: Layout = { r: 100, a: 200, nl: 255 };
const LOW: Layout = { r: 255, a: 340, nl: 392 };

/** One walker's bar, person and the text under the bar. */
function walker(
	key: 'R' | 'A',
	name: string,
	d: number,
	y: number,
	nl: typeof NL,
	under: string,
	tone: Tone
): Entities {
	const out: Entities = {
		[`name${key}`]: text(40, y, name, { size: 18, anchor: 'start', tone, w: 90 }),
		[key === 'R' ? 'riya' : 'arjun']: counter(X(d, nl), y - 32, { r: 18, style: 'person', tone }),
		[`under${key}`]: text(Math.max(X(d, nl) / 2 + nl.x / 2, nl.x + 60), y + 30, under, {
			size: 16,
			tone
		})
	};
	if (d > 0) out[`bar${key}`] = segment(X(0, nl), y, X(d, nl), y, { width: 12, tone });
	return out;
}

function walks(dR: number, dA: number, underR: string, underA: string, L: Layout = TOP): Entities {
	const nl = { ...NL, y: L.nl };
	return {
		...walker('R', 'Riya', dR, L.r, nl, underR, 'accent'),
		...walker('A', 'Arjun', dA, L.a, nl, underA, 'teal'),
		line: numberLine({ ...nl, step: 100, labels: distLabels })
	};
}

const fullWalks = (L: Layout = TOP, uR = '700 m in 500 s', uA = '400 m in 250 s') =>
	walks(RIYA.d, ARJUN.d, uR, uA, L);

const question = (s: string, tone: Tone = 'unknown'): Entities => ({
	q: text(400, 340, s, { size: 20, tone })
});

// ── Step 3: the race ────────────────────────────────────────────────────────
function race(t: number) {
	const dR = Math.min(1.4 * t, RIYA.d);
	const dA = Math.min(1.6 * t, ARJUN.d);
	return {
		scene: {
			entities: {
				clock: text(400, 32, `time = ${t} s`, { size: 20 }),
				...walks(dR, dA, `${num(dR)} m`, dA >= ARJUN.d ? '400 m: at the park' : `${num(dA)} m`)
			}
		},
		metrics: { riya: '?', arjun: '?', bus: '?' }
	};
}

// ── Step 5: a dot every 50 s ────────────────────────────────────────────────
const SL = { x: 80, y: 230, width: 640, min: 0, max: 700 };
const stripLabels: Record<string, string> = {};
for (let v = 0; v <= 700; v += 100) stripLabels[String(v)] = `${v} m`;

/** Distance walked at time t on the real walk (2 m/s, 150 s in the shop). */
const realWalk = (t: number) => (t <= 200 ? 2 * t : t <= 350 ? 400 : 400 + 2 * (t - 350));

function strobe(kind: 'steady' | 'stop') {
	const out: Entities = {
		stripT: text(400, 60, 'Riya’s walk: a dot every 50 s', { size: 18 }),
		strip: numberLine({ ...SL, step: 100, labels: stripLabels })
	};
	for (let i = 0; i <= 10; i++) {
		const t = 50 * i;
		if (kind === 'stop' && (i === 5 || i === 6 || i === 7)) continue;
		const d = kind === 'steady' ? 70 * i : realWalk(t);
		const x = at(SL, d);
		out[`d${i}`] = counter(x, 200, { r: 8, tone: 'accent' });
		out[`t${i}`] = text(x, 172, kind === 'stop' && i === 4 ? '200–350 s' : `${t} s`, {
			size: 14,
			tone: 'muted',
			w: 80
		});
	}
	if (kind === 'stop')
		out.shopT = text(at(SL, 400), 142, 'in the shop', { size: 15, tone: 'given' });
	out.kindT = text(
		400,
		290,
		kind === 'steady'
			? 'same distance every 50 s: steady (uniform) motion'
			: 'gaps change: changing (non-uniform) motion',
		{ size: 17, tone: kind === 'steady' ? 'teal' : 'given' }
	);
	out.avgT = text(400, 350, '700 m ÷ 500 s = 1.4 m/s average', { size: 19, tone: 'result' });
	out.walkT = text(400, 390, `speed while walking: ${kind === 'steady' ? '1.4' : '2'} m/s`, {
		size: 17,
		tone: 'muted'
	});
	return {
		scene: { entities: out },
		metrics: { riya: '1.4 m/s', arjun: '1.6 m/s', bus: '?' }
	};
}

// ── Step 6: km/h into m/s ───────────────────────────────────────────────────
const RL = { x: 200, y: 210, width: 525, min: 0, max: 35 };
const rulerLabels: Record<string, string> = {};
for (let v = 0; v <= 35; v += 5) rulerLabels[String(v)] = `${v} m`;

const car = (): Entities => ({
	road: segment(40, 162, 760, 162, { width: 6, tone: 'muted' }),
	carBody: rect(50, 118, 110, 30, { tone: 'accent', fill: 0.5, width: 2 }),
	carTop: polygon([70, 118, 86, 96, 128, 96, 144, 118], { tone: 'accent', fill: 0.25, width: 2 }),
	wheel1: circle(78, 152, 10, { tone: 'ink', filled: true }),
	wheel2: circle(132, 152, 10, { tone: 'ink', filled: true })
});

/** 72000 → "72{,}000" for KaTeX, "72,000" for text. */
const thousands = (v: number, tex: boolean) =>
	v >= 1000
		? `${Math.floor(v / 1000)}${tex ? '{,}' : ','}${String(v % 1000).padStart(3, '0')}`
		: String(v);

function units(kmh: number) {
	const ms = kmh / 3.6;
	const m = kmh * 1000;
	const out: Entities = {
		...car(),
		dial: text(105, 66, `${kmh} km/h`, { size: 22, tone: 'accent' }),
		ruler: numberLine({ ...RL, step: 5, labels: rulerLabels }),
		work: panel(
			150,
			255,
			500,
			[
				`$${kmh}\\ \\text{km/h}$ = ${thousands(m, false)} m in 3600 s`,
				`$${thousands(m, true)}\\ \\text{m} \\div 3600\\ \\text{s} = ${num(ms)}\\ \\text{m/s}$`,
				'km/h ÷ 3.6 = m/s'
			],
			{ title: 'Change the units', size: 18, lineH: 34 }
		)
	};
	if (ms > 0) {
		out.oneS = segment(at(RL, 0), 130, at(RL, ms), 130, { width: 4, arrow: 'end', tone: 'result' });
		out.oneSL = text(
			(at(RL, 0) + at(RL, ms)) / 2 + (ms < 10 ? 30 : 0),
			104,
			`in 1 s: ${num(ms)} m`,
			{
				size: 17,
				tone: 'result'
			}
		);
	} else out.oneSL = text(at(RL, 0) + 90, 104, 'standing still', { size: 17, tone: 'result' });
	return {
		scene: { entities: out },
		metrics: { riya: '1.4 m/s', arjun: '1.6 m/s', bus: '?' }
	};
}

// ── Step 7: fast, then slow ─────────────────────────────────────────────────
const HL = { x: 100, y: 250, width: 600, min: 0, max: 60 };
const hwLabels: Record<string, string> = {};
for (let v = 0; v <= 60; v += 10) hwLabels[String(v)] = `${v} km`;
const HX = (v: number) => at(HL, v);

function busTrip(revealed: boolean) {
	const out: Entities = {
		busBody: rect(62, 108, 76, 36, { tone: 'given', fill: 0.5, width: 2 }),
		busWin1: rect(70, 114, 16, 12, { tone: 'ink', fill: 0.15, width: 1.5 }),
		busWin2: rect(92, 114, 16, 12, { tone: 'ink', fill: 0.15, width: 1.5 }),
		busWin3: rect(114, 114, 16, 12, { tone: 'ink', fill: 0.15, width: 1.5 }),
		busW1: circle(80, 148, 8, { tone: 'ink', filled: true }),
		busW2: circle(120, 148, 8, { tone: 'ink', filled: true }),
		leg1: segment(HX(0), 200, HX(30) - 4, 200, { width: 4, arrow: 'end', tone: 'accent' }),
		leg1L: text((HX(0) + HX(30)) / 2, 178, '30 km at 60 km/h', { size: 16, tone: 'accent' }),
		leg2: segment(HX(30) + 4, 200, HX(60), 200, { width: 4, arrow: 'end', tone: 'teal' }),
		leg2L: text((HX(30) + HX(60)) / 2, 178, '30 km at 30 km/h', { size: 16, tone: 'teal' }),
		hw: numberLine({ ...HL, step: 10, labels: hwLabels })
	};
	if (revealed) {
		out.leg1T = text((HX(0) + HX(30)) / 2, 222, '30 min', { size: 15, tone: 'accent' });
		out.leg2T = text((HX(30) + HX(60)) / 2, 222, '60 min', { size: 15, tone: 'teal' });
		out.busWork = panel(
			200,
			300,
			400,
			['total: 60 km in 1.5 h', '$60\\ \\text{km} \\div 1.5\\ \\text{h} = 40\\ \\text{km/h}$'],
			{ title: 'Average speed', size: 18, lineH: 32 }
		);
	} else out.q = text(400, 340, 'average speed = ?', { size: 20, tone: 'unknown' });
	return {
		scene: { entities: out },
		metrics: { riya: '1.4 m/s', arjun: '1.6 m/s', bus: revealed ? '40 km/h' : '?' }
	};
}

const speeds = { riya: '1.4 m/s', arjun: '1.6 m/s', bus: '?' };

const lesson: LessonInput = {
	id: 'speed',
	title: 'Speed: distance per second',
	summary:
		'Riya walked farther, but Arjun was quicker. Find out how to compare any two trips, and why 72 km/h is the same as 20 m/s.',
	level: 'beginner',
	minutes: 8,
	version: 1,
	requires: ['position-and-distance'],
	metrics: [
		{ key: 'riya', label: 'Riya’s speed' },
		{ key: 'arjun', label: 'Arjun’s speed' },
		{ key: 'bus', label: 'Bus’s average speed' }
	],
	goals: [
		{ text: 'Compare two trips by the distance covered in each second', step: 3 },
		{ text: 'Work out speed = distance ÷ time, with the unit m/s', step: 4 },
		{
			text: 'Find average speed for a trip with stops, and tell steady from changing motion',
			step: 5
		},
		{ text: 'Change km/h to m/s and back', step: 6 }
	],
	steps: [
		{
			short: 'Who is quicker?',
			chapter: 'problem',
			title: 'Who walks faster?',
			body: [
				'Riya’s walk to the shop and back to her friend’s house was 700 m. It took her 500 s (seconds). Her cousin Arjun walks 400 m to the park in 250 s.',
				'Riya went <b>farther</b>. Arjun finished <b>sooner</b>. So who walks faster?'
			],
			callout: {
				kind: 'concept',
				text: 'Each bar shows the distance walked: the whole path, like a step counter. Which way they walked doesn’t matter here.'
			},
			changes: [
				'+ Riya’s walk: 700 m in 500 s',
				'+ Arjun’s walk: 400 m in 250 s',
				'+ the question'
			],
			metrics: { riya: '?', arjun: '?', bus: '?' },
			scene: {
				entities: { ...fullWalks(), ...question('Who is faster? By how much?') }
			}
		},
		{
			short: 'Your guess',
			chapter: 'predict',
			title: 'Farther, or sooner?',
			body: [
				'Think it through. Riya walked 300 m more than Arjun, but she also took 250 s longer.'
			],
			revealBody: [
				'<b>Arjun</b> is faster. Riya’s extra distance doesn’t win, because she took twice as long. To compare, you need both numbers at once: <b>how many metres in each second</b>.'
			],
			changes: ['~ question: who is faster?', '~ (after you answer) “Arjun is faster”'],
			metrics: { riya: '?', arjun: '?', bus: '?' },
			predict: {
				question: 'Who walks faster?',
				choices: [
					{
						text: 'Riya, because she went farther',
						hint: 'Going farther doesn’t make you faster if you also take much longer. Riya took twice Arjun’s time.'
					},
					{ text: 'Arjun', correct: true },
					{
						text: 'You can’t compare walks of different lengths',
						hint: 'You can! Compare how far each one walks in the same time, such as one second.'
					}
				]
			},
			scene: { entities: { ...fullWalks(), ...question('Faster: Riya or Arjun?') } },
			live: ({ revealed }) =>
				revealed
					? { scene: { entities: { ...fullWalks(), ...question('Arjun is faster', 'result') } } }
					: {}
		},
		{
			short: 'Race them',
			chapter: 'explore',
			title: 'Start them together',
			body: [
				'Drag the slider to start both walks at the same moment. Watch the bars.',
				'Arjun is ahead at every moment, until he reaches the park. Look at 100 s: Riya has walked 140 m, Arjun 160 m. In each second Riya covers <b>1.4 m</b> and Arjun <b>1.6 m</b>.'
			],
			callout: {
				kind: 'concept',
				text: 'For now, treat both as walking at a steady pace the whole way. You will see what stops do in step 5.'
			},
			changes: ['+ time slider', '~ bars grow with time'],
			metrics: race(100).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 't', label: 'Time (s)', min: 0, max: 500, step: 25, value: 100 }]
			},
			scene: race(100).scene,
			live: (v) => race(Number(v.t))
		},
		{
			short: 'Metres per second',
			chapter: 'derive',
			title: 'Speed = distance ÷ time',
			body: [
				'To find the metres in one second, share the distance out over the seconds: divide. Riya: 700 m ÷ 500 s = <b>1.4 m/s</b>, said “1.4 metres per second”. Arjun: 400 m ÷ 250 s = 1.6 m/s.',
				'This is <b>speed</b>: the distance travelled in each unit of time. The unit comes out of the sum too: metres ÷ seconds = m/s.'
			],
			callout: {
				kind: 'tip',
				text: 'Turn it round when you need to. Distance = speed × time, and time = distance ÷ speed. At 1.6 m/s, 100 s carries Arjun 1.6 × 100 = 160 m.'
			},
			changes: ['− slider and clock', '+ speed working'],
			metrics: speeds,
			scene: {
				entities: {
					...fullWalks(),
					work: panel(
						170,
						300,
						460,
						[
							'Riya: $700\\ \\text{m} \\div 500\\ \\text{s} = 1.4\\ \\text{m/s}$',
							'Arjun: $400\\ \\text{m} \\div 250\\ \\text{s} = 1.6\\ \\text{m/s}$',
							'$\\text{m} \\div \\text{s} = \\text{m/s}$'
						],
						{ title: 'Speed = distance ÷ time', size: 17, lineH: 28 }
					)
				}
			}
		},
		{
			short: 'Steady or not',
			chapter: 'explore',
			title: 'Average speed counts the stops',
			body: [
				'Riya didn’t really walk at 1.4 m/s all the way. Switch to her real walk: she walked briskly at 2 m/s, and spent 150 s in the shop.',
				'Both walks cover 700 m in 500 s, so both have the same <b>average speed</b>: total distance ÷ total time, stops and all. When equal distances take equal times, the motion is <b>uniform</b>. Otherwise it is non-uniform.'
			],
			callout: {
				kind: 'concept',
				text: 'A speedometer shows your speed at this instant. Average speed is for the whole trip. Riya’s speed was 2 m/s, then 0 m/s, then 2 m/s again, but her average was 1.4 m/s.'
			},
			changes: [
				'− Arjun, bars and panel',
				'+ Riya’s walk as a dot every 50 s',
				'+ steady or with a stop'
			],
			metrics: strobe('stop').metrics,
			interact: {
				kind: 'toggle',
				key: 'walk',
				label: 'Riya’s walk',
				value: 'stop',
				options: [
					{ value: 'steady', label: 'Steady' },
					{ value: 'stop', label: 'With a shop stop' }
				]
			},
			scene: strobe('stop').scene,
			live: (v) => strobe(String(v.walk) === 'steady' ? 'steady' : 'stop')
		},
		{
			short: 'km/h and m/s',
			chapter: 'technique',
			title: 'Kilometres per hour into metres per second',
			body: [
				'Speedometers use <b>km/h</b>, kilometres per hour. Physics uses m/s. Drag the slider to change the car’s speed and see both.',
				'One hour is 3600 s and one kilometre is 1000 m. So 72 km/h is 72,000 m in 3600 s, which is 20 m in each second. Every time, <b>divide by 3.6</b>.'
			],
			callout: {
				kind: 'tip',
				text: 'To go back, multiply by 3.6. Riya’s 1.4 m/s is 1.4 × 3.6 ≈ 5 km/h, a normal walking speed.'
			},
			changes: [
				'− number line and dots',
				'+ car with speedometer',
				'+ “in 1 s” arrow and unit working'
			],
			metrics: units(72).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'kmh', label: 'Speed (km/h)', min: 0, max: 126, step: 18, value: 72 }]
			},
			scene: units(72).scene,
			live: (v) => units(Number(v.kmh))
		},
		{
			short: 'Fast, then slow',
			chapter: 'predict',
			title: 'What is the bus’s average speed?',
			body: [
				'A bus drives 30 km on an open highway at 60 km/h. Then it drives 30 km more through traffic at 30 km/h. What is its average speed for the whole 60 km?'
			],
			revealBody: [
				'<b>40 km/h.</b> The first 30 km takes half an hour. The slow 30 km takes a whole hour. That’s 60 km in 1.5 h, and 60 ÷ 1.5 = 40 km/h.'
			],
			callout: {
				kind: 'warn',
				text: 'Average speed is not the average of the speeds. The bus spends twice as long going slowly, so its average is pulled down toward 30 km/h. Always use total distance ÷ total time.'
			},
			changes: [
				'− car and ruler',
				'+ bus trip: fast, then slow',
				'~ (after you answer) + times and working'
			],
			metrics: busTrip(false).metrics,
			predict: {
				question: 'The bus’s average speed is…',
				choices: [
					{
						text: '45 km/h',
						hint: 'That’s halfway between 60 and 30. But the bus doesn’t spend equal time at each speed. How long does each part take?'
					},
					{ text: '40 km/h', correct: true },
					{
						text: '90 km/h',
						hint: 'Adding the two speeds gives no speed at all. Find the total distance and the total time.'
					}
				]
			},
			scene: busTrip(false).scene,
			live: ({ revealed }) => busTrip(revealed === true)
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Speed</b> = distance ÷ time: the distance covered in each second (or hour).</li><li>The unit tells you what it means: m/s is metres in each second.</li><li>To compare trips, compare speeds, not distances or times alone.</li><li><b>Average speed</b> = total distance ÷ total time, stops included.</li><li>km/h ÷ 3.6 = m/s, and m/s × 3.6 = km/h.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: speed says how fast, but not which way. Speed with a direction is called velocity.'
			},
			changes: ['− bus trip', '+ recap card', '+ the two walks with their speeds'],
			metrics: { riya: '1.4 m/s', arjun: '1.6 m/s', bus: '40 km/h' },
			scene: {
				entities: {
					rules: panel(
						150,
						25,
						500,
						[
							'Speed = distance ÷ time',
							'Average speed = total distance ÷ total time',
							'km/h ÷ 3.6 = m/s',
							'Uniform: equal distances in equal times'
						],
						{ title: 'Rules', size: 17, lineH: 30 }
					),
					...fullWalks(LOW, '1.4 m/s', '1.6 m/s')
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question: 'A car moves at 72 km/h. What is that in m/s?',
			answer: 20,
			unit: 'm/s',
			explain: 'Divide by 3.6: 72 ÷ 3.6 = 20 m/s.'
		},
		{
			kind: 'choice',
			question: 'Which is the fastest?',
			choices: [
				{ text: '15 m/s' },
				{ text: '36 km/h' },
				{ text: '1200 m each minute', correct: true },
				{ text: 'They are all the same' }
			],
			explain: '36 km/h is 10 m/s, and 1200 m ÷ 60 s = 20 m/s. So 1200 m each minute is fastest.'
		}
	]
};

export default lesson;
