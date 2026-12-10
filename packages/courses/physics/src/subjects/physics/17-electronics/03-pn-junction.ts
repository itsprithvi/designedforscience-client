import type { Entity, Tone } from '@dfs/engine';
import {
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
 * Storyboard: curriculum/17-electronics/03-pn-junction.md
 * No physics kit: the junction is a slab of `rect`s with fixed ions
 * (`counter`s marked − and +), holes (dashed `circle`s) and free electrons
 * (`counter`s); the potential hill is a `plot`; circuits are `segment` wires
 * with a cell, a bulb and a diode drawn as in special-diodes.
 *
 * Model: 1 dopant per million on both sides (5.0e22 m⁻³), built-in barrier
 * 0.7 V (the textbook value for silicon). Depletion width
 * W = √(2ε(0.7 − V)(2/N)/e) = 0.19 μm at V = 0. Diode current
 * I = I_s(e^{V/0.0259} − 1) with I_s chosen so I = 10 mA at 0.7 V
 * (I_s = 1.8e-14 A): 0.60 V → 0.21 mA, 0.65 V → 1.45 mA, ×10 per 0.06 V.
 */

type Entities = Record<string, Entity>;

const V0 = 0.7;
const VT = 0.0259;
const IS = 10e-3 / Math.exp(V0 / VT);
/** Diode current in mA. */
const amps = (v: number) => IS * (Math.exp(v / VT) - 1) * 1e3;
const widthUm = (v: number) => 0.19 * Math.sqrt((V0 - v) / V0);
/** Half-width of the depletion layer on the stage (120 at no bias). */
const halfPx = (v: number) => 120 * Math.sqrt((V0 - v) / V0);

function mA(v: number) {
	if (v <= 0) return v === 0 ? '0 mA' : '≈ 0 mA';
	const i = amps(v);
	if (i < 0.001) return '< 0.001 mA';
	return `${Number(i.toPrecision(2))} mA`;
}
const f1 = (v: number) => (Math.abs(v) < 0.05 ? '0' : v.toFixed(1));

// ── The slab ───────────────────────────────────────────────────────────────
const SX0 = 100;
const SX1 = 700;
const JX = 400;
const SY0 = 90;
const SY1 = 210;
const SITE_ROWS = [114, 150, 186];
const P_COLS = [130, 190, 250, 310, 370];
const N_COLS = [430, 490, 550, 610, 670];

interface SlabOpts {
	/** Carriers within this distance of the junction are gone. */
	half: number;
	/** Electrons that have just crossed slide onto the holes they fill. */
	crossing?: boolean;
}

function slab(o: SlabOpts): Entities {
	const out: Entities = {
		pS: rect(SX0, SY0, JX - SX0, SY1 - SY0, { tone: 'blue', fill: 0.12 }),
		nS: rect(JX, SY0, SX1 - JX, SY1 - SY0, { tone: 'error', fill: 0.12 }),
		pL: text(250, 68, 'p-type', { size: 18, tone: 'blue' }),
		nL: text(550, 68, 'n-type', { size: 18, tone: 'error' }),
		dep: rect(JX - o.half, SY0, 2 * o.half, SY1 - SY0, {
			tone: 'unknown',
			fill: 0.08,
			dashed: true,
			alpha: o.half > 1 ? 1 : 0
		})
	};
	SITE_ROWS.forEach((y, r) => {
		P_COLS.forEach((x, c) => {
			const gone = JX - x < o.half;
			out[`pi${r}${c}`] = counter(x - 13, y, { r: 14, tone: 'blue', text: '−' });
			out[`ph${r}${c}`] = circle(x + 15, y, 7, {
				tone: 'result',
				dashed: true,
				alpha: gone ? 0 : 1
			});
		});
		N_COLS.forEach((x, c) => {
			const gone = x - JX < o.half;
			// An electron that crossed ends on the hole it filled (mirror column on the p side).
			const mirror = P_COLS[P_COLS.length - 1 - c]! + 15;
			out[`ni${r}${c}`] = counter(x - 13, y, { r: 14, tone: 'error', text: '+' });
			out[`ne${r}${c}`] = counter(gone && o.crossing ? mirror : x + 15, y, {
				r: 7,
				tone: 'accent',
				opacity: gone ? 0 : 1
			});
		});
	});
	return out;
}

// ── Step 2: carriers cross ─────────────────────────────────────────────────
const JOIN_NOTES = [
	'Just joined: electrons and holes wander across.',
	'Electrons cross and fill holes: both vanish.',
	'Left behind: fixed ions, and no free carriers.'
];
function joining(t: number) {
	return {
		scene: {
			entities: {
				...slab({ half: 60 * t, crossing: true }),
				lgP: text(250, 240, 'holes (dashed), fixed − ions', { size: 15, tone: 'blue' }),
				lgN: text(550, 240, 'free electrons, fixed + ions', { size: 15, tone: 'error' }),
				depL: text(400, 290, t > 0 ? 'depletion layer: no free carriers' : '', {
					size: 17,
					tone: 'unknown'
				}),
				note: text(400, 340, JOIN_NOTES[t]!, { size: 18 })
			}
		},
		metrics: { barrier: '?', width: '?', current: '0 mA' }
	};
}

// ── Steps 3 and 5: the potential hill ──────────────────────────────────────
const PF: Frame = {
	x: SX0,
	y: 280,
	w: SX1 - SX0,
	h: 110,
	xmin: -300,
	xmax: 300,
	ymin: 0,
	ymax: 2.8
};
function hill(height: number, a: number) {
	const f = (x: number) => {
		if (x <= -a) return 0;
		if (x >= a) return height;
		if (x <= 0) return (height / 2) * ((x + a) / a) ** 2;
		return height - (height / 2) * ((a - x) / a) ** 2;
	};
	return sample(PF, f, 120);
}
function hillParts(height: number, a: number, label: string): Entities {
	const yTop = sy(PF, height);
	return {
		vAx: segment(SX0, PF.y + PF.h, SX0, PF.y - 6, { width: 2, arrow: 'end' }),
		vAxL: text(SX0 + 8, PF.y - 6, 'potential', { size: 15, anchor: 'start', tone: 'muted' }),
		vBase: segment(SX0, PF.y + PF.h, SX1, PF.y + PF.h, { width: 1.5, tone: 'muted' }),
		zero: text(SX0 - 8, PF.y + PF.h, '0 V', { size: 15, anchor: 'end', tone: 'muted' }),
		curve: plot(PF, hill(height, a), { tone: 'result', width: 3 }),
		hArr: segment(715, PF.y + PF.h, 715, yTop, {
			width: 2,
			tone: 'result',
			arrow: 'both',
			alpha: height > 0.05 ? 1 : 0
		}),
		hL: text(725, (PF.y + PF.h + yTop) / 2, label, { size: 16, anchor: 'start', tone: 'result' })
	};
}

function barrierScene(): Entities {
	return {
		...slab({ half: 120 }),
		depL: text(400, 228, 'depletion layer', { size: 15, tone: 'unknown' }),
		eArr: segment(510, 252, 290, 252, { width: 3, tone: 'blue', arrow: 'end' }),
		eL: text(530, 252, 'field E', { size: 16, anchor: 'start', tone: 'blue' }),
		...hillParts(V0, 120, '0.7 V')
	};
}

// ── Step 4: which way round ────────────────────────────────────────────────
const BY = 380;
function batteryLoop(revealed: boolean): Entities {
	const out: Entities = {
		...slab({ half: revealed ? halfPx(0.5) : 120 }),
		wL1: segment(SX0, 150, 60, 150, { width: 3 }),
		wL2: segment(60, 150, 60, BY, { width: 3 }),
		wL3: segment(60, BY, 392, BY, { width: 3 }),
		wR1: segment(SX1, 150, 740, 150, { width: 3 }),
		wR2: segment(740, 150, 740, BY, { width: 3 }),
		wR3: segment(740, BY, 408, BY, { width: 3 }),
		cL: segment(392, BY - (revealed ? 22 : 16), 392, BY + (revealed ? 22 : 16), { width: 3 }),
		cR: segment(408, BY - (revealed ? 11 : 16), 408, BY + (revealed ? 11 : 16), {
			width: revealed ? 7 : 3
		}),
		sL: text(370, BY - 30, revealed ? '+' : '?', { size: 24, tone: revealed ? 'ink' : 'unknown' }),
		sR: text(430, BY - 30, revealed ? '−' : '?', { size: 24, tone: revealed ? 'ink' : 'unknown' }),
		bias: text(400, 300, revealed ? 'forward bias: + to p' : 'which way round?', {
			size: 20,
			tone: revealed ? 'result' : 'unknown'
		})
	};
	if (revealed) {
		out.iArr = segment(300, BY - 20, 160, BY - 20, { width: 3, tone: 'blue', arrow: 'end' });
		out.iL = text(230, BY + 24, 'current flows', { size: 15, tone: 'blue' });
	}
	return out;
}

// ── Step 5: bias slider ────────────────────────────────────────────────────
function biasLabel(v: number) {
	if (Math.abs(v) < 0.05) return 'no battery';
	return v > 0 ? `forward: + to p, ${f1(v)} V` : `reverse: + to n, ${f1(-v)} V`;
}
function biased(v: number) {
	const a = halfPx(v);
	const h = V0 - v;
	return {
		scene: {
			entities: {
				...slab({ half: a }),
				bias: text(400, 32, biasLabel(v), { size: 18, tone: v >= 0 ? 'result' : 'blue' }),
				depL: text(400, 232, `layer: ${widthUm(v).toFixed(2)} μm`, { size: 15, tone: 'unknown' }),
				...hillParts(h, a, `${f1(h)} V`),
				cur: text(400, 418, `current: ${mA(v)}`, { size: 17, bold: true })
			}
		},
		metrics: { barrier: `${f1(h)} V`, width: `${widthUm(v).toFixed(2)} μm`, current: mA(v) }
	};
}

// ── Step 6: the I–V curve ──────────────────────────────────────────────────
const IV: Frame = { x: 90, y: 60, w: 380, h: 300, xmin: -1, xmax: 0.8, ymin: 0, ymax: 25 };
const VMAX = VT * Math.log(25e-3 / IS);
function ivScene(): Entities {
	const pts = sample(IV, (v) => Math.max(0, amps(v)), 160, -1, VMAX);
	return {
		graph: axes(IV, { xstep: 0.2, ystep: 5, xlabel: 'voltage (V)', ylabel: 'current (mA)' }),
		curve: plot(IV, pts, {
			tone: 'result',
			width: 3,
			dots: [0.6, amps(0.6), 0.65, amps(0.65), 0.7, amps(0.7)]
		}),
		knee: text(sx(IV, 0.62), sy(IV, 19), 'on near 0.7 V', {
			size: 15,
			anchor: 'end',
			tone: 'result'
		}),
		off: text(sx(IV, -0.5), sy(IV, 4), 'reverse: blocked', { size: 15, tone: 'blue' }),
		work: panel(
			510,
			70,
			265,
			[
				'0.60 V → 0.2 mA',
				'0.65 V → 1.5 mA',
				'0.70 V → 10 mA',
				'+0.06 V → current × 10',
				'reverse → practically 0'
			],
			{ title: 'Silicon diode', size: 16, highlight: 3 }
		)
	};
}

// ── Circuits: steps 1 and 7 ────────────────────────────────────────────────
/** A diode on a horizontal wire; `dir` 1 lets current through to the right. */
function diodeH(id: string, x: number, y: number, dir: 1 | -1): Entities {
	const s = 14 * dir;
	return {
		[`${id}T`]: polygon([x - s, y - 14, x - s, y + 14, x + s, y], { tone: 'ink', fill: 0.85 }),
		[`${id}B`]: segment(x + s, y - 14, x + s, y + 14, { width: 3 })
	};
}
function bulb(id: string, x: number, y: number, lit: boolean): Entities {
	const out: Entities = {
		[`${id}`]: circle(x, y, 16, { tone: lit ? 'given' : 'muted', filled: lit }),
		[`${id}X1`]: segment(x - 11, y - 11, x + 11, y + 11, { width: 2 }),
		[`${id}X2`]: segment(x - 11, y + 11, x + 11, y - 11, { width: 2 })
	};
	if (lit)
		[0, 1, 2, 3, 4].forEach((k) => {
			const a = Math.PI * (0.1 + 0.2 * k);
			out[`${id}R${k}`] = segment(
				x + 22 * Math.cos(a),
				y - 22 * Math.sin(a),
				x + 32 * Math.cos(a),
				y - 32 * Math.sin(a),
				{ width: 2, tone: 'given' }
			);
		});
	return out;
}
/** A loop: cell on the left wire (+ at the top), bulb on top, diode on the bottom. */
function torchLoop(id: string, x0: number, dir: 1 | -1, lit: boolean): Entities {
	const x1 = x0 + 260;
	const yt = 140;
	const yb = 300;
	const ym = 220;
	const xm = x0 + 130;
	return {
		[`${id}t1`]: segment(x0, yt, xm - 16, yt, { width: 3 }),
		[`${id}t2`]: segment(xm + 16, yt, x1, yt, { width: 3 }),
		[`${id}r`]: segment(x1, yt, x1, yb, { width: 3 }),
		[`${id}b1`]: segment(x1, yb, xm + 14, yb, { width: 3 }),
		[`${id}b2`]: segment(xm - 14, yb, x0, yb, { width: 3 }),
		[`${id}l1`]: segment(x0, yb, x0, ym + 6, { width: 3 }),
		[`${id}l2`]: segment(x0, ym - 6, x0, yt, { width: 3 }),
		[`${id}cP`]: segment(x0 - 20, ym - 6, x0 + 20, ym - 6, { width: 3 }),
		[`${id}cN`]: segment(x0 - 10, ym + 6, x0 + 10, ym + 6, { width: 7 }),
		[`${id}cL`]: text(x0 - 26, ym - 18, '+', { size: 18 }),
		...bulb(`${id}bulb`, xm, yt, lit),
		...diodeH(`${id}d`, xm, yb, dir),
		[`${id}dL`]: text(xm, yb + 32, 'diode', { size: 15 }),
		[`${id}res`]: text(xm, 370, lit ? 'bulb lights' : 'bulb stays dark', {
			size: 18,
			tone: lit ? 'result' : 'muted'
		})
	};
}

function protectScene(revealed: boolean): Entities {
	const x0 = 90;
	const x1 = 390;
	const yt = 110;
	const yb = 340;
	const ym = 225;
	return {
		w1: segment(x0, yt, 190, yt, { width: 3 }),
		w2: segment(290, yt, x1, yt, { width: 3 }),
		res: rect(190, yt - 14, 100, 28, { fill: 0, width: 2.5 }),
		resL: text(240, yt - 34, '430 Ω', { size: 16 }),
		resV: text(240, yt + 36, revealed ? '4.3 V' : '? V', {
			size: 16,
			tone: revealed ? 'result' : 'unknown'
		}),
		w3: segment(x1, yt, x1, ym - 14, { width: 3 }),
		dT: polygon([x1 - 14, ym - 14, x1 + 14, ym - 14, x1, ym + 14], { tone: 'ink', fill: 0.85 }),
		dB: segment(x1 - 14, ym + 14, x1 + 14, ym + 14, { width: 3 }),
		dV: text(x1 + 24, ym, '0.7 V', { size: 16, anchor: 'start' }),
		w4: segment(x1, ym + 14, x1, yb, { width: 3 }),
		w5: segment(x1, yb, x0, yb, { width: 3 }),
		w6: segment(x0, yb, x0, ym + 6, { width: 3 }),
		w7: segment(x0, ym - 6, x0, yt, { width: 3 }),
		cP: segment(x0 - 20, ym - 6, x0 + 20, ym - 6, { width: 3 }),
		cN: segment(x0 - 10, ym + 6, x0 + 10, ym + 6, { width: 7 }),
		cL: text(x0 + 28, ym, '5.0 V', { size: 16, anchor: 'start' }),
		iArr: segment(310, yb - 22, 170, yb - 22, { width: 3, tone: 'blue', arrow: 'end' }),
		iL: text(240, yb + 28, revealed ? 'I = 10 mA' : 'I = ?', {
			size: 17,
			tone: revealed ? 'result' : 'unknown'
		}),
		work: panel(
			470,
			90,
			305,
			revealed
				? [
						'supply: 5.0 V',
						'diode (on): 0.7 V',
						'resistor: 5.0 − 0.7 = 4.3 V',
						'I = 4.3 V ÷ 430 Ω = 10 mA'
					]
				: ['supply: 5.0 V', 'diode (on): 0.7 V', 'resistor: the rest', 'I = ? mA'],
			{ title: 'Share the voltage', size: 16, highlight: 3 }
		)
	};
}

// ── Step 8: recap picture ──────────────────────────────────────────────────
function recapPic(): Entities {
	const tone: Tone = 'result';
	return {
		rp: rect(40, 90, 150, 90, { tone: 'blue', fill: 0.12 }),
		rn: rect(190, 90, 150, 90, { tone: 'error', fill: 0.12 }),
		rd: rect(160, 90, 60, 90, { tone: 'unknown', fill: 0.1, dashed: true }),
		rpL: text(100, 70, 'p', { size: 20, tone: 'blue' }),
		rnL: text(280, 70, 'n', { size: 20, tone: 'error' }),
		rdL: text(190, 205, 'depletion layer', { size: 15, tone: 'unknown' }),
		...diodeH('rsym', 190, 270, 1),
		rsw1: segment(110, 270, 176, 270, { width: 3 }),
		rsw2: segment(204, 270, 270, 270, { width: 3 }),
		rsA: text(110, 300, 'p (anode)', { size: 15, anchor: 'start' }),
		rsK: text(270, 300, 'n', { size: 15, anchor: 'end' }),
		rsI: text(190, 340, 'current this way only →', { size: 15, tone })
	};
}

const lesson: LessonInput = {
	id: 'pn-junction',
	title: 'The p–n junction diode',
	summary:
		'Join p-type and n-type silicon and a thin layer at the join builds a 0.7 V hill. Push one way and it flattens; push the other and it grows. That is a diode.',
	level: 'advanced',
	minutes: 10,
	version: 1,
	requires: ['doping', 'electric-potential'],
	metrics: [
		{ key: 'barrier', label: 'Barrier' },
		{ key: 'width', label: 'Depletion layer' },
		{ key: 'current', label: 'Current' }
	],
	goals: [
		{ text: 'Explain how a depletion layer forms where p-type meets n-type', step: 2 },
		{ text: 'Describe the 0.7 V barrier and the field that makes it', step: 3 },
		{ text: 'Tell forward bias from reverse bias and predict which conducts', step: 5 },
		{ text: 'Read a diode’s I–V curve and use the 0.7 V drop in a circuit', step: 7 }
	],
	steps: [
		{
			short: 'One way only',
			chapter: 'problem',
			title: 'A one-way street for current',
			body: [
				'A <b>diode</b> is a tiny slab of silicon with two wires. Put one in a circuit with a cell and a torch bulb, and the bulb lights. Turn the diode round, and the bulb stays dark.',
				'Current gets through one way only. <b>How can a slab of silicon tell one direction from the other?</b>'
			],
			callout: {
				kind: 'concept',
				text: 'In the symbol, the triangle points the way current (from + round to −) can flow. The bar marks the end where it is blocked.'
			},
			changes: [
				'+ two torch circuits',
				'+ a diode in each, facing opposite ways',
				'+ the question'
			],
			metrics: { barrier: '?', width: '?', current: '?' },
			scene: {
				entities: {
					...torchLoop('L', 80, -1, true),
					...torchLoop('R', 450, 1, false),
					q: text(400, 410, 'How does the silicon know which way?', { size: 20, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Where p meets n',
			chapter: 'explore',
			title: 'Join p-type to n-type',
			body: [
				'A diode is one crystal of silicon, doped p-type at one end and n-type at the other. Near the join, free electrons from the n side wander across and <b>fall into holes</b> on the p side. Drag the slider to watch.',
				'Each meeting removes an electron and a hole, but the fixed ions stay. Soon a thin layer at the join has <b>no free carriers at all</b>: the <b>depletion layer</b>.'
			],
			callout: {
				kind: 'concept',
				text: 'Carriers spread out from where they are crowded to where they are scarce, like a drop of ink spreading in water. This spreading is called diffusion.'
			},
			changes: ['− circuits', '+ a p–n slab with ions, holes and electrons', '+ time slider'],
			metrics: joining(0).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 't', label: 'Time (ticks)', min: 0, max: 2, step: 1, value: 0 }]
			},
			scene: joining(0).scene,
			live: (v) => joining(Math.max(0, Math.min(2, Math.round(Number(v.t)))))
		},
		{
			short: 'The 0.7 V hill',
			chapter: 'derive',
			title: 'The ions build a barrier',
			body: [
				'Why don’t the carriers keep crossing until none are left? The ions left behind, − on the p side and + on the n side, make an <b>electric field</b> across the depletion layer, pointing from n to p. It pushes holes back into p and electrons back into n.',
				'Across the layer the potential rises by about <b>0.7 V</b> for silicon. A hole crossing from p to n must climb this hill. An electron, being negative, finds the climb is from n to p. Either way, this <b>barrier</b> stops the crossing.'
			],
			callout: {
				kind: 'insight',
				text: 'The layer is thin, about 0.2 μm, so the field is strong: $E = V/d = 0.7 \\div (0.2 \\times 10^{-6}) = 3.5 \\times 10^{6}$ V/m.'
			},
			changes: ['+ field arrow', '+ graph of the potential across the slab'],
			metrics: { barrier: '0.7 V', width: '0.19 μm', current: '0 mA' },
			scene: { entities: barrierScene() }
		},
		{
			short: 'Which way round?',
			chapter: 'predict',
			title: 'Connect a battery',
			body: [
				'Now join a battery across the slab. One way round, the diode conducts; the other way, it blocks. Which way lets the current through?'
			],
			revealBody: [
				'<b>+ to the p side.</b> The battery pushes holes in p and electrons in n towards the join. That works against the built-in field, so the hill gets lower and the depletion layer thinner. This is <b>forward bias</b>.',
				'Joined the other way, the battery pulls both kinds of carrier away from the join: the layer widens, the hill grows, and almost nothing flows. This is <b>reverse bias</b>.'
			],
			changes: [
				'− potential graph',
				'+ battery with unknown ends',
				'~ (after you answer) + to p, and current flows'
			],
			metrics: { barrier: '0.7 V', width: '0.19 μm', current: '?' },
			predict: {
				question: 'The diode conducts when the battery’s + end is joined to…',
				choices: [
					{ text: 'the p side', correct: true },
					{
						text: 'the n side',
						hint: 'Then the battery pulls holes and electrons away from the join: the depletion layer grows and the hill gets higher.'
					},
					{
						text: 'either side: silicon conducts both ways',
						hint: 'Pure silicon would. But the junction has a built-in hill that one way of connecting lowers and the other raises.'
					},
					{
						text: 'neither: the depletion layer always blocks',
						hint: 'A push the right way shrinks the layer and lowers the hill until carriers stream across.'
					}
				]
			},
			scene: { entities: batteryLoop(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: batteryLoop(true) },
							metrics: { barrier: 'lower', width: 'thinner', current: 'flows' }
						}
					: {}
		},
		{
			short: 'Forward and reverse',
			chapter: 'explore',
			title: 'Raise and lower the hill',
			body: [
				'Drag the battery voltage. Forward (+ to p): the hill drops by the battery’s voltage and the layer thins. Reverse (+ to n): the hill grows, the layer widens, and the current stays practically zero.',
				'Watch the current above 0.4 V: each extra 0.1 V multiplies it by about 50. Only the luckiest carriers have the energy to climb the hill, so lowering it a little lets <b>far more</b> of them over.'
			],
			callout: {
				kind: 'insight',
				text: 'Reverse current isn’t exactly zero. The few minority carriers (electrons in p, holes in n) are swept across by the field, giving a tiny leak.'
			},
			changes: [
				'− battery loop',
				'+ potential graph with the bias added',
				'+ battery voltage slider'
			],
			metrics: biased(0).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'v', label: 'Battery voltage (V)', min: -2, max: 0.6, step: 0.1, value: 0 }
				]
			},
			scene: biased(0).scene,
			live: (v) => biased(Math.round(Number(v.v) * 10) / 10)
		},
		{
			short: 'The I–V curve',
			chapter: 'derive',
			title: 'Off, then suddenly on',
			body: [
				'Plot the current against the voltage and you get the diode’s <b>I–V curve</b>. In reverse, and forward up to about 0.5 V, practically nothing flows. Then the current shoots up: near <b>0.7 V</b> a silicon diode is fully on.',
				'Every extra 0.06 V multiplies the current by about 10. So once it is on, the voltage across a silicon diode stays close to 0.7 V whatever the current: you can treat it as a fixed <b>0.7 V drop</b>.'
			],
			callout: {
				kind: 'insight',
				text: 'Germanium, with its smaller gap, has a lower hill: a germanium diode turns on near 0.3 V.'
			},
			changes: ['− slab and hill', '+ current against voltage graph', '+ readings panel'],
			metrics: { barrier: '0.7 V', width: '0.19 μm', current: '10 mA at 0.7 V' },
			scene: { entities: ivScene() }
		},
		{
			short: 'Add a resistor',
			chapter: 'technique',
			title: 'Always add a resistor',
			body: [
				'A diode that is on keeps about 0.7 V across it whatever the current, so it can’t set the current itself. It is always used with a <b>resistor</b> in series. Here a 5.0 V supply drives a silicon diode through 430 Ω. What current flows, in mA?'
			],
			revealBody: [
				'The diode takes about 0.7 V, so the resistor gets $5.0 - 0.7 = 4.3$ V. Then $I = V/R = 4.3 \\div 430 = 0.010$ A, which is <b>10 mA</b>. That matches the I–V curve: at 10 mA the diode sits at 0.7 V.'
			],
			callout: {
				kind: 'warn',
				text: 'Never connect a diode straight across a cell. Nothing would limit the current: every 0.06 V more means 10 times more current, until the diode overheats.'
			},
			changes: [
				'− graph',
				'+ supply, resistor and diode in series',
				'~ (after you answer) the voltages and current fill in'
			],
			metrics: { barrier: 'low (on)', width: 'thin', current: '?' },
			interact: {
				kind: 'input',
				prompt: 'Current, in mA',
				answer: 10,
				tolerance: 0.2,
				hints: [
					{
						values: [11.6, 11.63],
						text: 'You gave the resistor all 5.0 V. The diode takes 0.7 V of it first.'
					},
					{
						values: [1.6, 1.63],
						text: '0.7 V is across the diode, not the resistor. The resistor gets the rest: 5.0 − 0.7.'
					},
					{ values: [0.01], text: 'That is in amperes. Give the answer in mA (1 A = 1000 mA).' }
				],
				otherHint: 'Resistor voltage = 5.0 − 0.7 V. Then $I = V/R$.'
			},
			scene: { entities: protectScene(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: protectScene(true) },
							metrics: { barrier: 'low (on)', width: 'thin', current: '10 mA' }
						}
					: {}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Where p-type meets n-type, electrons fill holes and leave a <b>depletion layer</b> of fixed ions with no free carriers.</li><li>The ions make a field and a <b>barrier</b> of about 0.7 V for silicon.</li><li><b>Forward bias</b> (+ to p) lowers the hill and current flows; <b>reverse bias</b> (+ to n) raises it and practically none flows.</li><li>A silicon diode that is on keeps about <b>0.7 V</b> across it; every extra 0.06 V means 10 times the current.</li><li>Always set the current with a <b>series resistor</b>.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: the mains pushes current both ways, 50 times a second. Put diodes in its path and you can turn AC into DC.'
			},
			changes: ['− circuit', '+ junction and diode symbol', '+ recap card'],
			metrics: { barrier: '0.7 V', width: '0.19 μm', current: '0 mA' },
			scene: {
				entities: {
					...recapPic(),
					rules: panel(
						390,
						50,
						385,
						[
							'Join p and n → depletion layer',
							'Fixed ions → barrier ≈ 0.7 V',
							'Forward (+ to p): conducts',
							'Reverse (+ to n): blocks',
							'On: about 0.7 V across it',
							'Always add a series resistor'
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
				'A 6.0 V battery drives a silicon diode (0.7 V when on) in series with a 265 Ω resistor. The current is…',
			answer: 20,
			tolerance: 0.1,
			unit: 'mA',
			explain: 'The resistor takes $6.0 - 0.7 = 5.3$ V, so $I = 5.3/265 = 0.020$ A $= 20$ mA.'
		},
		{
			kind: 'choice',
			question: 'A diode is reverse biased (+ joined to the n side). The depletion layer…',
			choices: [
				{ text: 'gets wider and practically no current flows', correct: true },
				{ text: 'gets narrower and a big current flows' },
				{ text: 'disappears' },
				{ text: 'stays the same and a small current flows' }
			],
			explain:
				'Reverse bias pulls carriers away from the junction and raises the barrier, so the layer widens.'
		},
		{
			kind: 'choice',
			question: 'A silicon diode is on at 0.70 V. Raised to 0.76 V, its current becomes about…',
			choices: [
				{ text: '10% more' },
				{ text: 'twice as much' },
				{ text: '10 times as much', correct: true },
				{ text: 'the same' }
			],
			explain:
				'Every extra 0.06 V across an on diode means about 10 times the current, which is why you need a series resistor.'
		}
	]
};

export default lesson;
