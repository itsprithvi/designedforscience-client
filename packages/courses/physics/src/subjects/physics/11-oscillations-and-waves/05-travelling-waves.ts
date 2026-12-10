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
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/11-oscillations-and-waves/05-travelling-waves.md
 * No physics kit yet: the rope is a `plot` on a Frame (as in wave-speed), the
 * hand a rect, ribbons counters, shift arrows segments.
 *
 * Rope model: y = 0.20 sin(kx − ωt) m with λ = 4 m, T = 2 s, so
 * k = 2π/4 = 1.57 rad/m, ω = 2π/2 = 3.14 rad/s, v = ω/k = 2 m/s.
 * Crests at t = 0: 1 m and 5 m; the crest from 1 m is at 1 + 2t.
 * The ribbon at 1 m: y = 0.20 cos(πt). Wire (step 7): y = 0.004 sin(15.7x − 3140t),
 * λ = 0.40 m, f = 500 Hz, v = 200 m/s.
 * Persistent ids: rest, rope, ghost, hand, m0…m8 (metre labels), ribbon, rA, rB.
 */

type Entities = Record<string, Entity>;

const A = 0.2; // m
const LAM = 4; // m
const T = 2; // s
const K = (2 * Math.PI) / LAM; // 1.571 rad/m
const W = (2 * Math.PI) / T; // 3.142 rad/s
const V = W / K; // 2 m/s

/** Rope height (m); dir = +1 for kx − ωt (towards +x), −1 for kx + ωt. */
const height = (x: number, t: number, dir = 1) => A * Math.sin(K * x - dir * W * t);

/** 0.25, 1, 1.5 */
const num = (v: number, d = 2) => String(Number(v.toFixed(d)));
const signedCm = (m: number) => {
	const v = Number((m * 100).toFixed(1));
	return v === 0 ? '0 cm' : `${v > 0 ? '+' : '−'}${Math.abs(v)} cm`;
};

const METRICS = { lambda: '4 m', k: '1.57 rad/m', omega: '3.14 rad/s', v: '2 m/s' };

// ── The rope ────────────────────────────────────────────────────────────────
const F: Frame = { x: 80, y: 140, w: 640, h: 160, xmin: 0, xmax: 8, ymin: -0.4, ymax: 0.4 };
const FS: Frame = { ...F, x: 40, y: 150, w: 380, h: 150 }; // small rope, left

function rope(t: number, fr: Frame = F, o: { dir?: number; id?: string; alpha?: number } = {}) {
	const { dir = 1, id = 'rope', alpha } = o;
	return {
		[id]: plot(
			fr,
			sample(fr, (x) => height(x, t, dir), 200),
			alpha === undefined
				? { tone: 'accent', width: 4 }
				: { tone: 'accent', width: 3, dashed: true, alpha }
		)
	} as Entities;
}

const restLine = (fr: Frame = F): Entities => ({
	rest: segment(fr.x, sy(fr, 0), fr.x + fr.w, sy(fr, 0), {
		dashed: true,
		width: 1.5,
		tone: 'muted'
	})
});

const hand = (t: number, fr: Frame = F, dir = 1): Entities => ({
	hand: rect(fr.x - 16, sy(fr, height(0, t, dir)) - 12, 16, 24, {
		tone: 'ink',
		fill: 0.8,
		width: 2
	})
});

/** Metre labels under the full-width rope. */
const metres = (): Entities =>
	Object.fromEntries(
		Array.from({ length: 9 }, (_, i) => [
			`m${i}`,
			text(sx(F, i), 318, i === 8 ? '8 m' : `${i}`, { size: 14, tone: 'muted' })
		])
	);

const fullRope = (t: number, dir = 1): Entities => ({
	...restLine(),
	...rope(t, F, { dir }),
	...hand(t, F, dir),
	...metres()
});

// ── Step 3: one bit of rope ─────────────────────────────────────────────────
const RIB = 1; // m
const ribbonPath = (x: number, id: string): Entities => ({
	[id]: segment(sx(F, x), sy(F, A), sx(F, x), sy(F, -A), {
		dashed: true,
		width: 1.5,
		tone: 'muted'
	})
});

function oneBit(t: number) {
	const cx = sx(F, RIB + V * t);
	const top = sy(F, A);
	return {
		scene: {
			entities: {
				clock: text(400, 60, `$t$ = ${num(t)} s`, { size: 22 }),
				...fullRope(t),
				...ribbonPath(RIB, 'pathA'),
				ribbon: counter(sx(F, RIB), sy(F, height(RIB, t)), { r: 9, tone: 'error' }),
				ribbonL: text(sx(F, RIB), 282, 'ribbon', { size: 15, tone: 'error' }),
				crest: segment(cx, top - 52, cx, top - 14, { width: 3, arrow: 'end', tone: 'accent' }),
				crestL: text(cx, top - 66, 'crest', { size: 15, tone: 'accent' }),
				r1: text(230, 360, `ribbon: $y$ = ${signedCm(height(RIB, t))}`, {
					size: 19,
					tone: 'error'
				}),
				r2: text(560, 360, `the crest has moved ${num(V * t)} m`, { size: 19, tone: 'accent' })
			}
		},
		metrics: METRICS
	};
}

// ── Step 4: slide the photo ─────────────────────────────────────────────────
function slide(): Entities {
	const top = sy(FS, A);
	return {
		...restLine(FS),
		...rope(0, FS, { id: 'ghost', alpha: 0.35 }),
		...rope(0.5, FS),
		...hand(0.5, FS),
		shift: segment(sx(FS, 1) + 2, top - 26, sx(FS, 2) - 2, top - 26, {
			width: 2.5,
			arrow: 'end',
			tone: 'result'
		}),
		shiftL: text(sx(FS, 1.5), top - 50, '$vt$ = 1 m', { size: 16, tone: 'result' }),
		was: text(sx(FS, 1), 345, '0 s', { size: 15, tone: 'muted' }),
		now: text(sx(FS, 2), 345, '0.5 s', { size: 15, tone: 'accent' }),
		cap: text(230, 390, 'the crest moved from 1 m to 2 m in 0.5 s', { size: 16, bold: false }),
		work: panel(
			430,
			40,
			346,
			[
				'At $t = 0$: $y = A\\sin kx$',
				'Slide by $vt$: put $x - vt$ for $x$',
				'$y = A\\sin(kx - kvt)$',
				'$kv = \\frac{2\\pi}{\\lambda} \\times f\\lambda = 2\\pi f = \\omega$',
				'$y = A\\sin(kx - \\omega t)$',
				'$v = \\frac{\\omega}{k} = \\frac{3.14}{1.57} = 2$ m/s'
			],
			{ title: 'Slide the shape', size: 16, lineH: 34, highlight: 4 }
		)
	};
}

// ── Step 5: plus or minus? ──────────────────────────────────────────────────
function plusSign(revealed: boolean): Entities {
	const eq = text(400, 60, '$y = 0.20\\sin(1.57x + 3.14t)$', {
		size: 26,
		tone: revealed ? 'ink' : 'unknown'
	});
	if (!revealed) return { eq, ...fullRope(0, -1) };
	const top = sy(F, A);
	return {
		eq,
		...restLine(),
		...rope(0, F, { dir: -1, id: 'ghost', alpha: 0.35 }),
		...rope(0.5, F, { dir: -1 }),
		...hand(0.5, F, -1),
		...metres(),
		shift: segment(sx(F, 5) - 3, top - 26, sx(F, 4) + 3, top - 26, {
			width: 2.5,
			arrow: 'end',
			tone: 'result'
		}),
		shiftL: text(sx(F, 4.5), top - 50, '1 m in 0.5 s', { size: 16, tone: 'result' }),
		dirL: text(400, 375, 'moves left at 2 m/s', { size: 22, tone: 'result' })
	};
}

// ── Step 6: phase difference ────────────────────────────────────────────────
const EIGHTHS = [
	'',
	'an eighth',
	'a quarter',
	'three eighths',
	'',
	'five eighths',
	'three quarters',
	'seven eighths'
];

function phase(d: number, t: number) {
	const xb = RIB + d;
	const deg = Math.round((K * d * 180) / Math.PI);
	const rad = num(K * d);
	const eighths = Math.round(deg / 45) % 8;
	const word =
		eighths === 0
			? 'B moves in step with A'
			: eighths === 4
				? 'B moves opposite to A'
				: `B is ${EIGHTHS[eighths]} of a cycle behind A`;
	return {
		scene: {
			entities: {
				eq: text(250, 60, '$y = 0.20\\sin(1.57x - 3.14t)$', { size: 22 }),
				clock: text(600, 60, `$t$ = ${num(t)} s`, { size: 22 }),
				...restLine(),
				...rope(t),
				...hand(t),
				...ribbonPath(RIB, 'pathA'),
				...ribbonPath(xb, 'pathB'),
				rA: counter(sx(F, RIB), sy(F, height(RIB, t)), { r: 9, tone: 'error' }),
				rB: counter(sx(F, xb), sy(F, height(xb, t)), { r: 9, tone: 'blue' }),
				rAL: text(sx(F, RIB), 282, 'A', { size: 16, tone: 'error' }),
				rBL: text(sx(F, xb), 282, 'B', { size: 16, tone: 'blue' }),
				dArr: segment(sx(F, RIB) + 2, 312, sx(F, xb) - 2, 312, {
					width: 2,
					arrow: 'both',
					tone: 'ink'
				}),
				dL: text(sx(F, RIB + d / 2), 334, `$d$ = ${num(d)} m`, { size: 15 }),
				ph: text(400, 372, `$\\varphi = kd = 1.57 \\times ${num(d)} = ${rad}$ rad = ${deg}°`, {
					size: 19
				}),
				word: text(400, 408, word, { size: 19, tone: 'result' })
			}
		},
		metrics: METRICS
	};
}

// ── Step 7: the steel wire ──────────────────────────────────────────────────
const FW: Frame = { x: 40, y: 150, w: 360, h: 150, xmin: 0, xmax: 0.8, ymin: -0.008, ymax: 0.008 };
const KW = 15.7;

function wire(revealed: boolean): Entities {
	return {
		weq: text(220, 90, '$y = 0.004\\sin(15.7x - 3140t)$', { size: 20 }),
		wrest: segment(FW.x, sy(FW, 0), FW.x + FW.w, sy(FW, 0), {
			dashed: true,
			width: 1.5,
			tone: 'muted'
		}),
		wire: plot(
			FW,
			sample(FW, (x) => 0.004 * Math.sin(KW * x), 200),
			{ tone: 'blue', width: 3 }
		),
		wnote: text(220, 330, 'heights not to scale', { size: 15, tone: 'muted' }),
		work: panel(
			430,
			50,
			340,
			[
				'$A = 0.004$ m $= 4$ mm',
				'$\\lambda = \\frac{2\\pi}{k} = \\frac{6.28}{15.7} = 0.40$ m',
				'$f = \\frac{\\omega}{2\\pi} = \\frac{3140}{6.28} = 500$ Hz',
				'$v = \\frac{\\omega}{k} = \\frac{3140}{15.7} = 200$ m/s',
				'check: $f\\lambda = 500 \\times 0.40 = 200$ m/s'
			],
			{
				title: 'Read the equation',
				size: 16,
				lineH: 34,
				shown: revealed ? 5 : 3,
				highlight: revealed ? 3 : undefined
			}
		)
	};
}

const WIRE_METRICS = { lambda: '0.40 m', k: '15.7 rad/m', omega: '3140 rad/s', v: '?' };

const lesson: LessonInput = {
	id: 'travelling-waves',
	title: 'The wave equation: y = A sin(kx − ωt)',
	summary:
		'Every bit of a shaken rope does simple harmonic motion, a little later than its neighbour. Put that into one line of maths and you can say where every bit of the rope is at every moment.',
	level: 'intermediate',
	minutes: 10,
	version: 1,
	requires: ['simple-harmonic-motion', 'wave-speed'],
	metrics: [
		{ key: 'lambda', label: 'Wavelength λ' },
		{ key: 'k', label: 'Wave number k' },
		{ key: 'omega', label: 'Angular frequency ω' },
		{ key: 'v', label: 'Wave speed v' }
	],
	goals: [
		{
			text: 'Describe a frozen photo of a wave as $y = A\\sin kx$, with $k = 2\\pi/\\lambda$',
			step: 2
		},
		{ text: 'See that each bit of the rope does SHM with $\\omega = 2\\pi/T$', step: 3 },
		{
			text: 'Show that a shape sliding along at speed $v$ gives $y = A\\sin(kx - \\omega t)$, with $v = \\omega/k$',
			step: 4
		},
		{ text: 'Tell which way a wave travels from the sign in its equation', step: 5 },
		{ text: 'Find the phase difference between two points on a wave', step: 6 },
		{ text: 'Read $A$, $\\lambda$, $f$ and $v$ from a wave’s equation', step: 7 }
	],
	steps: [
		{
			short: 'A shaken rope',
			chapter: 'problem',
			title: 'One formula for the whole rope?',
			body: [
				'Riya ties a long rope to a gatepost and shakes her end up and down, steadily, once every 2 s. Waves roll along the rope: crests 4 m apart and 20 cm high.',
				'Each bit of rope has its own height $y$, which changes with time. Can one formula give the height of <b>every bit at every moment</b>?'
			],
			callout: {
				kind: 'concept',
				text: '$y(x, t)$ means “the height at the place $x$ along the rope, at the time $t$”. It depends on both where you look and when.'
			},
			changes: ['+ the rope and the hand', '+ crests 4 m apart', '+ the question'],
			metrics: { lambda: '?', k: '?', omega: '?', v: '?' },
			scene: {
				entities: {
					q: text(400, 60, '$y(x, t) = \\ ?$', { size: 34, tone: 'unknown' }),
					...fullRope(0),
					travel: segment(300, 112, 500, 112, { width: 3, arrow: 'end', tone: 'accent' }),
					travelL: text(400, 132, 'wave travels this way', { size: 15, tone: 'accent' }),
					info: text(400, 370, 'crests 4 m apart · one shake every 2 s · 20 cm high', {
						size: 18
					})
				}
			}
		},
		{
			short: 'Freeze it',
			chapter: 'insight',
			title: 'A photo of the wave: y = A sin kx',
			body: [
				'Take a photo of the rope. Its shape is a sine curve: $y = A\\sin kx$, with amplitude $A = 0.20$ m. A sine repeats every $2\\pi$ radians (one full turn).',
				'So one wavelength along the rope must be $2\\pi$ radians of the sine: $k\\lambda = 2\\pi$. That gives the <b>wave number</b> $k = \\frac{2\\pi}{\\lambda} = \\frac{2\\pi}{4} = 1.57$ rad/m: the radians of wave in each metre.'
			],
			callout: {
				kind: 'tip',
				text: '$k$ is not a length. A long wavelength means few radians per metre, so a small $k$. Doubling $\\lambda$ halves $k$.'
			},
			changes: ['− the question', '+ angle labels $kx$ under the rope', '+ wavelength arrow'],
			metrics: { lambda: '4 m', k: '1.57 rad/m', omega: '?', v: '?' },
			scene: {
				entities: {
					q: text(400, 60, '$y = A\\sin kx$', { size: 30 }),
					...fullRope(0),
					lam: segment(sx(F, 1) + 3, 112, sx(F, 5) - 3, 112, {
						width: 2.5,
						arrow: 'both',
						tone: 'result'
					}),
					lamL: text(sx(F, 3), 132, 'λ = 4 m', { size: 16, tone: 'result' }),
					...Object.fromEntries(
						['0', '\\frac{\\pi}{2}', '\\pi', '\\frac{3\\pi}{2}', '2\\pi'].map((s, i) => [
							`kx${i}`,
							text(sx(F, i), 356, `$${s}$`, { size: 16, tone: 'blue' })
						])
					),
					kxL: text(sx(F, 4) + 40, 356, '← $kx$ (radians)', {
						size: 16,
						tone: 'blue',
						anchor: 'start'
					})
				}
			}
		},
		{
			short: 'One bit of rope',
			chapter: 'explore',
			title: 'Each bit does simple harmonic motion',
			body: [
				'Now watch one place: the ribbon, 1 m along. Drag the time. The ribbon starts at the top, goes down and comes back up: it does the <b>simple harmonic motion</b> of the last lessons, $y = A\\cos\\omega t$, the shadow of a circle.',
				'Riya’s hand makes one shake in $T = 2$ s, and so does every bit of the rope. So $\\omega = \\frac{2\\pi}{T} = \\frac{2\\pi}{2} = 3.14$ rad/s, the same for every bit.'
			],
			callout: {
				kind: 'warn',
				text: 'The ribbon never moves along the rope. Its top speed is $A\\omega = 0.20 \\times 3.14 = 0.63$ m/s, straight up or down. The crest moves along at 2 m/s. These are two different speeds.'
			},
			changes: [
				'− angle labels and wavelength arrow',
				'+ red ribbon at 1 m',
				'+ marked crest',
				'+ time slider'
			],
			metrics: { ...METRICS, v: '?' },
			interact: {
				kind: 'slider',
				controls: [{ key: 't', label: 'Time (s)', min: 0, max: 2, step: 0.25, value: 0 }]
			},
			scene: oneBit(0).scene,
			live: (v) => ({ ...oneBit(Number(v.t)), metrics: { ...METRICS, v: '?' } })
		},
		{
			short: 'Slide the photo',
			chapter: 'derive',
			title: 'Why y = A sin(kx − ωt)',
			body: [
				'The whole shape slides along without changing. After a time $t$ it has moved a distance $vt$. The crest that was at $x = 1$ m is now where $x - vt = 1$, so we <b>put $x - vt$ in place of $x$</b>.',
				'That gives $y = A\\sin k(x - vt) = A\\sin(kx - kvt)$. And $kv = \\frac{2\\pi}{\\lambda} \\times f\\lambda = 2\\pi f$, which is $\\omega$. So the travelling wave is <b>$y = A\\sin(kx - \\omega t)$</b>, and its speed is $v = \\omega/k$.'
			],
			callout: {
				kind: 'insight',
				text: 'Units check: $\\omega/k$ has units $\\frac{\\text{rad/s}}{\\text{rad/m}} = \\text{m/s}$. And $v = \\omega/k$ is $v = f\\lambda$ in disguise: $\\frac{2\\pi f}{2\\pi/\\lambda} = f\\lambda = 0.5 \\times 4 = 2$ m/s.'
			},
			changes: [
				'− ribbon, clock and slider',
				'~ rope moves left',
				'+ ghost rope at 0 s, rope at 0.5 s',
				'+ the working'
			],
			metrics: METRICS,
			scene: { entities: slide() }
		},
		{
			short: 'Plus or minus?',
			chapter: 'predict',
			title: 'Which way does this wave go?',
			body: [
				'Here is a wave with a plus sign: $y = 0.20\\sin(1.57x + 3.14t)$. At $t = 0$ it looks exactly like Riya’s wave. Which way does it travel?'
			],
			revealBody: [
				'<b>To the left, at 2 m/s.</b> Follow a crest: it sits where $1.57x + 3.14t$ has a fixed value. As $t$ grows, $x$ must shrink to keep the total the same. So the crest moves to smaller $x$.',
				'The speed is still $\\omega/k = 2$ m/s. The sign only sets the direction: $kx - \\omega t$ goes towards $+x$, $kx + \\omega t$ towards $-x$.'
			],
			changes: [
				'− panel',
				'~ rope fills the stage',
				'+ the new equation',
				'~ (after you answer) the rope at 0.5 s and the direction'
			],
			metrics: { ...METRICS, v: '?' },
			predict: {
				question: 'The wave $y = 0.20\\sin(1.57x + 3.14t)$ travels…',
				choices: [
					{
						text: 'to the right, because plus means forwards',
						hint: 'Follow a crest. If $t$ goes up, what must $x$ do to keep $1.57x + 3.14t$ the same?'
					},
					{ text: 'to the left, at 2 m/s', correct: true },
					{
						text: 'to the right, but faster',
						hint: 'The speed is $\\omega/k$, and neither number changed. Only the sign did.'
					},
					{
						text: 'nowhere: it only moves up and down',
						hint: 'The pattern still moves: at a later time the crest is somewhere else. Find where.'
					}
				]
			},
			scene: { entities: plusSign(false) },
			live: ({ revealed }) =>
				revealed
					? { scene: { entities: plusSign(true) }, metrics: { ...METRICS, v: '2 m/s, left' } }
					: {}
		},
		{
			short: 'In step or not?',
			chapter: 'explore',
			title: 'Phase difference between two points',
			body: [
				'Two points on the same wave both do SHM, with the same $A$ and $\\omega$. But B is further along, so the wave reaches it later: B does what A did $d/v$ seconds earlier.',
				'The <b>phase difference</b> is how far apart they are in the cycle: $\\varphi = kd = \\frac{2\\pi d}{\\lambda}$. Here that is 90° for every metre. Try $d = 2$ m: half a wavelength, 180°, so B is down when A is up. At $d = 4$ m, one whole wavelength, they move <b>in step</b> again.'
			],
			callout: {
				kind: 'concept',
				text: 'Points a whole number of wavelengths apart are in phase (in step). Points half a wavelength apart, or 1½, 2½…, are in antiphase (opposite). You need this for the next lesson, when two waves meet.'
			},
			changes: [
				'~ back to the minus sign',
				'+ ribbons A and B',
				'+ phase difference readout',
				'+ distance and time sliders'
			],
			metrics: METRICS,
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'd', label: 'Distance A to B (m)', min: 0.5, max: 4, step: 0.5, value: 2 },
					{ key: 't', label: 'Time (s)', min: 0, max: 2, step: 0.25, value: 0 }
				]
			},
			scene: phase(2, 0).scene,
			live: (v) => phase(Number(v.d), Number(v.t))
		},
		{
			short: 'Read an equation',
			chapter: 'technique',
			title: 'A wave on a steel wire',
			body: [
				'A wave travels along a long, tight steel wire. Its equation is $y = 0.004\\sin(15.7x - 3140t)$, with $x$ and $y$ in metres and $t$ in seconds. Compare it with $y = A\\sin(kx - \\omega t)$: $A = 0.004$ m, $k = 15.7$ rad/m and $\\omega = 3140$ rad/s.',
				'The panel turns $k$ into the wavelength and $\\omega$ into the frequency. Now find the speed of the wave. It travels towards $+x$, because of the minus sign.'
			],
			revealBody: [
				'<b>$v = \\omega/k = 200$ m/s</b>, and $f\\lambda$ agrees. Each bit of the wire moves much more slowly: its top speed is $A\\omega = 0.004 \\times 3140 = 12.6$ m/s.'
			],
			changes: [
				'− the rope',
				'+ the wire and its equation',
				'+ the working',
				'~ (after you answer) + the speed'
			],
			metrics: WIRE_METRICS,
			interact: {
				kind: 'input',
				prompt: 'Speed of the wave, in m/s:',
				answer: 200,
				tolerance: 2,
				hints: [
					{
						values: [0.005],
						text: 'That is $k \\div \\omega$. Speed is $\\omega \\div k$: it comes out in m/s.'
					},
					{
						values: [49298],
						text: 'You multiplied $\\omega$ by $k$. Divide $\\omega$ by $k$ instead.'
					},
					{
						values: [0.4],
						text: 'That is the wavelength. Multiply it by the frequency, or work out $\\omega \\div k$.'
					},
					{ values: [500], text: 'That is the frequency. Multiply it by the wavelength, 0.40 m.' }
				],
				otherHint: 'Use $v = \\omega/k$ with $\\omega = 3140$ and $k = 15.7$.'
			},
			scene: { entities: wire(false) },
			live: ({ revealed }) =>
				revealed
					? { scene: { entities: wire(true) }, metrics: { ...WIRE_METRICS, v: '200 m/s' } }
					: {}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A photo of a wave is $y = A\\sin kx$, with <b>wave number</b> $k = 2\\pi/\\lambda$.</li><li>Each bit does SHM with <b>angular frequency</b> $\\omega = 2\\pi/T$, but never travels along.</li><li>A shape sliding at speed $v$: put $x - vt$ for $x$. So <b>$y = A\\sin(kx - \\omega t)$</b>, with $v = \\omega/k = f\\lambda$.</li><li>$kx - \\omega t$ travels towards $+x$; $kx + \\omega t$ towards $-x$.</li><li>Two points $d$ apart have a <b>phase difference</b> $\\varphi = kd = 2\\pi d/\\lambda$.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: what happens when two waves meet on the same rope? They add up, and sometimes cancel.'
			},
			changes: ['− the wire and its working', '+ the rope', '+ recap card'],
			metrics: METRICS,
			scene: {
				entities: {
					...restLine(FS),
					...rope(0, FS),
					...hand(0, FS),
					rules: panel(
						440,
						50,
						330,
						[
							'$y = A\\sin(kx - \\omega t)$',
							'$k = 2\\pi/\\lambda$, $\\omega = 2\\pi/T$',
							'$v = \\omega/k = f\\lambda$',
							'$kx + \\omega t$: travels to $-x$',
							'$\\varphi = 2\\pi d/\\lambda$'
						],
						{ title: 'Rules', size: 16, lineH: 36 }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'A wave has a wavelength of 8 m. Two points on it are 2 m apart. What is the phase difference between them?',
			choices: [
				{ text: '45°' },
				{ text: '90°', correct: true },
				{ text: '180°' },
				{ text: '360°' }
			],
			explain:
				'$\\varphi = \\dfrac{2\\pi d}{\\lambda}$: 2 m is a quarter of a wavelength, so a quarter of a cycle, 90°.'
		},
		{
			kind: 'number',
			question:
				'A wave on a rope is $y = 0.05\\sin(2x - 10t)$, with $x$ in m and $t$ in s. How fast does it travel?',
			answer: 5,
			unit: 'm/s',
			explain: '$v = \\omega / k = 10 \\div 2 = 5$ m/s, towards $+x$.'
		}
	]
};

export default lesson;
