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
 * Storyboard: curriculum/12-electrostatics-and-circuits/04-electric-potential.md
 * No physics kit yet: charges are counters (red "+", blue "−"), an empty point
 * is a dashed circle, ghosts use alpha 0.35. Equipotentials of one charge are
 * dashed circles; for the +/− pair they are traced at right angles to the
 * field (midpoint step plus a Newton correction back onto the level), and
 * field lines are traced along it, as in electric-field. Plates are filled
 * rects with dashed vertical equipotentials.
 *
 * k = 9.0 × 10⁹. Q = +1 μC: V = kQ/r: 10 cm → 9.0 × 10⁴ V, 20 cm → 4.5 × 10⁴ V,
 * 30 cm → 3.0 × 10⁴ V. U = kQq/r for q = 1 μC: 10 cm → 0.09 J, 5 cm → 0.18 J.
 * Pair midpoint: V = 0, E = 1.8 × 10⁶ N/C. Plates: 1000 V / 0.05 m = 2.0 × 10⁴ V/m.
 * Electron across 1000 V: 1.6 × 10⁻¹⁶ J, v = 1.87 × 10⁷ m/s.
 */

type Entities = Record<string, Entity>;
type Box = { x0: number; y0: number; x1: number; y1: number };
type Charge = { x: number; y: number; q: number };

const K = 9.0e9;
const MICRO = 1e-6;
const r1 = (v: number) => Math.round(v * 10) / 10;

/** Potential (V), field (N/C) and energy for a 1 μC test charge (J), q μC at r cm. */
const potAt = (q: number, r: number) => (K * q * MICRO) / (r / 100);
const fieldAt = (q: number, r: number) => (K * q * MICRO) / (r / 100) ** 2;
const energyAt = (r: number) => potAt(1, r) * MICRO;

const SUP: Record<string, string> = {
	'0': '⁰',
	'1': '¹',
	'2': '²',
	'3': '³',
	'4': '⁴',
	'5': '⁵',
	'6': '⁶',
	'7': '⁷',
	'8': '⁸',
	'9': '⁹',
	'-': '⁻'
};
function parts(v: number, digits = 3): [string, number] {
	const e = Math.floor(Math.log10(Math.abs(v)) + 1e-9);
	const m = Number((v / 10 ** e).toPrecision(digits));
	const ms = Number.isInteger(m * 10) ? m.toFixed(1) : String(m);
	return [ms, e];
}
function sci(v: number, digits = 3) {
	const [m, e] = parts(v, digits);
	return `${m} × 10${[...String(e)].map((c) => SUP[c]).join('')}`;
}
function sciTex(v: number, digits = 3) {
	const [m, e] = parts(v, digits);
	return `$${m} \\times 10^{${e}}$`;
}
const volts = (v: number) => `${sci(v)} V`;
const joules = (u: number) => `${Number(u.toPrecision(3))} J`;
const nc = (v: number) => `${sci(v)} N/C`;

// ── Pieces ──────────────────────────────────────────────────────────────────
function ball(id: string, x: number, y: number, q: number, r = 22, alpha = 1): Entities {
	return {
		[id]: counter(x, y, { r, tone: q > 0 ? 'error' : 'blue', text: q > 0 ? '+' : '−', alpha })
	};
}

function spot(id: string, x: number, y: number, name: string): Entities {
	return {
		[id]: circle(x, y, 10, { dashed: true, tone: 'muted' }),
		[`${id}N`]: text(x, y + 26, name, { size: 17, tone: 'muted' })
	};
}

function marker(id: string, x1: number, x2: number, y: number, label: string): Entities {
	return {
		[id]: segment(x1, y, x2, y, { width: 1.5, arrow: 'both', tone: 'muted' }),
		[`${id}L`]: text((x1 + x2) / 2, y + 18, label, { size: 15, tone: 'muted' })
	};
}

const metricsOf = (r: string, U: string, V: string, E: string) => ({ r, U, V, E });

// ── Step 2: area under the force graph ──────────────────────────────────────
const GF: Frame = { x: 340, y: 80, w: 420, h: 280, xmin: 0, xmax: 40, ymin: 0, ymax: 4 };
const force = (r: number) => (K * MICRO * MICRO) / (r / 100) ** 2; // 1 μC on 1 μC

function area(r: number) {
	const x = 60 + 7 * r;
	const curve = sample(GF, force, 80, r, 40);
	return {
		scene: {
			entities: {
				...ball('a', 60, 225, 1, 18),
				aQ: text(60, 190, '+1 μC', { size: 15, tone: 'muted' }),
				...ball('b', x, 225, 1, 10),
				bQ: text(x, 252, '+1 μC', { size: 15, tone: 'muted' }),
				...marker('dist', 60, x, 285, `${r} cm`),
				graph: axes(GF, { xstep: 10, ystep: 1, xlabel: 'distance (cm)', ylabel: 'force (N)' }),
				shade: polygon([...curve, 40, 0, r, 0], { frame: GF, tone: 'result', fill: 0.3, width: 0 }),
				curve: plot(GF, sample(GF, force, 120, 4.75, 40), { tone: 'error' }),
				far: text(690, 300, '→ on to far away', { size: 14, tone: 'muted' }),
				readT: text(180, 100, `Energy to bring it to ${r} cm:`, { size: 16 }),
				read: text(180, 132, joules(energyAt(r)), { size: 24, tone: 'result' })
			}
		},
		metrics: metricsOf(`${r} cm`, joules(energyAt(r)), '?', nc(fieldAt(1, r)))
	};
}

// ── Step 4: twice as far ────────────────────────────────────────────────────
function twice(revealed: boolean) {
	const out: Entities = {
		...ball('a', 130, 225, 1),
		aQ: text(130, 185, 'Q = +1 μC', { size: 15, tone: 'muted' }),
		...spot('p', 270, 225, 'P'),
		pV: text(270, 190, `${sciTex(potAt(1, 10))} V`, { size: 16, tone: 'accent' }),
		...spot('p2', 410, 225, 'P₂'),
		p2V: revealed
			? text(410, 190, `${sciTex(potAt(1, 20))} V`, { size: 16, tone: 'result' })
			: text(410, 190, '?', { size: 28, tone: 'unknown' }),
		t1: text(630, 170, `10 cm: ${volts(potAt(1, 10))}`, { size: 19 }),
		t2: text(630, 215, revealed ? `20 cm: half of ${sci(potAt(1, 10))}` : '20 cm: ? V', {
			size: 19,
			tone: revealed ? 'result' : 'unknown'
		})
	};
	if (revealed) out.t3 = text(630, 255, `= ${volts(potAt(1, 20))}`, { size: 19, tone: 'result' });
	return {
		scene: { entities: out },
		metrics: metricsOf(
			'20 cm',
			revealed ? joules(energyAt(20)) : '?',
			revealed ? volts(potAt(1, 20)) : '?',
			nc(fieldAt(1, 20))
		)
	};
}

// ── Step 5: drag round the equipotentials ───────────────────────────────────
const C5 = { x: 230, y: 225 };
const PX5 = 6; // units per cm

function placed(x: number, y: number) {
	const dx = x - C5.x;
	const dy = y - C5.y;
	const d = Math.hypot(dx, dy);
	const min = 6 * PX5;
	if (d >= min) return { x, y };
	if (d < 1e-6) return { x: C5.x + min, y: C5.y };
	return { x: C5.x + (dx / d) * min, y: C5.y + (dy / d) * min };
}

function dragP(xIn: number, yIn: number) {
	const { x, y } = placed(xIn, yIn);
	const rcm = Math.hypot(x - C5.x, y - C5.y) / PX5;
	const rShow = Number(rcm.toFixed(1));
	const v = potAt(1, rcm);
	const e = fieldAt(1, rcm);
	const out: Entities = {};
	[10, 20, 30].forEach((r, i) => {
		out[`eq${i}`] = circle(C5.x, C5.y, r * PX5, { dashed: true, tone: 'accent' });
		out[`eq${i}L`] = text(C5.x, C5.y - r * PX5 - 11, `${sciTex(potAt(1, r), 2)} V`, {
			size: 14,
			tone: 'accent'
		});
	});
	return {
		scene: {
			entities: {
				...out,
				...ball('a', C5.x, C5.y, 1, 18),
				pP: counter(r1(x), r1(y), { r: 9, tone: 'result' }),
				at: panel(
					470,
					120,
					300,
					[`Distance: ${rShow} cm`, `$V =$ ${sciTex(v, 2)} V`, `$E =$ ${sciTex(e, 2)} N/C`],
					{ title: 'At P', size: 18 }
				)
			}
		},
		metrics: metricsOf(`${rShow} cm`, '—', `${sci(v, 2)} V`, `${sci(e, 2)} N/C`)
	};
}

// ── Steps 6–7: the +/− pair ─────────────────────────────────────────────────
const LEFT = { x: 140, y: 225 };
const RIGHT = { x: 380, y: 225 };
const MID = { x: 260, y: 225 };
const PAIR: Charge[] = [
	{ ...LEFT, q: 1 },
	{ ...RIGHT, q: -1 }
];
const BOX: Box = { x0: 30, y0: 40, x1: 500, y1: 395 };
const UNITS_PER_M = 1200; // 12 units per cm
const inBox = (b: Box, x: number, y: number) => x >= b.x0 && x <= b.x1 && y >= b.y0 && y <= b.y1;

/** Potential in volts at a scene point (charges of ±1 μC). */
function vAt(x: number, y: number) {
	let v = 0;
	for (const c of PAIR) v += (K * c.q * MICRO * UNITS_PER_M) / Math.hypot(x - c.x, y - c.y);
	return v;
}
/** Field direction (scene units, not scaled). */
function efield(cs: Charge[], x: number, y: number): [number, number] {
	let ex = 0;
	let ey = 0;
	for (const c of cs) {
		const dx = x - c.x;
		const dy = y - c.y;
		const r = Math.hypot(dx, dy);
		if (r < 1e-6) continue;
		ex += (c.q * dx) / r ** 3;
		ey += (c.q * dy) / r ** 3;
	}
	return [ex, ey];
}

/** Walk along a level curve from (x, y); stops when it closes or leaves the box. */
function walk(level: number, x: number, y: number, dir: 1 | -1) {
	const ds = 2.5;
	const pts: number[] = [];
	const x0 = x;
	const y0 = y;
	let closed = false;
	for (let i = 0; i < 1600; i++) {
		if (i % 3 === 0) pts.push(r1(x), r1(y));
		const [ex, ey] = efield(PAIR, x, y);
		const m = Math.hypot(ex, ey);
		if (m < 1e-12) break;
		x += dir * ds * (-ey / m);
		y += dir * ds * (ex / m);
		// Newton step back onto the level: grad V = −c E, so move along E.
		for (let k = 0; k < 2; k++) {
			const [fx, fy] = efield(PAIR, x, y);
			const c = K * MICRO * UNITS_PER_M;
			const g2 = c * c * (fx * fx + fy * fy);
			const dv = vAt(x, y) - level;
			x += (dv * c * fx) / g2;
			y += (dv * c * fy) / g2;
		}
		if (!inBox(BOX, x, y)) {
			pts.push(r1(x), r1(y));
			break;
		}
		if (i > 30 && Math.hypot(x - x0, y - y0) < 3) {
			pts.push(r1(x0), r1(y0));
			closed = true;
			break;
		}
	}
	return { pts, closed };
}

/** An equipotential at `level` volts, starting where it crosses the line between the charges. */
function equipotential(level: number) {
	// V falls from + to − along the axis: bisect between the two charges.
	let lo = LEFT.x + 6;
	let hi = RIGHT.x - 6;
	for (let i = 0; i < 60; i++) {
		const m = (lo + hi) / 2;
		if (vAt(m, MID.y) > level) lo = m;
		else hi = m;
	}
	const x = (lo + hi) / 2;
	const a = walk(level, x, MID.y, 1);
	if (a.closed) return a.pts;
	const b = walk(level, x, MID.y, -1);
	const rev: number[] = [];
	for (let i = b.pts.length - 2; i >= 0; i -= 2) rev.push(b.pts[i]!, b.pts[i + 1]!);
	return [...rev, ...a.pts];
}

const LEVELS = [100e3, 50e3, 20e3, -20e3, -50e3, -100e3];
const EQUIS: Entities = (() => {
	const out: Entities = {};
	LEVELS.forEach((lv, i) => {
		out[`eqp${i}`] = polygon(equipotential(lv), {
			open: true,
			dashed: true,
			tone: lv > 0 ? 'error' : 'blue',
			width: 1.8
		});
	});
	out.eq0 = segment(MID.x, BOX.y0, MID.x, BOX.y1, { width: 1.8, dashed: true });
	out.eq0L = text(MID.x, 414, '0 V', { size: 15 });
	return out;
})();

function traceLine(x: number, y: number, dir: 1 | -1) {
	const ds = 2.5;
	const pts: number[] = [r1(x), r1(y)];
	let hit = false;
	for (let i = 1; i < 1200; i++) {
		const [ax, ay] = efield(PAIR, x, y);
		const m = Math.hypot(ax, ay);
		if (m < 1e-9) break;
		const [bx, by] = efield(PAIR, x + ((dir * ds) / 2) * (ax / m), y + ((dir * ds) / 2) * (ay / m));
		const mb = Math.hypot(bx, by);
		if (mb < 1e-9) break;
		x += dir * ds * (bx / mb);
		y += dir * ds * (by / mb);
		if (!inBox(BOX, x, y)) {
			pts.push(r1(x), r1(y));
			break;
		}
		if (PAIR.some((c) => c.q === -dir && Math.hypot(x - c.x, y - c.y) < 22)) {
			pts.push(r1(x), r1(y));
			hit = true;
			break;
		}
		if (i % 3 === 0) pts.push(r1(x), r1(y));
	}
	return { pts, hit };
}

const FIELD_LINES: Entities = (() => {
	const out: Entities = {};
	let k = 0;
	for (const c of PAIR) {
		const dir: 1 | -1 = c.q > 0 ? 1 : -1;
		for (let i = 0; i < 12; i++) {
			const a = ((15 + 30 * i) * Math.PI) / 180;
			const t = traceLine(c.x + 24 * Math.cos(a), c.y + 24 * Math.sin(a), dir);
			if (dir < 0 && t.hit) continue;
			let pts = t.pts;
			if (dir < 0) {
				const rev: number[] = [];
				for (let j = pts.length - 2; j >= 0; j -= 2) rev.push(pts[j]!, pts[j + 1]!);
				pts = rev;
			}
			if (pts.length < 8) continue;
			const n = pts.length / 2;
			const arrows = new Array<number>(n - 1).fill(0);
			arrows[Math.floor((n - 1) / 2)] = 1;
			out[`fl${k++}`] = polygon(pts, { open: true, tone: 'teal', width: 1.5, arrows, alpha: 0.75 });
		}
	}
	return out;
})();

function pairBase(): Entities {
	return {
		...ball('a', LEFT.x, LEFT.y, 1),
		...ball('b', RIGHT.x, RIGHT.y, -1)
	};
}

const V_ONE = potAt(1, 10); // 9.0 × 10⁴ V from each charge at M
const E_MID = 2 * fieldAt(1, 10); // 1.8 × 10⁶ N/C

function between(revealed: boolean) {
	const out: Entities = {
		...(revealed ? EQUIS : {}),
		...pairBase(),
		aQ: text(LEFT.x, LEFT.y - 40, '+1 μC', { size: 15, tone: 'muted' }),
		bQ: text(RIGHT.x, RIGHT.y - 40, '−1 μC', { size: 15, tone: 'muted' }),
		...spot('m', MID.x, MID.y, 'M'),
		at: panel(
			520,
			120,
			250,
			[
				`$E =$ ${sciTex(E_MID)} N/C`,
				revealed ? `$V$ from +Q: $+${parts(V_ONE)[0]} \\times 10^{4}$ V` : '$V$ from +Q: ?',
				revealed ? `$V$ from −Q: $-${parts(V_ONE)[0]} \\times 10^{4}$ V` : '$V$ from −Q: ?',
				revealed ? 'Total $V$: 0 V' : 'Total $V$: ?'
			],
			{ title: 'At M', size: 16, highlight: revealed ? 3 : undefined }
		)
	};
	// The ±20 kV curves pass 13 units either side of M: no room for its label.
	if (revealed) delete out.mN;
	return {
		scene: { entities: out },
		metrics: metricsOf('10 cm from each', '—', revealed ? '0 V' : '?', nc(E_MID))
	};
}

// ── Steps 8–10: plates ──────────────────────────────────────────────────────
const PL = { x0: 120, x1: 370, y0: 90, y1: 360 };
const E_PLATES = 1000 / 0.05; // 2.0 × 10⁴ V/m

function plates(arrows = true): Entities {
	const out: Entities = {
		plL: rect(110, PL.y0, 10, PL.y1 - PL.y0, { tone: 'error', fill: 0.6, width: 2 }),
		plR: rect(PL.x1, PL.y0, 10, PL.y1 - PL.y0, { tone: 'blue', fill: 0.6, width: 2 }),
		plLV: text(115, 70, '1000 V', { size: 16, tone: 'error' }),
		plRV: text(375, 70, '0 V', { size: 16, tone: 'blue' })
	};
	for (let i = 1; i < 5; i++) {
		const x = PL.x0 + 50 * i;
		out[`pe${i}`] = segment(x, PL.y0, x, PL.y1, { width: 1.5, dashed: true, tone: 'accent' });
	}
	for (let i = 0; i <= 5; i++)
		out[`pe${i}L`] = text(PL.x0 + 50 * i, 376, String(1000 - 200 * i), {
			size: 14,
			tone: 'accent'
		});
	if (arrows)
		[140, 190, 260, 310].forEach((y, i) => {
			out[`pf${i}`] = segment(132, y, 358, y, { width: 2.5, arrow: 'end', tone: 'teal' });
		});
	return { ...out, ...marker('gap', PL.x0, PL.x1, 396, '5 cm') };
}

const PLATE_METRICS = metricsOf('5 cm (gap)', '—', '1000 V', `${sci(E_PLATES, 2)} V/m`);
const W_E = 1.6e-19 * 1000;
const V_E = Math.sqrt((2 * W_E) / 9.11e-31);

const lesson: LessonInput = {
	id: 'electric-potential',
	title: 'Electric potential and equipotentials',
	summary:
		'Pushing a charge towards another one stores energy, like lifting a weight. Measure that energy per coulomb, the potential, map it as contour lines, and see how it gives the field.',
	level: 'intermediate',
	minutes: 10,
	version: 1,
	requires: ['electric-field', 'gravitational-field-and-potential'],
	metrics: [
		{ key: 'r', label: 'Distance' },
		{ key: 'U', label: 'Energy' },
		{ key: 'V', label: 'Potential' },
		{ key: 'E', label: 'Field' }
	],
	goals: [
		{ text: 'Find the energy to bring a charge close as the area under the force graph', step: 2 },
		{ text: 'Define the potential $V = U/q = kQ/r$, in volts', step: 3 },
		{ text: 'Predict that the potential falls as $1/r$, not $1/r^2$', step: 4 },
		{
			text: 'Draw equipotentials and know the field crosses them at right angles, pointing downhill',
			step: 7
		},
		{
			text: 'Use $E = V/d$ in a uniform field and $W = qV$ for the energy a charge gains',
			step: 9
		}
	],
	steps: [
		{
			short: 'Pushing uphill',
			chapter: 'problem',
			title: 'How much energy to push one charge towards another?',
			body: [
				'A +1 μC charge Q is held fixed. You push a small +1 μC test charge from very far away up to 10 cm from Q. Like charges repel, so you have to push the whole way.',
				'The push you need grows from almost nothing to 0.9 N. <b>How much energy does the trip take?</b> Force × distance won’t do, because the force keeps changing. You met the same problem lifting a satellite.'
			],
			changes: [
				'+ a fixed +1 μC charge',
				'+ a test charge pushed in from far away',
				'+ the question'
			],
			metrics: metricsOf('10 cm', '?', '?', nc(fieldAt(1, 10))),
			scene: {
				entities: {
					...ball('a', 130, 225, 1),
					aQ: text(130, 185, 'Q = +1 μC', { size: 15, tone: 'muted' }),
					...ball('bG', 270, 225, 1, 12, 0.35),
					bGL: text(270, 197, '10 cm from Q', { size: 15, tone: 'muted' }),
					...ball('b', 700, 225, 1, 12),
					bQ: text(700, 197, '+1 μC', { size: 15, tone: 'muted' }),
					push: segment(684, 225, 288, 225, {
						width: 2,
						dashed: true,
						arrow: 'end',
						tone: 'accent'
					}),
					pushL: text(485, 205, 'push it in', { size: 15, tone: 'accent' }),
					f1: text(700, 262, 'far away: force ≈ 0', { size: 16 }),
					f2: text(270, 262, 'at 10 cm: 0.9 N', { size: 16 }),
					ask: text(400, 90, 'Energy needed: ?', { size: 24, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Area under the graph',
			chapter: 'explore',
			title: 'The energy is the area under the force graph',
			body: [
				'Each small step closer costs the force × the step: a thin strip of area under the force graph. Add up all the strips from far away to where the charge ends: the energy is the <b>shaded area</b>.',
				'Drag the slider. The area works out to $U = \\dfrac{kQq}{r}$: 0.09 J at 10 cm. Halve the distance to 5 cm and the energy doubles to 0.18 J.'
			],
			callout: {
				kind: 'tip',
				text: 'The energy is stored, like a squashed spring. Let go of the test charge and it flies away, turning the 0.09 J into kinetic energy.'
			},
			changes: [
				'− the far-away charge',
				'+ graph of force against distance',
				'+ the shaded area, and a distance slider'
			],
			metrics: area(10).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'r', label: 'Distance (cm)', min: 5, max: 30, step: 1, value: 10 }]
			},
			scene: area(10).scene,
			live: (v) => area(Number(v.r))
		},
		{
			short: 'Energy per coulomb',
			chapter: 'derive',
			title: 'Electric potential: energy for each coulomb',
			body: [
				'Twice the test charge would need twice the energy. Divide by the test charge and you get the energy for each coulomb at that point: the <b>electric potential</b>, $V = \\dfrac{U}{q} = \\dfrac{kQ}{r}$.',
				'Its unit is the joule per coulomb, which is the <b>volt</b>: the same volt as on a cell. At P, 10 cm from Q, $V = 9.0 \\times 10^4$ V. Each coulomb brought there from far away needs 90 000 J.'
			],
			callout: {
				kind: 'concept',
				text: 'As with gravitational potential, $V$ is zero far away. Gravity pulls, so its potential is negative. A + charge pushes a + test charge away, so around it $V$ is positive; around a − charge $V$ is negative.'
			},
			changes: ['− graph and slider', '+ the point P and its potential', '+ V = U/q = kQ/r'],
			metrics: metricsOf('10 cm', joules(energyAt(10)), volts(potAt(1, 10)), nc(fieldAt(1, 10))),
			scene: {
				entities: {
					...ball('a', 130, 225, 1),
					aQ: text(130, 185, 'Q = +1 μC', { size: 15, tone: 'muted' }),
					...spot('p', 270, 225, 'P'),
					pV: text(270, 190, `${sciTex(potAt(1, 10))} V`, { size: 16, tone: 'accent' }),
					law: panel(
						390,
						90,
						380,
						[
							'$U = \\dfrac{kQq}{r}$',
							'$U = \\dfrac{9.0 \\times 10^9 \\times 10^{-6} \\times 10^{-6}}{0.10} = 0.09\\ \\text{J}$',
							'$V = \\dfrac{U}{q} = \\dfrac{kQ}{r}$ (J/C = V)',
							'$V = \\dfrac{9.0 \\times 10^9 \\times 1 \\times 10^{-6}}{0.10} = 9.0 \\times 10^4\\ \\text{V}$'
						],
						{ title: 'Electric potential', size: 16, highlight: 3 }
					)
				}
			}
		},
		{
			short: 'Twice as far',
			chapter: 'predict',
			title: 'What is the potential at 20 cm?',
			body: [
				'At 10 cm from Q the potential is $9.0 \\times 10^4$ V. Point P₂ is 20 cm from Q, twice as far. What is the potential there?'
			],
			revealBody: [
				'<b>$4.5 \\times 10^4$ V</b>: half as much, because $V = kQ/r$ has $r$, not $r^2$, underneath. The field at P₂ is a quarter of the field at P, but the potential is a half.'
			],
			callout: {
				kind: 'warn',
				text: 'Don’t mix up field and potential. The field $E = kQ/r^2$ has a direction and falls as $1/r^2$. The potential $V = kQ/r$ is a plain number with no direction, and falls as $1/r$.'
			},
			changes: [
				'− the panel',
				'+ a second point, 20 cm from Q',
				'~ (after you answer) + its potential'
			],
			metrics: twice(false).metrics,
			predict: {
				question: 'At 20 cm the potential is…',
				choices: [
					{
						text: '$2.25 \\times 10^4$ V: a quarter, like the field',
						hint: 'The field goes as $1/r^2$, but the potential goes as $1/r$. Twice as far halves it.'
					},
					{ text: '$4.5 \\times 10^4$ V: a half', correct: true },
					{
						text: '$9.0 \\times 10^4$ V: same charge, same potential',
						hint: 'Farther from Q, the charge has been pushed less far against the repulsion, so less energy is stored.'
					},
					{
						text: '$1.8 \\times 10^5$ V: farther away, more energy',
						hint: 'Bringing the test charge only to 20 cm takes less pushing than bringing it to 10 cm.'
					}
				]
			},
			scene: twice(false).scene,
			live: ({ revealed }) => twice(revealed === true)
		},
		{
			short: 'Same-potential circles',
			chapter: 'explore',
			title: 'Equipotentials: where the potential is the same',
			body: [
				'Drag P around the charge. Move it round one of the circles and V doesn’t change: every point the same distance from Q has the same potential. These circles (spheres, in 3D) are called <b>equipotentials</b>.',
				'Moving a charge along an equipotential takes no energy at all, because its energy per coulomb stays the same. The field pushes at right angles to that path, so it does no work.'
			],
			callout: {
				kind: 'tip',
				text: 'Equipotentials are like contour lines on a map of a hill. Walk along a contour line and you neither climb nor descend.'
			},
			changes: ['− the two points', '+ three equipotential circles', '+ a point P you can drag'],
			metrics: dragP(C5.x + 15 * PX5, C5.y).metrics,
			interact: {
				kind: 'drag',
				handles: [
					{
						target: 'pP',
						label: 'point P',
						x: {
							key: 'x',
							min: C5.x - 31 * PX5,
							max: C5.x + 31 * PX5,
							step: PX5,
							value: C5.x + 15 * PX5
						},
						y: { key: 'y', min: C5.y - 30 * PX5, max: C5.y + 30 * PX5, step: PX5, value: C5.y }
					}
				]
			},
			scene: dragP(C5.x + 15 * PX5, C5.y).scene,
			live: (v) => dragP(Number(v.x), Number(v.y))
		},
		{
			short: 'Between + and −',
			chapter: 'predict',
			title: 'What is the potential halfway between + and −?',
			body: [
				'Back to the pair from the electric field lesson: +1 μC and −1 μC, 20 cm apart. At M, halfway, the field is $1.8 \\times 10^6$ N/C. What is the potential at M?'
			],
			revealBody: [
				'<b>Zero.</b> Potentials have no direction; they add as plain numbers, with their signs. +Q gives $+9.0 \\times 10^4$ V at M and −Q gives $-9.0 \\times 10^4$ V, so the total is 0 V. The whole line through M, at right angles to the pair, is at 0 V.'
			],
			callout: {
				kind: 'insight',
				text: '$V = 0$ at M, yet the field there is strong. The field depends on how steeply the potential changes, not on how big it is.'
			},
			changes: [
				'− the circles',
				'+ a +1 μC and a −1 μC charge, with midpoint M',
				'~ (after you answer) + the equipotentials'
			],
			metrics: between(false).metrics,
			predict: {
				question: 'At M, the potential is…',
				choices: [
					{
						text: '$1.8 \\times 10^5$ V: the two add, like the fields',
						hint: 'Potentials are plain numbers, with signs. What is $+9.0 \\times 10^4$ plus $-9.0 \\times 10^4$?'
					},
					{ text: '0 V', correct: true },
					{
						text: '$9.0 \\times 10^4$ V: only the + charge counts',
						hint: 'The − charge is just as close, and near a − charge the potential is negative.'
					},
					{
						text: 'it can’t be zero, because the field there isn’t zero',
						hint: 'Zero potential doesn’t mean zero field. The field is how fast V changes, not how big it is.'
					}
				]
			},
			scene: between(false).scene,
			live: ({ revealed }) => between(revealed === true)
		},
		{
			short: 'Downhill',
			chapter: 'insight',
			title: 'Field lines cross equipotentials at right angles',
			body: [
				'Add the field lines. They cross every equipotential at right angles, and they point <b>downhill</b>, from high potential to low. A positive charge let go here rolls downhill like a ball; a negative charge rolls uphill.',
				'Where the equipotentials crowd together, V changes quickly with distance and the field is strong. The field strength is how fast the potential drops per metre: $E = \\dfrac{\\Delta V}{\\Delta d}$, in volts per metre (V/m).'
			],
			changes: ['− the At M panel', '+ the field lines', '+ the rules linking field and potential'],
			metrics: metricsOf('10 cm from each', '—', '0 V (at M)', `${nc(E_MID)} (at M)`),
			scene: {
				entities: {
					...FIELD_LINES,
					...EQUIS,
					...pairBase(),
					rules: panel(
						520,
						90,
						250,
						[
							'Lines ⟂ equipotentials',
							'Field: high V → low V',
							'Crowded: strong field',
							'$E = \\dfrac{\\Delta V}{\\Delta d}$'
						],
						{ title: 'Field and potential', size: 15 }
					)
				}
			}
		},
		{
			short: 'Between two plates',
			chapter: 'derive',
			title: 'A uniform field: $E = V/d$',
			body: [
				'Between two flat, parallel metal plates the field is the same everywhere: a <b>uniform field</b>. The equipotentials are flat and evenly spaced, and the field lines are straight and parallel.',
				'Join the plates to 1000 V, 5 cm apart. The potential drops 200 V for each centimetre, so $E = \\dfrac{V}{d} = \\dfrac{1000\\ \\text{V}}{0.05\\ \\text{m}} = 2.0 \\times 10^4$ V/m. Turned round, $V = Ed$.'
			],
			callout: {
				kind: 'concept',
				text: 'Volts per metre and newtons per coulomb are the same unit, as the units line in the panel shows. So $2.0 \\times 10^4$ V/m means a force of $2.0 \\times 10^4$ N on each coulomb.'
			},
			changes: ['− the pair', '+ two plates at 1000 V and 0 V', '+ evenly spaced equipotentials'],
			metrics: PLATE_METRICS,
			scene: {
				entities: {
					...plates(),
					law: panel(
						420,
						80,
						350,
						[
							'$E = \\dfrac{V}{d}$',
							'$E = \\dfrac{1000\\ \\text{V}}{0.05\\ \\text{m}} = 2.0 \\times 10^4\\ \\text{V/m}$',
							'200 V for each 1 cm',
							'$\\dfrac{\\text{V}}{\\text{m}} = \\dfrac{\\text{J/C}}{\\text{m}} = \\dfrac{\\text{N m/C}}{\\text{m}} = \\dfrac{\\text{N}}{\\text{C}}$'
						],
						{ title: 'Uniform field', size: 16, highlight: 1 }
					)
				}
			}
		},
		{
			short: 'Speeding electrons',
			chapter: 'technique',
			title: 'The energy a charge gains: $W = qV$',
			body: [
				'An electron starts at rest by the 0 V plate. It is negative, so the field pulls it towards the 1000 V plate. Crossing a potential difference $V$, a charge $q$ gains energy $W = qV$, in the same way as a mass gains $m\\,\\Delta V$ falling through a gravitational potential difference.',
				'The electron gains $1.6 \\times 10^{-16}$ J and reaches $1.9 \\times 10^7$ m/s, about 19 000 km/s. X-ray tubes and old TV screens speed up electrons in exactly this way.'
			],
			callout: {
				kind: 'tip',
				text: 'The energy one electron gains across 1 V, $1.6 \\times 10^{-19}$ J, is called an electronvolt (eV). This electron gained 1000 eV.'
			},
			changes: [
				'− the plate working',
				'+ an electron pulled across the gap',
				'+ W = qV and its speed'
			],
			metrics: metricsOf(
				'5 cm (gap)',
				`${sci(W_E, 2)} J (gained)`,
				'1000 V',
				`${sci(E_PLATES, 2)} V/m`
			),
			scene: {
				entities: {
					...plates(),
					...ball('eG', 350, 225, -1, 9, 0.35),
					...ball('el', 140, 225, -1, 9),
					pull: segment(336, 225, 156, 225, {
						width: 2,
						dashed: true,
						arrow: 'end',
						tone: 'blue'
					}),
					pullL: text(245, 207, 'pulled to +', { size: 15, tone: 'blue' }),
					work: panel(
						420,
						80,
						350,
						[
							'$W = qV = 1.6 \\times 10^{-19} \\times 1000$',
							'$W = 1.6 \\times 10^{-16}$ J',
							'$\\tfrac12 mv^2 = W$',
							`$v = \\sqrt{\\dfrac{2 \\times 1.6 \\times 10^{-16}}{9.11 \\times 10^{-31}}} = ${parts(V_E, 2)[0]} \\times 10^{${parts(V_E, 2)[1]}}$ m/s`
						],
						{ title: 'Electron across 1000 V', size: 16, highlight: 3 }
					)
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>The energy to bring a charge in is the area under the force graph: $U = \\dfrac{kQq}{r}$.</li><li><b>Potential</b> $V = \\dfrac{U}{q} = \\dfrac{kQ}{r}$, in volts (J/C), zero far away. It falls as $1/r$ and has no direction.</li><li>Potentials from several charges add as plain numbers, with signs.</li><li><b>Equipotentials</b> cross field lines at right angles; the field points from high to low potential.</li><li>Uniform field: $E = \\dfrac{V}{d}$ (V/m = N/C). A charge crossing $V$ gains $W = qV$.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: two plates like these can store charge. That is a capacitor.'
			},
			changes: ['− the electron', '+ recap card'],
			metrics: PLATE_METRICS,
			scene: {
				entities: {
					...plates(),
					rules: panel(
						420,
						80,
						350,
						[
							'$U = \\dfrac{kQq}{r}$, $V = \\dfrac{kQ}{r}$ (volts)',
							'$V \\propto 1/r$, no direction',
							'Potentials add with signs',
							'Field ⟂ equipotentials, downhill',
							'$E = \\dfrac{V}{d}$, $W = qV$'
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
			question: 'How much energy does it take to move a charge along an equipotential?',
			choices: [
				{ text: 'none: its energy per coulomb doesn’t change', correct: true },
				{ text: 'more, the farther it moves' },
				{ text: 'the charge × the field strength' },
				{ text: 'it depends on which way the field points' }
			],
			explain:
				'Every point on an equipotential has the same $V$, and the field acts at right angles to the path, so it does no work.'
		},
		{
			kind: 'number',
			question:
				'Two parallel metal plates 2 cm apart are joined to 500 V. What is the field strength between them, in V/m?',
			answer: 25000,
			unit: 'V/m',
			explain: 'In a uniform field $E = \\dfrac{V}{d} = \\dfrac{500}{0.02} = 25\\,000$ V/m.'
		}
	]
};

export default lesson;
