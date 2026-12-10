import type { Entity } from '@dfs/engine';
import { circle, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/botany/README.md, module 07, water-potential.
 * Facts (NCERT Class 11 "Transport in Plants" 11.2 (rationalised, still in
 * ISC, TN, A Level 9700); Campbell ch. 36; Taiz & Zeiger): water potential Ψw
 * (psi), in pascals (MPa); pure water at atmospheric pressure has Ψw = 0 by
 * definition; dissolving solutes lowers it (solute or osmotic potential Ψs,
 * always negative); pressure greater than atmospheric raises it (pressure
 * potential Ψp, positive in a turgid cell: turgor pressure; negative under
 * tension, as in xylem); Ψw = Ψs + Ψp; water moves from higher (less
 * negative) to lower (more negative) Ψw. 1 MPa ≈ 9.9 atm, "about ten times
 * atmospheric pressure". 0.1 mol/L sucrose: Ψs = −CRT ≈ −(100)(8.314)(293) Pa
 * ≈ −0.24 MPa at 20 °C. Plasmolysis: protoplast shrinks from the wall in a
 * hypertonic solution; incipient plasmolysis: just starting, Ψp = 0, so the
 * outside Ψ equals the cell's Ψs: the basis of the A Level practical
 * (onion or Rhoeo epidermis in a series of sucrose solutions; the solution in
 * which about half the cells are plasmolysed gives the sap's Ψs). Salty soil
 * or too much fertiliser lowers soil Ψw below the root's, so water leaves the
 * roots ("fertiliser burn").
 *
 * All pictures (pots, Ψ scale, cells, soil) are built from generic shapes.
 * The worked numbers are illustrative, chosen to be typical in size.
 */

type Entities = Record<string, Entity>;

const f1 = (v: number) => (v === 0 ? '0' : (v > 0 ? '+' : '−') + Math.abs(v).toFixed(1));

// ── Step 1: two pots ────────────────────────────────────────────────────────
function pot(id: string, cx: number, droop: boolean): Entities {
	const out: Entities = {
		[`${id}Pot`]: polygon([cx - 60, 320, cx + 60, 320, cx + 45, 400, cx - 45, 400], {
			tone: 'accent',
			fill: 0.3,
			width: 2
		}),
		[`${id}Soil`]: segment(cx - 58, 328, cx + 58, 328, { tone: 'accent', width: 3 })
	};
	if (!droop) {
		out[`${id}St`] = segment(cx, 320, cx, 140, { tone: 'result', width: 5 });
		[
			[230, -1],
			[190, 1],
			[150, -1]
		].forEach(([y, s], i) => {
			out[`${id}Lf${i}`] = polygon(
				[cx, y!, cx + s! * 40, y! - 34, cx + s! * 78, y! - 40, cx + s! * 44, y! - 8],
				{
					tone: 'result',
					fill: 0.45,
					width: 1.5
				}
			);
		});
	} else {
		out[`${id}St`] = polygon([cx, 320, cx + 6, 260, cx + 24, 215, cx + 52, 200], {
			tone: 'result',
			width: 5,
			open: true
		});
		[
			[cx + 2, 280, -1],
			[cx + 12, 240, 1],
			[cx + 40, 205, 1]
		].forEach(([x, y, s], i) => {
			out[`${id}Lf${i}`] = polygon(
				[x!, y!, x! + s! * 26, y! + 22, x! + s! * 34, y! + 62, x! + s! * 10, y! + 30],
				{
					tone: 'given',
					fill: 0.4,
					width: 1.5
				}
			);
		});
	}
	return out;
}

function opening(): Entities {
	return {
		...pot('a', 200, false),
		...pot('b', 480, true),
		aT: text(200, 425, 'watered with tap water', { size: 16, tone: 'blue' }),
		bT: text(480, 425, 'watered with salty water', { size: 16, tone: 'error' }),
		q: text(680, 200, '?', { size: 60, tone: 'unknown' }),
		qT: text(680, 270, 'Water at the roots,', { size: 17, tone: 'unknown' }),
		qT2: text(680, 296, 'yet it wilts.', { size: 17, tone: 'unknown' })
	};
}

// ── Steps 2–4: the Ψ scale ──────────────────────────────────────────────────
const TOP = 70;
const BOT = 370;
const MIN = -1.5;
const SX = 110;
const sy = (v: number) => Math.round(TOP + (v / MIN) * (BOT - TOP));

function scale(): Entities {
	const out: Entities = {
		axis: segment(SX, BOT + 10, SX, TOP - 20, { tone: 'ink', width: 2.5, arrow: 'end' }),
		axT: text(SX, 32, 'Ψ (MPa)', { size: 16 }),
		hi: text(SX - 14, TOP + 50, 'higher', { size: 14, tone: 'muted', anchor: 'end' }),
		lo: text(SX - 14, BOT - 50, 'lower', { size: 14, tone: 'muted', anchor: 'end' })
	};
	[0, -0.5, -1, -1.5].forEach((v, i) => {
		out[`tk${i}`] = segment(SX - 8, sy(v), SX + 8, sy(v), { tone: 'ink', width: 2 });
		out[`tl${i}`] = text(SX - 14, sy(v) + 5, f1(v), { size: 15, anchor: 'end' });
	});
	return out;
}

function marker(
	id: string,
	v: number,
	label: string,
	tone: 'blue' | 'given' | 'error' | 'result' | 'unknown',
	x = 200
): Entities {
	return {
		[`${id}D`]: circle(SX, sy(v), 7, { tone, filled: true }),
		[`${id}L`]: segment(SX + 10, sy(v), x - 8, sy(v), { tone: 'muted', width: 1.2, dashed: true }),
		[`${id}T`]: text(x, sy(v) + 5, label, { size: 16, tone, anchor: 'start' })
	};
}

function pureWater(): Entities {
	return {
		...scale(),
		...marker('pw', 0, 'pure water: Ψ = 0, the top of the scale', 'blue'),
		info: panel(
			250,
			170,
			500,
			[
				'Measured as a pressure, in megapascals (MPa)',
				'1 MPa is about ten times the pressure of the air',
				'Water moves from higher Ψ to lower Ψ'
			],
			{ title: 'Water potential, Ψ (psi)', size: 16, lineH: 40 }
		)
	};
}

function sugarDots(id: string, x: number, y: number, n: number): Entities {
	const out: Entities = {};
	for (let i = 0; i < n; i++)
		out[`${id}${i}`] = circle(x + (i % 4) * 18, y + Math.floor(i / 4) * 16, 5, {
			tone: 'given',
			filled: true
		});
	return out;
}

function solutes(): Entities {
	return {
		...scale(),
		...marker('pw', 0, 'pure water', 'blue'),
		...marker('w1', -0.4, 'a weak sugar solution', 'given'),
		...marker('w2', -1.2, 'a strong sugar solution', 'given'),
		...sugarDots('d1', 430, sy(-0.4) - 2, 3),
		...sugarDots('d2', 430, sy(-1.2) - 10, 11),
		eq: text(600, 110, 'Ψs is always negative', { size: 18, tone: 'given' })
	};
}

// ── Box cells ──────────────────────────────────────────────────────────────
/** Superellipse points: p large = box, p = 2 = ellipse. */
function blob(cx: number, cy: number, rx: number, ry: number, p: number): number[] {
	const pts: number[] = [];
	for (let i = 0; i < 28; i++) {
		const t = (i / 28) * Math.PI * 2;
		const c = Math.cos(t);
		const s = Math.sin(t);
		pts.push(
			Math.round(cx + rx * Math.sign(c) * Math.abs(c) ** (2 / p)),
			Math.round(cy + ry * Math.sign(s) * Math.abs(s) ** (2 / p))
		);
	}
	return pts;
}

/** A plant cell, W × H; shrink 1 = protoplast fills the wall, < 1 = plasmolysed. */
function boxCell(
	id: string,
	cx: number,
	cy: number,
	W: number,
	H: number,
	shrink: number
): Entities {
	const k = Math.max(0, Math.min(1, (shrink - 0.85) / 0.15));
	const p = 2 + 8 * k;
	const rx = (W / 2 - 5) * shrink;
	const ry = (H / 2 - 5) * shrink;
	return {
		[`${id}W`]: rect(cx - W / 2, cy - H / 2, W, H, { tone: 'result', fill: 0.05, width: 4 }),
		[`${id}P`]: polygon(blob(cx, cy, rx, ry, p), { tone: 'teal', fill: 0.15, width: 2 }),
		[`${id}V`]: polygon(blob(cx + rx * 0.1, cy, rx * 0.66, ry * 0.62, Math.max(2, p - 2)), {
			tone: 'blue',
			fill: 0.3,
			width: 1.5
		}),
		[`${id}N`]: circle(
			Math.round(cx - rx * 0.78),
			cy,
			Math.max(4, Math.round(Math.min(rx, ry) * 0.14)),
			{
				tone: 'unknown',
				filled: true
			}
		)
	};
}

function pressure(): Entities {
	const out: Entities = {
		...scale(),
		...marker('s', -0.8, 'Ψs of the sap: −0.8', 'given', 200),
		...marker('w', -0.3, 'Ψw of the cell: −0.3', 'unknown', 200),
		up: segment(SX + 30, sy(-0.8) - 6, SX + 30, sy(-0.3) + 8, {
			tone: 'result',
			width: 4,
			arrow: 'end'
		}),
		upT: text(SX + 42, sy(-0.55) + 5, 'Ψp = +0.5', { size: 16, tone: 'result', anchor: 'start' }),
		...boxCell('c', 590, 220, 280, 180, 1)
	};
	(
		[
			[590, 152, 590, 120],
			[590, 288, 590, 320],
			[490, 220, 444, 220],
			[690, 220, 736, 220]
		] as const
	).forEach(([a, b, c, d], i) => {
		out[`pa${i}`] = segment(a, b, c, d, { tone: 'result', width: 3, arrow: 'end' });
	});
	out.cT = text(590, 360, 'a turgid cell: the wall pushes back', { size: 16, tone: 'result' });
	return out;
}

// ── Step 5: two cells ──────────────────────────────────────────────────────
function twoCells(): Entities {
	return {
		...boxCell('a', 220, 170, 220, 150, 1),
		...boxCell('b', 580, 170, 220, 150, 1),
		aT: text(220, 70, 'cell A', { size: 18 }),
		bT: text(580, 70, 'cell B', { size: 18 }),
		flow: segment(480, 170, 320, 170, { tone: 'blue', width: 5, arrow: 'end' }),
		flowT: text(400, 140, 'water', { size: 16, tone: 'blue' }),
		aV: panel(110, 260, 220, ['Ψs = −1.0', 'Ψp = +0.6', 'Ψw = −0.4'], {
			size: 17,
			lineH: 34,
			highlight: 2
		}),
		bV: panel(470, 260, 220, ['Ψs = −0.5', 'Ψp = +0.2', 'Ψw = −0.3'], {
			size: 17,
			lineH: 34,
			highlight: 2
		}),
		unit: text(400, 420, 'all values in MPa', { size: 14, tone: 'muted' })
	};
}

// ── Step 6: a cell in a solution (slider) ──────────────────────────────────
const SAP = -0.6;

function bath(out: number) {
	const v = Math.round(out * 10) / 10;
	const psiP = Math.max(0, v - SAP);
	const shrink = v >= SAP ? 1 : 1 - Math.min(0.4, (SAP - v) * 0.55);
	const state = v > SAP ? 'turgid' : v === SAP ? 'incipient plasmolysis' : 'plasmolysed';
	// The cell starts limp: Ψp = 0, so Ψw = Ψs = SAP.
	const dir = v > SAP ? 'in' : v < SAP ? 'out' : 'none';
	const e: Entities = {
		bathBox: rect(240, 60, 520, 330, {
			tone: 'blue',
			fill: 0.08 + Math.min(0.3, -v * 0.2),
			width: 2
		}),
		...boxCell('c', 500, 225, 300, 190, shrink),
		bT: text(500, 40, `outside solution: Ψ = ${f1(v)} MPa`, { size: 18, tone: 'blue' }),
		st: text(500, 418, state, {
			size: 19,
			tone: state === 'plasmolysed' ? 'error' : state === 'turgid' ? 'blue' : 'unknown'
		}),
		sap: panel(
			30,
			120,
			190,
			[`sap Ψs: ${f1(SAP)}`, `Ψp: ${f1(psiP)}`, `cell Ψw: ${f1(SAP + psiP)}`],
			{
				size: 16,
				lineH: 34,
				title: 'once settled'
			}
		)
	};
	if (dir !== 'none') {
		const ins = dir === 'in';
		e.w1 = segment(ins ? 280 : 340, 225, ins ? 340 : 280, 225, {
			tone: 'blue',
			width: 4,
			arrow: 'end'
		});
		e.w2 = segment(ins ? 720 : 660, 225, ins ? 660 : 720, 225, {
			tone: 'blue',
			width: 4,
			arrow: 'end'
		});
		e.wT = text(310, 200, ins ? 'in' : 'out', { size: 16, tone: 'blue' });
	}
	return {
		scene: { entities: e },
		metrics: { rule: 'high Ψ → low Ψ', cell: state }
	};
}

// ── Step 7: finding the sap's Ψs ────────────────────────────────────────────
function series(): Entities {
	const out: Entities = {};
	(
		[
			[0, 1, 'none'],
			[-0.4, 1, 'none'],
			[-0.6, 0.97, 'half'],
			[-1.0, 0.75, 'all']
		] as const
	).forEach(([v, sh, n], i) => {
		const x = 115 + i * 190;
		out[`sol${i}`] = text(x, 60, `${f1(v)} MPa`, { size: 17, tone: 'blue' });
		Object.assign(out, boxCell(`k${i}`, x, 170, 150, 110, sh));
		out[`n${i}`] = text(
			x,
			260,
			n === 'none' ? 'none plasmolysed' : n === 'half' ? 'about half' : 'all plasmolysed',
			{
				size: 15,
				tone: n === 'half' ? 'unknown' : n === 'all' ? 'error' : 'muted'
			}
		);
	});
	out.arrowT = text(115 + 2 * 190, 300, 'incipient plasmolysis:', { size: 16, tone: 'unknown' });
	out.arrowT2 = text(115 + 2 * 190, 324, 'sap Ψs ≈ −0.6 MPa', { size: 16, tone: 'unknown' });
	out.cap = text(
		400,
		400,
		'Strips of onion skin in a series of sugar solutions, under a microscope',
		{ size: 15, bold: false }
	);
	return out;
}

// ── Step 8: roots in fresh and salty soil ──────────────────────────────────
function soils(): Entities {
	const side = (id: string, x: number, salty: boolean): Entities => {
		const out: Entities = {
			[`${id}S`]: rect(x - 170, 90, 340, 260, {
				tone: 'accent',
				fill: salty ? 0.22 : 0.1,
				width: 2
			}),
			...boxCell(`${id}c`, x, 220, 200, 120, salty ? 0.78 : 1),
			[`${id}T`]: text(x, 60, salty ? 'salty soil: Ψ = −1.5' : 'moist soil: Ψ = −0.1', {
				size: 18,
				tone: salty ? 'error' : 'blue'
			}),
			[`${id}R`]: text(x, 380, 'root cell: Ψw about −0.6', { size: 15, bold: false }),
			[`${id}Res`]: text(x, 410, salty ? 'water leaves the root' : 'water enters the root', {
				size: 17,
				tone: salty ? 'error' : 'blue'
			})
		};
		const ins = !salty;
		out[`${id}a1`] = segment(ins ? x - 160 : x - 110, 220, ins ? x - 110 : x - 160, 220, {
			tone: 'blue',
			width: 4,
			arrow: 'end'
		});
		out[`${id}a2`] = segment(ins ? x + 160 : x + 110, 220, ins ? x + 110 : x + 160, 220, {
			tone: 'blue',
			width: 4,
			arrow: 'end'
		});
		if (salty)
			for (let i = 0; i < 8; i++)
				out[`${id}na${i}`] = circle(x - 150 + i * 42, i % 2 ? 120 : 320, 5, {
					tone: 'error',
					filled: true
				});
		return out;
	};
	return { ...side('f', 200, false), ...side('s', 600, true) };
}

const M0 = { rule: '?', cell: '?' };
const M1 = { rule: 'high Ψ → low Ψ', cell: '?' };

const lesson: LessonInput = {
	id: 'water-potential',
	title: 'Water potential: which way will water flow?',
	summary:
		'Water a plant and it perks up; water it with salty water and it wilts. One number, water potential, predicts which way water moves between soil, cells and air.',
	level: 'intermediate',
	minutes: 11,
	version: 1,
	requires: ['membrane-transport'],
	metrics: [
		{ key: 'rule', label: 'Water moves' },
		{ key: 'cell', label: 'The cell is' }
	],
	goals: [
		{ text: 'Say what water potential is and why pure water has the highest value', step: 2 },
		{ text: 'Explain solute potential and pressure potential', step: 4 },
		{ text: 'Use Ψw = Ψs + Ψp to predict the direction of water flow', step: 5 },
		{ text: 'Explain plasmolysis and incipient plasmolysis', step: 7 }
	],
	steps: [
		{
			short: 'Salty water',
			chapter: 'problem',
			title: 'Water at the roots, yet it wilts',
			body: [
				'Water a pot plant with tap water and it stands firm. Water an identical plant with salty water and within hours it droops, even though its soil is soaking wet. Gardeners see the same with too much fertiliser: the roots are “burnt”.',
				'<b>How can a plant standing in water be short of water?</b> To answer, we need a way to say which way water will move.'
			],
			changes: ['+ two potted plants, one watered with salty water'],
			metrics: M0,
			scene: { entities: opening() }
		},
		{
			short: 'Water potential',
			chapter: 'explore',
			title: 'A height for water',
			body: [
				'Water behaves as if it runs downhill. Scientists measure how “high” water stands by its <b>water potential</b>, written Ψ (the Greek letter psi). It is a pressure, measured in <b>megapascals</b> (MPa).',
				'<b>Pure water</b>, at normal air pressure, is set at <b>zero</b>. Most water in a plant is lower than that, so its Ψ is a negative number. Water always moves from <b>higher Ψ to lower Ψ</b>: from less negative to more negative.'
			],
			changes: ['− pots', '+ a scale of water potential', '+ pure water at the top, at 0'],
			metrics: M1,
			scene: { entities: pureWater() }
		},
		{
			short: 'Solutes',
			chapter: 'explore',
			title: 'Dissolved things pull Ψ down',
			body: [
				'Dissolve sugar or salt in water and the water is diluted by the dissolved particles, so it has less tendency to move than pure water. The water potential drops below zero. The more you dissolve, the lower it goes.',
				'This part is the <b>solute potential</b>, Ψs (also called osmotic potential). Pure water has Ψs = 0, so for any solution Ψs is <b>negative</b>. Osmosis, which you met earlier, is water running down this slope.'
			],
			callout: {
				kind: 'tip',
				text: 'For scale: a 0.1 mol/L sucrose solution has a Ψs of about −0.24 MPa at 20 °C.'
			},
			changes: ['+ a weak and a strong sugar solution on the scale'],
			metrics: M1,
			scene: { entities: solutes() }
		},
		{
			short: 'Pressure',
			chapter: 'explore',
			title: 'Pressure pushes Ψ up',
			body: [
				'Squeeze water and you raise its water potential. Inside a plant cell, water swells the cell until the stiff <b>cell wall</b> pushes back. That push is <b>turgor pressure</b>, and its effect is the <b>pressure potential</b>, Ψp. In a firm, turgid cell Ψp is <b>positive</b>.',
				'So a cell’s water potential is the two added together. If the sap has Ψs = −0.8 and the wall pushes with Ψp = +0.5, the cell’s Ψw is −0.3 MPa.'
			],
			callout: {
				kind: 'concept',
				text: 'Pressure can be negative too. Water being pulled up the xylem is under tension, so its Ψp is below zero. That matters in the lesson on tall trees.'
			},
			changes: ['− solutions', '+ a turgid cell', '+ Ψs and Ψp added on the scale'],
			metrics: M1,
			scene: { entities: pressure() }
		},
		{
			short: 'Two cells',
			chapter: 'technique',
			title: 'Worked example: which way?',
			body: [
				'The rule in one line: $\\Psi_w = \\Psi_s + \\Psi_p$, and water flows towards the <b>lower</b> (more negative) $\\Psi_w$.',
				'Cell A: $-1.0 + 0.6 = -0.4$ MPa. Cell B: $-0.5 + 0.2 = -0.3$ MPa. A is lower, so water flows <b>from B into A</b>, even though A is already under more pressure.'
			],
			callout: {
				kind: 'warn',
				text: 'Do not compare only the pressures or only the solutes. Add them first: only Ψw decides the direction.'
			},
			changes: ['− scale', '+ two neighbouring cells with their values', '+ the direction of flow'],
			metrics: M1,
			scene: { entities: twoCells() }
		},
		{
			short: 'In a bath',
			chapter: 'explore',
			title: 'One cell, many solutions',
			body: [
				'Take a limp cell, its wall not pushing at all (Ψp = 0), whose sap has Ψs = −0.6 MPa. Drop it into different solutions: drag the slider. In pure water or a weak solution, water flows in until the wall pushes back hard enough to match the outside: the cell is <b>turgid</b>.',
				'In a solution lower than −0.6, water flows out. The wall cannot pull, so Ψp stays at zero and the living contents shrink away from the wall: the cell is <b>plasmolysed</b>. The gap fills with the outside solution, because the wall lets it through.'
			],
			callout: {
				kind: 'tip',
				text: 'This is a simplified model: real sap gets a little more concentrated as the cell loses water.'
			},
			changes: ['− two cells', '+ one cell in a bath', '+ slider: the bath’s water potential'],
			metrics: bath(-0.2).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{
						key: 'out',
						label: 'Ψ of the outside solution (MPa)',
						min: -1.2,
						max: 0,
						step: 0.1,
						value: -0.2
					}
				]
			},
			scene: bath(-0.2).scene,
			live: (v) => bath(Number(v.out))
		},
		{
			short: 'Measure it',
			chapter: 'prove',
			title: 'Finding the Ψs of real cells',
			body: [
				'At exactly −0.6 the contents just begin to pull away from the corners. This is <b>incipient plasmolysis</b>: Ψp has reached zero, so the outside solution’s Ψ equals the sap’s Ψs.',
				'That gives a classic experiment. Put strips of red onion skin into a series of sugar solutions and count plasmolysed cells under a microscope. The solution in which about <b>half</b> the cells are plasmolysed tells you the average Ψs of their sap.'
			],
			changes: ['− slider', '+ four strips in four solutions', '+ the half-plasmolysed one marked'],
			metrics: { rule: 'high Ψ → low Ψ', cell: 'incipient plasmolysis' },
			scene: { entities: series() }
		},
		{
			short: 'The answer',
			chapter: 'insight',
			title: 'Why salty water wilts a plant',
			body: [
				'Moist garden soil has a water potential close to zero, higher than the root cells, so water flows <b>into</b> the root. Salty water or a heap of fertiliser makes the soil water’s Ψ <b>lower</b> than the root’s.',
				'Now water flows <b>out</b> of the roots. The plant cannot take up water from wet soil, its cells go flaccid, and it wilts. That is “fertiliser burn”.'
			],
			callout: {
				kind: 'warn',
				text: 'Salt does not “suck” water. Water moves by itself to where its potential is lower, and the salt is what lowered it.'
			},
			changes: ['− onion cells', '+ a root cell in moist soil and in salty soil'],
			metrics: { rule: 'high Ψ → low Ψ', cell: 'flaccid in salty soil' },
			scene: { entities: soils() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Water potential</b> Ψ, in MPa, says how freely water can move. <b>Pure water = 0</b>; most values in a plant are negative.</li><li>Water flows from <b>higher Ψ to lower Ψ</b>.</li><li><b>Solute potential</b> Ψs: always negative, more so with more solute.</li><li><b>Pressure potential</b> Ψp: positive in a turgid cell (turgor), negative under tension.</li><li>$\\Psi_w = \\Psi_s + \\Psi_p$.</li><li><b>Plasmolysis</b>: contents shrink from the wall; at <b>incipient plasmolysis</b> Ψp = 0, so Ψw = Ψs.</li><li>Salty soil has a lower Ψ than roots, so water leaves them and the plant wilts.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: follow water from the soil into the root, and meet the gatekeeper ring that decides what gets in.'
			},
			changes: ['~ the two cells and their values again'],
			metrics: { rule: 'high Ψ → low Ψ', cell: 'flaccid in salty soil' },
			scene: { entities: twoCells() }
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'A cell has a solute potential of −0.9 MPa and a pressure potential of +0.35 MPa. What is its water potential, in MPa?',
			answer: -0.55,
			tolerance: 0.005,
			unit: 'MPa',
			explain: '$\\Psi_w = \\Psi_s + \\Psi_p = -0.9 + 0.35 = -0.55$ MPa.'
		},
		{
			kind: 'choice',
			question: 'Cell X has Ψw = −0.7 MPa and its neighbour Y has Ψw = −0.4 MPa. What happens?',
			choices: [
				{ text: 'Water moves from X to Y, because X has more water' },
				{ text: 'Water moves from Y to X', correct: true },
				{ text: 'No water moves until their solute potentials are equal' }
			],
			explain:
				'Water moves towards the lower (more negative) water potential, here from Y (−0.4) to X (−0.7).'
		},
		{
			kind: 'choice',
			question:
				'In a plasmolysed cell, what fills the space between the cell wall and the shrunken contents?',
			choices: [
				{ text: 'Air' },
				{ text: 'Pure water from the vacuole' },
				{ text: 'The outside solution, which passes through the wall', correct: true },
				{ text: 'Nothing: it is a vacuum' }
			],
			explain:
				'The cell wall is freely permeable, so the outside solution flows in to fill the gap.'
		},
		{
			kind: 'choice',
			question: 'At incipient plasmolysis, which statement is true?',
			choices: [
				{ text: 'Ψp = 0, so the cell’s Ψw equals its Ψs', correct: true },
				{ text: 'Ψs = 0, so the cell’s Ψw equals its Ψp' },
				{ text: 'Ψw = 0, so no water moves' }
			],
			explain: 'The wall has just stopped pushing, so pressure potential is zero and Ψw = Ψs.'
		}
	]
};

export default lesson;
