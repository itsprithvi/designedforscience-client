import type { Entity } from '@dfs/engine';
import { particleBox } from '@dfs/kit-chem-2d';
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
	table,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/10-states-and-solutions/01-gas-laws.md
 * Gas boxes are chem-2d particleBoxes (heat 2). The syringe, gauge, piston
 * cylinder and can are built from rects, segments, circles and text (no kit
 * entity for them). Burst marks (three short segments) show hits on a wall.
 *
 * Numbers (python3): 24.0 × 273 ÷ 293 = 22.36 → 22.4 dm³. Boyle: 10 000 ÷ V
 * for V = 100, 80, 50, 40, 25, 20 cm³ → 100, 125, 200, 250, 400, 500 kPa.
 * Charles: V = 22.4 × (t + 273) ÷ 273 → 22.4, 24.0, 25.7, 27.3, 29.0, 30.6 dm³
 * at 0…100 °C. 313 ÷ 293 = 1.068 → 25.6 dm³. Can: 300 × 323 ÷ 293 = 331 kPa.
 */

type Entities = Record<string, Entity>;

const rnd = (i: number, k: number) => {
	const s = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453;
	return s - Math.floor(s);
};
const jit = (i: number, k: number, a: number) => (rnd(i, k) * 2 - 1) * a;

/** Three short strokes fanning out from a wall at (x, y); (nx, ny) points out of the box. */
function burst(id: string, x: number, y: number, nx: number, ny: number): Entities {
	const out: Entities = {};
	[-0.6, 0, 0.6].forEach((t, i) => {
		const dx = nx - ny * t;
		const dy = ny + nx * t;
		const n = Math.hypot(dx, dy);
		out[`${id}${i}`] = segment(
			x + (4 * dx) / n,
			y + (4 * dy) / n,
			x + (15 * dx) / n,
			y + (15 * dy) / n,
			{ width: 2.5, tone: 'accent' }
		);
	});
	return out;
}

const gasBox = (x: number, y: number, w: number, h: number, o: Record<string, unknown> = {}) =>
	particleBox(x, y, w, h, { n: 14, r: 9, heat: 2, arrows: true, lid: true, seed: 3, ...o });

// ── Step 1 and 8: one mole at RTP and at STP ────────────────────────────────
function twoMoles(solved: boolean): Entities {
	if (!solved)
		return {
			boxA: gasBox(60, 100, 240, 240),
			boxB: gasBox(420, 100, 224, 240),
			tA: text(180, 76, '1 mol at RTP', { size: 18 }),
			tB: text(532, 76, '1 mol at STP', { size: 18 }),
			lA: text(180, 366, '20 °C, 1 atm: 24.0 dm³', { size: 17 }),
			lB: text(532, 366, '0 °C, 1 atm: 22.4 dm³', { size: 17 }),
			qm: text(705, 220, '?', { size: 40, tone: 'unknown' }),
			q: text(400, 410, 'Same particles. Why less space when colder?', {
				size: 20,
				tone: 'unknown'
			})
		};
	return {
		boxA: gasBox(40, 100, 200, 240),
		boxB: gasBox(310, 100, 187, 240),
		tA: text(140, 76, '1 mol at RTP', { size: 18 }),
		tB: text(403, 76, '1 mol at STP', { size: 18 }),
		lA: text(140, 366, '293 K: 24.0 dm³', { size: 17, tone: 'result' }),
		lB: text(403, 366, '273 K: 22.4 dm³', { size: 17, tone: 'result' }),
		cool: segment(250, 220, 300, 220, { arrow: 'end', width: 3, tone: 'accent' }),
		coolL: text(275, 196, '−20 K', { size: 15, tone: 'accent' }),
		law: panel(
			530,
			110,
			240,
			['$V_1 \\div T_1 = V_2 \\div T_2$', '$V_2 = 24.0 \\times 273 \\div 293$', '$V_2 = 22.4$ dm³'],
			{ title: 'Charles’s law', size: 17, highlight: 2 }
		)
	};
}

// ── Step 2: hits on the walls ───────────────────────────────────────────────
function hitsBox(): Entities {
	const out: Entities = { boxA: gasBox(60, 90, 300, 300, { n: 16 }) };
	const hits: [number, number, number, number][] = [
		[60, 160, -1, 0],
		[60, 300, -1, 0],
		[360, 220, 1, 0],
		[150, 90, 0, -1],
		[280, 90, 0, -1],
		[220, 390, 0, 1]
	];
	hits.forEach(([x, y, nx, ny], i) => Object.assign(out, burst(`hb${i}`, x, y, nx, ny)));
	out.units = panel(
		410,
		110,
		360,
		[
			'pressure = force ÷ area',
			'1 Pa = 1 N on each m²',
			'1 kPa = 1000 Pa',
			'1 atm ≈ 101 kPa',
			'1 bar = 100 kPa'
		],
		{ title: 'Gas pressure', size: 18 }
	);
	return out;
}

// ── Step 3: 100 cm³ box and 50 cm³ box ──────────────────────────────────────
const LB = { x: 60, y: 120, w: 300, h: 240 };
const RB = { x: 460, y: 120, w: 150, h: 240 };

function halfBoxes(revealed: boolean): Entities {
	const out: Entities = {
		lBox: rect(LB.x, LB.y, LB.w, LB.h, { fill: 0, width: 2.5 }),
		rBox: rect(RB.x, RB.y, RB.w, RB.h, { fill: 0, width: 2.5 }),
		lL: text(LB.x + LB.w / 2, 84, '100 cm³: 100 kPa', { size: 20 }),
		rL: text(RB.x + RB.w / 2, 84, revealed ? '50 cm³: 200 kPa' : '50 cm³: ? kPa', {
			size: 20,
			tone: revealed ? 'result' : 'unknown'
		})
	};
	for (let i = 0; i < 12; i++) {
		const c = i % 4;
		const r = Math.floor(i / 4);
		out[`l${i}`] = counter(
			LB.x + 37.5 + 75 * c + jit(i, 5, 14),
			LB.y + 40 + 80 * r + jit(i, 6, 14),
			{ r: 10, tone: 'blue' }
		);
		const c2 = i % 3;
		const r2 = Math.floor(i / 3);
		out[`r${i}`] = counter(RB.x + 25 + 50 * c2 + jit(i, 7, 7), RB.y + 30 + 60 * r2 + jit(i, 8, 9), {
			r: 10,
			tone: 'blue'
		});
	}
	const lHits: [number, number, number, number][] = [
		[LB.x, 200, -1, 0],
		[LB.x + LB.w, 280, 1, 0],
		[170, LB.y, 0, -1],
		[260, LB.y + LB.h, 0, 1]
	];
	lHits.forEach(([x, y, nx, ny], i) => Object.assign(out, burst(`lb${i}`, x, y, nx, ny)));
	if (revealed) {
		const rHits: [number, number, number, number][] = [
			[RB.x, 170, -1, 0],
			[RB.x, 300, -1, 0],
			[RB.x + RB.w, 200, 1, 0],
			[RB.x + RB.w, 330, 1, 0],
			[500, RB.y, 0, -1],
			[575, RB.y, 0, -1],
			[495, RB.y + RB.h, 0, 1],
			[570, RB.y + RB.h, 0, 1]
		];
		rHits.forEach(([x, y, nx, ny], i) => Object.assign(out, burst(`rb${i}`, x, y, nx, ny)));
		out.why = text(400, 405, 'same particles, same speed, twice the hits on each cm²', {
			size: 18,
			tone: 'result'
		});
	}
	return out;
}

// ── Step 4: gas syringe and gauge ───────────────────────────────────────────
const BX = 230;
const PER = 3; // 100 cm³ = 300 units
const SY = 190;
const BH = 70;
const G = { x: 120, y: 190, r: 60 };

function gauge(id: string, max: number, step: number, value: number): Entities {
	const { x: cx, y: cy, r } = G;
	const ang = (v: number) => ((225 - (270 * v) / max) * Math.PI) / 180;
	const out: Entities = { [`${id}Dial`]: circle(cx, cy, r, { tone: 'ink' }) };
	for (let v = 0, i = 0; v <= max + 1e-9; v += step, i++) {
		const a = ang(v);
		out[`${id}T${i}`] = segment(
			cx + (r - 10) * Math.cos(a),
			cy - (r - 10) * Math.sin(a),
			cx + r * Math.cos(a),
			cy - r * Math.sin(a),
			{ width: 2 }
		);
	}
	out[`${id}Lo`] = text(cx - r * 0.55, cy + r + 16, '0', { size: 14, tone: 'muted', bold: false });
	out[`${id}Hi`] = text(cx + r * 0.55, cy + r + 16, String(max), {
		size: 14,
		tone: 'muted',
		bold: false
	});
	const a = ang(value);
	out[`${id}Needle`] = segment(cx, cy, cx + (r - 14) * Math.cos(a), cy - (r - 14) * Math.sin(a), {
		width: 3.5,
		tone: 'error'
	});
	out[`${id}Read`] = text(cx, cy + r + 42, `${value} kPa`, { size: 18, tone: 'result' });
	return out;
}

function syringe(vol: number): Entities {
	const head = BX + PER * vol;
	const out: Entities = {
		barrel: rect(BX, SY - BH / 2, 100 * PER, BH, { fill: 0, width: 2.5 }),
		air: particleBox(BX + 2, SY - BH / 2 + 3, PER * vol - 4, BH - 6, {
			n: 10,
			r: 7,
			heat: 2,
			outline: false,
			seed: 5
		}),
		tip: rect(BX - 30, SY - 8, 30, 16, { fill: 0, width: 2 }),
		pipe: segment(G.x + G.r, SY, BX - 30, SY, { width: 6 }),
		head: rect(head, SY - BH / 2 + 3, 12, BH - 6, { tone: 'ink', fill: 0.6, width: 2 }),
		rod: segment(head + 12, SY, head + 162, SY, { width: 6 }),
		thumb: segment(head + 162, SY - 30, head + 162, SY + 30, { width: 8 }),
		push: segment(head + 232, SY, head + 176, SY, { arrow: 'end', width: 4, tone: 'accent' })
	};
	for (let k = 1; k <= 5; k++) {
		const x = BX + 60 * k;
		out[`tick${k}`] = segment(x, SY + BH / 2 - 10, x, SY + BH / 2, { width: 2 });
		out[`tickL${k}`] = text(x, SY + BH / 2 + 16, String(20 * k), {
			size: 14,
			tone: 'muted',
			bold: false
		});
	}
	return out;
}

const VOLS = [20, 25, 40, 50, 80, 100];

function squeeze(v: number) {
	const vol = VOLS.includes(v) ? v : 100;
	const p = Math.round(10000 / vol);
	return {
		scene: {
			entities: {
				...syringe(vol),
				...gauge('gg', 500, 100, p),
				airL: text(BX, 135, `Air: ${vol} cm³`, { size: 18, anchor: 'start' }),
				pv: panel(230, 300, 340, [`${p} kPa × ${vol} cm³ = 10 000`], {
					title: 'p × V',
					size: 18,
					highlight: 0
				})
			}
		},
		metrics: { p: `${p} kPa`, V: `${vol} cm³`, T: 'fixed', rule: 'pV = 10 000' }
	};
}

// ── Step 5: Boyle's law graph ───────────────────────────────────────────────
const BF: Frame = { x: 80, y: 60, w: 330, h: 300, xmin: 0, xmax: 120, ymin: 0, ymax: 600 };

function boyle(): Entities {
	return {
		gAxes: axes(BF, { xstep: 20, ystep: 100, xlabel: 'V (cm³)', ylabel: 'p (kPa)' }),
		curve: plot(
			BF,
			sample(BF, (v) => 10000 / v, 80, 10000 / 600, 120),
			{ tone: 'accent', width: 3, dots: [100, 100, 50, 200, 40, 250, 20, 500] }
		),
		law: panel(
			450,
			80,
			320,
			[
				'$p_1 V_1 = p_2 V_2$',
				'$100 \\times 100 = p_2 \\times 40$',
				'$10\\,000 = p_2 \\times 40$',
				'$p_2 = 10\\,000 \\div 40 = 250$ kPa'
			],
			{ title: 'Boyle’s law', size: 18, highlight: 3 }
		)
	};
}

// ── Step 6: warming a piston ────────────────────────────────────────────────
const TEMPS = [0, 20, 40, 60, 80, 100];
const vAt = (t: number) => (22.4 * (t + 273)) / 273;
const fmt1 = (x: number) => x.toFixed(1);
const VF: Frame = { x: 450, y: 70, w: 310, h: 300, xmin: 0, xmax: 100, ymin: 0, ymax: 35 };
const FLOOR = 400;

function piston(t: number) {
	const temp = TEMPS.includes(t) ? t : 0;
	const V = vAt(temp);
	const top = FLOOR - 10 * V;
	const tried = TEMPS.filter((x) => x <= temp);
	const out: Entities = {
		wallL: segment(80, 75, 80, FLOOR, { width: 3 }),
		wallR: segment(280, 75, 280, FLOOR, { width: 3 }),
		floor: segment(80, FLOOR, 280, FLOOR, { width: 3 }),
		gas: particleBox(84, top + 2, 192, FLOOR - top - 4, {
			n: 14,
			r: 9,
			heat: 2,
			arrows: true,
			outline: false,
			seed: 7
		}),
		pist: rect(83, top - 14, 194, 14, { tone: 'ink', fill: 0.6, width: 2 }),
		pistL: text(180, top - 30, '1 atm pushes down', { size: 15, tone: 'muted' }),
		tC: text(296, 180, `${temp} °C`, { size: 18, anchor: 'start' }),
		tK: text(296, 205, `= ${temp + 273} K`, { size: 16, anchor: 'start', bold: false }),
		vL: text(296, 245, `${fmt1(V)} dm³`, { size: 18, anchor: 'start', tone: 'result' }),
		vAxes: axes(VF, { xstep: 20, ystep: 5, xlabel: 'temperature (°C)', ylabel: 'V (dm³)' }),
		vLine: plot(
			VF,
			tried.flatMap((x) => [x, vAt(x)]),
			{ tone: 'accent', width: 3, dots: tried.flatMap((x) => [x, vAt(x)]) }
		),
		vNow: plot(VF, [temp, V], { tone: 'result', width: 0, dots: [temp, V] })
	};
	return {
		scene: { entities: out },
		metrics: {
			p: '1 atm',
			V: `${fmt1(V)} dm³`,
			T: `${temp} °C (${temp + 273} K)`,
			rule: '?'
		}
	};
}

// ── Step 7: volume against temperature in °C ────────────────────────────────
const TF: Frame = { x: 80, y: 60, w: 440, h: 300, xmin: -300, xmax: 100, ymin: 0, ymax: 35 };

function kelvinGraph(revealed: boolean): Entities {
	const out: Entities = {
		tAxes: axes(TF, { xstep: 100, ystep: 5, xlabel: 'temperature (°C)', ylabel: 'V (dm³)' }),
		line: plot(TF, [0, vAt(0), 100, vAt(100)], {
			tone: 'accent',
			width: 3,
			dots: [20, vAt(20), 40, vAt(40)]
		}),
		facts: panel(
			550,
			80,
			220,
			revealed ? ['293 K → 313 K', '$313 \\div 293 = 1.07$', '24.0 → 25.6 dm³'] : ['volume × ?'],
			{ title: '20 °C → 40 °C', size: 17, highlight: revealed ? 2 : undefined }
		)
	};
	if (revealed) {
		out.ext = plot(TF, [-273, 0, 0, vAt(0)], {
			tone: 'accent',
			width: 2.5,
			dashed: true,
			dots: [-273, 0]
		});
		out.zero1 = text(95, 200, 'absolute zero:', { size: 16, anchor: 'start', tone: 'result' });
		out.zero2 = text(95, 223, '−273 °C = 0 K', { size: 16, anchor: 'start', tone: 'result' });
	}
	return out;
}

// ── Step 9: a sealed can in the sun ─────────────────────────────────────────
function canScene(): Entities {
	return {
		sun: circle(70, 70, 32, { tone: 'accent', filled: true }),
		canBody: rect(150, 150, 120, 240, { fill: 0, width: 3 }),
		canGas: particleBox(154, 154, 112, 232, {
			n: 14,
			r: 9,
			heat: 2,
			arrows: true,
			outline: false,
			seed: 11
		}),
		dome: polygon([150, 150, 170, 130, 210, 120, 250, 130, 270, 150], {
			fill: 0,
			open: true,
			width: 3
		}),
		nozzle: rect(200, 100, 20, 20, { tone: 'ink', fill: 0.6, width: 2 }),
		fixedV: panel(
			340,
			90,
			430,
			[
				'20 °C = 293 K: 300 kPa',
				'50 °C = 323 K: ?',
				'$300 \\times 323 \\div 293 = 331$ kPa',
				'p ÷ T stays the same'
			],
			{ title: 'Fixed volume', size: 18, highlight: 2 }
		),
		warnL: text(555, 310, 'Label: keep below 50 °C. Do not burn.', { size: 17, tone: 'error' })
	};
}

// ── Step 10: recap table ────────────────────────────────────────────────────
function recapScene(): Entities {
	return {
		laws: table(
			70,
			70,
			[
				['Law', 'Kept fixed', 'Rule'],
				['Boyle', 'amount, T', 'p × V same'],
				['Charles', 'amount, p', 'V ÷ T same'],
				['Pressure law', 'amount, V', 'p ÷ T same'],
				['Avogadro', 'p, T', 'V ÷ n same']
			],
			{ colW: [210, 200, 280], size: 18 }
		),
		kel: text(400, 320, 'T in kelvin: K = °C + 273', { size: 22, tone: 'result' })
	};
}

const lesson: LessonInput = {
	id: 'gas-laws',
	title: 'Boyle, Charles and the gas laws',
	summary:
		'A mole of gas fills 24 dm³ at RTP but only 22.4 dm³ at STP. Squeeze a syringe and warm a piston to find the rules behind both numbers.',
	level: 'intermediate',
	minutes: 10,
	version: 1,
	requires: ['molar-gas-volume'],
	metrics: [
		{ key: 'p', label: 'Pressure' },
		{ key: 'V', label: 'Volume' },
		{ key: 'T', label: 'Temperature' },
		{ key: 'rule', label: 'Rule' }
	],
	goals: [
		{ text: 'Explain gas pressure as particles hitting the walls of their container', step: 2 },
		{ text: 'Use Boyle’s law, $p_1 V_1 = p_2 V_2$, at a fixed temperature', step: 5 },
		{
			text: 'Use Charles’s law, $V_1 \\div T_1 = V_2 \\div T_2$, with temperatures in kelvin',
			step: 8
		},
		{
			text: 'Use the pressure law for a sealed container, and know which law keeps what fixed',
			step: 9
		}
	],
	steps: [
		{
			short: 'One mole, two sizes',
			chapter: 'problem',
			title: 'One mole of gas: 24 dm³ or 22.4 dm³?',
			body: [
				'In the molar gas volume lesson you used a handy rule: one mole of any gas fills 24.0 dm³ at room temperature and pressure (RTP, 20 °C and 1 atm). Many textbooks also give 22.4 dm³ at STP, which is 0 °C and 1 atm.',
				'Both boxes hold the same $6.02 \\times 10^{23}$ particles. So why does the colder gas take less space? And what would happen if you squeezed it instead?'
			],
			callout: {
				kind: 'concept',
				text: '1 dm³ is 1 litre, or 1000 cm³. 1 atm is the usual pressure of the air at sea level, about 101 kPa.'
			},
			changes: ['+ one mole of gas at RTP', '+ one mole of gas at STP', '+ the question'],
			metrics: { p: '1 atm', V: '24.0 dm³ → 22.4 dm³', T: '20 °C → 0 °C', rule: '?' },
			scene: { entities: twoMoles(false) }
		},
		{
			short: 'Hits on the walls',
			chapter: 'explore',
			title: 'Pressure is particles hitting the walls',
			body: [
				'Gas particles fly in straight lines at hundreds of metres per second. Each time one hits a wall, it gives the wall a tiny push. Billions of hits every second add up to a steady push on each square metre: the gas <b>pressure</b>.',
				'Pressure is measured in pascals (Pa): 1 Pa is a force of 1 newton on each square metre. The air around you pushes with about 101 kPa. Some books use atm or bar instead.'
			],
			callout: {
				kind: 'concept',
				text: 'The particles move in every direction, so a gas pushes equally on every wall of its container: up, down and sideways.'
			},
			changes: [
				'− the STP box',
				'~ the gas box grows',
				'+ hits on the walls',
				'+ pressure units card'
			],
			metrics: { p: '101 kPa', V: '?', T: '?', rule: '?' },
			scene: { entities: hitsBox() }
		},
		{
			short: 'Half the space',
			chapter: 'predict',
			title: 'Half the volume: what happens to the pressure?',
			body: [
				'A sealed gas syringe holds 100 cm³ of air at 100 kPa. You push the plunger in to 50 cm³, keeping the temperature the same. What happens to the pressure?'
			],
			revealBody: [
				'The same particles, at the same speed, now share half the space. Each one gets back to a wall twice as often, so every square centimetre of wall gets <b>twice as many hits</b> each second.',
				'The pressure doubles: 100 kPa becomes 200 kPa.'
			],
			changes: [
				'− gas box and card',
				'+ 100 cm³ box and 50 cm³ box with the same particles',
				'~ (after you answer) twice the hits; 200 kPa'
			],
			metrics: { p: '?', V: '50 cm³', T: 'fixed', rule: '?' },
			predict: {
				question: 'The same air goes from 100 cm³ to 50 cm³ at the same temperature. Its pressure…',
				choices: [
					{
						text: 'halves to 50 kPa',
						hint: 'With less room, particles reach the walls more often, not less.'
					},
					{
						text: 'stays at 100 kPa',
						hint: 'The particles move as fast as before, but each one now hits the walls more often.'
					},
					{ text: 'doubles to 200 kPa', correct: true },
					{
						text: 'goes up four times, to 400 kPa',
						hint: 'Halving the space makes each particle hit the walls twice as often, not four times.'
					}
				]
			},
			scene: { entities: halfBoxes(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: halfBoxes(true) },
							metrics: { p: '200 kPa', V: '50 cm³', T: 'fixed', rule: '?' }
						}
					: {}
		},
		{
			short: 'Squeeze the syringe',
			chapter: 'explore',
			title: 'Push in, pull out, watch the gauge',
			body: [
				'Slide the plunger in and out. Watch the gauge and the card.',
				'Push to 50 cm³ and the pressure doubles to 200 kPa. Push to 25 cm³, a quarter of the space, and it rises four times, to 400 kPa. Pull back to 100 cm³ and it falls to 100 kPa again. Whatever you do, <b>pressure × volume stays 10 000</b>.'
			],
			callout: {
				kind: 'insight',
				text: 'When the volume goes down, the pressure goes up by the same factor: half the volume, twice the pressure; a fifth of the volume, five times the pressure.'
			},
			changes: [
				'− the two boxes',
				'+ gas syringe and gauge',
				'+ slider for the plunger',
				'+ p × V card'
			],
			metrics: squeeze(100).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'vol', label: 'Volume (cm³)', min: 20, max: 100, value: 100, snaps: VOLS }
				]
			},
			scene: squeeze(100).scene,
			live: (v) => squeeze(Number(v.vol))
		},
		{
			short: 'Boyle’s law',
			chapter: 'derive',
			title: 'Pressure × volume stays the same',
			body: [
				'Why must p × V stay the same? Squash the gas into a quarter of the space and each particle hits the walls 4 times as often, so the pressure is 4 times as big. The volume is divided by 4 and the pressure multiplied by 4: their product does not change.',
				'This is <b>Boyle’s law</b>: for a fixed amount of gas at a fixed temperature, pressure × volume stays the same. Pressure is inversely proportional to volume, so the graph is a curve that falls steeply, then levels off.'
			],
			callout: {
				kind: 'tip',
				text: 'Any units work in $p_1 V_1 = p_2 V_2$, as long as both sides use the same ones: kPa and cm³ here.'
			},
			changes: ['− the syringe', '+ graph of p against V', '+ Boyle’s law working'],
			metrics: { p: '250 kPa', V: '40 cm³', T: 'fixed', rule: 'pV stays the same' },
			scene: { entities: boyle() }
		},
		{
			short: 'Warm the piston',
			chapter: 'explore',
			title: 'Heat a gas and it pushes its lid up',
			body: [
				'Now keep the pressure fixed. One mole of gas sits in a cylinder under a piston that slides freely, so the gas is always at 1 atm. Warm it and its particles move faster and hit harder, so they push the piston up until the pressure is back to 1 atm.',
				'Slide the temperature. At 0 °C the gas fills 22.4 dm³; at 20 °C, 24.0 dm³; at 100 °C, 30.6 dm³. The points lie on a <b>straight line</b>: each 20 °C adds the same 1.6 dm³ or so.'
			],
			callout: {
				kind: 'concept',
				text: 'This is why the molar gas volume always comes with a label. 24.0 dm³ is the volume at 20 °C and 1 atm only.'
			},
			changes: [
				'− graph of p against V',
				'+ cylinder with a sliding piston',
				'+ graph of V against temperature',
				'+ slider for the temperature'
			],
			metrics: piston(0).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 't', label: 'Temperature (°C)', min: 0, max: 100, step: 20, value: 0 }]
			},
			scene: piston(0).scene,
			live: (v) => piston(Number(v.t))
		},
		{
			short: 'Double the °C?',
			chapter: 'predict',
			title: 'Double the °C, double the volume?',
			body: [
				'The mole of gas at 1 atm is warmed from 20 °C to 40 °C. The temperature in °C has doubled. What happens to the volume?'
			],
			revealBody: [
				'Follow the line down: the volume would reach zero at −273 °C. This is <b>absolute zero</b>, the coldest anything can be. The kelvin scale starts there, so 0 K = −273 °C and K = °C + 273.',
				'In kelvin, 20 °C is 293 K and 40 °C is 313 K, only a small step up: $313 \\div 293 = 1.07$. The volume grows by <b>about 7 %</b>, from 24.0 to 25.6 dm³. Volume is proportional to the kelvin temperature, not the °C one.'
			],
			callout: {
				kind: 'warn',
				text: 'Never put °C into a gas law. 0 °C is only where water freezes, not where the gas would vanish. Change to kelvin first by adding 273.'
			},
			changes: [
				'− the cylinder',
				'+ graph of volume against temperature in °C',
				'~ (after you answer) the line runs down to absolute zero'
			],
			metrics: { p: '1 atm', V: '?', T: '20 °C → 40 °C', rule: '?' },
			predict: {
				question: 'One mole of gas at 1 atm goes from 20 °C to 40 °C. Its volume…',
				choices: [
					{
						text: 'doubles, to 48.0 dm³',
						hint: '0 °C is not where the gas would vanish. Turn both temperatures into kelvin first: add 273.'
					},
					{ text: 'grows by about 7 %, to 25.6 dm³', correct: true },
					{
						text: 'stays at 24.0 dm³',
						hint: 'Warmer particles hit the piston harder, so they push it up.'
					},
					{
						text: 'halves, to 12.0 dm³',
						hint: 'Heating makes particles move faster, so the gas takes more room, not less.'
					}
				]
			},
			scene: { entities: kelvinGraph(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: kelvinGraph(true) },
							metrics: {
								p: '1 atm',
								V: '25.6 dm³',
								T: '293 K → 313 K',
								rule: 'V ÷ T stays the same'
							}
						}
					: {}
		},
		{
			short: 'Charles’s law',
			chapter: 'technique',
			title: 'From 24.0 dm³ to 22.4 dm³',
			body: [
				'At a fixed pressure, the volume of a fixed amount of gas is proportional to its temperature in kelvin, so V ÷ T stays the same. This is <b>Charles’s law</b>: $V_1 \\div T_1 = V_2 \\div T_2$.',
				'Now the opening puzzle. Cooling from 20 °C to 0 °C is going from 293 K to 273 K, so the volume shrinks by the same factor: $24.0 \\times 273 \\div 293 = 22.4$ dm³. That is where STP’s 22.4 dm³ comes from.'
			],
			callout: {
				kind: 'tip',
				text: 'To use Charles’s law, multiply the old volume by new temperature ÷ old temperature, both in kelvin. A bigger T gives a bigger V.'
			},
			changes: [
				'− the graph',
				'+ the two moles from step 1, now in kelvin',
				'+ Charles’s law working'
			],
			metrics: {
				p: '1 atm',
				V: '24.0 dm³ → 22.4 dm³',
				T: '293 K → 273 K',
				rule: 'V ÷ T stays the same'
			},
			scene: { entities: twoMoles(true) }
		},
		{
			short: 'Sealed and heated',
			chapter: 'insight',
			title: 'A sealed can on a hot day',
			body: [
				'A sealed can cannot grow, so heating it raises the pressure instead: the faster particles hit the walls harder and more often. At a fixed volume, <b>p ÷ T stays the same</b>, with T in kelvin. This is the pressure law (Gay-Lussac’s law).',
				'A can at 300 kPa left in a car at 50 °C goes from 293 K to 323 K, so its pressure rises to about 331 kPa. Hotter still and it could burst. That is why the label warns you to keep it cool.'
			],
			callout: {
				kind: 'insight',
				text: 'One more law you already know: at a fixed temperature and pressure, the volume is proportional to the number of moles (Avogadro’s law). That is why every gas has the same molar volume.'
			},
			changes: ['− the two boxes', '+ a sealed can in the sun', '+ pressure-law working'],
			metrics: {
				p: '300 kPa → 331 kPa',
				V: 'fixed',
				T: '293 K → 323 K',
				rule: 'p ÷ T stays the same'
			},
			scene: { entities: canScene() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Gas <b>pressure</b> comes from particles hitting the walls of their container.</li><li><b>Boyle’s law:</b> at a fixed temperature, pressure × volume stays the same.</li><li><b>Charles’s law:</b> at a fixed pressure, volume ÷ kelvin temperature stays the same.</li><li><b>Pressure law:</b> in a sealed, rigid container, pressure ÷ kelvin temperature stays the same.</li><li>Always use kelvin: K = °C + 273. Absolute zero is 0 K = −273 °C.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: one equation, $pV = nRT$, that holds all four laws at once and lets you count moles of gas.'
			},
			changes: ['− the can', '+ table of the four gas laws'],
			metrics: {
				p: 'particles hitting walls',
				V: 'pV fixed at fixed T',
				T: 'in kelvin',
				rule: 'four gas laws'
			},
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'A syringe holds 2.0 dm³ of air at 100 kPa. At the same temperature it is squeezed to 0.50 dm³. What is the new pressure?',
			answer: 400,
			tolerance: 0.5,
			unit: 'kPa',
			explain: 'Boyle’s law: $p_1V_1 = p_2V_2$, so $p_2 = 100 \\times 2.0 \\div 0.50 = 400$ kPa.'
		},
		{
			kind: 'choice',
			question:
				'300 cm³ of gas at 27 °C is heated to 127 °C at a fixed pressure. Its new volume is…',
			choices: [
				{ text: '1411 cm³' },
				{ text: '300 cm³' },
				{ text: '400 cm³', correct: true },
				{ text: '225 cm³' }
			],
			explain:
				'Use kelvin: 300 K to 400 K, so $V_2 = 300 \\times 400 \\div 300 = 400$ cm³. Using °C gives the wrong 1411 cm³.'
		},
		{
			kind: 'choice',
			question: 'Absolute zero is…',
			choices: [{ text: '−273 °C', correct: true }, { text: '0 °C' }, { text: '−100 °C' }],
			explain: '0 K = −273 °C, the temperature where gas volume and pressure would reach zero.'
		}
	]
};

export default lesson;
