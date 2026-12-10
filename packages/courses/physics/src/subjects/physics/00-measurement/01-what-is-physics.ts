import type { Entity, Tone } from '@dfs/engine';
import {
	arc,
	axes,
	card,
	counter,
	panel,
	plot,
	point,
	sample,
	segment,
	table,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/00-measurement/01-what-is-physics.md
 * No physics kit yet, so a pendulum is drawn from math-2d pieces: a ceiling
 * segment, a pin, a string segment, a bob counter, a faint ghost at the
 * opposite angle and a dashed swing path. Pendulum ids stay fixed (a = the
 * 1 m original, b = the changed one, c = 16 m, q = 0.25 m), so strings grow
 * and shrink between steps instead of popping.
 *
 * Every time is the small-swing model T = 2π√(L/g), g = 9.8 m/s²:
 * 0.25 m → 1.00 s, 1 m → 2.01 s, 2 m → 2.84 s, 4 m → 4.01 s, 16 m → 8.03 s.
 */

type Entities = Record<string, Entity>;

const G = 9.8;
/** Time of one full swing (out and back), in seconds, for a string of L metres. */
const period = (L: number) => 2 * Math.PI * Math.sqrt(L / G);
/** "2.01 s" */
const secs = (L: number) => `${period(L).toFixed(2)} s`;
/** "20.1" — ten swings, to the tenth of a second a stopwatch shows. */
const tenSwings = (L: number) => (10 * period(L)).toFixed(1);
/** "0.25 m", "1 m", "2.5 m" */
const metres = (L: number) => `${Number(L.toFixed(2))} m`;
/** Angle from straight down (degrees) when a string of L metres is pulled `pull` metres sideways. */
const pullAngle = (L: number, pull: number) => (Math.asin(pull / L) * 180) / Math.PI;

const PULL = 0.1; // the original pull: 10 cm
const BIG_PULL = 0.2; // the bigger pull: 20 cm

interface PendOpts {
	/** Bob radius. */
	r?: number;
	tone?: Tone;
	/** Text beside the bob (its mass). */
	mass?: string;
	/** Lines of text under the bob, centred under the pin. */
	under?: string[];
}

/**
 * A pendulum with its pin at (x, top), a string `len` scene units long, pulled
 * `deg` degrees to the right, plus a faint ghost at the same angle to the left
 * and a dashed arc along the bob's path. Ids all start with `id`.
 */
function pendulum(id: string, x: number, top: number, len: number, deg: number, o: PendOpts = {}) {
	const a = (deg * Math.PI) / 180;
	const r = o.r ?? 16;
	const dx = len * Math.sin(a);
	const by = top + len * Math.cos(a);
	const tone = o.tone ?? 'accent';
	const out: Entities = {
		[`${id}Path`]: arc(x, top, len, -90 - deg, -90 + deg, { tone: 'muted', dashed: true }),
		[`${id}GStr`]: segment(x, top, x - dx, by, { width: 2, tone: 'muted', alpha: 0.3 }),
		[`${id}GBob`]: counter(x - dx, by, { r, tone, alpha: 0.3 }),
		[`${id}Str`]: segment(x, top, x + dx, by, { width: 2 }),
		[`${id}Pin`]: counter(x, top, { r: 4, tone: 'ink' }),
		[`${id}Bob`]: counter(x + dx, by, { r, tone })
	};
	if (o.mass)
		out[`${id}M`] = text(x + dx + r + 8, by, o.mass, { size: 15, anchor: 'start', tone: 'muted' });
	(o.under ?? []).forEach((line, i) => {
		out[`${id}U${i}`] = text(x, by + r + 18 + i * 20, line, {
			size: i === 0 ? 17 : 14,
			bold: i === 0
		});
	});
	return out;
}

const ceiling = (x1: number, x2: number, y: number) => ({
	ceil: segment(x1, y, x2, y, { width: 5 })
});

// ── Steps 1–3: the original pendulum, 1 m drawn as 300 units ────────────────
const BIG = 300;
const deg10 = pullAngle(1, PULL); // 5.74°

/** Pendulum A as it hangs in steps 1–3 and the recap. */
const original = (x = 250, massLabel = '50 g'): Entities => ({
	...ceiling(x - 140, x + 140, 50),
	...pendulum('a', x, 50, BIG, deg10, { mass: massLabel })
});

const stringLabel = text(285, 190, 'string', { size: 15, anchor: 'start', tone: 'muted' });

// ── Step 3: three possible changes, flipped over to show their times ───────
const CHANGES = [
	{ front: 'Heavier bob: 200 g', back: `Heavier bob → ${secs(1)}`, right: false },
	{ front: 'Bigger pull: 20 cm', back: `Bigger pull → ${secs(1)}`, right: false },
	{ front: 'Longer string: 4 m', back: `Longer string → ${secs(4)}`, right: true }
];

function changeCards(revealed: boolean): Entities {
	const out: Entities = {};
	CHANGES.forEach((c, i) => {
		out[`ch${i}`] = card(600, 150 + i * 72, c.front, {
			w: 300,
			h: 54,
			size: 17,
			tone: 'unknown',
			back: c.back,
			backTone: c.right ? 'result' : 'muted',
			flip: revealed ? 1 : 0
		});
	});
	return out;
}

// ── Step 4: fair tests, A beside B ──────────────────────────────────────────
type TestKey = 'mass' | 'pull' | 'length';
const TESTS: Record<
	TestKey,
	{
		title: string;
		scale: number;
		bL: number;
		bMass: number;
		bPull: number;
		bR: number;
		bTone: Tone;
	}
> = {
	mass: {
		title: 'Test: heavier bob',
		scale: BIG,
		bL: 1,
		bMass: 200,
		bPull: PULL,
		bR: 22,
		bTone: 'blue'
	},
	pull: {
		title: 'Test: bigger pull',
		scale: BIG,
		bL: 1,
		bMass: 50,
		bPull: BIG_PULL,
		bR: 16,
		bTone: 'accent'
	},
	length: {
		title: 'Test: longer string',
		scale: 80,
		bL: 4,
		bMass: 50,
		bPull: PULL,
		bR: 16,
		bTone: 'accent'
	}
};

function fairTest(key: TestKey) {
	const t = TESTS[key];
	const top = 40;
	const same = Math.abs(period(t.bL) - period(1)) < 0.005;
	return {
		scene: {
			entities: {
				...ceiling(70, 480, top),
				...pendulum('a', 170, top, t.scale, deg10, {
					mass: '50 g',
					under: ['A', '1 m · 10 cm pull']
				}),
				...pendulum('b', 390, top, t.scale * t.bL, pullAngle(t.bL, t.bPull), {
					r: t.bR,
					tone: t.bTone,
					mass: `${t.bMass} g`,
					under: ['B', `${metres(t.bL)} · ${Math.round(t.bPull * 100)} cm pull`]
				}),
				work: panel(
					540,
					120,
					220,
					[`A takes ${secs(1)}`, `B takes ${secs(t.bL)}`, same ? 'No change' : 'Twice as long'],
					{ title: t.title, size: 17, highlight: 2 }
				)
			}
		},
		metrics: { length: metres(t.bL), mass: `${t.bMass} g`, time: secs(t.bL) }
	};
}

// ── Step 5: any length, with a graph ────────────────────────────────────────
const F: Frame = { x: 330, y: 70, w: 420, h: 290, xmin: 0, xmax: 4, ymin: 0, ymax: 5 };
const SCALE5 = 85; // scene units per metre: 4 m = 340 units

function anyLength(L: number) {
	const len = L * SCALE5;
	return {
		scene: {
			entities: {
				...ceiling(60, 240, 40),
				...pendulum('a', 150, 40, len, deg10, { r: 12, mass: '50 g' }),
				lenL: text(128, Math.max(62, 40 + len / 2), `L = ${metres(L)}`, {
					size: 16,
					anchor: 'end',
					tone: 'accent'
				}),
				graph: axes(F, {
					xstep: 1,
					ystep: 1,
					xlabel: 'string length (m)',
					ylabel: 'one swing (s)'
				}),
				curve: plot(F, sample(F, period, 80), { tone: 'accent' }),
				now: point(F, L, period(L), { tone: 'result', guides: true }),
				read: text(360, 100, `${metres(L)} → one swing ${secs(L)}`, {
					size: 20,
					anchor: 'start',
					tone: 'result'
				})
			}
		},
		metrics: { length: metres(L), mass: '50 g', time: secs(L) }
	};
}

// ── Steps 6–7: the pattern table ────────────────────────────────────────────
const TX = 410;
const TY = 110;
const COLS = [150, 130];
const ROW = 50;
const TW = COLS[0]! + COLS[1]!;

/** "× 4" on the left and "× 2" on the right, joining table rows i and i + 1 (1 = first data row). */
function links(i: number, twoTone: Tone = 'accent'): Entities {
	const cy = TY + ROW * (i + 1);
	return {
		[`l${i}`]: arc(TX, cy, 25, 90, 270, { arrow: true, tone: 'accent' }),
		[`lt${i}`]: text(TX - 46, cy, '× 4', { size: 18, tone: 'accent' }),
		[`r${i}`]: arc(TX + TW, cy, 25, 90, -90, { arrow: true, tone: twoTone }),
		[`rt${i}`]: text(TX + TW + 48, cy, '× 2', { size: 18, tone: twoTone })
	};
}

const patternRows = (extra: string[][] = []) =>
	table(
		TX,
		TY,
		[
			['String length', 'One swing'],
			[metres(0.25), secs(0.25)],
			[metres(1), secs(1)],
			[metres(4), secs(4)],
			...extra
		],
		{ colW: COLS, rowH: ROW, header: true, size: 17 }
	);

/** Pendulums drawn at `scale` units per metre from one ceiling, each labelled with its length. */
function lineUp(scale: number, list: [id: string, x: number, L: number][]): Entities {
	let out: Entities = ceiling(50, 350, 50);
	for (const [id, x, L] of list)
		out = {
			...out,
			...pendulum(id, x, 50, L * scale, pullAngle(L, PULL), {
				r: scale < 50 ? 10 : 12,
				under: [metres(L)]
			})
		};
	return out;
}

function predictTest(revealed: boolean) {
	return {
		scene: {
			entities: {
				...lineUp(20, [
					['a', 90, 1],
					['b', 170, 4],
					['c', 280, 16]
				]),
				tbl: patternRows([[metres(16), revealed ? secs(16) : '?']]),
				...links(1),
				...links(2),
				...links(3, revealed ? 'result' : 'unknown'),
				...(revealed
					? {
							tA: text(TX + TW / 2, 385, `Test: 10 swings take ${tenSwings(16)} s`, { size: 18 }),
							tB: text(TX + TW / 2, 412, `one swing = ${secs(16)} ✓`, {
								size: 18,
								tone: 'result'
							})
						}
					: {
							tA: text(TX + TW / 2, 390, 'Predict first, then test', { size: 18, tone: 'muted' })
						})
			}
		},
		metrics: { length: metres(16), mass: '50 g', time: revealed ? secs(16) : '?' }
	};
}

// ── Step 8: the method loop ─────────────────────────────────────────────────
const METHOD: [title: string, ex1: string, ex2: string][] = [
	['Notice', 'it swings with', 'a steady beat'],
	['Measure', '10 swings', `= ${tenSwings(1)} s`],
	['Pattern', 'length × 4', '→ time × 2'],
	['Predict', '16 m →', 'about 8 s'],
	['Test', 'measured', `${secs(16)} ✓`]
];
const MX = [90, 245, 400, 555, 710];

function methodLoop(): Entities {
	const out: Entities = {};
	METHOD.forEach(([title, ex1, ex2], i) => {
		const x = MX[i]!;
		out[`m${i}`] = card(x, 150, title, { w: 130, h: 60, size: 18, tone: 'accent' });
		out[`me${i}a`] = text(x, 208, ex1, { size: 15, bold: false });
		out[`me${i}b`] = text(x, 230, ex2, { size: 15, bold: false });
		if (i < 4)
			out[`ma${i}`] = segment(x + 67, 150, MX[i + 1]! - 67, 150, { arrow: 'end', width: 2 });
	});
	out.back1 = segment(MX[4]!, 118, MX[4]!, 90, { width: 2, tone: 'muted' });
	out.back2 = segment(MX[4]!, 90, MX[0]!, 90, { width: 2, tone: 'muted' });
	out.back3 = segment(MX[0]!, 90, MX[0]!, 116, { width: 2, tone: 'muted', arrow: 'end' });
	out.backL = text(400, 72, 'if the test fails, go round again', { size: 15, tone: 'muted' });
	out.all1 = text(400, 320, 'The same loop works for falling balls,', { size: 18 });
	out.all2 = text(400, 350, 'light, magnets, electricity and stars.', { size: 18 });
	return out;
}

const lesson: LessonInput = {
	id: 'what-is-physics',
	title: 'Physics: noticing, measuring, predicting',
	summary:
		'What decides how long a pendulum takes to swing? Guess, measure, find the pattern and predict a swing you have never timed.',
	level: 'beginner',
	minutes: 9,
	version: 1,
	requires: [],
	metrics: [
		{ key: 'length', label: 'String' },
		{ key: 'mass', label: 'Bob' },
		{ key: 'time', label: 'One swing' }
	],
	goals: [
		{ text: 'Measure one swing accurately by timing 10 swings', step: 2 },
		{ text: 'Run a fair test: change one thing at a time', step: 4 },
		{ text: 'Find a pattern in measurements and use it to predict', step: 7 },
		{ text: 'Say what physics is: notice, measure, find the pattern, predict, test', step: 8 }
	],
	steps: [
		{
			short: 'A swinging weight',
			chapter: 'problem',
			title: 'What decides how long a swing takes?',
			body: [
				'Tie a small weight to a string and let it swing. The weight is called the <b>bob</b>. It goes out and back, again and again, with a steady beat.',
				'Physics starts like this: you notice something, and you ask a question about it. Here is ours: <b>what decides how long one swing takes?</b>'
			],
			callout: {
				kind: 'concept',
				text: 'A weight swinging on a string is called a pendulum. Clocks used pendulums to keep time for about 300 years.'
			},
			changes: ['+ pendulum: 1 m string, 50 g bob', '+ the question'],
			metrics: { length: metres(1), mass: '50 g', time: '?' },
			scene: {
				entities: {
					...original(250, 'bob, 50 g'),
					strL: stringLabel,
					q1: text(600, 140, 'What decides how long', { size: 24 }),
					q2: text(600, 175, 'one swing takes?', { size: 24 }),
					qT: text(600, 260, '? s', { size: 56, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Time 10 swings',
			chapter: 'explore',
			title: 'Measure one swing',
			body: [
				'One <b>swing</b> means out and back: the bob leaves your hand, swings across, and returns to your hand.',
				`One swing is quick, and your thumb on a stopwatch is always a little late. So time <b>10 swings</b> and divide by 10. Here 10 swings take ${tenSwings(1)} s (s means seconds), so one swing takes ${secs(1)}.`
			],
			callout: {
				kind: 'tip',
				text: 'Your reaction time is about 0.2 s. Timing 10 swings shares that error out, so each swing is off by only about 0.02 s.'
			},
			changes: ['+ “out and back” arrows', '+ stopwatch working', `~ “?” → “${secs(1)}”`],
			metrics: { length: metres(1), mass: '50 g', time: secs(1) },
			scene: {
				entities: {
					...original(250, 'bob, 50 g'),
					strL: stringLabel,
					out: arc(250, 50, 330, -83, -97, { arrow: true, tone: 'accent' }),
					back: arc(250, 50, 345, -97, -83, { arrow: true, tone: 'accent' }),
					outL: text(250, 418, 'one swing = out and back', { size: 16, tone: 'accent' }),
					q1: text(600, 90, 'One swing takes', { size: 22 }),
					qT: text(600, 140, secs(1), { size: 44, tone: 'result' }),
					work: panel(
						470,
						210,
						270,
						[
							`10 swings: ${tenSwings(1)} s`,
							`$${tenSwings(1)}\\ \\text{s} \\div 10 = ${(Number(tenSwings(1)) / 10).toFixed(2)}\\ \\text{s}$`
						],
						{ title: 'Stopwatch' }
					)
				}
			}
		},
		{
			short: 'Your guess',
			chapter: 'predict',
			title: 'What makes a swing take longer?',
			body: [
				'You could change three things: the bob, how far you pull it out before letting go, or the string. Which change makes one swing take longer?'
			],
			revealBody: [
				`Only the <b>longer string</b> works. With a 4 m string, one swing takes ${secs(4)}.`,
				`A 200 g bob still takes ${secs(1)}. Pulling it out 20 cm instead of 10 cm still takes ${secs(1)}. Many people guess the heavier bob. Guessing is fine: measuring tells you who was right.`
			],
			changes: [
				'+ three changes to test',
				'~ (after you answer) the cards turn over to show the times'
			],
			metrics: { length: metres(1), mass: '50 g', time: secs(1) },
			predict: {
				question: 'One swing takes longer when you use…',
				choices: [
					{
						text: 'a heavier bob (200 g instead of 50 g)',
						hint: 'Gravity pulls a heavier bob harder, but a heavier bob is also harder to get moving. The two cancel out.'
					},
					{
						text: 'a bigger pull (20 cm instead of 10 cm)',
						hint: 'A bigger pull makes the bob travel farther, but it also moves faster. For small swings the two balance out.'
					},
					{ text: 'a longer string (4 m instead of 1 m)', correct: true },
					{
						text: 'none of these: every swing takes the same time',
						hint: 'One of them does change the time. Think of a playground swing with very long chains.'
					}
				]
			},
			scene: {
				entities: {
					...original(),
					q1: text(600, 70, `Now: ${secs(1)} per swing`, { size: 20 }),
					...changeCards(false)
				}
			},
			live: ({ revealed }) =>
				revealed
					? {
							scene: {
								entities: {
									...original(),
									q1: text(600, 70, `Now: ${secs(1)} per swing`, { size: 20 }),
									...changeCards(true)
								}
							}
						}
					: {}
		},
		{
			short: 'One change at a time',
			chapter: 'explore',
			title: 'A fair test',
			body: [
				'To find out what matters, change <b>one thing at a time</b> and keep everything else the same. This is called a <b>fair test</b>.',
				'Switch between the three tests. Pendulum A is the original. Pendulum B has one change. Only the longer string changes the time.'
			],
			callout: {
				kind: 'warn',
				text: `Many people think a heavier bob swings more slowly. It doesn’t: 50 g and 200 g both take ${secs(1)}. (Air pushes back a little on any bob, but it barely changes these times.)`
			},
			changes: ['− cards', '+ pendulum B beside A', '+ three tests to switch between'],
			metrics: fairTest('mass').metrics,
			interact: {
				kind: 'toggle',
				key: 'test',
				label: 'Change',
				value: 'mass',
				options: [
					{ value: 'mass', label: 'Heavier bob' },
					{ value: 'pull', label: 'Bigger pull' },
					{ value: 'length', label: 'Longer string' }
				]
			},
			scene: fairTest('mass').scene,
			live: (v) => {
				const k = String(v.test);
				return fairTest(k === 'pull' || k === 'length' ? k : 'mass');
			}
		},
		{
			short: 'Longer and shorter',
			chapter: 'explore',
			title: 'Try any length',
			body: [
				'Now change only the string. Drag the slider from 0.25 m to 4 m and watch the time of one swing.',
				'A longer string always gives a slower swing. But the graph bends: doubling the length does <b>not</b> double the time. Try 1 m, then 2 m.'
			],
			callout: {
				kind: 'concept',
				text: 'Our model: small swings, and the air is ignored. Real pendulums with small swings match these times very closely.'
			},
			changes: ['− pendulum B', '+ graph of swing time against string length', '+ length slider'],
			metrics: anyLength(1).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'len', label: 'String length (m)', min: 0.25, max: 4, step: 0.25, value: 1 }
				]
			},
			scene: anyLength(1).scene,
			live: (v) => anyLength(Number(v.len))
		},
		{
			short: 'Find the pattern',
			chapter: 'derive',
			title: 'Four times the length, twice the time',
			body: [
				`Put three results in a table: 0.25 m takes ${secs(0.25)}, 1 m takes ${secs(1)}, and 4 m takes ${secs(4)}.`,
				'Each length is <b>4 times</b> the one before, and each time is about <b>2 times</b> the one before. So to double the time of a swing, you need four times the string.',
				'Why 4 and 2? A later lesson shows the reason. Physics often finds the pattern first and the reason after.'
			],
			changes: [
				'− graph',
				'+ three pendulums: 0.25 m, 1 m, 4 m',
				'+ table with “× 4” and “× 2” arrows'
			],
			metrics: { length: metres(4), mass: '50 g', time: secs(4) },
			scene: {
				entities: {
					...lineUp(80, [
						['q', 90, 0.25],
						['a', 190, 1],
						['b', 300, 4]
					]),
					tbl: patternRows(),
					...links(1),
					...links(2)
				}
			}
		},
		{
			short: 'Predict and test',
			chapter: 'predict',
			title: 'How long for a 16 m string?',
			body: [
				'Some museums hang a pendulum 16 m long from a high ceiling. That is 4 times longer than 4 m. Use the pattern: how long will one swing take?'
			],
			revealBody: [
				`The pattern says twice ${secs(4)}, which is about <b>8 s</b>. The test: 10 swings take ${tenSwings(16)} s, so one swing takes ${secs(16)}. The prediction passed.`,
				'A pattern that correctly predicts something nobody measured first is the heart of physics.'
			],
			callout: {
				kind: 'insight',
				text: 'If the test had failed, the pattern would be wrong, and you would go back and measure more. A failed test teaches you something too.'
			},
			changes: [
				'− 0.25 m pendulum',
				'+ 16 m pendulum',
				'+ table row “16 m”',
				`~ (after you answer) “?” → “${secs(16)}”`
			],
			metrics: predictTest(false).metrics,
			interact: {
				kind: 'input',
				prompt: 'One swing of the 16 m pendulum takes about … seconds.',
				answer: Number(period(16).toFixed(2)),
				tolerance: 0.15,
				hints: [
					{
						values: [16, 16.04, 16.06],
						text: 'That is 4 times the time. Four times the length gives only twice the time.'
					},
					{
						values: [4, 4.01],
						text: 'That is the time for 4 m. This string is 4 times longer again.'
					}
				],
				otherHint: `Use the pattern: 16 m is 4 × 4 m, so the time is 2 × ${secs(4)}.`
			},
			scene: predictTest(false).scene,
			live: ({ revealed }) => predictTest(revealed === true)
		},
		{
			short: 'The method',
			chapter: 'insight',
			title: 'Physics is a way of finding out',
			body: [
				'Look back at what you did. You <b>noticed</b> a swing, <b>measured</b> it, <b>found a pattern</b>, used it to <b>predict</b>, and <b>tested</b> the prediction.',
				'That loop is physics. Every rule in this course was found this way, and you can check each one yourself.'
			],
			changes: [
				'− pendulums and table',
				'+ the five-step loop, with the pendulum example under each step'
			],
			metrics: { length: metres(16), mass: '50 g', time: secs(16) },
			scene: { entities: methodLoop() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				`<ul class="takeaways"><li>Physics is a method: <b>notice, measure, find the pattern, predict, test</b>.</li><li>One <b>swing</b> is out and back. Time 10 swings and divide by 10.</li><li>A <b>fair test</b> changes one thing at a time.</li><li>The bob’s mass and the size of a small pull don’t change the time. The <b>string length</b> does.</li><li>Four times the length gives twice the time: 1 m takes ${secs(1)}, 4 m takes ${secs(4)}.</li></ul>`
			],
			callout: {
				kind: 'next',
				text: 'Next: every measurement needs a unit. Why does the whole world use the metre and the second?'
			},
			changes: ['− the loop', '+ recap card'],
			metrics: { length: metres(1), mass: '50 g', time: secs(1) },
			scene: {
				entities: {
					...original(170),
					rules: panel(
						340,
						70,
						430,
						[
							'Notice → measure → pattern → predict → test',
							'One swing = out and back',
							'Time 10 swings, then divide by 10',
							'Fair test: change one thing at a time',
							'Length × 4 → time × 2'
						],
						{ title: 'Rules', size: 17 }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'Meera wants to know if the size of the pull changes the time of a swing. Which is a fair test?',
			choices: [
				{ text: 'Change the pull and the string length together' },
				{ text: 'Change only the pull; keep the bob and string the same', correct: true },
				{ text: 'Change the bob, the pull and the string all at once' },
				{ text: 'Use a different pendulum for each pull' }
			],
			explain:
				'A fair test changes one thing at a time, so any change in the time must come from the pull.'
		},
		{
			kind: 'choice',
			question:
				'A 0.5 m pendulum takes 1.4 s for one swing. Using the pattern, a 2 m pendulum takes about…',
			choices: [
				{ text: '5.6 s' },
				{ text: '2.8 s', correct: true },
				{ text: '1.4 s' },
				{ text: '0.7 s' }
			],
			explain: 'The string is 4 times longer, so the time is 2 times longer: 2 × 1.4 s = 2.8 s.'
		},
		{
			kind: 'number',
			question: 'Ten swings of a pendulum take 14.2 s. How long does one swing take, in seconds?',
			answer: 1.42,
			unit: 's',
			explain: 'Divide by the number of swings: 14.2 s ÷ 10 = 1.42 s.'
		}
	]
};

export default lesson;
