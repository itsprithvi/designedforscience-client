import type { Entity, Tone } from '@dfs/engine';
import {
	arc,
	axes,
	circle,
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
 * Storyboard: curriculum/13-magnetism-and-induction/10-alternating-current.md
 * No physics kit yet: a phasor is a segment arrow from the centre of a circle
 * whose radius is the peak voltage on the same scale as the graph beside it,
 * so a dashed line across from the arrow's tip meets the wave. The socket is
 * a rect with counter holes, a geyser a rect tank, a battery two plates.
 *
 * Indian mains: V₀ = 230√2 = 325.3 V, f = 50 Hz, T = 20 ms, ω = 314 rad/s;
 * the phasor turns 18° per ms. Geyser: R = 230²/2000 = 26.45 Ω, peak power
 * 4000 W, average 2000 W; I_rms = 8.70 A, I₀ = 12.3 A. Phase lag at 50 Hz:
 * φ/360° × 20 ms (90° → 5.0 ms, 120° → 6.67 ms).
 */

type Entities = Record<string, Entity>;

const V0 = 230 * Math.SQRT2;
const R = (230 * 230) / 2000;
const DEG = Math.PI / 180;
/** Phasor angle in degrees after t ms. */
const ang = (t: number) => 18 * t;
const volts = (t: number) => V0 * Math.sin(ang(t) * DEG);
const power = (t: number) => (volts(t) * volts(t)) / R;

const vfmt = (v: number) => `${Math.abs(v) < 0.5 ? 0 : Math.round(v)}`.replace('-', '−');
const ms = (t: number) => t.toFixed(1);

// ── the phasor and its wave (steps 2, 7, 8) ─────────────────────────────────
const WV: Frame = { x: 330, y: 90, w: 430, h: 280, xmin: 0, xmax: 20, ymin: -400, ymax: 400 };
const O = { x: 160, y: 230 };
const RAD = V0 * (WV.h / (WV.ymax - WV.ymin));
const tip = (deg: number): [number, number] => [
	O.x + RAD * Math.cos(deg * DEG),
	O.y - RAD * Math.sin(deg * DEG)
];
const arrow = (x1: number, y1: number, x2: number, y2: number, tone: Tone, width = 4) =>
	segment(x1, y1, x2, y2, { arrow: 'end', tone, width });

function waveAxes(): Entities {
	return {
		ax: axes(WV, { xstep: 5, ystep: 200, ylabel: 'voltage (V)' }),
		tL: text(WV.x + WV.w / 2, 396, 'time (ms)', { size: 15 }),
		ring: circle(O.x, O.y, RAD, { tone: 'muted' }),
		hub: counter(O.x, O.y, { r: 4, tone: 'ink' })
	};
}

function phasorScene(t: number) {
	const th = ang(t);
	const turned = th % 360;
	const [px, py] = tip(th);
	const v = volts(t);
	const out: Entities = {
		...waveAxes(),
		ghost: plot(WV, sample(WV, volts, 120), { tone: 'muted', width: 1.5 }),
		phL: text(O.x, 84, 'phasor: 325 V long', { size: 16, tone: 'accent' }),
		ph: arrow(O.x, O.y, px, py, 'accent', 4),
		proj: segment(px, py, sx(WV, t), sy(WV, v), { dashed: true, tone: 'muted' }),
		dot: counter(sx(WV, t), sy(WV, v), { r: 7, tone: 'accent' }),
		r1: text(O.x, 384, `t = ${ms(t)} ms: turned ${Math.round(th)}°`, { size: 16 }),
		r2: text(O.x, 410, `v = 325 sin ${Math.round(th)}° = ${vfmt(v)} V`, {
			size: 16,
			tone: 'accent'
		})
	};
	if (t > 0)
		out.wave = plot(WV, sample(WV, volts, Math.max(4, Math.round(t * 6)), 0, t), {
			tone: 'accent',
			width: 3.5
		});
	if (turned > 0.5 && turned < 359.5) {
		out.thA = arc(O.x, O.y, 28, 0, turned, { tone: 'ink' });
		out.thL = text(
			O.x + 46 * Math.cos((turned / 2) * DEG),
			O.y - 46 * Math.sin((turned / 2) * DEG),
			'θ',
			{ size: 16 }
		);
	}
	return {
		scene: { entities: out },
		metrics: { f: '50 Hz', v: `${vfmt(v)} V`, Vrms: '?', P: '—' }
	};
}

function phaseScene(phi: number) {
	const [bx, by] = tip(-phi);
	const vb = -V0 * Math.sin(phi * DEG);
	const lag = (phi / 360) * 20;
	const fb = (t: number) => V0 * Math.sin((ang(t) - phi) * DEG);
	const out: Entities = {
		...waveAxes(),
		wA: plot(WV, sample(WV, volts, 120), { tone: 'accent', width: 3.5 }),
		wB: plot(WV, sample(WV, fb, 120), { tone: 'blue', width: 3 }),
		keyA: text(100, 76, 'phasor A', { size: 16, tone: 'accent' }),
		keyB: text(220, 76, 'phasor B', { size: 16, tone: 'blue' }),
		phA: arrow(O.x, O.y, O.x + RAD, O.y, 'accent', 5),
		phB: arrow(O.x, O.y, bx, by, 'blue', 3),
		prA: segment(O.x + RAD, O.y, WV.x, O.y, { dashed: true, tone: 'muted' }),
		labA: text(O.x + RAD + 16, O.y - 16, 'A', { size: 16, tone: 'accent' }),
		labB:
			phi === 0
				? text(O.x + RAD + 16, O.y + 18, 'B', { size: 16, tone: 'blue' })
				: text(
						O.x + (RAD + 18) * Math.cos(phi * DEG),
						O.y + (RAD + 18) * Math.sin(phi * DEG),
						'B',
						{ size: 16, tone: 'blue' }
					),
		r1: text(O.x, 384, phi === 0 ? 'B in step with A' : `B lags A by ${phi}°`, {
			size: 16,
			tone: 'blue'
		}),
		r2: text(O.x, 410, `${phi}° ÷ 360° × 20 ms = ${lag.toFixed(phi % 90 === 0 ? 1 : 2)} ms`, {
			size: 15
		})
	};
	if (phi > 0) {
		out.prB = segment(bx, by, WV.x, sy(WV, vb), { dashed: true, tone: 'blue' });
		out.phiA = arc(O.x, O.y, 34, -phi, 0, { tone: 'ink' });
		out.phiL = text(
			O.x + 54 * Math.cos((phi / 2) * DEG),
			O.y + 54 * Math.sin((phi / 2) * DEG),
			`${phi}°`,
			{ size: 14 }
		);
	}
	return {
		scene: { entities: out },
		metrics: {
			f: '50 Hz',
			v: `A: 0 V, B: ${vfmt(vb)} V`,
			Vrms: '230 V',
			P: '—'
		}
	};
}

// ── step 1: the socket and the trace ────────────────────────────────────────
const W1: Frame = { x: 330, y: 90, w: 430, h: 240, xmin: 0, xmax: 40, ymin: -400, ymax: 400 };

function socket(): Entities {
	return {
		plate: rect(50, 150, 120, 140, { tone: 'muted', fill: 0.15, width: 2 }),
		hE: counter(110, 190, { r: 9, tone: 'ink' }),
		hL: counter(88, 240, { r: 7, tone: 'ink' }),
		hN: counter(132, 240, { r: 7, tone: 'ink' }),
		sockL: text(110, 316, '230 V ~ 50 Hz', { size: 17, bold: true })
	};
}

function traceScene(): Entities {
	return {
		...socket(),
		lead: polygon([170, 265, 230, 265, 230, 300, 296, 300], { open: true, width: 2.5 }),
		probe: counter(300, 300, { r: 5, tone: 'ink' }),
		ax: axes(W1, { xstep: 10, ystep: 200, ylabel: 'voltage (V)' }),
		trace: plot(W1, sample(W1, volts, 200), { tone: 'accent', width: 3 }),
		pk: plot(W1, [0, V0, 40, V0], { tone: 'muted', dashed: true, width: 2 }),
		tr: plot(W1, [0, -V0, 40, -V0], { tone: 'muted', dashed: true, width: 2 }),
		pkL: text(sx(W1, 15), sy(W1, V0) - 14, '+325 V', { size: 15, tone: 'muted' }),
		trL: text(sx(W1, 25), sy(W1, -V0) + 14, '−325 V', { size: 15, tone: 'muted' }),
		avg: text(W1.x + W1.w / 2, 378, 'average over a cycle: 0 V', { size: 17, tone: 'muted' }),
		ask: text(W1.x + W1.w / 2, 410, 'so what is the 230 V?', { size: 18, tone: 'unknown' })
	};
}

// ── step 3: AC geyser and DC geyser ─────────────────────────────────────────
function geyser(id: string, y: number): Entities {
	return {
		[id]: rect(330, y, 70, 110, { tone: 'error', fill: 0.2, width: 2 }),
		[`${id}L`]: text(365, y - 16, 'geyser', { size: 15 })
	};
}

function cable(id: string, x1: number, y: number): Entities {
	return {
		[`${id}a`]: segment(x1, y - 7, 330, y - 7, { width: 2 }),
		[`${id}b`]: segment(x1, y + 7, 330, y + 7, { width: 2 })
	};
}

function sine(x1: number, x2: number, y: number, lambda: number, amp: number) {
	const pts: number[] = [];
	for (let x = x1; x <= x2 + 0.01; x += 3)
		pts.push(x, y - amp * Math.sin(((x - x1) / lambda) * 2 * Math.PI));
	return polygon(pts, { open: true, width: 2.5, tone: 'accent' });
}

function batteryScene(revealed: boolean): Entities {
	return {
		src: circle(100, 135, 26, { tone: 'ink' }),
		srcT: text(100, 135, '~', { size: 26 }),
		srcL: text(100, 186, 'mains: 325 V peak', { size: 15 }),
		...cable('cA', 126, 135),
		wig: sine(170, 310, 98, 70, 14),
		...geyser('gA', 80),
		gAP: text(430, 135, 'heats at 2000 W', { size: 18, anchor: 'start' }),
		batA: segment(92, 305, 92, 355, { width: 2.5 }),
		batB: segment(108, 318, 108, 342, { width: 5 }),
		batL: text(100, 386, revealed ? 'DC: 230 V' : 'DC: ? V', {
			size: 17,
			tone: revealed ? 'result' : 'unknown',
			bold: revealed
		}),
		...cable('cB', 120, 330),
		...geyser('gB', 275),
		gBP: text(430, 330, revealed ? 'heats at 2000 W' : 'heats at 2000 W too?', {
			size: 18,
			anchor: 'start',
			tone: revealed ? 'result' : 'unknown'
		})
	};
}

// ── step 4: power, moment by moment ─────────────────────────────────────────
const PW: Frame = { x: 80, y: 80, w: 420, h: 260, xmin: 0, xmax: 20, ymin: 0, ymax: 4500 };
const AVG = 2000;

/** Region between the power curve and the average line from t1 to t2 ms. */
function band(t1: number, t2: number, tone: Tone) {
	const pts = sample(PW, power, 30, t1, t2);
	pts.push(t2, AVG, t1, AVG);
	return polygon(pts, { frame: PW, tone, fill: 0.25, width: 0 });
}

function powerScene(t: number) {
	const v = volts(t);
	const P = power(t);
	return {
		scene: {
			entities: {
				ax: axes(PW, { xstep: 5, ystep: 1000, ylabel: 'power (W)' }),
				tL: text(PW.x + PW.w / 2, 386, 'time (ms)', { size: 15 }),
				d0: band(0, 2.5, 'blue'),
				h1: band(2.5, 7.5, 'error'),
				d1: band(7.5, 12.5, 'blue'),
				h2: band(12.5, 17.5, 'error'),
				d2: band(17.5, 20, 'blue'),
				curve: plot(PW, sample(PW, power, 160), { tone: 'error', width: 3 }),
				avg: plot(PW, [0, AVG, 20, AVG], { tone: 'accent', dashed: true, width: 2.5 }),
				dot: counter(sx(PW, t), sy(PW, P), { r: 7, tone: 'error' }),
				work: panel(
					540,
					100,
					235,
					[
						`t = ${ms(t)} ms`,
						`$v = ${vfmt(v)}$ V`,
						`$P = v^2/R = ${Math.round(P)}$ W`,
						'average (dashed): 2000 W'
					],
					{ title: 'Geyser: 26.45 Ω', highlight: 2, size: 16 }
				)
			}
		},
		metrics: { f: '50 Hz', v: `${vfmt(v)} V`, Vrms: '?', P: `${Math.round(P)} W` }
	};
}

// ── steps 5–6: peak and rms ─────────────────────────────────────────────────
const V5: Frame = { x: 60, y: 80, w: 360, h: 280, xmin: 0, xmax: 20, ymin: -400, ymax: 400 };

function rmsScene(): Entities {
	return {
		ax: axes(V5, { xstep: 5, ystep: 200, ylabel: 'voltage (V)' }),
		tL: text(V5.x + V5.w / 2, 392, 'time (ms)', { size: 15 }),
		wave: plot(V5, sample(V5, volts, 120), { tone: 'accent', width: 3.5 }),
		pk: plot(V5, [0, V0, 20, V0], { tone: 'muted', dashed: true, width: 2 }),
		rms: plot(V5, [0, 230, 20, 230], { tone: 'result', dashed: true, width: 2.5 }),
		pkL: text(415, sy(V5, V0) - 12, 'peak 325 V', { size: 15, tone: 'muted', anchor: 'end' }),
		rmsL: text(415, sy(V5, 230) - 12, 'rms 230 V', { size: 15, tone: 'result', anchor: 'end' }),
		work: panel(
			450,
			90,
			325,
			[
				'Mean of $v$: 0',
				'Mean of $v^2$: $\\tfrac12 V_0^2$',
				'Root of that: $V_{\\text{rms}} = V_0/\\sqrt2$',
				'$325 \\div \\sqrt2 = 230$ V',
				'Same for current: $I_{\\text{rms}} = I_0/\\sqrt2$'
			],
			{ title: 'rms value', highlight: 2, size: 16 }
		)
	};
}

const I6: Frame = { x: 60, y: 80, w: 360, h: 280, xmin: 0, xmax: 20, ymin: -15, ymax: 15 };
const I0 = V0 / R;
const IRMS = 230 / R;

function peakScene(revealed: boolean) {
	return {
		scene: {
			entities: {
				ax: axes(I6, { xstep: 5, ystep: 5, ylabel: 'current (A)' }),
				tL: text(I6.x + I6.w / 2, 392, 'time (ms)', { size: 15 }),
				wave: plot(
					I6,
					sample(I6, (t) => I0 * Math.sin(ang(t) * DEG), 120),
					{
						tone: 'blue',
						width: 3.5
					}
				),
				rms: plot(I6, [0, IRMS, 20, IRMS], { tone: 'result', dashed: true, width: 2.5 }),
				rmsL: text(415, sy(I6, IRMS) - 12, 'rms 8.7 A', {
					size: 15,
					tone: 'result',
					anchor: 'end'
				}),
				...(revealed
					? { pk: plot(I6, [0, I0, 20, I0], { tone: 'muted', dashed: true, width: 2 }) }
					: {}),
				pkL: text(sx(I6, 5), sy(I6, I0) - 18, revealed ? 'peak 12.3 A' : 'peak = ?', {
					size: 16,
					tone: revealed ? 'result' : 'unknown',
					bold: revealed
				}),
				work: panel(
					450,
					120,
					325,
					revealed
						? [
								'Geyser: 8.70 A rms',
								'$I_0 = I_{\\text{rms}} \\times \\sqrt2$',
								'$I_0 = 8.70 \\times 1.414$',
								'$I_0 = 12.3$ A'
							]
						: ['Geyser: 8.70 A rms', '$I_0 = I_{\\text{rms}} \\times \\sqrt2 = ?$'],
					{ title: 'Peak current', highlight: revealed ? 3 : 1, size: 17 }
				)
			}
		},
		metrics: { f: '50 Hz', v: '—', Vrms: '230 V', P: '2000 W' }
	};
}

// ── step 8: recap ───────────────────────────────────────────────────────────
function recapScene(): Entities {
	const [px, py] = tip(45);
	return {
		ring: circle(O.x, O.y, RAD, { tone: 'muted' }),
		hub: counter(O.x, O.y, { r: 4, tone: 'ink' }),
		phL: text(O.x, 84, 'phasor: 325 V long', { size: 16, tone: 'accent' }),
		ph: arrow(O.x, O.y, px, py, 'accent', 4),
		thA: arc(O.x, O.y, 28, 0, 45, { tone: 'ink' }),
		thL: text(O.x + 52, O.y - 20, '45°', { size: 14 }),
		proj: segment(px, py, 300, py, { dashed: true, tone: 'muted' }),
		projL: text(306, py, '230 V', { size: 16, tone: 'accent', anchor: 'start' }),
		rules: panel(
			400,
			80,
			375,
			[
				'$v = V_0\\sin\\omega t$, $\\omega = 2\\pi f$',
				'Mains: 325 V peak, 50 Hz',
				'Power averages half its peak',
				'$V_{\\text{rms}} = V_0/\\sqrt2 = 230$ V',
				'Lag $\\varphi$: $\\varphi/360°$ of a cycle'
			],
			{ title: 'Rules', size: 16 }
		)
	};
}

const lesson: LessonInput = {
	id: 'alternating-current',
	title: 'Alternating current: rms values and phasors',
	summary:
		'The socket says 230 V, but the voltage swings up to 325 V and back down to −325 V fifty times a second. Find out what the 230 V really means, and how a turning arrow describes it.',
	level: 'intermediate',
	minutes: 10,
	version: 1,
	requires: ['generators', 'simple-harmonic-motion'],
	metrics: [
		{ key: 'f', label: 'Frequency' },
		{ key: 'v', label: 'Voltage now' },
		{ key: 'Vrms', label: 'rms voltage' },
		{ key: 'P', label: 'Power' }
	],
	goals: [
		{
			text: 'Describe AC by its peak, its frequency and $\\omega = 2\\pi f$, using a turning arrow (a phasor)',
			step: 2
		},
		{ text: 'Explain why a heater’s power averages half its peak power', step: 4 },
		{
			text: 'Use rms values: $V_{\\text{rms}} = V_0/\\sqrt2$ and $I_{\\text{rms}} = I_0/\\sqrt2$',
			step: 6
		},
		{ text: 'Read a phase difference from two phasors and turn it into a time', step: 7 }
	],
	steps: [
		{
			short: 'What 230 V means',
			chapter: 'problem',
			title: 'The socket says 230 V. Is it?',
			body: [
				'An electrician connects the mains, safely through a transformer, to an oscilloscope: a screen that draws voltage against time. The trace swings up to <b>+325 V</b>, down to <b>−325 V</b>, and back, 50 times a second.',
				'Its average over a cycle is zero. Its top is 325 V. Yet the label on every appliance says 230 V. <b>Which voltage is the 230 V, and why that one?</b>'
			],
			callout: {
				kind: 'concept',
				text: 'You met this wave with generators: a coil turning 50 times a second makes 50 cycles a second, 50 Hz.'
			},
			changes: ['+ socket', '+ oscilloscope trace', '+ the question'],
			metrics: { f: '50 Hz', v: '−325 to +325 V', Vrms: '?', P: '—' },
			scene: { entities: traceScene() }
		},
		{
			short: 'A turning arrow',
			chapter: 'explore',
			title: 'The wave is the shadow of a turning arrow',
			body: [
				'Draw the voltage as an arrow 325 V long that turns anticlockwise, once per cycle. Its height is the voltage now: $v = V_0 \\sin\\theta$. This turning arrow is a <b>phasor</b>, just like the ball on a circle whose shadow made simple harmonic motion.',
				'One turn takes $1/50$ s = 20 ms, so the arrow turns 18° every millisecond. Its angle is $\\theta = \\omega t$, with $\\omega = 2\\pi f = 2\\pi \\times 50 = 314$ rad/s. The mains is <b>$v = 325 \\sin(314\\,t)$ V</b>.'
			],
			callout: {
				kind: 'tip',
				text: 'Try 2.5 ms: the arrow is at 45° and the voltage is 230 V. Keep that in mind.'
			},
			changes: ['− socket', '+ phasor circle', '+ one cycle of the wave', '+ time slider'],
			metrics: phasorScene(5).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 't', label: 'Time (ms)', min: 0, max: 20, step: 0.5, value: 5 }]
			},
			scene: phasorScene(5).scene,
			live: (v) => phasorScene(Number(v.t))
		},
		{
			short: 'Your guess',
			chapter: 'predict',
			title: 'Which battery heats as much?',
			body: [
				'The geyser heats at 2000 W on the mains. Now unplug it and run it from a big bank of batteries instead. Which steady DC voltage makes it heat at exactly the same rate?'
			],
			revealBody: [
				'<b>230 V.</b> That is what the label means: 230 V AC heats a geyser, a bulb or an iron just as much as 230 V DC would. The steady voltage that heats the same is the AC’s <b>rms value</b>. The next step shows why it comes out at 230 V and not 325 V.'
			],
			changes: [
				'− phasor and wave',
				'+ AC geyser and DC geyser',
				'~ (after you answer) the DC voltage fills in'
			],
			metrics: { f: '50 Hz', v: '—', Vrms: '?', P: '2000 W' },
			predict: {
				question: 'To heat at the same 2000 W, the battery must give…',
				choices: [
					{
						text: '325 V: the peak',
						hint: 'The mains is only at 325 V for an instant each cycle. Most of the time it is lower, so a steady 325 V would heat more.'
					},
					{
						text: '0 V: AC averages to zero',
						hint: 'The voltage averages to zero, but the geyser still gets hot. Heating doesn’t care which way the current goes.'
					},
					{
						text: '207 V: the average of the ups',
						hint: 'Close, but heating goes as $v^2$, not $v$. The high parts count for more than their share.'
					},
					{ text: '230 V', correct: true }
				]
			},
			scene: { entities: batteryScene(false) },
			live: ({ revealed }) => ({
				scene: { entities: batteryScene(revealed === true) },
				metrics: { f: '50 Hz', v: '—', Vrms: revealed === true ? '230 V' : '?', P: '2000 W' }
			})
		},
		{
			short: 'Never below zero',
			chapter: 'explore',
			title: 'The geyser’s power, moment by moment',
			body: [
				'The heating power at each instant is $P = v^2/R$. When $v$ is negative, $v^2$ is still positive: the current runs the other way but heats just the same. So the power swings between 0 and <b>4000 W</b>, 100 times a second, and never goes below zero.',
				'Look at the shading: the humps above 2000 W exactly fill the dips below it. The power curve is a sine squared, and its average is <b>half its peak</b>: 2000 W.'
			],
			callout: {
				kind: 'insight',
				text: 'A steady voltage gives the same 2000 W if $V^2/R = \\tfrac12 V_0^2 / R$. That needs $V^2 = \\tfrac12 V_0^2$, so $V = V_0/\\sqrt2 = 325 \\div 1.414 = 230$ V.'
			},
			changes: ['− geysers', '+ power graph with its average', '+ time slider'],
			metrics: powerScene(5).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 't', label: 'Time (ms)', min: 0, max: 20, step: 0.5, value: 5 }]
			},
			scene: powerScene(5).scene,
			live: (v) => powerScene(Number(v.t))
		},
		{
			short: 'Root mean square',
			chapter: 'derive',
			title: 'The rule: Vrms = V₀/√2',
			body: [
				'The average of $v$ is zero, so it is useless. Instead, <b>square</b> the voltage, take the <b>mean</b> over a cycle, then take the square <b>root</b>: the <b>root mean square</b>, or rms.',
				'The mean of $v^2$ is $\\tfrac12 V_0^2$, so <b>$V_{\\text{rms}} = V_0/\\sqrt2 \\approx 0.707\\,V_0$</b>. For the mains, $325 \\div \\sqrt2 = 230$ V. The current follows the same rule: $I_{\\text{rms}} = I_0/\\sqrt2$, and the average power is $V_{\\text{rms}} I_{\\text{rms}}$, exactly as for DC.'
			],
			callout: {
				kind: 'warn',
				text: 'AC meters and rating plates give rms values, but insulation, switches and capacitors on the mains must survive the <b>peak</b>, 325 V. “230 V” never means the voltage stays below 230 V.'
			},
			changes: ['− power graph', '+ voltage with peak and rms lines', '+ the rule'],
			metrics: { f: '50 Hz', v: '—', Vrms: '230 V', P: '2000 W' },
			scene: { entities: rmsScene() }
		},
		{
			short: 'Your turn',
			chapter: 'technique',
			title: 'The geyser’s peak current',
			body: [
				'On 230 V the geyser draws 8.70 A, an rms value like every AC reading. What is the biggest current that actually flows through it, at the top of each cycle?'
			],
			revealBody: [
				'$I_0 = I_{\\text{rms}} \\times \\sqrt2 = 8.70 \\times 1.414 = 12.3$ A. Check with the peak voltage: $325 \\div 26.45 = 12.3$ A. Each cycle the current rises to 12.3 A one way, then 12.3 A the other.'
			],
			changes: ['− voltage graph', '+ current graph', '~ (after you answer) the peak fills in'],
			metrics: peakScene(false).metrics,
			interact: {
				kind: 'input',
				prompt: 'Peak current, in amperes',
				answer: 12.3,
				tolerance: 0.15,
				hints: [
					{
						values: [6.15],
						text: 'The peak is bigger than the rms value. Multiply by $\\sqrt2$, don’t divide.'
					},
					{ values: [8.7], text: '8.70 A is the rms value. The peak is $\\sqrt2$ times bigger.' },
					{ values: [17.4], text: 'Multiply by $\\sqrt2 \\approx 1.414$, not by 2.' }
				],
				otherHint: '$I_0 = 8.70 \\times \\sqrt2$.'
			},
			scene: peakScene(false).scene,
			live: ({ revealed }) => peakScene(revealed === true)
		},
		{
			short: 'Out of step',
			chapter: 'explore',
			title: 'Two phasors: a phase difference',
			body: [
				'Two AC voltages can have the same size and frequency but be <b>out of step</b>. Draw both as phasors turning together; the angle between them stays fixed. That angle is the <b>phase difference</b>, $\\varphi$.',
				'B is behind A, so it <b>lags</b> A: each of its peaks comes $\\varphi/360°$ of a cycle later. At 90°, that is a quarter of 20 ms: 5.0 ms. At 180°, B is up exactly when A is down.'
			],
			callout: {
				kind: 'insight',
				text: 'Set 120°. Power stations send out three voltages like this, 120° apart: the three phases of the supply. Each house usually gets one of them.'
			},
			changes: ['+ second phasor', '+ second wave', '+ phase slider'],
			metrics: phaseScene(90).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'phi', label: 'Phase difference (°)', min: 0, max: 180, step: 30, value: 90 }
				]
			},
			scene: phaseScene(90).scene,
			live: (v) => phaseScene(Number(v.phi))
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>AC is a wave: $v = V_0 \\sin\\omega t$, with $\\omega = 2\\pi f$. Indian mains: $V_0 = 325$ V, $f = 50$ Hz, $\\omega = 314$ rad/s.</li><li>A <b>phasor</b> is an arrow of length $V_0$ turning once per cycle; its height is the voltage now.</li><li>Heating power $v^2/R$ never goes negative, and averages half its peak.</li><li><b>rms</b> = the steady voltage that heats the same: $V_{\\text{rms}} = V_0/\\sqrt2$. 230 V is the rms value of a 325 V peak.</li><li>Two phasors at an angle $\\varphi$ are out of step by $\\varphi/360°$ of a cycle.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: put a coil and a capacitor in an AC circuit. Their phasors point in different directions, and that is how a radio tunes in one station.'
			},
			changes: ['− second phasor and waves', '+ recap card'],
			metrics: { f: '50 Hz', v: '325 V peak', Vrms: '230 V', P: '2000 W' },
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'number',
			question: 'A supply is 110 V rms. Its peak voltage, to the nearest volt?',
			answer: 156,
			tolerance: 1,
			unit: 'V',
			explain: '$V_0 = \\sqrt2 \\times V_{\\text{rms}} = 1.414 \\times 110 = 155.6 \\approx 156$ V.'
		},
		{
			kind: 'choice',
			question:
				'A heater is run from 230 V rms AC, and then from a steady 230 V DC supply. It heats…',
			choices: [
				{ text: 'faster on AC, because the peak is 325 V' },
				{ text: 'at the same rate on both', correct: true },
				{ text: 'slower on AC, because the voltage averages zero' },
				{ text: 'faster on DC, because it never switches off' }
			],
			explain: 'The rms value is defined as the steady voltage that heats at the same rate.'
		},
		{
			kind: 'number',
			question:
				'On 50 Hz mains, two phasors are 45° apart. How far out of step are the waves, in milliseconds?',
			answer: 2.5,
			tolerance: 0.01,
			unit: 'ms',
			explain:
				'One cycle is 20 ms; $45°/360° = \\tfrac18$ of a cycle, and $\\tfrac18 \\times 20 = 2.5$ ms.'
		}
	]
};

export default lesson;
