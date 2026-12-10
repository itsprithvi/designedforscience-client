import type { Entity } from '@dfs/engine';
import {
	axes,
	circle,
	counter,
	panel,
	plot,
	point,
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
 * Storyboard: curriculum/12-electrostatics-and-circuits/11-rc-circuits.md
 * No physics kit: the circuit is drawn from math-2d pieces as in
 * series-and-parallel (wires broken at each symbol, a box resistor, a cell as a
 * long thin + plate and a short thick − plate, here turned to sit on a
 * vertical wire). The capacitor is two horizontal plates on the right wire.
 *
 * Numbers: 6 V cell, R = 10 kΩ, C = 100 μF, RC = 1 s, start current 0.6 mA,
 * full charge 600 μC. Charging V_C = 6(1 − e^(−t/RC)); discharging V_C = 6e^(−t/RC).
 */

type Entities = Record<string, Entity>;

const EMF = 6;
const C_UF = 100;
const Q_FULL = EMF * C_UF; // 600 μC

const f2 = (n: number) => n.toFixed(2);
const f1 = (n: number) => String(Number(n.toFixed(1)));

const charge = (t: number, tau = 1) => EMF * (1 - Math.exp(-t / tau));
const discharge = (t: number, tau = 1) => EMF * Math.exp(-t / tau);

// ── Circuit ─────────────────────────────────────────────────────────────────
const CL = 80;
const CR = 380;
const CT = 110;
const CB = 340;
const CY = 225;
const XR = 230;
const PLATE = 8;

function hwire(id: string, y: number, x1: number, x2: number, gaps: [number, number][]): Entities {
	const out: Entities = {};
	let x = x1;
	gaps.forEach(([cx, h], i) => {
		out[`${id}${i}`] = segment(x, y, cx - h, y, { width: 3 });
		x = cx + h;
	});
	out[`${id}${gaps.length}`] = segment(x, y, x2, y, { width: 3 });
	return out;
}

function vwire(id: string, x: number, y1: number, y2: number, gaps: [number, number][]): Entities {
	const out: Entities = {};
	let y = y1;
	gaps.forEach(([cy, h], i) => {
		out[`${id}${i}`] = segment(x, y, x, cy - h, { width: 3 });
		y = cy + h;
	});
	out[`${id}${gaps.length}`] = segment(x, y, x, y2, { width: 3 });
	return out;
}

interface CircuitOpts {
	/** Resistance in kΩ. */
	r: number;
	/** Charge on the plates in μC. */
	q: number;
	/** Current in mA. */
	i: number;
	clock: string;
	/** Cell in the loop (charging) or taken out (discharging). */
	cell: boolean;
	/** Label the resistor "R = …" (step 5). */
	named?: boolean;
}

function circuit(o: CircuitOpts): Entities {
	const out: Entities = {
		...hwire('tw', CT, CL, CR, [[XR, 32]]),
		...hwire('bw', CB, CL, CR, [[XR, 20]]),
		...vwire('rw', CR, CT, CB, [[CY, PLATE]]),
		res: rect(XR - 32, CT - 13, 64, 26, { fill: 0, width: 2.5 }),
		resL: text(XR, CT - 30, o.named ? `R = ${o.r} kΩ` : `${o.r} kΩ`, { size: 16 }),
		capT: segment(CR - 30, CY - PLATE, CR + 30, CY - PLATE, { width: 4 }),
		capB: segment(CR - 30, CY + PLATE, CR + 30, CY + PLATE, { width: 4 }),
		capL: text(CR - 40, CY, '100 μF', { size: 16, anchor: 'end' }),
		qT: text(CR + 40, CY - 18, o.q < 0.5 ? '0 μC' : `+${Math.round(o.q)} μC`, {
			size: 15,
			anchor: 'start',
			tone: 'error'
		}),
		qB: text(CR + 40, CY + 20, o.q < 0.5 ? '0 μC' : `−${Math.round(o.q)} μC`, {
			size: 15,
			anchor: 'start',
			tone: 'blue'
		}),
		sw0: counter(XR - 20, CB, { r: 4, tone: 'ink' }),
		sw1: counter(XR + 20, CB, { r: 4, tone: 'ink' }),
		swL: segment(XR - 20, CB, XR + 20, CB - 4, { width: 3 }),
		clock: text(XR, 395, o.clock, { size: 18, bold: true })
	};
	if (o.cell) {
		Object.assign(out, vwire('lw', CL, CT, CB, [[CY, 6]]));
		out.cellP = segment(CL - 22, CY - 6, CL + 22, CY - 6, { width: 3 });
		out.cellN = segment(CL - 11, CY + 6, CL + 11, CY + 6, { width: 7 });
		out.cellL = text(50, CY, '6 V', { size: 16, anchor: 'end' });
	} else Object.assign(out, vwire('lw', CL, CT, CB, []));
	const len = (110 * o.i) / 0.6;
	const dir = o.cell ? 1 : -1;
	out.iArr = segment(XR - (dir * len) / 2, 145, XR + (dir * len) / 2, 145, {
		width: 3,
		tone: 'blue',
		arrow: 'end',
		alpha: len < 4 ? 0 : 1
	});
	out.iL = text(XR, 168, `${f2(o.i)} mA`, { size: 15, tone: 'blue' });
	return out;
}

const chargingCircuit = (t: number) =>
	circuit({
		r: 10,
		q: Q_FULL * (1 - Math.exp(-t)),
		i: 0.6 * Math.exp(-t),
		clock: `t = ${f1(t)} s`,
		cell: true
	});

// ── Graphs ──────────────────────────────────────────────────────────────────
const GV: Frame = { x: 540, y: 70, w: 220, h: 280, xmin: 0, xmax: 5, ymin: 0, ymax: 6 };
const GI: Frame = { ...GV, ymax: 0.7 };

const vAxes = () => axes(GV, { xstep: 1, ystep: 1, xlabel: 'time (s)', ylabel: 'voltage (V)' });

/** Sample fn from 0 to `to` with enough points for a smooth curve. */
const curve = (f: Frame, fn: (t: number) => number, to = 5) =>
	sample(f, fn, Math.max(4, Math.round(to * 16)), 0, Math.max(to, 0.01));

// ── Step 1: the charger ─────────────────────────────────────────────────────
function charger(): Entities {
	const out: Entities = {
		board: rect(60, 110, 200, 220, { tone: 'muted', fill: 0.15, width: 2 }),
		rocker: rect(95, 150, 40, 60, { tone: 'ink', fill: 0.3, width: 2 }),
		socket: circle(190, 250, 30, { tone: 'ink' }),
		h1: counter(180, 240, { r: 4, tone: 'ink' }),
		h2: counter(200, 240, { r: 4, tone: 'ink' }),
		h3: counter(190, 262, { r: 4, tone: 'ink' }),
		lead: segment(220, 250, 280, 230, { width: 3 }),
		chg: rect(280, 170, 100, 100, { tone: 'ink', fill: 0.08, width: 2.5 }),
		glow: circle(330, 205, 17, { tone: 'error', filled: true, alpha: 0.3 }),
		led: counter(330, 205, { r: 7, tone: 'error' }),
		cap: text(220, 370, 'switch off at the wall', { size: 17 }),
		fade: text(590, 130, 'The light fades over about 2 seconds', { size: 18 }),
		q: text(590, 330, 'Why not at once?', { size: 20, tone: 'unknown' })
	};
	const times = ['0 s', '0.5 s', '1 s', '1.5 s', '2 s'];
	times.forEach((lab, i) => {
		const x = 480 + 55 * i;
		out[`fd${i}`] = counter(x, 215, { r: 11, tone: 'error', alpha: Math.exp(-i * 0.7) });
		out[`fdL${i}`] = text(x, 250, lab, { size: 14, tone: 'muted' });
	});
	return out;
}

// ── Step 2: predict the current ─────────────────────────────────────────────
function predictCurrent(revealed: boolean): Entities {
	const out: Entities = {
		...chargingCircuit(0),
		graph: axes(GI, { xstep: 1, ystep: 0.1, xlabel: 'time (s)', ylabel: 'current (mA)' }),
		pI0: point(GI, 0, 0.6, { tone: 'blue', label: '0.6 mA', labelPos: 'ne' })
	};
	if (revealed)
		out.cI = plot(
			GI,
			curve(GI, (t) => 0.6 * Math.exp(-t)),
			{ tone: 'blue' }
		);
	else out.ask = text(660, 210, '?', { size: 30, tone: 'unknown' });
	return out;
}

// ── Step 3: watch it charge ─────────────────────────────────────────────────
function watch(t: number) {
	const vc = charge(t);
	const vr = EMF - vc;
	return {
		scene: {
			entities: {
				...chargingCircuit(t),
				graph: vAxes(),
				cC: plot(GV, curve(GV, charge, t), { tone: 'teal' }),
				cR: plot(
					GV,
					curve(GV, (x) => EMF - charge(x), t),
					{ tone: 'accent' }
				),
				pC: point(GV, t, vc, { tone: 'teal' }),
				pR: point(GV, t, vr, { tone: 'accent' }),
				keyC: text(588, 414, 'capacitor $V_C$', { size: 15, tone: 'teal' }),
				keyR: text(718, 414, 'resistor $V_R$', { size: 15, tone: 'accent' })
			}
		},
		metrics: {
			t: `${f1(t)} s`,
			Vc: `${f2(vc)} V`,
			I: `${f2(0.6 * Math.exp(-t))} mA`,
			tau: '?'
		}
	};
}

// ── Step 4: the time constant ───────────────────────────────────────────────
function timeConstant(): Entities {
	return {
		pan: panel(
			30,
			70,
			450,
			[
				'Loop rule: $6 = V_R + V_C$',
				'$I = \\dfrac{6 - V_C}{R}$: falls as $V_C$ grows',
				'$RC = 10\\,000\\ \\Omega \\times 100 \\times 10^{-6}\\ \\text{F} = 1$ s',
				'Each $RC$: the gap to 6 V × 0.37',
				'$V_C = 6\\,(1 - e^{-t/RC})$'
			],
			{ title: 'Charging', size: 17, highlight: 4 }
		),
		graph: vAxes(),
		full: segment(sx(GV, 0), sy(GV, 6), sx(GV, 5), sy(GV, 6), {
			width: 1.5,
			dashed: true,
			tone: 'muted'
		}),
		cC: plot(GV, curve(GV, charge), { tone: 'teal' }),
		p1: point(GV, 1, charge(1), { tone: 'teal', label: '3.79 V', labelPos: 'se' }),
		p2: point(GV, 2, charge(2), { tone: 'teal', label: '5.19 V', labelPos: 'se' }),
		p3: point(GV, 3, charge(3), { tone: 'teal', label: '5.70 V', labelPos: 'se' })
	};
}

// ── Step 5: change the resistor ─────────────────────────────────────────────
function changeR(r: number) {
	const tau = r / 10;
	const i = (EMF / r) * Math.exp(-1);
	return {
		scene: {
			entities: {
				...circuit({
					r,
					q: Q_FULL * (1 - Math.exp(-1)),
					i,
					clock: `t = RC = ${f1(tau)} s`,
					cell: true,
					named: true
				}),
				graph: vAxes(),
				cG: plot(GV, curve(GV, charge), { tone: 'muted', dashed: true }),
				cC: plot(
					GV,
					curve(GV, (t) => charge(t, tau)),
					{ tone: 'teal' }
				),
				pRC: point(GV, tau, charge(tau, tau), { tone: 'teal', label: 'RC', labelPos: 'se' }),
				rcL: text(650, 414, `RC = ${f1(tau)} s`, { size: 17, tone: 'teal' })
			}
		},
		metrics: {
			t: `${f1(tau)} s`,
			Vc: '3.79 V',
			I: `${f2(i)} mA`,
			tau: `${f1(tau)} s`
		}
	};
}

// ── Step 6: discharge ───────────────────────────────────────────────────────
function letGo(revealed: boolean): Entities {
	const t = revealed ? 2 : 1;
	const out: Entities = {
		...circuit({
			r: 10,
			q: Q_FULL * Math.exp(-t),
			i: 0.6 * Math.exp(-t),
			clock: `t = ${t} s`,
			cell: false
		}),
		graph: vAxes(),
		cD: plot(GV, curve(GV, discharge, revealed ? 5 : 1), { tone: 'teal' }),
		pD1: point(GV, 1, discharge(1), { tone: 'teal', label: '2.21 V', labelPos: 'ne' })
	};
	if (revealed)
		out.pD2 = point(GV, 2, discharge(2), { tone: 'result', label: '0.81 V', labelPos: 'ne' });
	else out.ask = text(sx(GV, 2), sy(GV, 1.6), '?', { size: 28, tone: 'unknown' });
	return out;
}

// ── Step 7: half-life ───────────────────────────────────────────────────────
const HALF = Math.LN2;

function halfLife(): Entities {
	return {
		pan: panel(
			30,
			70,
			450,
			[
				'$V_C = 6\\,e^{-t/RC}$',
				'Half-life: $t_{1/2} = RC \\ln 2 = 0.69\\,RC$',
				'Here: $t_{1/2} = 0.69$ s',
				'6 V → 3 V → 1.5 V → 0.75 V',
				'After $5RC$: less than 1% left'
			],
			{ title: 'Discharging', size: 17, highlight: 4 }
		),
		graph: vAxes(),
		cD: plot(GV, curve(GV, discharge), { tone: 'teal' }),
		h1: point(GV, HALF, 3, { tone: 'teal', guides: true, label: '3 V', labelPos: 'ne' }),
		h2: point(GV, 2 * HALF, 1.5, { tone: 'teal', guides: true, label: '1.5 V', labelPos: 'ne' }),
		h3: point(GV, 3 * HALF, 0.75, { tone: 'teal', guides: true, label: '0.75 V', labelPos: 'ne' })
	};
}

// ── Step 8: recap ───────────────────────────────────────────────────────────
function recap(): Entities {
	return {
		pan: panel(
			30,
			50,
			450,
			[
				'Fast at first, then slower and slower',
				'Time constant $RC$: bigger $R$ or $C$, slower',
				'Charging: $V_C = \\varepsilon\\,(1 - e^{-t/RC})$',
				'Discharging: $V_C = V_0\\,e^{-t/RC}$',
				'Half-life $0.69\\,RC$; done after about $5RC$'
			],
			{ title: 'Rules', size: 17 }
		),
		graph: vAxes(),
		cC: plot(GV, curve(GV, charge), { tone: 'teal' }),
		cD: plot(GV, curve(GV, discharge), { tone: 'teal', dashed: true }),
		p1: point(GV, 1, charge(1), { tone: 'teal', label: '3.79 V', labelPos: 'se' }),
		pD1: point(GV, 1, discharge(1), { tone: 'teal', label: '2.21 V', labelPos: 'ne' }),
		keyC: text(562, 414, 'charging', { size: 15, tone: 'teal' }),
		keyR: text(700, 414, 'emptying (dashed)', { size: 15, tone: 'teal' })
	};
}

const lesson: LessonInput = {
	id: 'rc-circuits',
	title: 'Charging and discharging a capacitor',
	summary:
		'Switch a phone charger off at the wall and its little light fades instead of going out at once. A capacitor is emptying through a resistor, and one number, RC, says how fast.',
	level: 'intermediate',
	minutes: 10,
	version: 1,
	requires: ['capacitors', 'kirchhoffs-laws'],
	metrics: [
		{ key: 't', label: 'Time t' },
		{ key: 'Vc', label: 'Capacitor voltage' },
		{ key: 'I', label: 'Current' },
		{ key: 'tau', label: 'Time constant RC' }
	],
	goals: [
		{
			text: 'Predict that the charging current starts big and dies away, fast at first and then slowly',
			step: 2
		},
		{
			text: 'Explore how the capacitor’s voltage and the resistor’s voltage share the supply as the capacitor charges',
			step: 3
		},
		{
			text: 'Use the time constant $RC$ and $V_C = \\varepsilon\\,(1 - e^{-t/RC})$ for charging',
			step: 4
		},
		{
			text: 'Explain why a bigger resistor or a bigger capacitor makes the change slower',
			step: 5
		},
		{
			text: 'Use $V_C = V_0\\,e^{-t/RC}$ and the half-life $0.69\\,RC$ for discharging',
			step: 7
		}
	],
	steps: [
		{
			short: 'A fading light',
			chapter: 'problem',
			title: 'Why does the light fade instead of going out?',
			body: [
				'Switch off a phone charger at the wall and watch its little light. It doesn’t go out at once: it <b>fades away over a second or two</b>.',
				'The wall switch cut the supply instantly. So what keeps the light going, and why does it fade gradually instead of stopping all at once?'
			],
			callout: {
				kind: 'concept',
				text: 'You met capacitors earlier in this module: two plates that store $+Q$ and $-Q$, with $Q = CV$. This lesson asks how long filling and emptying them takes.'
			},
			changes: [
				'+ switchboard and charger with its light',
				'+ the light fading over 2 s',
				'+ the question'
			],
			metrics: { t: '?', Vc: '?', I: '?', tau: '?' },
			scene: { entities: charger() }
		},
		{
			short: 'Fill it up',
			chapter: 'predict',
			title: 'How does the charging current change?',
			body: [
				'A 6 V cell charges an empty 100 μF capacitor through a 10 kΩ resistor. At the moment the switch closes, the capacitor is empty, so all 6 V is across the resistor: the current is $6 \\div 10\\,000 = 0.6$ mA.',
				'What happens to the current as the capacitor fills?'
			],
			revealBody: [
				'<b>It falls fast at first, then more and more slowly</b>, dying away towards zero. The fuller the capacitor, the harder it pushes back, so the less current flows.'
			],
			changes: [
				'− switchboard and charger',
				'+ 6 V cell, 10 kΩ, 100 μF and switch',
				'+ graph of current against time',
				'~ (after you answer) the current curve'
			],
			metrics: { t: '0 s', Vc: '0 V', I: '0.6 mA', tau: '?' },
			predict: {
				question: 'As the capacitor fills, the current…',
				choices: [
					{
						text: 'stays at 0.6 mA until the capacitor is full, then stops',
						hint: 'As charge builds up, the capacitor’s own voltage pushes back against the cell. What does that do to the voltage left for the resistor?'
					},
					{ text: 'falls fast at first, then more and more slowly', correct: true },
					{
						text: 'grows, because more charge is moving onto the plates',
						hint: 'The plates fill up, but the push driving charge onto them gets weaker. Current is how fast charge arrives, not how much has arrived.'
					}
				]
			},
			scene: { entities: predictCurrent(false) },
			live: ({ revealed }) => (revealed ? { scene: { entities: predictCurrent(true) } } : {})
		},
		{
			short: 'Watch it charge',
			chapter: 'explore',
			title: 'The cell’s 6 V is shared, and the share shifts',
			body: [
				'Drag the slider to run time forward. By the loop rule, the capacitor’s voltage and the resistor’s voltage always add up to the cell’s 6 V: $V_C + V_R = 6$ V.',
				'At first the capacitor has no charge, so the resistor gets all 6 V and the current is big. As charge piles up, $V_C$ grows, <b>less is left for the resistor</b>, and the current $I = V_R / R$ shrinks. So the filling slows down, and $V_C$ creeps up towards 6 V without ever quite reaching it.'
			],
			callout: {
				kind: 'tip',
				text: 'The resistor’s curve is the current’s curve: $V_R = I \\times 10$ kΩ, so 6 V on it means 0.6 mA.'
			},
			changes: ['− the “?”', '~ graph now shows voltages', '+ time slider'],
			metrics: watch(1).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 't', label: 'Time (s)', min: 0, max: 5, step: 0.1, value: 1 }]
			},
			scene: watch(1).scene,
			live: (v) => watch(Math.round(Number(v.t) * 10) / 10)
		},
		{
			short: 'The time constant',
			chapter: 'derive',
			title: 'Every $RC$ seconds, the gap shrinks to 37%',
			body: [
				'The current is always proportional to the gap between $V_C$ and 6 V. So in each stretch of time the gap shrinks by the <b>same fraction</b>. The time for the gap to shrink to 37% of what it was is the <b>time constant</b>, $RC$: here $10\\,000\\ \\Omega \\times 100\\ \\mu\\text{F} = 1$ s.',
				'After 1 s the gap is 2.21 V, so $V_C = 3.79$ V (63% full). After 2 s the gap is 37% of that, 0.81 V, so $V_C = 5.19$ V. Shrinking by the same fraction again and again is what the exponential $e^{-t/RC}$ describes: $V_C = 6\\,(1 - e^{-t/RC})$.'
			],
			callout: {
				kind: 'warn',
				text: '$RC$ is not the time to fill up. After one $RC$ the capacitor is only 63% full. It takes about $5RC$, here 5 s, to reach 99%.'
			},
			changes: [
				'− circuit and slider',
				'+ panel: the time constant',
				'~ graph: full charging curve with points at 1, 2 and 3 s'
			],
			metrics: { t: '1 s', Vc: '3.79 V', I: '0.22 mA', tau: '1 s' },
			scene: { entities: timeConstant() }
		},
		{
			short: 'Change the resistor',
			chapter: 'explore',
			title: 'Bigger $R$ or bigger $C$: slower',
			body: [
				'Drag the slider to change the resistor. A bigger resistor lets less current through, so the same 600 μC takes longer to arrive: $RC$ grows and the curve stretches out. A smaller resistor squashes it.',
				'A bigger capacitor would slow things down too, because it needs more charge to reach the same voltage. Whatever $R$ and $C$ are, at $t = RC$ the capacitor is always <b>63% full</b>.'
			],
			callout: {
				kind: 'tip',
				text: 'Units check: $\\Omega \\times \\text{F} = \\dfrac{\\text{V}}{\\text{A}} \\times \\dfrac{\\text{C}}{\\text{V}} = \\dfrac{\\text{C}}{\\text{A}} = \\text{s}$. A resistance times a capacitance really is a time.'
			},
			changes: [
				'− panel',
				'+ circuit with a resistor slider',
				'~ graph: curve for the chosen R, with the 10 kΩ curve as a ghost'
			],
			metrics: changeR(10).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'r', label: 'Resistor (kΩ)', min: 5, max: 30, step: 5, value: 10 }]
			},
			scene: changeR(10).scene,
			live: (v) => changeR(Math.round(Number(v.r) / 5) * 5 || 5)
		},
		{
			short: 'Let it go',
			chapter: 'predict',
			title: 'Emptying: what is left after 2 seconds?',
			body: [
				'Now take the cell out and join the wire, so the full capacitor (6 V, 600 μC) pushes its charge back round through the 10 kΩ resistor. After 1 s its voltage has fallen from 6 V to 2.21 V.',
				'What will it be after 2 s?'
			],
			revealBody: [
				'<b>0.81 V.</b> In the second second it keeps the same fraction that it kept in the first, 2.21 out of 6: $2.21 \\times \\dfrac{2.21}{6} = 0.81$ V. The emptying slows down as the voltage, and so the current, gets smaller.'
			],
			changes: [
				'− cell (wire joined)',
				'~ current reverses',
				'~ graph: V_C falling from 6 V',
				'~ (after you answer) the curve runs on to 5 s'
			],
			metrics: { t: '1 s', Vc: '2.21 V', I: '0.22 mA', tau: '1 s' },
			predict: {
				question: 'After 2 s, the capacitor’s voltage is…',
				choices: [
					{
						text: '0 V: it loses the same 3.79 V every second, so it is empty',
						hint: 'It loses voltage fast only while the voltage is big. At 2.21 V the current is much smaller than at 6 V, so it empties more slowly.'
					},
					{ text: '0.81 V: it keeps the same fraction every second', correct: true },
					{
						text: '1.1 V: half of 2.21 V',
						hint: 'Not half: in each second it keeps the same fraction it kept in the first second, 2.21 out of 6.'
					}
				]
			},
			scene: { entities: letGo(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: letGo(true) },
							metrics: { t: '2 s', Vc: '0.81 V', I: '0.08 mA', tau: '1 s' }
						}
					: {}
		},
		{
			short: 'Half-life',
			chapter: 'insight',
			title: 'It halves every 0.69 seconds',
			body: [
				'Emptying follows $V_C = 6\\,e^{-t/RC}$. Because it keeps the same fraction in equal times, it also <b>halves in equal times</b>: every $0.69\\,RC$, here every 0.69 s. After about $5RC$ less than 1% is left.',
				'That is the charger’s fading light. When the wall switch goes off, a capacitor inside keeps the light running and empties through it. The light fades quickly at first, then lingers, dimmer and dimmer, as the capacitor drains.'
			],
			callout: {
				kind: 'insight',
				text: 'Engineers pick $R$ and $C$ to set a delay: a car’s intermittent wipers, a camera flash getting ready, a pacemaker’s beat. Change $RC$ and you change the time.'
			},
			changes: ['− circuit', '+ panel: discharging and half-life', '~ graph: halving points'],
			metrics: { t: '0.69 s', Vc: '3 V', I: '0.3 mA', tau: '1 s' },
			scene: { entities: halfLife() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Through a resistor, a capacitor charges and discharges <b>fast at first, then more and more slowly</b>.</li><li>The <b>time constant</b> $RC$ (in seconds) sets the pace: bigger $R$ or bigger $C$, slower.</li><li>Charging: $V_C = \\varepsilon\\,(1 - e^{-t/RC})$. After $RC$ it is 63% full.</li><li>Discharging: $V_C = V_0\\,e^{-t/RC}$. After $RC$, 37% is left; it halves every $0.69\\,RC$.</li><li>After about $5RC$ the change is more than 99% done.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: magnetism. A moving charge feels a force in a magnetic field, and that force never speeds it up.'
			},
			changes: ['− discharging panel', '+ both curves and the rules'],
			metrics: { t: '1 s', Vc: '3.79 V', I: '0.22 mA', tau: '1 s' },
			scene: { entities: recap() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'A full capacitor empties through a resistor. After one time constant, $RC$, its voltage is…',
			choices: [
				{ text: '0, it is empty' },
				{ text: '50% of the start' },
				{ text: 'about 37% of the start', correct: true },
				{ text: 'about 63% of the start' }
			],
			explain:
				'Discharging follows $V = V_0 e^{-t/RC}$, and $e^{-1} \\approx 0.37$. (63% is how full a <i>charging</i> capacitor is after $RC$.)'
		},
		{
			kind: 'number',
			question: 'A 100 μF capacitor charges through a 20 kΩ resistor. What is the time constant?',
			answer: 2,
			tolerance: 0.01,
			unit: 's',
			explain: '$RC = 20\\,000\\ \\Omega \\times 100 \\times 10^{-6}\\ \\text{F} = 2$ s.'
		}
	]
};

export default lesson;
