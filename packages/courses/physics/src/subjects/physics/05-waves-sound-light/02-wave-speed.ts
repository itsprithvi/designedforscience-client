import type { Entity } from '@dfs/engine';
import {
	counter,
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
 * Storyboard: curriculum/05-waves-sound-light/02-wave-speed.md
 * No physics kit yet: the rope is a `plot` on a Frame (the same frame and rope
 * as what-is-a-wave), the sea is one polygon whose top edge is the wave train,
 * and the boat is polygons and segments.
 *
 * Rope model: y = 0.2 sin(2π(x f − f t)) m, speed 1 m/s, so λ = 1/f.
 * At f = 0.5 Hz this is last lesson's rope: crests 2 m apart, T = 2 s.
 * The ribbon at 1.5 m is at the top at t = 1 s and 3 s (2 crests in 4 s).
 * Sea: λ = 20 m, T = 4 s, f = 0.25 Hz, v = 5 m/s (18 km/h).
 */

type Entities = Record<string, Entity>;

/** Format a number without trailing zeros: 0.25, 1, 1.5. */
const num = (v: number) => String(Number(v.toFixed(2)));

// ── The rope ────────────────────────────────────────────────────────────────
const F: Frame = { x: 80, y: 150, w: 640, h: 192, xmin: 0, xmax: 4, ymin: -0.6, ymax: 0.6 };
const A = 0.2; // amplitude, m
/** Rope height (m) at x (m) and time t (s) for frequency f (Hz); speed 1 m/s. */
const height = (x: number, t: number, f: number) => A * Math.sin(2 * Math.PI * f * (x - t));
const RIBBON_M = 1.5;

const rope = (t: number, f: number, fr: Frame = F, id = 'rope', o = {}): Entities => ({
	[id]: plot(
		fr,
		sample(fr, (x) => height(x, t, f), 200),
		{ tone: 'accent', width: 4, ...o }
	)
});

const restLine = (fr: Frame = F): Entities => ({
	rest: segment(fr.x, sy(fr, 0), fr.x + fr.w, sy(fr, 0), {
		dashed: true,
		width: 1.5,
		tone: 'muted'
	})
});

const hand = (t: number, f: number, fr: Frame = F): Entities => ({
	hand: rect(fr.x - 16, sy(fr, height(0, t, f)) - 12, 16, 24, { tone: 'ink', fill: 0.8, width: 2 })
});

/** Double arrow from x1 to x2 (m) above the crests, label on top. */
const lamArrow = (x1: number, x2: number, label: string, y = 190): Entities => ({
	lam: segment(sx(F, x1) + 3, y, sx(F, x2) - 3, y, {
		arrow: 'both',
		width: 2.5,
		tone: 'result',
		label
	})
});

const fullRope = (t: number, f: number): Entities => ({
	...restLine(),
	...rope(t, f),
	...hand(t, f)
});

// ── Step 3: watch the ribbon ────────────────────────────────────────────────
function ribbonAt(t: number) {
	const n = t >= 3 ? 2 : t >= 1 ? 1 : 0;
	return {
		scene: {
			entities: {
				clock: text(400, 70, `t = ${num(t)} s`, { size: 22 }),
				...fullRope(t, 0.5),
				path: segment(sx(F, RIBBON_M), sy(F, A), sx(F, RIBBON_M), sy(F, -A), {
					dashed: true,
					width: 1.5,
					tone: 'muted'
				}),
				ribbon: counter(sx(F, RIBBON_M), sy(F, height(RIBBON_M, t, 0.5)), { r: 9, tone: 'error' }),
				ribbonL: text(sx(F, RIBBON_M), 302, 'ribbon', { size: 16, tone: 'error' }),
				count: text(400, 385, `crests that have passed the ribbon: ${n}`, { size: 19 })
			}
		},
		metrics: { lambda: '2 m', T: '2 s', f: '0.5 Hz', v: '1 m/s' }
	};
}

// ── Step 4: shake twice as often ────────────────────────────────────────────
function faster(revealed: boolean): Entities {
	if (!revealed)
		return {
			...fullRope(0, 0.5),
			q: text(400, 80, 'Shake twice as often: what happens?', { size: 22, tone: 'unknown' })
		};
	return {
		...restLine(),
		...rope(0, 0.5, F, 'ghost', { alpha: 0.35 }),
		...rope(0, 1),
		...hand(0, 1),
		q: text(400, 80, 'Now one shake every second: 1 Hz', { size: 22, tone: 'given' }),
		...lamArrow(1.25, 2.25, 'λ = 1 m'),
		still: text(400, 385, 'each crest still moves 1 m every second', { size: 19, tone: 'result' })
	};
}

// ── Step 5: one wave, one period ────────────────────────────────────────────
const F2: Frame = { x: 60, y: 130, w: 360, h: 144, xmin: 0, xmax: 4, ymin: -0.6, ymax: 0.6 };

function onePeriod(): Entities {
	const x0 = sx(F2, 0.5);
	const x1 = sx(F2, 2.5);
	const top = sy(F2, A);
	return {
		...restLine(F2),
		...rope(2, 0.5, F2),
		...hand(2, 0.5, F2),
		was: segment(x0, top - 50, x0, top - 10, {
			arrow: 'end',
			width: 3,
			tone: 'accent',
			alpha: 0.35
		}),
		wasL: text(x0 - 8, top - 32, '0 s', { size: 15, tone: 'muted', anchor: 'end' }),
		now: segment(x1, top - 50, x1, top - 10, { arrow: 'end', width: 3, tone: 'accent' }),
		nowL: text(x1 + 8, top - 32, '2 s', { size: 15, tone: 'accent', anchor: 'start' }),
		moved: segment(x0 + 4, 100, x1 - 4, 100, {
			arrow: 'end',
			width: 2.5,
			tone: 'result',
			label: 'moved λ = 2 m in T = 2 s'
		}),
		same1: text(240, 320, 'After one period T,', { size: 17, bold: false }),
		same2: text(240, 348, 'each crest has moved on one λ.', { size: 17, bold: false }),
		work: panel(
			450,
			70,
			320,
			[
				'In time $T$, a crest moves $\\lambda$',
				'$v = \\lambda \\div T$',
				'$= 2\\ \\text{m} \\div 2\\ \\text{s} = 1\\ \\text{m/s}$',
				'$\\tfrac{1}{T} = f$, so $v = f\\lambda$',
				'$0.5\\ \\text{Hz} \\times 2\\ \\text{m} = 1\\ \\text{m/s}$'
			],
			{ title: 'Speed = distance ÷ time', size: 17, lineH: 36 }
		)
	};
}

// ── Step 6: change the frequency ────────────────────────────────────────────
function freq(f: number) {
	const lam = 1 / f;
	// Crests (t = 0) at x = λ/4 + kλ; pick two inside the rope.
	const c1 = 2 * lam + lam / 4 <= 4 ? lam + lam / 4 : lam / 4;
	const entities: Entities = {
		...fullRope(0, f),
		read: text(400, 385, `v = f × λ: ${num(f)} Hz × ${num(lam)} m = 1 m/s`, { size: 20 })
	};
	if (c1 + lam <= 4) Object.assign(entities, lamArrow(c1, c1 + lam, `λ = ${num(lam)} m`));
	else
		Object.assign(entities, {
			lam: segment(sx(F, 0) + 3, 120, sx(F, 4) - 3, 120, {
				arrow: 'both',
				width: 2.5,
				tone: 'result',
				label: `λ = ${num(lam)} m: one whole wave`
			})
		});
	return {
		scene: { entities },
		metrics: { lambda: `${num(lam)} m`, T: `${num(lam)} s`, f: `${num(f)} Hz`, v: '1 m/s' }
	};
}

// ── The sea (steps 1 and 7) ─────────────────────────────────────────────────
const SURF = 250;
const BOAT_X = 200;
/** Surface height (scene y) at x: crests 160 units (20 m) apart, flattening at the shore. */
function surface(x: number) {
	const env = x < 560 ? 1 : Math.max(0, (700 - x) / 140);
	return SURF - 12 * env * Math.cos((2 * Math.PI * (x - BOAT_X)) / 160);
}

function sea(question: boolean): Entities {
	const pts: number[] = [];
	for (let x = 40; x <= 700; x += 5) pts.push(x, surface(x));
	pts.push(520, 360, 40, 360);
	const out: Entities = {
		water: polygon(pts, { tone: 'blue', fill: 0.35, width: 2 }),
		beach: polygon([520, 360, 700, 250, 780, 201, 780, 360], {
			tone: 'teal',
			fill: 0.45,
			width: 2
		}),
		beachL: text(738, 300, 'beach', { size: 16 }),
		anchor: segment(196, 246, 170, 358, { dashed: true, width: 1.5, tone: 'muted' }),
		hull: polygon([168, 230, 232, 230, 222, 246, 178, 246], { tone: 'given', fill: 0.7, width: 2 }),
		mast: segment(BOAT_X, 230, BOAT_X, 172, { width: 2.5, tone: 'ink' }),
		sail: polygon([204, 178, 204, 224, 236, 224], { tone: 'accent', fill: 0.3, width: 2 }),
		gap: segment(364, 212, 516, 212, { arrow: 'both', width: 2.5, label: '20 m' }),
		boatL: text(260, 396, 'anchored boat: a crest passes it every 4 s', { size: 17 })
	};
	if (question) {
		out.travel = segment(300, 130, 520, 130, {
			arrow: 'end',
			width: 3,
			tone: 'accent',
			label: 'waves travel this way'
		});
		out.q = text(400, 60, 'How fast are the waves moving?', { size: 22, tone: 'unknown' });
	} else
		out.work = panel(
			330,
			24,
			440,
			[
				'A crest every 4 s: $f = 1 \\div 4\\ \\text{s} = 0.25$ Hz',
				'$v = f\\lambda = 0.25\\ \\text{Hz} \\times 20\\ \\text{m}$',
				'$v = 5\\ \\text{m/s}$, about 18 km/h'
			],
			{ title: 'Use $v = f\\lambda$', size: 17, lineH: 34, highlight: 2 }
		);
	return out;
}

const lesson: LessonInput = {
	id: 'wave-speed',
	title: 'Wavelength, frequency and v = fλ',
	summary:
		'A boat bobs at anchor as waves roll past to the beach. Count the crests and time them, and you can say how fast the sea is moving.',
	level: 'beginner',
	minutes: 8,
	version: 1,
	requires: ['what-is-a-wave', 'speed'],
	metrics: [
		{ key: 'lambda', label: 'Wavelength λ' },
		{ key: 'T', label: 'Period T' },
		{ key: 'f', label: 'Frequency f' },
		{ key: 'v', label: 'Wave speed v' }
	],
	goals: [
		{ text: 'Measure the wavelength of a wave, crest to crest', step: 2 },
		{ text: 'Find the period and frequency of a wave, in hertz', step: 3 },
		{ text: 'Show why wave speed = frequency × wavelength', step: 5 },
		{ text: 'Use $v = f\\lambda$ to find a speed, a wavelength or a frequency', step: 7 }
	],
	steps: [
		{
			short: 'Waves at the beach',
			chapter: 'problem',
			title: 'How fast are the waves rolling in?',
			body: [
				'A fishing boat is anchored off the beach. Waves roll past it towards the shore. The crests are <b>20 m apart</b>, and a crest passes the boat <b>every 4 s</b>.',
				'You can’t run beside a wave with a stopwatch. So how fast are the waves moving towards the beach?'
			],
			changes: [
				'+ the sea, the beach and an anchored boat',
				'+ crests 20 m apart',
				'+ a crest every 4 s'
			],
			metrics: { lambda: '?', T: '?', f: '?', v: '?' },
			scene: { entities: sea(true) }
		},
		{
			short: 'Crest to crest',
			chapter: 'insight',
			title: 'Wavelength: how far apart the crests are',
			body: [
				'Here is the rope from the last lesson. Its crests are 2 m apart. The distance from one crest to the next is called the <b>wavelength</b>, written λ (the Greek letter “lambda”).',
				'You can measure it between any two matching points: trough to trough gives 2 m too. Wavelength is a distance, so it is measured in metres.'
			],
			callout: {
				kind: 'warn',
				text: 'A crest to the next trough is only half a wave. Here that is 1 m. A wavelength is one whole wave: crest to crest, 2 m.'
			},
			changes: ['− the sea', '+ the rope', '+ wavelength arrow, crest to crest'],
			metrics: { lambda: '2 m', T: '?', f: '?', v: '1 m/s' },
			scene: {
				entities: {
					...fullRope(0, 0.5),
					...lamArrow(0.5, 2.5, 'wavelength λ = 2 m'),
					lam2: segment(sx(F, 3.5) - 3, 300, sx(F, 1.5) + 3, 300, {
						arrow: 'both',
						width: 2,
						tone: 'muted',
						label: 'trough to trough: also 2 m'
					}),
					greek: text(400, 385, 'λ is the Greek letter lambda.', { size: 18, bold: false })
				}
			}
		},
		{
			short: 'How often?',
			chapter: 'explore',
			title: 'Period and frequency: how often a crest comes',
			body: [
				'Now watch one place on the rope: the red ribbon. Drag the time slider from 0 s to 4 s and count the crests that pass it.',
				'A crest passes every <b>2 s</b>, so the ribbon makes one full up-and-down in 2 s. That time is the <b>period</b>, $T = 2$ s. In 4 s, 2 crests pass: that is 0.5 waves each second. Waves per second is the <b>frequency</b>, $f = 0.5$ Hz.'
			],
			callout: {
				kind: 'concept',
				text: 'Frequency is measured in hertz (Hz): 1 Hz means one wave each second. Period and frequency are opposites: $f = \\tfrac{1}{T}$. A period of 2 s means $\\tfrac12$ a wave each second.'
			},
			changes: ['− wavelength arrows', '+ red ribbon on the rope', '+ time slider and crest count'],
			metrics: ribbonAt(0).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 't', label: 'Time (s)', min: 0, max: 4, step: 0.25, value: 0 }]
			},
			scene: ribbonAt(0).scene,
			live: (v) => ribbonAt(Number(v.t))
		},
		{
			short: 'Shake it faster',
			chapter: 'predict',
			title: 'What happens if you shake twice as often?',
			body: [
				'Shake your end of the rope twice as often: one shake every second instead of one every 2 s. The frequency doubles, from 0.5 Hz to 1 Hz.'
			],
			revealBody: [
				'The crests come <b>twice as close together</b>: 1 m apart instead of 2 m. But each crest still moves along at 1 m every second. Your hand sets the frequency. The rope sets the speed.'
			],
			callout: {
				kind: 'warn',
				text: 'Shaking faster does not make the wave travel faster. The speed depends on the rope (how tight it is and how heavy it is), not on your hand. Faster shaking only packs the crests closer.'
			},
			changes: ['~ the question', '~ (after you answer) the rope at 1 Hz, with the old rope faint'],
			metrics: { lambda: '?', T: '?', f: '1 Hz', v: '?' },
			predict: {
				question: 'If you shake twice as often, the waves…',
				choices: [
					{
						text: 'travel twice as fast',
						hint: 'Watch one crest. Each crest still moves 1 m every second, however fast you shake.'
					},
					{ text: 'get crests half as far apart', correct: true },
					{
						text: 'get twice as tall',
						hint: 'The height is how far you move your hand up and down. You didn’t change that, only how often.'
					},
					{
						text: 'don’t change at all',
						hint: 'Twice as many crests leave your hand each second. They can’t all fit at the old spacing.'
					}
				]
			},
			scene: { entities: faster(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: faster(true) },
							metrics: { lambda: '1 m', T: '1 s', f: '1 Hz', v: '1 m/s' }
						}
					: {}
		},
		{
			short: 'One wave, one period',
			chapter: 'derive',
			title: 'Why wave speed = frequency × wavelength',
			body: [
				'Follow one crest for one period. In that time the hand makes one whole wave, and the crest moves forward to where the next crest was: <b>one wavelength</b>.',
				'So the wave travels λ in a time T. Speed is distance ÷ time, so $v = \\lambda \\div T$. Dividing by T is the same as multiplying by $\\tfrac{1}{T}$, which is the frequency. That gives the <b>wave equation</b>: $v = f\\lambda$.'
			],
			callout: {
				kind: 'tip',
				text: 'The units work too: Hz × m means “per second” × metres, which is m/s. Turn the equation round when you need to: $\\lambda = v \\div f$ and $f = v \\div \\lambda$.'
			},
			changes: [
				'~ rope moves left, back at 0.5 Hz',
				'+ one crest followed for one period',
				'+ the working'
			],
			metrics: { lambda: '2 m', T: '2 s', f: '0.5 Hz', v: '1 m/s' },
			scene: { entities: onePeriod() }
		},
		{
			short: 'Change the frequency',
			chapter: 'explore',
			title: 'Higher frequency, shorter wavelength',
			body: [
				'Now you choose the frequency. Drag the slider and watch the wavelength change.',
				'Double the frequency and the wavelength halves. Halve it and the wavelength doubles. Multiply them and you always get the same answer: <b>1 m/s</b>, the speed of waves on this rope.'
			],
			callout: {
				kind: 'insight',
				text: 'For waves of one kind, in one material, the speed stays the same. So frequency and wavelength go opposite ways: when one goes up, the other goes down.'
			},
			changes: ['− panel', '+ frequency slider', '~ wavelength arrow and readout'],
			metrics: freq(0.5).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{
						key: 'f',
						label: 'Frequency (Hz)',
						min: 0.25,
						max: 2,
						step: 0.25,
						value: 0.5,
						snaps: [0.25, 0.5, 1, 2]
					}
				]
			},
			scene: freq(0.5).scene,
			live: (v) => freq(Number(v.f))
		},
		{
			short: 'Back to the beach',
			chapter: 'technique',
			title: 'The waves roll in at 5 m/s',
			body: [
				'Back to the boat. A crest passes every 4 s, so the period is 4 s and the frequency is $\\tfrac14$ of a wave each second: 0.25 Hz. The wavelength is 20 m.',
				'So $v = f\\lambda = 0.25 \\times 20 =$ <b>5 m/s</b>. That’s 18 km/h, about as fast as a bicycle.'
			],
			callout: {
				kind: 'tip',
				text: 'This works for every wave. Sound travels at about 343 m/s in air, so a note of 343 Hz has a wavelength of 343 ÷ 343 = 1 m.'
			},
			changes: ['− rope and slider', '+ the sea and the boat again', '+ the working'],
			metrics: { lambda: '20 m', T: '4 s', f: '0.25 Hz', v: '5 m/s' },
			scene: { entities: sea(false) }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Wavelength</b> λ: the distance from one crest to the next, in metres.</li><li><b>Period</b> T: the time for one whole wave to pass, in seconds.</li><li><b>Frequency</b> f: waves passing each second, in hertz. $f = \\tfrac{1}{T}$.</li><li>In one period a wave moves one wavelength, so <b>$v = f\\lambda$</b>.</li><li>The material sets the speed. Shaking faster only shortens the wavelength.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: sound. What is wiggling when a sound wave passes, and how fast does it go?'
			},
			changes: ['− the sea and the panel', '+ the rope and the equation'],
			metrics: { lambda: '2 m', T: '2 s', f: '0.5 Hz', v: '1 m/s' },
			scene: {
				entities: {
					...fullRope(0, 0.5),
					...lamArrow(0.5, 2.5, 'λ = 2 m'),
					eq: text(400, 375, '$v = f\\lambda$', { size: 36 })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'Water waves have a frequency of 5 Hz and a wavelength of 2 m. What is their speed, in m/s?',
			answer: 10,
			unit: 'm/s',
			explain: '$v = f\\lambda = 5 \\times 2 = 10$ m/s.'
		},
		{
			kind: 'number',
			question: 'One whole wave takes 0.25 s to pass. What is the frequency, in hertz?',
			answer: 4,
			unit: 'Hz',
			explain: '$f = \\tfrac{1}{T} = 1 \\div 0.25 = 4$ Hz.'
		},
		{
			kind: 'choice',
			question: 'Sound travels at 340 m/s in air. A 170 Hz note has a wavelength of…',
			choices: [
				{ text: '0.5 m' },
				{ text: '2 m', correct: true },
				{ text: '170 m' },
				{ text: '57 800 m' }
			],
			explain: '$\\lambda = v \\div f = 340 \\div 170 = 2$ m.'
		}
	]
};

export default lesson;
