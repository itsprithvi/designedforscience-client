import type { Entity, Tone } from '@dfs/engine';
import { angle, dot, panel, polygon, ray, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/06-geometry-and-measurement/06-similar-triangles.md
 * The storyboard uses an 800 × 500 stage; scenes are fitted to 800 × 450, so
 * the ground of the shadow scene sits at y = 395 (1 m = 30 units, as drawn).
 * Step 5's sequence of slides (ghost triangle down AB, its slanted side across
 * to AC, then the same for the third strip) is driven by one slider.
 * Side colours in step 4: opposite 40° red (error), 60° blue, 80° yellow (given).
 */

type Entities = Record<string, Entity>;
type Pt = [number, number];

const rad = (d: number) => (d * Math.PI) / 180;
const norm = (d: number) => ((d % 360) + 360) % 360;
const at = (p: Pt, d: number, r: number): Pt => [
	p[0] + r * Math.cos(rad(d)),
	p[1] - r * Math.sin(rad(d))
];
/** Direction from p to q, degrees anticlockwise from rightward (screen y points down). */
const dir = (p: Pt, q: Pt) => norm((Math.atan2(p[1] - q[1], q[0] - p[0]) * 180) / Math.PI);
const dist = (p: Pt, q: Pt) => Math.hypot(q[0] - p[0], q[1] - p[1]);
const lerp = (p: Pt, q: Pt, t: number): Pt => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
const sub = (p: Pt, q: Pt): Pt => [p[0] - q[0], p[1] - q[1]];
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
/** Number without trailing zeros: 3.3, 6, 7.5. */
const fmt = (v: number) => String(Number(v.toFixed(2)));

/** Angle mark at V inside the corner A-V-B. */
function mark(V: Pt, A: Pt, B: Pt, o: { r?: number; tone?: Tone; label?: string } = {}) {
	const a = dir(V, A);
	const s = norm(dir(V, B) - a);
	const [from, sweep] = s > 180 ? [dir(V, B), 360 - s] : [a, s];
	return angle(V[0], V[1], from, from + sweep, { r: o.r ?? 34, tone: o.tone, label: o.label });
}

/** Third corner above base L→R, with angle `al` at L and `ar` at R. */
function apex(L: Pt, R: Pt, al: number, ar: number): Pt {
	const d = (dist(L, R) * Math.sin(rad(ar))) / Math.sin(rad(al + ar));
	return at(L, dir(L, R) + al, d);
}

/** Third corner above a horizontal base L→R, `dl` from L and `dr` from R. */
function apexSides(L: Pt, R: Pt, dl: number, dr: number): Pt {
	const c = R[0] - L[0];
	const x = (dl * dl - dr * dr + c * c) / (2 * c);
	return [L[0] + x, L[1] - Math.sqrt(dl * dl - x * x)];
}

/* ---------- The shadow scene (steps 1, 7, 9) ---------- */

const GROUND = 395;
/** Sun-ray slope: the pole's 1.5 m height over its 2 m shadow. */
const SUN = -(Math.atan2(1.5, 2) * 180) / Math.PI;

function shadows(o: {
	u: number;
	poleX: number;
	treeX: number;
	groundTo: number;
	tree: string;
	solved?: boolean;
}): Entities {
	const { u, poleX, treeX } = o;
	const poleTop: Pt = [poleX, GROUND - 1.5 * u];
	const poleTip: Pt = [poleX + 2 * u, GROUND];
	const treeTop: Pt = [treeX, GROUND - 9 * u];
	const treeTip: Pt = [treeX + 12 * u, GROUND];
	/** A sun ray that passes over the top and ends at the shadow tip. */
	const sun = (top: Pt, tip: Pt, back: number) => {
		const start: Pt = [top[0] - (tip[0] - top[0]) * back, top[1] - (tip[1] - top[1]) * back];
		return ray(start[0], start[1], SUN, dist(start, tip), {
			tone: 'accent',
			dashed: true,
			alpha: 0.6
		});
	};
	const out: Entities = {
		shP: polygon([poleX, GROUND, ...poleTip, ...poleTop], {
			tone: 'given',
			fill: o.solved ? 0.3 : 0,
			width: 0
		}),
		shT: polygon([treeX, GROUND, ...treeTip, ...treeTop], {
			tone: 'given',
			fill: o.solved ? 0.3 : 0,
			width: 0
		}),
		ground: segment(20, GROUND, o.groundTo, GROUND, { width: 3, tone: 'muted' }),
		sunP: sun(poleTop, poleTip, 1),
		sunT: sun(treeTop, treeTip, 0.3),
		poleSh: segment(poleX, GROUND, ...poleTip, { width: 6, tone: 'blue' }),
		treeSh: segment(treeX, GROUND, ...treeTip, { width: 6, tone: 'blue' }),
		pole: segment(poleX, GROUND, ...poleTop, { width: 5 }),
		tree: segment(treeX, GROUND, ...treeTop, { width: 9, tone: 'teal' }),
		poleL: text(poleX - 8, GROUND - 0.75 * u, '1.5 m', { size: 16, anchor: 'end', w: 60 }),
		poleShL: text(poleX + u, GROUND + 20, '2 m', { size: 16, tone: 'blue' }),
		treeL: text(treeX - 12, GROUND - 4.5 * u, o.tree, {
			size: 18,
			anchor: 'end',
			w: 60,
			tone: o.tree === '?' ? 'unknown' : 'result'
		}),
		treeShL: text(treeX + 6 * u, GROUND + 20, '12 m', { size: 16, tone: 'blue' })
	};
	if (o.solved) {
		out.rP = angle(poleX, GROUND, 0, 90, { r: 16, tone: 'ink' });
		out.rT = angle(treeX, GROUND, 0, 90, { r: 28, tone: 'ink' });
		out.tipP = angle(poleTip[0], poleTip[1], 180 + SUN, 180, { r: 28, tone: 'accent' });
		out.tipT = angle(treeTip[0], treeTip[1], 180 + SUN, 180, { r: 42, tone: 'accent' });
	}
	return out;
}

const MAIN = { u: 30, poleX: 120, treeX: 400, groundTo: 780 };

/* ---------- 3-4-5 triangles (steps 2–3) ---------- */

const U = 30;
/** Right triangle with the right angle at L, legs 4s along the ground and 3s up. */
function rightTri(L: Pt, s: number): [Pt, Pt, Pt] {
	return [L, [L[0] + 4 * s * U, L[1]], [L[0], L[1] - 3 * s * U]];
}
/** The 3-4-5 triangle scaled by k, with side labels and its three angle marks. */
function tri345(id: string, L: Pt, k: number, tone: Tone): Entities {
	const [P, Q, R] = rightTri(L, k);
	return {
		[id]: polygon([...P, ...Q, ...R], {
			tone,
			fill: 0.15,
			sideLabels: [fmt(4 * k), fmt(5 * k), fmt(3 * k)]
		}),
		[`${id}r`]: angle(P[0], P[1], 0, 90, { r: 24, tone: 'ink' }),
		[`${id}q`]: mark(Q, R, P, { r: 26, tone: 'accent', label: '37°' }),
		[`${id}p`]: mark(R, P, Q, { r: 26, tone: 'blue', label: '53°' })
	};
}

/* ---------- Triangle ABC with parallels (steps 5, 6, 9) ---------- */

const A: Pt = [300, 160];
const B: Pt = [150.3, 420];
const C: Pt = [667.3, 420];
const D1 = lerp(A, B, 1 / 3);
const D2 = lerp(A, B, 2 / 3);
const E1 = lerp(A, C, 1 / 3);
const E2 = lerp(A, C, 2 / 3);
/** One step down AB, and one step along a parallel (= BC ÷ 3). */
const DOWN = sub(D1, A);
const ACROSS = sub(E1, D1);

/** A horizontal parallel to BC through p…q, run a little past both ends. */
const parallel = (p: Pt, q: Pt, o: Record<string, unknown> = {}) =>
	polygon([p[0] - 45, p[1], q[0] + 45, q[1]], { open: true, width: 2.5, arrows: [1], ...o });

const abcTri = (o: Record<string, unknown> = {}) =>
	polygon([...A, ...B, ...C], {
		tone: 'teal',
		fill: 0.08,
		arrows: [0, 1, 0],
		...o
	});

const vertexLabels = (): Entities => ({
	LA: text(A[0], A[1] - 22, 'A', { size: 18 }),
	LB: text(B[0] - 22, B[1], 'B', { size: 18 }),
	LC: text(C[0] + 22, C[1], 'C', { size: 18 })
});

/** The little top triangle A-D₁-E₁, moved by `by`. */
const topCopy = (by: Pt, alpha: number) =>
	polygon([...A, ...D1, ...E1], {
		tone: 'teal',
		fill: 0.3,
		dashed: true,
		tx: by[0],
		ty: by[1],
		alpha
	});

/** A copy of the slanted side AE₁, moved by `by`. */
const sideCopy = (by: Pt, alpha: number) =>
	segment(...A, ...E1, { width: 6, tone: 'result', tx: by[0], ty: by[1], alpha });

const add = (...v: Pt[]): Pt => v.reduce<Pt>((s, p) => [s[0] + p[0], s[1] + p[1]], [0, 0]);
const times = (p: Pt, k: number): Pt => [p[0] * k, p[1] * k];

/** Step 5 at slider position t (0 → 4). */
function strips(t: number): Entities {
	const p1 = clamp01(t);
	const p2 = clamp01(t - 1);
	const p3 = clamp01(t - 2);
	const p4 = clamp01(t - 3);
	const done = t >= 4;
	return {
		tri: abcTri(),
		par1: parallel(D1, E1),
		par2: parallel(D2, E2),
		ab: polygon([...A, ...D1, ...D2, ...B], { open: true, ticks: [1, 1, 1], width: 2.2 }),
		ac: polygon([...A, ...E1, ...E2, ...C], {
			open: true,
			ticks: [2, 2, 2],
			width: 2.2,
			alpha: done ? 1 : 0
		}),
		g1: topCopy(times(DOWN, p1), 0.9),
		s1: sideCopy(add(times(DOWN, p1), times(ACROSS, p2)), 0.85),
		g2: topCopy(times(DOWN, 1 + p3), t > 2 ? 0.9 : 0),
		s2: sideCopy(add(times(DOWN, 1 + p3), times(ACROSS, 2 * p4)), t > 2 ? 0.85 : 0),
		...vertexLabels(),
		LD1: text(D1[0] - 30, D1[1] - 18, 'D₁', { size: 17 }),
		LD2: text(D2[0] - 30, D2[1] - 18, 'D₂', { size: 17 }),
		LE1: text(E1[0] + 30, E1[1] - 18, 'E₁', { size: 17 }),
		LE2: text(E2[0] + 30, E2[1] - 18, 'E₂', { size: 17 }),
		D1: dot(...D1, { r: 5, tone: 'ink' }),
		D2: dot(...D2, { r: 5, tone: 'ink' }),
		E1: dot(...E1, { r: 5, tone: 'ink' }),
		E2: dot(...E2, { r: 5, tone: 'ink' }),
		eq: text(600, 90, 'AE₁ = E₁E₂ = E₂C', { size: 22, tone: 'result', alpha: done ? 1 : 0 })
	};
}

/** Outward offset from a side's midpoint, on the side away from point `away`. */
function sideLabel(p: Pt, q: Pt, away: Pt, value: string, gap = 34) {
	const m = lerp(p, q, 0.5);
	const l = dist(p, q);
	let n: Pt = [(q[1] - p[1]) / l, -(q[0] - p[0]) / l];
	if ((away[0] - m[0]) * n[0] + (away[1] - m[1]) * n[1] > 0) n = [-n[0], -n[1]];
	return text(m[0] + n[0] * gap, m[1] + n[1] * gap, value, { size: 17, w: 80 });
}

/* ---------- Step 4: same angles, sides coloured by the opposite angle ---------- */

const OPP: Record<number, Tone> = { 40: 'error', 60: 'blue', 80: 'given' };

function anglesTri(id: string, L: Pt, base: number, al: number, ar: number): Entities {
	const R: Pt = [L[0] + base, L[1]];
	const T = apex(L, R, al, ar);
	const at3 = 180 - al - ar;
	return {
		[id]: polygon([...L, ...R, ...T], { tone: 'teal', fill: 0.1, width: 0 }),
		[`${id}LR`]: segment(...L, ...R, { width: 5, tone: OPP[at3] }),
		[`${id}RT`]: segment(...R, ...T, { width: 5, tone: OPP[al] }),
		[`${id}TL`]: segment(...T, ...L, { width: 5, tone: OPP[ar] }),
		[`${id}l`]: mark(L, R, T, { label: `${al}°`, tone: 'ink' }),
		[`${id}r`]: mark(R, T, L, { label: `${ar}°`, tone: 'ink' }),
		[`${id}t`]: mark(T, L, R, { label: `${at3}°`, tone: 'result', r: 26 })
	};
}

/* ---------- Step 8: side-ratio tests ---------- */

function sssTri(id: string, L: Pt, u: number, [a, b, c]: [number, number, number], tone: Tone) {
	// a = base, b = left side, c = right side
	const R: Pt = [L[0] + a * u, L[1]];
	const T = apexSides(L, R, b * u, c * u);
	return {
		[id]: polygon([...L, ...R, ...T], {
			tone,
			fill: 0.15,
			sideLabels: [String(a), String(c), String(b)]
		})
	};
}

function sasTri(id: string, L: Pt, u: number, base: number, side: number, tone: Tone): Entities {
	const R: Pt = [L[0] + base * u, L[1]];
	const T = at(L, 50, side * u);
	return {
		[id]: polygon([...L, ...R, ...T], { tone, fill: 0.15, width: 0 }),
		[`${id}b`]: segment(...R, ...L, { width: 4, tone, label: String(base) }),
		[`${id}s`]: segment(...L, ...T, { width: 4, tone, label: String(side) }),
		[`${id}c`]: segment(...R, ...T, { width: 2, tone: 'muted', dashed: true }),
		[`${id}a`]: angle(L[0], L[1], 0, 50, { r: 36, label: '50°', tone: 'accent' })
	};
}

const lesson: LessonInput = {
	id: 'similar-triangles',
	title: "Similarity and Thales' theorem",
	summary:
		"Measure a tree you can't climb, using only its shadow and a stick. Similar triangles do the work.",
	minutes: 10,
	level: 'intermediate',
	version: 1,
	requires: ['triangles', 'ratios', 'congruent-triangles'],
	metrics: [
		{ key: 'k', label: 'Scale factor' },
		{ key: 'tree', label: 'Tree height' }
	],
	goals: [
		{ text: 'Know what similar means and what a scale factor is', step: 2 },
		{ text: 'See that similar shapes multiply lengths, they do not add', step: 3 },
		{
			text: 'Prove that two equal angles are enough (AA), using the Basic Proportionality Theorem',
			step: 6
		},
		{ text: 'Use similar triangles to find an unknown length', step: 7 }
	],
	steps: [
		{
			short: 'Shadow and a stick',
			chapter: 'problem',
			title: 'How tall is the tree?',
			body: [
				'A pole 1.5 m tall casts a shadow 2 m long. At the same moment, a tree casts a shadow 12 m long.',
				"You can't climb the tree. Can the shadows tell you how tall it is?"
			],
			changes: ['+ pole, tree and their shadows'],
			metrics: { k: '?', tree: '?' },
			scene: { entities: shadows({ ...MAIN, tree: '?' }) }
		},
		{
			short: 'Same shape',
			chapter: 'explore',
			title: 'What "similar" means',
			body: [
				'Zoom in on a photo. Everything gets bigger, but nothing changes shape. Two shapes are <b>similar</b> if one is a zoomed copy of the other. We write $\\triangle ABC \\sim \\triangle PQR$.',
				'When you zoom, <b>every length is multiplied by the same number</b>. That number is the <b>scale factor</b>. The angles do not change at all.'
			],
			changes: ['− shadow scene', '+ 3-4-5 triangle with a zoomed copy'],
			metrics: { k: 1, tree: '?' },
			interact: {
				kind: 'slider',
				controls: [{ key: 'k', label: 'Scale factor', min: 1, max: 3, step: 0.1, value: 1 }]
			},
			scene: { entities: {} },
			live: (v) => {
				const k = Number(v.k);
				return {
					scene: {
						entities: {
							...tri345('s', [60, 400], 1, 'teal'),
							...tri345('z', [300, 400], k, 'blue'),
							kL: text(700, 120, `× ${fmt(k)}`, { size: 28, tone: 'blue' })
						}
					},
					metrics: { k: fmt(k), tree: '?' }
				};
			}
		},
		{
			short: 'Add or multiply?',
			chapter: 'predict',
			title: 'Which one is the same shape?',
			body: [
				'Here are two bigger triangles. In X, we <b>added</b> 2 to every side. In Y, we <b>multiplied</b> every side by 2.',
				'Which one is similar to the original?'
			],
			callout: {
				kind: 'warn',
				text: 'Adding the same amount to every side changes the shape. 3-4-5 has a right angle; 5-6-7 does not. Similar means every side is multiplied by the same scale factor.'
			},
			changes: ['+ two candidate triangles'],
			metrics: { k: '?', tree: '?' },
			predict: {
				question: 'Which triangle is similar to 3-4-5?',
				choices: [
					{
						text: 'X (5, 6, 7)',
						hint: 'Check the corner. Lay the small triangle in the corner of X: does the square corner still fit?'
					},
					{ text: 'Y (6, 8, 10)', correct: true },
					{
						text: 'both',
						hint: 'Check the corner. Lay the small triangle in the corner of X: does the square corner still fit?'
					}
				]
			},
			scene: { entities: {} },
			live: ({ revealed }) => {
				const S: Pt = [50, 400];
				const [s1, s2, s3] = rightTri(S, 1);
				// X: base 6, left side 5, right side 7 (the widest corner, 78.5°, sits at its left end).
				const XL: Pt = [230, 400];
				const XR: Pt = [230 + 6 * U, 400];
				const XT = apexSides(XL, XR, 5 * U, 7 * U);
				const [YL, YR, YT] = rightTri([480, 400], 2);
				/** The small triangle, slid into the corner at `to` once revealed. */
				const laid = (to: Pt) =>
					polygon([...s1, ...s2, ...s3], {
						tone: 'accent',
						fill: 0.35,
						dashed: true,
						tx: revealed ? to[0] - S[0] : 0,
						ty: revealed ? to[1] - S[1] : 0,
						alpha: revealed ? 0.85 : 0
					});
				const out: Entities = {
					small: polygon([...s1, ...s2, ...s3], {
						tone: 'teal',
						fill: 0.15,
						sideLabels: ['4', '5', '3']
					}),
					smallR: angle(S[0], S[1], 0, 90, { r: 20, tone: 'ink' }),
					X: polygon([...XL, ...XR, ...XT], {
						tone: 'blue',
						fill: 0.12,
						sideLabels: ['6', '7', ''],
						label: 'X'
					}),
					// Side 5 labelled further out, clear of the small triangle laid in X's corner.
					X5: text(205, 305, '5', { size: 16 }),
					Y: polygon([...YL, ...YR, ...YT], {
						tone: 'blue',
						fill: 0.12,
						sideLabels: ['8', '10', '6'],
						label: 'Y'
					}),
					fitX: laid(XL),
					fitY: laid(YL)
				};
				if (revealed) {
					out.YR = angle(YL[0], YL[1], 0, 90, { r: 20, tone: 'ink' });
					out.noX = text(XT[0] - 40, XT[1] - 10, '✗', { size: 28, tone: 'error' });
					out.okY = text(YT[0] - 30, YT[1], '✓', { size: 28, tone: 'result' });
				}
				return { scene: { entities: out }, metrics: { k: revealed ? 2 : '?', tree: '?' } };
			}
		},
		{
			short: 'Two angles',
			chapter: 'derive',
			title: 'The AA test',
			body: [
				'If two triangles share two angles, say 40° and 60°, then the third angles also match, because every triangle adds to 180°. Both third angles are 80°.',
				'So the triangles have the <b>same three angles</b>. Are they then always similar? The next step shows yes. This test is called <b>AA</b>.'
			],
			callout: {
				kind: 'tip',
				text: 'Match sides by the angle opposite them, not by where they sit on the page. The side opposite 40° in one triangle matches the side opposite 40° in the other.'
			},
			changes: ['− the 3-4-5 triangles', '+ two triangles with the same angles'],
			metrics: { k: '?', tree: '?' },
			scene: {
				entities: {
					...anglesTri('t', [60, 380], 190, 40, 60),
					// The big one is drawn the other way round: 60° on the left, 40° on the right.
					...anglesTri('T', [380, 380], 330, 60, 40),
					sum: text(400, 70, '180° − 40° − 60° = 80°', { size: 24 })
				}
			}
		},
		{
			short: 'Equal steps',
			chapter: 'prove',
			title: 'Parallel lines cut both sides in equal steps',
			body: [
				'Split side AB into three equal steps. Through each step mark, draw a line parallel to BC.',
				'Slide the little top triangle down AB by one step. It fits the next step exactly, and its slanted side is a copy of AE₁. Now slide that slanted side sideways along the parallel lines until its top reaches E₁. It still points the same way as AC, so it lies on AC. It becomes E₁E₂, so E₁E₂ = AE₁. AC is cut into <b>three equal steps too</b>. Lines parallel to one side cut the other two sides <b>in the same ratio</b>.'
			],
			callout: {
				kind: 'tip',
				text: 'This is the <b>Basic Proportionality Theorem</b> (BPT), also called Thales\' theorem, especially in India. It works for any number of equal steps. In the UK and USA, "Thales\' theorem" usually means a different fact, about circles: the angle in a semicircle is 90°.'
			},
			changes: ['+ three equal steps on AB', '+ parallel lines', '+ sliding copies on AC'],
			metrics: { k: '?', tree: '?' },
			interact: {
				kind: 'slider',
				controls: [{ key: 't', label: 'Slide the copies', min: 0, max: 4, step: 0.1, value: 0 }]
			},
			scene: { entities: {} },
			live: (v) => ({ scene: { entities: strips(Number(v.t)) } })
		},
		{
			short: 'With numbers',
			chapter: 'prove',
			title: 'Why same angles means same shape',
			body: [
				'DE is parallel to BC, so it splits AB and AC in the same ratio: 4 : 2 and 6 : 3. Measured from A, both are $\\frac{2}{3}$ of the way down. Lay copies of the little top triangle from step 5 along the strips: 2 of their bottom sides fill DE, and 3 fill BC. So DE is also $\\frac{2}{3}$ of BC.',
				'Now look at triangle ADE. It shares angle A with ABC, and its other angles are corresponding angles on parallel lines, so they match too. <b>Every side is $\\frac{2}{3}$ of the big one.</b> Same angles really do mean same shape: AA works.'
			],
			callout: {
				kind: 'insight',
				text: 'Any triangle with the same angles as ABC can be slid into corner A like this, with its third side parallel to BC. So any two triangles with the same angles are similar.'
			},
			changes: ['− extra parallels and ghosts', '+ one parallel DE with lengths'],
			metrics: { k: '3/2', tree: '?' },
			scene: {
				entities: (() => {
					const out: Entities = {
						tri: abcTri(),
						ade: polygon([...A, ...D2, ...E2], { tone: 'accent', fill: 0.25, width: 0 })
					};
					// Ghost copies of the top triangle: 2 in the middle strip, 3 in the bottom one.
					for (let j = 0; j < 2; j++) out[`gm${j}`] = topCopy(add(DOWN, times(ACROSS, j)), 0.35);
					for (let j = 0; j < 3; j++)
						out[`gb${j}`] = topCopy(add(times(DOWN, 2), times(ACROSS, j)), 0.35);
					return {
						...out,
						de: parallel(D2, E2, { width: 3, tone: 'accent' }),
						...vertexLabels(),
						LD: text(D2[0] - 30, D2[1] - 20, 'D', { size: 18 }),
						LE: text(E2[0] + 30, E2[1] - 20, 'E', { size: 18 }),
						D: dot(...D2, { r: 5, tone: 'ink' }),
						E: dot(...E2, { r: 5, tone: 'ink' }),
						AD: sideLabel(A, D2, C, 'AD = 4'),
						DB: sideLabel(D2, B, C, 'DB = 2'),
						AE: sideLabel(A, E2, B, 'AE = 6'),
						EC: sideLabel(E2, C, B, 'EC = 3'),
						work: panel(480, 25, 290, [
							'AD ÷ AB = 4 ÷ 6 = 2/3',
							'AE ÷ AC = 6 ÷ 9 = 2/3',
							'DE ÷ BC = 2/3'
						])
					};
				})()
			}
		},
		{
			short: 'Measure the tree',
			chapter: 'technique',
			title: 'Solving with the shadows',
			body: [
				"The sun's rays are parallel, so they hit the ground at the same angle for the pole and the tree. Both stand at a right angle to the ground. Two equal angles: the triangles are <b>similar</b>.",
				"The tree's shadow is 12 ÷ 2 = 6 times as long as the pole's. So the tree is 6 times as tall: 1.5 × 6 = <b>9 m</b>."
			],
			changes: ['+ two shaded triangles', '~ tree = 9 m'],
			metrics: { k: 6, tree: '9 m' },
			scene: {
				entities: {
					...shadows({ ...MAIN, tree: '9 m', solved: true }),
					work: panel(480, 25, 290, ['scale factor = 12 ÷ 2 = 6', 'tree = 1.5 × 6 = 9 m'], {
						highlight: 1
					})
				}
			}
		},
		{
			short: 'Other tests',
			chapter: 'insight',
			title: 'Tests with sides: SSS and SAS similarity',
			body: [
				'You can also check sides. If all three pairs of sides have the <b>same ratio</b>, the triangles are similar (SSS similarity). If two pairs have the same ratio and the angle <b>between</b> them is equal, they are similar too (SAS similarity).',
				'Why? Zoom the small one by that ratio. Now its sides match the big one exactly. SSS or SAS congruence says those facts fix the triangle, so the shapes are the same.'
			],
			changes: ['− shadow scene', '+ two side-ratio tests (toggle)'],
			metrics: { k: 1.5, tree: '9 m' },
			interact: {
				kind: 'toggle',
				key: 'test',
				label: 'Test',
				value: 'sss',
				options: [
					{ value: 'sss', label: 'SSS similarity' },
					{ value: 'sas', label: 'SAS similarity' }
				]
			},
			scene: { entities: {} },
			live: (v) => {
				const sas = String(v.test) === 'sas';
				return {
					scene: {
						entities: sas
							? {
									...sasTri('p', [60, 380], 25, 5, 3, 'teal'),
									...sasTri('q', [330, 380], 25, 10, 6, 'blue'),
									ratio: text(400, 90, '6/3 = 10/5 = 2', { size: 26, tone: 'result' })
								}
							: {
									...sssTri('p', [60, 380], 25, [8, 6, 4], 'teal'),
									...sssTri('q', [330, 380], 25, [12, 9, 6], 'blue'),
									ratio: text(400, 90, '6/4 = 9/6 = 12/8 = 1.5', { size: 26, tone: 'result' })
								}
					},
					metrics: { k: sas ? 2 : 1.5, tree: '9 m' }
				};
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Similar shapes are zoomed copies: same angles, all lengths × the same scale factor.</li><li>Multiply, don\'t add: adding the same amount to each side changes the shape.</li><li>AA: two equal angles make triangles similar.</li><li>Basic Proportionality Theorem (Thales\' theorem): a line parallel to one side cuts the other two in the same ratio.</li><li>Side tests: all three ratios equal (SSS), or two ratios with the angle between equal (SAS).</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Later: all right triangles with the same angle are similar, so their side ratios are fixed. Those ratios are called sin, cos and tan.'
			},
			changes: ['+ summary'],
			metrics: { k: 6, tree: '9 m' },
			scene: {
				entities: (() => {
					// Triangle ABC with DE, shrunk to 0.6 and set on the ground at the right.
					const s = 0.6;
					const o: Pt = [440, GROUND];
					const P = (p: Pt): Pt => [o[0] + (p[0] - B[0]) * s, o[1] + (p[1] - B[1]) * s];
					const [a, b, c, d, e] = [P(A), P(B), P(C), P(D2), P(E2)];
					return {
						...shadows({ u: 17, poleX: 90, treeX: 210, groundTo: 420, tree: '9 m', solved: true }),
						tri: polygon([...a, ...b, ...c], { tone: 'teal', fill: 0.08, arrows: [0, 1, 0] }),
						ade: polygon([...a, ...d, ...e], { tone: 'accent', fill: 0.25, width: 0 }),
						de: polygon([...d, ...e], { open: true, width: 3, tone: 'accent', arrows: [1] }),
						LA: text(a[0], a[1] - 20, 'A', { size: 17 }),
						LB: text(b[0] - 18, b[1], 'B', { size: 17 }),
						LC: text(c[0] + 18, c[1], 'C', { size: 17 }),
						LD: text(d[0] - 18, d[1] - 6, 'D', { size: 17 }),
						LE: text(e[0] + 18, e[1] - 6, 'E', { size: 17 })
					};
				})()
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'A 2 m pole casts a 3 m shadow. At the same moment a building casts a 24 m shadow. How tall is the building?',
			answer: 16,
			unit: 'm',
			explain:
				'The shadow is 8 times as long ($24 \\div 3 = 8$), so the building is 8 times as tall: $8 \\times 2 = 16$ m.'
		},
		{
			kind: 'choice',
			question:
				'A triangle with sides 4, 6 and 8 cm is changed to 6, 8 and 10 cm by adding 2 cm to each side. Is the new triangle similar to the old one?',
			choices: [
				{ text: 'Yes, every side grew by the same amount' },
				{ text: 'No, the sides were not all multiplied by the same number', correct: true },
				{ text: 'Yes, because both are scalene' }
			],
			explain:
				'$6 \\div 4 = 1.5$ but $8 \\div 6 \\approx 1.33$. Similar shapes need one scale factor; adding changes the shape.'
		}
	]
};

export default lesson;
