import type { Entity } from '@dfs/engine';
import {
	axes,
	circle,
	counter,
	panel,
	plot,
	point,
	polygon,
	sample,
	segment,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/12-electrostatics-and-circuits/02-electric-field.md
 * No physics kit yet: a charged ball is a counter with "+" or "−" inside
 * (red / blue, as in coulombs-law), an empty point is a small dashed circle,
 * forces are red arrow segments (35 units per newton) and field arrows are
 * teal. Field lines are open polygons with one arrow head half-way along:
 * straight for one charge, traced along the field for two (midpoint method,
 * as in magnets-and-fields).
 *
 * k = 9.0 × 10⁹ N m²/C². E = kQ/r² for 1 μC: 5 cm → 3.6 × 10⁶, 10 cm → 9.0 × 10⁵,
 * 15 cm → 4.0 × 10⁵, 20 cm → 2.25 × 10⁵, 30 cm → 1.0 × 10⁵ N/C. Midpoint of
 * +1 μC and −1 μC 20 cm apart: 1.8 × 10⁶ N/C; two +1 μC: 0.
 */

type Entities = Record<string, Entity>;

const K = 9.0e9; // N m²/C²
const MICRO = 1e-6;
const N_PX = 35; // force arrow scene units per newton
const r1 = (v: number) => Math.round(v * 10) / 10;

/** Field in N/C, q μC, r cm away. */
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
/** Mantissa and exponent, with "2.25" kept but "9.0" shown with one decimal. */
function parts(v: number): [string, number] {
	const e = Math.floor(Math.log10(Math.abs(v)) + 1e-9);
	const m = Number((v / 10 ** e).toPrecision(3));
	const ms = Number.isInteger(m * 10) ? m.toFixed(1) : String(m);
	return [ms, e];
}
/** "9.0 × 10⁵ N/C" for metrics. */
function nc(v: number) {
	if (v === 0) return '0 N/C';
	const [m, e] = parts(v);
	return `${m} × 10${[...String(e)].map((c) => SUP[c]).join('')} N/C`;
}
/** "$9.0 \\times 10^{5}$ N/C" for scene text and panels. */
function ncTex(v: number) {
	const [m, e] = parts(v);
	return `$${m} \\times 10^{${e}}$ N/C`;
}
const micro = (q: number) => `${q > 0 ? '+' : '−'}${Math.abs(q)} μC`;

/** A charged ball: red "+" or blue "−". */
function ball(id: string, x: number, y: number, q: number, r = 22): Entities {
	return {
		[id]: counter(x, y, { r, tone: q > 0 ? 'error' : 'blue', text: q > 0 ? '+' : '−' })
	};
}

/** An empty point: a small dashed circle with a letter under it. */
function spot(id: string, x: number, y: number, name: string): Entities {
	return {
		[id]: circle(x, y, 10, { dashed: true, tone: 'muted' }),
		[`${id}N`]: text(x, y + 26, name, { size: 17, tone: 'muted' })
	};
}

function marker(id: string, x1: number, x2: number, y: number, label: string): Entities {
	return {
		[id]: segment(x1, y, x2, y, { width: 1.5, arrow: 'both', tone: 'muted' }),
		[`${id}L`]: text((x1 + x2) / 2, y + 20, label, { size: 15, tone: 'muted' })
	};
}

/** Straight field line as a 2-point open polygon with an arrow head at its middle. */
const straightLine = (x1: number, y1: number, x2: number, y2: number) =>
	polygon([r1(x1), r1(y1), r1(x2), r1(y2)], {
		open: true,
		tone: 'teal',
		width: 1.8,
		arrows: [1]
	});

// ── Two-charge field lines ──────────────────────────────────────────────────
type Charge = { x: number; y: number; q: number };
type Box = { x0: number; y0: number; x1: number; y1: number };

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

/** Trace a field line from (x, y); dir −1 traces against the field. */
function trace(cs: Charge[], box: Box, x: number, y: number, dir: 1 | -1) {
	const ds = 2.5;
	const pts: number[] = [r1(x), r1(y)];
	let hit = false;
	for (let i = 1; i < 1200; i++) {
		const [ax, ay] = efield(cs, x, y);
		const m = Math.hypot(ax, ay);
		if (m < 1e-9) break;
		const mx = x + ((dir * ds) / 2) * (ax / m);
		const my = y + ((dir * ds) / 2) * (ay / m);
		const [bx, by] = efield(cs, mx, my);
		const mb = Math.hypot(bx, by);
		if (mb < 1e-9) break;
		x += dir * ds * (bx / mb);
		y += dir * ds * (by / mb);
		if (!inBox(box, x, y)) {
			pts.push(r1(x), r1(y));
			break;
		}
		const end = cs.find((c) => c.q === -dir && Math.hypot(x - c.x, y - c.y) < 22);
		if (end) {
			pts.push(r1(x), r1(y));
			hit = true;
			break;
		}
		if (i % 3 === 0) pts.push(r1(x), r1(y));
	}
	return { pts, hit };
}

function curvedLine(pts: number[]) {
	const n = pts.length / 2;
	const arrows = new Array<number>(Math.max(1, n - 1)).fill(0);
	if (n > 3) arrows[Math.floor((n - 1) / 2)] = 1;
	return polygon(pts, { open: true, tone: 'teal', width: 1.6, arrows, alpha: 0.7 });
}

const BOX: Box = { x0: 30, y0: 40, x1: 500, y1: 380 };
const LEFT = { x: 140, y: 225 };
const RIGHT = { x: 380, y: 225 };
const MID = { x: 260, y: 225 };
const ANGLES = [15, 45, 75, 105, 135, 165, 195, 225, 255, 285, 315, 345];

function pairLines(q2: number): Entities {
	const cs: Charge[] = [
		{ ...LEFT, q: 1 },
		{ ...RIGHT, q: q2 }
	];
	const out: Entities = {};
	let k = 0;
	for (const c of cs) {
		const dir: 1 | -1 = c.q > 0 ? 1 : -1;
		for (const a of ANGLES) {
			const rad = (a * Math.PI) / 180;
			const t = trace(cs, BOX, c.x + 24 * Math.cos(rad), c.y + 24 * Math.sin(rad), dir);
			// Lines into a − charge that came from + are already drawn from the + end.
			if (dir < 0 && t.hit) continue;
			let pts = t.pts;
			if (dir < 0) {
				const rev: number[] = [];
				for (let i = pts.length - 2; i >= 0; i -= 2) rev.push(pts[i]!, pts[i + 1]!);
				pts = rev;
			}
			if (pts.length >= 8) out[`fl${k++}`] = curvedLine(pts);
		}
	}
	return out;
}
const LINES_PM = pairLines(-1);
const LINES_PP = pairLines(1);

const metricsOf = (Q: string, r: string, F: string, E: string) => ({ Q, r, F, E });

// ── Step 1 ──────────────────────────────────────────────────────────────────
const sourceLabel = (x: number, y: number, q = 1) =>
	text(x, y - 40, `Q = ${micro(q)}`, { size: 15, tone: 'muted' });

// ── Step 2: twice the test charge ───────────────────────────────────────────
function twice(revealed: boolean) {
	const out: Entities = {
		...ball('a', 150, 130, 1),
		aQ: sourceLabel(150, 130),
		...ball('b', 150, 310, 1),
		bQ: sourceLabel(150, 310),
		t1: counter(290, 130, { r: 12, tone: 'error', text: '+' }),
		t1Q: text(290, 102, '+1 μC', { size: 15, tone: 'muted' }),
		f1: segment(302, 130, 302 + 0.9 * N_PX, 130, { width: 3, arrow: 'end', tone: 'error' }),
		f1L: text(318, 156, '0.9 N', { size: 15, tone: 'error' }),
		t2: counter(290, 310, { r: 14, tone: 'error', text: '+' }),
		t2Q: text(290, 280, '+2 μC', { size: 15, tone: 'muted' }),
		r1: text(610, 130, revealed ? '0.9 N ÷ 1 μC = 0.9 N per μC' : '1 μC: 0.9 N', {
			size: 19,
			tone: revealed ? 'result' : 'ink'
		}),
		r2: text(610, 310, revealed ? '1.8 N ÷ 2 μC = 0.9 N per μC' : '2 μC: ? N', {
			size: 19,
			tone: revealed ? 'result' : 'unknown'
		})
	};
	if (revealed) {
		out.f2 = segment(304, 310, 304 + 1.8 * N_PX, 310, { width: 3, arrow: 'end', tone: 'error' });
		out.f2L = text(336, 336, '1.8 N', { size: 15, tone: 'error' });
	} else out.f2L = text(330, 310, '?', { size: 30, tone: 'unknown' });
	return {
		scene: { entities: out },
		metrics: metricsOf('+1 μC', '10 cm', revealed ? '1.8 N' : '?', '?')
	};
}

// ── Step 4: move P ──────────────────────────────────────────────────────────
const GF: Frame = { x: 470, y: 70, w: 290, h: 290, xmin: 0, xmax: 30, ymin: 0, ymax: 40 };
const E_PX = 4.5; // field arrow units per 10⁵ N/C

function moveP(r: number) {
	const e = fieldAt(1, r);
	const px = 70 + 10 * r;
	const len = (E_PX * e) / 1e5;
	const labelX = Math.min(400, Math.max(140, px + 12 + len / 2));
	return {
		scene: {
			entities: {
				...ball('a', 70, 220, 1),
				aQ: text(70, 180, '+1 μC', { size: 15, tone: 'muted' }),
				...spot('p', px, 220, 'P'),
				eA: segment(px + 12, 220, px + 12 + len, 220, { width: 3, arrow: 'end', tone: 'teal' }),
				eL: text(labelX, 188, ncTex(e), { size: 15, tone: 'teal' }),
				...marker('dist', 70, px, 280, `${r} cm`),
				graph: axes(GF, { xstep: 5, ystep: 10, xlabel: 'distance (cm)', ylabel: 'E (10⁵ N/C)' }),
				curve: plot(
					GF,
					sample(GF, (x) => fieldAt(1, x) / 1e5, 120, 4.75, 30),
					{ tone: 'teal' }
				),
				now: point(GF, r, e / 1e5, { tone: 'result', guides: true }),
				read: text(230, 110, `${r} cm → ${ncTex(e)}`, { size: 19, tone: 'result' })
			}
		},
		metrics: metricsOf('+1 μC', `${r} cm`, '—', nc(e))
	};
}

// ── Step 5: plus or minus ───────────────────────────────────────────────────
const C5 = { x: 230, y: 225 };
function arrowsAround(q: number): Entities {
	const out: Entities = {};
	const rings: [number, number][] = [
		[70, 60],
		[140, 15]
	];
	rings.forEach(([rad, len], ri) => {
		for (let i = 0; i < 8; i++) {
			const a = ((22.5 + 45 * i) * Math.PI) / 180;
			const ux = Math.cos(a);
			const uy = Math.sin(a);
			const [from, to] = q > 0 ? [rad - len / 2, rad + len / 2] : [rad + len / 2, rad - len / 2];
			out[`ar${ri}_${i}`] = segment(
				r1(C5.x + from * ux),
				r1(C5.y + from * uy),
				r1(C5.x + to * ux),
				r1(C5.y + to * uy),
				{ width: 2.5, arrow: 'end', tone: 'teal' }
			);
		}
	});
	return out;
}

function plusMinus(q: number) {
	return {
		scene: {
			entities: {
				ring1: circle(C5.x, C5.y, 70, { dashed: true, tone: 'muted' }),
				ring2: circle(C5.x, C5.y, 140, { dashed: true, tone: 'muted' }),
				ring1L: text(C5.x, C5.y + 82, '5 cm', { size: 14, tone: 'muted' }),
				ring2L: text(C5.x, C5.y + 158, '10 cm', { size: 14, tone: 'muted' }),
				...arrowsAround(q),
				...ball('a', C5.x, C5.y, q),
				dir: panel(
					470,
					90,
					300,
					[
						'+Q: arrows point away',
						'−Q: arrows point in',
						`5 cm: ${ncTex(fieldAt(1, 5))}`,
						`10 cm: ${ncTex(fieldAt(1, 10))}`,
						'electron: pushed against the arrow'
					],
					{ title: 'Direction', size: 16, highlight: q > 0 ? 0 : 1 }
				)
			}
		},
		metrics: metricsOf(micro(q), '5 and 10 cm', '—', '3.6 × 10⁶ and 9.0 × 10⁵ N/C')
	};
}

// ── Step 6 and recap: field lines of one charge ─────────────────────────────
function radial(cx: number, cy: number, rEnd: number): Entities {
	const out: Entities = {};
	for (let i = 0; i < 12; i++) {
		const a = (30 * i * Math.PI) / 180;
		out[`ln${i}`] = straightLine(
			cx + 26 * Math.cos(a),
			cy + 26 * Math.sin(a),
			cx + rEnd * Math.cos(a),
			cy + rEnd * Math.sin(a)
		);
	}
	return out;
}

// ── Steps 7–8: two charges ──────────────────────────────────────────────────
function pairBase(q2: number, withMarker = false): Entities {
	return {
		...ball('a', LEFT.x, LEFT.y, 1),
		// Labels sit outside the pair, in the gap between field lines along the axis.
		aQ: text(LEFT.x - 30, LEFT.y, '+1 μC', { size: 15, tone: 'muted', anchor: 'end' }),
		...ball('b', RIGHT.x, RIGHT.y, q2),
		bQ: text(RIGHT.x + 30, RIGHT.y, micro(q2), { size: 15, tone: 'muted', anchor: 'start' }),
		...(withMarker ? marker('dist', LEFT.x, RIGHT.x, 300, '20 cm') : {})
	};
}

const E_MID = fieldAt(1, 10); // 9.0e5 from each
const M_PX = 40 / E_MID; // 40 units per 9.0 × 10⁵ N/C at M

function midpoint(revealed: boolean) {
	const out: Entities = {
		...(revealed ? LINES_PM : {}),
		...pairBase(-1, true),
		...spot('m', MID.x, MID.y, 'M'),
		// Beside M, where no field line crosses it.
		mN: text(MID.x - 24, MID.y, 'M', { size: 16, tone: 'muted' })
	};
	if (revealed) {
		const l = E_MID * M_PX;
		out.e1 = segment(MID.x - l / 2, MID.y - 34, MID.x + l / 2, MID.y - 34, {
			width: 2.5,
			arrow: 'end',
			tone: 'teal'
		});
		out.e2 = segment(MID.x - l / 2, MID.y - 52, MID.x + l / 2, MID.y - 52, {
			width: 2.5,
			arrow: 'end',
			tone: 'teal'
		});
		out.eT = segment(MID.x - l, MID.y + 52, MID.x + l, MID.y + 52, {
			width: 3.5,
			arrow: 'end',
			tone: 'result'
		});
	} else out.mQ = text(MID.x, MID.y - 40, '?', { size: 30, tone: 'unknown' });
	out.at = panel(
		520,
		120,
		250,
		revealed
			? [`From +Q: ${ncTex(E_MID)} →`, `From −Q: ${ncTex(E_MID)} →`, `Total: ${ncTex(2 * E_MID)} →`]
			: ['From +Q: ?', 'From −Q: ?', 'Total: ?'],
		{ title: 'Field at M', size: 16, highlight: revealed ? 2 : undefined }
	);
	return {
		scene: { entities: out },
		metrics: metricsOf('+1 and −1 μC', '10 cm from each', '—', revealed ? nc(2 * E_MID) : '?')
	};
}

function likeUnlike(kind: 'pm' | 'pp') {
	const q2 = kind === 'pm' ? -1 : 1;
	const out: Entities = {
		...(kind === 'pm' ? LINES_PM : LINES_PP),
		...pairBase(q2),
		kind: text(
			MID.x,
			408,
			kind === 'pm' ? `dipole: ${ncTex(2 * E_MID)} at M` : 'neutral point: E = 0 at M',
			{ size: 18, tone: 'result' }
		),
		at: panel(520, 140, 250, ['+ and −: fields add', '+ and +: fields cancel'], {
			title: 'At M',
			size: 17,
			highlight: kind === 'pm' ? 0 : 1
		})
	};
	if (kind === 'pp') {
		out.mDot = counter(MID.x, MID.y, { r: 6, tone: 'result' });
		out.mDotL = text(MID.x, MID.y - 26, '$E = 0$', { size: 16, tone: 'result' });
	}
	return {
		scene: { entities: out },
		metrics: metricsOf(
			kind === 'pm' ? '+1 and −1 μC' : '+1 and +1 μC',
			'10 cm from each',
			'—',
			kind === 'pm' ? nc(2 * E_MID) : '0 N/C'
		)
	};
}

const lesson: LessonInput = {
	id: 'electric-field',
	title: 'Electric fields and field lines',
	summary:
		'A charge pushes on anything you bring near it, before you even bring it. Describe that waiting push at every point, draw it as field lines, and find out where it cancels.',
	level: 'intermediate',
	minutes: 9,
	version: 1,
	requires: ['coulombs-law', 'vectors-in-physics'],
	metrics: [
		{ key: 'Q', label: 'Source' },
		{ key: 'r', label: 'Dist.' },
		{ key: 'F', label: 'Force' },
		{ key: 'E', label: 'Field' }
	],
	goals: [
		{
			text: 'Predict that twice the test charge feels twice the force, so force per coulomb stays the same',
			step: 2
		},
		{ text: 'Use $E = F/q$ and $E = kQ/r^2$, in N/C', step: 3 },
		{ text: 'Know that the field points away from + charges and towards − charges', step: 5 },
		{ text: 'Draw and read field lines', step: 6 },
		{ text: 'Add fields from two charges as vectors, and find a neutral point', step: 8 }
	],
	steps: [
		{
			short: 'The push waiting at P',
			chapter: 'problem',
			title: 'What is it like at a point near a charge?',
			body: [
				'A small ball carries a charge Q = +1 μC. Point P is 10 cm away, in empty air. In the last lesson, a +1 μC charge placed at P was pushed with 0.9 N.',
				'But the push depends on what you put there. A bigger charge, a negative charge, a speck of dust: each feels something different. <b>Can you describe point P itself, before anything is put there?</b>'
			],
			callout: {
				kind: 'concept',
				text: 'The charge that makes the push, Q, is called the source charge. A small charge you place to feel the push is called a test charge.'
			},
			changes: ['+ a +1 μC source charge', '+ an empty point P, 10 cm away', '+ the question'],
			metrics: metricsOf('+1 μC', '10 cm', '?', '?'),
			scene: {
				entities: {
					...ball('a', 150, 220, 1),
					aQ: sourceLabel(150, 220),
					...spot('p', 290, 220, 'P'),
					pQ: text(325, 220, '?', { size: 30, tone: 'unknown' }),
					...marker('dist', 150, 290, 280, '10 cm'),
					k1: text(600, 170, '+1 μC at P: 0.9 N', { size: 20 }),
					k2: text(600, 215, '+2 μC at P: ?', { size: 20, tone: 'unknown' }),
					k3: text(600, 260, 'an electron at P: ?', { size: 20, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Double the test charge',
			chapter: 'predict',
			title: 'Put twice the charge at P',
			body: [
				'Keep Q where it is. Take away the +1 μC test charge and put a +2 μC charge at P instead, twice as much. How hard is it pushed?'
			],
			revealBody: [
				'<b>1.8 N</b>: twice the charge, twice the force. But the force on each microcoulomb is the same both times: 0.9 N per μC. That number belongs to the point P, not to the test charge.'
			],
			changes: [
				'~ the picture splits into two rows',
				'+ a 1 μC and a 2 μC test charge at P',
				'~ (after you answer) + the 1.8 N arrow'
			],
			metrics: twice(false).metrics,
			predict: {
				question: 'A +2 μC test charge at P is pushed with…',
				choices: [
					{
						text: '0.9 N: P is the same place, so the same push',
						hint: 'The place is the same, but there is twice as much charge for Q to push on.'
					},
					{ text: '1.8 N: twice the charge, twice the push', correct: true },
					{
						text: '3.6 N: Coulomb’s law squares things',
						hint: 'Only the distance is squared. The force grows in step with each charge.'
					},
					{
						text: '0.45 N: more charge is harder to push',
						hint: 'Charge is not mass. More charge gives Q more to push on, so the force grows.'
					}
				]
			},
			scene: twice(false).scene,
			live: ({ revealed }) => twice(revealed === true)
		},
		{
			short: 'Force per coulomb',
			chapter: 'derive',
			title: 'Electric field strength: the force on each coulomb',
			body: [
				'Divide the force by the test charge. The answer, the force on each coulomb, is the <b>electric field strength</b> $E = F/q$, measured in newtons per coulomb (N/C). At P it is $9.0 \\times 10^5$ N/C.',
				'Put Coulomb’s law in for $F$ and the test charge cancels: $E = \\dfrac{kQ}{r^2}$. The field depends only on the source charge and the distance. It is the same idea as the gravitational field, $g = F/m$ in N/kg.'
			],
			callout: {
				kind: 'concept',
				text: 'The field is a vector: it has a size and a direction. Its direction is the way a positive test charge would be pushed. Turn it round and $F = qE$ gives the force on any charge at P.'
			},
			changes: [
				'− the second row and the test charges',
				'+ the field arrow at P',
				'+ E = F/q = kQ/r²'
			],
			metrics: metricsOf('+1 μC', '10 cm', '0.9 N (on 1 μC)', nc(fieldAt(1, 10))),
			scene: {
				entities: {
					...ball('a', 150, 220, 1),
					aQ: sourceLabel(150, 220),
					...spot('p', 290, 220, 'P'),
					eA: segment(302, 220, 342, 220, { width: 3, arrow: 'end', tone: 'teal' }),
					eL: text(322, 196, '$E$', { size: 18, tone: 'teal' }),
					...marker('dist', 150, 290, 280, '10 cm'),
					law: panel(
						400,
						80,
						370,
						[
							'$E = \\dfrac{F}{q}$ (N/C)',
							'$E = \\dfrac{0.9\\ \\text{N}}{1 \\times 10^{-6}\\ \\text{C}} = 9.0 \\times 10^5\\ \\text{N/C}$',
							'$E = \\dfrac{kQq/r^2}{q} = \\dfrac{kQ}{r^2}$',
							'$E = \\dfrac{9.0 \\times 10^9 \\times 1 \\times 10^{-6}}{0.10^2} = 9.0 \\times 10^5\\ \\text{N/C}$'
						],
						{ title: 'Electric field strength', size: 16, highlight: 3 }
					)
				}
			}
		},
		{
			short: 'Move P away',
			chapter: 'explore',
			title: 'The field fades as $1/r^2$',
			body: [
				'Drag the slider to move P. Close to Q the field is strong; far away it is weak. Like the force in Coulomb’s law, it falls as $1/r^2$: twice as far, a quarter of the field.',
				'At 5 cm, $E = 3.6 \\times 10^6$ N/C. At 30 cm it is only $1.0 \\times 10^5$ N/C, one ninth of its value at 10 cm.'
			],
			callout: {
				kind: 'tip',
				text: 'Air stops insulating and sparks when the field passes about $3 \\times 10^6$ N/C. That is how lightning starts, and why a strongly charged ball crackles.'
			},
			changes: ['− the panel', '+ graph of field against distance', '+ distance slider'],
			metrics: moveP(10).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'r', label: 'Distance (cm)', min: 5, max: 30, step: 1, value: 10 }]
			},
			scene: moveP(10).scene,
			live: (v) => moveP(Number(v.r))
		},
		{
			short: 'Plus or minus',
			chapter: 'explore',
			title: 'Which way does the field point?',
			body: [
				'Switch the source between +1 μC and −1 μC. Around a positive charge the field arrows point <b>away</b> from it. Around a negative charge they point <b>in</b>, towards it.',
				'The size is the same either way. The arrows show the push on a positive test charge. A negative charge, such as an electron, is pushed the opposite way to the arrow.'
			],
			changes: [
				'− graph and slider',
				'+ field arrows all round the source',
				'+ a switch for the source’s sign'
			],
			metrics: plusMinus(1).metrics,
			interact: {
				kind: 'toggle',
				key: 'sign',
				label: 'Source',
				value: 'plus',
				options: [
					{ value: 'plus', label: '+Q' },
					{ value: 'minus', label: '−Q' }
				]
			},
			scene: plusMinus(1).scene,
			live: (v) => plusMinus(String(v.sign) === 'minus' ? -1 : 1)
		},
		{
			short: 'Field lines',
			chapter: 'insight',
			title: 'Join the arrows: field lines',
			body: [
				'Join the arrows head to tail and you get <b>field lines</b>, the same idea you met with magnets. Around one charge they are straight lines going out in every direction.',
				'Near the charge the lines are close together, where the field is strong. Farther out they spread apart, as the field weakens. Lines never cross, because at each point the field has only one direction.'
			],
			changes: ['− arrows and panel', '+ 12 field lines', '+ field-line rules'],
			metrics: metricsOf('+1 μC', '—', '—', '—'),
			scene: {
				entities: {
					ring1: circle(C5.x, C5.y, 70, { dashed: true, tone: 'muted' }),
					ring2: circle(C5.x, C5.y, 140, { dashed: true, tone: 'muted' }),
					...radial(C5.x, C5.y, 190),
					...ball('a', C5.x, C5.y, 1),
					rules: panel(
						450,
						90,
						320,
						[
							'Start on + charges, end on − charges',
							'The arrow shows the field’s direction',
							'Lines close together: strong field',
							'Two lines never cross'
						],
						{ title: 'Field lines', size: 16 }
					)
				}
			}
		},
		{
			short: 'Plus meets minus',
			chapter: 'predict',
			title: 'What is the field halfway between + and −?',
			body: [
				'Now there are two charges: +1 μC and −1 μC, 20 cm apart. Point M is halfway between them, 10 cm from each. What is the electric field at M?'
			],
			revealBody: [
				'<b>$1.8 \\times 10^6$ N/C, towards the − charge.</b> Each charge alone makes $9.0 \\times 10^5$ N/C at M. A positive test charge there is pushed away from + and pulled towards −: both the same way, so the fields add.',
				'Fields add as vectors: work out each charge’s field at the point, then add the arrows tip to tail.'
			],
			callout: {
				kind: 'warn',
				text: 'A + and a − charge do not cancel each other’s field between them. There both fields point from + to −, so they add. Fields cancel only where they point opposite ways.'
			},
			changes: [
				'− the field lines and rules',
				'+ a +1 μC and a −1 μC charge, with midpoint M',
				'~ (after you answer) + the two field arrows at M and their total'
			],
			metrics: midpoint(false).metrics,
			predict: {
				question: 'At M, the field is…',
				choices: [
					{
						text: '0 N/C: the + and − cancel out',
						hint: 'At M, +Q pushes a positive test charge to the right, and −Q pulls it to the right too. Both act the same way.'
					},
					{ text: '$1.8 \\times 10^6$ N/C, pointing towards the − charge', correct: true },
					{
						text: '$9.0 \\times 10^5$ N/C: only one charge counts',
						hint: 'M is 10 cm from both charges, and both act at once.'
					},
					{
						text: '$1.8 \\times 10^6$ N/C, pointing towards the + charge',
						hint: 'A positive test charge at M is pushed away from + and pulled towards −.'
					}
				]
			},
			scene: midpoint(false).scene,
			live: ({ revealed }) => midpoint(revealed === true)
		},
		{
			short: 'Like or unlike',
			chapter: 'explore',
			title: 'Dipoles and neutral points',
			body: [
				'Switch between the two pairs. Between a + and a − charge, the lines run from one to the other, crowded together: a strong field. This pair is called an <b>electric dipole</b>.',
				'Between two + charges the lines bend away from each other. At M the two fields are equal and opposite, so $E = 0$: a <b>neutral point</b>, where a test charge feels no force at all.'
			],
			callout: {
				kind: 'tip',
				text: 'Compare the magnets lesson: + and − look like N facing S, and + and + look like N facing N.'
			},
			changes: [
				'− the arrows and panel at M',
				'+ field lines for two pairs',
				'+ a switch between the pairs'
			],
			metrics: likeUnlike('pm').metrics,
			interact: {
				kind: 'toggle',
				key: 'pair',
				label: 'Charges',
				value: 'pm',
				options: [
					{ value: 'pm', label: '+ and −' },
					{ value: 'pp', label: '+ and +' }
				]
			},
			scene: likeUnlike('pm').scene,
			live: (v) => likeUnlike(String(v.pair) === 'pp' ? 'pp' : 'pm')
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Electric field strength</b> $E = F/q$, in N/C: the force on each coulomb at a point.</li><li>For a point charge, $E = \\dfrac{kQ}{r^2}$: it fades as $1/r^2$.</li><li>The field points away from + charges and towards − charges; an electron is pushed against it.</li><li><b>Field lines</b> start on + and end on −; close lines mean a strong field; they never cross.</li><li>Fields from several charges <b>add as vectors</b>; where they cancel there is a neutral point.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: count the field lines coming out of a closed surface, and you learn how much charge is inside. That is Gauss’s law.'
			},
			changes: ['− the pairs', '+ recap card'],
			metrics: metricsOf('+1 μC', '10 cm', '0.9 N (on 1 μC)', nc(fieldAt(1, 10))),
			scene: {
				entities: {
					...radial(C5.x, C5.y, 190),
					...ball('a', C5.x, C5.y, 1),
					rules: panel(
						450,
						80,
						320,
						[
							'$E = \\dfrac{F}{q}$, in N/C',
							'$E = \\dfrac{kQ}{r^2}$',
							'Away from +, towards −',
							'Lines: + to −, never cross',
							'Fields add as vectors'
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
			question: 'At a point the electric field points east. An electron placed there is pushed…',
			choices: [
				{ text: 'east, along the field' },
				{ text: 'west, against the field', correct: true },
				{ text: 'north, at right angles to the field' },
				{ text: 'nowhere: electrons don’t feel fields' }
			],
			explain:
				'Field arrows show the push on a positive charge. An electron is negative, so it is pushed the opposite way.'
		},
		{
			kind: 'number',
			question:
				'What is the electric field strength 0.3 m from a +2 μC point charge, in N/C? ($k = 9.0 \\times 10^9$ N m²/C²)',
			answer: 200000,
			tolerance: 100,
			unit: 'N/C',
			explain:
				'$E = \\dfrac{kQ}{r^2} = \\dfrac{9.0 \\times 10^9 \\times 2 \\times 10^{-6}}{0.09} = 2.0 \\times 10^5$ N/C.'
		}
	]
};

export default lesson;
