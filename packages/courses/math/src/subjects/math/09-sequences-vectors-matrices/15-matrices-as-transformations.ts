import type { Entity, Tone } from '@dfs/engine';
import {
	axes,
	matrix,
	matrixGrid,
	panel,
	point,
	polygon,
	text,
	vector,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/09-sequences-vectors-matrices/15-matrices-as-transformations.md
 * The grid `mg`, the flag `flag` and the arrows `vi`/`vj` keep their ids,
 * so the grid and flag tween smoothly from the identity to each matrix.
 * The grid's own basis arrows are off; the lesson draws i and j itself so
 * they can move before the grid does (step 4). Step 3 is pure algebra, so
 * the grid steps aside for the worked panel. Step 7's "enlarge, then turn"
 * is shown as the enlarged flag (faint) and the final flag together, and
 * the optional drag of i and j in step 6 is left out.
 */

type Entities = Record<string, Entity>;
type M2 = [number, number, number, number];

/** −4…4 at 45 px per unit, origin at (300, 225). */
const F1: Frame = { x: 120, y: 45, w: 360, h: 360, xmin: -4, xmax: 4, ymin: -4, ymax: 4 };
/** −7…7 at 28 px per unit, for the enlargement, shear and composition. */
const F2: Frame = { x: 94, y: 29, w: 392, h: 392, xmin: -7, xmax: 7, ymin: -7, ymax: 7 };
/** The split stage: two −4.5…4.5 grids at 40 px per unit. */
const FL: Frame = { x: 22, y: 66, w: 360, h: 360, xmin: -4.5, xmax: 4.5, ymin: -4.5, ymax: 4.5 };
const FR: Frame = { ...FL, x: 418 };

const I2: M2 = [1, 0, 0, 1];
const M: M2 = [0, -1, 1, 0];
const FLAG = [0, 0, 1, 0, 1, 2, 2, 2, 2, 3, 0, 3];

/** [[a, b], [c, d]] times [[e, f], [g, h]]. */
const mul = ([a, b, c, d]: M2, [e, f, g, h]: M2): M2 => [
	a * e + b * g,
	a * f + b * h,
	c * e + d * g,
	c * f + d * h
];
const apply = ([a, b, c, d]: M2, x: number, y: number) => [a * x + b * y, c * x + d * y] as const;
const n = (v: number) => String(v === 0 ? 0 : v).replace('-', '−');
const pair = (x: number, y: number) => `(${n(x)}, ${n(y)})`;
const tex = (v: number) => `$${v === 0 ? 0 : v}$`;
const mtx = ([a, b, c, d]: M2) => [
	[tex(a), tex(b)],
	[tex(c), tex(d)]
];

/** The flag's corners after the matrix m, flat [x0, y0, …]. */
function flagPts(m: M2): number[] {
	const out: number[] = [];
	for (let i = 0; i < FLAG.length; i += 2) out.push(...apply(m, FLAG[i]!, FLAG[i + 1]!));
	return out;
}

const flag = (f: Frame, m: M2, tone: Tone = 'given', id = 'flag'): Entities => ({
	[id]: polygon(flagPts(m), { frame: f, tone, fill: 0.45, width: 2.5 })
});

const ghostFlag = (f: Frame, m: M2 = I2, id = 'ghost'): Entities => ({
	[id]: {
		...polygon(flagPts(m), { frame: f, tone: 'given', fill: 0.15, dashed: true }),
		alpha: 0.6
	}
});

/** Axes plus the transformed grid. */
const plane = (f: Frame, m: M2, id = ''): Entities => ({
	[`ax${id}`]: axes(f, { xstep: f.xmax > 5 ? 2 : 1, ystep: f.xmax > 5 ? 2 : 1 }),
	[`mg${id}`]: matrixGrid(f, ...m, { basis: false, original: m !== I2, range: 12 })
});

/** Thick arrows for where i and j land under m. */
function basis(f: Frame, m: M2, labels = true, id = ''): Entities {
	return {
		[`vi${id}`]: vector(f, [0, 0], [m[0], m[2]], {
			tone: 'error',
			width: 4,
			label: labels ? '$\\mathbf{i}$' : undefined,
			labelAt: 0.6,
			labelSide: 'right'
		}),
		[`vj${id}`]: vector(f, [0, 0], [m[1], m[3]], {
			tone: 'result',
			width: 4,
			label: labels ? '$\\mathbf{j}$' : undefined,
			labelAt: 0.6,
			labelSide: 'left'
		})
	};
}

/** Two steps of i then three steps of j, tip to tail, under m. */
function walk(f: Frame, m: M2): Entities {
	const out: Entities = {};
	let x = 0;
	let y = 0;
	[0, 0, 1, 1, 1].forEach((k, s) => {
		const [dx, dy] = k ? [m[1], m[3]] : [m[0], m[2]];
		out[`s${s}`] = vector(f, [x, y], [x + dx, y + dy], {
			tone: k ? 'result' : 'error',
			width: 2.5
		});
		x += dx;
		y += dy;
	});
	out.P = point(f, x, y, { tone: 'blue', r: 8, label: pair(x, y), labelPos: x < 0 ? 'nw' : 'ne' });
	return out;
}

/** The matrix M shown at the right with its columns boxed red and green. */
const showM = (m: M2, y = 110, name = '$M =$'): Entities => ({
	mat: matrix(650, y, mtx(m), {
		bracket: 'round',
		name,
		colTones: ['error', 'result'],
		cellW: 52,
		size: 22
	})
});

const metricsOf = (m: M2) => {
	const [px, py] = apply(m, 2, 3);
	return { i: pair(m[0], m[2]), j: pair(m[1], m[3]), p: pair(px, py) };
};

const GALLERY: Record<string, { m: M2; f: Frame; caption: string }> = {
	enlarge: { m: [2, 0, 0, 2], f: F2, caption: 'enlargement, scale factor 2' },
	reflect: { m: [1, 0, 0, -1], f: F1, caption: 'reflection in the x-axis' },
	shear: { m: [1, 1, 0, 1], f: F2, caption: 'shear' },
	stretch: { m: [2, 0, 0, 1], f: F1, caption: 'stretch sideways ×2' }
};

const R: M2 = M;
const FX: M2 = [1, 0, 0, -1];
const SIDES = {
	start: { l: I2, r: I2 },
	one: { l: R, r: FX },
	both: { l: mul(FX, R), r: mul(R, FX) }
};

const lesson: LessonInput = {
	id: 'matrices-as-transformations',
	title: 'A 2×2 matrix moves the whole grid',
	summary:
		"Read a matrix's columns to see exactly how it turns, flips, stretches or slants the plane.",
	minutes: 10,
	level: 'advanced',
	version: 1,
	requires: ['matrices', 'symmetry-and-transformations'],
	metrics: [
		{ key: 'i', label: 'i lands at' },
		{ key: 'j', label: 'j lands at' },
		{ key: 'p', label: '(2, 3) →' }
	],
	goals: [
		{ text: 'Write any point using the basic arrows $\\mathbf{i}$ and $\\mathbf{j}$', step: 2 },
		{ text: 'See that a matrix’s columns are where $\\mathbf{i}$ and $\\mathbf{j}$ land', step: 3 },
		{
			text: 'Predict the effect of rotation, reflection, enlargement and shear matrices',
			step: 6
		},
		{ text: 'Combine transformations by multiplying, and see that order matters', step: 8 }
	],
	steps: [
		{
			short: 'The flag',
			chapter: 'problem',
			title: 'What does this matrix do to the flag?',
			body: [
				'Here is a flag drawn on a grid, and a matrix $M$. Write a point as a column ($x$ on top of $y$) and multiply: $M$ times the column gives a new point.',
				'If you do that to <b>every</b> point of the flag, what happens to it? Does it turn, flip, stretch, or something else?'
			],
			changes: ['+ axes and grid', '+ flag', '+ matrix M', '+ question'],
			metrics: { i: '?', j: '?', p: '?' },
			scene: {
				entities: {
					...plane(F1, I2),
					...flag(F1, I2),
					...showM(M, 120),
					q: text(640, 230, 'flag → ?', { size: 26, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Building blocks',
			chapter: 'explore',
			title: 'Every point is steps of $\\mathbf{i}$ and $\\mathbf{j}$',
			body: [
				'Use two basic arrows: $\\mathbf{i}$ is one step right, $\\mathbf{j}$ is one step up. Any point is some steps of $\\mathbf{i}$ plus some steps of $\\mathbf{j}$.',
				'The flag’s corner $(2, 3)$ is $2\\mathbf{i} + 3\\mathbf{j}$: two steps right, three steps up.'
			],
			changes: ['+ arrows i, j', '+ step path to (2, 3)', '+ panel'],
			metrics: { i: '(1, 0)', j: '(0, 1)', p: '(2, 3)' },
			scene: {
				entities: {
					...plane(F1, I2),
					...flag(F1, I2),
					...walk(F1, I2),
					...basis(F1, I2),
					calc: panel(
						500,
						120,
						280,
						['$\\begin{pmatrix} 2 \\\\ 3 \\end{pmatrix} = 2\\mathbf{i} + 3\\mathbf{j}$'],
						{ lineH: 60, size: 20 }
					)
				}
			}
		},
		{
			short: 'Columns',
			chapter: 'derive',
			title: 'The columns are where $\\mathbf{i}$ and $\\mathbf{j}$ land',
			body: [
				'Multiply a matrix by $\\mathbf{i} = \\begin{pmatrix} 1 \\\\ 0 \\end{pmatrix}$. Row times column: the 0 wipes out the second column, so you get $\\begin{pmatrix} a \\\\ c \\end{pmatrix}$, the <b>first column</b>.',
				'Multiply by $\\mathbf{j} = \\begin{pmatrix} 0 \\\\ 1 \\end{pmatrix}$ and you get $\\begin{pmatrix} b \\\\ d \\end{pmatrix}$, the <b>second column</b>. So a matrix’s columns are exactly <b>where $\\mathbf{i}$ and $\\mathbf{j}$ land</b>.'
			],
			changes: ['+ panel: general matrix times i and j', '+ column boxes'],
			metrics: { i: '(a, c)', j: '(b, d)', p: '?' },
			scene: {
				entities: {
					mat: matrix(
						400,
						110,
						[
							['$a$', '$b$'],
							['$c$', '$d$']
						],
						{
							bracket: 'round',
							colTones: ['error', 'result'],
							colLabels: ['i lands', 'j lands'],
							cellW: 90,
							size: 26
						}
					),
					calc: panel(
						100,
						200,
						600,
						[
							'$\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}\\begin{pmatrix} 1 \\\\ 0 \\end{pmatrix} = \\begin{pmatrix} a \\cdot 1 + b \\cdot 0 \\\\ c \\cdot 1 + d \\cdot 0 \\end{pmatrix} = \\begin{pmatrix} a \\\\ c \\end{pmatrix}$',
							'$\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}\\begin{pmatrix} 0 \\\\ 1 \\end{pmatrix} = \\begin{pmatrix} b \\\\ d \\end{pmatrix}$'
						],
						{ lineH: 70, size: 20 }
					),
					c1: text(400, 382, 'first column = where i lands', { size: 18, tone: 'error' }),
					c2: text(400, 414, 'second column = where j lands', { size: 18, tone: 'result' })
				}
			}
		},
		{
			short: 'Everything follows',
			chapter: 'derive',
			title: 'Land $\\mathbf{i}$ and $\\mathbf{j}$, and the rest come along',
			body: [
				'A matrix keeps grid lines straight, parallel and evenly spaced. So "2 steps of $\\mathbf{i}$ then 3 steps of $\\mathbf{j}$" becomes "2 steps of <b>new</b> $\\mathbf{i}$ then 3 steps of <b>new</b> $\\mathbf{j}$".',
				'That lands $(2, 3)$ at $(-3, 2)$, the same answer as row-times-column. That is why matrix multiplication works the way it does: $M\\begin{pmatrix} x \\\\ y \\end{pmatrix} = x(\\text{column 1}) + y(\\text{column 2})$.'
			],
			changes: ['~ i → (0, 1)', '~ j → (−1, 0)', '+ rebuilt step path to (−3, 2)', '~ panel'],
			metrics: { i: '(0, 1)', j: '(−1, 0)', p: '(−3, 2)' },
			scene: {
				entities: {
					...plane(F1, I2),
					...flag(F1, I2),
					...walk(F1, M),
					...basis(F1, M),
					calc: panel(
						496,
						60,
						284,
						[
							'$(2, 3) = 2\\mathbf{i} + 3\\mathbf{j}$ →',
							'$2\\begin{pmatrix} 0 \\\\ 1 \\end{pmatrix} + 3\\begin{pmatrix} -1 \\\\ 0 \\end{pmatrix} = \\begin{pmatrix} -3 \\\\ 2 \\end{pmatrix}$',
							'same as $M\\begin{pmatrix} 2 \\\\ 3 \\end{pmatrix}$',
							'$= \\begin{pmatrix} 0 \\cdot 2 - 1 \\cdot 3 \\\\ 1 \\cdot 2 + 0 \\cdot 3 \\end{pmatrix} = \\begin{pmatrix} -3 \\\\ 2 \\end{pmatrix}$ ✓'
						],
						{ lineH: 58, size: 16 }
					)
				}
			}
		},
		{
			short: 'Predict',
			chapter: 'predict',
			title: 'So what happens to the flag?',
			body: [
				'$\\mathbf{i}$ now points up and $\\mathbf{j}$ now points left. Both are still 1 long and still at right angles.',
				'What does $M$ do to the whole flag?'
			],
			changes: ['+ "?" outline'],
			metrics: { i: '(0, 1)', j: '(−1, 0)', p: '(−3, 2)' },
			predict: {
				question: 'M does what to the flag?',
				choices: [
					{ text: 'turns it 90° anticlockwise about the origin', correct: true },
					{
						text: 'reflects it in the y-axis',
						hint: 'A mirror in the y-axis would send i to (−1, 0) and leave j where it is. Here both arrows turned 90°.'
					},
					{ text: 'stretches it', hint: 'Both arrows are still 1 long.' }
				]
			},
			scene: {
				entities: {
					...plane(F1, I2),
					...flag(F1, I2),
					...basis(F1, M),
					...showM(M, 120),
					q: text(640, 230, 'flag → ?', { size: 26, tone: 'unknown' })
				}
			},
			live: ({ revealed }) =>
				revealed
					? {
							scene: {
								entities: {
									...plane(F1, M),
									...ghostFlag(F1),
									...flag(F1, M),
									...basis(F1, M),
									...showM(M, 120),
									q: text(640, 230, 'turned 90° anticlockwise', { size: 20, tone: 'result' })
								}
							}
						}
					: {}
		},
		{
			short: 'A gallery',
			chapter: 'explore',
			title: 'Read the columns, know the move',
			body: [
				'Read each matrix by its columns. $\\begin{pmatrix} 2 & 0 \\\\ 0 & 2 \\end{pmatrix}$ doubles both arrows: an <b>enlargement</b>. $\\begin{pmatrix} 1 & 0 \\\\ 0 & -1 \\end{pmatrix}$ keeps $\\mathbf{i}$ but flips $\\mathbf{j}$ down: a <b>reflection</b> in the x-axis.',
				'$\\begin{pmatrix} 1 & 1 \\\\ 0 & 1 \\end{pmatrix}$ keeps $\\mathbf{i}$ but tips $\\mathbf{j}$ over to $(1, 1)$: a <b>shear</b>, which slants the flag like a pushed pack of cards.'
			],
			changes: ['+ toggle with four matrices', '~ grid and flag per case'],
			metrics: metricsOf(GALLERY.enlarge!.m),
			interact: {
				kind: 'toggle',
				key: 'm',
				label: 'Matrix',
				value: 'enlarge',
				options: [
					{ value: 'enlarge', label: 'enlargement' },
					{ value: 'reflect', label: 'reflection' },
					{ value: 'shear', label: 'shear' },
					{ value: 'stretch', label: 'stretch' }
				]
			},
			scene: { entities: {} },
			live: (v) => {
				const g = GALLERY[String(v.m)] ?? GALLERY.enlarge!;
				return {
					scene: {
						entities: {
							...plane(g.f, g.m),
							...ghostFlag(g.f),
							...flag(g.f, g.m),
							...basis(g.f, g.m),
							...showM(g.m, 120, ''),
							q: text(640, 270, g.caption, { size: 18, tone: 'result' })
						}
					},
					metrics: metricsOf(g.m)
				};
			}
		},
		{
			short: 'One after another',
			chapter: 'derive',
			title: 'Two moves make one matrix',
			body: [
				'Do $B$ first, then $A$: a point $\\mathbf{v}$ goes to $B\\mathbf{v}$, then to $A(B\\mathbf{v})$. The single matrix that does both is the product <b>$AB$</b>. Check its columns: $\\mathbf{i}$ goes to $(2, 0)$, then turns to $(0, 2)$, which is the first column of $AB$. ✓',
				'Read $AB$ from right to left: <b>the right-hand matrix acts first</b>.'
			],
			changes: ['− toggle', '+ composition panel', '+ two-stage flag animation'],
			metrics: metricsOf(mul(M, [2, 0, 0, 2])),
			scene: {
				entities: {
					...plane(F2, mul(M, [2, 0, 0, 2])),
					...ghostFlag(F2, [2, 0, 0, 2]),
					...flag(F2, mul(M, [2, 0, 0, 2]), 'result'),
					...basis(F2, mul(M, [2, 0, 0, 2])),
					calc: panel(
						500,
						40,
						280,
						[
							'first $B$, then $A$:',
							'$\\mathbf{v} \\to B\\mathbf{v} \\to A(B\\mathbf{v})$',
							'$A(B\\mathbf{v}) = (AB)\\mathbf{v}$',
							'the right-hand matrix acts first',
							'$AB = \\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix}\\begin{pmatrix} 2 & 0 \\\\ 0 & 2 \\end{pmatrix}$',
							'$= \\begin{pmatrix} 0 & -2 \\\\ 2 & 0 \\end{pmatrix}$'
						],
						{ size: 16, lineH: 46 }
					),
					k1: text(640, 360, 'faint: after $B$ (×2)', { size: 16, tone: 'given' }),
					k2: text(640, 392, 'solid: after $A$ (turn 90°)', { size: 16, tone: 'result' })
				}
			}
		},
		{
			short: 'Order matters',
			chapter: 'insight',
			title: 'Turn then flip, or flip then turn?',
			body: [
				'Left: turn 90°, then flip. Right: flip, then turn 90°. Same two moves, different order, and the flags end up in <b>different places</b>.',
				'The matrices agree: $FR = \\begin{pmatrix} 0 & -1 \\\\ -1 & 0 \\end{pmatrix}$ (a mirror in the line $y = -x$) but $RF = \\begin{pmatrix} 0 & 1 \\\\ 1 & 0 \\end{pmatrix}$ (a mirror in the line $y = x$).'
			],
			callout: {
				kind: 'warn',
				text: 'Matrix multiplication is not commutative: $AB \\ne BA$ in general, because doing transformations in a different order usually gives a different result. Try it with a book: turn it, then flip it, and compare.'
			},
			changes: ['− composition panel', '+ split stage with two animated sequences'],
			metrics: { i: '(0, −1) vs (0, 1)', j: '(−1, 0) vs (1, 0)', p: '(−3, −2) vs (3, 2)' },
			interact: {
				kind: 'toggle',
				key: 'stage',
				label: 'Play',
				value: 'both',
				options: [
					{ value: 'start', label: 'start' },
					{ value: 'one', label: 'first move' },
					{ value: 'both', label: 'both moves' }
				]
			},
			scene: { entities: {} },
			live: (v) => {
				const key = String(v.stage) as keyof typeof SIDES;
				const s = SIDES[key] ?? SIDES.both;
				const ml = metricsOf(s.l);
				const mr = metricsOf(s.r);
				const lt =
					key === 'start' ? 'start' : key === 'one' ? 'turn 90° ($R$)' : 'turn, then flip: $FR$';
				const rt =
					key === 'start' ? 'start' : key === 'one' ? 'flip ($F$)' : 'flip, then turn: $RF$';
				return {
					scene: {
						entities: {
							...plane(FL, s.l, 'L'),
							...ghostFlag(FL, I2, 'ghostL'),
							...flag(FL, s.l, 'result', 'flagL'),
							...basis(FL, s.l, false, 'L'),
							...plane(FR, s.r, 'R'),
							...ghostFlag(FR, I2, 'ghostR'),
							...flag(FR, s.r, 'teal', 'flagR'),
							...basis(FR, s.r, false, 'R'),
							tl: text(202, 38, lt, { size: 20, tone: 'result' }),
							tr: text(598, 38, rt, { size: 20, tone: 'teal' })
						}
					},
					metrics: {
						i: `${ml.i} vs ${mr.i}`,
						j: `${ml.j} vs ${mr.j}`,
						p: `${ml.p} vs ${mr.p}`
					}
				};
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A $2 \\times 2$ matrix moves every point; grid lines stay straight, parallel and evenly spaced.</li><li><b>Column 1 = where $\\mathbf{i}$ lands; column 2 = where $\\mathbf{j}$ lands.</b></li><li>$M\\begin{pmatrix} x \\\\ y \\end{pmatrix} = x(\\text{column 1}) + y(\\text{column 2})$.</li><li>$AB$ means "do $B$, then $A$". Order matters: $AB \\ne BA$ in general.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: how much does a matrix stretch areas? One number, the determinant, tells you, and its sign tells you if the plane was flipped.'
			},
			changes: ['− split stage', '+ summary view'],
			metrics: { i: '(0, 1)', j: '(−1, 0)', p: '(−3, 2)' },
			scene: {
				entities: {
					...plane(F1, M),
					...ghostFlag(F1),
					...flag(F1, M),
					...basis(F1, M),
					...showM(M, 120),
					c1: text(640, 220, 'column 1: where i lands', { size: 17, tone: 'error' }),
					c2: text(640, 252, 'column 2: where j lands', { size: 17, tone: 'result' })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'What does the matrix $\\begin{pmatrix} 1 & 0 \\\\ 0 & -1 \\end{pmatrix}$ do?',
			choices: [
				{ text: 'reflects in the y-axis' },
				{ text: 'rotates by 180°' },
				{ text: 'reflects in the x-axis', correct: true }
			],
			explain:
				'Column 1: $\\mathbf{i}$ stays at (1, 0). Column 2: $\\mathbf{j}$ lands on (0, −1). Up becomes down and across stays, which is a mirror in the x-axis.'
		},
		{
			kind: 'number',
			question:
				'$M = \\begin{pmatrix} 2 & 1 \\\\ 0 & 3 \\end{pmatrix}$. Where does $M$ send the point (2, 1)? Give the x-coordinate.',
			answer: 5,
			explain: '2 × column 1 + 1 × column 2 $= 2(2, 0) + (1, 3) = (5, 3)$.'
		}
	]
};

export default lesson;
