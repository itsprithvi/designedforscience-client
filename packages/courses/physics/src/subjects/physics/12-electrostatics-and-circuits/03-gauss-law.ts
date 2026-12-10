import type { Entity } from '@dfs/engine';
import {
	axes,
	circle,
	counter,
	panel,
	plot,
	point,
	polygon,
	rect,
	sample,
	segment,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/12-electrostatics-and-circuits/03-gauss-law.md
 * No physics kit yet: charges are counters (red "+"), the metal dome is a
 * filled circle with small + counters round its rim, field lines are open
 * polygons with one arrow head (straight out to the edge of a box for one
 * charge or the dome, traced along the field for two charges), and a
 * Gaussian surface is a dashed accent circle or square.
 *
 * k = 9.0 × 10⁹, ε₀ = 8.85 × 10⁻¹² C²/(N m²). 1 μC: E × 4πr² = 1.13 × 10⁵ N m²/C
 * at every r; Q/ε₀ = 1.13 × 10⁵. Dome 5 μC, radius 15 cm: 2.0 × 10⁶ N/C at the
 * surface, 5.0 × 10⁵ at 30 cm, 2.22 × 10⁵ at 45 cm, 0 inside; flux 5.65 × 10⁵.
 */

type Entities = Record<string, Entity>;
type Box = { x0: number; y0: number; x1: number; y1: number };
type Charge = { x: number; y: number; q: number };

const K = 9.0e9;
const EPS0 = 8.85e-12;
const MICRO = 1e-6;
const r1 = (v: number) => Math.round(v * 10) / 10;

/** Field in N/C from q μC at r cm. */
const fieldAt = (q: number, r: number) => (K * q * MICRO) / (r / 100) ** 2;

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
function parts(v: number): [string, number] {
	const e = Math.floor(Math.log10(Math.abs(v)) + 1e-9);
	const m = Number((v / 10 ** e).toPrecision(3));
	const ms = Number.isInteger(m * 10) ? m.toFixed(1) : String(m);
	return [ms, e];
}
/** "9.0 × 10⁵" */
function sci(v: number) {
	const [m, e] = parts(v);
	return `${m} × 10${[...String(e)].map((c) => SUP[c]).join('')}`;
}
/** "$9.0 \\times 10^{5}$" */
function sciTex(v: number) {
	const [m, e] = parts(v);
	return `$${m} \\times 10^{${e}}$`;
}
const nc = (v: number) => (v === 0 ? '0 N/C' : `${sci(v)} N/C`);
const ncTex = (v: number) => (v === 0 ? '0 N/C' : `${sciTex(v)} N/C`);
const fluxStr = (q: number) =>
	q === 0 ? '0' : `${sci(Number(((q * MICRO) / EPS0).toPrecision(3)))} N m²/C`;
const FLUX1 = fluxStr(1); // 1.13 × 10⁵ N m²/C

// ── Pieces ──────────────────────────────────────────────────────────────────
function ball(id: string, x: number, y: number, r = 18): Entities {
	return { [id]: counter(x, y, { r, tone: 'error', text: '+' }) };
}

function spot(id: string, x: number, y: number, name: string): Entities {
	return {
		[id]: circle(x, y, 9, { dashed: true, tone: 'muted' }),
		[`${id}N`]: text(x, y + 25, name, { size: 16, tone: 'muted' })
	};
}

const gauss = (x: number, y: number, r: number) =>
	circle(x, y, r, { dashed: true, tone: 'accent' });

/** Distance along (ux, uy) from (x, y) to the edge of the box. */
function toEdge(b: Box, x: number, y: number, ux: number, uy: number) {
	const ts: number[] = [];
	if (ux > 1e-9) ts.push((b.x1 - x) / ux);
	if (ux < -1e-9) ts.push((b.x0 - x) / ux);
	if (uy > 1e-9) ts.push((b.y1 - y) / uy);
	if (uy < -1e-9) ts.push((b.y0 - y) / uy);
	return Math.min(...ts);
}

/** 16 straight field lines from (x, y), starting `from` units out, to the box edge. */
function rays(prefix: string, x: number, y: number, from: number, box: Box): Entities {
	const out: Entities = {};
	for (let i = 0; i < 16; i++) {
		const a = (22.5 * i * Math.PI) / 180;
		const ux = Math.cos(a);
		const uy = Math.sin(a);
		const t = toEdge(box, x, y, ux, uy);
		out[`${prefix}${i}`] = polygon(
			[r1(x + from * ux), r1(y + from * uy), r1(x + t * ux), r1(y + t * uy)],
			{ open: true, tone: 'teal', width: 1.8, arrows: [1] }
		);
	}
	return out;
}

// Traced lines for two + charges (step 4).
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
const inBox = (b: Box, x: number, y: number) => x >= b.x0 && x <= b.x1 && y >= b.y0 && y <= b.y1;

function trace(cs: Charge[], box: Box, x: number, y: number) {
	const ds = 2.5;
	const pts: number[] = [r1(x), r1(y)];
	for (let i = 1; i < 1200; i++) {
		const [ax, ay] = efield(cs, x, y);
		const m = Math.hypot(ax, ay);
		if (m < 1e-9) break;
		const [bx, by] = efield(cs, x + (ds / 2) * (ax / m), y + (ds / 2) * (ay / m));
		const mb = Math.hypot(bx, by);
		if (mb < 1e-9) break;
		x += ds * (bx / mb);
		y += ds * (by / mb);
		if (!inBox(box, x, y)) {
			pts.push(r1(x), r1(y));
			break;
		}
		if (i % 3 === 0) pts.push(r1(x), r1(y));
	}
	return pts;
}

function tracedLines(prefix: string, cs: Charge[], box: Box): Entities {
	const out: Entities = {};
	let k = 0;
	for (const c of cs)
		for (let i = 0; i < 16; i++) {
			const a = ((11.25 + 22.5 * i) * Math.PI) / 180;
			const pts = trace(cs, box, c.x + 20 * Math.cos(a), c.y + 20 * Math.sin(a));
			const n = pts.length / 2;
			const arrows = new Array<number>(Math.max(1, n - 1)).fill(0);
			if (n > 3) arrows[Math.floor((n - 1) / 2)] = 1;
			out[`${prefix}${k++}`] = polygon(pts, { open: true, tone: 'teal', width: 1.6, arrows });
		}
	return out;
}

/** The metal dome: a filled circle with 12 small + charges round its rim. */
function dome(x: number, y: number, r: number): Entities {
	const out: Entities = { dome: circle(x, y, r, { filled: true, tone: 'muted' }) };
	for (let i = 0; i < 12; i++) {
		const a = ((15 + 30 * i) * Math.PI) / 180;
		out[`dq${i}`] = counter(r1(x + r * Math.cos(a)), r1(y + r * Math.sin(a)), {
			r: 7,
			tone: 'error',
			text: '+'
		});
	}
	return out;
}

const metricsOf = (Q: string, r: string, flux: string, E: string) => ({ Q, r, flux, E });

// ── Step 2: count the lines ─────────────────────────────────────────────────
const BOX2: Box = { x0: 30, y0: 30, x1: 500, y1: 420 };
const C2 = { x: 230, y: 225 };
const LINES2 = rays('ln', C2.x, C2.y, 22, BOX2);

function count(r: number) {
	const e = fieldAt(1, r);
	const area = 4 * Math.PI * (r / 100) ** 2;
	return {
		scene: {
			entities: {
				...LINES2,
				gs: gauss(C2.x, C2.y, 7 * r),
				...ball('a', C2.x, C2.y),
				read: panel(
					520,
					110,
					250,
					[
						'Lines out: 16',
						`$E =$ ${ncTex(e)}`,
						`$A = 4\\pi r^2 = ${Number(area.toPrecision(3))}\\ \\text{m}^2$`,
						`$E \\times A =$ ${sciTex(e * area)}`
					],
					{ title: 'Through the surface', size: 16, highlight: 3 }
				)
			}
		},
		metrics: metricsOf('+1 μC', `${r} cm`, `${sci(e * area)} N m²/C`, nc(e))
	};
}

// ── Step 3: lopsided box ────────────────────────────────────────────────────
const C3 = { x: 200, y: 240 };
const LINES3 = rays('ln', C3.x, C3.y, 22, BOX2);

function lopsided(revealed: boolean) {
	const out: Entities = {
		...LINES3,
		sq: rect(110, 110, 250, 260, { tone: 'accent', dashed: true, fill: 0, width: 2.2 }),
		...ball('a', C3.x, C3.y),
		c1: text(640, 150, 'Circle: 16 lines out', { size: 19 }),
		c2: text(640, 200, revealed ? 'Lopsided box: 16 lines out' : 'Lopsided box: ? lines out', {
			size: 19,
			tone: revealed ? 'result' : 'unknown'
		})
	};
	if (revealed) out.c3 = text(640, 250, 'Each line crosses once', { size: 17, tone: 'muted' });
	return {
		scene: { entities: out },
		metrics: metricsOf('+1 μC', '—', revealed ? FLUX1 : '?', '—')
	};
}

// ── Step 4: inside or outside ───────────────────────────────────────────────
type Case = 'one' | 'two' | 'out';
const TWO: Charge[] = [
	{ x: 190, y: 225, q: 1 },
	{ x: 290, y: 225, q: 1 }
];
const LINES_TWO = tracedLines('tw', TWO, BOX2);
const LINES_OUT = rays('ln', 130, 225, 22, BOX2);

function cases(c: Case) {
	const counts: Record<Case, [number, number]> = { one: [16, 0], two: [32, 0], out: [3, 3] };
	const [o, i] = counts[c];
	let ents: Entities;
	if (c === 'one') ents = { ...LINES2, gs: gauss(C2.x, C2.y, 100), ...ball('a', C2.x, C2.y) };
	else if (c === 'two')
		ents = {
			...LINES_TWO,
			gs: gauss(240, 225, 150),
			...ball('a', TWO[0]!.x, TWO[0]!.y),
			...ball('b', TWO[1]!.x, TWO[1]!.y)
		};
	else ents = { ...LINES_OUT, gs: gauss(280, 225, 70), ...ball('a', 130, 225) };
	const q = c === 'one' ? 1 : c === 'two' ? 2 : 0;
	return {
		scene: {
			entities: {
				...ents,
				cnt: panel(520, 130, 250, [`Out: ${o}`, `In: ${i}`, `Net out: ${o - i}`], {
					title: 'Lines',
					size: 18,
					highlight: 2
				})
			}
		},
		metrics: metricsOf(q === 0 ? '0' : `+${q} μC`, '—', fluxStr(q), '—')
	};
}

// ── Step 5: Gauss's law ─────────────────────────────────────────────────────
const BOX5: Box = { x0: 30, y0: 30, x1: 370, y1: 420 };
const C5 = { x: 200, y: 225 };

// ── Steps 6–7: the dome ─────────────────────────────────────────────────────
const DOME_LINES = rays('ln', C5.x, C5.y, 98, BOX5);

function inside(revealed: boolean) {
	const out: Entities = {
		...DOME_LINES,
		...dome(C5.x, C5.y, 90),
		gs: gauss(C5.x, C5.y, 60),
		...spot('pA', C5.x, C5.y, 'A'),
		i1: text(580, 160, 'Charge inside the dashed sphere: 0', { size: 18 }),
		i2: text(580, 210, revealed ? 'Field at A: 0 N/C' : 'Field at A: ?', {
			size: 20,
			tone: revealed ? 'result' : 'unknown'
		})
	};
	if (revealed) out.i3 = text(580, 260, 'Zero everywhere inside', { size: 18, tone: 'result' });
	return {
		scene: { entities: out },
		metrics: metricsOf('0', '10 cm', '0', revealed ? '0 N/C' : '?')
	};
}

// ── Step 8: across the dome ─────────────────────────────────────────────────
const GF: Frame = { x: 470, y: 80, w: 290, h: 280, xmin: 0, xmax: 45, ymin: 0, ymax: 25 };
const domeField = (r: number) => (r < 15 ? 0 : fieldAt(5, r));

function across(r: number) {
	const e = domeField(r);
	const px = 130 + 5 * r;
	const len = (5 * e) / 1e5;
	const out: Entities = {
		...dome(130, 225, 75),
		...spot('pP', px, 225, 'P'),
		eL: text(Math.max(270, px + 11 + len / 2), 195, ncTex(e), { size: 15, tone: 'teal' }),
		graph: axes(GF, { xstep: 15, ystep: 5, xlabel: 'distance (cm)', ylabel: 'E (10⁵ N/C)' }),
		in0: plot(GF, [0, 0, 15, 0], { tone: 'teal' }),
		surf: plot(GF, [15, 0, 15, 20], { tone: 'muted', dashed: true }),
		curve: plot(
			GF,
			sample(GF, (x) => fieldAt(5, x) / 1e5, 90, 15, 45),
			{ tone: 'teal' }
		),
		now: point(GF, r, e / 1e5, { tone: 'result', guides: true }),
		read: text(250, 60, `${r} cm → ${ncTex(e)}`, { size: 19, tone: 'result' })
	};
	if (len > 0)
		out.eA = segment(px + 11, 225, px + 11 + len, 225, { width: 3, arrow: 'end', tone: 'teal' });
	return {
		scene: { entities: out },
		metrics: metricsOf('+5 μC', `${r} cm`, '—', nc(e))
	};
}

const lesson: LessonInput = {
	id: 'gauss-law',
	title: 'Gauss’s law: counting field lines',
	summary:
		'A metal dome holds enough charge to make your hair stand on end, yet inside it the field is exactly zero. Count field lines through closed surfaces to see why.',
	level: 'intermediate',
	minutes: 10,
	version: 1,
	requires: ['electric-field'],
	metrics: [
		{ key: 'Q', label: 'Inside' },
		{ key: 'r', label: 'Radius' },
		{ key: 'flux', label: 'Flux' },
		{ key: 'E', label: 'Field' }
	],
	goals: [
		{
			text: 'See that the same number of field lines crosses every closed surface around a charge',
			step: 2
		},
		{
			text: 'Predict that the shape and size of the surface don’t matter, only the charge inside',
			step: 4
		},
		{ text: 'State Gauss’s law, $\\Phi = Q/\\varepsilon_0$, and find a flux', step: 5 },
		{ text: 'Use it to find the field outside a charged sphere', step: 6 },
		{ text: 'Explain why the field inside a charged hollow conductor is zero', step: 8 }
	],
	steps: [
		{
			short: 'The charged dome',
			chapter: 'problem',
			title: 'What is the field inside a charged dome?',
			body: [
				'At a science centre, a hollow metal dome 15 cm in radius holds +5 μC of charge, spread over its outside surface. Touch it and your hair stands on end.',
				'What is the field at B, just outside? And at A, inside the dome, surrounded by all that charge? Coulomb’s law is for point charges, not charge spread over a sphere. <b>You need a new tool.</b>'
			],
			callout: {
				kind: 'concept',
				text: 'On a metal (a conductor), charges are free to move. Like charges push each other as far apart as they can, so they spread out over the outside surface.'
			},
			changes: ['+ a charged metal dome', '+ points A (inside) and B (outside)', '+ the questions'],
			metrics: metricsOf('+5 μC', '15 cm', '?', '?'),
			scene: {
				entities: {
					...dome(230, 225, 105),
					domeL: text(230, 365, 'metal dome, radius 15 cm', { size: 16, tone: 'muted' }),
					...spot('pA', 230, 200, 'A'),
					...spot('pB', 347, 225, 'B'),
					t1: text(610, 160, 'Charge on the dome: +5 μC', { size: 19 }),
					t2: text(610, 210, 'Field at B, just outside: ?', { size: 19, tone: 'unknown' }),
					t3: text(610, 260, 'Field at A, inside: ?', { size: 19, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Count the lines',
			chapter: 'explore',
			title: 'Every closed surface catches the same lines',
			body: [
				'The dashed circle is a closed surface around the charge; in 3D it is a sphere. Drag the slider to make it bigger. However big it gets, <b>the same 16 lines cross it</b>.',
				'Farther out, the field is weaker by $1/r^2$, but the sphere’s area $4\\pi r^2$ is bigger by $r^2$. So field × area stays the same: $1.13 \\times 10^5$ N m²/C. Field × area is called the <b>electric flux</b>, $\\Phi$: it measures how many field lines pass through.'
			],
			callout: {
				kind: 'tip',
				text: 'The picture is a slice through the middle. In 3D the lines spread over the whole sphere, which is why the field falls as $1/r^2$.'
			},
			changes: [
				'− the dome',
				'+ a point charge with 16 field lines',
				'+ a closed surface you can resize'
			],
			metrics: count(10).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'r', label: 'Radius (cm)', min: 5, max: 25, step: 1, value: 10 }]
			},
			scene: count(10).scene,
			live: (v) => count(Number(v.r))
		},
		{
			short: 'A different shape',
			chapter: 'predict',
			title: 'What if the surface is a lopsided box?',
			body: [
				'Now the closed surface is a square box, and the charge is not even in the middle. Part of the box is close to the charge; its far corners are a long way off. How many lines come out through it?'
			],
			revealBody: [
				'<b>Still 16.</b> Every line starts on the charge and runs out to far away, so it must cross the surface once, wherever the surface is. The flux is still $1.13 \\times 10^5$ N m²/C.'
			],
			changes: [
				'~ the circle becomes a lopsided square box',
				'~ the charge moves off-centre',
				'~ (after you answer) + the count'
			],
			metrics: lopsided(false).metrics,
			predict: {
				question: 'How many lines come out through the box?',
				choices: [
					{
						text: 'more than 16: the box is bigger',
						hint: 'A bigger surface doesn’t make more lines. Count where each line leaves the box.'
					},
					{
						text: 'fewer than 16: its corners are far from the charge',
						hint: 'The field is weak at the corners, but every line still has to cross the box to get out.'
					},
					{ text: '16: the same as the circle', correct: true },
					{
						text: 'it depends where the charge sits',
						hint: 'Move the charge anywhere inside: each of its 16 lines still leaves through the box exactly once.'
					}
				]
			},
			scene: lopsided(false).scene,
			live: ({ revealed }) => lopsided(revealed === true)
		},
		{
			short: 'Inside or outside',
			chapter: 'explore',
			title: 'Only the charge inside counts',
			body: [
				'Switch between the three cases. Two charges inside send out twice as many lines: <b>the flux doubles</b>. A charge outside the surface sends lines in one side and out the other, so the net flux is zero.',
				'So the net number of lines leaving a closed surface depends only on the <b>charge inside it</b>. Not its size, not its shape, not charges outside.'
			],
			changes: ['− the box', '+ three cases to switch between', '+ a line count'],
			metrics: cases('one').metrics,
			interact: {
				kind: 'toggle',
				key: 'case',
				label: 'Charges',
				value: 'one',
				options: [
					{ value: 'one', label: 'one inside' },
					{ value: 'two', label: 'two inside' },
					{ value: 'out', label: 'outside' }
				]
			},
			scene: cases('one').scene,
			live: (v) => {
				const c = String(v.case);
				return cases(c === 'two' || c === 'out' ? c : 'one');
			}
		},
		{
			short: 'Gauss’s law',
			chapter: 'derive',
			title: 'Flux out = charge inside ÷ $\\varepsilon_0$',
			body: [
				'Work out the flux through a sphere around a point charge. The field is $kQ/r^2$ and the area is $4\\pi r^2$, so the $r^2$ cancels: $\\Phi = 4\\pi kQ$. Since $k = \\dfrac{1}{4\\pi\\varepsilon_0}$, this is $Q/\\varepsilon_0$.',
				'That is <b>Gauss’s law</b>: the total flux out of any closed surface equals the charge inside divided by $\\varepsilon_0$, $\\Phi = \\dfrac{Q_\\text{inside}}{\\varepsilon_0}$. The surface you choose is called a Gaussian surface.'
			],
			callout: {
				kind: 'concept',
				text: 'Units: N/C × m² = N m²/C. When the field crosses a flat surface at right angles, $\\Phi = EA$. Tilt the surface by an angle θ and fewer lines cross it: $\\Phi = EA\\cos\\theta$.'
			},
			changes: ['− the toggle cases', '+ one charge and a sphere', '+ Gauss’s law working'],
			metrics: metricsOf('+1 μC', '—', FLUX1, '—'),
			scene: {
				entities: {
					...rays('ln', C5.x, C5.y, 22, BOX5),
					gs: gauss(C5.x, C5.y, 100),
					...ball('a', C5.x, C5.y),
					law: panel(
						390,
						70,
						380,
						[
							'Sphere: $E = \\dfrac{kQ}{r^2}$, $A = 4\\pi r^2$',
							'$\\Phi = EA = 4\\pi kQ$',
							'$4\\pi k = \\dfrac{1}{\\varepsilon_0}$, so $\\Phi = \\dfrac{Q}{\\varepsilon_0}$',
							'$\\Phi = \\dfrac{1 \\times 10^{-6}}{8.85 \\times 10^{-12}} = 1.13 \\times 10^5\\ \\text{N m}^2/\\text{C}$'
						],
						{ title: 'Gauss’s law', size: 17, highlight: 3 }
					)
				}
			}
		},
		{
			short: 'Outside the dome',
			chapter: 'technique',
			title: 'Outside a charged sphere: as if the charge were at the centre',
			body: [
				'Draw a Gaussian sphere around the dome, a little bigger than it. Inside is the dome’s +5 μC. By symmetry the field is the same size everywhere on the sphere and points straight out.',
				'So $E \\times 4\\pi r^2 = Q/\\varepsilon_0$, which gives $E = kQ/r^2$: <b>the same as if all the charge sat at the centre</b>. At B, just outside the surface, $E = 2.0 \\times 10^6$ N/C. That is close to the $3 \\times 10^6$ N/C at which air sparks, which is why such domes crackle.'
			],
			changes: [
				'− the point charge',
				'+ the dome with a Gaussian sphere round it',
				'+ the working'
			],
			metrics: metricsOf('+5 μC', '15 cm', fluxStr(5), nc(fieldAt(5, 15))),
			scene: {
				entities: {
					...DOME_LINES,
					...dome(C5.x, C5.y, 90),
					gs: gauss(C5.x, C5.y, 120),
					law: panel(
						390,
						70,
						380,
						[
							'Symmetry: the same $E$ all over it',
							'$E \\times 4\\pi r^2 = \\dfrac{Q}{\\varepsilon_0}$',
							'$E = \\dfrac{Q}{4\\pi\\varepsilon_0 r^2} = \\dfrac{kQ}{r^2}$',
							'At the surface, $r = 0.15$ m:',
							'$E = \\dfrac{9.0 \\times 10^9 \\times 5 \\times 10^{-6}}{0.15^2} = 2.0 \\times 10^6$ N/C'
						],
						{ title: 'Outside the dome', size: 16, highlight: 4 }
					)
				}
			}
		},
		{
			short: 'Inside the dome',
			chapter: 'predict',
			title: 'What is the field inside the dome?',
			body: [
				'Now draw the Gaussian sphere inside the dome, 10 cm in radius. All the charge sits on the outside of the metal, so there is <b>no charge inside</b> this sphere. What is the field at A?'
			],
			revealBody: [
				'<b>Zero.</b> No charge inside means zero flux. By symmetry the field on the sphere would have to point straight out (or in) everywhere, and that would make a flux. So the field must be zero, on this sphere and on every sphere inside the dome.'
			],
			callout: {
				kind: 'warn',
				text: 'Zero flux does not always mean zero field: lines can go in one side and out the other, as in step 4. Here symmetry is what forces the field to be zero.'
			},
			changes: [
				'− the working',
				'~ the Gaussian sphere shrinks inside the dome',
				'~ (after you answer) + the field inside: 0'
			],
			metrics: inside(false).metrics,
			predict: {
				question: 'The field at A, inside the dome, is…',
				choices: [
					{
						text: 'stronger than at B: you are surrounded by charge',
						hint: 'The charge pushes from every side at once. Count the charge inside the dashed sphere.'
					},
					{
						text: '$2.0 \\times 10^6$ N/C, the same as on the surface',
						hint: 'Gauss’s law uses the charge inside the surface. How much is inside the small dashed sphere?'
					},
					{ text: '0 N/C', correct: true },
					{
						text: 'about half of $2.0 \\times 10^6$ N/C',
						hint: 'There is no charge inside the dashed sphere at all, so there is no flux.'
					}
				]
			},
			scene: inside(false).scene,
			live: ({ revealed }) => inside(revealed === true)
		},
		{
			short: 'Field across the dome',
			chapter: 'explore',
			title: 'Zero inside, $kQ/r^2$ outside',
			body: [
				'Drag P from the centre out to 45 cm. Inside the dome the field is zero all the way. At the surface it jumps to $2.0 \\times 10^6$ N/C, then falls as $1/r^2$, exactly like a point charge at the centre.',
				'This is why a metal box shields what is inside it from electric fields: the charges arrange themselves on the outside so the field inside is zero. It is called a <b>Faraday cage</b>.'
			],
			callout: {
				kind: 'insight',
				text: 'A car’s metal body works as a rough Faraday cage. When lightning strikes, the charge flows over the outside and into the ground, and the people inside are safe.'
			},
			changes: [
				'− the Gaussian sphere',
				'+ graph of field against distance',
				'+ a point P you move with the slider'
			],
			metrics: across(30).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'r', label: 'Distance (cm)', min: 0, max: 45, step: 1, value: 30 }]
			},
			scene: across(30).scene,
			live: (v) => across(Number(v.r))
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Flux</b> $\\Phi$ counts field lines through a surface: $\\Phi = EA$ when the field crosses at right angles (N m²/C).</li><li><b>Gauss’s law:</b> the flux out of any closed surface is $\\Phi = \\dfrac{Q_\\text{inside}}{\\varepsilon_0}$, whatever its size or shape.</li><li>Charges outside the surface add nothing: their lines go in and out again.</li><li>Outside a charged sphere, $E = \\dfrac{kQ}{r^2}$, as if the charge were at its centre.</li><li>Inside a charged hollow conductor, $E = 0$: a Faraday cage.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: how much energy does it take to push a charge towards another one? That is the electric potential.'
			},
			changes: ['− the dome and graph', '+ recap card'],
			metrics: metricsOf('+1 μC', '10 cm', FLUX1, nc(fieldAt(1, 10))),
			scene: {
				entities: {
					...rays('ln', C5.x, C5.y, 22, BOX5),
					gs: gauss(C5.x, C5.y, 100),
					...ball('a', C5.x, C5.y),
					rules: panel(
						390,
						70,
						380,
						[
							'$\\Phi = EA$ (N m²/C)',
							'$\\Phi = \\dfrac{Q_\\text{inside}}{\\varepsilon_0}$, any closed surface',
							'Outside charges add nothing',
							'Sphere: $E = \\dfrac{kQ}{r^2}$ outside',
							'Hollow conductor: $E = 0$ inside'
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
				'A closed surface has +3 μC inside it, and a +5 μC charge sits just outside it. The net flux out of the surface depends on…',
			choices: [
				{ text: 'only the +3 μC inside', correct: true },
				{ text: 'only the +5 μC outside' },
				{ text: 'both charges, 8 μC in all' },
				{ text: 'the shape and size of the surface' }
			],
			explain:
				'Gauss’s law: flux $= Q_\\text{inside}/\\varepsilon_0$. Lines from an outside charge go in one side and out the other, so they add nothing.'
		},
		{
			kind: 'number',
			question:
				'The science-centre dome (radius 15 cm) holds +5 μC. What is the field 30 cm from its centre, in N/C? ($k = 9.0 \\times 10^9$ N m²/C²)',
			answer: 500000,
			tolerance: 1000,
			unit: 'N/C',
			explain:
				'Outside, the dome acts like a point charge at its centre: $E = \\dfrac{9.0 \\times 10^9 \\times 5 \\times 10^{-6}}{0.30^2} = 5.0 \\times 10^5$ N/C.'
		}
	]
};

export default lesson;
