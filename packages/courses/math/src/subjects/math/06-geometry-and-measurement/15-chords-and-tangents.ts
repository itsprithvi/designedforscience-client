import type { Entity, Tone } from '@dfs/engine';
import { angle, circle, dot, panel, polygon, ruler, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/06-geometry-and-measurement/15-chords-and-tangents.md
 * The circle sits left of centre (O = (230, 235), radius 160 = 10 cm, so
 * 1 cm = 16 units) to leave room for the proof panels. Step 6 uses a
 * smaller circle (radius 120 = 10 cm) so P, 26 cm away, still fits.
 * Positions on the circle are angles from O, anticlockwise from rightward.
 */

type Entities = Record<string, Entity>;
type Pt = { x: number; y: number };

const O: Pt = { x: 230, y: 235 };
const R = 160;
const CM = 16;
const rad = (d: number) => (d * Math.PI) / 180;
const deg = (r: number) => (r * 180) / Math.PI;

const at = (d: number, c: Pt = O, r = R): Pt => ({
	x: c.x + r * Math.cos(rad(d)),
	y: c.y - r * Math.sin(rad(d))
});
const dir = (p: Pt, q: Pt) => deg(Math.atan2(-(q.y - p.y), q.x - p.x));
const mid = (p: Pt, q: Pt): Pt => ({ x: (p.x + q.x) / 2, y: (p.y + q.y) / 2 });
const dist = (p: Pt, q: Pt) => Math.hypot(q.x - p.x, q.y - p.y);
const pointerDeg = (p: Pt) => ((dir(O, p) % 360) + 360) % 360;
const cm = (v: number) => `${Number(v.toFixed(1))} cm`;

/** Angle mark at v between the rays to p and q (the side under 180°). */
function mark(v: Pt, p: Pt, q: Pt, o: { r?: number; label?: string; tone?: Tone } = {}) {
	const a = dir(v, p);
	const b = dir(v, q);
	const sweep = (((b - a) % 360) + 360) % 360;
	return sweep <= 180
		? angle(v.x, v.y, a, b, { r: 30, ...o })
		: angle(v.x, v.y, b, a, { r: 30, ...o });
}

const seg = (p: Pt, q: Pt, o: Parameters<typeof segment>[4] = {}) =>
	segment(p.x, p.y, q.x, q.y, { width: 2.5, ...o });
const pt = (p: Pt, lab: string, o: Parameters<typeof dot>[2] = {}) =>
	dot(p.x, p.y, { r: 6, label: lab, tone: 'ink', ...o });
const radius = (c: Pt, p: Pt, ticks = 1) =>
	polygon([c.x, c.y, p.x, p.y], { open: true, ticks: [ticks], tone: 'blue', width: 2.5 });
/** Text placed `off` units from point p, directly away from point `from`. */
const away = (p: Pt, from: Pt, off: number, s: string, o: Parameters<typeof text>[3] = {}) => {
	const d = dist(p, from) || 1;
	return text(p.x + ((p.x - from.x) / d) * off, p.y + ((p.y - from.y) / d) * off, s, {
		size: 16,
		...o
	});
};

/**
 * The broken plate: a band between radii r ± 7 from angle d0 to d1, with
 * jagged break lines at both ends.
 */
function plate(c: Pt = O, r = R, d0 = 100, d1 = 250, w = 7): Entities {
	const pts: number[] = [];
	const push = (p: Pt) => pts.push(p.x, p.y);
	for (let d = d0; d <= d1; d += 3) push(at(d, c, r + w));
	push(at(d1 + 2, c, r + w / 3));
	push(at(d1 - 1.5, c, r - w / 3));
	for (let d = d1; d >= d0; d -= 3) push(at(d, c, r - w));
	push(at(d0 - 2, c, r - w / 3));
	push(at(d0 + 1.5, c, r + w / 3));
	return { plate: polygon(pts, { tone: 'given', fill: 0.45 }) };
}

/** Right-angle marker at m between direction u (degrees) and the perpendicular towards `towards`. */
function rightAngle(m: Pt, u: number, towards: Pt, r = 22) {
	const w = dir(m, towards);
	const diff = (((w - u) % 360) + 360) % 360;
	// Near the centre the direction is undefined: any side will do.
	return diff < 180 || dist(m, towards) < 1
		? angle(m.x, m.y, u, u + 90, { r, tone: 'accent' })
		: angle(m.x, m.y, u - 90, u, { r, tone: 'accent' });
}

/** Step 3: chord AB (angles a, b) with the perpendicular from O and the two triangles. */
function chordProof(a: number, b: number) {
	if (Math.abs(a - b) < 6 || Math.abs(Math.abs(a - b) - 360) < 6) b = a + 6;
	const A = at(a);
	const B = at(b);
	const M = mid(A, B);
	const half = dist(A, B) / 2;
	const u = dir(A, B);
	// A steep chord puts the length labels beside M, so they sit further out
	// and M's label goes on the inner side, clear of them.
	const steep = Math.abs(B.y - A.y) > Math.abs(B.x - A.x);
	const off = steep ? 30 : 22;
	const mLow = steep ? M.y <= O.y : M.y > O.y;
	return {
		scene: {
			entities: {
				ring: circle(O.x, O.y, R, { tone: 'muted' }),
				tA: polygon([O.x, O.y, M.x, M.y, A.x, A.y], { tone: 'result', fill: 0.22, width: 0 }),
				tB: polygon([O.x, O.y, M.x, M.y, B.x, B.y], { tone: 'blue', fill: 0.22, width: 0 }),
				ab: seg(A, B),
				om: seg(O, M, { dashed: true, width: 2 }),
				oa: radius(O, A),
				ob: radius(O, B),
				mM: rightAngle(M, u, O),
				amL: away(mid(A, M), O, off, cm(half / CM), { tone: 'result' }),
				mbL: away(mid(M, B), O, off, cm(half / CM), { tone: 'blue' }),
				// A small margin, so a = 360° (where rounding puts A a hair low) labels like a = 0°.
				A: pt(A, 'A', { labelPos: A.y > O.y + 1 ? 'below' : 'above' }),
				B: pt(B, 'B', { labelPos: B.y > O.y + 1 ? 'below' : 'above' }),
				M: pt(M, 'M', { r: 5, tone: 'accent', labelPos: mLow ? 'below' : 'above' }),
				O: pt(O, 'O', { r: 5 }),
				work: panel(
					445,
					90,
					330,
					[
						'OA = OB (radii, the hypotenuses)',
						'OM is shared',
						'angle OMA = angle OMB = 90°',
						'so △OMA ≅ △OMB (RHS)',
						'so AM = MB'
					],
					{ size: 16, highlight: 4 }
				)
			}
		},
		metrics: { am: cm(half / CM), mb: cm(half / CM), angM: '90°', tan: '?' }
	};
}

/* Step 2/3 chord: 6 cm below O, 16 cm long. */
const A2: Pt = { x: O.x - 128, y: O.y + 96 };
const B2: Pt = { x: O.x + 128, y: O.y + 96 };
const M2: Pt = { x: O.x, y: O.y + 96 };
const aDeg = (p: Pt) => ((dir(O, p) % 360) + 360) % 360;

/* Step 6: smaller circle, 1 cm = 12 units. */
const O6: Pt = { x: 142, y: 225 };
const R6 = 120;

const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));
/** Keep P on the stage and at least 1.25 radii from O6 (outside the circle). */
function outside(x: number, y: number) {
	const need = R6 * 1.25;
	let dx = x - O6.x;
	let dy = y - O6.y;
	const d = Math.hypot(dx, dy);
	if (d < need) {
		if (d < 1) dx = need;
		else {
			dx = (dx / d) * need;
			dy = (dy / d) * need;
		}
	}
	let px = clamp(O6.x + dx, O6.x, 455);
	let py = clamp(O6.y + dy, 50, 400);
	if (dist(O6, { x: px, y: py }) < need - 0.5) {
		// Pushed into a side of the stage: slide up or down until clear of the circle.
		const s = py < O6.y ? -1 : 1;
		py = clamp(O6.y + s * Math.sqrt(Math.max(0, need * need - (px - O6.x) ** 2)), 50, 400);
		if (dist(O6, { x: px, y: py }) < need - 0.5) px = O6.x + need;
	}
	return { px, py };
}

function twoTangents(px: number, py: number) {
	const P = { x: px, y: py };
	const d = dist(O6, P);
	const base = dir(O6, P);
	const t = deg(Math.acos(R6 / d));
	const T1 = at(base + t, O6, R6);
	const T2 = at(base - t, O6, R6);
	const L = Math.sqrt(d * d - R6 * R6) / 12;
	const up = T1.y < T2.y;
	/** Length label off the middle of PT, pushed along the radius OT (square to the tangent). */
	const lenL = (T: Pt, o: Parameters<typeof text>[3]) => {
		const m = mid(P, T);
		return away(m, { x: m.x - (T.x - O6.x), y: m.y - (T.y - O6.y) }, 26, cm(L), o);
	};
	return {
		scene: {
			entities: {
				ring: circle(O6.x, O6.y, R6, { tone: 'ink' }),
				t1: polygon([O6.x, O6.y, T1.x, T1.y, P.x, P.y], { tone: 'result', fill: 0.2, width: 0 }),
				t2: polygon([O6.x, O6.y, T2.x, T2.y, P.x, P.y], { tone: 'blue', fill: 0.2, width: 0 }),
				op: seg(O6, P, { dashed: true, width: 2 }),
				pt1: seg(P, T1, { tone: 'result' }),
				pt2: seg(P, T2, { tone: 'blue' }),
				ot1: radius(O6, T1),
				ot2: radius(O6, T2),
				m1: mark(T1, O6, P, { r: 18 }),
				m2: mark(T2, O6, P, { r: 18 }),
				l1: lenL(T1, { tone: 'result' }),
				l2: lenL(T2, { tone: 'blue' }),
				T1: pt(T1, 'T₁', { r: 5, labelPos: up ? 'above' : 'below' }),
				T2: pt(T2, 'T₂', { r: 5, labelPos: up ? 'below' : 'above' }),
				O: pt(O6, 'O', { r: 5, labelPos: 'below' }),
				P: pt(P, 'P', { r: 8, tone: 'given' }),
				work: panel(
					470,
					20,
					310,
					[
						'angle OT₁P = angle OT₂P = 90°',
						'(tangent ⟂ radius)',
						'OP is shared',
						'(the hypotenuse of both)',
						'OT₁ = OT₂ (radii)',
						'so △OT₁P ≅ △OT₂P (RHS)',
						'so PT₁ = PT₂'
					],
					{ size: 15, lineH: 28, highlight: 6 }
				)
			}
		},
		metrics: { am: '—', mb: '—', angM: '—', tan: `${cm(L)} and ${cm(L)}` }
	};
}

/* Step 7 triangle (1 cm = 40 units) and its incircle. */
const TA: Pt = { x: 200, y: 400 };
const TB: Pt = { x: 480, y: 400 };
const TC: Pt = { x: 291.4, y: 93.3 };
const I: Pt = { x: 320, y: 310.6 };
const toward = (p: Pt, q: Pt, len: number): Pt => {
	const d = dist(p, q);
	return { x: p.x + ((q.x - p.x) / d) * len, y: p.y + ((q.y - p.y) / d) * len };
};
const tAB = toward(TA, TB, 120);
const tBC = toward(TB, TC, 160);
const tCA = toward(TA, TC, 120);

/* Step 8: tangent at T (270°), chord TA to 10°, diameter TD. */
const T8 = at(270);
const A8 = at(10);
const D8 = at(90);

function alternate(c: number) {
	const C = at(c);
	return {
		scene: {
			entities: {
				ring: circle(O.x, O.y, R, { tone: 'ink' }),
				tan: segment(60, T8.y, 420, T8.y, { width: 2.5, tone: 'blue' }),
				tanL: text(110, T8.y + 20, 'tangent', { size: 16, tone: 'blue' }),
				ta: seg(T8, A8),
				td: seg(T8, D8, { dashed: true, width: 2, tone: 'muted' }),
				da: seg(D8, A8, { width: 2, tone: 'muted' }),
				ct: seg(C, T8, { width: 2, tone: 'teal' }),
				ca: seg(C, A8, { width: 2, tone: 'teal' }),
				mT: angle(T8.x, T8.y, 0, dir(T8, A8), { r: 48, label: '50°', tone: 'given' }),
				mDT: mark(T8, D8, A8, { r: 30, label: '40°', tone: 'muted' }),
				mA: mark(A8, T8, D8, { r: 22 }),
				mD: mark(D8, T8, A8, { r: 30, label: '50°', tone: 'muted' }),
				mC: mark(C, T8, A8, { r: 30, label: '50°', tone: 'teal' }),
				T: pt(T8, 'T', { labelPos: 'below' }),
				// C near A (c below 45°) would sit on an "above" label, and C's 50° mark
				// on a "below" one, so the label goes down and to the right instead.
				A: c < 45 ? pt(A8, '') : pt(A8, 'A', { labelPos: 'above' }),
				...(c < 45 ? { AL: text(A8.x + 15, A8.y + 20, 'A', { size: 17 }) } : {}),
				D: pt(D8, 'D'),
				O: pt(O, 'O', { r: 5, labelPos: 'below' }),
				C: pt(C, 'C', { r: 8, tone: 'teal' }),
				work: panel(
					410,
					30,
					370,
					[
						'angle between tangent and TD = 90°',
						'(tangent ⟂ radius)',
						'so angle DTA = 90° − 50° = 40°',
						'angle TAD = 90°',
						'(angle in a semicircle)',
						'so angle TDA = 180° − 90° − 40° = 50°',
						'angle TCA = angle TDA = 50°',
						'(same segment)'
					],
					{ size: 15, lineH: 28, highlight: 6 }
				)
			}
		},
		metrics: { am: '—', mb: '—', angM: '—', tan: '—' }
	};
}

/** Recap cards: small pictures of each rule (circle radius 60). */
function cards(): Entities {
	const r = 60;
	const out: Entities = {};
	// 1. chord with its perpendicular from the centre.
	{
		const c = { x: 140, y: 115 };
		const A = { x: c.x - 48, y: c.y + 36 };
		const B = { x: c.x + 48, y: c.y + 36 };
		const M = { x: c.x, y: c.y + 36 };
		Object.assign(out, {
			k1c: circle(c.x, c.y, r, { tone: 'ink' }),
			k1ab: polygon([A.x, A.y, M.x, M.y, B.x, B.y], { open: true, ticks: [1, 1], width: 2.5 }),
			k1om: seg(c, M, { dashed: true, width: 2 }),
			k1m: angle(M.x, M.y, 0, 90, { r: 16, tone: 'accent' }),
			k1o: pt(c, '', { r: 4 }),
			k1t: text(c.x, 205, 'perpendicular bisects chord', { size: 15, w: 240 })
		});
	}
	// 2. plate piece with two crossing lines.
	{
		const c = { x: 400, y: 115 };
		const m1 = mid(at(100, c, r), at(160, c, r));
		const m2 = mid(at(190, c, r), at(250, c, r));
		const ext = (m: Pt) => ({ x: c.x + (c.x - m.x) * 0.35, y: c.y + (c.y - m.y) * 0.35 });
		Object.assign(out, {
			k2p: plate(c, r, 100, 250, 4).plate,
			k2a: seg(at(100, c, r), at(160, c, r), { width: 2 }),
			k2b: seg(at(190, c, r), at(250, c, r), { width: 2 }),
			k2l1: seg(m1, ext(m1), { dashed: true, width: 2, tone: 'accent' }),
			k2l2: seg(m2, ext(m2), { dashed: true, width: 2, tone: 'accent' }),
			k2o: pt(c, '', { r: 5, tone: 'result' }),
			k2t: text(c.x, 205, 'two lines find the centre', { size: 15, w: 240 })
		});
	}
	// 3. tangent and radius.
	{
		const c = { x: 660, y: 115 };
		const T = { x: c.x, y: c.y + r };
		Object.assign(out, {
			k3c: circle(c.x, c.y, r, { tone: 'ink' }),
			k3t: segment(c.x - 80, T.y, c.x + 80, T.y, { width: 2.5, tone: 'blue' }),
			k3r: seg(c, T, { width: 2 }),
			k3m: angle(T.x, T.y, 0, 90, { r: 16, tone: 'accent' }),
			k3o: pt(c, '', { r: 4 }),
			k3l: text(c.x, 205, 'tangent ⟂ radius', { size: 15, w: 220 })
		});
	}
	// 4. two equal tangents from P.
	{
		const c = { x: 170, y: 315 };
		const P = { x: 370, y: 315 };
		const t = deg(Math.acos(r / dist(c, P)));
		const T1 = at(t, c, r);
		const T2 = at(-t, c, r);
		Object.assign(out, {
			k4c: circle(c.x, c.y, r, { tone: 'ink' }),
			k4a: polygon([P.x, P.y, T1.x, T1.y], { open: true, ticks: [2], width: 2.5, tone: 'result' }),
			k4b: polygon([P.x, P.y, T2.x, T2.y], { open: true, ticks: [2], width: 2.5, tone: 'result' }),
			k4p: pt(P, 'P', { r: 5, tone: 'given' }),
			k4t: text(270, 403, 'tangents from P are equal', { size: 15, w: 240 })
		});
	}
	// 5. (Extended) alternate segment.
	{
		const c = { x: 610, y: 315 };
		const T = at(270, c, r);
		const A = at(10, c, r);
		const C = at(150, c, r);
		Object.assign(out, {
			k5c: circle(c.x, c.y, r, { tone: 'ink' }),
			k5tan: segment(c.x - 80, T.y, c.x + 80, T.y, { width: 2.5, tone: 'blue' }),
			k5ta: seg(T, A, { width: 2 }),
			k5ct: seg(C, T, { width: 2, tone: 'teal' }),
			k5ca: seg(C, A, { width: 2, tone: 'teal' }),
			k5m1: angle(T.x, T.y, 0, dir(T, A), { r: 22, tone: 'given' }),
			k5m2: mark(C, T, A, { r: 20, tone: 'teal' }),
			k5t: text(c.x, 403, '(Extended) alternate segment', { size: 15, w: 260 })
		});
	}
	return out;
}

const lesson: LessonInput = {
	id: 'chords-and-tangents',
	title: 'Circle theorems: chords and tangents',
	summary:
		'Find the centre of a broken plate with two lines, and see why a tangent always meets the radius at a right angle.',
	minutes: 10,
	level: 'intermediate',
	version: 1,
	requires: ['circle-theorems', 'congruent-triangles'],
	metrics: [
		{ key: 'am', label: 'AM' },
		{ key: 'mb', label: 'MB' },
		{ key: 'angM', label: 'Angle at M' },
		{ key: 'tan', label: 'PT₁ and PT₂' }
	],
	goals: [
		{ text: 'Prove that the perpendicular from the centre cuts a chord in half', step: 3 },
		{ text: 'Find the centre of a circle from two chords', step: 4 },
		{
			text: 'Prove that a tangent is perpendicular to the radius, and that two tangents from a point are equal',
			step: 6
		},
		{ text: 'Use equal tangents to find lengths', step: 7 },
		{ text: '(IGCSE Extended / higher) Prove the alternate segment theorem', step: 8 }
	],
	steps: [
		{
			short: 'Broken plate',
			chapter: 'problem',
			title: 'Where was the centre?',
			body: [
				'A round plate broke. You only have this curved piece. To order a matching plate, you need to know where its centre was.',
				'You have a ruler and a set square, a tool with an exact right-angle corner. Can you find the centre <b>exactly</b>, not by guessing?'
			],
			changes: ['+ piece of a broken plate'],
			metrics: { am: '?', mb: '?', angM: '?', tan: '?' },
			scene: {
				entities: {
					...plate(),
					q: text(300, 235, 'centre = ?', { size: 22, tone: 'unknown' }),
					sq: polygon([520, 90, 520, 260, 680, 260], { tone: 'teal', fill: 0.25 }),
					sqm: angle(520, 260, 0, 90, { r: 24, tone: 'ink' }),
					sqL: text(600, 285, 'set square', { size: 16, tone: 'muted', bold: false }),
					rule: ruler(470, 330, 300, 0, 10, { unit: 'cm' })
				}
			}
		},
		{
			short: 'Line from centre',
			chapter: 'predict',
			title: 'Where does it hit the chord?',
			body: [
				'Join two points on the circle with a <b>chord</b>, AB. From the centre O, draw a line that meets the chord at a right angle. A line that meets another at a right angle is called <b>perpendicular</b> to it, written ⟂.',
				'Where on the chord does this line land?'
			],
			changes: ['+ full circle (faint)', '+ chord AB', '+ line from O ⟂ AB'],
			metrics: { am: '?', mb: '?', angM: '90°', tan: '?' },
			predict: {
				question: 'The line from O meets AB at M. Where is M?',
				choices: [
					{ text: 'exactly in the middle', correct: true },
					{
						text: 'nearer to A',
						hint: 'The circle looks the same from A and from B. Why would M lean to one side?'
					},
					{
						text: 'it depends on the chord',
						hint: 'Drag the chord after you answer. Does M ever leave the middle?'
					}
				]
			},
			scene: { entities: {} },
			live: ({ revealed }) => ({
				scene: {
					entities: {
						ring: circle(O.x, O.y, R, { tone: 'muted', dashed: true }),
						ab: seg(A2, B2),
						om: seg(O, M2, { dashed: true, width: 2 }),
						mM: angle(M2.x, M2.y, 0, 90, { r: 22, tone: 'accent' }),
						A: pt(A2, 'A', { labelPos: 'below' }),
						B: pt(B2, 'B', { labelPos: 'below' }),
						O: pt(O, 'O', { r: 5 }),
						...(revealed
							? {
									M: pt(M2, 'M', { r: 5, tone: 'accent', labelPos: 'below' }),
									amL: text((A2.x + M2.x) / 2, M2.y - 18, '8 cm', { size: 16, tone: 'result' }),
									mbL: text((B2.x + M2.x) / 2, M2.y - 18, '8 cm', { size: 16, tone: 'blue' })
								}
							: { q: text(M2.x, M2.y + 26, '?', { size: 26, tone: 'unknown' }) })
					}
				},
				metrics: {
					am: revealed ? '8 cm' : '?',
					mb: revealed ? '8 cm' : '?',
					angM: '90°',
					tan: '?'
				}
			})
		},
		{
			short: 'Two matching halves',
			chapter: 'prove',
			title: 'The perpendicular from the centre bisects the chord',
			body: [
				'Look at the two triangles OMA and OMB. Each has a right angle at M. Their longest sides, OA and OB, are both radii, so they are equal. And they share the side OM.',
				'Right angle, hypotenuse, side: by <b>RHS</b> the triangles are congruent. So AM = MB. <b>The perpendicular from the centre bisects the chord</b>: it cuts it into two equal halves.'
			],
			callout: {
				kind: 'warn',
				text: 'The line must come from the centre. A line at right angles to the chord from any other point does not, in general, cut it in half. The proof needs the two equal radii.'
			},
			changes: ['+ radii OA and OB', '+ two shaded triangles'],
			metrics: { am: '8 cm', mb: '8 cm', angM: '90°', tan: '?' },
			interact: {
				kind: 'drag',
				handles: [
					{
						target: 'A',
						label: 'point A',
						x: { key: 'a', min: 0, max: 360, step: 0, value: aDeg(A2) },
						project: (p) => ({ a: pointerDeg(p) })
					},
					{
						target: 'B',
						label: 'point B',
						x: { key: 'b', min: 0, max: 360, step: 0, value: aDeg(B2) },
						project: (p) => ({ b: pointerDeg(p) })
					}
				]
			},
			scene: { entities: {} },
			live: (v) => chordProof(Number(v.a), Number(v.b))
		},
		{
			short: 'Finding the centre',
			chapter: 'technique',
			title: 'Two chords point to the centre',
			body: [
				'Turn the last rule round. Join O to the <b>middle</b> M of a chord. The two triangles have OA = OB, AM = MB and OM shared, so they are congruent by <b>SSS</b>. Their angles at M are equal and make a straight line, so each is 90°. So the line through the middle of a chord, at right angles to it, <b>passes through the centre</b>.',
				'Draw two chords on the plate piece. Through the middle of each, draw a line at right angles. Both lines pass through the centre, so the centre is <b>where they cross</b>.'
			],
			changes: [
				'+ two chords on the plate piece',
				'+ two dashed lines crossing at the centre',
				'+ full circle restored'
			],
			metrics: { am: '8 cm', mb: '8 cm', angM: '90°', tan: '?' },
			scene: {
				entities: (() => {
					const M1 = mid(at(100), at(160));
					const M3 = mid(at(190), at(250));
					const ext = (m: Pt, k: number) => ({
						x: O.x + (O.x - m.x) * k,
						y: O.y + (O.y - m.y) * k
					});
					const back = (m: Pt) => ({ x: m.x + (m.x - O.x) * 0.12, y: m.y + (m.y - O.y) * 0.12 });
					return {
						ring: circle(O.x, O.y, R, { tone: 'muted' }),
						...plate(),
						c1: seg(at(100), at(160)),
						c2: seg(at(190), at(250)),
						l1: seg(back(M1), ext(M1, 0.4), { dashed: true, width: 2, tone: 'accent' }),
						l2: seg(back(M3), ext(M3, 0.4), { dashed: true, width: 2, tone: 'accent' }),
						r1: rightAngle(M1, dir(at(100), at(160)), O, 18),
						r2: rightAngle(M3, dir(at(190), at(250)), O, 18),
						m1: pt(M1, '', { r: 5, tone: 'accent' }),
						m2: pt(M3, '', { r: 5, tone: 'accent' }),
						O: pt(O, 'centre', { r: 7, tone: 'result', labelPos: 'below' }),
						note: text(590, 220, 'The two lines cross at the centre.', {
							size: 18,
							tone: 'result',
							w: 300
						})
					};
				})()
			}
		},
		{
			short: 'Chord to tangent',
			chapter: 'prove',
			title: 'A tangent is perpendicular to the radius',
			body: [
				'Push the chord away from the centre. It gets shorter, but the line from O always meets it at 90°, in its middle.',
				'At the very edge, its two ends meet in one point T. Now the line only <b>touches</b> the circle, at one point. A line like this is a <b>tangent</b>. It still meets OT at 90°, and OT is a radius. <b>A tangent is perpendicular to the radius at the point where it touches.</b>'
			],
			callout: {
				kind: 'concept',
				text: 'A tangent touches the circle at exactly one point and does not cross into it. A wheel meets a flat road like this, with the spoke to the touching point straight up and down.'
			},
			changes: ['~ chord slides outward and becomes a tangent'],
			metrics: { am: '8 cm', mb: '8 cm', angM: '90°', tan: '?' },
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'd', label: 'Distance from O (cm)', min: 0, max: 10, step: 0.5, value: 6 }
				]
			},
			scene: { entities: {} },
			live: (v) => {
				const d = Number(v.d);
				const y = O.y + d * CM;
				const halfCm = Math.sqrt(Math.max(0, 100 - d * d));
				const half = halfCm * CM;
				const M = { x: O.x, y };
				const touching = d >= 10;
				return {
					scene: {
						entities: {
							ring: circle(O.x, O.y, R, { tone: 'ink' }),
							ab: touching
								? segment(70, y, 420, y, { width: 2.5, tone: 'blue' })
								: segment(O.x - half, y, O.x + half, y, { width: 2.5 }),
							om: seg(O, M, { dashed: !touching, width: 2, tone: touching ? 'blue' : 'ink' }),
							mM: angle(M.x, M.y, 0, 90, { r: 20, tone: 'accent' }),
							O: pt(O, 'O', { r: 5 }),
							...(touching
								? {
										T: pt(M, 'T', { r: 6, tone: 'accent', labelPos: 'below' }),
										tanL: text(350, y + 20, 'tangent', { size: 17, tone: 'blue' })
									}
								: {
										A: pt({ x: O.x - half, y }, 'A', { labelPos: 'below' }),
										B: pt({ x: O.x + half, y }, 'B', { labelPos: 'below' }),
										M: pt(M, '', { r: 4, tone: 'accent' })
									}),
							info: panel(
								470,
								150,
								290,
								[
									`OM = ${cm(d)}`,
									`AM = MB = ${halfCm === 0 ? '0' : cm(halfCm)}`,
									'angle at M = 90°'
								],
								{ size: 17 }
							)
						}
					},
					metrics: {
						am: halfCm === 0 ? '0' : cm(halfCm),
						mb: halfCm === 0 ? '0' : cm(halfCm),
						angM: '90°',
						tan: '?'
					}
				};
			}
		},
		{
			short: 'Two tangents',
			chapter: 'prove',
			title: 'Tangents from one point are equal',
			body: [
				'From a point P outside a circle you can draw exactly two tangents. Join both touching points to O, and join O to P.',
				'Both triangles have a right angle (step 5), the same hypotenuse OP, and equal radii OT₁ and OT₂. By <b>RHS</b> they are congruent, so <b>PT₁ = PT₂</b>. Here both are 24 cm. The congruent triangles also show that OP cuts the angle at P exactly in half.'
			],
			changes: ['− chord and tangent from step 5', '+ point P with two tangents and two triangles'],
			metrics: { am: '—', mb: '—', angM: '—', tan: '24 cm and 24 cm' },
			interact: {
				kind: 'drag',
				handles: [
					{
						target: 'P',
						label: 'point P',
						x: { key: 'px', min: 142, max: 455, step: 0, value: O6.x + 312 },
						y: { key: 'py', min: 50, max: 400, step: 0, value: O6.y },
						project: (p) => outside(p.x, p.y)
					}
				]
			},
			scene: { entities: {} },
			live: (v) => {
				const { px, py } = outside(Number(v.px), Number(v.py));
				return twoTangents(px, py);
			}
		},
		{
			short: 'Circle in a triangle',
			chapter: 'technique',
			title: 'Equal tangents find the sides',
			body: [
				'A circle sits inside triangle ABC, touching all three sides. So each side is a tangent. From corner A, two tangents reach the circle, and they are equal: both 3 cm. The same is true at B (4 cm) and at C (5 cm).',
				'Each side is made of two pieces from different corners. So AB = 3 + 4 = <b>7 cm</b>, BC = 4 + 5 = <b>9 cm</b> and CA = 5 + 3 = <b>8 cm</b>.'
			],
			changes: ['− point P and its tangents', '+ triangle with a circle touching all three sides'],
			metrics: { am: '—', mb: '—', angM: '—', tan: '3, 4 and 5 cm (pairs)' },
			scene: {
				entities: {
					tri: polygon([TA.x, TA.y, TB.x, TB.y, TC.x, TC.y], {
						fill: 0.06,
						cornerLabels: ['A', 'B', 'C']
					}),
					inc: circle(I.x, I.y, 89.4, { tone: 'ink' }),
					a1: seg(TA, tAB, { tone: 'result', width: 5 }),
					a2: seg(TA, tCA, { tone: 'result', width: 5 }),
					b1: seg(TB, tAB, { tone: 'blue', width: 5 }),
					b2: seg(TB, tBC, { tone: 'blue', width: 5 }),
					c1: seg(TC, tBC, { tone: 'accent', width: 5 }),
					c2: seg(TC, tCA, { tone: 'accent', width: 5 }),
					a1L: away(mid(TA, tAB), I, 18, '3 cm', { tone: 'result' }),
					a2L: away(mid(TA, tCA), I, 26, '3 cm', { tone: 'result' }),
					b1L: away(mid(TB, tAB), I, 18, '4 cm', { tone: 'blue' }),
					b2L: away(mid(TB, tBC), I, 26, '4 cm', { tone: 'blue' }),
					c1L: away(mid(TC, tBC), I, 26, '5 cm', { tone: 'accent' }),
					c2L: away(mid(TC, tCA), I, 26, '5 cm', { tone: 'accent' }),
					p1: pt(tAB, '', { r: 4 }),
					p2: pt(tBC, '', { r: 4 }),
					p3: pt(tCA, '', { r: 4 }),
					work: panel(
						500,
						130,
						280,
						[
							'AB = 3 + 4 = 7 cm',
							'BC = 4 + 5 = 9 cm',
							'CA = 5 + 3 = 8 cm',
							'perimeter = 7 + 9 + 8 = 24 cm'
						],
						{ size: 14 }
					)
				}
			}
		},
		{
			short: 'Tangent and chord',
			chapter: 'prove',
			title: 'The alternate segment theorem (IGCSE Extended / higher)',
			body: [
				'The chord TA meets the tangent at 50°. The diameter TD meets the tangent at 90°, so angle DTA = 40°. Angle TAD is in a semicircle, so it is 90°. Then triangle TDA gives angle TDA = <b>50°</b>.',
				'C and D are in the same segment, so angle TCA is also 50°. <b>The angle between a tangent and a chord equals the angle in the other (alternate) segment.</b>'
			],
			callout: {
				kind: 'tip',
				text: 'This rule is in IGCSE Extended and higher courses. If your course does not include it, you can skip this step.'
			},
			changes: ['− triangle and its circle', '+ tangent, chord TA, point C and diameter TD'],
			metrics: { am: '—', mb: '—', angM: '—', tan: '—' },
			interact: {
				kind: 'drag',
				handles: [
					{
						target: 'C',
						label: 'point C',
						x: { key: 'c', min: 20, max: 260, step: 0, value: 150 },
						project: (p) => {
							const t = pointerDeg(p);
							return { c: t >= 20 && t <= 260 ? t : t > 260 && t < 320 ? 260 : 20 };
						}
					}
				]
			},
			scene: { entities: {} },
			live: (v) => alternate(Number(v.c))
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>The perpendicular from the centre to a chord bisects the chord (RHS).</li><li>The line through the middle of a chord, at right angles to it, passes through the centre. Two such lines find the centre.</li><li>A tangent touches the circle once and is perpendicular to the radius there.</li><li>Two tangents from one outside point are equal in length (RHS).</li><li>(Extended) The tangent–chord angle equals the angle in the alternate segment.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: leave flat shapes behind. Solids have faces, edges and corners, and unfold into flat nets.'
			},
			changes: ['+ summary cards'],
			metrics: { am: '8 cm', mb: '8 cm', angM: '90°', tan: '24 cm and 24 cm' },
			scene: { entities: cards() }
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'A circle has radius 10 cm. A chord is 6 cm from the centre. How long is the chord?',
			answer: 16,
			unit: 'cm',
			explain:
				'The perpendicular from the centre bisects the chord. Half the chord is $\\sqrt{10^2 - 6^2} = 8$ cm, so the chord is 16 cm.'
		},
		{
			kind: 'choice',
			question:
				'Two tangents are drawn from a point T to a circle, touching it at A and B. TA = 9 cm. What is TB?',
			choices: [
				{ text: '9 cm', correct: true },
				{ text: '18 cm' },
				{ text: 'it depends on the radius' }
			],
			explain: 'Tangents from the same outside point are equal in length, so TB = TA = 9 cm.'
		}
	]
};

export default lesson;
