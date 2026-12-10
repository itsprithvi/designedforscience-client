import type { Entity, Tone } from '@dfs/engine';
import {
	axes,
	counter,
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
 * Storyboard: curriculum/10-thermodynamics/05-thermodynamic-processes.md
 * No physics kit yet: the pump is an open barrel polygon, a piston rect, a rod
 * and handle (segments) and ten air particles (counters, ids pt0…pt9) whose x
 * positions scale with the volume so they crowd together as the piston moves.
 * The p–V diagram is axes + plot + point on one frame; the work is a filled
 * polygon on the frame under the path (id area).
 *
 * Numbers: start 100 kPa, 2.0 L, 300 K, so pV = 200 J (1 kPa × 1 L = 1 J) and
 * nR = 0.667 J/K; for air ΔU = (5/2) nR ΔT = 1.67 J per K and γ = 1.4.
 * Isothermal to 1.0 L: 200 kPa, work 200·ln 2 = 139 J. Adiabatic to 1.0 L:
 * 100·2^1.4 = 264 kPa, 300·2^0.4 = 396 K, work (263.9 − 200) / 0.4 = 160 J.
 */

type Entities = Record<string, Entity>;

const P0 = 100; // kPa
const V0 = 2.0; // L
const T0 = 300; // K
const PV0 = P0 * V0; // 200 J
const GAMMA = 1.4;
const NR = PV0 / T0; // 0.667 J/K
const CV = 2.5 * NR; // 1.67 J per K

const isoP = (V: number) => PV0 / V;
const adiP = (V: number) => P0 * Math.pow(V0 / V, GAMMA);
const adiT = (V: number) => T0 * Math.pow(V0 / V, GAMMA - 1);
/** Work done BY the gas from 2.0 L to V (negative when squeezed). */
const isoW = (V: number) => PV0 * Math.log(V / V0);
const adiW = (V: number) => -(adiP(V) * V - PV0) / (GAMMA - 1);

const r0 = (v: number) => Math.round(v);
const fmtW = (w: number) => {
	const n = Math.round(w);
	return n === 0 ? '0 J' : `${n > 0 ? '+' : '−'}${Math.abs(n)} J`;
};
const fmtV = (V: number) => `${V.toFixed(1)} L`;

const metrics = (p: number | string, V: number | string, T: number | string, W: string) => ({
	p: typeof p === 'number' ? `${r0(p)} kPa` : p,
	V: typeof V === 'number' ? fmtV(V) : V,
	T: typeof T === 'number' ? `${r0(T)} K` : T,
	W
});

// ── The pump ────────────────────────────────────────────────────────────────
const X0 = 50; // inside of the closed end
const SCALE = 90; // scene units per litre
const BY = 150; // barrel top
const BH = 80; // barrel height
const face = (V: number) => X0 + SCALE * V;

const PARTS: [number, number][] = [
	[0.12, 0.25],
	[0.3, 0.7],
	[0.45, 0.3],
	[0.62, 0.75],
	[0.8, 0.35],
	[0.2, 0.55],
	[0.52, 0.52],
	[0.72, 0.15],
	[0.9, 0.62],
	[0.38, 0.88]
];

interface PumpOpts {
	pText?: string;
	tText?: string;
	readTone?: Tone;
	/** Particle colour. */
	tone?: Tone;
	/** Dashed piston outline at this volume. */
	ghost?: number;
	ghostLabel?: string;
	/** Heat-out arrows above the barrel. */
	heat?: boolean;
}

function pump(V: number, o: PumpOpts = {}): Entities {
	const f = face(V);
	const out: Entities = {
		brl: polygon([340, BY, X0, BY, X0, BY + BH, 340, BY + BH], {
			open: true,
			width: 4,
			tone: 'muted'
		}),
		nzl: rect(32, BY + 34, 18, 12, { tone: 'muted', fill: 0.8, width: 1.5 }),
		pst: rect(f, BY + 2, 12, BH - 4, { tone: 'accent', fill: 0.7, width: 1.5 }),
		rod: segment(f + 12, BY + BH / 2, f + 100, BY + BH / 2, { width: 5, tone: 'muted' }),
		hnd: segment(f + 100, BY + 15, f + 100, BY + BH - 15, { width: 8, tone: 'muted' }),
		pR: text(X0 + 10, 75, o.pText ?? `p = ${r0(isoP(V))} kPa`, {
			size: 20,
			anchor: 'start',
			tone: o.readTone ?? 'ink'
		}),
		tR: text(340, 75, o.tText ?? `T = ${T0} K`, {
			size: 20,
			anchor: 'end',
			tone: o.readTone ?? 'ink'
		}),
		vR: text(340, 258, `air: ${fmtV(V)}`, { size: 16, anchor: 'end', tone: 'muted' })
	};
	PARTS.forEach(([fx, fy], i) => {
		out[`pt${i}`] = counter(X0 + 9 + fx * (f - X0 - 18), BY + 12 + fy * (BH - 24), {
			r: 7,
			tone: o.tone ?? 'muted'
		});
	});
	if (o.ghost !== undefined) {
		out.gst = rect(face(o.ghost), BY + 2, 12, BH - 4, { dashed: true, tone: 'accent', fill: 0 });
		if (o.ghostLabel)
			out.gstL = text(face(o.ghost) + 6, BY - 16, o.ghostLabel, { size: 15, tone: 'accent' });
	}
	if (o.heat) {
		out.ht1 = segment(75, BY - 4, 75, BY - 40, { width: 4, arrow: 'end', tone: 'error' });
		out.ht2 = segment(110, BY - 4, 110, BY - 40, { width: 4, arrow: 'end', tone: 'error' });
		out.htL = text(125, BY - 24, 'heat out', { size: 15, anchor: 'start', tone: 'error' });
	}
	return out;
}

// ── The p–V diagram ─────────────────────────────────────────────────────────
const F: Frame = { x: 480, y: 50, w: 280, h: 300, xmin: 0, xmax: 3.5, ymin: 0, ymax: 300 };

const pvAxes = () =>
	axes(F, { xstep: 0.5, ystep: 50, xlabel: 'volume V (L)', ylabel: 'pressure p (kPa)' });

/** Filled area under y = fn between a and b (graph units). */
function areaUnder(fn: (V: number) => number, a: number, b: number, tone: Tone) {
	const lo = Math.min(a, b);
	const hi = Math.max(a, b);
	return polygon([lo, 0, ...sample(F, fn, 30, lo, hi), hi, 0], {
		frame: F,
		tone,
		fill: 0.22,
		width: 0
	});
}

const startPt = () => ({
	ptA: point(F, V0, P0, { tone: 'ink', r: 5 }),
	ptAL: text(sx(F, V0) + 12, sy(F, P0) + 20, 'A', { size: 16, anchor: 'start', tone: 'muted' })
});

// ── Step 3: slow squeeze ────────────────────────────────────────────────────
function slow(V: number) {
	const moved = V < V0 - 1e-9;
	const W = isoW(V);
	return {
		scene: {
			entities: {
				...pump(V, { heat: moved }),
				graph: pvAxes(),
				isoDash: plot(F, sample(F, isoP, 30, 1, V0), { tone: 'blue', dashed: true, width: 2 }),
				area: moved
					? areaUnder(isoP, V, V0, 'blue')
					: polygon([V0, 0, V0, P0, V0, P0, V0, 0], { frame: F, tone: 'blue', fill: 0, width: 0 }),
				isoCurve: plot(F, sample(F, isoP, 20, V0, Math.min(V, V0 - 0.001)), { tone: 'blue' }),
				now: point(F, V, isoP(V), { tone: 'blue' }),
				work: panel(
					30,
					272,
					410,
					[
						`Temperature stays ${T0} K`,
						`$pV = ${PV0}$ J stays the same`,
						`Work you do = area: ${r0(-W)} J`,
						'Heat out = work you do'
					],
					{ title: 'Slow squeeze', size: 16, lineH: 28, highlight: 2 }
				)
			}
		},
		metrics: metrics(isoP(V), V, T0, fmtW(W))
	};
}

// ── Step 4: fast squeeze ────────────────────────────────────────────────────
function fast(revealed: boolean) {
	const out: Entities = {
		...pump(1, {
			pText: revealed ? `p = ${r0(adiP(1))} kPa` : 'p = ? kPa',
			tText: revealed ? `T = ${r0(adiT(1))} K` : 'T = ? K',
			readTone: revealed ? 'result' : 'unknown',
			tone: revealed ? 'error' : 'muted'
		}),
		graph: pvAxes(),
		isoCurve: plot(F, sample(F, isoP, 30, V0, 1), { tone: 'blue', label: 'slow' }),
		...startPt(),
		fastP: panel(30, 290, 410, ['Over in a fraction of a second', 'No time for heat to leave'], {
			title: 'Fast squeeze',
			size: 16,
			lineH: 28
		})
	};
	if (revealed) {
		out.adiCurve = plot(F, sample(F, adiP, 30, V0, 1), { tone: 'error', label: 'fast' });
		out.adiPt = point(F, 1, adiP(1), { tone: 'error' });
	} else out.fastQ = text(sx(F, 1) + 10, sy(F, 262), 'fast?', { size: 20, tone: 'unknown' });
	return out;
}

// ── Step 6: four processes ──────────────────────────────────────────────────
type Proc = 'iso' | 'adi' | 'isobaric' | 'isochoric';

interface ProcInfo {
	title: string;
	fixed: string;
	Q: string;
	dU: string;
	W: string;
	end: [number, number];
	T: number;
	path: number[];
	area?: Entity;
	tone: Tone;
}

const PROCS: Record<Proc, ProcInfo> = {
	iso: {
		title: 'Isothermal (slow squeeze)',
		fixed: 'Fixed: temperature',
		Q: `$Q = ${fmtW(isoW(1))}$ (heat out)`,
		dU: '$\\Delta U = 0$',
		W: `$W = ${fmtW(isoW(1))}$`,
		end: [1, isoP(1)],
		T: T0,
		path: sample(F, isoP, 30, V0, 1),
		area: areaUnder(isoP, 1, V0, 'blue'),
		tone: 'blue'
	},
	adi: {
		title: 'Adiabatic (fast squeeze)',
		fixed: 'Fixed: no heat flows',
		Q: '$Q = 0$',
		dU: `$\\Delta U = ${fmtW(-adiW(1))}$`,
		W: `$W = ${fmtW(adiW(1))}$`,
		end: [1, adiP(1)],
		T: adiT(1),
		path: sample(F, adiP, 30, V0, 1),
		area: areaUnder(adiP, 1, V0, 'error'),
		tone: 'error'
	},
	isobaric: {
		title: 'Constant pressure (isobaric)',
		fixed: 'Fixed: pressure; heated, it expands',
		Q: `$Q = ${fmtW(CV * 150 + P0 * 1)}$ (heat in)`,
		dU: `$\\Delta U = ${fmtW(CV * 150)}$`,
		W: `$W = ${P0} \\times 1.0 = ${fmtW(P0 * 1)}$`,
		end: [3, P0],
		T: 450,
		path: [V0, P0, 3, P0],
		area: polygon([V0, 0, V0, P0, 3, P0, 3, 0], { frame: F, tone: 'accent', fill: 0.22, width: 0 }),
		tone: 'accent'
	},
	isochoric: {
		title: 'Constant volume (isochoric)',
		fixed: 'Fixed: volume; heated, locked',
		Q: `$Q = ${fmtW(CV * 150)}$ (heat in)`,
		dU: `$\\Delta U = ${fmtW(CV * 150)}$`,
		W: '$W = 0$ (no area)',
		end: [V0, 150],
		T: 450,
		path: [V0, P0, V0, 150],
		tone: 'teal'
	}
};

function processes(k: Proc) {
	const d = PROCS[k];
	const W = k === 'iso' ? isoW(1) : k === 'adi' ? adiW(1) : k === 'isobaric' ? P0 : 0;
	const out: Entities = {
		graph: pvAxes(),
		path: plot(F, d.path, { tone: d.tone }),
		end: point(F, d.end[0], d.end[1], { tone: d.tone }),
		endL: text(
			sx(F, d.end[0]) + (k === 'isobaric' ? -10 : 14),
			sy(F, d.end[1]) - 20,
			`${r0(d.T)} K`,
			{ size: 16, anchor: k === 'isobaric' ? 'end' : 'start', tone: d.tone }
		),
		...startPt(),
		proc: panel(30, 60, 410, [d.fixed, d.Q, d.dU, d.W, '$Q = \\Delta U + W$ ✓'], {
			title: d.title,
			size: 17,
			highlight: 4
		})
	};
	if (d.area) out.area = d.area;
	return {
		scene: { entities: out },
		metrics: metrics(d.end[1], d.end[0], d.T, fmtW(W))
	};
}

// ── Step 7: diesel engine ───────────────────────────────────────────────────
function diesel(): Entities {
	const barrel = (y: number, f: number, id: string, airTone: Tone, fill: number): Entities => ({
		[`${id}B`]: polygon([420, y, 40, y, 40, y + 60, 420, y + 60], {
			open: true,
			width: 4,
			tone: 'muted'
		}),
		[`${id}A`]: rect(42, y + 2, f - 42, 56, { tone: airTone, fill, width: 0 }),
		[`${id}P`]: rect(f, y + 2, 12, 56, { tone: 'accent', fill: 0.7, width: 1.5 }),
		[`${id}R`]: segment(f + 12, y + 30, 448, y + 30, { width: 5, tone: 'muted' }),
		[`${id}H`]: segment(448, y + 12, 448, y + 48, { width: 8, tone: 'muted' })
	});
	return {
		...barrel(120, 400, 'dA', 'blue', 0.2),
		...barrel(260, 58, 'dB', 'error', 0.55),
		dAL: text(230, 100, 'Start: 20 parts of air, 300 K', { size: 17 }),
		dArr: segment(230, 196, 230, 240, { width: 3, arrow: 'end', tone: 'ink' }),
		dArrL: text(248, 218, 'fast squeeze', { size: 15, anchor: 'start', tone: 'muted' }),
		nz: rect(80, 244, 12, 16, { tone: 'muted', fill: 0.8, width: 1.5 }),
		nzL: text(100, 238, 'fuel', { size: 15, anchor: 'start', tone: 'accent' }),
		sp1: segment(86, 264, 70, 284, { width: 2.5, tone: 'accent' }),
		sp2: segment(86, 264, 86, 288, { width: 2.5, tone: 'accent' }),
		sp3: segment(86, 264, 102, 284, { width: 2.5, tone: 'accent' }),
		dBL: text(230, 345, `Squeezed fast to 1 part: ${r0(T0 * Math.pow(20, 0.4))} K`, {
			size: 17,
			tone: 'error'
		}),
		dieselP: panel(
			470,
			100,
			300,
			[
				'Squeeze to $\\tfrac{1}{20}$ of the volume',
				`$T = 300 \\times 20^{0.4} = ${r0(T0 * Math.pow(20, 0.4))}$ K`,
				'about 720 °C',
				'Fuel sprayed in catches fire'
			],
			{ title: 'Diesel engine', size: 17, highlight: 3 }
		)
	};
}

const bothCurves = (): Entities => ({
	graph: pvAxes(),
	isoCurve: plot(F, sample(F, isoP, 30, V0, 1), { tone: 'blue', label: 'slow' }),
	adiCurve: plot(F, sample(F, adiP, 30, V0, 1), { tone: 'error', label: 'fast' }),
	adiPt: point(F, 1, adiP(1), { tone: 'error' }),
	...startPt()
});

const fastMetrics = metrics(adiP(1), 1, adiT(1), fmtW(adiW(1)));

const lesson: LessonInput = {
	id: 'thermodynamic-processes',
	title: 'PV diagrams: isothermal and adiabatic',
	summary:
		'Squeeze the air in a blocked bicycle pump slowly, then fast. Same squeeze, different pressure, and the fast one gets hot. A pressure–volume graph shows why.',
	level: 'intermediate',
	minutes: 10,
	version: 1,
	requires: ['first-law', 'ideal-gas-equation'],
	metrics: [
		{ key: 'p', label: 'Pressure' },
		{ key: 'V', label: 'Volume' },
		{ key: 'T', label: 'Temperature' },
		{ key: 'W', label: 'Work by gas' }
	],
	goals: [
		{
			text: 'Show that the work done by a gas is the area under its path on a p–V diagram',
			step: 2
		},
		{ text: 'Describe an isothermal squeeze: temperature fixed, heat flows out', step: 3 },
		{
			text: 'Predict and explain why a fast (adiabatic) squeeze ends hotter and at a higher pressure',
			step: 5
		},
		{
			text: 'Compare isothermal, adiabatic, constant-pressure and constant-volume processes with the first law',
			step: 6
		}
	],
	steps: [
		{
			short: 'Slow or fast',
			chapter: 'problem',
			title: 'Same squeeze, same pressure?',
			body: [
				'Block the end of a bicycle pump and trap 2.0 L of air at 100 kPa and 300 K (27 °C). Now push the piston in until the air fills only 1.0 L.',
				'Do it once slowly, and once as fast as you can. <b>Does the air end at the same pressure both times?</b> And why does the pump get warm when you pump fast?'
			],
			callout: { kind: 'concept', text: 'A litre (L) is 0.001 m³. A kilopascal (kPa) is 1000 Pa.' },
			changes: ['+ blocked pump with 2.0 L of air', '+ target: 1.0 L', '+ the question'],
			metrics: metrics(P0, V0, T0, '?'),
			scene: {
				entities: {
					...pump(V0, { ghost: 1, ghostLabel: 'push to here' }),
					q1: text(620, 140, 'Push from 2.0 L to 1.0 L', { size: 22 }),
					q2: text(620, 210, 'Slowly: ? kPa', { size: 26, tone: 'unknown' }),
					q3: text(620, 260, 'Fast: ? kPa', { size: 26, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Work is an area',
			chapter: 'derive',
			title: 'Work done by a gas is the area under its graph',
			body: [
				'Suppose the air pushes the piston out from 1.0 L to 2.0 L at a steady 100 kPa. It pushes on the piston’s area $A$ with force $F = pA$. Moving the piston a distance $d$, it does work $W = Fd = pAd$. And $Ad$ is the change in volume, so <b>$W = p\\,\\Delta V$</b>.',
				'On a graph of pressure against volume (a <b>p–V diagram</b>), $p\\,\\Delta V$ is the area of the shaded rectangle: $100\\ \\text{kPa} \\times 1.0\\ \\text{L} = 100\\ \\text{J}$.'
			],
			callout: {
				kind: 'insight',
				text: 'When the pressure changes as the volume changes, the work is still the area under the curve. Cut it into thin strips and add them up: that is what an integral does.'
			},
			changes: ['− the question', '+ p–V diagram with the work as an area', '+ W = pΔV worked out'],
			metrics: metrics(P0, V0, T0, '+100 J'),
			scene: {
				entities: {
					...pump(V0, { ghost: 1 }),
					fArr: segment(255, 135, 315, 135, { width: 3.5, arrow: 'end', tone: 'accent' }),
					fArrL: text(230, 128, '$F = pA$', { size: 16, anchor: 'end', tone: 'accent' }),
					dArr: segment(face(1), 258, face(2), 258, { width: 2, arrow: 'both', tone: 'ink' }),
					dArrL: text((face(1) + face(2)) / 2, 280, '$d$', { size: 17 }),
					graph: pvAxes(),
					area: polygon([1, 0, 1, P0, V0, P0, V0, 0], {
						frame: F,
						tone: 'accent',
						fill: 0.25,
						width: 0
					}),
					flat: plot(F, [1, P0, V0, P0], { tone: 'accent' }),
					areaL: text(sx(F, 1.5), sy(F, 50), '100 J', { size: 20, tone: 'accent' }),
					wP: panel(
						30,
						300,
						410,
						[
							'$F = pA$',
							'$W = Fd = pAd = p\\,\\Delta V$',
							'$100\\ \\text{kPa} \\times 1.0\\ \\text{L} = 100\\ \\text{J}$'
						],
						{ title: 'Work by the gas', size: 16, lineH: 28, highlight: 2 }
					)
				}
			}
		},
		{
			short: 'The slow squeeze',
			chapter: 'explore',
			title: 'Squeeze slowly: the temperature stays put',
			body: [
				'Drag the volume slider from 2.0 L to 1.0 L. Pushed slowly, the warm air has time to pass heat to the barrel and the room, so it stays at 300 K. A process at a fixed temperature is <b>isothermal</b>. Here $pV$ stays 200 J, so at 1.0 L the pressure is 200 kPa.',
				'The shaded area is the work you do on the air: 139 J at 1.0 L. The temperature does not change, so the internal energy does not change ($\\Delta U = 0$). By the first law, $Q = \\Delta U + W = 0 + (-139) = -139$ J: <b>139 J of heat flows out</b>.'
			],
			callout: {
				kind: 'tip',
				text: 'The area under $p = 200 \\div V$ from 1.0 L to 2.0 L is $200 \\ln 2 = 139$ J. The area under a $1/V$ curve needs the natural logarithm, ln.'
			},
			changes: [
				'− rectangle and panel',
				'+ isothermal curve and its area',
				'+ heat leaving the barrel',
				'+ volume slider'
			],
			metrics: slow(V0).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'V', label: 'Volume (L)', min: 1, max: 2, step: 0.1, value: 2 }]
			},
			scene: slow(V0).scene,
			live: (v) => slow(Math.min(V0, Math.max(1, Number(v.V))))
		},
		{
			short: 'The fast squeeze',
			chapter: 'predict',
			title: 'Squeeze fast: what is the pressure at 1.0 L?',
			body: [
				'Now push from 2.0 L to 1.0 L in a fraction of a second, so no heat has time to leave. What is the pressure at 1.0 L?'
			],
			revealBody: [
				'<b>More than 200 kPa: about 264 kPa.</b> With no time for heat to leave, all the work you do stays in the air as internal energy. The air warms to about 396 K (123 °C), and hotter particles hit the piston harder.',
				'A process in which no heat flows in or out is <b>adiabatic</b>. On the graph its curve is steeper than the isothermal one.'
			],
			changes: [
				'− heat arrows',
				'+ fast squeeze to 1.0 L',
				'~ (after you answer) the adiabatic curve, 264 kPa and 396 K'
			],
			metrics: metrics('?', 1, '?', '?'),
			predict: {
				question: 'Squeezed fast to 1.0 L, the pressure is…',
				choices: [
					{
						text: '200 kPa, the same as the slow squeeze: same air, same volume',
						hint: 'Boyle’s law needs a fixed temperature. In a fast squeeze, where does the work you do go?'
					},
					{ text: 'more than 200 kPa', correct: true },
					{
						text: 'less than 200 kPa: the air had less time to push back',
						hint: 'The particles hit the piston millions of times in that fraction of a second. If they gain energy, do they push harder or softer?'
					}
				]
			},
			scene: { entities: fast(false) },
			live: ({ revealed }) =>
				revealed ? { scene: { entities: fast(true) }, metrics: fastMetrics } : {}
		},
		{
			short: 'Why it heats up',
			chapter: 'derive',
			title: 'No heat out, so the work warms the air',
			body: [
				'The fast squeeze is adiabatic, so $Q = 0$ and the first law becomes $\\Delta U = -W$. The air does −160 J of work (you do 160 J on it), so its internal energy <b>rises by 160 J</b>.',
				'For air, $\\Delta U = \\tfrac52 nR\\,\\Delta T$, which for this 2.0 L of air is 1.67 J for each kelvin. So 160 J warms it by 96 K, to 396 K. Hotter air at the same volume has a higher pressure, which is why the adiabatic curve is steeper. Its rule is $pV^{\\gamma}$ = constant, with $\\gamma = 1.4$ for air: $100 \\times 2^{1.4} = 264$ kPa.'
			],
			callout: {
				kind: 'concept',
				text: 'The fast squeeze takes more work than the slow one, 160 J against 139 J: the area under the steeper curve is bigger.'
			},
			changes: [
				'− pump',
				'+ first-law working for the fast squeeze',
				'~ area under the adiabatic curve'
			],
			metrics: fastMetrics,
			scene: {
				entities: {
					...bothCurves(),
					isoCurve: plot(F, sample(F, isoP, 30, V0, 1), {
						tone: 'blue',
						dashed: true,
						width: 2,
						label: 'slow'
					}),
					area: areaUnder(adiP, 1, V0, 'error'),
					areaL: text(sx(F, 1.5), sy(F, 50), `${r0(-adiW(1))} J`, { size: 20, tone: 'error' }),
					adiWork: panel(
						30,
						60,
						410,
						[
							'No heat flows: $Q = 0$',
							'First law: $0 = \\Delta U + W$',
							`You do ${r0(-adiW(1))} J of work: $\\Delta U = +${r0(-adiW(1))}$ J`,
							`This air: ${CV.toFixed(2)} J per kelvin`,
							`$${r0(-adiW(1))} \\div ${CV.toFixed(2)} = ${r0(-adiW(1) / CV)}$ K: ${T0} K → ${r0(adiT(1))} K`,
							'Adiabatic: $pV^{1.4}$ stays the same'
						],
						{ title: 'Fast squeeze', size: 17, highlight: 5 }
					)
				}
			}
		},
		{
			short: 'Four processes',
			chapter: 'explore',
			title: 'Four ways to change a gas',
			body: [
				'Switch between the four processes. Each has one thing held fixed: the temperature, the heat (none), the pressure or the volume. In each, the first law balances: <b>$Q = \\Delta U + W$</b>.',
				'Compare the last two. Both end at 450 K, so both gain 250 J of internal energy. But the expanding gas also does 100 J of work, so it needs 350 J of heat, not 250 J.'
			],
			callout: {
				kind: 'warn',
				text: 'Isothermal does not mean no heat flows: in the slow squeeze 139 J of heat leaves. Adiabatic means no heat flows, and yet the temperature still changes: up 96 K here.'
			},
			changes: [
				'− first-law working',
				'+ four processes to switch between',
				'+ panel for each one'
			],
			metrics: processes('iso').metrics,
			interact: {
				kind: 'toggle',
				key: 'proc',
				label: 'Process',
				value: 'iso',
				options: [
					{ value: 'iso', label: 'Isothermal' },
					{ value: 'adi', label: 'Adiabatic' },
					{ value: 'isobaric', label: 'Constant p' },
					{ value: 'isochoric', label: 'Constant V' }
				]
			},
			scene: processes('iso').scene,
			live: (v) => {
				const k = String(v.proc);
				return processes(k === 'adi' || k === 'isobaric' || k === 'isochoric' ? k : 'iso');
			}
		},
		{
			short: 'Diesel engines',
			chapter: 'insight',
			title: 'An engine with no spark plug',
			body: [
				'A diesel engine uses an adiabatic squeeze instead of a spark. Its piston squeezes air to about one twentieth of its volume, so fast that little heat escapes. The air gets hotter than 700 °C.',
				'Diesel fuel sprayed into that air <b>catches fire by itself</b>. Your bicycle pump does the same thing on a small scale: every fast push warms the air, and the warm air warms the barrel.'
			],
			callout: {
				kind: 'tip',
				text: 'For an adiabatic squeeze of air, $T$ rises by a factor of (volume ratio)$^{0.4}$: twice the squeeze, $2^{0.4} = 1.32$ times the temperature in kelvin.'
			},
			changes: ['− graph and panel', '+ diesel cylinder before and after', '+ diesel numbers'],
			metrics: metrics(
				'about 6600 kPa',
				'1/20 of the start',
				T0 * Math.pow(20, 0.4),
				'below 0 (work is done on the air)'
			),
			scene: { entities: diesel() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>On a <b>p–V diagram</b>, the work done by a gas is the area under its path: $W = p\\,\\Delta V$ for a flat line.</li><li><b>Isothermal:</b> temperature fixed, $pV$ fixed, $\\Delta U = 0$, so heat out = work done on the gas.</li><li><b>Adiabatic:</b> no heat flows, so $\\Delta U = -W$: squeezed, the gas warms; $pV^{\\gamma}$ is fixed and the curve is steeper.</li><li>Constant pressure: $W = p\\,\\Delta V$. Constant volume: $W = 0$, so $Q = \\Delta U$.</li><li>Every process obeys the first law, $Q = \\Delta U + W$.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: take a gas round a loop of these processes, again and again. That is a heat engine.'
			},
			changes: ['− diesel cylinder', '+ both curves', '+ recap card'],
			metrics: fastMetrics,
			scene: {
				entities: {
					...bothCurves(),
					rules: panel(
						30,
						60,
						420,
						[
							'Work = area under the path',
							'Isothermal: $pV$ fixed, $\\Delta U = 0$',
							'Adiabatic: $Q = 0$, $\\Delta U = -W$',
							'Constant V: $W = 0$, $Q = \\Delta U$',
							'Always: $Q = \\Delta U + W$'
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
			question: 'A process is called <b>adiabatic</b> when…',
			choices: [
				{ text: 'the temperature stays fixed' },
				{ text: 'no heat flows in or out', correct: true },
				{ text: 'the pressure stays fixed' },
				{ text: 'the volume stays fixed' }
			],
			explain:
				'Adiabatic means $Q = 0$, so any work done changes the internal energy: $\\Delta U = -W$. A fixed temperature is isothermal.'
		},
		{
			kind: 'number',
			question:
				'A gas expands at a steady pressure of 200 kPa from 1.0 L to 3.0 L. How much work does it do? (1 L = $10^{-3}$ m³.)',
			answer: 400,
			unit: 'J',
			explain:
				'$W = p\\,\\Delta V = 200\\,000 \\times 0.002 = 400$ J: the area under the p–V graph.'
		}
	]
};

export default lesson;
