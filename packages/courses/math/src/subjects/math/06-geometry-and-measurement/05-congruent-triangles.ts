import type { Entity, Tone } from '@dfs/engine';
import {
	angle,
	arc,
	circle,
	dot,
	panel,
	polygon,
	ray,
	rect,
	segment,
	text
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/06-geometry-and-measurement/05-congruent-triangles.md
 * 1 cm = 40 scene units. The storyboard uses an 800 × 500 stage; scenes are
 * fitted to 800 × 450. In step 1 the copy is the dashed outline on the right,
 * already turned 120° and flipped; in step 2 the same entity slides, turns and
 * flips onto triangle ABC (its placement props tween back to zero).
 */

type Entities = Record<string, Entity>;
type Pt = [number, number];

const rad = (d: number) => (d * Math.PI) / 180;
const norm = (d: number) => ((d % 360) + 360) % 360;
const at = (p: Pt, d: number, r: number): Pt => [
	p[0] + r * Math.cos(rad(d)),
	p[1] - r * Math.sin(rad(d))
];
const dir = (p: Pt, q: Pt) => norm((Math.atan2(p[1] - q[1], q[0] - p[0]) * 180) / Math.PI);
const dist = (p: Pt, q: Pt) => Math.hypot(q[0] - p[0], q[1] - p[1]);
const CM = 40;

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

/* The triangle to copy: AB = 7 cm, ∠A = 50°, ∠B = 60°. */
const TA: Pt = [60, 330];
const TB: Pt = [340, 330];
const TC = apex(TA, TB, 50, 60);
const G: Pt = [(TA[0] + TB[0] + TC[0]) / 3, (TA[1] + TB[1] + TC[1]) / 3];
const cm = (p: Pt, q: Pt) => `${(dist(p, q) / CM).toFixed(1).replace(/\.0$/, '')} cm`;

/** The copy: same corners as ABC, placed by `move` (0 = on ABC, 1 = turned, flipped, on the right). */
const copy = (move: 0 | 1) =>
	polygon([...TA, ...TB, ...TC], {
		tone: 'teal',
		fill: move ? 0 : 0.3,
		dashed: move === 1,
		tx: move * 400,
		turn: move * 120,
		flipX: move ? -1 : 1,
		origin: G
	});

/** Two small triangles with the same angles (AAA sketch), base `b` at L. */
const tri = (L: Pt, b: number, o: Record<string, unknown> = {}) => {
	const R: Pt = [L[0] + b, L[1]];
	return polygon([...L, ...R, ...apex(L, R, 50, 60)], { tone: 'teal', fill: 0.15, ...o });
};

/** A recap card: frame, title and a tick or cross. */
function card(
	id: string,
	x: number,
	y: number,
	title: string,
	ok: boolean,
	titleY: number
): Entities {
	return {
		[id]: rect(x, y, 230, 185, { tone: ok ? 'result' : 'error', fill: 0.06, width: 1.6 }),
		[`${id}T`]: text(x + 115, titleY, `${title} ${ok ? '✓' : '✗'}`, {
			size: 26,
			tone: ok ? 'result' : 'error'
		})
	};
}

/* SSA construction (step 8): AB = 8 cm at 30°, BC = 5 cm. */
const SA: Pt = [160, 380];
const SB = at(SA, 30, 8 * CM);
const SSA_DX = Math.sqrt((5 * CM) ** 2 - (SA[1] - SB[1]) ** 2);
const SC1: Pt = [SB[0] - SSA_DX, SA[1]];
const SC2: Pt = [SB[0] + SSA_DX, SA[1]];

const lesson: LessonInput = {
	id: 'congruent-triangles',
	title: 'Congruence: SSS, SAS, ASA, RHS',
	summary:
		'What is the least you need to know to copy a triangle exactly? Build it from sticks and find out.',
	minutes: 10,
	level: 'intermediate',
	version: 1,
	requires: ['triangles'],
	metrics: [
		{ key: 'given', label: 'Given' },
		{ key: 'count', label: 'Triangles' }
	],
	goals: [
		{ text: 'Know what congruent means', step: 2 },
		{ text: 'See why SSS, SAS, ASA (and AAS) and RHS each fix a triangle', step: 6 },
		{ text: 'See why AAA and SSA do not', step: 8 },
		{ text: 'Use congruence to prove a fact: isosceles base angles are equal', step: 9 }
	],
	steps: [
		{
			short: 'Copy it by phone',
			chapter: 'problem',
			title: 'How little can you send?',
			body: [
				'You want a friend far away to cut out an exact copy of this triangle. You can only send a few measurements.',
				'A triangle has six: three sides and three angles. Do you need all six? Which ones could you leave out?'
			],
			changes: ['+ triangle with six measurements', '+ empty copy outline'],
			metrics: { given: '?', count: '?' },
			scene: {
				entities: {
					abc: polygon([...TA, ...TB, ...TC], {
						tone: 'blue',
						fill: 0.15,
						cornerLabels: ['A', 'B', 'C'],
						sideLabels: [cm(TA, TB), cm(TB, TC), cm(TC, TA)]
					}),
					aA: mark(TA, TB, TC, { tone: 'muted', label: '50°' }),
					aB: mark(TB, TC, TA, { tone: 'muted', label: '60°' }),
					aC: mark(TC, TA, TB, { tone: 'muted', label: '70°' }),
					copy: copy(1),
					q: text(G[0] + 400, G[1], '?', { size: 36, tone: 'unknown' }),
					send: text(400, 40, 'Send as few facts as possible.', { size: 22 })
				}
			}
		},
		{
			short: 'Congruent',
			chapter: 'explore',
			title: 'What "congruent" means',
			body: [
				'Two shapes are <b>congruent</b> if one can be moved to fit <b>exactly</b> on the other. You may slide it, turn it, or flip it over. You may not stretch or shrink it.',
				'We write $\\triangle ABC \\cong \\triangle PQR$. The order of the letters tells you which corners match: A with P, B with Q, C with R.'
			],
			changes: ['− the phone setup', '+ two congruent triangles fitting together'],
			metrics: { given: '?', count: '?' },
			scene: {
				entities: {
					abc: polygon([...TA, ...TB, ...TC], {
						tone: 'blue',
						fill: 0.15,
						cornerLabels: ['A', 'B', 'C']
					}),
					copy: copy(0),
					vA: dot(...TA, { r: 8, tone: 'error' }),
					vB: dot(...TB, { r: 8, tone: 'blue' }),
					vC: dot(...TC, { r: 8, tone: 'given' }),
					eq: text(600, 170, '$\\triangle ABC \\cong \\triangle PQR$', { size: 28 }),
					pairs: text(600, 240, 'A ↔ P,  B ↔ Q,  C ↔ R', { size: 20, bold: false })
				}
			}
		},
		{
			short: 'SSS',
			chapter: 'explore',
			title: 'SSS: three sides are enough',
			body: [
				"Lay the 7 cm stick down. The 5 cm stick must reach from A, so its end is somewhere on a circle around A. The 6 cm stick's end is on a circle around B.",
				'The two circles cross in only one place above the base. (The crossing below gives the same triangle, flipped over.) So <b>three sides fix the triangle</b>. This test is called <b>SSS</b>: side, side, side.'
			],
			changes: ['+ three sticks', '+ two circles crossing at C'],
			metrics: { given: 'S, S, S', count: 1 },
			scene: {
				entities: (() => {
					const A: Pt = [220, 240];
					const B: Pt = [500, 240];
					const C = apexSides(A, B, 5 * CM, 6 * CM);
					const C2: Pt = [C[0], 2 * A[1] - C[1]];
					return {
						ghost: polygon([...A, ...B, ...C2], { tone: 'muted', fill: 0.08, dashed: true }),
						cA: arc(A[0], A[1], 5 * CM, -63, 63, { dashed: true, tone: 'blue' }),
						cB: arc(B[0], B[1], 6 * CM, 132, 228, { dashed: true, tone: 'teal' }),
						ab: segment(...A, ...B, { width: 4, label: '7 cm' }),
						ac: segment(...A, ...C, { width: 4, tone: 'blue', label: '5 cm' }),
						bc: segment(...C, ...B, { width: 4, tone: 'teal', label: '6 cm' }),
						A: dot(...A, { r: 6, tone: 'ink', label: 'A', labelPos: 'below' }),
						B: dot(...B, { r: 6, tone: 'ink', label: 'B', labelPos: 'below' }),
						C: dot(...C, { r: 7, tone: 'result', label: 'C' }),
						C2: dot(...C2, { r: 6, tone: 'muted' }),
						C2L: text(C2[0] + 26, C2[1], 'C′', { size: 17, tone: 'muted' })
					};
				})()
			}
		},
		{
			short: 'SAS',
			chapter: 'explore',
			title: 'SAS: two sides and the angle between',
			body: [
				'Now send two sides, 5 cm and 7 cm, joined by a hinge. Swing the hinge and you get many triangles. But fix the angle <b>between</b> the two sides, say 40°, and the third side has only one length that can close it.',
				'This test is <b>SAS</b>: side, angle, side. The angle must be the one <b>included</b> between the two sides.'
			],
			changes: ['~ sticks become two sides with a hinge'],
			metrics: { given: 'S, A, S', count: 1 },
			interact: {
				kind: 'slider',
				controls: [{ key: 'h', label: 'Hinge angle', min: 10, max: 170, step: 1, value: 40 }]
			},
			scene: { entities: {} },
			live: (v) => {
				const h = Number(v.h);
				const A: Pt = [240, 330];
				const B: Pt = [520, 330];
				const C = at(A, h, 5 * CM);
				return {
					scene: {
						entities: {
							tri: polygon([...A, ...B, ...C], { tone: 'blue', fill: 0.1, width: 0 }),
							cb: segment(...C, ...B, { dashed: true, tone: 'accent' }),
							ab: segment(...B, ...A, { width: 4, label: '7 cm' }),
							ac: segment(...A, ...C, { width: 4, tone: 'blue', label: '5 cm' }),
							aA: angle(A[0], A[1], 0, h, { r: 40, label: `${h}°` }),
							A: dot(...A, { r: 7, tone: 'ink' }),
							AL: text(A[0] - 20, A[1] + 20, 'A', { size: 17 }),
							B: dot(...B, { r: 6, tone: 'ink' }),
							BL: text(B[0] + 20, B[1] + 20, 'B', { size: 17 }),
							C: dot(...C, { r: 6, tone: 'ink', label: 'C' })
						}
					},
					metrics: { given: 'S, A, S', count: h === 40 ? 1 : 'many' }
				};
			}
		},
		{
			short: 'ASA',
			chapter: 'explore',
			title: 'ASA: two angles and the side between',
			body: [
				'Send one side, 6 cm, and the angles at both its ends: 50° and 60°. Draw a ray from each end at those angles. Two straight rays can only cross once. So C is fixed.',
				'This test is <b>ASA</b>: angle, side, angle. If the side is not between the two angles, it still works: the 180° rule tells you the third angle, so you can turn it into ASA. That version is called <b>AAS</b>.'
			],
			changes: ['~ base becomes 6 cm', '+ two rays crossing at C'],
			metrics: { given: 'A, S, A', count: 1 },
			scene: {
				entities: (() => {
					const A: Pt = [280, 330];
					const B: Pt = [520, 330];
					const C = apex(A, B, 50, 60);
					return {
						tri: polygon([...A, ...B, ...C], { tone: 'blue', fill: 0.12, width: 0 }),
						rA: ray(A[0], A[1], 50, 300, { tone: 'blue' }),
						rB: ray(B[0], B[1], 120, 300, { tone: 'teal' }),
						ab: segment(...B, ...A, { width: 4, label: '6 cm' }),
						aA: angle(A[0], A[1], 0, 50, { r: 40, label: '50°', tone: 'blue' }),
						aB: angle(B[0], B[1], 120, 180, { r: 40, label: '60°', tone: 'teal' }),
						A: dot(...A, { r: 6, tone: 'ink', label: 'A', labelPos: 'below' }),
						B: dot(...B, { r: 6, tone: 'ink', label: 'B', labelPos: 'below' }),
						C: dot(C[0], C[1], { r: 8, tone: 'result', label: 'C' })
					};
				})()
			}
		},
		{
			short: 'RHS',
			chapter: 'explore',
			title: 'RHS: right angle, hypotenuse, side',
			body: [
				'In a right triangle, the side opposite the right angle is the longest. It is called the <b>hypotenuse</b>.',
				'Send the right angle, the hypotenuse (10 cm) and one other side (6 cm). The hypotenuse must reach from C to the bottom line. It lands at A, or at a mirror point on the left of B that gives the same triangle flipped over. The triangle is fixed. This test is <b>RHS</b>: right angle, hypotenuse, side.'
			],
			changes: ['− the ASA setup', '+ right-angle construction'],
			metrics: { given: 'R, H, S', count: 1 },
			scene: {
				entities: (() => {
					const B: Pt = [400, 380];
					const C: Pt = [400, 380 - 6 * CM];
					const dx = Math.sqrt((10 * CM) ** 2 - (6 * CM) ** 2);
					const A: Pt = [B[0] + dx, B[1]];
					const A2: Pt = [B[0] - dx, B[1]];
					const toA = dir(C, A);
					const toA2 = dir(C, A2);
					return {
						ghost: polygon([...A2, ...B, ...C], { tone: 'muted', fill: 0.06, dashed: true }),
						tri: polygon([...B, ...A, ...C], { tone: 'blue', fill: 0.12, width: 0 }),
						base: segment(30, B[1], 770, B[1], { arrow: 'both' }),
						swing1: arc(C[0], C[1], 10 * CM, toA - 8, toA + 8, { dashed: true, tone: 'teal' }),
						swing2: arc(C[0], C[1], 10 * CM, toA2 - 8, toA2 + 8, { dashed: true, tone: 'teal' }),
						bc: segment(...B, ...C, { width: 4, label: '6 cm' }),
						ca: segment(...C, ...A, { width: 5, tone: 'accent', label: 'hypotenuse' }),
						sq: angle(B[0], B[1], 0, 90, { r: 30, tone: 'ink' }),
						B: dot(...B, { r: 6, tone: 'ink' }),
						BL: text(B[0], B[1] + 24, 'B', { size: 17 }),
						C: dot(...C, { r: 6, tone: 'ink', label: 'C' }),
						A: dot(...A, { r: 7, tone: 'result' }),
						AL: text(A[0], A[1] + 24, 'A', { size: 17 }),
						A2: dot(...A2, { r: 6, tone: 'muted' }),
						A2L: text(A2[0], A2[1] + 24, 'mirror point', { size: 15, tone: 'muted', bold: false })
					};
				})()
			}
		},
		{
			short: 'Three angles?',
			chapter: 'predict',
			title: 'Are three equal angles enough?',
			body: [
				'Suppose you send all three angles: 50°, 60° and 70°. Is that enough for your friend to make an exact copy?'
			],
			callout: {
				kind: 'warn',
				text: 'AAA is not a congruence test. Same angles give the same shape, but the size can be anything. (Shapes like that are called similar. They get their own lesson.)'
			},
			changes: ['+ small triangle with three angles labelled'],
			metrics: { given: 'A, A, A', count: '?' },
			predict: {
				question: 'Three angles only. How many different triangles fit?',
				choices: [
					{ text: 'exactly one', hint: 'Try drawing the same angles on a longer base.' },
					{ text: 'many different sizes', correct: true }
				]
			},
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'base', label: 'Big triangle base (cm)', min: 4, max: 9, step: 0.5, value: 9 }
				]
			},
			scene: { entities: {} },
			live: ({ revealed, base }) => {
				const angles = (id: string, L: Pt, b: number, r: number): Entities => {
					const R: Pt = [L[0] + b, L[1]];
					const T = apex(L, R, 50, 60);
					return {
						[id]: polygon([...L, ...R, ...T], {
							tone: 'teal',
							fill: 0.15,
							sideLabels: [`${b / CM} cm`, '', '']
						}),
						[`${id}a`]: mark(L, R, T, { r, label: '50°' }),
						[`${id}b`]: mark(R, T, L, { r, label: '60°' }),
						[`${id}c`]: mark(T, L, R, { r, label: '70°' })
					};
				};
				return {
					scene: {
						entities: {
							...angles('small', [60, 360], 4 * CM, 26),
							// After the answer, the slider scales the big copy smoothly.
							...(revealed ? angles('big', [320, 360], Number(base) * CM, 40) : {})
						}
					},
					metrics: { given: 'A, A, A', count: revealed ? 'many' : '?' }
				};
			}
		},
		{
			short: 'Swinging side',
			chapter: 'insight',
			title: 'Why SSA fails',
			body: [
				'Now send two sides and an angle that is <b>not</b> between them: AB = 8 cm, angle A = 30°, and BC = 5 cm.',
				'BC can swing from B like a pendulum. It touches the bottom ray in <b>two</b> places, so two different triangles fit. A thin one and a wide one. That is why <b>SSA is not a test</b>.'
			],
			callout: {
				kind: 'warn',
				text: 'Only SSS, SAS, ASA (or AAS) and RHS prove two triangles congruent. AAA and SSA do not. RHS is the one special case where side-side-angle works: with a right angle, the two landing places are mirror images, so they give the same triangle.'
			},
			changes: ['+ SSA construction with two possible points'],
			metrics: { given: 'S, S, A', count: 2 },
			interact: {
				kind: 'toggle',
				key: 'which',
				label: 'Triangle',
				value: 'c1',
				options: [
					{ value: 'c1', label: 'ABC₁' },
					{ value: 'c2', label: 'ABC₂' }
				]
			},
			scene: { entities: {} },
			live: (v) => {
				const C = String(v.which) === 'c2' ? SC2 : SC1;
				return {
					scene: {
						entities: {
							swing: circle(SB[0], SB[1], 5 * CM, { dashed: true, tone: 'muted' }),
							tri: polygon([...SA, ...SB, ...C], { tone: 'teal', fill: 0.2, width: 0 }),
							base: ray(SA[0], SA[1], 0, 610),
							ab: segment(...SA, ...SB, { width: 4, label: 'AB = 8 cm' }),
							bc: segment(...SB, ...C, { width: 4, tone: 'accent', label: 'BC = 5 cm' }),
							aA: angle(SA[0], SA[1], 0, 30, { r: 50, label: '30°' }),
							A: dot(...SA, { r: 6, tone: 'ink', label: 'A', labelPos: 'below' }),
							B: dot(...SB, { r: 6, tone: 'ink', label: 'B' }),
							C1: dot(...SC1, { r: 7, tone: 'result', label: 'C₁', labelPos: 'below' }),
							C2: dot(...SC2, { r: 7, tone: 'result', label: 'C₂', labelPos: 'below' })
						}
					}
				};
			}
		},
		{
			short: 'Using a test',
			chapter: 'prove',
			title: 'Why isosceles base angles are equal',
			body: [
				'In the last lesson you folded an isosceles triangle and saw its base angles match. Now prove it.',
				'Join the top A to the middle M of the base. The left half and right half have three equal sides: AB = AC, BM = CM, and AM is shared. By <b>SSS</b> they are congruent. Matching angles of congruent triangles are equal, so <b>∠B = ∠C</b>.'
			],
			changes: ['− SSA construction', '+ isosceles triangle split into two halves'],
			metrics: { given: 'S, S, S', count: 1 },
			scene: {
				entities: (() => {
					const A: Pt = [220, 130];
					const B: Pt = [80, 400];
					const C: Pt = [360, 400];
					const M: Pt = [220, 400];
					return {
						abm: polygon([...A, ...B, ...M], {
							tone: 'blue',
							fill: 0.25,
							ticks: [1, 2, 0],
							cornerLabels: ['A', 'B', 'M']
						}),
						acm: polygon([...A, ...C, ...M], {
							tone: 'teal',
							fill: 0.25,
							ticks: [1, 2, 0],
							cornerLabels: ['', 'C', '']
						}),
						am: segment(...A, ...M, { width: 3 }),
						aB: mark(B, C, A, { tone: 'accent' }),
						aC: mark(C, A, B, { tone: 'accent' }),
						M: dot(...M, { r: 5, tone: 'ink' }),
						work: panel(
							420,
							120,
							350,
							[
								'AB = AC (given)',
								'BM = CM (M is the middle)',
								'AM = AM (shared)',
								'so △ABM ≅ △ACM (SSS)',
								'so ∠B = ∠C'
							],
							{ highlight: 4 }
						)
					};
				})()
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Congruent means same shape and same size: one fits exactly on the other.</li><li>SSS: three sides. SAS: two sides and the angle between them.</li><li>ASA: two angles and the side between (AAS also works). RHS: right angle, hypotenuse, side.</li><li>AAA fixes the shape but not the size. SSA can give two triangles.</li><li>Matching parts of congruent triangles are equal.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: what if two triangles have the same angles but different sizes? They are similar, and their sides grow in step.'
			},
			changes: ['+ summary cards'],
			metrics: { given: '—', count: '—' },
			scene: {
				entities: {
					...card('k1', 30, 25, 'SSS', true, 117),
					...card('k2', 285, 25, 'SAS', true, 117),
					...card('k3', 540, 25, 'ASA / AAS', true, 117),
					...card('k4', 30, 240, 'RHS', true, 332),
					...card('k5', 285, 240, 'AAA', false, 268),
					...card('k6', 540, 240, 'SSA', false, 268),
					aaa1: tri([305, 400], 60),
					aaa2: tri([385, 400], 110),
					...(() => {
						const A: Pt = [560, 400];
						const B = at(A, 30, 90);
						const dx = Math.sqrt(55 ** 2 - (A[1] - B[1]) ** 2);
						return {
							ssaC: circle(B[0], B[1], 55, { dashed: true, tone: 'muted' }),
							ssaR: segment(A[0], A[1], 760, A[1], { width: 2 }),
							ssa1: polygon([...A, ...B, B[0] - dx, A[1]], { tone: 'teal', fill: 0.3 }),
							ssa2: polygon([...A, ...B, B[0] + dx, A[1]], {
								tone: 'blue',
								fill: 0.1,
								dashed: true
							})
						};
					})()
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'Triangles ABC and DEF have AB = DE = 5 cm, BC = EF = 7 cm and angle B = angle E = 40°. Which test shows they are congruent?',
			choices: [
				{ text: 'SSA' },
				{ text: 'ASA' },
				{ text: 'SAS', correct: true },
				{ text: 'They might not be congruent' }
			],
			explain: 'The equal angle B sits between the two equal sides AB and BC, so this is SAS.'
		},
		{
			kind: 'choice',
			question:
				'Two right-angled triangles both have a hypotenuse of 13 cm and one other side of 5 cm. Are they congruent?',
			choices: [
				{ text: 'No, you also need an angle' },
				{ text: 'Yes, by RHS', correct: true },
				{ text: 'Only if the third sides are measured too' }
			],
			explain:
				'Right angle, hypotenuse and one side is the RHS test. Pythagoras even forces the third side to be 12 cm in both.'
		}
	]
};

export default lesson;
