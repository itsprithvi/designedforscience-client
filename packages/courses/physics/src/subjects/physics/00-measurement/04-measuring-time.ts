import type { Entity, Tone } from '@dfs/engine';
import { arc, card, circle, counter, panel, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/00-measurement/04-measuring-time.md
 * No physics kit yet: the stopwatch is a circle with a button and a reading,
 * the pendulum is drawn as in lesson 1, the quartz crystal is a tuning fork of
 * rectangles, and the track is segments with two person counters. The track
 * and stopwatch keep the same ids in every step, so they slide, not pop.
 *
 * Numbers: a 1 m pendulum ticks each way in π√(1/9.8) = 1.00 s; 2^15 = 32,768;
 * 1 day = 24 × 60 × 60 = 86,400 s; sound over 100 m: 100 / 343 = 0.29 s, so a
 * true 10.00 s shows as 9.71 s; light over 100 m: 100 / 3.00e8 = 0.000 000 33 s.
 */

type Entities = Record<string, Entity>;

const SOUND = 343; // m/s, air at 20 °C
const TRACK = 100; // m
const TRUE_TIME = 10; // s
const delay = TRACK / SOUND; // 0.2915 s
const DELAY = delay.toFixed(2); // "0.29"
const WATCH = (TRUE_TIME - delay).toFixed(2); // "9.71"
const QUARTZ = 2 ** 15; // 32,768

/** 32768 → "32,768" */
const commas = (n: number) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',');

// ── Stopwatch: a round face, a button on top, a reading and a label ─────────
function stopwatch(
	cx: number,
	cy: number,
	r: number,
	reading: string,
	o: { tone?: Tone; label?: string } = {}
): Entities {
	const out: Entities = {
		swBody: circle(cx, cy, r, { tone: 'ink' }),
		swBtn: rect(cx - 12, cy - r - 14, 24, 14, { fill: 0.6 }),
		swRead: text(cx, cy, reading, { size: Math.round(r * 0.4), tone: o.tone ?? 'ink' })
	};
	if (o.label) out.swLbl = text(cx, cy + r + 24, o.label, { size: 16, tone: 'muted' });
	return out;
}

// ── The 100 m track: start x 70, finish x 420 ───────────────────────────────
const START = 70;
const FINISH = 420;

function track(runner: boolean): Entities {
	const out: Entities = {
		ground: segment(40, 300, 480, 300, { width: 3, tone: 'muted' }),
		startLn: segment(START, 262, START, 300, { width: 5 }),
		finLn: segment(FINISH, 262, FINISH, 300, { width: 5 }),
		meas: segment(START, 330, FINISH, 330, { width: 2, arrow: 'both', tone: 'muted' }),
		measL: text((START + FINISH) / 2, 354, '100 m', { size: 17 }),
		keeper: counter(450, 272, { style: 'person', r: 22, tone: 'muted' }),
		keepL: text(450, 232, 'timekeeper', { size: 15, tone: 'muted' })
	};
	if (runner) {
		out.runner = counter(110, 272, { style: 'person', r: 22, tone: 'accent' });
		out.runL = text(110, 232, 'runner', { size: 15, tone: 'accent' });
	}
	return out;
}

/** The starting gun: a puff of smoke, "BANG", and dashed sound waves spreading right. */
const gun = (): Entities => ({
	smoke: circle(START - 20, 228, 14, { tone: 'muted', filled: true }),
	bang: text(START - 20, 196, 'BANG', { size: 16, tone: 'error' }),
	w1: arc(START - 20, 228, 60, 15, 55, { dashed: true, tone: 'accent' }),
	w2: arc(START - 20, 228, 100, 15, 55, { dashed: true, tone: 'accent' }),
	w3: arc(START - 20, 228, 140, 15, 55, { dashed: true, tone: 'accent' })
});

// ── Step 2: four clocks ─────────────────────────────────────────────────────
/** A quartz crystal shaped like a tuning fork, centre x `cx`, top `top`, scale `k`. */
function crystal(cx: number, top: number, k: number): Entities {
	const o = { tone: 'teal' as Tone, fill: 0.3 };
	return {
		qzL: rect(cx - 25 * k, top, 14 * k, 90 * k, o),
		qzR: rect(cx + 11 * k, top, 14 * k, 90 * k, o),
		qzB: rect(cx - 25 * k, top + 90 * k, 50 * k, 16 * k, o),
		qzS: rect(cx - 7 * k, top + 106 * k, 14 * k, 40 * k, o),
		qzW1: arc(cx - 25 * k, top + 25 * k, 12 * k, 130, 230, { tone: 'accent' }),
		qzW2: arc(cx + 25 * k, top + 25 * k, 12 * k, -50, 50, { tone: 'accent' })
	};
}

/** A clock pendulum, 1 m drawn as 250 units, pulled 8° (as in lesson 1). */
function clockPendulum(): Entities {
	const x = 200;
	const top = 80;
	const len = 250;
	const a = (8 * Math.PI) / 180;
	const dx = len * Math.sin(a);
	const by = top + len * Math.cos(a);
	return {
		pCeil: segment(110, top, 290, top, { width: 5 }),
		pPath: arc(x, top, len, -98, -82, { tone: 'muted', dashed: true }),
		pGStr: segment(x, top, x - dx, by, { width: 2, tone: 'muted', alpha: 0.3 }),
		pGBob: counter(x - dx, by, { r: 16, tone: 'accent', alpha: 0.3 }),
		pStr: segment(x, top, x + dx, by, { width: 2 }),
		pPin: counter(x, top, { r: 4, tone: 'ink' }),
		pBob: counter(x + dx, by, { r: 16, tone: 'accent' })
	};
}

type ClockKey = 'earth' | 'pendulum' | 'quartz' | 'atom';
const CLOCKS: Record<
	ClockKey,
	{ name: string; rate: string; lines: [string, string, string]; caption: string }
> = {
	earth: {
		name: 'Earth',
		rate: '1 per day',
		lines: ['Beat: the Sun at its highest', '1 beat a day: 86,400 s', 'Drift: up to 30 s a day'],
		caption: 'one turn = one day'
	},
	pendulum: {
		name: 'Pendulum clock',
		rate: '1',
		lines: ['Beat: one swing each way', '1 beat a second', 'Drift: about 10 s a day'],
		caption: 'one tick each way: about 1 s'
	},
	quartz: {
		name: 'Quartz watch',
		rate: commas(QUARTZ),
		lines: [
			'Beat: the crystal buzzing',
			`${commas(QUARTZ)} beats a second`,
			'Drift: about 0.5 s a day'
		],
		caption: 'quartz crystal'
	},
	atom: {
		name: 'Atomic clock',
		rate: '9,192,631,770',
		lines: [
			'Beat: waves from caesium atoms',
			'9,192,631,770 beats a second',
			'Drift: 1 s in 100,000,000 years'
		],
		caption: 'caesium atom'
	}
};

function clockPicture(key: ClockKey): Entities {
	switch (key) {
		case 'earth':
			return {
				sun: counter(60, 80, { r: 22, tone: 'accent' }),
				sunL: text(60, 122, 'Sun', { size: 15, tone: 'muted' }),
				earth: circle(200, 250, 90, { tone: 'blue', filled: true }),
				spin: arc(200, 250, 112, 35, 145, { arrow: true, tone: 'blue' })
			};
		case 'pendulum':
			return clockPendulum();
		case 'quartz':
			return crystal(200, 100, 1.8);
		case 'atom':
			return {
				orb1: circle(200, 230, 70, { tone: 'muted', dashed: true }),
				orb2: circle(200, 230, 120, { tone: 'muted', dashed: true }),
				nuc: counter(200, 230, { r: 22, tone: 'accent' }),
				el1: counter(270, 230, { r: 8, tone: 'blue' }),
				el2: counter(115, 145, { r: 8, tone: 'blue' })
			};
	}
}

function clocks(key: ClockKey) {
	const c = CLOCKS[key];
	return {
		scene: {
			entities: {
				...clockPicture(key),
				cap: text(200, 405, c.caption, { size: 16, tone: 'accent' }),
				work: panel(415, 130, 360, c.lines, { title: c.name, size: 17 })
			}
		},
		metrics: { rate: c.rate, time: '?', error: '?' }
	};
}

// ── Step 3: from a day to seconds ───────────────────────────────────────────
const CHAIN = ['1 day', '24 h', '1440 min', '86,400 s'];
const CHAIN_BY = ['× 24', '× 60', '× 60'];
const CX = [100, 300, 500, 700];

function chain(): Entities {
	const out: Entities = {};
	CHAIN.forEach((t, i) => {
		out[`c${i}`] = card(CX[i]!, 130, t, {
			w: 130,
			h: 56,
			size: 20,
			tone: i === 3 ? 'result' : undefined
		});
		if (i < 3) {
			out[`ca${i}`] = segment(CX[i]! + 70, 130, CX[i + 1]! - 70, 130, { width: 2, arrow: 'end' });
			out[`cb${i}`] = text((CX[i]! + CX[i + 1]!) / 2, 102, CHAIN_BY[i]!, {
				size: 17,
				tone: 'accent'
			});
		}
	});
	return out;
}

// ── Step 4: halving the quartz beat ─────────────────────────────────────────
function halvings(n: number) {
	const rate = QUARTZ / 2 ** n;
	const done = n === 15;
	const out: Entities = {
		...crystal(85, 150, 1),
		qzCap: text(85, 322, 'quartz crystal', { size: 15, tone: 'accent' }),
		rowL: text(470, 160, 'each dot halves the beat', { size: 16, tone: 'muted' }),
		rate: text(470, 270, `${commas(rate)} beat${rate === 1 ? '' : 's'} a second`, {
			size: 34,
			tone: done ? 'result' : 'ink'
		}),
		times: text(470, 320, `halved ${n} time${n === 1 ? '' : 's'}`, { size: 18, tone: 'muted' })
	};
	for (let i = 0; i < 15; i++)
		out[`h${i}`] = counter(190 + i * 40, 200, { r: 12, tone: i < n ? 'result' : 'muted' });
	if (done)
		out.tick = text(470, 370, 'the second hand steps once a second', {
			size: 18,
			tone: 'result'
		});
	return { scene: { entities: out }, metrics: { rate: commas(rate), time: '?', error: '?' } };
}

// ── Step 6: the far timekeeper ──────────────────────────────────────────────
function farKeeper(revealed: boolean) {
	return {
		scene: {
			entities: {
				...track(true),
				...gun(),
				...stopwatch(640, 210, 90, revealed ? `${WATCH} s` : '? s', {
					tone: revealed ? 'result' : 'unknown',
					label: 'stopwatch'
				}),
				...(revealed
					? { late: text(640, 362, `started ${DELAY} s late`, { size: 16, tone: 'accent' }) }
					: {})
			}
		},
		metrics: {
			rate: commas(QUARTZ),
			time: revealed ? `${WATCH} s` : '?',
			error: revealed ? `${DELAY} s` : '?'
		}
	};
}

const lesson: LessonInput = {
	id: 'measuring-time',
	title: 'Clocks, pendulums and timing',
	summary:
		'How does a stopwatch know how long a second is? Meet the clocks inside the Earth, a pendulum, a watch and an atom, then time a race fairly.',
	level: 'beginner',
	minutes: 8,
	version: 1,
	requires: ['si-units'],
	metrics: [
		{ key: 'rate', label: 'Beats per second' },
		{ key: 'time', label: 'On the watch' },
		{ key: 'error', label: 'Error' }
	],
	goals: [
		{ text: 'Explain that every clock counts something that repeats at a steady beat', step: 2 },
		{ text: 'Convert between seconds, minutes, hours and days', step: 3 },
		{ text: 'Say why a hand-timed stopwatch reading is less exact than its display', step: 5 },
		{ text: 'Correct a race time for the time sound takes to travel', step: 7 }
	],
	steps: [
		{
			short: 'A race to time',
			chapter: 'problem',
			title: 'How do you measure time?',
			body: [
				'In a 100 m race, the fastest runners take about 10 seconds. A timekeeper with a stopwatch measures that time.',
				'You measure a length by laying a ruler along it. But you can’t lay a ruler along time. So <b>how does a stopwatch know how long a second is?</b> And when should the timekeeper start it?'
			],
			changes: ['+ 100 m track, runner and timekeeper', '+ stopwatch showing “?”'],
			metrics: { rate: '?', time: '?', error: '?' },
			scene: {
				entities: {
					q: text(400, 70, 'How does a stopwatch know how long a second is?', { size: 22 }),
					...track(true),
					...stopwatch(640, 210, 90, '? s', { tone: 'unknown', label: 'stopwatch' })
				}
			}
		},
		{
			short: 'Clocks count repeats',
			chapter: 'explore',
			title: 'Every clock counts a steady beat',
			body: [
				'A <b>clock</b> is anything that repeats at a steady beat, plus a way to count the beats. Count the beats, and you know how much time has passed.',
				'Switch between four clocks. The faster and steadier the beat, the better the clock. Your heartbeat repeats too, but it speeds up when you run, so it makes a poor clock.'
			],
			callout: {
				kind: 'concept',
				text: 'Something that repeats at a steady beat is called periodic. The time for one beat is its period.'
			},
			changes: ['− track', '+ a clock and its beat', '+ four clocks to switch between'],
			metrics: clocks('earth').metrics,
			interact: {
				kind: 'toggle',
				key: 'clock',
				label: 'Clock',
				value: 'earth',
				options: [
					{ value: 'earth', label: 'Earth' },
					{ value: 'pendulum', label: 'Pendulum clock' },
					{ value: 'quartz', label: 'Quartz watch' },
					{ value: 'atom', label: 'Atomic clock' }
				]
			},
			scene: clocks('earth').scene,
			live: (v) => {
				const k = String(v.clock);
				return clocks(k === 'pendulum' || k === 'quartz' || k === 'atom' ? k : 'earth');
			}
		},
		{
			short: 'Seconds, minutes, hours',
			chapter: 'derive',
			title: 'From a day to seconds',
			body: [
				'The <b>second</b> (s) is the SI unit of time. 60 seconds make a minute, 60 minutes make an hour (h), and 24 hours make a day.',
				'Multiply along the chain: 1 day = 24 × 60 × 60 s = <b>86,400 s</b>. The units cancel like numbers: hours × seconds per hour gives seconds.'
			],
			callout: {
				kind: 'tip',
				text: 'For short times, use the millisecond (ms): 1 ms = 0.001 s. A blink of an eye takes about 0.3 s, which is 300 ms.'
			},
			changes: ['− clock pictures', '+ chain from 1 day to 86,400 s', '+ working'],
			metrics: { rate: '1', time: `${commas(24 * 60 * 60)} s`, error: '?' },
			scene: {
				entities: {
					...chain(),
					work: panel(
						200,
						200,
						400,
						[
							'$1\\ \\text{min} = 60\\ \\text{s}$',
							'$1\\ \\text{h} = 60\\ \\text{min} = 3600\\ \\text{s}$',
							'$1\\ \\text{day} = 24\\ \\text{h}$',
							'$24\\ \\text{h} \\times 3600\\ \\tfrac{\\text{s}}{\\text{h}} = 86\\,400\\ \\text{s}$'
						],
						{ title: 'Working', highlight: 3 }
					)
				}
			}
		},
		{
			short: 'Inside a watch',
			chapter: 'explore',
			title: 'How a watch turns 32,768 into 1',
			body: [
				'Inside a quartz watch is a tiny crystal shaped like a tuning fork. The battery keeps it buzzing <b>32,768 times a second</b>. A chip then halves that beat, again and again.',
				'Drag the slider to halve the beat. After 15 halvings it is exactly 1 beat a second, and the second hand steps once.'
			],
			callout: {
				kind: 'concept',
				text: 'Why 32,768? It is 2 multiplied by itself 15 times, so halving it 15 times lands exactly on 1.'
			},
			changes: [
				'− chain and working',
				'+ quartz crystal and a row of halvings',
				'+ halvings slider'
			],
			metrics: halvings(0).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'n', label: 'Halvings', min: 0, max: 15, step: 1, value: 0 }]
			},
			scene: halvings(0).scene,
			live: (v) => halvings(Math.max(0, Math.min(15, Math.round(Number(v.n) || 0))))
		},
		{
			short: 'Digits and thumbs',
			chapter: 'insight',
			title: 'Hundredths on the screen, not in your thumb',
			body: [
				'You time a friend’s 100 m run, standing next to the start. The stopwatch shows 10.13 s. It counts hundredths of a second, so it <b>looks</b> very exact.',
				'But your thumb is late to start by about 0.2 s, and it can be early or late at the finish. So a hand time is best given to the nearest 0.1 s: <b>10.1 s</b>.'
			],
			callout: {
				kind: 'warn',
				text: 'Many people think more digits mean a more exact time. The watch can count hundredths, but the last digit of a hand time is mostly your thumb.'
			},
			changes: [
				'− crystal and halvings',
				'+ stopwatch showing 10.13 s',
				'+ how exact the reading is'
			],
			metrics: { rate: commas(QUARTZ), time: '10.13 s', error: 'about 0.2 s' },
			scene: {
				entities: {
					...stopwatch(220, 220, 120, '10.13 s', { label: 'hand timing' }),
					work: panel(
						400,
						140,
						370,
						[
							'The watch counts 0.01 s',
							'Your thumb: off by about 0.2 s',
							'So give it to 0.1 s: 10.1 s'
						],
						{ title: 'How exact?', size: 17, highlight: 2 }
					)
				}
			}
		},
		{
			short: 'Start on the bang?',
			chapter: 'predict',
			title: 'What does the far timekeeper’s watch show?',
			body: [
				'Now the timekeeper stands at the finish line, 100 m from the starting gun. He starts the watch when he <b>hears</b> the bang, and stops it when he <b>sees</b> the runner cross. Suppose his thumb is perfect.',
				'The runner really takes 10.00 s. What does the watch show?'
			],
			revealBody: [
				`Sound takes about <b>${DELAY} s</b> to travel 100 m. So the watch starts ${DELAY} s late, and shows about <b>${WATCH} s</b>. The runner gets ${DELAY} s for free.`
			],
			changes: [
				'− hand-timing panel',
				'+ track, starting gun and sound',
				`~ (after you answer) “?” → “${WATCH} s”`
			],
			metrics: farKeeper(false).metrics,
			predict: {
				question: 'The watch shows…',
				choices: [
					{
						text: 'exactly 10.00 s: the bang reaches the finish at once',
						hint: 'Sound is fast, but not instant. It travels about 343 m each second.'
					},
					{
						text: 'more than 10.00 s: hearing the bang late makes the time longer',
						hint: 'He starts the watch late, but stops it on time. Starting late cuts time off.'
					},
					{ text: 'less than 10.00 s', correct: true },
					{
						text: 'it depends on how fast the runner is',
						hint: 'The bang travels the same 100 m, whoever is running.'
					}
				]
			},
			scene: farKeeper(false).scene,
			live: ({ revealed }) => farKeeper(revealed === true)
		},
		{
			short: 'Bang or flash',
			chapter: 'derive',
			title: 'Why 0.29 s, and how to fix it',
			body: [
				`The time to travel is distance ÷ speed. Sound moves about 343 m/s (metres each second) in air, so 100 m takes 100 ÷ 343 = ${DELAY} s. The units work too: m ÷ m/s leaves s.`,
				'Light moves 300,000,000 m/s. The puff of smoke from the gun reaches the finish in 0.000 000 33 s, far too short to notice. So a timekeeper starts the watch on the <b>flash</b>, not the bang.'
			],
			callout: {
				kind: 'insight',
				text: 'Big races wire the starting gun to the timer and film the finish line, so each runner is timed to 0.001 s with no thumbs at all.'
			},
			changes: [
				'− runner, sound waves and stopwatch',
				'+ sound and light arrows',
				'+ distance ÷ speed working'
			],
			metrics: { rate: commas(QUARTZ), time: `${WATCH} s`, error: `${DELAY} s` },
			scene: {
				entities: {
					...track(false),
					smoke: gun().smoke!,
					bang: gun().bang!,
					light: segment(START, 140, FINISH, 140, { width: 3, arrow: 'end', tone: 'result' }),
					lightL: text((START + FINISH) / 2, 118, 'light: 0.000 000 33 s', {
						size: 17,
						tone: 'result'
					}),
					sound: segment(START + 20, 215, FINISH, 215, {
						width: 3,
						arrow: 'end',
						dashed: true,
						tone: 'accent'
					}),
					soundL: text((START + FINISH) / 2, 193, `sound: ${DELAY} s`, {
						size: 17,
						tone: 'accent'
					}),
					work: panel(
						508,
						110,
						268,
						[
							`$100\\ \\text{m} \\div 343\\ \\text{m/s} = ${DELAY}\\ \\text{s}$`,
							'$\\text{m} \\div \\tfrac{\\text{m}}{\\text{s}} = \\text{s}$',
							'$100\\ \\text{m} \\div 300\\,000\\,000\\ \\text{m/s}$',
							'$= 0.000\\,000\\,33\\ \\text{s}$'
						],
						{ title: 'Time = distance ÷ speed', size: 17 }
					)
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				`<ul class="takeaways"><li>A <b>clock</b> counts something that repeats at a steady beat: the Earth’s spin, a pendulum, a quartz crystal, an atom.</li><li>60 s = 1 min, 60 min = 1 h, 24 h = 1 day = <b>86,400 s</b>.</li><li>A quartz watch halves 32,768 beats a second 15 times to get 1 beat a second.</li><li>More digits on a stopwatch don’t make hand timing exact: your thumb is off by about 0.2 s.</li><li>Sound takes ${DELAY} s to cross 100 m, so start a race watch on the <b>flash</b>, not the bang.</li></ul>`
			],
			callout: {
				kind: 'next',
				text: 'Next: mass, volume and density. Why does a huge log float while a tiny nail sinks?'
			},
			changes: ['− track and working', '+ recap card'],
			metrics: { rate: commas(QUARTZ), time: '10.00 s', error: '0 s' },
			scene: {
				entities: {
					...stopwatch(130, 220, 80, '10.00 s', { tone: 'result' }),
					rules: panel(
						250,
						80,
						520,
						[
							'A clock counts a steady beat',
							'1 day = 24 × 60 × 60 s = 86,400 s',
							'Quartz: 32,768 halved 15 times = 1',
							'Hand timing: off by about 0.2 s',
							'Start on the flash, not the bang'
						],
						{ title: 'Rules', size: 17 }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question: 'How many seconds are there in 2 hours?',
			answer: 7200,
			unit: 's',
			explain: 'One hour is 60 × 60 = 3600 s, so 2 hours is 7200 s.'
		},
		{
			kind: 'choice',
			question:
				'You time a friend’s race by hand, and the stopwatch shows 12.47 s. How should you write the time?',
			choices: [
				{ text: '12.47 s' },
				{ text: '12 s' },
				{ text: '12.470 s' },
				{ text: '12.5 s', correct: true }
			],
			explain: 'Your thumb is off by about 0.2 s, so only the tenths can be trusted.'
		},
		{
			kind: 'choice',
			question:
				'Why should a timekeeper at the finish start the watch on the gun’s flash, not its bang?',
			choices: [
				{
					text: 'Light reaches the finish almost at once, but sound takes about 0.3 s per 100 m',
					correct: true
				},
				{ text: 'The flash is brighter than the bang is loud' },
				{ text: 'Sound travels faster than light, so the bang comes too early' },
				{ text: 'The gun makes the flash after the bang' }
			],
			explain: 'Sound moves at about 343 m/s, but light is about a million times faster.'
		}
	]
};

export default lesson;
