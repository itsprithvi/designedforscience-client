import type { Entity } from '@dfs/engine';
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
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/04-heat-and-matter/09-gas-pressure-and-volume.md
 * No physics kit yet: the syringe is rects and segments (as in particle-model),
 * the pressure gauge is a circle with segment ticks and a needle, the
 * thermometer a rect tube with a counter bulb, and gas particles are counters
 * at fixed, seeded positions with short motion arrows. Burst marks (three short
 * segments) show where a particle hits a wall.
 *
 * Numbers (checked with python3): 100 kPa × 60 mL = 6000; 6000 ÷ V for
 * V = 60, 50, 40, 30, 20, 15, 12, 10 mL gives 100, 120, 150, 200, 300, 400,
 * 500, 600 kPa. 100 kPa on 1 cm² = 10 N. Hits per cm² per second in air
 * ≈ 2.9 × 10²³. Fixed volume: p = 100 kPa × T ÷ 300 K, so 270, 300, 330, 360,
 * 390 K give 90, 100, 110, 120, 130 kPa. 293 ÷ 283 = 1.035 (3.5 %).
 * Tyre 300 kPa at 300 K → 330 K: 330 kPa.
 */

type Entities = Record<string, Entity>;

/** Seeded pseudo-random number in [0, 1) for particle i, channel k. */
const rnd = (i: number, k: number) => {
	const s = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453;
	return s - Math.floor(s);
};
/** Seeded jitter in [−a, a]. */
const jit = (i: number, k: number, a: number) => (rnd(i, k) * 2 - 1) * a;

/** A short motion arrow from a particle at (x, y), pointing at `ang` radians. */
const motion = (x: number, y: number, ang: number, r: number, len = 18) =>
	segment(
		x + (r + 2) * Math.cos(ang),
		y + (r + 2) * Math.sin(ang),
		x + (r + 2 + len) * Math.cos(ang),
		y + (r + 2 + len) * Math.sin(ang),
		{ arrow: 'end', width: 2, tone: 'muted' }
	);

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
			{
				width: 2.5,
				tone: 'accent'
			}
		);
	});
	return out;
}

// ── Pressure gauge ──────────────────────────────────────────────────────────
/** A round dial: ticks from 0 to max over 270°, a needle at `value` (or a "?" when null). */
function gauge(
	id: string,
	cx: number,
	cy: number,
	r: number,
	max: number,
	step: number,
	value: number | null
): Entities {
	const ang = (v: number) => ((225 - (270 * v) / max) * Math.PI) / 180;
	const out: Entities = {
		[`${id}Dial`]: circle(cx, cy, r, { tone: 'ink' })
	};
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
	if (value === null) {
		out[`${id}Q`] = text(cx, cy, '?', { size: 34, tone: 'unknown' });
	} else {
		const a = ang(value);
		out[`${id}Needle`] = segment(cx, cy, cx + (r - 14) * Math.cos(a), cy - (r - 14) * Math.sin(a), {
			width: 3.5,
			tone: 'error'
		});
		out[`${id}Read`] = text(cx, cy + r + 42, `${value} kPa`, { size: 18, tone: 'result' });
	}
	return out;
}

// ── Syringe ─────────────────────────────────────────────────────────────────
const BX = 230; // left end of the barrel
const PER_ML = 5; // 60 mL = 300 units
const SY = 190; // centre line
const BH = 70;
const G = { x: 120, y: 190, r: 60 };

function syringe(vol: number, ghost = false): Entities {
	const head = BX + PER_ML * vol;
	const out: Entities = {
		fill: rect(BX, SY - BH / 2, head - BX, BH, { tone: 'muted', fill: 0.1, width: 0 }),
		barrel: rect(BX, SY - BH / 2, 60 * PER_ML, BH, { fill: 0, width: 2.5 }),
		tip: rect(BX - 30, SY - 8, 30, 16, { fill: 0, width: 2 }),
		pipe: segment(G.x + G.r, SY, BX - 30, SY, { width: 6 }),
		head: rect(head, SY - BH / 2 + 3, 12, BH - 6, { tone: 'ink', fill: 0.6, width: 2 }),
		rod: segment(head + 12, SY, head + 162, SY, { width: 6 }),
		thumb: segment(head + 162, SY - 30, head + 162, SY + 30, { width: 8 }),
		push: segment(head + 232, SY, head + 176, SY, { arrow: 'end', width: 4, tone: 'accent' })
	};
	for (let k = 1; k <= 6; k++) {
		const x = BX + 50 * k;
		out[`tick${k}`] = segment(x, SY + BH / 2 - 10, x, SY + BH / 2, { width: 2 });
		out[`tickL${k}`] = text(x, SY + BH / 2 + 16, String(10 * k), {
			size: 14,
			tone: 'muted',
			bold: false
		});
	}
	if (ghost)
		out.ghost = rect(BX + 60 * PER_ML, SY - BH / 2 + 3, 12, BH - 6, {
			fill: 0,
			dashed: true,
			width: 2,
			tone: 'muted'
		});
	return out;
}

/** 10 particles spread through the air in the syringe (rows of 4, 3, 3). */
function syringeAir(vol: number): Entities {
	const out: Entities = {};
	const len = PER_ML * vol;
	const rows = [4, 3, 3];
	let n = 0;
	rows.forEach((count, r) => {
		for (let c = 0; c < count; c++) {
			const x = BX + ((c + (r === 0 ? 0.5 : 0.85 - 0.2 * r)) / count) * len + jit(n, 1, 0.04 * len);
			out[`a${n}`] = counter(x, SY + (r - 1) * 21 + jit(n, 2, 1.5), { r: 7, tone: 'muted' });
			n++;
		}
	});
	return out;
}

// ── Step 2: a box of gas ────────────────────────────────────────────────────
const BOX = { x: 70, y: 80, s: 320 };
const PR = 11;
/** Particles touching a wall: [x, y, outward normal x, outward normal y]. */
const HITS: [number, number, number, number][] = [
	[BOX.x + PR, 150, -1, 0],
	[BOX.x + PR, 320, -1, 0],
	[BOX.x + BOX.s - PR, 230, 1, 0],
	[200, BOX.y + PR, 0, -1],
	[300, BOX.y + BOX.s - PR, 0, 1],
	[140, BOX.y + BOX.s - PR, 0, 1]
];
const FREE: [number, number][] = [
	[150, 140],
	[250, 150],
	[330, 130],
	[130, 230],
	[210, 220],
	[300, 290],
	[200, 300],
	[320, 200],
	[240, 360],
	[350, 350]
];

function gasBox(x0 = 0, scale = 1, id = 'g'): Entities {
	const X = (x: number) => x0 + BOX.x + (x - BOX.x) * scale;
	const Y = (y: number) => BOX.y + (y - BOX.y) * scale;
	const r = PR * scale;
	const out: Entities = {
		[`${id}Box`]: rect(X(BOX.x), Y(BOX.y), BOX.s * scale, BOX.s * scale, { fill: 0, width: 2.5 })
	};
	HITS.forEach(([x, y, nx, ny], i) => {
		out[`${id}h${i}`] = counter(X(x), Y(y), { r, tone: 'muted' });
		out[`${id}hm${i}`] = motion(X(x), Y(y), Math.atan2(-ny, -nx) + jit(i, 3, 0.5), r, 16 * scale);
		Object.assign(out, burst(`${id}b${i}`, X(x) + nx * r, Y(y) + ny * r, nx, ny));
	});
	FREE.forEach(([x, y], i) => {
		out[`${id}f${i}`] = counter(X(x), Y(y), { r, tone: 'muted' });
		out[`${id}fm${i}`] = motion(X(x), Y(y), rnd(i, 4) * 2 * Math.PI, r, 16 * scale);
	});
	return out;
}

// ── Step 3: 60 mL box and 30 mL box ─────────────────────────────────────────
const LB = { x: 60, y: 120, w: 300, h: 240 };
const RB = { x: 460, y: 120, w: 150, h: 240 };

function halfBoxes(revealed: boolean): Entities {
	const out: Entities = {
		lBox: rect(LB.x, LB.y, LB.w, LB.h, { fill: 0, width: 2.5 }),
		rBox: rect(RB.x, RB.y, RB.w, RB.h, { fill: 0, width: 2.5 }),
		lL: text(LB.x + LB.w / 2, 92, '60 mL: 100 kPa', { size: 20 }),
		rL: text(RB.x + RB.w / 2, 92, revealed ? '30 mL: 200 kPa' : '30 mL: ? kPa', {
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
			{
				r: 10,
				tone: 'muted'
			}
		);
		const c2 = i % 3;
		const r2 = Math.floor(i / 3);
		out[`r${i}`] = counter(RB.x + 25 + 50 * c2 + jit(i, 7, 7), RB.y + 30 + 60 * r2 + jit(i, 8, 9), {
			r: 10,
			tone: 'muted'
		});
	}
	// Burst marks on the walls (outside the boxes).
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

// ── Step 4: the syringe with a slider ───────────────────────────────────────
const VOLS = [10, 12, 15, 20, 30, 40, 50, 60];
const pOf = (v: number) => Math.round(6000 / v);

function squeeze(v: number) {
	const vol = VOLS.includes(v) ? v : 60;
	const p = pOf(vol);
	return {
		scene: {
			entities: {
				...syringe(vol),
				...syringeAir(vol),
				...gauge('gg', G.x, G.y, G.r, 600, 100, p),
				airL: text(BX, 135, `Air: ${vol} mL`, { size: 18, anchor: 'start' }),
				pv: panel(230, 300, 340, [`${p} kPa × ${vol} mL = 6000`], {
					title: 'p × V',
					size: 18,
					highlight: 0
				})
			}
		},
		metrics: { p: `${p} kPa`, V: `${vol} mL`, T: 'room temperature', rule: 'pV = 6000' }
	};
}

// ── Step 5: Boyle's law graph ───────────────────────────────────────────────
const BF: Frame = { x: 80, y: 60, w: 330, h: 300, xmin: 0, xmax: 70, ymin: 0, ymax: 700 };

function boyle(): Entities {
	return {
		gAxes: axes(BF, { xstep: 10, ystep: 100, xlabel: 'V (mL)', ylabel: 'p (kPa)' }),
		curve: plot(
			BF,
			sample(BF, (v) => 6000 / v, 80, 6000 / 700, 70),
			{
				tone: 'accent',
				width: 3,
				dots: [60, 100, 30, 200, 20, 300, 10, 600]
			}
		),
		law: panel(
			450,
			80,
			320,
			[
				'$p_1 V_1 = p_2 V_2$',
				'$100 \\times 60 = p_2 \\times 30$',
				'$6000 = p_2 \\times 30$',
				'$p_2 = 6000 \\div 30 = 200$ kPa'
			],
			{ title: 'Boyle’s law', size: 18, highlight: 3 }
		)
	};
}

// ── Step 6: heating a sealed can ────────────────────────────────────────────
const TEMPS = [270, 300, 330, 360, 390];
const CAN = { x: 90, y: 110, w: 240, h: 220 };

function heatCan(t: number) {
	const T = TEMPS.includes(t) ? t : 300;
	const p = Math.round((100 * T) / 300);
	const k = (T - 270) / 30; // 0 … 4
	const len = 8 + 5 * k;
	const out: Entities = {
		can: rect(CAN.x, CAN.y, CAN.w, CAN.h, { fill: 0, width: 5 }),
		canL: text(CAN.x + CAN.w / 2, 88, 'sealed steel can', { size: 17 })
	};
	for (let i = 0; i < 12; i++) {
		const c = i % 4;
		const r = Math.floor(i / 4);
		const x = CAN.x + 30 + 60 * c + jit(i, 9, 8);
		const y = CAN.y + 40 + 70 * r + jit(i, 10, 8);
		out[`c${i}`] = counter(x, y, { r: 10, tone: 'muted' });
		out[`cm${i}`] = motion(x, y, rnd(i, 11) * 2 * Math.PI, 10, len);
	}
	const h = 15 + 5 * k;
	[-50, 0, 50].forEach((dx, i) => {
		const x = CAN.x + CAN.w / 2 + dx;
		out[`fl${i}`] = polygon([x - 14, 380, x + 14, 380, x, 380 - h], { tone: 'error', fill: 0.6 });
	});
	// Thermometer: column top from 300 (270 K) up to 140 (390 K).
	const top = 300 - 40 * k;
	Object.assign(out, {
		tube: rect(395, 110, 24, 225, { fill: 0, width: 2 }),
		column: rect(401, top, 12, 335 - top, { tone: 'error', fill: 0.8, width: 0 }),
		bulb: counter(407, 350, { r: 18, tone: 'error' }),
		tK: text(440, 200, `${T} K`, { size: 20, anchor: 'start' }),
		tC: text(440, 228, `(${T - 273} °C)`, { size: 17, anchor: 'start', bold: false }),
		...gauge('hg', 650, 150, 70, 150, 25, p),
		facts: panel(530, 290, 240, [`T = ${T} K`, `p = ${p} kPa`, 'p ÷ T = 0.33 kPa per K'], {
			size: 17,
			highlight: 2
		})
	});
	return {
		scene: { entities: out },
		metrics: {
			p: `${p} kPa`,
			V: 'fixed',
			T: `${T} K (${T - 273} °C)`,
			rule: 'p ÷ T stays the same'
		}
	};
}

// ── Step 7: pressure against temperature in °C ──────────────────────────────
const TF: Frame = { x: 80, y: 60, w: 440, h: 300, xmin: -300, xmax: 100, ymin: 0, ymax: 140 };
const pAt = (c: number) => (c + 273) / 3;

function kelvinGraph(revealed: boolean): Entities {
	const out: Entities = {
		tAxes: axes(TF, { xstep: 100, ystep: 20, xlabel: 'temperature (°C)', ylabel: 'p (kPa)' }),
		line: plot(TF, [0, pAt(0), 100, pAt(100)], {
			tone: 'accent',
			width: 3,
			dots: [10, pAt(10), 20, pAt(20)]
		}),
		facts: panel(
			550,
			80,
			220,
			revealed
				? ['283 K → 293 K', '$293 \\div 283 = 1.035$', 'about 3.5 % more']
				: ['pressure × ?'],
			{ title: '10 °C → 20 °C', size: 17, highlight: revealed ? 2 : undefined }
		)
	};
	if (revealed) {
		out.ext = plot(TF, [-273, 0, 0, pAt(0)], {
			tone: 'accent',
			width: 2.5,
			dashed: true,
			dots: [-273, 0]
		});
		out.zero1 = text(95, 240, 'absolute zero:', { size: 16, anchor: 'start', tone: 'result' });
		out.zero2 = text(95, 263, '−273 °C = 0 K', { size: 16, anchor: 'start', tone: 'result' });
	}
	return out;
}

// ── Step 8: tyre and pressure cooker ────────────────────────────────────────
type Case = 'tyre' | 'cooker';

function everyday(k: Case) {
	if (k === 'cooker') {
		const out: Entities = {
			pot: rect(110, 180, 240, 170, { tone: 'muted', fill: 0.15, width: 3 }),
			water: rect(113, 292, 234, 55, { tone: 'blue', fill: 0.35, width: 0 }),
			lid: polygon([100, 180, 360, 180, 340, 158, 120, 158], {
				tone: 'muted',
				fill: 0.5,
				width: 3
			}),
			whistle: rect(215, 118, 30, 40, { tone: 'ink', fill: 0.6, width: 2 }),
			potHandle: segment(362, 172, 432, 166, { width: 9 }),
			...Object.fromEntries(
				[-50, 0, 50].map((dx, i) => [
					`ckf${i}`,
					polygon([230 + dx - 14, 392, 230 + dx + 14, 392, 230 + dx, 362], {
						tone: 'error',
						fill: 0.6
					})
				])
			),
			info: panel(
				450,
				100,
				320,
				[
					'Lid sealed: steam trapped',
					'Pressure about 200 kPa',
					'Water boils at about 120 °C',
					'Food cooks faster'
				],
				{ title: 'Pressure cooker', size: 17, highlight: 3 }
			)
		};
		for (let i = 0; i < 18; i++)
			out[`st${i}`] = counter(
				140 + 36 * (i % 6) + jit(i, 12, 4),
				205 + 30 * Math.floor(i / 6) + jit(i, 13, 3),
				{
					r: 8,
					tone: 'muted'
				}
			);
		return {
			scene: { entities: out },
			metrics: {
				p: 'about 200 kPa',
				V: 'fixed',
				T: 'about 393 K (120 °C)',
				rule: 'more pressure, higher boiling point'
			}
		};
	}
	return {
		scene: {
			entities: {
				sun: circle(70, 75, 32, { tone: 'accent', filled: true }),
				road: segment(60, 342, 420, 342, { width: 4, tone: 'muted' }),
				tyreOut: circle(240, 230, 110, { tone: 'ink', filled: true }),
				tyreIn: circle(240, 230, 72, { tone: 'ink' }),
				hub: circle(240, 230, 26, { tone: 'muted', filled: true }),
				info: panel(
					450,
					100,
					320,
					[
						'Morning: 27 °C = 300 K, 300 kPa',
						'Hot road: 57 °C = 330 K',
						'$300 \\times 330 \\div 300 = 330$ kPa'
					],
					{ title: 'Hot day', size: 16, highlight: 2 }
				)
			}
		},
		metrics: { p: '330 kPa', V: 'fixed', T: '330 K (57 °C)', rule: 'p ÷ T stays the same' }
	};
}

// ── Step 9: recap ───────────────────────────────────────────────────────────
function recapScene(): Entities {
	return {
		...gasBox(-30, 0.75, 'rc'),
		fixedT: panel(340, 90, 420, ['$p_1 V_1 = p_2 V_2$', 'half the volume, twice the pressure'], {
			title: 'Fixed temperature',
			size: 18
		}),
		fixedV: panel(340, 225, 420, ['p ÷ T stays the same', 'T in kelvin: add 273 to °C'], {
			title: 'Fixed volume',
			size: 18
		}),
		all: text(400, 395, 'Pressure = particles hitting the walls', { size: 20 })
	};
}

const lesson: LessonInput = {
	id: 'gas-pressure-and-volume',
	title: 'Squeezing a gas: pressure, volume, temperature',
	summary:
		'Seal a syringe and push the plunger to half way. How hard does the air push back? And why do tyres gain pressure on a hot day?',
	level: 'beginner',
	minutes: 9,
	version: 1,
	requires: ['particle-model', 'pressure', 'temperature'],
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
			text: 'Explain why pressure rises with temperature at a fixed volume, and convert °C to kelvin',
			step: 7
		},
		{ text: 'Use these ideas for tyres and pressure cookers', step: 8 }
	],
	steps: [
		{
			short: 'Seal and squeeze',
			chapter: 'problem',
			title: 'Squeeze the air to half: how hard does it push back?',
			body: [
				'A syringe holds 60 mL of air at 100 kPa, the pressure of the air around you. You seal its tip onto a pressure gauge and push the plunger in to 30 mL.',
				'The farther you push, the harder the air pushes back on the plunger. What does the gauge read at 30 mL? And why does a squeezed gas push back at all?'
			],
			callout: {
				kind: 'concept',
				text: 'Pressure is the force on each square metre, $P = F \\div A$, measured in pascals (Pa). 1 kPa = 1000 Pa.'
			},
			changes: [
				'+ syringe sealed onto a gauge',
				'+ plunger pushed from 60 mL to 30 mL',
				'+ the question'
			],
			metrics: { p: '?', V: '30 mL', T: 'room temperature', rule: '?' },
			scene: {
				entities: {
					...syringe(30, true),
					...gauge('gg', G.x, G.y, G.r, 600, 100, null),
					startL: text(BX, 135, 'Start: 60 mL at 100 kPa', { size: 18, anchor: 'start' }),
					nowL: text(BX, 270, 'Now: 30 mL', { size: 18, anchor: 'start' }),
					q: text(400, 390, 'Half the space. How much pressure?', { size: 22, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Billions of hits',
			chapter: 'explore',
			title: 'Pressure is particles hitting the walls',
			body: [
				'Air particles fly about at around 500 m/s. Each time one hits a wall, it gives the wall a tiny push. About $3 \\times 10^{23}$ hits on every square centimetre each second add up to a steady push: the gas <b>pressure</b>.',
				'The air around you presses with about 100 kPa: 10 N on every square centimetre, like a 1 kg bag sitting on your fingernail. You don’t feel it because air presses on you from all sides, and from inside you too.'
			],
			callout: {
				kind: 'concept',
				text: 'The particles hit every wall the same way, so a gas pushes equally on all the walls of its container: up, down and sideways.'
			},
			changes: [
				'− syringe and gauge',
				'+ box of gas particles hitting the walls',
				'+ the size of air pressure'
			],
			metrics: { p: '100 kPa', V: '?', T: 'room temperature', rule: '?' },
			scene: {
				entities: {
					...gasBox(),
					air: panel(
						430,
						100,
						340,
						[
							'Pressure about 100 kPa',
							'= 100 000 N on each m²',
							'= 10 N on each cm²',
							'about $3 \\times 10^{23}$ hits',
							'on each cm² every second'
						],
						{ title: 'Air around you', size: 17 }
					)
				}
			}
		},
		{
			short: 'Half the space',
			chapter: 'predict',
			title: 'Half the volume: what happens to the pressure?',
			body: [
				'You push the same air from 60 mL into 30 mL, keeping its temperature the same. What happens to the pressure?'
			],
			revealBody: [
				'The same particles, at the same speed, now share half the space. Each one gets back to a wall twice as often, so every square centimetre of wall gets <b>twice as many hits</b> each second.',
				'The pressure doubles: 100 kPa becomes 200 kPa. That is the gauge reading in the syringe.'
			],
			changes: [
				'− box and panel',
				'+ 60 mL box and 30 mL box with the same particles',
				'~ (after you answer) twice the hits; 200 kPa'
			],
			metrics: { p: '?', V: '30 mL', T: 'room temperature', rule: '?' },
			predict: {
				question: 'The same air goes from 60 mL to 30 mL at the same temperature. Its pressure…',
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
							metrics: { p: '200 kPa', V: '30 mL', T: 'room temperature', rule: '?' }
						}
					: {}
		},
		{
			short: 'Slide the plunger',
			chapter: 'explore',
			title: 'Push in, pull out, watch the gauge',
			body: [
				'Slide the plunger in and out. Watch the gauge and the card.',
				'Push to 30 mL and the pressure doubles to 200 kPa. Push to 20 mL, a third of the space, and it triples to 300 kPa. Pull back to 60 mL and it falls to 100 kPa again. Whatever you do, <b>pressure × volume stays 6000</b>.'
			],
			callout: {
				kind: 'insight',
				text: 'As the volume goes down, the pressure goes up, and by the same factor: half the volume, twice the pressure; a sixth of the volume, six times the pressure.'
			},
			changes: [
				'− the two boxes',
				'+ syringe and gauge with particles',
				'+ slider for the plunger',
				'+ p × V card'
			],
			metrics: squeeze(60).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'vol', label: 'Volume (mL)', min: 10, max: 60, value: 60, snaps: VOLS }]
			},
			scene: squeeze(60).scene,
			live: (v) => squeeze(Number(v.vol))
		},
		{
			short: 'Boyle’s law',
			chapter: 'derive',
			title: 'Pressure × volume stays the same',
			body: [
				'Why must p × V stay the same? Squash the gas into a third of the space and each particle hits the walls 3 times as often, so the pressure is 3 times as big. The volume is divided by 3 and the pressure multiplied by 3: their product does not change.',
				'This is <b>Boyle’s law</b>: for a fixed amount of gas at a fixed temperature, pressure × volume stays the same. Pressure is inversely proportional to volume, so the graph is a curve that falls steeply, then levels off.'
			],
			callout: {
				kind: 'tip',
				text: 'Any units work in $p_1 V_1 = p_2 V_2$, as long as both sides use the same ones: kPa and mL here.'
			},
			changes: ['− the syringe', '+ graph of p against V', '+ Boyle’s law working'],
			metrics: { p: '200 kPa', V: '30 mL', T: 'room temperature', rule: 'pV stays the same' },
			scene: { entities: boyle() }
		},
		{
			short: 'Heat it up',
			chapter: 'explore',
			title: 'Hotter gas pushes harder',
			body: [
				'Now keep the volume fixed: air sealed in a rigid steel can. Heat it and its particles move faster. They hit the walls more often and harder, so the pressure rises.',
				'Slide the temperature. From 300 K to 330 K, the temperature goes up by a tenth, and so does the pressure: 100 kPa to 110 kPa. At a fixed volume, <b>pressure is proportional to temperature in kelvin</b>: p ÷ T stays the same.'
			],
			callout: {
				kind: 'concept',
				text: 'Kelvin (K) is the temperature scale for gases. To change °C into kelvin, add 273: 27 °C is 300 K.'
			},
			changes: [
				'− graph and panel',
				'+ a sealed can on a flame, a thermometer and a gauge',
				'+ slider for the temperature'
			],
			metrics: heatCan(300).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'T', label: 'Temperature (K)', min: 270, max: 390, step: 30, value: 300 }]
			},
			scene: heatCan(300).scene,
			live: (v) => heatCan(Number(v.T))
		},
		{
			short: 'Why kelvin?',
			chapter: 'predict',
			title: 'Double the °C, double the pressure?',
			body: [
				'Air in a sealed can is warmed from 10 °C to 20 °C. The temperature in °C has doubled. What happens to the pressure?'
			],
			revealBody: [
				'In kelvin, 10 °C is 283 K and 20 °C is 293 K. That is only a small step up: $293 \\div 283 = 1.035$, so the pressure rises by <b>about 3.5 %</b>.',
				'Follow the line down: the pressure would reach zero at −273 °C. This is <b>absolute zero</b>, the coldest anything can be, where particles have the least motion possible. The kelvin scale starts there: 0 K = −273 °C.'
			],
			callout: {
				kind: 'warn',
				text: 'Never put °C into a gas law. 0 °C is only the temperature where water freezes, not where particles stop. Change to kelvin first by adding 273.'
			},
			changes: [
				'− can and flame',
				'+ graph of pressure against temperature in °C',
				'~ (after you answer) the line runs down to absolute zero'
			],
			metrics: { p: '?', V: 'fixed', T: '10 °C → 20 °C', rule: 'p ÷ T stays the same' },
			predict: {
				question: 'Air in a sealed can goes from 10 °C to 20 °C. Its pressure…',
				choices: [
					{
						text: 'doubles',
						hint: '0 °C is not where particles stop moving. Turn the temperatures into kelvin first: add 273.'
					},
					{ text: 'goes up by about 3.5 %', correct: true },
					{
						text: 'stays the same',
						hint: 'Warmer particles move faster and hit the walls harder, so the pressure must rise.'
					},
					{
						text: 'halves',
						hint: 'Heating makes particles faster, so they push harder, not less.'
					}
				]
			},
			scene: { entities: kelvinGraph(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: kelvinGraph(true) },
							metrics: {
								p: '3.5 % more',
								V: 'fixed',
								T: '283 K → 293 K',
								rule: 'p ÷ T stays the same'
							}
						}
					: {}
		},
		{
			short: 'Tyres and cookers',
			chapter: 'insight',
			title: 'Hot tyres and pressure cookers',
			body: [
				'On a hot day, a tyre warms from 27 °C to 57 °C. Its volume hardly changes, so its pressure rises from 300 kPa to 330 kPa. That is why you check tyre pressures when the tyres are cold.',
				'A pressure cooker’s sealed lid traps the steam, so the pressure inside climbs to about 200 kPa. At that pressure water boils at about 120 °C instead of 100 °C, so dal and rice cook faster. The whistle lifts to let steam out when the pressure gets too high.'
			],
			callout: {
				kind: 'tip',
				text: 'A tyre gauge shows how much more than the outside air the tyre pushes: 300 kPa inside reads as 200 kPa, and 330 kPa reads as 230 kPa.'
			},
			changes: ['− the graph', '+ switch: tyre or pressure cooker'],
			metrics: everyday('tyre').metrics,
			interact: {
				kind: 'toggle',
				key: 'case',
				label: 'Picture',
				value: 'tyre',
				options: [
					{ value: 'tyre', label: 'Tyre' },
					{ value: 'cooker', label: 'Pressure cooker' }
				]
			},
			scene: everyday('tyre').scene,
			live: (v) => everyday(String(v.case) === 'cooker' ? 'cooker' : 'tyre')
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Gas <b>pressure</b> comes from particles hitting the walls of their container.</li><li><b>Boyle’s law:</b> at a fixed temperature, pressure × volume stays the same. Half the volume, twice the pressure.</li><li>At a fixed volume, pressure is proportional to temperature in <b>kelvin</b>. Hotter particles hit harder and more often.</li><li>Always use kelvin in gas laws: K = °C + 273. Absolute zero is 0 K = −273 °C.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: waves. Sound is a wave of squeezed and stretched air, and waves carry energy without carrying the stuff along.'
			},
			changes: ['− tyre and cooker', '+ gas box and the two rules'],
			metrics: {
				p: 'particles hitting walls',
				V: 'pV fixed at fixed T',
				T: 'in kelvin',
				rule: 'p ÷ T fixed at fixed V'
			},
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'Air in a syringe is at 120 kPa in 50 mL. The plunger is pulled out to 75 mL at the same temperature. What is the new pressure, in kPa?',
			answer: 80,
			unit: 'kPa',
			explain: '$p_1V_1 = p_2V_2$: $120 \\times 50 = p_2 \\times 75$, so $p_2 = 80$ kPa.'
		},
		{
			kind: 'choice',
			question: 'After a long drive, the pressure in a car tyre is higher. Why?',
			choices: [
				{ text: 'The air leaks in' },
				{
					text: 'The air is hotter, so its particles hit the walls harder and more often',
					correct: true
				},
				{ text: 'The tyre gets bigger' },
				{ text: 'The particles get bigger' }
			],
			explain: 'At nearly fixed volume, pressure rises with the temperature in kelvin.'
		}
	]
};

export default lesson;
