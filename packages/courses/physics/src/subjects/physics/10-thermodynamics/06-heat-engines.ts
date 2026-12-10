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
 * Storyboard: curriculum/10-thermodynamics/06-heat-engines.md
 * No physics kit yet: the cylinder is the pump from thermodynamic-processes
 * (open barrel polygon, piston rect, rod, particles pt0…pt9), with a flame
 * (three polygons) or a cold-water block under it. The engine diagram (hot box,
 * engine circle, cold box) uses fat polygon arrows (ids aQH, aW, aQC) whose
 * widths show the energies. The power station is a boiler rect, a turbine
 * circle and a waisted cooling-tower polygon.
 *
 * Toy engine (air, ΔU = 5/2 Δ(pV), 1 kPa × 1 L = 1 J): A (1.0 L, 100 kPa,
 * 300 K) → B (1.0, 200, 600 K) → C (2.0, 200, 1200 K) → D (2.0, 100, 600 K).
 * Q: +250, +700, −500, −350 J; W: 0, +200, 0, −100 J. Q_H = 950 J,
 * Q_C = 850 J, W = 100 J, η = 10.5%. Carnot loop: nR = 0.5 J/K, 400 K / 300 K,
 * adiabatic volume ratio (4/3)^2.5 = 2.053, η = 25%. Power station: 800 K
 * steam, 300 K water: best 62.5%, real 1000 ÷ 3000 = 33%.
 */

type Entities = Record<string, Entity>;

const pct = (x: number) => `${Number((x * 100).toFixed(1))}%`;

// ── Fat arrows ──────────────────────────────────────────────────────────────
function fatArrow(x1: number, y1: number, x2: number, y2: number, w: number, tone: Tone) {
	const len = Math.hypot(x2 - x1, y2 - y1);
	const ux = (x2 - x1) / len;
	const uy = (y2 - y1) / len;
	const nx = -uy;
	const ny = ux;
	const head = Math.min(len * 0.45, 14 + w * 0.25);
	const hw = w / 2 + 8;
	const bx = x2 - ux * head;
	const by = y2 - uy * head;
	const h = w / 2;
	const r1 = (v: number) => Number(v.toFixed(1));
	return polygon(
		[
			x1 + nx * h,
			y1 + ny * h,
			bx + nx * h,
			by + ny * h,
			bx + nx * hw,
			by + ny * hw,
			x2,
			y2,
			bx - nx * hw,
			by - ny * hw,
			bx - nx * h,
			by - ny * h,
			x1 - nx * h,
			y1 - ny * h
		].map(r1),
		{ tone, fill: 0.5, width: 1.5, alpha: w > 0.3 ? 1 : 0 }
	);
}

// ── Power station ───────────────────────────────────────────────────────────
function station(): Entities {
	return {
		boiler: rect(40, 150, 160, 140, { tone: 'error', fill: 0.25, width: 2 }),
		boilerL: text(120, 205, 'boiler', { size: 18 }),
		boilerT: text(120, 235, 'steam: 800 K', { size: 16, tone: 'error' }),
		turbine: circle(400, 220, 55, { tone: 'muted' }),
		turbineL: text(400, 220, 'turbine', { size: 16 }),
		tower: polygon([630, 150, 730, 150, 710, 240, 745, 330, 615, 330, 650, 240], {
			tone: 'blue',
			fill: 0.2,
			width: 2
		}),
		towerL: text(680, 290, 'cooling tower', { size: 15 }),
		towerT: text(680, 92, 'cooling water: 300 K', { size: 16, tone: 'blue' }),
		puff1: counter(655, 132, { r: 11, tone: 'muted' }),
		puff2: counter(683, 124, { r: 13, tone: 'muted' }),
		puff3: counter(710, 134, { r: 11, tone: 'muted' }),
		sIn: fatArrow(200, 220, 343, 220, 60, 'error'),
		sInL: text(272, 160, '3000 MW heat', { size: 16, tone: 'error' }),
		sW: fatArrow(400, 163, 400, 70, 20, 'result'),
		sWL: text(422, 92, '1000 MW electricity', { size: 16, anchor: 'start', tone: 'result' }),
		sOut: fatArrow(457, 220, 600, 220, 40, 'blue'),
		sOutL: text(528, 172, '2000 MW heat', { size: 16, tone: 'blue' })
	};
}

// ── Cylinder (pump style) ───────────────────────────────────────────────────
const X0 = 50;
const SCALE = 90;
const BY = 150;
const BH = 80;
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

function cylinder(p: number, V: number, T: number, under: 'flame' | 'cold'): Entities {
	const f = face(V);
	const out: Entities = {
		brl: polygon([340, BY, X0, BY, X0, BY + BH, 340, BY + BH], {
			open: true,
			width: 4,
			tone: 'muted'
		}),
		pst: rect(f, BY + 2, 12, BH - 4, { tone: 'accent', fill: 0.7, width: 1.5 }),
		rod: segment(f + 12, BY + BH / 2, f + 100, BY + BH / 2, { width: 5, tone: 'muted' }),
		hnd: segment(f + 100, BY + 15, f + 100, BY + BH - 15, { width: 8, tone: 'muted' }),
		pR: text(30, 75, `p = ${p} kPa`, { size: 17, anchor: 'start' }),
		vR: text(200, 75, `V = ${V.toFixed(1)} L`, { size: 17 }),
		tR: text(350, 75, `T = ${T} K`, {
			size: 17,
			anchor: 'end',
			tone: T >= 600 ? 'error' : 'ink'
		})
	};
	PARTS.forEach(([fx, fy], i) => {
		out[`pt${i}`] = counter(X0 + 9 + fx * (f - X0 - 18), BY + 12 + fy * (BH - 24), {
			r: 7,
			tone: T >= 600 ? 'error' : 'muted'
		});
	});
	if (under === 'flame') {
		[110, 150, 190].forEach((x, i) => {
			out[`fl${i}`] = polygon([x - 13, 272, x, 238, x + 13, 272], { tone: 'error', fill: 0.6 });
		});
		out.flL = text(215, 258, 'flame', { size: 15, anchor: 'start', tone: 'error' });
	} else {
		out.cold = rect(60, 240, 270, 26, { tone: 'blue', fill: 0.45, width: 1.5 });
		out.coldL = text(195, 253, 'cold water', { size: 15 });
	}
	return out;
}

// ── The loop ────────────────────────────────────────────────────────────────
const G: Frame = { x: 480, y: 50, w: 280, h: 300, xmin: 0, xmax: 2.5, ymin: 0, ymax: 250 };
const A: [number, number] = [1, 100];
const B: [number, number] = [1, 200];
const C: [number, number] = [2, 200];
const D: [number, number] = [2, 100];

interface Stroke {
	label: string;
	title: string;
	what: string;
	Q: number;
	W: number;
	from: [number, number];
	to: [number, number];
	T: [number, number];
	under: 'flame' | 'cold';
	tone: Tone;
	/** Running totals after this stroke: Q_H, W, Q_C. */
	totals: [number, number, number];
}

const STROKES: Stroke[] = [
	{
		label: '1 Heat',
		title: 'Stroke 1: heat (A → B)',
		what: 'Volume fixed; pressure doubles',
		Q: 250,
		W: 0,
		from: A,
		to: B,
		T: [300, 600],
		under: 'flame',
		tone: 'error',
		totals: [250, 0, 0]
	},
	{
		label: '2 Push out',
		title: 'Stroke 2: push out (B → C)',
		what: 'Pressure fixed; the gas expands',
		Q: 700,
		W: 200,
		from: B,
		to: C,
		T: [600, 1200],
		under: 'flame',
		tone: 'error',
		totals: [950, 200, 0]
	},
	{
		label: '3 Cool',
		title: 'Stroke 3: cool (C → D)',
		what: 'Volume fixed; pressure halves',
		Q: -500,
		W: 0,
		from: C,
		to: D,
		T: [1200, 600],
		under: 'cold',
		tone: 'blue',
		totals: [950, 200, 500]
	},
	{
		label: '4 Squeeze back',
		title: 'Stroke 4: squeeze back (D → A)',
		what: 'Pressure fixed; the gas is squeezed',
		Q: -350,
		W: -100,
		from: D,
		to: A,
		T: [600, 300],
		under: 'cold',
		tone: 'blue',
		totals: [950, 100, 850]
	}
];

const sgn = (n: number) => (n === 0 ? '0' : `${n > 0 ? '+' : '−'}${Math.abs(n)}`);

const engineMetrics = (qh: string, w: string, qc: string, eff: string) => ({
	QH: qh,
	W: w,
	QC: qc,
	eff
});

function loopBase(): Entities {
	const corner = (id: string, pt: [number, number], dx: number, dy: number) => ({
		[id]: text(sx(G, pt[0]) + dx, sy(G, pt[1]) + dy, id.slice(1), {
			size: 17,
			tone: 'muted'
		})
	});
	return {
		graph: axes(G, { xstep: 0.5, ystep: 50, xlabel: 'volume V (L)', ylabel: 'pressure p (kPa)' }),
		corners: plot(G, [], { dots: [...A, ...B, ...C, ...D], tone: 'ink' }),
		...corner('cA', A, -16, 18),
		...corner('cB', B, -16, -18),
		...corner('cC', C, 16, -18),
		...corner('cD', D, 16, 18)
	};
}

function strokeScene(i: number) {
	const s = STROKES[i]!;
	const out: Entities = {
		...cylinder(s.to[1], s.to[0], s.T[1], s.under),
		...loopBase(),
		strokeP: panel(
			30,
			278,
			410,
			[s.what, `Heat: $Q = ${sgn(s.Q)}$ J`, `Work: $W = ${sgn(s.W)}$ J`],
			{ title: s.title, size: 16, lineH: 28 }
		)
	};
	STROKES.forEach((t, j) => {
		const on = j === i;
		out[`leg${j}`] = plot(G, [...t.from, ...t.to], {
			tone: on ? t.tone : 'muted',
			dashed: !on,
			width: on ? 5 : 2
		});
	});
	if (i === 3) {
		out.inside = polygon([...A, ...B, ...C, ...D], {
			frame: G,
			tone: 'result',
			fill: 0.25,
			width: 0
		});
		out.insideL = text(sx(G, 1.5), sy(G, 150), 'net work 100 J', { size: 16, tone: 'result' });
	}
	const [qh, w, qc] = s.totals;
	return {
		scene: { entities: out },
		metrics: engineMetrics(`${qh} J`, `${w} J`, `${qc} J`, '?')
	};
}

// ── Step 3: back the same way ───────────────────────────────────────────────
function sameWay(revealed: boolean): Entities {
	const yC = sy(G, 200) + 14;
	const xB = sx(G, 1) + 14;
	const out: Entities = {
		...loopBase(),
		leg0: plot(G, [...A, ...B], { tone: 'error', width: 5 }),
		leg1: plot(G, [...B, ...C], { tone: 'error', width: 5 }),
		leg2: plot(G, [...C, ...D], { tone: 'muted', dashed: true, width: 2 }),
		leg3: plot(G, [...D, ...A], { tone: 'muted', dashed: true, width: 2 }),
		back1: segment(sx(G, 2) - 8, yC, xB + 8, yC, {
			width: 3,
			arrow: 'end',
			tone: revealed ? 'accent' : 'unknown',
			dashed: true
		}),
		back2: segment(xB, yC + 8, xB, sy(G, 100) - 12, {
			width: 3,
			arrow: 'end',
			tone: revealed ? 'accent' : 'unknown',
			dashed: true
		}),
		noCold1: text(230, 150, revealed ? 'Same path back:' : 'No cold water.', { size: 20 }),
		noCold2: text(230, 185, revealed ? 'still 950 J of heat' : 'Squeeze the gas back', {
			size: 20
		}),
		noCold3: text(230, 215, revealed ? 'must be taken out.' : 'the way it came.', { size: 20 })
	};
	if (revealed) {
		out.under = polygon([1, 0, 1, 200, 2, 200, 2, 0], {
			frame: G,
			tone: 'accent',
			fill: 0.2,
			width: 0
		});
		out.underL1 = text(sx(G, 1.5), sy(G, 70), '200 J out,', { size: 16, tone: 'accent' });
		out.underL2 = text(sx(G, 1.5), sy(G, 45), '200 J back in', { size: 16, tone: 'accent' });
		out.net = text(230, 290, 'Net work: 0 J', { size: 30, tone: 'result' });
	} else out.backQ = text(sx(G, 1.5), sy(G, 150), 'same way back?', { size: 16, tone: 'unknown' });
	return out;
}

// ── Engine diagram ──────────────────────────────────────────────────────────
interface EngineOpts {
	hot: string;
	cold: string;
	qh: number;
	w: number;
	qc: number;
	/** Width of the Q_H arrow; the others scale with it. */
	scale?: number;
	unit?: string;
}

function engine(o: EngineOpts): Entities {
	const full = o.scale ?? 60;
	const wq = (q: number) => (full * q) / o.qh;
	const u = o.unit ?? 'J';
	const num = (v: number) => `${Number(v.toFixed(1))}`;
	return {
		hot: rect(40, 40, 260, 60, { tone: 'error', fill: 0.3, width: 2 }),
		hotL: text(170, 70, o.hot, { size: 17 }),
		eng: circle(170, 220, 45, { tone: 'muted' }),
		engL: text(170, 220, 'engine', { size: 16 }),
		cld: rect(40, 340, 260, 60, { tone: 'blue', fill: 0.3, width: 2 }),
		cldL: text(170, 370, o.cold, { size: 17 }),
		aQH: fatArrow(170, 100, 170, 175, wq(o.qh), 'error'),
		aQHL: text(170 + wq(o.qh) / 2 + 14, 132, `$Q_H$ = ${num(o.qh)} ${u}`, {
			size: 16,
			anchor: 'start',
			tone: 'error'
		}),
		aW: fatArrow(215, 220, 330, 220, wq(o.w), 'result'),
		aWL: text(280, 220 - wq(o.w) / 2 - 22, `$W$ = ${num(o.w)} ${u}`, {
			size: 16,
			tone: 'result'
		}),
		aQC: fatArrow(170, 265, 170, 340, wq(o.qc), 'blue'),
		aQCL: text(170 + Math.max(wq(o.qc), 4) / 2 + 14, 302, `$Q_C$ = ${num(o.qc)} ${u}`, {
			size: 16,
			anchor: 'start',
			tone: 'blue'
		})
	};
}

const toyEngine = () =>
	engine({ hot: 'hot side (flame)', cold: 'cold side (water)', qh: 950, w: 100, qc: 850 });

// ── Step 5: Carnot loop ─────────────────────────────────────────────────────
const H: Frame = { x: 480, y: 50, w: 280, h: 300, xmin: 0, xmax: 4.5, ymin: 0, ymax: 220 };
const NR = 0.5;
const TH5 = 400;
const TC5 = 300;
const RATIO = Math.pow(TH5 / TC5, 2.5);
const VA = 1;
const VB = 2;
const VC = VB * RATIO;
const VD = VA * RATIO;
const isoH = (V: number) => (NR * TH5) / V;
const isoC = (V: number) => (NR * TC5) / V;
const adBC = (V: number) => isoH(VB) * Math.pow(VB / V, 1.4);
const adDA = (V: number) => isoH(VA) * Math.pow(VA / V, 1.4);
const QH5 = NR * TH5 * Math.log(2);
const QC5 = NR * TC5 * Math.log(2);

function carnot(): Entities {
	const ab = sample(H, isoH, 24, VA, VB);
	const bc = sample(H, adBC, 24, VB, VC);
	const cd = sample(H, isoC, 24, VC, VD);
	const da = sample(H, adDA, 24, VD, VA);
	const lab = (id: string, V: number, p: number, dx: number, dy: number) => ({
		[id]: text(sx(H, V) + dx, sy(H, p) + dy, id.slice(1), { size: 17, tone: 'muted' })
	});
	return {
		cGraph: axes(H, { xstep: 1, ystep: 50, xlabel: 'volume V (L)', ylabel: 'pressure p (kPa)' }),
		cInside: polygon([...ab, ...bc, ...cd, ...da], {
			frame: H,
			tone: 'result',
			fill: 0.22,
			width: 0
		}),
		cAB: plot(H, ab, { tone: 'error' }),
		cBC: plot(H, bc, { tone: 'muted', width: 2.5 }),
		cCD: plot(H, cd, { tone: 'blue' }),
		cDA: plot(H, da, { tone: 'muted', width: 2.5 }),
		cDots: plot(H, [], {
			dots: [VA, isoH(VA), VB, isoH(VB), VC, isoC(VC), VD, isoC(VD)],
			tone: 'ink'
		}),
		...lab('kA', VA, isoH(VA), -16, -6),
		...lab('kB', VB, isoH(VB), 4, -20),
		...lab('kC', VC, isoC(VC), 14, -16),
		...lab('kD', VD, isoC(VD), -6, 22),
		hotT: text(sx(H, 1.5) + 14, sy(H, isoH(1.5)) - 10, `${TH5} K`, {
			size: 16,
			anchor: 'start',
			tone: 'error'
		}),
		coldT: text(sx(H, 3.1), sy(H, isoC(3.1)) + 26, `${TC5} K`, { size: 16, tone: 'blue' }),
		carnotP: panel(
			30,
			60,
			420,
			[
				'A→B at $T_H$: heat in, $Q_H = nRT_H \\ln 2$',
				'C→D at $T_C$: heat out, $Q_C = nRT_C \\ln 2$',
				'So $Q_C \\div Q_H = T_C \\div T_H$',
				'$\\eta = 1 - T_C \\div T_H$',
				'400 K and 300 K: $\\eta = 25\\%$'
			],
			{ title: 'Carnot engine', size: 17, highlight: 3 }
		)
	};
}

// ── Step 6: sliders ─────────────────────────────────────────────────────────
function limit(TH: number, TC: number) {
	const eta = Math.max(0, 1 - TC / TH);
	const w = 100 * eta;
	const qc = 100 - w;
	const n = (v: number) => `${Number(v.toFixed(1))}`;
	return {
		scene: {
			entities: {
				...engine({
					hot: `$T_H$ = ${TH} K`,
					cold: `$T_C$ = ${TC} K`,
					qh: 100,
					w,
					qc
				}),
				best: panel(
					420,
					70,
					350,
					[
						'$\\eta = 1 - T_C \\div T_H$',
						`$= 1 - ${TC} \\div ${TH}$`,
						`$= ${n(eta * 100)}\\%$`,
						`Of 100 J: ${n(w)} J work, ${n(qc)} J out`
					],
					{ title: 'Best possible', size: 17, highlight: 2 }
				)
			}
		},
		metrics: engineMetrics('100 J', `${n(w)} J`, `${n(qc)} J`, pct(eta))
	};
}

// ── Step 7: power station again ─────────────────────────────────────────────
function stationCheck(revealed: boolean): Entities {
	return {
		...station(),
		check: panel(
			30,
			340,
			740,
			revealed
				? ['Best: $1 - 300 \\div 800 = 62.5\\%$', 'Real: $1000 \\div 3000 = 33\\%$']
				: ['Best possible: $\\eta = 1 - T_C \\div T_H$ = ? %', 'Real: $1000 \\div 3000$ = ? %'],
			{ size: 18, highlight: revealed ? 1 : undefined }
		)
	};
}

const lesson: LessonInput = {
	id: 'heat-engines',
	title: 'Heat engines and efficiency',
	summary:
		'A coal power station turns only a third of its heat into electricity and sends the rest up its cooling towers. Is that bad engineering, or is there a limit no engine can beat?',
	level: 'intermediate',
	minutes: 10,
	version: 1,
	requires: ['thermodynamic-processes', 'efficiency'],
	metrics: [
		{ key: 'QH', label: 'Heat in' },
		{ key: 'W', label: 'Work out' },
		{ key: 'QC', label: 'Heat out' },
		{ key: 'eff', label: 'Efficiency' }
	],
	goals: [
		{
			text: 'Follow a gas round a cycle on a p–V diagram and find the net work as the area inside the loop',
			step: 2
		},
		{ text: 'Explain why an engine must give heat to a cold place to do net work', step: 3 },
		{ text: 'Use $Q_H = W + Q_C$ and $\\eta = W \\div Q_H = 1 - Q_C \\div Q_H$', step: 4 },
		{
			text: 'Find the best possible efficiency, $\\eta = 1 - T_C \\div T_H$, and use it for a real power station',
			step: 7
		}
	],
	steps: [
		{
			short: 'Cooling towers',
			chapter: 'problem',
			title: 'Why throw away two thirds of the heat?',
			body: [
				'A coal power station burns coal to boil water. The steam, at about 800 K, spins a turbine that drives a generator. Every second it takes in 3000 MJ of heat (3000 MW) but sends out only 1000 MW of electricity.',
				'The other 2000 MW goes into cooling water at about 300 K, and up the cooling towers. <b>Could a better engine turn all 3000 MW into electricity?</b>'
			],
			callout: {
				kind: 'concept',
				text: 'A heat engine is any machine that takes in heat and turns some of it into work, again and again: steam turbines, car engines, jet engines.'
			},
			changes: [
				'+ boiler, turbine and cooling tower',
				'+ energy arrows: 3000 MW in, 1000 MW out as electricity, 2000 MW out as heat',
				'+ the question'
			],
			metrics: engineMetrics('3000 MW', '1000 MW', '2000 MW', '?'),
			scene: {
				entities: {
					...station(),
					q: text(400, 410, 'Could a better engine use all 3000 MW?', {
						size: 22,
						tone: 'unknown'
					})
				}
			}
		},
		{
			short: 'Round a loop',
			chapter: 'explore',
			title: 'An engine takes its gas round a loop',
			body: [
				'An engine has to work again and again, so its gas goes round a loop and ends where it started. Switch through the four strokes. In strokes 1 and 2 a flame heats the air: <b>950 J of heat goes in</b>, and the air pushes the piston out, doing 200 J of work.',
				'To go again, the piston must come back. Strokes 3 and 4 cool the air and squeeze it back. That costs 100 J of work and gives <b>850 J of heat</b> to the cold water.'
			],
			callout: {
				kind: 'insight',
				text: 'The net work in one loop is the work out (area under B→C) minus the work in (area under D→A): the area inside the loop, $100\\ \\text{kPa} \\times 1.0\\ \\text{L} = 100\\ \\text{J}$.'
			},
			changes: [
				'− power station',
				'+ cylinder with flame or cold block',
				'+ the loop on a p–V diagram',
				'+ four strokes to switch between'
			],
			metrics: strokeScene(0).metrics,
			interact: {
				kind: 'toggle',
				key: 'stroke',
				label: 'Stroke',
				value: '0',
				options: STROKES.map((s, i) => ({ value: String(i), label: s.label }))
			},
			scene: strokeScene(0).scene,
			live: (v) => {
				const i = Number(v.stroke);
				return strokeScene(i >= 0 && i <= 3 ? Math.round(i) : 0);
			}
		},
		{
			short: 'Skip the cooling?',
			chapter: 'predict',
			title: 'Why not come back without cooling?',
			body: [
				'Cooling the gas sends 850 J of heat into the cold water. Why not skip it, and push the hot gas back along the same path, C → B → A? How much net work would one loop give?'
			],
			revealBody: [
				'<b>0 J.</b> Pushing the piston back in at 200 kPa takes exactly the 200 J that the gas gave going out. The loop has no area inside it, so there is no net work. And even this path needs cooling: the gas only shrinks at a steady 200 kPa if heat is taken out of it, all 950 J again.',
				'To get work out, the gas must come back at a <b>lower pressure</b> than it went out, so the squeeze costs less than the push gave. Lowering the pressure means cooling the gas: giving heat to something colder.'
			],
			callout: {
				kind: 'warn',
				text: 'The heat an engine gives to its cold side is not only a design fault. Without a cold side to take heat, an engine can do no net work at all.'
			},
			changes: [
				'− cylinder and panel',
				'+ return along the same path',
				'~ (after you answer) net work 0 J'
			],
			metrics: engineMetrics('950 J', '?', '?', '?'),
			predict: {
				question: 'Back the same way, the net work for one loop is…',
				choices: [
					{ text: '0 J: the squeeze back costs all the work the push gave', correct: true },
					{
						text: '200 J: no heat is wasted, so you keep all the work',
						hint: 'Going back along C→B means pushing the piston in at 200 kPa. How much work does that cost you?'
					},
					{
						text: '100 J: the same as the real loop',
						hint: 'The real loop came back at 100 kPa. This one comes back at 200 kPa. Does the squeeze cost more or less?'
					},
					{
						text: '400 J: the push out and the squeeze back both count',
						hint: 'During the squeeze you do work on the gas. That work is taken away from the work the gas did, not added.'
					}
				]
			},
			scene: { entities: sameWay(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: sameWay(true) },
							metrics: engineMetrics('950 J', '0 J', '950 J', '0%')
						}
					: {}
		},
		{
			short: 'Efficiency',
			chapter: 'derive',
			title: 'Heat in = work out + heat out',
			body: [
				'Every heat engine can be drawn this way: heat $Q_H$ comes in from a hot place, some becomes work $W$, and the rest, $Q_C$, goes to a cold place. The gas ends each loop where it started, so its internal energy is back to the same value, and energy is conserved: <b>$Q_H = W + Q_C$</b>.',
				'The efficiency (Greek letter $\\eta$, “eta”) is the useful work out divided by the heat in: $\\eta = W \\div Q_H = 100 \\div 950 = 10.5\\%$. Since $W = Q_H - Q_C$, you can also write <b>$\\eta = 1 - Q_C \\div Q_H$</b>.'
			],
			callout: {
				kind: 'concept',
				text: 'This is the efficiency from the energy module: useful energy out ÷ total energy in. For an engine, the useful part is the work and the input is the heat.'
			},
			changes: [
				'− graph',
				'+ engine diagram: hot side, engine, cold side',
				'+ efficiency worked out'
			],
			metrics: engineMetrics('950 J', '100 J', '850 J', pct(100 / 950)),
			scene: {
				entities: {
					...toyEngine(),
					effP: panel(
						420,
						70,
						350,
						[
							'$Q_H = W + Q_C$',
							'$950 = 100 + 850$ J',
							'$\\eta = W \\div Q_H$',
							`$= 100 \\div 950 = ${pct(100 / 950).replace('%', '\\%')}$`,
							'$\\eta = 1 - Q_C \\div Q_H$'
						],
						{ title: 'One loop', size: 18, highlight: 3 }
					)
				}
			}
		},
		{
			short: 'The best engine',
			chapter: 'derive',
			title: 'Carnot’s engine: the best you can do',
			body: [
				'In 1824 Sadi Carnot found the best possible heat engine. It takes in heat only at the hot temperature $T_H$ (a slow isothermal expansion), cools by expanding adiabatically, gives out heat only at the cold temperature $T_C$ (a slow isothermal squeeze), then squeezes adiabatically back to the start.',
				'Last lesson, an isothermal change took $nRT \\ln(\\text{volume ratio})$ of heat. The two adiabatic strokes make both volume ratios equal (2 here), so $Q_C \\div Q_H = T_C \\div T_H$, with temperatures in kelvin. So the best efficiency is <b>$\\eta = 1 - T_C \\div T_H$</b>.'
			],
			callout: {
				kind: 'insight',
				text: 'Between 400 K and 300 K, even Carnot’s engine turns only 25% of its heat into work. The next lesson shows why no engine can beat it.'
			},
			changes: ['− engine diagram', '+ Carnot’s loop on a p–V diagram', '+ why η = 1 − T_C ÷ T_H'],
			metrics: engineMetrics(
				`${Math.round(QH5)} J`,
				`${Math.round(QH5 - QC5)} J`,
				`${Math.round(QC5)} J`,
				pct(1 - TC5 / TH5)
			),
			scene: { entities: carnot() }
		},
		{
			short: 'Hotter and colder',
			chapter: 'explore',
			title: 'What limits an engine?',
			body: [
				'Drag the sliders. A hotter hot side or a colder cold side makes the engine better. With 600 K and 300 K, half the heat becomes work and half must go to the cold side.',
				'To reach 100%, $T_C \\div T_H$ would have to be 0: the cold side at 0 K, absolute zero, which nothing can reach. So <b>no heat engine can be 100% efficient</b>, however well it is made.'
			],
			callout: {
				kind: 'insight',
				text: 'That is why power stations use very hot, high-pressure steam, and why engineers keep looking for metals that can take higher temperatures.'
			},
			changes: [
				'− Carnot loop',
				'+ engine diagram for a perfect engine',
				'+ sliders for the two temperatures'
			],
			metrics: limit(600, 300).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'TH', label: 'Hot side T_H (K)', min: 400, max: 1600, step: 100, value: 600 },
					{ key: 'TC', label: 'Cold side T_C (K)', min: 200, max: 400, step: 50, value: 300 }
				]
			},
			scene: limit(600, 300).scene,
			live: (v) => limit(Number(v.TH), Number(v.TC))
		},
		{
			short: 'The power station',
			chapter: 'technique',
			title: 'How good could the power station be?',
			body: [
				'The station’s steam is at 800 K and its cooling water at 300 K. What is the best efficiency any engine could have between these two temperatures?'
			],
			revealBody: [
				'<b>62.5%.</b> $1 - 300 \\div 800 = 1 - 0.375 = 0.625$. The real station manages $1000 \\div 3000 = 33\\%$: friction, heat leaking out of pipes, and steam that is not as hot everywhere lose the rest.',
				'Even a perfect station would have to send 37.5% of its heat, 1125 MW of the 3000 MW, to the cooling water.'
			],
			callout: {
				kind: 'warn',
				text: 'Always use kelvin. In °C you would get $1 - 27 \\div 527 = 95\\%$, which is far too high.'
			},
			changes: [
				'− sliders and engine diagram',
				'+ the power station again',
				'~ (after you answer) best 62.5%, real 33%'
			],
			metrics: engineMetrics('3000 MW', '1000 MW', '2000 MW', '?'),
			interact: {
				kind: 'input',
				prompt: 'Best possible efficiency: … %',
				answer: 62.5,
				tolerance: 0.6,
				hints: [
					{
						values: [37.5],
						text: 'That is $T_C \\div T_H$, the share that must go to the cold side. Take it away from 1.'
					},
					{ values: [0.625], text: 'Right as a fraction! Now write it as a percentage: × 100.' },
					{
						values: [266.7, 266.67, 267],
						text: 'You divided $T_H$ by $T_C$. Work out $1 - T_C \\div T_H$ instead.'
					},
					{ values: [95, 94.9], text: 'Those are °C. Use kelvin: 800 K and 300 K.' }
				],
				otherHint: 'Work out $1 - 300 \\div 800$, then multiply by 100.'
			},
			scene: { entities: stationCheck(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: stationCheck(true) },
							metrics: engineMetrics('3000 MW', '1000 MW', '2000 MW', '33% (best 62.5%)')
						}
					: {}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A heat engine takes its gas round a <b>loop</b>. The net work in one loop is the area inside the loop on the p–V diagram.</li><li>It takes heat $Q_H$ from a hot side, does work $W$, and gives heat $Q_C$ to a cold side: <b>$Q_H = W + Q_C$</b>.</li><li>Without a cold side, the gas would come back the way it went, and the net work would be zero.</li><li>Efficiency: $\\eta = W \\div Q_H = 1 - Q_C \\div Q_H$.</li><li>The best possible (Carnot) efficiency is <b>$1 - T_C \\div T_H$</b>, in kelvin. It is below 100% for every real engine.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: run an engine backwards and it moves heat from cold to hot. That is a refrigerator, and it leads to the second law.'
			},
			changes: ['− power station', '+ engine diagram', '+ recap card'],
			metrics: engineMetrics('950 J', '100 J', '850 J', pct(100 / 950)),
			scene: {
				entities: {
					...toyEngine(),
					rules: panel(
						420,
						60,
						350,
						[
							'Net work = area inside the loop',
							'$Q_H = W + Q_C$',
							'$\\eta = W \\div Q_H = 1 - Q_C \\div Q_H$',
							'Needs a cold side to work',
							'Best: $\\eta = 1 - T_C \\div T_H$ (kelvin)'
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
			question:
				'Each loop, an engine takes in 1000 J of heat and does 300 J of work. How much heat goes to the cold side?',
			choices: [
				{ text: '1300 J' },
				{ text: '300 J' },
				{ text: '700 J', correct: true },
				{ text: 'none' }
			],
			explain:
				'Energy is conserved over a loop: $Q_C = Q_H - W = 1000 - 300 = 700$ J. Its efficiency is 30%.'
		},
		{
			kind: 'number',
			question:
				'An engine works between a hot side at 500 K and a cold side at 300 K. What is the best possible efficiency, in %?',
			answer: 40,
			tolerance: 0.5,
			unit: '%',
			explain: 'Carnot: $\\eta = 1 - T_C \\div T_H = 1 - 300 \\div 500 = 0.4$, which is 40%.'
		}
	]
};

export default lesson;
