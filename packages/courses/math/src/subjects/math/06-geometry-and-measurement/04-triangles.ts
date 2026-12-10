import type { Entity, Tone } from '@dfs/engine';
import { angle, dot, panel, polygon, ray, sector, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/06-geometry-and-measurement/04-triangles.md
 * The storyboard uses an 800 × 500 stage; scenes are fitted to 800 × 450.
 * From step 6 on, triangle ABC moves to the left half so the working panel
 * fits beside it. Corner colours: A red (error), B blue, C yellow (given).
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

/** The inside angle at V between the arms towards A and B: [from, sweep]. */
function corner(V: Pt, A: Pt, B: Pt): [number, number] {
	const a = dir(V, A);
	const s = norm(dir(V, B) - a);
	return s > 180 ? [dir(V, B), 360 - s] : [a, s];
}

/** Angle mark at V inside the corner A-V-B. */
function mark(V: Pt, A: Pt, B: Pt, o: { r?: number; tone?: Tone; label?: string } = {}) {
	const [from, s] = corner(V, A, B);
	return angle(V[0], V[1], from, from + s, { r: o.r ?? 40, tone: o.tone, label: o.label });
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

/** Whole-degree angles that still add to 180 (largest remainders round up). */
function round180(v: number[]): number[] {
	const f = v.map(Math.floor);
	const left = 180 - f.reduce((a, b) => a + b, 0);
	const order = v.map((x, i) => [x - Math.floor(x), i] as const).sort((a, b) => b[0] - a[0]);
	for (let k = 0; k < left; k++) f[order[k]![1]]! += 1;
	return f;
}

/* Triangle ABC as first drawn (storyboard coordinates). */
const A1: Pt = [200, 400];
const B1: Pt = [600, 400];
const C1 = apex(A1, B1, 50, 60);

/* Triangle ABC in the left half (steps 6–10). */
const A6: Pt = [38, 400];
const B6: Pt = [372, 400];
const C6 = apex(A6, B6, 50, 60);

/** Triangle ABC with its three angle marks. */
function abc(
	A: Pt,
	B: Pt,
	C: Pt,
	labels: [string, string, string],
	o: { colours?: boolean; arrows?: boolean; r?: number } = {}
): Entities {
	const tones: [Tone, Tone, Tone] = o.colours
		? ['error', 'blue', 'given']
		: ['accent', 'accent', 'unknown'];
	return {
		tri: polygon([...A, ...B, ...C], {
			tone: 'teal',
			fill: 0.12,
			cornerLabels: ['A', 'B', 'C'],
			arrows: [o.arrows ? 1 : 0, 0, 0]
		}),
		aA: mark(A, B, C, { label: labels[0], tone: tones[0], r: o.r }),
		aB: mark(B, C, A, { label: labels[1], tone: tones[1], r: o.r }),
		aC: mark(C, A, B, { label: labels[2], tone: tones[2], r: o.r })
	};
}

/** Sector "torn corner" of radius r at (x, y) spanning from → from + s. */
const piece = (x: number, y: number, from: number, s: number, tone: Tone, r = 50, label?: string) =>
	sector(x, y, r, from, from + s, { tone, label });

/**
 * Line m through C parallel to AB, clipped to x 25…378 and y 25…425 so it
 * never runs into the panel. Returns its two ends (towards A's side first).
 */
function parallelThrough(A: Pt, B: Pt, C: Pt): [Pt, Pt] {
	const len = dist(A, B);
	const u: Pt = [(B[0] - A[0]) / len, (B[1] - A[1]) / len];
	const reach = (sign: number) => {
		let t = 170;
		const lim = (v: number, du: number, lo: number, hi: number) => {
			if (du * sign > 1e-9) t = Math.min(t, (hi - v) / (du * sign));
			if (du * sign < -1e-9) t = Math.min(t, (lo - v) / (du * sign));
		};
		lim(C[0], u[0], 25, 378);
		lim(C[1], u[1], 25, 425);
		return t;
	};
	const tl = reach(-1);
	const tr = reach(1);
	return [
		[C[0] - u[0] * tl, C[1] - u[1] * tl],
		[C[0] + u[0] * tr, C[1] + u[1] * tr]
	];
}

/** Step 6: ABC with line m through C, the copied angles and the two Z shapes. */
function proof(A: Pt, B: Pt, C: Pt, labels: [string, string, string]): Entities {
	const [mL, mR] = parallelThrough(A, B, C);
	const ab = dist(A, B);
	const u: Pt = [(B[0] - A[0]) / ab, (B[1] - A[1]) / ab];
	const run = Math.min(150, ab * 0.6);
	return {
		zA: polygon([...mL, ...C, ...A, A[0] + u[0] * run, A[1] + u[1] * run], {
			open: true,
			width: 7,
			tone: 'error',
			alpha: 0.3
		}),
		zB: polygon([...mR, ...C, ...B, B[0] - u[0] * run, B[1] - u[1] * run], {
			open: true,
			width: 7,
			tone: 'blue',
			alpha: 0.3
		}),
		m: polygon([...mL, ...mR], { open: true, width: 2.5, arrows: [1] }),
		...abc(A, B, C, labels, { colours: true, arrows: true }),
		red: mark(C, mL, A, { tone: 'error', label: labels[0] }),
		blue: mark(C, mR, B, { tone: 'blue', label: labels[1] }),
		mLabel: text(mR[0] - 12, mR[1] - 20, 'm', { size: 18 })
	};
}

/** Step 5: a small triangle with base angles al, ar and its corners torn onto a line. */
function test(
	id: string,
	cx: number,
	base: number,
	al: number,
	ar: number,
	pieces: [number, number, number]
): Entities {
	const L: Pt = [cx - base / 2, 210];
	const R: Pt = [cx + base / 2, 210];
	const T = apex(L, R, al, ar);
	const [pl, pt, pr] = pieces;
	return {
		[`${id}`]: polygon([...L, ...R, ...T], { tone: 'teal', fill: 0.12 }),
		[`${id}l`]: mark(L, R, T, { r: 18, tone: 'error' }),
		[`${id}r`]: mark(R, T, L, { r: 18, tone: 'blue' }),
		[`${id}t`]: mark(T, L, R, { r: 18, tone: 'given' }),
		[`${id}line`]: segment(cx - 75, 330, cx + 75, 330),
		[`${id}pl`]: piece(cx, 330, 0, pl, 'error', 38),
		[`${id}pt`]: piece(cx, 330, pl, pt, 'given', 38),
		[`${id}pr`]: piece(cx, 330, 180 - pr, pr, 'blue', 38)
	};
}

const lesson: LessonInput = {
	id: 'triangles',
	title: 'Triangles: types and the 180° rule',
	summary:
		"Big or small, thin or fat, every triangle's angles add to exactly 180°. One parallel line shows why.",
	minutes: 9,
	level: 'intermediate',
	version: 1,
	requires: ['parallel-lines'],
	metrics: [
		{ key: 'A', label: '∠A' },
		{ key: 'B', label: '∠B' },
		{ key: 'C', label: '∠C' },
		{ key: 'sum', label: 'Sum' }
	],
	goals: [
		{ text: 'Name triangles by their sides and by their angles', step: 3 },
		{ text: 'Prove the angles of any triangle add to 180°', step: 6 },
		{ text: 'Find a missing angle, including an exterior angle', step: 8 },
		{ text: 'Know that the base angles of an isosceles triangle are equal', step: 9 }
	],
	steps: [
		{
			short: 'A missing corner',
			chapter: 'problem',
			title: 'Two angles known. What is the third?',
			body: [
				'A triangle-shaped piece of land has corners A, B and C. A surveyor measured the corner at A: 50°. The corner at B: 60°.',
				"The corner at C is behind a wall and can't be measured. Can you still find it?"
			],
			changes: ['+ triangle ABC with two angles known'],
			metrics: { A: '50°', B: '60°', C: '?', sum: '?' },
			scene: { entities: abc(A1, B1, C1, ['50°', '60°', '?']) }
		},
		{
			short: 'By sides',
			chapter: 'explore',
			title: 'Naming triangles by their sides',
			body: [
				'A <b>triangle</b> is a closed shape made of three straight sides. It has three corners, called <b>vertices</b>, and three angles inside.',
				'By sides: <b>scalene</b> means all three sides are different. <b>Isosceles</b> means at least two sides are equal. <b>Equilateral</b> means all three sides are equal. Little tick marks show which sides match.'
			],
			callout: {
				kind: 'tip',
				text: 'An equilateral triangle also counts as isosceles: it has (at least) two equal sides.'
			},
			changes: ['− triangle ABC', '+ three example triangles (toggle)'],
			metrics: { A: '50°', B: '60°', C: '?', sum: '?' },
			interact: {
				kind: 'toggle',
				key: 'sides',
				label: 'Sides',
				value: 'scalene',
				options: [
					{ value: 'scalene', label: 'scalene' },
					{ value: 'isosceles', label: 'isosceles' },
					{ value: 'equilateral', label: 'equilateral' }
				]
			},
			scene: { entities: {} },
			live: (v) => {
				const u = 40;
				const kind = String(v.sides);
				const [c, dr, dl, ticks] =
					kind === 'isosceles'
						? [4, 6, 6, [0, 1, 1]]
						: kind === 'equilateral'
							? [5, 5, 5, [1, 1, 1]]
							: [7, 6, 5, [0, 0, 0]];
				const L: Pt = [400 - (c * u) / 2, 380];
				const R: Pt = [400 + (c * u) / 2, 380];
				const T = apexSides(L, R, dl * u, dr * u);
				return {
					scene: {
						entities: {
							tri: polygon([...L, ...R, ...T], {
								tone: 'teal',
								fill: 0.12,
								ticks,
								sideLabels: [String(c), String(dr), String(dl)]
							})
						}
					}
				};
			}
		},
		{
			short: 'By angles',
			chapter: 'explore',
			title: 'Naming triangles by their angles',
			body: [
				'By angles: an <b>acute triangle</b> has all three angles smaller than 90°. A <b>right triangle</b> (right-angled triangle) has one 90° angle. An <b>obtuse triangle</b> has one angle bigger than 90°.'
			],
			changes: ['~ example triangles now sorted by angles'],
			metrics: { A: '50°', B: '60°', C: '?', sum: '?' },
			interact: {
				kind: 'toggle',
				key: 'angles',
				label: 'Angles',
				value: 'acute',
				options: [
					{ value: 'acute', label: 'acute' },
					{ value: 'right', label: 'right' },
					{ value: 'obtuse', label: 'obtuse' }
				]
			},
			scene: { entities: {} },
			live: (v) => {
				const kind = String(v.angles);
				const [base, al, ar] =
					kind === 'right' ? [400, 30, 60] : kind === 'obtuse' ? [400, 35, 25] : [320, 50, 60];
				const L: Pt = [400 - base / 2, 380];
				const R: Pt = [400 + base / 2, 380];
				const T = apex(L, R, al, ar);
				return {
					scene: {
						entities: {
							tri: polygon([...L, ...R, ...T], { tone: 'teal', fill: 0.12 }),
							aA: mark(L, R, T, { label: `${al}°`, tone: 'muted' }),
							aB: mark(R, T, L, { label: `${ar}°`, tone: 'muted' }),
							aC: mark(T, L, R, { label: `${180 - al - ar}°`, tone: 'accent' })
						}
					}
				};
			}
		},
		{
			short: 'Tear the corners',
			chapter: 'predict',
			title: 'What do the three corners make?',
			body: [
				'Cut a paper triangle and tear off its three corners. Now place the corners side by side, with their points touching.',
				'What shape will the three corners make together?'
			],
			changes: ['+ the three corners torn off'],
			metrics: { A: '50°', B: '60°', C: '?', sum: '?' },
			predict: {
				question: 'Put the three corners together. They make…',
				choices: [
					{
						text: 'a right angle (90°)',
						hint: 'Each of A and B alone is already more than half a right angle.'
					},
					{ text: 'a straight line (180°)', correct: true },
					{
						text: 'a full turn (360°)',
						hint: 'Watch them fit together. Do they go all the way round?'
					}
				]
			},
			scene: { entities: {} },
			live: ({ revealed }) => {
				const A: Pt = [60, 330];
				const B: Pt = [340, 330];
				const C = apex(A, B, 50, 60);
				const pieces: Entities = revealed
					? {
							sA: piece(600, 330, 0, 50, 'error', 50, 'A'),
							sC: piece(600, 330, 50, 70, 'given', 50, 'C'),
							sB: piece(600, 330, 120, 60, 'blue', 50, 'B'),
							done: text(600, 380, '180°', { size: 22, tone: 'result' })
						}
					: {
							sA: piece(470, 230, 0, 50, 'error', 50, 'A'),
							sC: piece(600, 150, 230, 70, 'given', 50, 'C'),
							sB: piece(720, 230, 120, 60, 'blue', 50, 'B')
						};
				return {
					scene: {
						entities: {
							...abc(A, B, C, ['50°', '60°', '?'], { colours: true }),
							line: segment(430, 330, 770, 330),
							...pieces
						}
					},
					metrics: { A: '50°', B: '60°', C: '?', sum: '?' }
				};
			}
		},
		{
			short: 'Checking is not proving',
			chapter: 'insight',
			title: 'Does it work for every triangle?',
			body: [
				'It works for this triangle. It seems to work for others too. But paper tears unevenly, and you can never test every triangle.',
				'To be sure, we need a reason that does not depend on the shape. That reason is two parallel lines.'
			],
			changes: ['+ three more test triangles'],
			metrics: { A: '50°', B: '60°', C: '?', sum: '180°?' },
			scene: {
				entities: {
					...(() => {
						const L: Pt = [35, 210];
						const R: Pt = [185, 210];
						const T = apex(L, R, 50, 60);
						return {
							tri: polygon([...L, ...R, ...T], { tone: 'teal', fill: 0.12 }),
							aA: mark(L, R, T, { r: 18, tone: 'error' }),
							aB: mark(R, T, L, { r: 18, tone: 'blue' }),
							aC: mark(T, L, R, { r: 18, tone: 'given' }),
							line: segment(35, 330, 185, 330),
							sA: piece(110, 330, 0, 50, 'error', 38),
							sC: piece(110, 330, 50, 70, 'given', 38),
							sB: piece(110, 330, 120, 60, 'blue', 38)
						};
					})(),
					...test('t2', 300, 150, 20, 30, [20, 130, 30]),
					...test('t3', 490, 150, 90, 40, [90, 50, 40]),
					// The hand-torn one: its pieces leave a tiny gap.
					...test('t4', 680, 110, 70, 70, [70, 38, 70])
				}
			}
		},
		{
			short: 'The proof',
			chapter: 'prove',
			title: 'Why every triangle adds to 180°',
			body: [
				'Draw a line through C that is <b>parallel</b> to AB. The side AC is a transversal, so the red angle at C is an <b>alternate angle</b> to ∠A. They are equal. In the same way, the blue angle equals ∠B.',
				'Now red, yellow and blue sit together on one straight line. They add to 180°. So <b>∠A + ∠B + ∠C = 180°</b>, for every triangle.'
			],
			callout: {
				kind: 'warn',
				text: 'A bigger triangle does not have bigger angles in total. Drag the corners: the sides change, but the angle sum stays 180°.'
			},
			changes: ['+ line through C parallel to AB', '+ copied angles at C'],
			metrics: { A: '50°', B: '60°', C: '?', sum: '180°' },
			interact: {
				kind: 'drag',
				handles: [
					{
						target: 'hA',
						label: 'corner A',
						x: { key: 'ax', min: 38, max: 190, step: 1, value: A6[0] },
						y: { key: 'ay', min: 300, max: 410, step: 1, value: A6[1] }
					},
					{
						target: 'hB',
						label: 'corner B',
						x: { key: 'bx', min: 220, max: 372, step: 1, value: B6[0] },
						y: { key: 'by', min: 300, max: 410, step: 1, value: B6[1] }
					},
					{
						target: 'hC',
						label: 'corner C',
						x: { key: 'cx', min: 90, max: 320, step: 1, value: Math.round(C6[0]) },
						y: { key: 'cy', min: 60, max: 250, step: 1, value: Math.round(C6[1]) }
					}
				]
			},
			scene: { entities: {} },
			live: (v) => {
				const A: Pt = [Number(v.ax), Number(v.ay)];
				const B: Pt = [Number(v.bx), Number(v.by)];
				const C: Pt = [Number(v.cx), Number(v.cy)];
				const moved =
					A[0] !== A6[0] ||
					A[1] !== A6[1] ||
					B[0] !== B6[0] ||
					B[1] !== B6[1] ||
					C[0] !== Math.round(C6[0]) ||
					C[1] !== Math.round(C6[1]);
				const [a, b, c] = moved
					? round180([corner(A, B, C)[1], corner(B, C, A)[1], corner(C, A, B)[1]])
					: [50, 60, 70];
				return {
					scene: {
						entities: {
							...proof(A, B, C, [`${a}°`, `${b}°`, moved ? `${c}°` : '?']),
							hA: dot(A[0], A[1], { r: 8, tone: 'error' }),
							hB: dot(B[0], B[1], { r: 8, tone: 'blue' }),
							hC: dot(C[0], C[1], { r: 8, tone: 'given' }),
							work: panel(
								385,
								190,
								395,
								[
									'red = ∠A (alternate angles)',
									'blue = ∠B (alternate angles)',
									'red + yellow + blue = 180° (straight line)',
									'so ∠A + ∠B + ∠C = 180°'
								],
								{ lineH: 32, size: 14 }
							)
						}
					},
					metrics: { A: `${a}°`, B: `${b}°`, C: moved ? `${c}°` : '?', sum: '180°' }
				};
			}
		},
		{
			short: 'Find the third',
			chapter: 'technique',
			title: "Solving the surveyor's problem",
			body: [
				'The three angles must add to 180°. Two of them already use 50° + 60° = 110°.',
				'So ∠C = 180° − 110° = <b>70°</b>. The surveyor never needed to climb the wall.'
			],
			callout: {
				kind: 'insight',
				text: 'Because the total is 180°, a triangle can never have two right angles, or two obtuse angles. There would be nothing left for the third corner.'
			},
			changes: ['− parallel line', '~ ∠C = 70°'],
			metrics: { A: '50°', B: '60°', C: '70°', sum: '180°' },
			scene: {
				entities: {
					...abc(A6, B6, C6, ['50°', '60°', '70°'], { colours: true }),
					work: panel(385, 190, 395, ['∠C = 180° − 50° − 60°', '∠C = 70°'], { highlight: 1 })
				}
			}
		},
		{
			short: 'Exterior angle',
			chapter: 'derive',
			title: 'The exterior angle',
			body: [
				'Stretch side AB past B. The angle between the stretched line and side BC is an <b>exterior angle</b>: it is outside the triangle.',
				'The exterior angle and ∠B make a straight line, so they add to 180°. ∠A and ∠C also add to 180° with ∠B. So the <b>exterior angle equals ∠A + ∠C</b>, the two inside angles far away from it: 50° + 70° = 120°.'
			],
			changes: ['+ side AB extended to D', '+ exterior angle at B'],
			metrics: { A: '50°', B: '60°', C: '70°', sum: '180°' },
			scene: {
				entities: {
					...abc(A6, B6, C6, ['50°', '60°', '70°'], { colours: true }),
					BD: ray(B6[0], B6[1], 0, 180, { label: 'D' }),
					ext: angle(B6[0], B6[1], 0, dir(B6, C6), { r: 40, tone: 'result', label: 'ext = 120°' }),
					work: panel(
						385,
						190,
						395,
						[
							'ext + ∠B = 180° (straight line)',
							'∠A + ∠C + ∠B = 180° (triangle)',
							'so ext = ∠A + ∠C = 50° + 70° = 120°'
						],
						{ size: 16 }
					)
				}
			}
		},
		{
			short: 'Isosceles corners',
			chapter: 'explore',
			title: 'Two equal sides, two equal angles',
			body: [
				'Fold an isosceles triangle down the middle, from the top corner to the middle of the base. The two equal sides land on each other, and so do the two <b>base angles</b> (the angles next to the third side). They are equal. You will prove this properly in the next lesson.',
				'So if the top angle is 40°, the other two share 180° − 40° = 140°, and each is <b>70°</b>. An equilateral triangle has all three angles equal: 180° ÷ 3 = 60°.'
			],
			changes: ['− triangle ABC', '+ isosceles triangle folding in half'],
			metrics: { A: '40°', B: '70°', C: '70°', sum: '180°' },
			scene: {
				entities: (() => {
					const L: Pt = [160, 380];
					const R: Pt = [320, 380];
					const T = apex(L, R, 70, 70);
					const M: Pt = [240, 380];
					return {
						tri: polygon([...L, ...R, ...T], { tone: 'teal', fill: 0.12, ticks: [0, 1, 1] }),
						flap: polygon([...T, ...L, ...M], {
							tone: 'blue',
							fill: 0.35,
							dashed: true,
							flipX: -1,
							origin: [240, 0],
							alpha: 0.6
						}),
						fold: segment(...T, ...M, { dashed: true, tone: 'muted', width: 2 }),
						aA: mark(T, L, R, { tone: 'accent' }),
						aAL: text(T[0], T[1] - 24, '40°', { size: 17, tone: 'accent' }),
						aB: mark(L, R, T, { tone: 'result', label: '70°' }),
						aC: mark(R, T, L, { tone: 'result', label: '70°' }),
						work: panel(400, 230, 370, ['base angles = (180° − 40°) ÷ 2 = 70°'])
					};
				})()
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>By sides: scalene, isosceles, equilateral. By angles: acute, right, obtuse.</li><li>The angles of any triangle add to 180° (draw a parallel line through one corner).</li><li>Missing angle = 180° − the other two.</li><li>An exterior angle equals the sum of the two opposite inside angles.</li><li>An isosceles triangle\'s base angles are equal; an equilateral triangle\'s angles are all 60°.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: how much do you need to know about a triangle to copy it exactly?'
			},
			changes: ['+ summary on triangle ABC'],
			metrics: { A: '50°', B: '60°', C: '70°', sum: '180°' },
			scene: {
				entities: (() => {
					const [mL, mR] = parallelThrough(A6, B6, C6);
					return {
						m: polygon([...mL, ...mR], { open: true, width: 2.5, arrows: [1], alpha: 0.35 }),
						...abc(A6, B6, C6, ['50°', '60°', '70°'], { colours: true, arrows: true }),
						BD: ray(B6[0], B6[1], 0, 180, { label: 'D' }),
						ext: angle(B6[0], B6[1], 0, dir(B6, C6), {
							r: 40,
							tone: 'result',
							label: 'ext = 120°'
						}),
						rule: text(590, 220, '∠A + ∠B + ∠C = 180°', { size: 24 })
					};
				})()
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question: 'A triangle has angles of 47° and 68°. What is the third angle?',
			answer: 65,
			unit: '°',
			explain: 'The angles add to 180°: 180° − 47° − 68° = 65°.'
		},
		{
			kind: 'choice',
			question:
				'In triangle ABC, angle A = 50° and angle B = 60°. Side BC is extended past C. The exterior angle at C is…',
			choices: [{ text: '70°' }, { text: '110°', correct: true }, { text: '130°' }],
			explain:
				'The exterior angle equals the two opposite inside angles added: 50° + 60° = 110°. (70° is the inside angle at C.)'
		}
	]
};

export default lesson;
