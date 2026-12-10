import type { Entity, Tone } from '@dfs/engine';
import {
	axes,
	matrix,
	matrixGrid,
	orientationAngles,
	orientationArrow,
	panel,
	polygon,
	sx,
	sy,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/09-sequences-vectors-matrices/16-determinants.md
 * The grid `mg` and the image of the unit square `sq` keep their ids, so
 * they tween from one matrix to the next. Shapes riding the grid (circle,
 * triangle, flag) are polygons multiplied by the matrix here; the circle
 * is a 36-gon so it can stretch into an ellipse. The flag is drawn at half
 * size so it stays on the grid under A and A′. Step 8's two-stage
 * animation is shown as all three stages at once on a larger grid.
 */

type Entities = Record<string, Entity>;
type M2 = [number, number, number, number];

/** x −1…6, y −1…5 at 55 px per unit, origin at (160, 370). */
const F: Frame = { x: 105, y: 95, w: 385, h: 330, xmin: -1, xmax: 6, ymin: -1, ymax: 5 };
/** A bigger grid for the two-stage product (areas up to 30). */
const F8: Frame = { x: 90, y: 30, w: 360, h: 396, xmin: -1, xmax: 9, ymin: -1, ymax: 10 };
/** Three small grids for the recap. */
const mini = (x: number): Frame => ({
	x,
	y: 80,
	w: 230,
	h: 230,
	xmin: -1,
	xmax: 5,
	ymin: -1,
	ymax: 5
});

const ID: M2 = [1, 0, 0, 1];
const A: M2 = [3, 1, 1, 2];
const A2: M2 = [1, 3, 2, 1];
const D23: M2 = [2, 0, 0, 3];

const det = ([a, b, c, d]: M2) => a * d - b * c;
const n2 = (v: number) => {
	const r = Math.round(v * 100) / 100;
	return String(r === 0 ? 0 : r).replace('-', '−');
};
const tx = (v: number) => `$${n2(v).replace('−', '-')}$`;
const rows = ([a, b, c, d]: M2) => [
	[tx(a), tx(b)],
	[tx(c), tx(d)]
];

/** Flat points [x0, y0, …] multiplied by the matrix. */
function mapPts([a, b, c, d]: M2, pts: number[]): number[] {
	const out: number[] = [];
	for (let i = 0; i + 1 < pts.length; i += 2) {
		const x = pts[i]!;
		const y = pts[i + 1]!;
		out.push(a * x + b * y, c * x + d * y);
	}
	return out;
}

const SQUARE = [0, 0, 1, 0, 1, 1, 0, 1];
/** The flag from the last lesson, at half size. */
const FLAG = [0, 0, 0.5, 0, 0.5, 1, 1, 1, 1, 1.5, 0, 1.5];
const CIRCLE = Array.from({ length: 36 }, (_, k) => {
	const t = (k * Math.PI) / 18;
	return [2.5 + 0.4 * Math.cos(t), 0.6 + 0.4 * Math.sin(t)];
}).flat();
const TRI = [0.2, 1.2, 0.9, 1.2, 0.2, 1.5];

const plane = (f: Frame, m: M2, id = '', labels = true): Entities => ({
	[`ax${id}`]: axes(f),
	[`mg${id}`]: matrixGrid(f, ...m, {
		original: m !== ID,
		range: 12,
		iLabel: labels ? '$\\mathbf{i}$' : undefined,
		jLabel: labels ? '$\\mathbf{j}$' : undefined
	})
});

const square = (f: Frame, m: M2, tone: Tone = 'given', label?: string, id = 'sq'): Entities => ({
	[id]: polygon(mapPts(m, SQUARE), { frame: f, tone, fill: 0.35, width: 2, label })
});

const showA = (m: M2, name = '$A =$', y = 140): Entities => ({
	mat: matrix(650, y, rows(m), { bracket: 'round', name, cellW: 52, size: 22 })
});

/** The six pieces of the 4 × 3 box outside the parallelogram of A. */
const pieces = (): Entities => {
	const piece = (id: string, pts: number[], tone: Tone, label: string) => ({
		[id]: polygon(pts, { frame: F, tone, fill: 0.35, width: 1.5, label })
	});
	return {
		box: polygon([0, 0, 4, 0, 4, 3, 0, 3], { frame: F, tone: 'ink', dashed: true, width: 2 }),
		...piece('t1', [0, 0, 3, 0, 3, 1], 'given', '1.5'),
		...piece('t2', [1, 3, 4, 3, 1, 2], 'given', '1.5'),
		...piece('t3', [0, 0, 1, 2, 0, 2], 'teal', '1'),
		...piece('t4', [4, 3, 3, 1, 4, 1], 'teal', '1'),
		...piece('r1', [0, 2, 1, 2, 1, 3, 0, 3], 'muted', '1'),
		...piece('r2', [3, 0, 4, 0, 4, 1, 3, 1], 'muted', '1')
	};
};

/** The turning arrow from new i to new j, at the origin. */
function turning(f: Frame, m: M2, r = 34, id = 'turn'): Entities {
	const { a0, a1 } = orientationAngles(...m);
	return { [id]: orientationArrow(sx(f, 0), sy(f, 0), r, a0, a1, { width: 3 }) };
}

const lesson: LessonInput = {
	id: 'determinants',
	title: 'The determinant is an area scale factor',
	summary:
		'One number from a matrix says how much it stretches every area, and whether it flips the plane.',
	minutes: 10,
	level: 'advanced',
	version: 1,
	requires: ['matrices-as-transformations', 'expanding-brackets'],
	metrics: [
		{ key: 'area', label: 'New area' },
		{ key: 'det', label: 'Determinant' },
		{ key: 'flip', label: 'Flipped?' }
	],
	goals: [
		{ text: 'See that a matrix scales every area by the same factor', step: 2 },
		{
			text: 'Derive $\\det\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix} = ad - bc$ from a picture',
			step: 5
		},
		{ text: 'Interpret a negative determinant as a flip', step: 6 },
		{ text: 'Interpret a zero determinant as squashing flat', step: 7 }
	],
	steps: [
		{
			short: 'How big?',
			chapter: 'problem',
			title: 'How big does the square get?',
			body: [
				'The shaded square has area 1. The matrix $A$ moves $\\mathbf{i}$ to $(3, 1)$ and $\\mathbf{j}$ to $(1, 2)$, its two columns.',
				'The square becomes a slanted shape. What is its <b>area</b> now?'
			],
			changes: ['+ axes', '+ unit square with i, j', '+ matrix A', '+ question'],
			metrics: { area: '?', det: '?', flip: '?' },
			scene: {
				entities: {
					...plane(F, ID),
					...square(F, ID, 'given', 'area 1'),
					...showA(A),
					q: text(640, 240, 'new area = ?', { size: 24, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Stretch 2 and 3',
			chapter: 'explore',
			title: 'Stretch 2 one way, 3 the other',
			body: [
				'Try $\\begin{pmatrix} 2 & 0 \\\\ 0 & 3 \\end{pmatrix}$ first. $\\mathbf{i}$ becomes 2 long, $\\mathbf{j}$ becomes 3 long, and the square becomes a $2 \\times 3$ rectangle: area <b>6</b>.',
				'Every grid square changes in exactly the same way, so <b>every</b> shape’s area is multiplied by 6, whatever its shape.'
			],
			changes: ['~ grid → diag(2, 3)', '+ 2 × 3 rectangle', '+ circle and triangle stretched'],
			metrics: { area: 6, det: '?', flip: 'no' },
			scene: {
				entities: {
					...plane(F, D23),
					...square(F, D23, 'given', 'area 6'),
					circ: polygon(mapPts(D23, CIRCLE), { frame: F, tone: 'blue', fill: 0.3, width: 2 }),
					cl: text(sx(F, 5), sy(F, 3.4), 'area × 6', { size: 15, tone: 'blue' }),
					tri: polygon(mapPts(D23, TRI), { frame: F, tone: 'accent', fill: 0.3, width: 2 }),
					tl: text(sx(F, 3), sy(F, 4.2), 'area × 6', { size: 15, tone: 'accent' }),
					...showA(D23, '')
				}
			}
		},
		{
			short: 'Name it',
			chapter: 'insight',
			title: 'The determinant',
			body: [
				'The number that says how much a matrix multiplies areas is its <b>determinant</b>, written $\\det A$ or $|A|$. For $\\begin{pmatrix} 2 & 0 \\\\ 0 & 3 \\end{pmatrix}$ it is 6.',
				'Since the unit square has area 1, the determinant is the area of the shape the unit square becomes, its <b>image</b>.'
			],
			changes: ['− circle and triangle', '+ det label'],
			metrics: { area: 6, det: 6, flip: 'no' },
			scene: {
				entities: {
					...plane(F, D23),
					...square(F, D23, 'given', 'area 6'),
					dl: text(640, 160, '$\\det\\begin{pmatrix} 2 & 0 \\\\ 0 & 3 \\end{pmatrix} = 6$', {
						size: 24
					})
				}
			}
		},
		{
			short: 'Back to A',
			chapter: 'predict',
			title: 'Back to $A$',
			body: [
				'The square has become a <b>parallelogram</b> with sides $(3, 1)$ and $(1, 2)$. Guess its area.'
			],
			changes: ['~ grid → A', '+ parallelogram'],
			metrics: { area: '?', det: '?', flip: 'no' },
			predict: {
				question: 'The parallelogram’s area is…',
				choices: [
					{ text: '5', correct: true },
					{
						text: '6',
						hint: 'That is 3 × 2, the diagonal entries. The slant takes some area away.'
					},
					{ text: '7', hint: 'That adds 1 × 1 instead of taking it away.' },
					{
						text: '12',
						hint: 'That is the whole 4 × 3 box around it. Some of the box is outside the parallelogram.'
					}
				]
			},
			scene: {
				entities: {
					...plane(F, A),
					...square(F, A, 'given', 'area = ?'),
					...showA(A)
				}
			},
			live: ({ revealed }) =>
				revealed
					? {
							scene: {
								entities: {
									...plane(F, A),
									...square(F, A, 'result', 'area = 5'),
									...showA(A)
								}
							},
							metrics: { area: 5, det: '?', flip: 'no' }
						}
					: {}
		},
		{
			short: 'Why ad − bc',
			chapter: 'derive',
			title: 'A box minus the corners',
			body: [
				'Draw a box around the parallelogram: $4 \\times 3 = 12$. Cut away the pieces outside it: two triangles of 1.5, two triangles of 1 and two small rectangles of 1. What is left is $12 - 5 - 2 = $ <b>5</b>.',
				'With columns $\\begin{pmatrix} a \\\\ c \\end{pmatrix}$ and $\\begin{pmatrix} b \\\\ d \\end{pmatrix}$, the box is $(a + b)(c + d)$, the triangles total $ac + bd$, and the rectangles $2bc$. Everything else cancels, leaving <b>$\\det\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix} = ad - bc$</b>. Check: $3 \\times 2 - 1 \\times 1 = 5$ ✓.'
			],
			changes: ['+ bounding box', '+ six shaded corner pieces', '+ panel'],
			metrics: { area: 5, det: 5, flip: 'no' },
			scene: {
				entities: {
					...plane(F, A, '', false),
					...square(F, A, 'result', '5'),
					...pieces(),
					calc: panel(
						500,
						60,
						280,
						[
							'box: $4 \\times 3 = 12$',
							'minus triangles:',
							'$\\quad 1.5 + 1.5 + 1 + 1 = 5$',
							'minus rectangles: $1 + 1 = 2$',
							'area $= 12 - 5 - 2 = 5$',
							'$(a + b)(c + d) - ac - bd - 2bc$',
							'$= ad - bc$'
						],
						{ size: 15, lineH: 34, highlight: 4 }
					)
				}
			}
		},
		{
			short: 'Negative',
			chapter: 'insight',
			title: 'A minus sign means the plane flipped',
			body: [
				'Swap the columns: $\\mathbf{i}$ now lands on $(1, 2)$ and $\\mathbf{j}$ on $(3, 1)$. The parallelogram is the same shape with area 5, but $ad - bc = 1 - 6 = -5$.',
				'Normally, turning from $\\mathbf{i}$ to $\\mathbf{j}$ goes anticlockwise. Here, from new $\\mathbf{i}$ to new $\\mathbf{j}$ goes <b>clockwise</b>: the plane has been <b>flipped over</b>, like a page turned face down. Look at the flag: it is a mirror image.'
			],
			callout: {
				kind: 'warn',
				text: 'A negative determinant is not a negative area. The area is multiplied by $|\\det A|$ (here 5); the minus sign only says "flipped". A reflection like $\\begin{pmatrix} 1 & 0 \\\\ 0 & -1 \\end{pmatrix}$ has determinant −1: same size, mirror image.'
			},
			changes: ['− bounding box and pieces', '+ toggle A / A′', '+ turning arrow', '+ flag'],
			metrics: { area: 5, det: '−5', flip: 'yes' },
			interact: {
				kind: 'toggle',
				key: 'm',
				label: 'Matrix',
				value: 'A2',
				options: [
					{ value: 'A', label: '$A$' },
					{ value: 'A2', label: "$A'$" }
				]
			},
			scene: { entities: {} },
			live: (v) => {
				const swap = String(v.m) !== 'A';
				const m = swap ? A2 : A;
				return {
					scene: {
						entities: {
							...plane(F, m),
							...square(F, m, 'given'),
							flag: polygon(mapPts(m, FLAG), { frame: F, tone: 'blue', fill: 0.4, width: 2.5 }),
							...turning(F, m),
							...showA(m, swap ? "$A' =$" : '$A =$'),
							calc: panel(
								500,
								230,
								280,
								[
									swap
										? "$\\det A' = 1 \\times 1 - 3 \\times 2 = -5$"
										: '$\\det A = 3 \\times 2 - 1 \\times 1 = 5$',
									swap ? 'i → j turns clockwise: flipped' : 'i → j turns anticlockwise'
								],
								{ size: 16 }
							)
						}
					},
					metrics: { area: 5, det: swap ? '−5' : 5, flip: swap ? 'yes' : 'no' }
				};
			}
		},
		{
			short: 'Zero',
			chapter: 'insight',
			title: 'Squashed flat',
			body: [
				'Slide the second column until it points the same way as the first: $(4, 2)$ is exactly twice $(2, 1)$. The parallelogram gets thinner and thinner until it is a <b>flat line</b> with no area.',
				'So $\\det\\begin{pmatrix} 2 & 4 \\\\ 1 & 2 \\end{pmatrix} = 2 \\times 2 - 4 \\times 1 = 0$. The whole plane is squashed onto one line, and many different points land on the same spot.'
			],
			changes: [
				'− toggle and flag',
				'+ slider morphing the second column',
				'~ parallelogram collapses'
			],
			metrics: { area: 0, det: 0, flip: '—' },
			interact: {
				kind: 'slider',
				controls: [{ key: 't', label: 't', min: 0, max: 1, step: 0.05, value: 0 }]
			},
			scene: { entities: {} },
			live: (v) => {
				const t = Number(v.t);
				const m: M2 = [2, 1 + 3 * t, 1, 2];
				const d = det(m);
				const flat = Math.abs(d) < 1e-9;
				return {
					scene: {
						entities: {
							...plane(F, m),
							...square(F, m, flat ? 'error' : 'given'),
							...showA(m, ''),
							calc: panel(
								500,
								230,
								280,
								[`$\\det = 2 \\times 2 - ${n2(1 + 3 * t)} \\times 1 = ${n2(d)}$`],
								{
									size: 17
								}
							)
						}
					},
					metrics: { area: n2(Math.abs(d)), det: n2(d), flip: flat ? '—' : 'no' }
				};
			}
		},
		{
			short: 'Two in a row',
			chapter: 'technique',
			title: 'Scale, then scale again',
			body: [
				'Do $B$ (areas × 5), then $S$ (areas × 6). Every area is multiplied by 5 and then by 6, so by <b>30</b> in total.',
				'The single matrix $SB$ agrees: $\\det(SB) = 6 \\times 6 - 2 \\times 3 = 30$. In general, $\\det(AB) = \\det A \\times \\det B$.'
			],
			changes: ['− slider', '+ two-stage animation', '+ panel'],
			metrics: { area: 30, det: 30, flip: 'no' },
			interact: {
				kind: 'input',
				prompt:
					'A triangle of area 4 is transformed by $\\begin{pmatrix} 2 & 1 \\\\ 1 & 3 \\end{pmatrix}$. What is its new area?',
				answer: 20,
				tolerance: 0
			},
			scene: {
				entities: {
					...plane(F8, [6, 2, 3, 6], '', false),
					sb: polygon(mapPts([6, 2, 3, 6], SQUARE), {
						frame: F8,
						tone: 'result',
						fill: 0.25,
						width: 2,
						label: 'area 30'
					}),
					b: polygon(mapPts(A, SQUARE), { frame: F8, tone: 'teal', fill: 0.4, width: 2 }),
					...square(F8, ID, 'given'),
					bl: text(sx(F8, 4.6), sy(F8, 1.2), 'area 5', { size: 15, tone: 'teal' }),
					calc: panel(
						490,
						60,
						290,
						[
							'$B$: areas × 5,',
							'then $S$: areas × 6',
							'$SB = \\begin{pmatrix} 6 & 2 \\\\ 3 & 6 \\end{pmatrix}$',
							'$\\det(SB) = 36 - 6 = 30$',
							'$= \\det S \\times \\det B = 6 \\times 5$ ✓'
						],
						{ size: 16, lineH: 48 }
					)
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>The <b>determinant</b> is the factor by which a matrix multiplies every area.</li><li>$\\det\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix} = ad - bc$: the box minus the corner pieces.</li><li>Negative: the plane is flipped (mirror image); the area scale is $|\\det|$.</li><li>Zero: the plane is squashed onto a line (or a point).</li><li>$\\det(AB) = \\det A \\times \\det B$.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: back to 3D, to describe lines and flat planes in space with vectors.'
			},
			changes: ['− panel', '+ three summary panels'],
			metrics: { area: 5, det: 5, flip: 'no' },
			scene: {
				entities: {
					...plane(mini(30), A, '1'),
					...square(mini(30), A, 'result', undefined, 'sq1'),
					c1: text(145, 345, 'det 5: areas × 5', { size: 17, tone: 'result' }),
					...plane(mini(285), A2, '2'),
					...square(mini(285), A2, 'given', undefined, 'sq2'),
					flag2: polygon(mapPts(A2, FLAG), { frame: mini(285), tone: 'blue', fill: 0.4, width: 2 }),
					...turning(mini(285), A2, 22, 'turn2'),
					c2: text(400, 345, 'det −5: flipped', { size: 17, tone: 'error' }),
					...plane(mini(540), [2, 4, 1, 2], '3'),
					...square(mini(540), [2, 4, 1, 2], 'error', undefined, 'sq3'),
					c3: text(655, 345, 'det 0: squashed flat', { size: 17, tone: 'error' })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question: 'What is $\\det\\begin{pmatrix} 3 & 1 \\\\ 2 & 4 \\end{pmatrix}$?',
			answer: 10,
			explain: '$ad - bc = 3 \\times 4 - 1 \\times 2 = 12 - 2 = 10$.'
		},
		{
			kind: 'choice',
			question:
				'A matrix has determinant −2. A shape of area 5 is transformed by it. The new shape…',
			choices: [
				{ text: 'has area −10' },
				{ text: 'has area 10 and is flipped over', correct: true },
				{ text: 'has area 10 and is not flipped' }
			],
			explain:
				'The area scale is |det| = 2, so the area becomes 10. The minus sign means the plane is flipped (a mirror image); areas are never negative.'
		}
	]
};

export default lesson;
