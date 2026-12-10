import type { Entity } from '@dfs/engine';
import {
	angle,
	grid,
	panel,
	polygon,
	rect,
	segment,
	text,
	type AngleEntity
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/06-geometry-and-measurement/07-pythagoras-theorem.md
 * The four proof triangles keep the ids t0…t3. In step 6 they slide (tx/ty)
 * from the first big square into the second, so the rearrangement animates;
 * faint copies g0…g3 stay behind in the first square.
 */

type Entities = Record<string, Entity>;
type Pt = [number, number];

const fmt = (v: number) => (Number.isInteger(v) ? String(v) : v.toFixed(2));
const deg = (rad: number) => (rad * 180) / Math.PI;
/** Direction from p to q in degrees, counter-clockwise as on paper (screen y grows down). */
const dir = (p: Pt, q: Pt) => deg(Math.atan2(p[1] - q[1], q[0] - p[0]));

/** A 90° marker at corner v between the directions to p and q. */
function rightMark(v: Pt, p: Pt, q: Pt, o: Partial<AngleEntity> = {}) {
	const d1 = dir(v, p);
	const d2 = dir(v, q);
	const sweep = (((d2 - d1) % 360) + 360) % 360;
	return sweep <= 180 ? angle(v[0], v[1], d1, d2, o) : angle(v[0], v[1], d2, d1, o);
}

/*
 * Steps 2–4: the right triangle with the right angle at Q, legs along the
 * grid, and squares built outward on every side. 30 px per unit for 3-4-5,
 * 15 px per unit for 6-8-10, so both pictures have the same size.
 */
const P: Pt = [200, 270];
const Q: Pt = [320, 270];
const R: Pt = [320, 180];
const TILT = deg(Math.atan2(90, 120)); // 36.87°, the hypotenuse's slope

const triangle = (o: Record<string, unknown> = {}) =>
	polygon([...P, ...Q, ...R], { tone: 'given', fill: 0.35, ...o });

/** Squares on all three sides, cut into unit cells of `cell` px. */
function sideSquares(
	cell: number,
	labels: [string, string, string],
	cTone: 'result' | 'muted' = 'result'
): Entities {
	const nb = 120 / cell;
	const na = 90 / cell;
	const nc = 150 / cell;
	return {
		sqB: grid(P[0], P[1], nb, nb, { cell, shaded: nb * nb, tone: 'given' }),
		sqA: grid(Q[0], R[1], na, na, { cell, shaded: na * na, tone: 'blue' }),
		sqC: grid(P[0], P[1] - 150, nc, nc, {
			cell,
			shaded: nc * nc,
			tone: cTone,
			turn: TILT,
			origin: P
		}),
		tri: triangle({ fill: 0.6 }),
		ra: rightMark(Q, P, R, { r: 22 }),
		lB: text(260, 330, labels[1], { size: 18 }),
		lA: text(365, 225, labels[0], { size: 18 }),
		lC: text(215, 165, labels[2], { size: 20, tone: cTone === 'result' ? 'ink' : 'unknown' })
	};
}

/*
 * The two proof squares. Big square of side S at (x0, y0), legs A, B in px.
 * 'tilted': four triangles in the corners leave the tilted c² gap.
 * The 'split' arrangement is the same triangles slid by (tx, ty).
 */
interface Arr {
	x0: number;
	y0: number;
	S: number;
	A: number;
	B: number;
}

/** The four triangles in the corners of a big square (the first arrangement). */
function cornerTriangles({ x0, y0, S, A, B }: Arr): number[][] {
	const x1 = x0 + S;
	const y1 = y0 + S;
	return [
		[x0, y0, x0 + A, y0, x0, y0 + B], // top-left: a across, b down
		[x1, y0, x1 - B, y0, x1, y0 + A], // top-right: b across, a down
		[x1, y1, x1 - A, y1, x1, y1 - B], // bottom-right: a across, b up
		[x0, y1, x0 + B, y1, x0, y1 - A] // bottom-left: b across, a up
	];
}

/** Slides that move each corner triangle into the second square (side S at x0 + dx). */
function slides({ S, A }: Arr, dx: number): Pt[] {
	return [
		[dx, A], // top-left → left rectangle, top half
		[dx, 0], // top-right → top-right rectangle, upper half
		[dx - S + A, 0], // bottom-right → left rectangle, lower half
		[dx + A, A - S] // bottom-left → top-right rectangle, lower half
	];
}

/** Letters a then b along the top and left edges of a big square. */
function edgeLetters(id: string, { x0, y0, S, A }: Arr, size = 16): Entities {
	return {
		[`${id}ta`]: text(x0 + A / 2, y0 - 14, '$a$', { size }),
		[`${id}tb`]: text(x0 + (A + S) / 2, y0 - 14, '$b$', { size }),
		[`${id}la`]: text(x0 - 14, y0 + A / 2, '$a$', { size }),
		[`${id}lb`]: text(x0 - 14, y0 + (A + S) / 2, '$b$', { size })
	};
}

/** The tilted c² gap of the first arrangement, with its four right angles. */
function tiltedGap(id: string, { x0, y0, S, A }: Arr, marks: boolean, size = 22): Entities {
	const T: Pt = [x0 + A, y0];
	const Rt: Pt = [x0 + S, y0 + A];
	const Bt: Pt = [x0 + S - A, y0 + S];
	const L: Pt = [x0, y0 + S - A];
	const out: Entities = {
		[id]: polygon([...T, ...Rt, ...Bt, ...L], { tone: 'result', fill: 0.3, width: 0 }),
		[`${id}l`]: text(x0 + S / 2, y0 + S / 2, '$c^2$', { size })
	};
	if (marks) {
		const c = [T, Rt, Bt, L];
		c.forEach((v, i) => {
			out[`${id}m${i}`] = rightMark(v, c[(i + 3) % 4]!, c[(i + 1) % 4]!, {
				r: 22,
				tone: 'result',
				label: i === 0 ? '90°' : undefined
			});
		});
	}
	return out;
}

/** The a² and b² gaps of the second arrangement. */
function splitGaps(id: string, { x0, y0, S, A }: Arr, size = 22): Entities {
	return {
		[`${id}a`]: rect(x0, y0, A, A, { tone: 'blue', fill: 0.35, width: 0 }),
		[`${id}b`]: rect(x0 + A, y0 + A, S - A, S - A, { tone: 'result', fill: 0.3, width: 0 }),
		[`${id}al`]: text(x0 + A / 2, y0 + A / 2, '$a^2$', { size }),
		[`${id}bl`]: text(x0 + (A + S) / 2, y0 + (A + S) / 2, '$b^2$', { size })
	};
}

/** Main proof layout: big squares of side 252 at y 44, side by side. */
const BIG = 252;
const LEFT = { x0: 60, y0: 44 };
const RIGHT_DX = 428; // second square at x 488
const proof = (a: number, b = 4): Arr => {
	const u = BIG / (a + b);
	return { ...LEFT, S: BIG, A: a * u, B: b * u };
};

/** Both arrangements: ghosts and c² gap on the left, triangles slid into the right. */
function bothSquares(a: number): Entities {
	const L = proof(a);
	const Rr: Arr = { ...L, x0: L.x0 + RIGHT_DX };
	const tris = cornerTriangles(L);
	const moves = slides(L, RIGHT_DX);
	const out: Entities = {
		big1: rect(L.x0, L.y0, BIG, BIG, { fill: 0, tone: 'ink' }),
		big2: rect(Rr.x0, Rr.y0, BIG, BIG, { fill: 0, tone: 'ink' }),
		...tiltedGap('gap1', L, false),
		...splitGaps('gap2', Rr),
		...edgeLetters('e1', L),
		...edgeLetters('e2', Rr)
	};
	tris.forEach((pts, i) => {
		out[`g${i}`] = polygon(pts, { tone: 'given', fill: 0.5, alpha: 0.35 });
	});
	tris.forEach((pts, i) => {
		const [tx, ty] = moves[i]!;
		out[`t${i}`] = polygon(pts, { tone: 'given', fill: 0.5, tx, ty });
	});
	return out;
}

/** Steps 1 and 7: the park, a rectangle with its diagonal shortcut. */
function park(x: number, y: number, solved: boolean): Entities {
	const w = 320;
	const h = 240;
	return {
		park: rect(x, y, w, h, {
			tone: 'result',
			fill: 0.15,
			sideLabels: solved ? ['', '30 m', '40 m', ''] : ['', '30 m', '', '']
		}),
		walk1: segment(x, y + h, x + w, y + h, { dashed: true, tone: 'accent', width: 4 }),
		walk2: segment(x + w, y + h, x + w, y, { dashed: true, tone: 'accent', width: 4 }),
		cut: segment(x, y + h, x + w, y, {
			tone: solved ? 'result' : 'unknown',
			width: 4,
			label: solved ? '50 m' : undefined
		})
	};
}

/** Step 9: legs of 3 and 4 (40 px per unit) hinged at H, opened to `t` degrees. */
function hinge(t: number): { entities: Entities; c: number } {
	const H: Pt = [150, 390];
	const u = 40;
	const r = (t * Math.PI) / 180;
	const A: Pt = [H[0] + 3 * u * Math.cos(r), H[1] - 3 * u * Math.sin(r)];
	const B: Pt = [H[0] + 4 * u, H[1]];
	const c = Math.sqrt(25 - 24 * Math.cos(r));
	const right = t === 90;
	// Outward normal of AB (away from the hinge), as long as AB.
	const n: Pt = [B[1] - A[1], -(B[0] - A[0])];
	const sq = [...A, ...B, B[0] + n[0], B[1] + n[1], A[0] + n[0], A[1] + n[1]];
	const mid: Pt = [(A[0] + B[0] + n[0]) / 2, (A[1] + B[1] + n[1]) / 2];
	const c2 = Math.round(c * c * 100) / 100;
	return {
		c,
		entities: {
			sq: polygon(sq, { tone: right ? 'result' : 'muted', fill: right ? 0.4 : 0.15 }),
			sqc: text(mid[0], mid[1] - 14, `$c = ${c.toFixed(2)}$`, { size: 18 }),
			sqa: text(mid[0], mid[1] + 14, `$c^2 = ${fmt(c2)}$`, { size: 18 }),
			legB: segment(H[0], H[1], B[0], B[1], { width: 5, tone: 'given' }),
			legA: segment(H[0], H[1], A[0], A[1], { width: 5, tone: 'blue' }),
			third: segment(A[0], A[1], B[0], B[1], { width: 3, tone: right ? 'result' : 'accent' }),
			hng: angle(H[0], H[1], 0, t, { r: 28, label: `${t}°`, tone: right ? 'result' : 'accent' }),
			nB: text(H[0] + 2 * u, H[1] + 22, '4', { size: 18 }),
			nA: text(
				H[0] + 1.5 * u * Math.cos(r) - 18 * Math.sin(r),
				H[1] - 1.5 * u * Math.sin(r) - 18 * Math.cos(r),
				'3',
				{ size: 18 }
			)
		}
	};
}

const lesson: LessonInput = {
	id: 'pythagoras-theorem',
	title: 'Pythagoras: a rearrangement proof',
	summary:
		'Move four triangles around inside a square and the most famous rule in geometry falls out.',
	minutes: 10,
	level: 'intermediate',
	version: 1,
	requires: ['triangles', 'squares-cubes-and-roots'],
	metrics: [
		{ key: 'a2', label: 'a²' },
		{ key: 'b2', label: 'b²' },
		{ key: 'c2', label: 'c²' },
		{ key: 'c', label: 'c' }
	],
	goals: [
		{ text: 'Name the legs and hypotenuse of a right triangle', step: 2 },
		{ text: 'Prove $a^2 + b^2 = c^2$ by rearranging', step: 6 },
		{ text: 'Find the hypotenuse or a shorter side', step: 8 },
		{ text: 'Use the rule backwards to test for a right angle', step: 9 }
	],
	steps: [
		{
			short: 'The shortcut',
			chapter: 'problem',
			title: 'How much shorter is the shortcut?',
			body: [
				'A park is a rectangle 40 m long and 30 m wide. Walking along two edges to the far corner is 40 + 30 = 70 m.',
				'Lots of people cut straight across. How long is that shortcut, and how much walking does it save?'
			],
			changes: ['+ park with edge path and diagonal shortcut'],
			metrics: { a2: '?', b2: '?', c2: '?', c: '?' },
			scene: {
				entities: {
					...park(240, 140, false),
					walkL: text(400, 405, '40 m + 30 m = 70 m', { size: 18, tone: 'accent' }),
					q: text(385, 240, '?', { size: 32, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Legs and hypotenuse',
			chapter: 'explore',
			title: 'Legs and hypotenuse',
			body: [
				'The shortcut makes a <b>right triangle</b> with the two edges. The two sides that form the right angle are the <b>legs</b>. Call them $a$ and $b$.',
				'The side opposite the right angle is the longest. It is called the <b>hypotenuse</b>, $c$. That is the one we want.'
			],
			changes: ['− park', '+ 3-4-? right triangle on a grid'],
			metrics: { a2: '?', b2: '?', c2: '?', c: '?' },
			scene: {
				entities: {
					cells: grid(P[0], R[1], 3, 4, { cell: 30 }),
					tri: triangle({ sideLabels: ['$b = 4$', '$a = 3$', ''] }),
					ra: rightMark(Q, P, R, { r: 22 }),
					hyp: segment(P[0], P[1], R[0], R[1], { tone: 'unknown', width: 5, label: '$c = ?$' }),
					how: panel(470, 150, 290, ['legs: $a$ and $b$', 'hypotenuse: $c$ (longest)'], {
						title: 'Right triangle'
					})
				}
			}
		},
		{
			short: 'Squares on the sides',
			chapter: 'explore',
			title: 'Build a square on every side',
			body: [
				'Build a square on each side. The square on $a$ has $3 \\times 3 = 9$ small squares. We write this $a^2$, “a squared”. The square on $b$ has $4 \\times 4 = 16$.',
				'The tilted square on the hypotenuse has <b>25</b>. Look: 9 + 16 = 25. The two small squares together match the big one exactly.'
			],
			callout: {
				kind: 'warn',
				text: 'The sides do not add: 3 + 4 = 7, but the hypotenuse is 5. It is the squares that add up.'
			},
			changes: ['+ squares on all three sides with cell counts'],
			metrics: { a2: 9, b2: 16, c2: 25, c: 5 },
			scene: {
				entities: {
					...sideSquares(30, ['$a^2 = 9$', '$b^2 = 16$', '$c^2 = 25$']),
					how: panel(470, 150, 290, ['$a^2 + b^2 = 9 + 16 = 25$', '$c^2 = 25$, so $c = 5$'], {
						title: 'Count the squares'
					})
				}
			}
		},
		{
			short: 'Try another',
			chapter: 'predict',
			title: 'Will it work again?',
			body: [
				'Here the legs are 6 and 8. The squares on them are 36 and 64. If the rule holds, the square on the hypotenuse should be 36 + 64 = 100.',
				'What length of side makes a square of 100?'
			],
			changes: ['~ new triangle with legs 6 and 8'],
			metrics: { a2: 36, b2: 64, c2: '?', c: '?' },
			predict: {
				question: 'How long is the hypotenuse?',
				choices: [
					{ text: '14', hint: 'That is 6 + 8. The squares add, not the sides.' },
					{ text: '10', correct: true },
					{ text: '12', hint: 'Check: is $12 \\times 12$ equal to 100?' }
				]
			},
			scene: {
				entities: {
					...sideSquares(15, ['$a^2 = 36$', '$b^2 = 64$', '?'], 'muted'),
					how: panel(470, 150, 290, ['legs: 6 and 8', '$36 + 64 = 100$', 'hypotenuse: ?'], {
						title: 'Count the squares'
					})
				}
			},
			live: ({ revealed }) =>
				revealed
					? {
							scene: {
								entities: {
									...sideSquares(15, ['$a^2 = 36$', '$b^2 = 64$', '$c^2 = 100$']),
									how: panel(
										470,
										150,
										290,
										['legs: 6 and 8', '$36 + 64 = 100$', 'hypotenuse: $10$'],
										{ title: 'Count the squares', highlight: 2 }
									)
								}
							},
							metrics: { a2: 36, b2: 64, c2: 100, c: 10 }
						}
					: {}
		},
		{
			short: 'First arrangement',
			chapter: 'prove',
			title: 'Four triangles in a big square',
			body: [
				'Take a big square with side $a + b$. Fit four copies of our triangle into its corners. The space left in the middle is a tilted shape with four sides of length $c$.',
				'Is it a square? At each corner, the two small angles of a triangle sit with it on a straight line. Those two angles add to 90°, because the triangle’s angles add to 180°. So each corner is 180° − 90° = 90°. The gap is a square of area $c^2$.'
			],
			changes: ['− squares on the sides', '+ big square with four triangles and a tilted gap'],
			metrics: { a2: 9, b2: 16, c2: '?', c: '?' },
			scene: {
				entities: {
					big1: rect(LEFT.x0, LEFT.y0, BIG, BIG, { fill: 0, tone: 'ink' }),
					...tiltedGap('gap1', proof(3), true),
					...edgeLetters('e1', proof(3)),
					...Object.fromEntries(
						cornerTriangles(proof(3)).map((pts, i) => [
							`t${i}`,
							polygon(pts, { tone: 'given', fill: 0.5, tx: 0, ty: 0 })
						])
					),
					why: panel(
						345,
						110,
						430,
						[
							'corner of tilted square = 180°',
							'− (the two small angles of the triangle)',
							'= 180° − 90° = 90°'
						],
						{ title: 'Why the gap is a square', size: 16 }
					)
				}
			}
		},
		{
			short: 'Second arrangement',
			chapter: 'prove',
			title: 'Same square, same triangles, new gaps',
			body: [
				'Now move the same four triangles inside an identical big square. Pair them into two rectangles. This time the empty space is two squares: one $a \\times a$ and one $b \\times b$.',
				'Both big squares are the same size. Both hold the same four triangles. So the empty space must be the same too: <b>$a^2 + b^2 = c^2$</b>. Nothing in this used 3 or 4, so it is true for <b>every right triangle</b>.'
			],
			callout: {
				kind: 'insight',
				text: 'This is Pythagoras’ theorem. Babylonian clay tablets used it more than 1000 years before Pythagoras, and it appears in old Indian and Chinese texts too. This rearrangement shows why it must be true.'
			},
			changes: ['+ second big square', '~ triangles rearranged into two rectangles'],
			metrics: { a2: 9, b2: 16, c2: 25, c: 5 },
			interact: {
				kind: 'slider',
				controls: [{ key: 'a', label: 'Leg $a$', min: 1, max: 6, value: 3 }]
			},
			scene: { entities: {} },
			live: (v) => {
				const a = Number(v.a);
				const a2 = a * a;
				return {
					scene: {
						entities: {
							...bothSquares(a),
							work: panel(
								60,
								314,
								680,
								[
									'big square − 4 triangles = $c^2$ (left)',
									'big square − 4 triangles = $a^2 + b^2$ (right)',
									`so $a^2 + b^2 = c^2$: here $${a2} + 16 = ${a2 + 16}$`
								],
								{ lineH: 30, size: 17, highlight: 2 }
							)
						}
					},
					metrics: { a2, b2: 16, c2: a2 + 16, c: fmt(Math.round(Math.sqrt(a2 + 16) * 100) / 100) }
				};
			}
		},
		{
			short: 'The park',
			chapter: 'technique',
			title: 'Solving the shortcut',
			body: [
				'The legs are 30 m and 40 m. So $c^2 = 900 + 1600 = 2500$.',
				'Which number times itself is 2500? It is 50, so the shortcut is <b>50 m</b>. Cutting across saves 70 − 50 = 20 m.'
			],
			changes: ['− the two big squares', '+ park with solved diagonal'],
			metrics: { a2: 900, b2: 1600, c2: 2500, c: '50 m' },
			scene: {
				entities: {
					...park(50, 130, true),
					work: panel(
						430,
						120,
						330,
						[
							'$c^2 = 30^2 + 40^2$',
							'$c^2 = 900 + 1600 = 2500$',
							'$c = \\sqrt{2500} = 50$ m',
							'saved: 70 − 50 = 20 m'
						],
						{ highlight: 3 }
					)
				}
			}
		},
		{
			short: 'Finding a shorter side',
			chapter: 'technique',
			title: 'When you know the hypotenuse',
			body: [
				'A 10 m ladder leans on a wall. Its foot is 6 m from the wall. How high does it reach?',
				'The ladder is the hypotenuse, so it is the 10. The big square is the sum of the other two, so take away: $100 - 36 = 64$. The height is $\\sqrt{64} = $ <b>8 m</b>.'
			],
			callout: {
				kind: 'warn',
				text: 'First find the hypotenuse: it is opposite the right angle, and always the longest side. Add the squares to find it. Subtract to find a leg.'
			},
			changes: ['− park', '+ ladder against a wall'],
			metrics: { a2: 64, b2: 36, c2: 100, c: '10 m' },
			scene: {
				entities: {
					ground: segment(80, 390, 380, 390, { width: 4, tone: 'muted' }),
					wall: segment(120, 390, 120, 110, { width: 8, tone: 'muted' }),
					ladder: segment(120, 150, 300, 390, { width: 6, tone: 'accent', label: '10 m' }),
					rw: angle(120, 390, 0, 90, { r: 26 }),
					foot: text(210, 412, '6 m', { size: 18 }),
					up: text(95, 270, '?', { size: 28, tone: 'unknown' }),
					work: panel(430, 150, 320, [
						'$a^2 + 6^2 = 10^2$',
						'$a^2 = 100 - 36 = 64$',
						'$a = \\sqrt{64} = 8$ m'
					])
				}
			}
		},
		{
			short: 'Only at 90°',
			chapter: 'insight',
			title: 'The rule in reverse',
			body: [
				'Open the hinge wider and the third side gets longer. Close it and the side gets shorter. It is exactly 5, making $3^2 + 4^2 = 5^2$, at only one angle: <b>90°</b>.',
				'So the rule works backwards too. If the squares on two sides add to the square on the third, the triangle <b>must</b> have a right angle. Builders use a rope with 3, 4 and 5 equal lengths to make square corners.'
			],
			changes: ['− ladder', '+ hinged 3-4 triangle'],
			metrics: { a2: 9, b2: 16, c2: 25, c: 5 },
			interact: {
				kind: 'slider',
				controls: [{ key: 't', label: 'Hinge angle', min: 30, max: 150, step: 5, value: 90 }]
			},
			scene: { entities: {} },
			live: (v) => {
				const t = Number(v.t);
				const { entities, c } = hinge(t);
				const c2 = Math.round(c * c * 100) / 100;
				return {
					scene: {
						entities: {
							...entities,
							work: panel(
								470,
								130,
								300,
								[
									'$a^2 + b^2 = 9 + 16 = 25$',
									`third side$^2 = ${fmt(c2)}$`,
									t === 90 ? '9 + 16 = 25 ✓' : `$25 \\ne ${fmt(c2)}$`
								],
								{ title: `Hinge at ${t}°`, highlight: t === 90 ? 2 : undefined }
							)
						}
					},
					metrics: { a2: 9, b2: 16, c2: fmt(c2), c: c.toFixed(2) }
				};
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>In a right triangle, $a^2 + b^2 = c^2$, where $c$ is the hypotenuse (opposite the right angle, longest side).</li><li>Proof: the same four triangles in the same big square leave either $c^2$ or $a^2 + b^2$ uncovered.</li><li>To find the hypotenuse: add the squares, then take the square root.</li><li>To find a leg: subtract the squares, then take the square root.</li><li>If $a^2 + b^2 = c^2$, the triangle has a right angle.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: put two points on a grid, and this rule measures the straight distance between them.'
			},
			changes: ['+ summary'],
			metrics: { a2: 9, b2: 16, c2: 25, c: 5 },
			scene: {
				entities: {
					...sideSquares(30, ['$a^2 = 9$', '$b^2 = 16$', '$c^2 = 25$']),
					...(() => {
						const m1: Arr = { x0: 450, y0: 110, S: 140, A: 60, B: 80 };
						const m2: Arr = { ...m1, x0: 620 };
						const out: Entities = {
							mini1: rect(m1.x0, m1.y0, 140, 140, { fill: 0, tone: 'ink' }),
							mini2: rect(m2.x0, m2.y0, 140, 140, { fill: 0, tone: 'ink' }),
							...tiltedGap('mg1', m1, false, 18),
							...splitGaps('mg2', m2, 16)
						};
						cornerTriangles(m1).forEach((pts, i) => {
							out[`m${i}`] = polygon(pts, { tone: 'given', fill: 0.5 });
						});
						const moves = slides(m1, 170);
						cornerTriangles(m1).forEach((pts, i) => {
							const [tx, ty] = moves[i]!;
							out[`n${i}`] = polygon(pts, { tone: 'given', fill: 0.5, tx, ty });
						});
						return out;
					})(),
					rule: text(605, 320, '$a^2 + b^2 = c^2$', { size: 30, tone: 'result' })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'A 13 m ladder leans against a wall. Its foot is 5 m from the wall. How high up the wall does it reach?',
			answer: 12,
			unit: 'm',
			explain:
				'The ladder is the hypotenuse: $13^2 - 5^2 = 169 - 25 = 144$, and $\\sqrt{144} = 12$.'
		},
		{
			kind: 'choice',
			question: 'Which of these triangles has a right angle?',
			choices: [
				{ text: 'sides 4, 5, 6' },
				{ text: 'sides 5, 6, 7' },
				{ text: 'sides 7, 24, 25', correct: true }
			],
			explain:
				'$7^2 + 24^2 = 49 + 576 = 625 = 25^2$. For the others, the two short sides squared do not add to the longest squared.'
		}
	]
};

export default lesson;
