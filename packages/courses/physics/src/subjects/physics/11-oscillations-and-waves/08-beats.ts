import type { Entity } from '@dfs/engine';
import {
	counter,
	panel,
	plot,
	rect,
	sample,
	segment,
	sx,
	sy,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { Tone } from '@dfs/engine';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/11-oscillations-and-waves/08-beats.md
 * No physics kit yet: a tuning fork is two rect prongs on a rect base with a
 * segment handle; the guitar string is two faint plots between dark pegs (as
 * in standing-waves). Waves are plots on Frames; the outline (envelope) of a
 * beating wave is two plots, ±2|cos(π Δf t)|. Loud moments are counters.
 * Persistent ids: fork* (A), forkB*, str*, envU, envL, b0…b6, tl0…tl4.
 *
 * Fork 440 Hz, string 444 Hz: 4 beats a second, beat period 0.25 s, note heard
 * 442 Hz. Step 3: t = k/32 s, φ = 45k°, sum 2A|cos(φ/2)|. Step 6: 256 Hz fork,
 * 3 beats, wax → 5 beats, so B = 253 Hz (251 Hz with wax).
 */

type Entities = Record<string, Entity>;

const F1 = 440;
const F2 = 444;

const hz = (f: number) => `${Number(f.toFixed(1))} Hz`;

// ── Apparatus ───────────────────────────────────────────────────────────────
/** A tuning fork with prongs from y = top to top + 80, centred on cx. */
function fork(id: string, cx: number, top: number, tone: Tone): Entities {
	return {
		[`${id}P1`]: rect(cx - 18, top, 10, 80, { tone, fill: 0.7, width: 2 }),
		[`${id}P2`]: rect(cx + 8, top, 10, 80, { tone, fill: 0.7, width: 2 }),
		[`${id}Base`]: rect(cx - 18, top + 80, 36, 10, { tone, fill: 0.7, width: 2 }),
		[`${id}H`]: segment(cx, top + 90, cx, top + 140, { width: 6, tone })
	};
}

const STR: Frame = { x: 520, y: 100, w: 200, h: 60, xmin: 0, xmax: 1, ymin: -1.2, ymax: 1.2 };

function guitarString(): Entities {
	return {
		strN: rect(512, 110, 8, 40, { tone: 'ink', fill: 0.85, width: 2 }),
		strB: rect(720, 110, 8, 40, { tone: 'ink', fill: 0.85, width: 2 }),
		str: plot(
			STR,
			sample(STR, (x) => Math.sin(Math.PI * x), 60),
			{
				tone: 'accent',
				width: 3.5,
				alpha: 0.5
			}
		),
		str2: plot(
			STR,
			sample(STR, (x) => -Math.sin(Math.PI * x), 60),
			{
				tone: 'accent',
				width: 3.5,
				alpha: 0.5
			}
		)
	};
}

/** Fork, string and their labels (steps 1–2). */
const apparatus = (): Entities => ({
	...fork('fork', 150, 60, 'blue'),
	forkL: text(150, 235, 'tuning fork: 440 Hz', { size: 18 }),
	plus: text(385, 130, '+', { size: 30 }),
	...guitarString(),
	strL: text(620, 235, 'A string: 444 Hz', { size: 18 })
});

// ── The loudness outline ────────────────────────────────────────────────────
/** Frame for a loudness strip lasting `dur` seconds. */
const strip = (x: number, y: number, w: number, h: number, dur = 1): Frame => ({
	x,
	y,
	w,
	h,
	xmin: 0,
	xmax: dur,
	ymin: -2.2,
	ymax: 2.2
});

/** Outline ±2|cos(π fb t)| and dots at the loud moments t = n/fb. */
function outline(F: Frame, fb: number, dots = true): Entities {
	const env = (t: number) => 2 * Math.abs(Math.cos(Math.PI * fb * t));
	const out: Entities = {
		envU: plot(F, sample(F, env, 400), { tone: 'accent', width: 2.5 }),
		envL: plot(
			F,
			sample(F, (t) => -env(t), 400),
			{ tone: 'accent', width: 2.5 }
		)
	};
	if (dots && fb > 0)
		for (let n = 0; n / fb <= F.xmax + 1e-9; n++)
			out[`b${n}`] = counter(sx(F, n / fb), sy(F, 2), { r: 6, tone: 'result' });
	return out;
}

/** Time labels under a 1 s strip. */
function timeLabels(F: Frame, y: number, every: number[]): Entities {
	const out: Entities = {};
	every.forEach((t, i) => {
		out[`tl${i}`] = text(sx(F, t), y, t === 0 ? '0' : `${t} s`, { size: 14, tone: 'muted' });
	});
	return out;
}

// ── Step 2 ──────────────────────────────────────────────────────────────────
const S2 = strip(100, 270, 600, 80);

function whatYouHear(revealed: boolean): Entities {
	if (!revealed)
		return {
			...apparatus(),
			ask: text(400, 320, '440 Hz + 444 Hz = ?', { size: 24, tone: 'unknown' })
		};
	return {
		...apparatus(),
		stripL: text(100, 255, 'loudness over 1 s', { size: 15, tone: 'muted', anchor: 'start' }),
		...outline(S2, 4, false),
		...timeLabels(S2, 368, [0, 0.5, 1]),
		ask: text(400, 408, 'one note, about 442 Hz, loud 4 times a second', {
			size: 20,
			tone: 'result'
		})
	};
}

// ── Step 3: close-ups ───────────────────────────────────────────────────────
const HALF = 0.005; // s, half of the 10 ms close-up
const W1: Frame = { x: 140, y: 30, w: 420, h: 60, xmin: -HALF, xmax: HALF, ymin: -1.2, ymax: 1.2 };
const W2: Frame = { ...W1, y: 105 };
const WS: Frame = { ...W1, y: 180, h: 120, ymin: -2.4, ymax: 2.4 };
const SB = strip(140, 330, 420, 70, 0.25);

const wave = (f: number, t: number) => (u: number) => Math.sin(2 * Math.PI * f * (t + u));

function closeUp(k: number) {
	const t = k / 32;
	const phi = 45 * k;
	const amp = 2 * Math.abs(Math.cos((Math.PI * phi) / 360));
	const word =
		k === 0 || k === 8 ? 'in step: loud' : k === 4 ? 'half a cycle apart: quiet' : 'drifting';
	const env = (s: number) => 2 * Math.abs(Math.cos(Math.PI * 4 * s));
	return {
		scene: {
			entities: {
				n1: text(80, 60, '440 Hz', { size: 16, tone: 'blue' }),
				w1: plot(W1, sample(W1, wave(F1, t), 300), { tone: 'blue', width: 2.5 }),
				n2: text(80, 135, '444 Hz', { size: 16, tone: 'teal' }),
				w2: plot(W2, sample(W2, wave(F2, t), 300), { tone: 'teal', width: 2.5 }),
				nS: text(80, 240, 'sum', { size: 16, tone: 'accent' }),
				ws: plot(
					WS,
					sample(WS, (u) => wave(F1, t)(u) + wave(F2, t)(u), 300),
					{
						tone: 'accent',
						width: 3
					}
				),
				stripL: text(80, 365, 'loudness', { size: 15, tone: 'muted' }),
				envU: plot(SB, sample(SB, env, 200), { tone: 'accent', width: 2.5 }),
				envL: plot(
					SB,
					sample(SB, (s) => -env(s), 200),
					{ tone: 'accent', width: 2.5 }
				),
				now: counter(sx(SB, t), sy(SB, env(t)), { r: 6, tone: 'ink' }),
				tl0: text(sx(SB, 0), 418, '0', { size: 14, tone: 'muted' }),
				tl1: text(sx(SB, 0.25), 418, '0.25 s', { size: 14, tone: 'muted' }),
				rT: text(670, 120, `t = ${t.toFixed(3)} s`, { size: 19 }),
				rP: text(670, 170, `phase difference: ${phi}°`, { size: 17 }),
				rA: text(670, 220, `sum: ${amp.toFixed(2)} A`, { size: 17 }),
				rW: text(670, 280, word, { size: 17, tone: 'result' })
			}
		},
		metrics: { f1: '440 Hz', f2: '444 Hz', fb: '4 Hz' }
	};
}

// ── Steps 4–5: the 1 s strip ────────────────────────────────────────────────
const ST = strip(100, 50, 600, 100);
const QUARTERS = [0, 0.25, 0.5, 0.75, 1];

function tuning(f2: number) {
	const fb = Math.abs(f2 - F1);
	const sum =
		fb === 0
			? '$f_\\text{beat} = 440 - 440 = 0$ Hz'
			: f2 > F1
				? `$f_\\text{beat} = ${f2} - 440 = ${fb}$ Hz`
				: `$f_\\text{beat} = 440 - ${f2} = ${fb}$ Hz`;
	return {
		scene: {
			entities: {
				...outline(ST, fb),
				...timeLabels(ST, 172, QUARTERS),
				fbT: text(400, 235, sum, { size: 22 }),
				hear: text(400, 290, `you hear about ${hz((F1 + f2) / 2)}`, { size: 19 }),
				word: text(
					400,
					345,
					fb === 0
						? 'in tune: no beats, one steady note'
						: fb === 1
							? '1 loud moment every second'
							: `${fb} loud moments every second`,
					{ size: 19, tone: 'result' }
				)
			}
		},
		metrics: { f1: '440 Hz', f2: `${f2} Hz`, fb: `${fb} Hz` }
	};
}

// ── Step 6: the waxed fork ──────────────────────────────────────────────────
function waxed(revealed: boolean): Entities {
	const out: Entities = {
		...fork('fork', 160, 60, 'blue'),
		forkL: text(160, 235, 'A: 256 Hz', { size: 18 }),
		...fork('forkB', 360, 60, 'teal'),
		wax: counter(373, 92, { r: 8, tone: 'muted' }),
		waxL: text(408, 92, 'wax', { size: 15, tone: 'muted' }),
		forkBL: revealed
			? text(360, 235, 'B: 253 Hz', { size: 18, tone: 'result' })
			: text(360, 235, 'B: ? Hz', { size: 18, tone: 'unknown' }),
		t1: text(260, 300, 'together: 3 beats a second', { size: 18 }),
		t2: text(260, 345, 'with wax on B: 5 beats a second', { size: 18 })
	};
	if (revealed)
		out.work = panel(
			445,
			60,
			330,
			[
				'B: $256 - 3 = 253$ or $256 + 3 = 259$ Hz',
				'wax makes B vibrate more slowly',
				'259 Hz → lower → closer: fewer beats',
				'253 Hz → lower → further: more beats',
				'so B = 253 Hz'
			],
			{ title: 'Find B', size: 15, lineH: 32, highlight: 3 }
		);
	return out;
}

// ── Step 7 ──────────────────────────────────────────────────────────────────
const S7 = strip(40, 140, 340, 100);

const lesson: LessonInput = {
	id: 'beats',
	title: 'Beats: two close notes',
	summary:
		'Tune a guitar against a tuning fork and the sound goes wah, wah, wah. Two notes that are almost the same drift in and out of step, and counting the wahs tells you how far out of tune you are.',
	level: 'intermediate',
	minutes: 9,
	version: 1,
	requires: ['superposition'],
	metrics: [
		{ key: 'f1', label: 'Note 1' },
		{ key: 'f2', label: 'Note 2' },
		{ key: 'fb', label: 'Beat frequency' }
	],
	goals: [
		{
			text: 'Find out what two close notes sound like together: one note that swells and fades',
			step: 2
		},
		{
			text: 'See the two waves drift in and out of step, so the combined wave grows and shrinks',
			step: 3
		},
		{
			text: 'Show that the number of beats each second is the difference of the frequencies: $f_\\text{beat} = f_2 - f_1$',
			step: 4
		},
		{ text: 'Use beats to tune an instrument and to find an unknown frequency', step: 6 }
	],
	steps: [
		{
			short: 'Tuning a guitar',
			chapter: 'problem',
			title: 'Why does the sound throb?',
			body: [
				'Asha strikes a <b>440 Hz</b> tuning fork and plucks her guitar’s A string, which is a little sharp at <b>444 Hz</b>. She expects two notes, or one steady chord.',
				'Instead she hears one note that throbs: loud, soft, loud, soft, over and over. Where does the throb come from, and what sets how fast it is?'
			],
			callout: {
				kind: 'concept',
				text: 'A tuning fork is a U-shaped piece of steel that rings at one exact frequency. Musicians use one to check a note.'
			},
			changes: [
				'+ tuning fork, 440 Hz',
				'+ guitar string, 444 Hz',
				'+ the throb',
				'+ the question'
			],
			metrics: { f1: '440 Hz', f2: '444 Hz', fb: '?' },
			scene: {
				entities: {
					...apparatus(),
					w0: text(160, 300, 'loud', { size: 30, tone: 'accent' }),
					w1: text(280, 300, 'soft', { size: 16, tone: 'muted' }),
					w2: text(400, 300, 'loud', { size: 30, tone: 'accent' }),
					w3: text(520, 300, 'soft', { size: 16, tone: 'muted' }),
					w4: text(640, 300, 'loud', { size: 30, tone: 'accent' }),
					q: text(400, 390, 'How often does it throb, and why?', { size: 20, tone: 'unknown' })
				}
			}
		},
		{
			short: 'What do you hear?',
			chapter: 'predict',
			title: 'Two close notes together',
			body: [
				'The fork plays 440 Hz and the string plays 444 Hz, both at the same time and equally loud. What do you hear?'
			],
			revealBody: [
				'You hear <b>one note, about 442 Hz</b>, halfway between the two. Its loudness swells and fades <b>4 times a second</b>. Each swell is called a <b>beat</b>.'
			],
			callout: {
				kind: 'warn',
				text: 'The beat is not a note. A 4 Hz note would be far too low to hear: your ears start at about 20 Hz. What you hear is a 442 Hz note getting louder and softer 4 times a second.'
			},
			changes: [
				'− the loud and soft words',
				'+ the sum to predict',
				'~ (after you answer) + the loudness over 1 s'
			],
			metrics: { f1: '440 Hz', f2: '444 Hz', fb: '?' },
			predict: {
				question: 'Played together, 440 Hz and 444 Hz sound like…',
				choices: [
					{
						text: 'two separate notes, 440 Hz and 444 Hz',
						hint: 'The two are so close that your ear can’t pull them apart. Remember superposition: the air carries one wave, the sum.'
					},
					{
						text: 'one higher note, 884 Hz',
						hint: 'Waves add their displacements, not their frequencies. Adding two waves near 440 Hz still gives a wave near 440 Hz.'
					},
					{ text: 'one note, about 442 Hz, that swells and fades', correct: true },
					{
						text: 'a very low 4 Hz hum',
						hint: 'Your ears can’t hear anything as low as 4 Hz. Something else happens 4 times a second.'
					}
				]
			},
			scene: { entities: whatYouHear(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: whatYouHear(true) },
							metrics: { f1: '440 Hz', f2: '444 Hz', fb: '4 Hz' }
						}
					: {}
		},
		{
			short: 'In step, out of step',
			chapter: 'explore',
			title: 'The two waves drift apart and back',
			body: [
				'Zoom in on 10 ms of each wave. At $t = 0$ both waves start in step: crest on crest, so the sum is twice as big, <b>loud</b>.',
				'Now drag time on. The 444 Hz wave is slightly faster, so it creeps ahead of the 440 Hz wave. At $t = 0.125$ s it is half a cycle ahead: crest on trough, the sum is nearly flat, <b>quiet</b>. At 0.25 s it is a whole cycle ahead, in step again: loud.'
			],
			callout: {
				kind: 'concept',
				text: 'This is the superposition from before: amplitude $2A\\cos(\\varphi/2)$ for a phase difference $\\varphi$. The only new thing is that $\\varphi$ keeps growing, so the sound keeps going from loud to quiet and back.'
			},
			changes: [
				'− fork, string and strip',
				'+ two close-up waves and their sum',
				'+ one-beat loudness strip',
				'+ time slider'
			],
			metrics: closeUp(0).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'k', label: 'Time (in 32nds of a second)', min: 0, max: 8, step: 1, value: 0 }
				]
			},
			scene: closeUp(0).scene,
			live: (v) => closeUp(Number(v.k))
		},
		{
			short: 'Counting the beats',
			chapter: 'derive',
			title: 'Why 4 beats a second?',
			body: [
				'In one second the string vibrates 444 times and the fork 440 times. So the string <b>gains 4 whole cycles</b> on the fork. Each time it gains one more cycle, the two are back in step, crest on crest: a loud moment.',
				'So the number of beats each second is the difference: $f_\\text{beat} = f_2 - f_1$. The time from one beat to the next is $1 \\div 4 = 0.25$ s.',
				'With the trig identity for $\\sin P + \\sin Q$: $A\\sin(2\\pi \\cdot 440t) + A\\sin(2\\pi \\cdot 444t) = 2A\\cos(2\\pi \\cdot 2t)\\,\\sin(2\\pi \\cdot 442t)$. That is a <b>442 Hz note</b> whose size, $2A\\cos(2\\pi \\cdot 2t)$, changes slowly.'
			],
			callout: {
				kind: 'warn',
				text: 'The size curve $\\cos(2\\pi \\cdot 2t)$ repeats only 2 times a second, so it is tempting to say 2 beats. But the sound is loud at both $+2A$ and $-2A$, twice in every cycle of that curve. That makes $2 \\times 2 = 4$ beats a second.'
			},
			changes: ['− the close-ups', '+ the 1 s strip with its loud moments', '+ the cycle count'],
			metrics: { f1: '440 Hz', f2: '444 Hz', fb: '4 Hz' },
			scene: {
				entities: {
					...outline(ST, 4),
					...timeLabels(ST, 172, QUARTERS),
					work: panel(
						100,
						200,
						600,
						[
							'string: 444 cycles; fork: 440 cycles',
							'the string gains $444 - 440 = 4$ cycles',
							'each cycle gained: in step once more, a loud moment',
							'$f_\\text{beat} = f_2 - f_1 = 4$ Hz'
						],
						{ title: 'Count the cycles in 1 s', size: 17, lineH: 34, highlight: 3 }
					)
				}
			}
		},
		{
			short: 'Turn the peg',
			chapter: 'explore',
			title: 'Tuning by ear',
			body: [
				'Asha turns the peg, and the string’s frequency changes. Drag it and watch the beats.',
				'The closer $f_2$ gets to 440 Hz, the <b>slower the beats</b>. At exactly 440 Hz they stop: the string is in tune. Too far past 440 Hz and they speed up again. The beat frequency is always the gap, whichever note is higher: $f_\\text{beat} = |f_1 - f_2|$.'
			],
			callout: {
				kind: 'tip',
				text: 'Beats are easy to count only when the two notes are close, up to about 10 beats a second. Much further apart, the throb turns into a rough buzz, and then into two separate notes.'
			},
			changes: ['− the panel', '+ string-frequency slider', '~ the strip follows the slider'],
			metrics: tuning(F2).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'f2', label: 'String frequency (Hz)', min: 434, max: 446, step: 1, value: 444 }
				]
			},
			scene: tuning(F2).scene,
			live: (v) => tuning(Number(v.f2))
		},
		{
			short: 'The waxed fork',
			chapter: 'predict',
			title: 'Which side of 256 Hz?',
			body: [
				'In a school lab, fork A is marked 256 Hz. Fork B has lost its label. Sounded together they give <b>3 beats a second</b>, so B is either 253 Hz or 259 Hz.',
				'Then you stick a little wax on one of B’s prongs. Extra mass makes a fork vibrate more slowly, so its frequency drops. Now you count <b>5 beats a second</b>. What was B?'
			],
			revealBody: [
				'<b>B was 253 Hz.</b> Lowering 253 Hz moves it further from 256 Hz, so the beats speed up: with wax it is 251 Hz, and $256 - 251 = 5$.',
				'If B had been 259 Hz, the wax would have moved it towards 256 Hz, and the beats would have slowed down.'
			],
			changes: [
				'− the strip',
				'+ forks A and B',
				'+ the wax',
				'~ (after you answer) + the working'
			],
			metrics: { f1: '256 Hz', f2: '?', fb: '3 Hz' },
			predict: {
				question: 'Before the wax, fork B was…',
				choices: [
					{
						text: '259 Hz: more beats means a higher note',
						hint: 'The wax lowered B. If B started at 259 Hz, did lowering it move it closer to 256 Hz or further away?'
					},
					{ text: '253 Hz', correct: true },
					{
						text: 'you still can’t tell: beats only give the difference',
						hint: 'On its own, a beat count only gives the gap. But the wax is a second clue: it tells you which way B moved, and whether the gap grew.'
					}
				]
			},
			scene: { entities: waxed(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: waxed(true) },
							metrics: { f1: '256 Hz', f2: '253 Hz', fb: '3 Hz' }
						}
					: {}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Two notes of close frequency played together give <b>one note</b> halfway between, which swells and fades.</li><li>The waves drift in and out of step: in step is loud, half a cycle apart is quiet.</li><li>The number of beats each second is the difference: $f_\\text{beat} = |f_1 - f_2|$.</li><li>The sum is $2A\\cos\\left(2\\pi\\frac{f_2 - f_1}{2}t\\right)\\sin\\left(2\\pi\\frac{f_1 + f_2}{2}t\\right)$.</li><li>Musicians tune by ear until the beats stop; a second clue, like wax, tells you which note is higher.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: a siren rushing past changes pitch, even though the siren itself never changes. The Doppler effect.'
			},
			changes: ['− the forks', '+ the strip', '+ recap card'],
			metrics: { f1: '440 Hz', f2: '444 Hz', fb: '4 Hz' },
			scene: {
				entities: {
					stripL: text(40, 120, 'loudness over 1 s', { size: 15, tone: 'muted', anchor: 'start' }),
					...outline(S7, 4),
					...timeLabels(S7, 262, [0, 0.5, 1]),
					rules: panel(
						420,
						70,
						350,
						[
							'$f_\\text{beat} = |f_1 - f_2|$',
							'Note heard: $\\frac{f_1 + f_2}{2}$',
							'In step: loud',
							'Half a cycle apart: quiet',
							'Wax lowers a fork’s frequency'
						],
						{ title: 'Rules', size: 16, lineH: 32 }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'A guitar string at 436 Hz beats against a 440 Hz fork. As you tighten the string up to exactly 440 Hz, the beats…',
			choices: [
				{ text: 'get faster and faster' },
				{ text: 'get slower, then stop', correct: true },
				{ text: 'stay at 4 a second' },
				{ text: 'stop at once, then start again' }
			],
			explain:
				'The beat frequency is the gap $|f_1 - f_2|$. As the gap shrinks to 0, the beats slow down and stop.'
		},
		{
			kind: 'number',
			question:
				'A 512 Hz tuning fork and a 507 Hz note are sounded together. How long is it from one loud beat to the next?',
			answer: 0.2,
			tolerance: 0.001,
			unit: 's',
			explain:
				'$f_\\text{beat} = 512 - 507 = 5$ beats a second, so one beat every $1 \\div 5 = 0.2$ s.'
		}
	]
};

export default lesson;
