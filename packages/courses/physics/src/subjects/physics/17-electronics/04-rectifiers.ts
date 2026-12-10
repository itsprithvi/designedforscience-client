import type { Entity, Tone } from '@dfs/engine';
import {
	axes,
	circle,
	panel,
	plot,
	point,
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
 * Storyboard: curriculum/17-electronics/04-rectifiers.md
 * No physics kit: circuits are `segment` wires with an AC source (`circle`
 * with ~), diodes (filled `polygon` triangle + bar, as in special-diodes and
 * pn-junction) and a box resistor; waves are `plot`s on shared frames.
 *
 * Model: 12 V rms transformer, peak 12√2 = 16.97 V; silicon diodes drop
 * 0.7 V (two in the bridge: 1.4 V). Half-wave out = max(0, v − 0.7), peak
 * 16.3 V; full-wave out = max(0, |v| − 1.4), peak 15.6 V. Smoothing: the
 * load draws a steady 100 mA, C discharges at I/C between top-ups (simulated
 * in 0.02 ms steps after a 20 ms warm-up). Ripple estimate I/(fC), f = 100.
 */

type Entities = Record<string, Entity>;

const VPK = 12 * Math.SQRT2;
const DROP = 0.7;
const LOAD = 0.1;
const vin = (t: number) => VPK * Math.sin((2 * Math.PI * t) / 20);
const half = (t: number) => Math.max(0, vin(t) - DROP);
const full = (t: number) => Math.max(0, Math.abs(vin(t)) - 2 * DROP);
const f1 = (v: number) => (Math.abs(v) < 0.05 ? '0.0' : v.toFixed(1));

/** Full-wave output with a smoothing capacitor (μF) feeding a 100 mA load, 0–40 ms. */
function smooth(cuf: number) {
	const dt = 0.02;
	let v = 0;
	const pts: number[] = [];
	let lo = Infinity;
	let hi = -Infinity;
	let sum = 0;
	let n = 0;
	for (let k = 0; k <= 3000; k++) {
		const t = -20 + k * dt;
		const r = full(t);
		v = cuf === 0 ? r : Math.max(r, v - ((LOAD / (cuf * 1e-6)) * dt) / 1000);
		if (t >= -1e-9) {
			if (k % 10 === 0) pts.push(t, v);
			if (t > 10) {
				lo = Math.min(lo, v);
				hi = Math.max(hi, v);
				sum += v;
				n++;
			}
		}
	}
	return { pts, lo, hi, mean: sum / n };
}
const rippleEst = (cuf: number) => (cuf === 0 ? 0 : LOAD / (100 * cuf * 1e-6));

// ── Shared pieces ──────────────────────────────────────────────────────────
/** A diode from (x1, y1) to (x2, y2), centred between them, pointing to (x2, y2). */
function diode(
	id: string,
	x1: number,
	y1: number,
	x2: number,
	y2: number,
	o: { tone?: Tone; wire?: Tone; alpha?: number; width?: number } = {}
): Entities {
	const len = Math.hypot(x2 - x1, y2 - y1);
	const ux = (x2 - x1) / len;
	const uy = (y2 - y1) / len;
	const mx = (x1 + x2) / 2;
	const my = (y1 + y2) / 2;
	const s = 13;
	const bx = mx - ux * s;
	const by = my - uy * s;
	const tx = mx + ux * s;
	const ty = my + uy * s;
	const a = o.alpha ?? 1;
	const w = o.width ?? 3;
	return {
		[`${id}w1`]: segment(x1, y1, bx, by, { width: w, tone: o.wire, alpha: a }),
		[`${id}T`]: polygon([bx - uy * s, by + ux * s, bx + uy * s, by - ux * s, tx, ty], {
			tone: o.tone ?? 'ink',
			fill: 0.85,
			alpha: a
		}),
		[`${id}B`]: segment(tx - uy * s, ty + ux * s, tx + uy * s, ty - ux * s, { width: 3, alpha: a }),
		[`${id}w2`]: segment(tx, ty, x2, y2, { width: w, tone: o.wire, alpha: a })
	};
}

function acSource(x: number, y: number, lx: number, ly: number): Entities {
	return {
		src: circle(x, y, 24, { tone: 'ink' }),
		srcS: text(x, y, '~', { size: 26 }),
		srcL: text(lx, ly, '12 V AC', { size: 15, anchor: 'start' })
	};
}

/** A load resistor standing on a vertical wire at x, centred on y. */
function loadV(x: number, y: number, label = 'load'): Entities {
	return {
		load: rect(x - 13, y - 38, 26, 76, { fill: 0, width: 2.5 }),
		loadL: text(x + 22, y, label, { size: 15, anchor: 'start' })
	};
}

// ── Graphs ─────────────────────────────────────────────────────────────────
const G: Frame = { x: 470, y: 60, w: 290, h: 290, xmin: 0, xmax: 40, ymin: -20, ymax: 20 };
const IN = sample(G, vin, 160);
const HALF = sample(G, half, 320);
const FULL = sample(G, full, 320);

function waveAxes(f: Frame, ystep = 10): Entity {
	return axes(f, { xstep: 10, ystep, xlabel: 'time (ms)', ylabel: 'voltage (V)' });
}

// ── Step 1: the charger chain ──────────────────────────────────────────────
const G1: Frame = { x: 80, y: 210, w: 270, h: 150, xmin: 0, xmax: 40, ymin: -20, ymax: 20 };
const G2: Frame = { x: 480, y: 210, w: 270, h: 150, xmin: 0, xmax: 40, ymin: -20, ymax: 20 };
function chain(): Entities {
	const box = (
		id: string,
		x: number,
		w: number,
		l1: string,
		l2: string,
		tone?: Tone
	): Entities => ({
		[id]: rect(x, 60, w, 70, { tone, fill: tone ? 0.12 : 0, width: 2 }),
		[`${id}1`]: text(x + w / 2, 84, l1, { size: 15, tone }),
		[`${id}2`]: text(x + w / 2, 108, l2, { size: 15, tone })
	});
	return {
		...box('bS', 30, 140, 'socket', '230 V AC'),
		...box('bT', 220, 150, 'transformer', '→ 12 V AC'),
		...box('bQ', 420, 140, '?', 'AC → DC', 'unknown'),
		...box('bP', 610, 160, 'phone battery', 'needs DC'),
		a1: segment(172, 95, 216, 95, { width: 2.5, arrow: 'end' }),
		a2: segment(372, 95, 416, 95, { width: 2.5, arrow: 'end' }),
		a3: segment(562, 95, 606, 95, { width: 2.5, arrow: 'end' }),
		g1: axes(G1, { xstep: 10, ystep: 10, xlabel: 'time (ms)' }),
		w1: plot(G1, sample(G1, vin, 160), { tone: 'accent', width: 2.5 }),
		g1L: text(215, 395, 'in: swings ±17 V', { size: 15, tone: 'accent' }),
		g2: axes(G2, { xstep: 10, ystep: 10, xlabel: 'time (ms)' }),
		w2: plot(G2, [0, 15, 40, 15], { tone: 'unknown', width: 2.5, dashed: true }),
		g2L: text(615, 395, 'wanted: steady, one way', { size: 15, tone: 'unknown' })
	};
}

// ── Steps 2 and 3: one diode ───────────────────────────────────────────────
const CX0 = 80;
const CX1 = 330;
const CYT = 110;
const CYB = 350;
function halfCircuit(on: boolean | null): Entities {
	const out: Entities = {
		...acSource(CX0, 230, CX0 + 34, 262),
		wa: segment(CX0, 206, CX0, CYT, { width: 3 }),
		...diode('d', CX0, CYT, CX1, CYT),
		dL: text(205, CYT - 32, on === null ? 'diode' : on ? 'diode: on' : 'diode: off', {
			size: 15,
			tone: on === null ? 'ink' : on ? 'result' : 'muted'
		}),
		wb: segment(CX1, CYT, CX1, 192, { width: 3 }),
		...loadV(CX1, 230),
		wc: segment(CX1, 268, CX1, CYB, { width: 3 }),
		wd: segment(CX1, CYB, CX0, CYB, { width: 3 }),
		we: segment(CX0, CYB, CX0, 254, { width: 3 })
	};
	out.iArr = segment(250, CYT + 24, 310, CYT + 24, {
		width: 3,
		tone: 'blue',
		arrow: 'end',
		alpha: on ? 1 : 0
	});
	return out;
}

function onePredict(revealed: boolean): Entities {
	return {
		...halfCircuit(null),
		graph: waveAxes(G),
		inW: plot(G, IN, { tone: 'muted', dashed: true, width: 2 }),
		inL: text(760, 40, 'input (dashed)', { size: 15, tone: 'muted', anchor: 'end' }),
		outW: plot(G, revealed ? HALF : [0, 0, 0.01, 0], {
			tone: 'result',
			width: 3,
			alpha: revealed ? 1 : 0
		}),
		outL: text(615, 395, revealed ? 'across the load: top halves only' : 'across the load: ?', {
			size: 15,
			tone: revealed ? 'result' : 'unknown'
		})
	};
}

function halfWave(t: number) {
	const vi = vin(t);
	const vo = half(t);
	const on = vo > 0;
	return {
		scene: {
			entities: {
				...halfCircuit(on),
				graph: waveAxes(G),
				inW: plot(G, IN, { tone: 'muted', dashed: true, width: 2 }),
				inL: text(760, 40, 'input (dashed)', { size: 15, tone: 'muted', anchor: 'end' }),
				outW: plot(
					G,
					t > 0 ? sample(G, half, Math.max(2, Math.round(t * 8)), 0, t) : [0, 0, 0.01, 0],
					{
						tone: 'result',
						width: 3
					}
				),
				inDot: point(G, t, vi, { tone: 'muted', r: 5 }),
				outDot: point(G, t, vo, { tone: 'result' }),
				outL: text(615, 395, `t = ${t} ms`, { size: 15 }),
				rIn: text(205, 395, `input ${f1(vi)} V → load ${f1(vo)} V`, { size: 16, bold: true })
			}
		},
		metrics: { vin: `${f1(vi)} V`, vout: `${f1(vo)} V`, avg: '?', ripple: '?' }
	};
}

// ── Step 4: the bridge ─────────────────────────────────────────────────────
const BT = [250, 110] as const;
const BB = [250, 350] as const;
const BL = [130, 230] as const;
const BR = [370, 230] as const;
function bridge(phase: 1 | 2) {
	const first = phase === 1;
	const on = (a: boolean) => ({
		tone: (a ? 'result' : 'ink') as Tone,
		wire: (a ? 'blue' : undefined) as Tone | undefined,
		alpha: a ? 1 : 0.35,
		width: a ? 4 : 3
	});
	const hot = (a: boolean) => ({
		width: a ? 4 : 3,
		tone: (a ? 'blue' : undefined) as Tone | undefined
	});
	const out: Entities = {
		...acSource(55, 230, 30, 80),
		top: text(30, 175, first ? '+' : '−', { size: 20, tone: first ? 'error' : 'blue' }),
		bot: text(30, 285, first ? '−' : '+', { size: 20, tone: first ? 'blue' : 'error' }),
		sT1: segment(55, 206, 55, BT[1], hot(true)),
		sT2: segment(55, BT[1], BT[0], BT[1], hot(true)),
		sB1: segment(55, 254, 55, BB[1], hot(true)),
		sB2: segment(55, BB[1], BB[0], BB[1], hot(true)),
		...diode('dLT', BL[0], BL[1], BT[0], BT[1], on(!first)),
		...diode('dTR', BT[0], BT[1], BR[0], BR[1], on(first)),
		...diode('dLB', BL[0], BL[1], BB[0], BB[1], on(first)),
		...diode('dBR', BB[0], BB[1], BR[0], BR[1], on(!first)),
		lw1: segment(BR[0], BR[1], 288, BR[1], hot(true)),
		lres: rect(212, BR[1] - 12, 76, 24, { fill: 0, width: 2.5 }),
		lw2: segment(212, BR[1], BL[0], BL[1], hot(true)),
		lL: text(250, BR[1] + 28, 'load', { size: 15 }),
		lArr: segment(285, BR[1] - 26, 215, BR[1] - 26, { width: 3, tone: 'blue', arrow: 'end' }),
		graph: waveAxes(G),
		inW: plot(G, IN, { tone: 'muted', dashed: true, width: 2 }),
		inL: text(760, 40, 'input (dashed)', { size: 15, tone: 'muted', anchor: 'end' }),
		outW: plot(G, FULL, { tone: 'result', width: 2, alpha: 0.45 }),
		outH: plot(G, sample(G, full, 80, first ? 0 : 10, first ? 10 : 20), {
			tone: 'result',
			width: 4
		}),
		outL: text(615, 395, first ? 'first half: top of supply +' : 'second half: bottom +', {
			size: 15,
			tone: 'result'
		})
	};
	return {
		scene: { entities: out },
		metrics: {
			vin: first ? '+17.0 V peak' : '−17.0 V peak',
			vout: '15.6 V peak',
			avg: '?',
			ripple: '?'
		}
	};
}

// ── Step 5: averages ───────────────────────────────────────────────────────
const H1: Frame = { x: 80, y: 45, w: 330, h: 140, xmin: 0, xmax: 40, ymin: 0, ymax: 20 };
const H2: Frame = { x: 80, y: 240, w: 330, h: 140, xmin: 0, xmax: 40, ymin: 0, ymax: 20 };
const ihalf = (t: number) => Math.max(0, vin(t));
const ifull = (t: number) => Math.abs(vin(t));
function averages(): Entities {
	const aH = VPK / Math.PI;
	const aF = (2 * VPK) / Math.PI;
	return {
		h1: axes(H1, { xstep: 10, ystep: 10 }),
		h1W: plot(H1, sample(H1, ihalf, 240), { tone: 'result', width: 2.5 }),
		h1A: plot(H1, [0, aH, 40, aH], { tone: 'blue', dashed: true, width: 2.5 }),
		h1L: text(410, 26, 'half-wave', { size: 16, anchor: 'end', tone: 'result' }),
		h1V: text(420, sy(H1, aH), `${aH.toFixed(1)} V`, { size: 15, anchor: 'start', tone: 'blue' }),
		h2: axes(H2, { xstep: 10, ystep: 10, xlabel: 'time (ms)' }),
		h2W: plot(H2, sample(H2, ifull, 240), { tone: 'result', width: 2.5 }),
		h2A: plot(H2, [0, aF, 40, aF], { tone: 'blue', dashed: true, width: 2.5 }),
		h2L: text(410, 222, 'full-wave', { size: 16, anchor: 'end', tone: 'result' }),
		h2V: text(420, sy(H2, aF), `${aF.toFixed(1)} V`, { size: 15, anchor: 'start', tone: 'blue' }),
		work: panel(
			490,
			50,
			285,
			[
				'ideal diodes, peak 17.0 V',
				'one bump: average $\\tfrac{2}{\\pi} \\times$ peak',
				'full-wave: $\\tfrac{2}{\\pi} \\times 17.0 = 10.8$ V',
				'half-wave: bump + gap',
				'$\\tfrac{1}{\\pi} \\times 17.0 = 5.4$ V'
			],
			{ title: 'Average output', size: 16, highlight: 2 }
		)
	};
}

// ── Step 6: smoothing ──────────────────────────────────────────────────────
const S: Frame = { x: 80, y: 60, w: 380, h: 290, xmin: 0, xmax: 40, ymin: 0, ymax: 20 };
const SFULL = sample(S, full, 320);
const CAPS = [0, 220, 470, 1000, 2200];
function smoothing(cuf: number) {
	const sm = smooth(cuf);
	const est = rippleEst(cuf);
	return {
		scene: {
			entities: {
				graph: waveAxes(S, 5),
				bumps: plot(S, SFULL, { tone: 'muted', dashed: true, width: 2 }),
				outW: plot(S, sm.pts, { tone: 'result', width: 3 }),
				capP: segment(560, 300, 620, 300, { width: 4 }),
				capN: segment(560, 316, 620, 316, { width: 4 }),
				capW1: segment(590, 270, 590, 300, { width: 3 }),
				capW2: segment(590, 316, 590, 346, { width: 3 }),
				capL: text(635, 308, cuf === 0 ? 'no capacitor' : `${cuf} μF`, {
					size: 16,
					anchor: 'start',
					alpha: 1
				}),
				work: panel(
					500,
					60,
					275,
					cuf === 0
						? ['no capacitor', 'load: 100 mA', 'output: bumps', 'from 0 to 15.6 V']
						: [
								`C = ${cuf} μF, load 100 mA`,
								'ripple ≈ $I \\div (fC)$',
								`$= 0.1 \\div (100 \\times ${cuf / 1e6})$`,
								`$\\approx ${est.toFixed(est < 1 ? 2 : 1)}$ V`
							],
					{ title: 'Smoothing', size: 16, highlight: 3 }
				)
			}
		},
		metrics: {
			vin: '±17.0 V',
			vout: cuf === 0 ? '0 to 15.6 V' : `${f1(sm.lo)} to ${f1(sm.hi)} V`,
			avg: `${f1(sm.mean)} V`,
			ripple: cuf === 0 ? '15.6 V' : `≈ ${est.toFixed(est < 1 ? 2 : 1)} V`
		}
	};
}

// ── Step 7: the ripple, close up ───────────────────────────────────────────
const Z: Frame = { x: 80, y: 60, w: 380, h: 290, xmin: 0, xmax: 30, ymin: 12, ymax: 17 };
function rippleScene(): Entities {
	const sm = smooth(1000);
	const pts: number[] = [];
	for (let i = 0; i < sm.pts.length; i += 2)
		if (sm.pts[i]! <= 30) pts.push(sm.pts[i]!, sm.pts[i + 1]!);
	// Lowest point between 10 and 20 ms: just before the second top-up.
	let tMin = 10;
	let vMin = Infinity;
	for (let i = 0; i < pts.length; i += 2)
		if (pts[i]! >= 10 && pts[i]! <= 20 && pts[i + 1]! < vMin) {
			vMin = pts[i + 1]!;
			tMin = pts[i]!;
		}
	const xA = sx(Z, tMin);
	return {
		graph: axes(Z, { xstep: 5, ystep: 1, xlabel: 'time (ms)', ylabel: 'voltage (V)' }),
		outW: plot(Z, pts, { tone: 'result', width: 3 }),
		top: plot(Z, [0, sm.hi, 30, sm.hi], { tone: 'muted', dashed: true, width: 1.5 }),
		rA: segment(xA, sy(Z, sm.hi), xA, sy(Z, vMin), { width: 2.5, tone: 'blue', arrow: 'both' }),
		rL: text(xA, sy(Z, vMin) + 26, `ripple ${f1(sm.hi - vMin)} V`, { size: 15, tone: 'blue' }),
		upL: text(sx(Z, 5), sy(Z, 16.3), 'top-up', { size: 15, tone: 'result' }),
		feedL: text(sx(Z, 9.5), sy(Z, 13.2), 'capacitor feeds the load', { size: 15, tone: 'muted' }),
		work: panel(
			500,
			60,
			275,
			[
				'load: $I = 0.1$ A',
				'gap: up to 10 ms = 0.01 s',
				'$Q = It = 0.001$ C',
				'$\\Delta V = Q/C = 0.001 \\div 0.001$',
				'$\\Delta V \\approx 1.0$ V'
			],
			{ title: 'C = 1000 μF', size: 16, highlight: 4 }
		)
	};
}

// ── Step 8: the whole chain ────────────────────────────────────────────────
function recapPic(): Entities {
	const m: Frame = { x: 50, y: 230, w: 300, h: 120, xmin: 0, xmax: 40, ymin: 0, ymax: 20 };
	const sm = smooth(1000);
	return {
		r1: rect(40, 60, 100, 60, { fill: 0, width: 2 }),
		r1L: text(90, 90, 'AC 17 V', { size: 15 }),
		r2: rect(170, 60, 100, 60, { tone: 'result', fill: 0.12, width: 2 }),
		r2L: text(220, 90, 'bridge', { size: 15, tone: 'result' }),
		r3: rect(300, 60, 70, 60, { tone: 'blue', fill: 0.12, width: 2 }),
		r3L: text(335, 90, 'C', { size: 15, tone: 'blue' }),
		ra1: segment(142, 90, 166, 90, { width: 2.5, arrow: 'end' }),
		ra2: segment(272, 90, 296, 90, { width: 2.5, arrow: 'end' }),
		rb: plot(m, sample(m, full, 240), { tone: 'muted', dashed: true, width: 2 }),
		rs: plot(m, sm.pts, { tone: 'result', width: 3 }),
		rbase: segment(50, 350, 350, 350, { width: 2 }),
		rL: text(200, 380, 'bumps → smoothed DC', { size: 15, tone: 'result' })
	};
}

const lesson: LessonInput = {
	id: 'rectifiers',
	title: 'Rectifiers: turning AC into DC',
	summary:
		'One diode keeps only the top halves of the mains wave; four diodes flip the bottom halves up too; a capacitor fills in the gaps. That is the inside of every charger.',
	level: 'advanced',
	minutes: 10,
	version: 1,
	requires: ['pn-junction', 'alternating-current'],
	metrics: [
		{ key: 'vin', label: 'Input' },
		{ key: 'vout', label: 'Output' },
		{ key: 'avg', label: 'Average output' },
		{ key: 'ripple', label: 'Ripple' }
	],
	goals: [
		{ text: 'Explain how one diode makes half-wave DC from AC', step: 3 },
		{ text: 'Trace the current through a bridge of four diodes', step: 4 },
		{ text: 'Find the average output of half-wave and full-wave rectifiers', step: 5 },
		{ text: 'Explain smoothing and estimate the ripple with $I/(fC)$', step: 7 }
	],
	steps: [
		{
			short: 'AC in, DC out',
			chapter: 'problem',
			title: 'A phone wants one-way current',
			body: [
				'A phone charger plugs into the 230 V mains. A transformer inside brings it down to a safer 12 V, but that is still <b>AC</b>: it swings up to +17 V and down to −17 V, 50 times a second. A phone battery needs current that always flows <b>one way</b>.',
				'<b>What can go in the “?” box to turn the swinging voltage into a one-way one?</b>'
			],
			callout: {
				kind: 'concept',
				text: 'A transformer only changes the size of an AC voltage. 12 V is the rms value; the peak is $12 \\times \\sqrt2 = 17.0$ V.'
			},
			changes: ['+ socket, transformer, ? and phone', '+ the 12 V AC wave', '+ the wanted output'],
			metrics: { vin: '±17.0 V', vout: '?', avg: '?', ripple: '?' },
			scene: { entities: chain() }
		},
		{
			short: 'One diode',
			chapter: 'predict',
			title: 'Put one diode in the way',
			body: [
				'Connect the 12 V AC to a load (the circuit you want to power) through a single diode. What voltage does the load get?'
			],
			revealBody: [
				'During each top half the diode is forward biased and passes current; during each bottom half it is reverse biased and blocks. The load gets <b>bumps</b>, all the same way, with gaps between. This is <b>half-wave rectification</b>.',
				'The current only ever flows one way, so it is DC, but it is far from steady: it comes in 50 bursts a second.'
			],
			changes: [
				'− charger chain',
				'+ AC source, diode and load',
				'~ (after you answer) the load’s voltage appears'
			],
			metrics: { vin: '±17.0 V', vout: '?', avg: '?', ripple: '?' },
			predict: {
				question: 'With one diode between the AC and the load, the load’s voltage…',
				choices: [
					{
						text: 'is a steady 17 V',
						hint: 'A diode can only pass or block. It can’t fill in the moments when the input is low.'
					},
					{ text: 'follows the top halves and is zero in between', correct: true },
					{
						text: 'is zero: AC averages to zero, so nothing gets through',
						hint: 'During each top half the diode is forward biased, so current flows then.'
					},
					{
						text: 'is the same AC wave, a little smaller',
						hint: 'During the bottom halves the diode is reverse biased and blocks.'
					}
				]
			},
			scene: { entities: onePredict(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: onePredict(true) },
							metrics: { vin: '±17.0 V', vout: '0 to 16.3 V', avg: '?', ripple: '?' }
						}
					: {}
		},
		{
			short: 'Half-wave',
			chapter: 'explore',
			title: 'Watch the diode switch',
			body: [
				'Drag the time. While the input is above about 0.7 V, the diode is on and the load gets the input minus 0.7 V. The rest of the time the diode is off and the load gets nothing.',
				'So the output peaks at $17.0 - 0.7 = 16.3$ V, and <b>half of every cycle is thrown away</b>.'
			],
			callout: {
				kind: 'tip',
				text: 'At 5 ms the input is at its peak, +17.0 V. At 15 ms it is at −17.0 V, and the diode blocks all of it.'
			},
			changes: ['+ time slider', '+ the output traced as time goes on'],
			metrics: halfWave(5).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 't', label: 'Time (ms)', min: 0, max: 40, step: 1, value: 5 }]
			},
			scene: halfWave(5).scene,
			live: (v) => halfWave(Math.max(0, Math.min(40, Math.round(Number(v.t)))))
		},
		{
			short: 'Four diodes',
			chapter: 'insight',
			title: 'A bridge of four diodes',
			body: [
				'To use the bottom halves too, arrange four diodes in a diamond, a <b>bridge</b>, with the load across the middle. Switch between the two halves of the cycle and follow the blue path.',
				'In each half, two diodes are on and two are off, and the current always crosses the load <b>the same way</b>, right to left. The bottom halves are flipped up: this is <b>full-wave rectification</b>, 100 bumps a second.'
			],
			callout: {
				kind: 'insight',
				text: 'The current passes through two diodes in each half, so the bridge loses $2 \\times 0.7 = 1.4$ V: the output peaks at $17.0 - 1.4 = 15.6$ V.'
			},
			changes: [
				'− single diode',
				'+ bridge of four diodes with the load inside',
				'+ half-cycle switch'
			],
			metrics: bridge(1).metrics,
			interact: {
				kind: 'toggle',
				key: 'half',
				label: 'Half of the cycle',
				value: '1',
				options: [
					{ value: '1', label: 'First half' },
					{ value: '2', label: 'Second half' }
				]
			},
			scene: bridge(1).scene,
			live: (v) => bridge(String(v.half) === '2' ? 2 : 1)
		},
		{
			short: 'Average output',
			chapter: 'derive',
			title: 'How much DC do you get?',
			body: [
				'Ignore the diode drops for a moment. In alternating current you found that one top half of a sine wave averages $\\tfrac{2}{\\pi}$ of its peak (207 V for the 325 V mains). Full-wave output is nothing but these bumps, so it averages $\\tfrac{2}{\\pi} \\times 17.0 = 10.8$ V.',
				'Half-wave output is the same bump followed by an equal gap, so its average is half that: $\\tfrac{1}{\\pi} \\times 17.0 = 5.4$ V. The bridge gives <b>twice the DC</b> from the same transformer.'
			],
			callout: {
				kind: 'insight',
				text: 'Real silicon diodes take a little off. The bridge loses 1.4 V nearly all the time, leaving about 9.4 V; half-wave loses 0.7 V for half the time, leaving about 5.1 V.'
			},
			changes: [
				'− bridge',
				'+ half-wave and full-wave graphs with their averages',
				'+ working panel'
			],
			metrics: { vin: '±17.0 V', vout: '15.6 V peak', avg: '9.4 V', ripple: '15.6 V' },
			scene: { entities: averages() }
		},
		{
			short: 'Smoothing',
			chapter: 'explore',
			title: 'Fill the gaps with a capacitor',
			body: [
				'Put a big <b>capacitor</b> across the bridge’s output. Near each peak it charges up; in between, while the bumps fall away, it keeps feeding the load. Drag the capacitance and watch the gaps fill in.',
				'The voltage still dips a little between top-ups. This leftover wobble is the <b>ripple</b>. A bigger capacitor holds more charge, so the ripple is smaller.'
			],
			callout: {
				kind: 'concept',
				text: 'A capacitor stores charge: $Q = CV$. You met it charging and discharging in RC circuits.'
			},
			changes: ['− averages', '+ full-wave output with a capacitor', '+ capacitance slider'],
			metrics: smoothing(0).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'c', label: 'Capacitor (μF)', min: 0, max: 2200, value: 0, snaps: CAPS }]
			},
			scene: smoothing(0).scene,
			live: (v) => {
				const c = Number(v.c);
				const near = CAPS.reduce((a, b) => (Math.abs(b - c) < Math.abs(a - c) ? b : a), 0);
				return smoothing(near);
			}
		},
		{
			short: 'The ripple',
			chapter: 'derive',
			title: 'How big is the ripple?',
			body: [
				'Between top-ups the capacitor alone feeds the load. At 100 mA for up to 10 ms (the gap between full-wave bumps), it hands out $Q = It = 0.1 \\times 0.01 = 0.001$ C. Losing that charge drops its voltage by $\\Delta V = Q/C = 0.001 \\div 0.001 = 1.0$ V.',
				'In general, <b>ripple ≈ $I/(fC)$</b>, where $f$ is the number of bumps per second: 100 for full-wave, 50 for half-wave. The graph dips a little less, about 0.9 V, because the next bump starts topping up before the 10 ms are over.'
			],
			callout: {
				kind: 'warn',
				text: 'The smoothed output sits near the <b>peak</b>, about 15 V, not near 12 V. A “12 V” transformer gives about 15 V of smoothed DC, and the capacitor must be rated for more than that.'
			},
			changes: ['− capacitance slider', '+ close-up of the ripple at 1000 μF', '+ working panel'],
			metrics: { vin: '±17.0 V', vout: '14.7 to 15.6 V', avg: '15.1 V', ripple: '≈ 1.0 V' },
			scene: { entities: rippleScene() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A <b>rectifier</b> turns AC into one-way current using diodes.</li><li><b>Half-wave</b> (one diode): only the top halves get through; the average is $\\tfrac{1}{\\pi}$ of the peak.</li><li><b>Full-wave</b> (a bridge of four diodes): both halves come out the same way, 100 bumps a second; the average is $\\tfrac{2}{\\pi}$ of the peak.</li><li>Each silicon diode in the path takes about 0.7 V.</li><li>A <b>smoothing capacitor</b> fills the gaps; the ripple is about $I/(fC)$, and the output sits near the peak.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: diodes that give out light, diodes that make electricity from sunlight, and a diode that holds a voltage steady.'
			},
			changes: ['− ripple close-up', '+ the whole chain', '+ recap card'],
			metrics: { vin: '±17.0 V', vout: '14.7 to 15.6 V', avg: '15.1 V', ripple: '≈ 1.0 V' },
			scene: {
				entities: {
					...recapPic(),
					rules: panel(
						400,
						50,
						375,
						[
							'One diode: half-wave',
							'Bridge of four: full-wave',
							'Average: $\\tfrac{1}{\\pi}$ or $\\tfrac{2}{\\pi}$ × peak',
							'Each diode in the path: −0.7 V',
							'Capacitor smooths the bumps',
							'Ripple ≈ $I/(fC)$'
						],
						{ title: 'Rules', size: 16 }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'A full-wave rectifier gives bumps with a peak of 22 V. Their average voltage, to 1 decimal place?',
			answer: 14.0,
			tolerance: 0.05,
			unit: 'V',
			explain: 'Full-wave average $= \\tfrac{2}{\\pi} \\times 22 = 14.0$ V.'
		},
		{
			kind: 'choice',
			question:
				'A full-wave bridge rectifier runs from 50 Hz mains. How many bumps a second come out?',
			choices: [{ text: '25' }, { text: '50' }, { text: '100', correct: true }, { text: '200' }],
			explain:
				'Each 50 Hz cycle has two halves, and both come out the same way: 100 bumps a second.'
		},
		{
			kind: 'number',
			question:
				'A smoothed full-wave supply (100 bumps a second) feeds 0.20 A into a load with a 1000 μF capacitor. About how big is the ripple?',
			answer: 2,
			tolerance: 0.05,
			unit: 'V',
			explain:
				'Ripple $\\approx \\frac{I}{fC} = \\frac{0.20}{100 \\times 1000 \\times 10^{-6}} = 2.0$ V.'
		}
	]
};

export default lesson;
