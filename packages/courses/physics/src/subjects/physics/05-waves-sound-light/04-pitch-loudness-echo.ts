import type { Entity, Tone } from '@dfs/engine';
import {
	arc,
	counter,
	numberLine,
	panel,
	plot,
	polygon,
	rect,
	sample,
	segment,
	sx,
	sy,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/05-waves-sound-light/04-pitch-loudness-echo.md
 * No physics kit yet: the microphone screen is a `rect` with a `plot` of
 * pressure against time (0–10 ms), the cliff and wall are polygons/rects,
 * the frequency scale is a `numberLine` with powers of ten as labels.
 *
 * Speed of sound 343 m/s. λ = 343 ÷ f: 100 Hz → 3.43 m … 800 Hz → 0.43 m.
 * Cliff: echo after 2 s → 686 m there and back → 343 m.
 * Wall: echo time 2d ÷ 343; 0.1 s needs d ≥ 17.15 m (about 17 m).
 * Sonar: 1500 m/s × 1.2 s = 1800 m → 900 m deep.
 */

type Entities = Record<string, Entity>;

const V = 343;
const num = (v: number, dp = 2) => String(Number(v.toFixed(dp)));

// ── The microphone screen ───────────────────────────────────────────────────
const SF: Frame = { x: 100, y: 110, w: 600, h: 170, xmin: 0, xmax: 10, ymin: -1.3, ymax: 1.3 };

/** Screen, middle line and pressure trace (f in Hz over 0–10 ms). */
function screen(fr: Frame, f: number, amp: number, k = ''): Entities {
	return {
		[`screen${k}`]: rect(fr.x - 10, fr.y - 8, fr.w + 20, fr.h + 16, {
			tone: 'ink',
			fill: 0.05,
			width: 2
		}),
		[`mid${k}`]: segment(fr.x, sy(fr, 0), fr.x + fr.w, sy(fr, 0), {
			dashed: true,
			width: 1.5,
			tone: 'muted'
		}),
		[`trace${k}`]: plot(
			fr,
			sample(fr, (t) => amp * Math.sin((2 * Math.PI * f * t) / 1000), 400),
			{ tone: 'accent', width: 3 }
		)
	};
}

const screenTitle = (): Entities => ({
	title: text(400, 72, 'microphone: air pressure over 10 ms', { size: 18 }),
	t0: text(100, 304, '0 ms', { size: 15, tone: 'muted' }),
	t1: text(700, 304, '10 ms', { size: 15, tone: 'muted' })
});

// ── Step 2: pitch ───────────────────────────────────────────────────────────
function pitchWord(f: number): [string, Tone] {
	if (f <= 200) return ['low pitch: a deep sound', 'blue'];
	if (f <= 500) return ['middle pitch', 'ink'];
	return ['high pitch: a shrill sound', 'accent'];
}

function pitch(f: number) {
	const [word, tone] = pitchWord(f);
	return {
		scene: {
			entities: {
				...screenTitle(),
				...screen(SF, f, 0.8),
				word: text(400, 345, word, { size: 21, tone }),
				lam: text(400, 388, `wavelength in air: λ = 343 ÷ ${f} = ${num(V / f + 1e-9)} m`, {
					size: 18
				})
			}
		},
		metrics: { f: `${f} Hz`, A: '?', d: '?' }
	};
}

// ── Step 3: loudness ────────────────────────────────────────────────────────
type Voice = 'whisper' | 'talk' | 'shout';
const VOICE: Record<Voice, { amp: number; word: string }> = {
	whisper: { amp: 0.4, word: 'small' },
	talk: { amp: 0.75, word: 'medium' },
	shout: { amp: 1.15, word: 'big' }
};

function ampArrow(amp: number, f = 300): Entities {
	// second crest: t = 1/(4f) + 1/f seconds
	const x = sx(SF, (1000 * 1.25) / f);
	return {
		amp: segment(x, sy(SF, 0) - 2, x, sy(SF, amp) + 2, { arrow: 'both', width: 2, tone: 'result' }),
		ampL: text(x, sy(SF, amp) - 16, 'amplitude', { size: 16, tone: 'result' })
	};
}

function loud(v: Voice) {
	const { amp, word } = VOICE[v];
	return {
		scene: {
			entities: {
				...screenTitle(),
				...screen(SF, 300, amp),
				...ampArrow(amp),
				same: text(400, 345, 'same frequency, same pitch: 300 Hz', { size: 20 }),
				scale: text(400, 385, 'heights not to scale', { size: 15, tone: 'muted', bold: false })
			}
		},
		metrics: { f: '300 Hz', A: word, d: '?' }
	};
}

// ── Step 4: A or B ──────────────────────────────────────────────────────────
const SA: Frame = { x: 140, y: 92, w: 560, h: 100, xmin: 0, xmax: 10, ymin: -1.3, ymax: 1.3 };
const SB: Frame = { ...SA, y: 252 };

function twoSounds(revealed: boolean): Entities {
	const out: Entities = {
		...screen(SA, 200, 1.1, 'A'),
		...screen(SB, 600, 0.45, 'B'),
		nameA: text(100, sy(SA, 0), 'A', { size: 26 }),
		nameB: text(100, sy(SB, 0), 'B', { size: 26 }),
		q: revealed
			? text(400, 45, 'B has the higher pitch', { size: 22, tone: 'result' })
			: text(400, 45, 'Which sound has the higher pitch?', { size: 22, tone: 'unknown' })
	};
	if (revealed) {
		out.labA = text(420, 222, 'louder (taller), lower pitch (fewer waves)', { size: 17 });
		out.labB = text(420, 382, 'softer (shorter), higher pitch (more waves)', { size: 17 });
	}
	return out;
}

// ── Steps 1 and 5: the cliff ────────────────────────────────────────────────
const GROUND = 330;

const hillside = (): Entities => ({
	ground: segment(40, GROUND, 632, GROUND, { width: 3, tone: 'ink' }),
	cliff: polygon([632, GROUND, 652, 112, 712, 92, 780, 86, 780, GROUND], {
		tone: 'muted',
		fill: 0.45,
		width: 2
	}),
	walker: counter(110, 300, { r: 26, style: 'person' }),
	hello: text(110, 250, 'Hello!', { size: 18, tone: 'accent' })
});

function cliff(): Entities {
	return {
		...hillside(),
		w0: arc(150, 290, 40, -30, 30, { dashed: true, tone: 'accent' }),
		w1: arc(150, 290, 70, -30, 30, { dashed: true, tone: 'accent' }),
		w2: arc(150, 290, 100, -30, 30, { dashed: true, tone: 'accent' }),
		echo: text(400, 160, 'your echo comes back 2 s later', { size: 19 }),
		dist: segment(114, 380, 628, 380, { arrow: 'both', width: 2.5, label: 'd = ?' }),
		q: text(400, 60, 'How far away is the cliff?', { size: 22, tone: 'unknown' })
	};
}

function thereAndBack(): Entities {
	return {
		...hillside(),
		there: segment(150, 250, 622, 250, {
			arrow: 'end',
			width: 2.5,
			tone: 'accent',
			label: 'there: d'
		}),
		back: segment(622, 290, 150, 290, {
			arrow: 'end',
			width: 2.5,
			dashed: true,
			tone: 'accent',
			label: 'back: d'
		}),
		dist: segment(114, 380, 628, 380, {
			arrow: 'both',
			width: 2.5,
			tone: 'result',
			label: 'd = 343 m'
		}),
		work: panel(
			170,
			24,
			440,
			[
				'Sound goes there and back: $2d$',
				'$2d = v \\times t = 343 \\times 2 = 686$ m',
				'$d = 686 \\div 2 = 343$ m'
			],
			{ title: 'Echo: there and back', size: 18, lineH: 34, highlight: 2 }
		)
	};
}

// ── Step 6: how close is too close? ─────────────────────────────────────────
function wall(d: number) {
	const wx = 100 + 12 * d;
	const t = (2 * d) / V;
	const ok = t >= 0.1;
	return {
		scene: {
			entities: {
				ground: segment(40, GROUND, 760, GROUND, { width: 3, tone: 'ink' }),
				walker: counter(70, 300, { r: 26, style: 'person' }),
				clap: text(70, 250, 'clap!', { size: 17, tone: 'accent' }),
				wall: rect(wx, 150, 20, GROUND - 150, { tone: 'muted', fill: 0.5, width: 2 }),
				there: segment(104, 255, wx - 6, 255, { arrow: 'end', width: 2.5, tone: 'accent' }),
				back: segment(wx - 6, 285, 104, 285, {
					arrow: 'end',
					width: 2.5,
					dashed: true,
					tone: 'accent'
				}),
				dist: segment(74, 362, wx - 2, 362, { arrow: 'both', width: 2, label: `d = ${d} m` }),
				time: text(400, 70, `the echo comes back after ${num(t, 3)} s`, { size: 20 }),
				verdict: text(
					400,
					405,
					ok
						? 'longer than 0.1 s: you hear a separate echo'
						: 'shorter than 0.1 s: it blurs into your clap',
					{ size: 19, tone: ok ? 'result' : 'error' }
				)
			}
		},
		metrics: { f: 'same as the clap', A: 'smaller than the clap', d: `${d} m` }
	};
}

// ── Step 7: the hearing range ───────────────────────────────────────────────
const LX = (e: number) => 100 + 120 * e;
const LOG20 = Math.log10(20);
const LOG20K = Math.log10(20000);

function hearing(): Entities {
	return {
		title: text(400, 70, 'Frequencies you can hear', { size: 22 }),
		sub: text(400, 104, 'each step along the line is 10 times the frequency', {
			size: 16,
			bold: false
		}),
		infra: segment(LX(0), 230, LX(LOG20) - 3, 230, { width: 16, tone: 'muted' }),
		human: segment(LX(LOG20) + 3, 230, LX(LOG20K) - 3, 230, { width: 16, tone: 'result' }),
		ultra: segment(LX(LOG20K) + 3, 230, LX(5), 230, { width: 16, tone: 'blue' }),
		infraL: text((LX(0) + LX(LOG20)) / 2, 196, 'infrasound', { size: 16, tone: 'muted' }),
		humanL: text((LX(LOG20) + LX(LOG20K)) / 2, 196, 'you can hear', { size: 17, tone: 'result' }),
		ultraL: text((LX(LOG20K) + LX(5)) / 2, 196, 'ultrasound', { size: 16, tone: 'blue' }),
		e20: text(LX(LOG20), 262, '20 Hz', { size: 14 }),
		e20k: text(LX(LOG20K), 262, '20 000 Hz', { size: 14 }),
		scale: numberLine({
			x: 100,
			y: 300,
			width: 600,
			min: 0,
			max: 5,
			step: 1,
			labels: {
				'0': '1 Hz',
				'1': '10 Hz',
				'2': '100 Hz',
				'3': '1000 Hz',
				'4': '10 000 Hz',
				'5': '100 000 Hz'
			}
		}),
		exInfra: text((LX(0) + LX(LOG20)) / 2, 372, 'elephants, earthquakes', { size: 15 }),
		exHuman: text((LX(LOG20) + LX(LOG20K)) / 2, 372, 'voices, music', { size: 15 }),
		exUltra: text(680, 372, 'bats, dolphins, scans', { size: 15 })
	};
}

// ── Step 8: sonar ───────────────────────────────────────────────────────────
const sonar = (): Entities => ({
	sea: rect(40, 120, 720, 270, { tone: 'blue', fill: 0.25, width: 2 }),
	bed: polygon([40, 390, 200, 378, 400, 394, 600, 382, 760, 390, 760, 422, 40, 422], {
		tone: 'given',
		fill: 0.5,
		width: 2
	}),
	hull: polygon([80, 104, 230, 104, 215, 128, 95, 128], { tone: 'ink', fill: 0.6, width: 2 }),
	cabin: rect(122, 80, 52, 24, { tone: 'ink', fill: 0.3, width: 2 }),
	down: segment(140, 136, 140, 372, { arrow: 'end', width: 2.5, tone: 'accent' }),
	up: segment(182, 372, 182, 136, { arrow: 'end', width: 2.5, dashed: true, tone: 'accent' }),
	downL: text(128, 250, 'pulse down', { size: 15, anchor: 'end' }),
	upL: text(194, 250, 'echo back: 1.2 s', { size: 15, anchor: 'start' }),
	work: panel(
		420,
		150,
		350,
		[
			'ultrasound in water: 1500 m/s',
			'there and back: $1500 \\times 1.2 = 1800$ m',
			'depth $= 1800 \\div 2 = 900$ m'
		],
		{ title: 'Depth by echo', size: 16, lineH: 34, highlight: 2 }
	)
});

const lesson: LessonInput = {
	id: 'pitch-loudness-echo',
	title: 'Pitch, loudness and echoes',
	summary:
		'Shout at a cliff in the hills and your voice comes back 2 s later. What makes a sound high or low, loud or soft, and how far away is that cliff?',
	level: 'beginner',
	minutes: 9,
	version: 1,
	requires: ['sound'],
	metrics: [
		{ key: 'f', label: 'Frequency (pitch)' },
		{ key: 'A', label: 'Amplitude (loudness)' },
		{ key: 'd', label: 'Distance by echo' }
	],
	goals: [
		{ text: 'Link pitch to frequency: a faster vibration gives a higher note', step: 2 },
		{ text: 'Link loudness to amplitude: a bigger vibration gives a louder sound', step: 3 },
		{ text: 'Use an echo to find a distance: $d = v \\times t \\div 2$', step: 5 },
		{ text: 'Name the range of human hearing, infrasound and ultrasound', step: 7 }
	],
	steps: [
		{
			short: 'Shout at a cliff',
			chapter: 'problem',
			title: 'How far away is the cliff?',
			body: [
				'You stand on a hillside and shout “Hello!” at a rock face across the valley. Exactly <b>2 s</b> later, you hear “Hello!” come back. That returning sound is an <b>echo</b>.',
				'It sounds like your voice, but softer. How far away is the cliff? And what makes one sound different from another?'
			],
			changes: ['+ walker and cliff', '+ shout and echo after 2 s', '+ the question'],
			metrics: { f: '?', A: '?', d: '?' },
			scene: { entities: cliff() }
		},
		{
			short: 'High and low',
			chapter: 'explore',
			title: 'Pitch is set by frequency',
			body: [
				'A microphone turns sound into a graph: up for a compression, down for a rarefaction. Drag the slider to make the source vibrate more or fewer times each second.',
				'More vibrations each second means more waves squeezed into the same 10 ms, and you hear a <b>higher pitch</b>. Fewer means a lower, deeper note. Pitch is how your ear hears <b>frequency</b>.'
			],
			callout: {
				kind: 'tip',
				text: 'Higher frequency also means shorter waves, because $\\lambda = v \\div f$ and sound always moves at 343 m/s in air. A deep 100 Hz hum has waves 3.43 m long.'
			},
			changes: ['− hillside', '+ microphone screen and trace', '+ frequency slider'],
			metrics: pitch(100).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'f', label: 'Frequency (Hz)', min: 100, max: 800, step: 100, value: 100 }]
			},
			scene: pitch(100).scene,
			live: (v) => pitch(Number(v.f))
		},
		{
			short: 'Soft and loud',
			chapter: 'explore',
			title: 'Loudness is set by amplitude',
			body: [
				'Now keep the frequency the same and change how hard the source vibrates. Switch between a whisper, talking and a shout.',
				'The waves keep the same spacing, so the pitch stays the same. But they get taller. A bigger <b>amplitude</b> means bigger squashes and stretches in the air, which carry more energy. You hear that as a <b>louder</b> sound.'
			],
			callout: {
				kind: 'concept',
				text: 'Loudness is measured in decibels (dB). A whisper is about 30 dB and talking about 60 dB. Sounds above about 85 dB, heard for hours, can damage your hearing.'
			},
			changes: ['− frequency slider', '+ switch: whisper, talk, shout', '+ amplitude arrow'],
			metrics: loud('whisper').metrics,
			interact: {
				kind: 'toggle',
				key: 'voice',
				label: 'Voice',
				value: 'whisper',
				options: [
					{ value: 'whisper', label: 'Whisper' },
					{ value: 'talk', label: 'Talk' },
					{ value: 'shout', label: 'Shout' }
				]
			},
			scene: loud('whisper').scene,
			live: (v) => {
				const k = String(v.voice);
				return loud(k === 'talk' || k === 'shout' ? k : 'whisper');
			}
		},
		{
			short: 'Which is higher?',
			chapter: 'predict',
			title: 'Taller waves, or closer waves?',
			body: [
				'Here are the microphone graphs of two sounds. A has tall waves. B has short waves, packed closer together.'
			],
			revealBody: [
				'<b>B</b> is higher. B fits 6 waves into the window and A only 2, so B has three times the frequency. A is <b>louder</b>, because its waves are taller, but it is the lower note.'
			],
			callout: {
				kind: 'warn',
				text: 'Loud is not the same as high. A conch shell (shankh) is very loud but deep. A tiny bell can be soft but high. Height of the wave is loudness. Closeness of the waves is pitch.'
			},
			changes: [
				'− toggle and single screen',
				'+ two sounds, A and B',
				'~ (after you answer) labels for each'
			],
			metrics: { f: '?', A: '?', d: '?' },
			predict: {
				question: 'Which sound has the higher pitch?',
				choices: [
					{
						text: 'A: its waves are taller',
						hint: 'Taller waves mean a bigger vibration: that’s loudness. Pitch is about how many waves fit in the time.'
					},
					{ text: 'B: its waves are closer together', correct: true },
					{
						text: 'they have the same pitch',
						hint: 'Count the waves in each window. Do they match?'
					},
					{
						text: 'you can’t tell from a graph',
						hint: 'The graph shows how many vibrations happen in 10 ms. That number is the frequency.'
					}
				]
			},
			scene: { entities: twoSounds(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: twoSounds(true) },
							metrics: { f: 'A 200 Hz, B 600 Hz', A: 'A is bigger', d: '?' }
						}
					: {}
		},
		{
			short: 'There and back',
			chapter: 'derive',
			title: 'Echo distance: halve the trip',
			body: [
				'An echo is sound that has bounced off a hard surface and come back: it is <b>reflected</b>. In the 2 s, your shout went to the cliff and back again. So it travelled <b>twice</b> the distance to the cliff.',
				'In 2 s, sound covers 343 × 2 = 686 m. Half of that is the distance to the cliff: 343 m. As a rule: $d = v \\times t \\div 2$.'
			],
			callout: {
				kind: 'warn',
				text: 'Don’t forget to halve. The 686 m is the whole trip, there and back. The echo is also softer than your shout, because some of the energy spreads out and is soaked up on the way. Its pitch stays the same.'
			},
			changes: ['− the two screens', '+ hillside with there-and-back arrows', '+ the working'],
			metrics: { f: 'same as the shout', A: 'smaller than the shout', d: '343 m' },
			scene: { entities: thereAndBack() }
		},
		{
			short: 'How close is too close?',
			chapter: 'explore',
			title: 'Why a small room has no echo',
			body: [
				'Your ear keeps hold of each sound for about <b>0.1 s</b>. An echo that returns sooner than that runs into the sound you made, and you can’t hear it separately. Drag the wall closer and farther.',
				'In 0.1 s sound travels 34.3 m, there and back. So the wall must be at least half that away: <b>about 17 m</b>. That’s why you hear echoes in a big empty hall or a well, but not in your bedroom.'
			],
			callout: {
				kind: 'concept',
				text: 'In a big hall, sound bounces off many walls, one after another, and the echoes run together into a long boom. This is called reverberation. Curtains, carpets and soft seats soak up sound to stop it.'
			},
			changes: ['− cliff and panel', '+ wall that moves', '+ distance slider and verdict'],
			metrics: wall(20).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'd', label: 'Distance to the wall (m)', min: 5, max: 50, step: 5, value: 20 }
				]
			},
			scene: wall(20).scene,
			live: (v) => wall(Number(v.d))
		},
		{
			short: 'Beyond your ears',
			chapter: 'insight',
			title: 'Infrasound, hearing and ultrasound',
			body: [
				'Young people can hear from about <b>20 Hz to 20 000 Hz</b>. As you get older, the top end comes down.',
				'Sound below 20 Hz is <b>infrasound</b>: elephants rumble to each other with it, and earthquakes make it. Sound above 20 000 Hz is <b>ultrasound</b>: bats and dolphins use it, and doctors use it to see a baby before it is born. You can’t hear either, but they are still sound waves.'
			],
			changes: [
				'− wall and slider',
				'+ frequency scale',
				'+ infrasound, hearing and ultrasound bands'
			],
			metrics: { f: 'you hear 20–20 000 Hz', A: 'any', d: '—' },
			scene: { entities: hearing() }
		},
		{
			short: 'Echoes at sea',
			chapter: 'technique',
			title: 'Sonar: measuring the sea with echoes',
			body: [
				'Ships find the depth of the sea with <b>sonar</b>. A device under the ship sends a short pulse of ultrasound down. The pulse bounces off the sea bed, and the ship times the echo.',
				'Sound travels about 1500 m/s in sea water. An echo after 1.2 s means a trip of 1800 m, there and back, so the sea is <b>900 m deep</b>. Bats find insects the same way, and ultrasound scanners use echoes from inside your body.'
			],
			changes: ['− frequency scale', '+ ship, sea and sea bed', '+ pulse, echo and working'],
			metrics: {
				f: 'above 20 000 Hz (ultrasound)',
				A: 'small, but enough',
				d: '900 m (to the sea bed)'
			},
			scene: { entities: sonar() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Pitch</b> is set by frequency: more vibrations each second, higher note.</li><li><b>Loudness</b> is set by amplitude: bigger vibrations, louder sound, more energy.</li><li>Loud is not high: the two are separate.</li><li>An <b>echo</b> is reflected sound. It goes there and back, so $d = v \\times t \\div 2$.</li><li>You hear 20 Hz to 20 000 Hz. Below is infrasound, above is ultrasound.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: light bounces too. Reflection and how a plane mirror makes an image.'
			},
			changes: ['− the sea', '+ one sound with its pitch and loudness', '+ the rules'],
			metrics: { f: 'sets the pitch', A: 'sets the loudness', d: 'v × t ÷ 2' },
			scene: {
				entities: {
					...screenTitle(),
					...screen(SF, 300, 0.75),
					...ampArrow(0.75),
					rule: text(
						400,
						370,
						'Pitch ↔ frequency · Loudness ↔ amplitude · Echo: $d = vt \\div 2$',
						{ size: 20 }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'You shout at a cliff and hear the echo 2 s later. Sound travels at 340 m/s. How far away is the cliff, in metres?',
			answer: 340,
			unit: 'm',
			explain: 'The sound goes there and back: $d = 340 \\times 2 \\div 2 = 340$ m.'
		},
		{
			kind: 'choice',
			question: 'You turn up the volume on a speaker. What changes?',
			choices: [
				{ text: 'the pitch: it gets higher' },
				{ text: 'the amplitude: the sound gets louder', correct: true },
				{ text: 'the frequency: it gets lower' },
				{ text: 'the speed of the sound' }
			],
			explain: 'Loudness is set by amplitude. The pitch stays the same.'
		},
		{
			kind: 'choice',
			question: 'A dog whistle makes a sound at 30 000 Hz. People can’t hear it because…',
			choices: [
				{ text: 'it is ultrasound, above our 20 000 Hz limit', correct: true },
				{ text: 'it is infrasound, below our limit' },
				{ text: 'it is too loud' },
				{ text: 'it has no amplitude' }
			],
			explain: 'People hear from about 20 Hz to 20 000 Hz. Higher than that is ultrasound.'
		}
	]
};

export default lesson;
