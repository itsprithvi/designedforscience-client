import type { Entity } from '@dfs/engine';
import {
	isoAxes,
	isoDot,
	isoLine,
	isoPolygon,
	isoVector,
	isoXYZ,
	type IsoFrame,
	type V3
} from '@dfs/kit-iso-3d';
import { counter, panel, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/09-sequences-vectors-matrices/17-lines-and-planes-in-3d.md
 * The storyboard's frame (origin (330, 370), 30 px per unit) puts the far
 * corner of the 6 × 6 floor at y = 550, off the stage, so the origin moves
 * up to (300, 230). The drone is a `counter` (style drone) with the id
 * `drone` throughout, so it flies between steps. Plane patch labels are separate text. The sloping wall's normal (1, 1, 1) points
 * straight at the viewer in this view (it would draw as a dot), so the
 * recap labels the wall with its equation instead of drawing that arrow.
 */

type Entities = Record<string, Entity>;

const G: IsoFrame = { ox: 300, oy: 230, s: 30 };
const A: V3 = [1, 2, 0];
const D: V3 = [2, 1, 3];
const LO: V3 = [-2, -2, -4];
const HI: V3 = [8, 8, 10];

const at = (t: number): V3 => [A[0] + t * D[0], A[1] + t * D[1], A[2] + t * D[2]];
const add = (p: V3, q: V3, k = 1): V3 => [p[0] + k * q[0], p[1] + k * q[1], p[2] + k * q[2]];
const n2 = (v: number) => {
	const r = Math.round(v * 100) / 100;
	return String(r === 0 ? 0 : r).replace('-', '−');
};
const pos = (p: V3) => `(${p.map(n2).join(', ')})`;

const axes3 = (): Entities => ({
	ax: isoAxes(G, 7, 7, 6.3, { grid: 6, tones: ['error', 'result', 'blue'], origin: '' }),
	olab: text(G.ox - 20, G.oy - 6, 'O', { size: 16 })
});

/** Scene text placed at a 3D point, with a scene offset. */
const isoText = (p: V3, t: string, dx = 0, dy = 0, o: Record<string, unknown> = {}) => {
	const [x, y] = isoXYZ(G, p);
	return text(x + dx, y + dy, t, { size: 15, ...o });
};

/** The drone icon at a 3D point. */
const drone = (p: V3): Entities => {
	const [x, y] = isoXYZ(G, p);
	return { drone: counter(x, y - 22, { style: 'drone', r: 15 }) };
};

const ceiling = (glow = false): Entities => ({
	ceil: isoPolygon(
		G,
		[
			[0, 0, 6],
			[6, 0, 6],
			[6, 6, 6],
			[0, 6, 6]
		],
		{ tone: glow ? 'accent' : 'muted', fillOpacity: glow ? 0.3 : 0.18 }
	)
});

/** The drone's straight path through A. */
const path = (o: Record<string, unknown> = {}): Entities => ({
	line: isoLine(G, A, D, LO, HI, { tone: 'given', width: 3, ...o })
});

/** The tilted plane x + y + 2z = 5 (its triangle in the first octant). */
const TILT: V3[] = [
	[5, 0, 0],
	[0, 5, 0],
	[0, 0, 2.5]
];
const A0: V3 = [1, 0, 2];
const NRM: V3 = [1, 1, 2];

/** P on the tilted plane: A0 + u(−1, 1, 0) + v(1, 1, −1). */
// v is raised to at least u − 1 so P stays on the patch (x ≥ 0).
const onPlane = (u: number, w: number): V3 => {
	const v = Math.max(w, u - 1);
	return [1 - u + v, u + v, 2 - v];
};

/** Right-angle mark at A0 between the direction to P and the normal. */
function rightMark(p: V3): Entities {
	const w = add(p, A0, -1);
	const lw = Math.hypot(...w);
	if (lw < 0.3) return {};
	const k = 0.5;
	const uw: V3 = [(w[0] / lw) * k, (w[1] / lw) * k, (w[2] / lw) * k];
	const ln = Math.hypot(...NRM);
	const un: V3 = [(NRM[0] / ln) * k, (NRM[1] / ln) * k, (NRM[2] / ln) * k];
	const [x1, y1] = isoXYZ(G, add(A0, uw));
	const [x2, y2] = isoXYZ(G, add(add(A0, uw), un));
	const [x3, y3] = isoXYZ(G, add(A0, un));
	return {
		rt1: segment(x1, y1, x2, y2, { tone: 'ink', width: 2 }),
		rt2: segment(x2, y2, x3, y3, { tone: 'ink', width: 2 })
	};
}

function tilted(u: number, v: number): Entities {
	const p = onPlane(u, v);
	return {
		tilt: isoPolygon(G, TILT, { tone: 'given', fillOpacity: 0.25 }),
		A0: isoDot(G, A0, { tone: 'ink', r: 6, label: '$A_0$', labelPos: 'left' }),
		nv: isoVector(G, A0, add(A0, NRM), {
			tone: 'result',
			width: 4,
			label: '$\\mathbf{n} = (1, 1, 2)$',
			nudge: [-36, -2]
		}),
		ap: isoVector(G, A0, p, { tone: 'blue', width: 3 }),
		...rightMark(p),
		P: isoDot(G, p, { tone: 'blue', r: 9, label: 'P', labelPos: 'right' })
	};
}

/** Step 3 and onward: the line, the drone at time t, and its marker. */
function flight(t: number): Entities {
	return {
		...path({ t, drop: true, markerTone: 'given' }),
		...drone(at(t))
	};
}

const LINE_PANEL = [
	'$\\mathbf{r} = \\mathbf{a} + t\\mathbf{d}$',
	'$(x, y, z) = (1, 2, 0) + t(2, 1, 3)$',
	'$x = 1 + 2t$, $y = 2 + t$, $z = 3t$'
];

/** The sloping wall x + y + z = 12, clipped to the room. */
const wall = (): Entities => ({
	wall: isoPolygon(
		G,
		[
			[12, 0, 0],
			[0, 12, 0],
			[0, 0, 12]
		],
		{ tone: 'teal', fillOpacity: 0.25, lo: [0, 0, 0], hi: [7, 7, 7] }
	)
});

const lesson: LessonInput = {
	id: 'lines-and-planes-in-3d',
	title: 'Lines and planes in 3D',
	summary:
		'Follow a drone’s straight flight and find exactly where it meets a ceiling or a sloping wall.',
	minutes: 10,
	level: 'advanced',
	version: 1,
	requires: ['cross-product-and-3d-vectors', 'solving-linear-equations'],
	metrics: [
		{ key: 't', label: 'Time t' },
		{ key: 'pos', label: 'Position' },
		{ key: 'eq', label: 'Plane test' }
	],
	goals: [
		{ text: 'Write a line as $\\mathbf{r} = \\mathbf{a} + t\\mathbf{d}$', step: 3 },
		{
			text: 'Write a plane as $\\mathbf{n} \\cdot (\\mathbf{r} - \\mathbf{a}) = 0$, that is $n_1x + n_2y + n_3z = k$',
			step: 7
		},
		{ text: 'Find a plane through three points using the cross product', step: 8 },
		{ text: 'Find where a line meets a plane', step: 9 }
	],
	steps: [
		{
			short: 'The drone',
			chapter: 'problem',
			title: 'Where does the drone hit the ceiling?',
			body: [
				'A drone starts at the point $A(1, 2, 0)$ on the floor. Every second it moves by the same arrow, $\\mathbf{d} = (2, 1, 3)$: 2 along x, 1 along y, 3 up.',
				'The ceiling is 6 m high. <b>Where</b> does the drone hit it?'
			],
			changes: [
				'+ 3D axes and floor grid',
				'+ ceiling plane',
				'+ drone at A with arrow d',
				'+ "?"'
			],
			metrics: { t: 0, pos: '(1, 2, 0)', eq: '?' },
			scene: {
				entities: {
					...axes3(),
					...ceiling(),
					q: isoText([3, 3, 6], '?', 0, 0, { size: 34, tone: 'unknown' }),
					dv: isoVector(G, A, at(1), {
						tone: 'accent',
						label: '$\\mathbf{d}$: each second',
						nudge: [80, 0]
					}),
					Adot: isoDot(G, A, { tone: 'given', r: 6, label: '$A$', labelPos: 'below' }),
					...drone(A)
				}
			}
		},
		{
			short: 'Step by step',
			chapter: 'explore',
			title: 'Add the arrow again and again',
			body: [
				'After 1 second the drone is at $A + \\mathbf{d} = (3, 3, 3)$. After 2 seconds, $A + 2\\mathbf{d} = (5, 4, 6)$.',
				'Every position on the path is the start <b>plus some number of copies of $\\mathbf{d}$</b>.'
			],
			changes: ['+ tip-to-tail copies of d', '+ dots t = 0, 1, 2 with drop lines', '+ table'],
			metrics: { t: 2, pos: '(5, 4, 6)', eq: '?' },
			scene: {
				entities: {
					...axes3(),
					...ceiling(),
					dv: isoVector(G, A, at(1), { tone: 'accent' }),
					dv2: isoVector(G, at(1), at(2), { tone: 'accent' }),
					Adot: isoDot(G, A, { tone: 'given', r: 6, label: '$t = 0$', labelPos: 'below' }),
					d1: isoDot(G, at(1), {
						tone: 'given',
						r: 6,
						drop: true,
						label: '$t = 1$',
						labelPos: 'right'
					}),
					d2: isoDot(G, at(2), {
						tone: 'given',
						r: 6,
						drop: true,
						label: '$t = 2$',
						labelPos: 'left'
					}),
					...drone(at(2)),
					tab: table(
						540,
						60,
						[
							['$t$', 'position'],
							['0', '(1, 2, 0)'],
							['1', '(3, 3, 3)'],
							['2', '(5, 4, 6)']
						],
						{ colW: [60, 150] }
					)
				}
			}
		},
		{
			short: 'The line',
			chapter: 'derive',
			title: '$\\mathbf{r} = \\mathbf{a} + t\\mathbf{d}$',
			body: [
				'Call the drone’s position $\\mathbf{r}$, the starting point $\\mathbf{a}$ and the direction $\\mathbf{d}$. Then <b>$\\mathbf{r} = \\mathbf{a} + t\\mathbf{d}$</b>.',
				'The number $t$ is called a <b>parameter</b>: each value of $t$ gives one point. Fractions of $t$ give the points in between, so every point of the straight line is covered.'
			],
			changes: ['+ full line through A', '+ slider t', '+ panel'],
			metrics: { t: 1, pos: '(3, 3, 3)', eq: '?' },
			interact: {
				kind: 'slider',
				controls: [{ key: 't', label: 'Time t', min: -1, max: 3, step: 0.25, value: 1 }]
			},
			scene: { entities: {} },
			live: (v) => {
				const t = Number(v.t);
				return {
					scene: {
						entities: {
							...axes3(),
							...ceiling(),
							...flight(t),
							calc: panel(520, 40, 260, LINE_PANEL, { size: 15 })
						}
					},
					metrics: { t: n2(t), pos: pos(at(t)), eq: '?' }
				};
			}
		},
		{
			short: 'Height 6',
			chapter: 'predict',
			title: 'When does it reach height 6?',
			body: [
				'The height of the drone is $z = 3t$. The ceiling is at $z = 6$.',
				'At which point does the drone hit the ceiling?'
			],
			changes: ['− slider', '~ height line highlighted'],
			metrics: { t: '?', pos: '?', eq: '?' },
			predict: {
				question: 'The drone hits the ceiling at…',
				choices: [
					{ text: '(5, 4, 6)', correct: true },
					{ text: '(3, 3, 3)', hint: 'That is only 3 m up, after 1 second.' },
					{ text: '(7, 5, 9)', hint: 'That is above the ceiling. Which $t$ makes $3t = 6$?' }
				]
			},
			scene: {
				entities: {
					...axes3(),
					...ceiling(true),
					...path(),
					...drone(A),
					calc: panel(
						520,
						40,
						260,
						[...LINE_PANEL.slice(0, 2), '$x = 1 + 2t$, $y = 2 + t$', '$z = 3t$'],
						{ size: 15, highlight: 3 }
					)
				}
			},
			live: ({ revealed }) =>
				revealed
					? {
							scene: {
								entities: {
									...axes3(),
									...ceiling(true),
									...flight(2),
									hit: isoDot(G, at(2), { tone: 'error', r: 11, label: 'hit!', labelPos: 'right' }),
									calc: panel(
										520,
										40,
										260,
										[
											...LINE_PANEL.slice(0, 2),
											'$x = 1 + 2t$, $y = 2 + t$',
											'$z = 3t = 6$, so $t = 2$',
											'point $(5, 4, 6)$'
										],
										{ size: 15, highlight: 3 }
									)
								}
							},
							metrics: { t: 2, pos: '(5, 4, 6)', eq: '?' }
						}
					: {}
		},
		{
			short: 'Other views',
			chapter: 'insight',
			title: 'Backwards, longer arrows, and lines that miss',
			body: [
				'Negative $t$ gives points <b>behind</b> the start. And any stretched copy of $\\mathbf{d}$, like $2\\mathbf{d}$, describes the same line, only at a different speed.',
				'In 3D, two lines that never meet are not always parallel. One can pass <b>over</b> the other, like a flyover above a road. Such lines are called <b>skew</b>.'
			],
			changes: ['+ backward extension and t = −1 point', '+ arrow 2d', '+ skew line'],
			metrics: { t: -1, pos: '(−1, 1, −3)', eq: '?' },
			scene: {
				entities: {
					...axes3(),
					...path({ fadeNegative: true }),
					back: isoDot(G, at(-1), {
						tone: 'given',
						r: 7,
						faded: true,
						label: '$t = -1$',
						labelPos: 'right'
					}),
					d2v: isoVector(G, A, at(2), {
						tone: 'accent',
						width: 4,
						label: '$2\\mathbf{d}$',
						labelAt: 'mid',
						nudge: [-26, 6]
					}),
					...drone(A),
					skew: isoLine(G, [2, 2.5, 4], [1, -1, 0], [0, 0, 0], [6, 6, 6], {
						tone: 'teal',
						width: 3
					}),
					gap: isoVector(G, [2, 2.5, 1.5], [2, 2.5, 4], { tone: 'ink', width: 2, dashed: true }),
					gl: isoText([2, 2.5, 4], 'skew: never meet', 80, -18, { tone: 'teal' })
				}
			}
		},
		{
			short: 'Planes',
			chapter: 'explore',
			title: 'A flat surface and the arrow that sticks out of it',
			body: [
				'A <b>plane</b> is a flat surface that goes on forever, like a perfectly flat wall. Its tilt is set by a <b>normal vector</b> $\\mathbf{n}$: an arrow at right angles to the plane.',
				'Pick a point $A_0$ on the plane. For any other point $P$ on it, the arrow from $A_0$ to $P$ lies flat in the plane, so it is <b>at right angles to $\\mathbf{n}$</b>.'
			],
			changes: [
				'− skew line and extensions',
				'+ tilted plane',
				'+ normal n',
				'+ draggable point P'
			],
			metrics: { t: '—', pos: '(1, 2, 1)', eq: '?' },
			interact: {
				kind: 'drag',
				handles: [
					{
						target: 'P',
						label: 'point P',
						x: { key: 'u', min: 0, max: 2, step: 0.25, value: 1 },
						y: { key: 'v', min: 0, max: 2, step: 0.25, value: 1 },
						project: ({ x, y }) => {
							const [ax, ay] = isoXYZ(G, A0);
							const c = Math.cos(Math.PI / 6);
							return { u: (x - ax) / (2 * c * G.s), v: (y - ay) / (2 * G.s) };
						}
					}
				]
			},
			scene: { entities: {} },
			live: (v) => {
				const p = onPlane(Number(v.u), Number(v.v));
				return {
					scene: {
						entities: {
							...axes3(),
							...tilted(Number(v.u), Number(v.v)),
							hint: text(640, 120, 'Drag P around the plane.', {
								size: 17,
								tone: 'muted',
								bold: false
							})
						}
					},
					metrics: { t: '—', pos: pos(p), eq: '?' }
				};
			}
		},
		{
			short: 'Plane equation',
			chapter: 'derive',
			title: 'Dot product zero gives the equation',
			body: [
				'Write $\\mathbf{r}$ for the position of $P$ and $\\mathbf{a}$ for the position of $A_0$. The arrow from $A_0$ to $P$ is $\\mathbf{r} - \\mathbf{a}$. Perpendicular means dot product zero: <b>$\\mathbf{n} \\cdot (\\mathbf{r} - \\mathbf{a}) = 0$</b>. Move $\\mathbf{n} \\cdot \\mathbf{a}$ to the right side and write $\\mathbf{r} = (x, y, z)$: you get $n_1x + n_2y + n_3z = \\mathbf{n} \\cdot \\mathbf{a}$.',
				'For our plane, $x + y + 2z = 5$. The ceiling has normal $(0, 0, 1)$, so its equation is $z = 6$. The numbers in front of $x$, $y$, $z$ are the normal vector.'
			],
			callout: {
				kind: 'warn',
				text: 'In 3D, one equation like $x + y + 2z = 5$ is a <b>plane</b>, not a line. In 2D, $x + y = 5$ was a line, because one condition left one direction free. In 3D it leaves two directions free.'
			},
			changes: ['+ panel', '+ faint ceiling with its normal'],
			metrics: { t: '—', pos: '(1, 0, 2)', eq: 5 },
			scene: {
				entities: {
					...axes3(),
					ceil: {
						...isoPolygon(
							G,
							[
								[0, 0, 6],
								[6, 0, 6],
								[6, 6, 6],
								[0, 6, 6]
							],
							{ tone: 'muted', fillOpacity: 0.18 }
						),
						alpha: 0.25
					},
					cn: isoVector(G, [1, 5, 6], [1, 5, 7.4], {
						tone: 'result',
						label: '$(0, 0, 1)$',
						nudge: [40, 6]
					}),
					...tilted(1, 1),
					calc: panel(
						500,
						40,
						280,
						[
							'$\\mathbf{n} \\cdot (\\mathbf{r} - \\mathbf{a}) = 0$',
							'$\\mathbf{n} \\cdot \\mathbf{r} = \\mathbf{n} \\cdot \\mathbf{a}$',
							'$n_1x + n_2y + n_3z = \\mathbf{n} \\cdot \\mathbf{a}$',
							'here: $x + y + 2z = 1 + 0 + 4 = 5$',
							'ceiling: $\\mathbf{n} = (0, 0, 1)$,',
							'$\\mathbf{a} = (0, 0, 6)$, so $z = 6$'
						],
						{ size: 15, highlight: 3 }
					)
				}
			}
		},
		{
			short: 'Three points',
			chapter: 'technique',
			title: 'The cross product finds the normal',
			body: [
				'Three points (not in a straight line) fix a plane. Two edges, $\\overrightarrow{PQ}$ and $\\overrightarrow{PR}$, lie in it. The cross product gives an arrow at right angles to both: the <b>normal</b>, $(6, 3, 2)$.',
				'Using point P, the plane is <b>$6x + 3y + 2z = 6$</b>. Q and R also fit, as they must.'
			],
			changes: [
				'− tilted plane',
				'+ points P, Q, R and triangle',
				'+ edge vectors and cross product',
				'~ panel'
			],
			metrics: { t: '—', pos: '(1, 0, 0)', eq: 6 },
			scene: {
				entities: {
					...axes3(),
					tri: isoPolygon(
						G,
						[
							[1, 0, 0],
							[0, 2, 0],
							[0, 0, 3]
						],
						{ tone: 'given', fillOpacity: 0.3 }
					),
					pq: isoVector(G, [1, 0, 0], [0, 2, 0], {
						tone: 'accent',
						label: '$\\overrightarrow{PQ}$',
						labelAt: 'mid',
						nudge: [18, 30]
					}),
					pr: isoVector(G, [1, 0, 0], [0, 0, 3], {
						tone: 'blue',
						label: '$\\overrightarrow{PR}$',
						labelAt: 'mid',
						nudge: [-34, 0]
					}),
					nv: isoVector(G, [1, 0, 0], [7, 3, 2], {
						tone: 'result',
						width: 4,
						label: '$(6, 3, 2)$',
						nudge: [34, 24]
					}),
					Pd: isoDot(G, [1, 0, 0], { tone: 'ink', r: 6, label: 'P', labelPos: 'left' }),
					Qd: isoDot(G, [0, 2, 0], { tone: 'ink', r: 6, label: 'Q', labelPos: 'below' }),
					Rd: isoDot(G, [0, 0, 3], { tone: 'ink', r: 6, label: 'R', labelPos: 'right' }),
					calc: panel(
						500,
						40,
						280,
						[
							'$\\mathbf{n} = \\overrightarrow{PQ} \\times \\overrightarrow{PR}$',
							'$= (2 \\cdot 3 - 0 \\cdot 0,\\; 0 \\cdot (-1) - (-1) \\cdot 3,$',
							'$\\quad (-1) \\cdot 0 - 2 \\cdot (-1)) = (6, 3, 2)$',
							'$6x + 3y + 2z = 6 \\times 1 + 0 + 0 = 6$',
							'check Q: $0 + 6 + 0 = 6$ ✓',
							'R: $0 + 0 + 6 = 6$ ✓'
						],
						{ size: 14 }
					)
				}
			}
		},
		{
			short: 'Line meets plane',
			chapter: 'technique',
			title: 'Where does the drone hit a sloping wall?',
			body: [
				'Now the drone flies toward a sloping wall, the plane $x + y + z = 12$. Every point of the flight has the form $(1 + 2t, 2 + t, 3t)$. Put these into the wall’s equation.',
				'$3 + 6t = 12$ gives $t = 1.5$. So the drone hits the wall after 1.5 seconds, at <b>$(4, 3.5, 4.5)$</b>.'
			],
			changes: [
				'− P, Q, R',
				'+ drone line',
				'+ sloping wall',
				'~ panel',
				'+ drone moves to hit point'
			],
			metrics: { t: 1.5, pos: '(4, 3.5, 4.5)', eq: 12 },
			interact: {
				kind: 'input',
				prompt:
					'Where does the line $\\mathbf{r} = t(1, 2, 2)$ meet $x + y + z = 10$? Type the value of $t$.',
				answer: 2,
				tolerance: 0
			},
			scene: {
				entities: {
					...axes3(),
					...wall(),
					...flight(1.5),
					hit: isoDot(G, at(1.5), {
						tone: 'error',
						r: 10,
						label: '$(4, 3.5, 4.5)$',
						labelPos: 'left'
					}),
					calc: panel(
						500,
						40,
						280,
						[
							'line: $(1 + 2t,\\; 2 + t,\\; 3t)$',
							'put into $x + y + z = 12$:',
							'$(1 + 2t) + (2 + t) + 3t$',
							'$= 3 + 6t = 12$',
							'$t = 1.5$',
							'point: $(4,\\; 3.5,\\; 4.5)$',
							'check $4 + 3.5 + 4.5 = 12$ ✓'
						],
						{ size: 15, lineH: 31 }
					)
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A line is a point plus any number of copies of a direction: $\\mathbf{r} = \\mathbf{a} + t\\mathbf{d}$.</li><li>A plane is every point $\\mathbf{r}$ with $\\mathbf{n} \\cdot (\\mathbf{r} - \\mathbf{a}) = 0$, that is $n_1x + n_2y + n_3z = \\mathbf{n} \\cdot \\mathbf{a}$.</li><li>Through three points: the normal is the cross product of two edges.</li><li>Line meets plane: put the line’s $x$, $y$, $z$ into the plane’s equation and find $t$.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'You have finished the module. Next, the course moves on to calculus, starting with limits.'
			},
			changes: ['− panel', '+ summary scene'],
			metrics: { t: 1.5, pos: '(4, 3.5, 4.5)', eq: 12 },
			scene: {
				entities: {
					...axes3(),
					...wall(),
					...ceiling(),
					...path(),
					...drone(A),
					hit: isoDot(G, at(1.5), {
						tone: 'error',
						r: 9,
						label: '$(4, 3.5, 4.5)$',
						labelPos: 'left',
						nudge: [0, 12]
					}),
					hit2: isoDot(G, at(2), {
						tone: 'error',
						r: 9,
						label: '$(5, 4, 6)$',
						labelPos: 'right',
						nudge: [0, -12]
					}),
					cn: isoVector(G, [1, 5, 6], [1, 5, 7.3], {
						tone: 'result',
						label: '$(0, 0, 1)$',
						nudge: [36, 6]
					}),
					l1: text(640, 110, 'ceiling: $z = 6$', { size: 18 }),
					l2: text(640, 150, 'wall: $x + y + z = 12$', { size: 18, tone: 'teal' }),
					l3: text(640, 190, 'normal of the wall: $(1, 1, 1)$', {
						size: 16,
						tone: 'teal',
						bold: false
					})
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'A line is $\\mathbf{r} = (1, 0, 2) + t(2, 1, 1)$. What is the z-coordinate of the point on it where x = 7?',
			answer: 5,
			explain:
				'$x = 1 + 2t = 7$ gives $t = 3$, so $z = 2 + 3 \\times 1 = 5$. The point is (7, 3, 5).'
		},
		{
			kind: 'choice',
			question: 'Which vector is a normal (sticks straight out) to the plane $2x - y + 3z = 7$?',
			choices: [
				{ text: '$(2, -1, 3)$', correct: true },
				{ text: '$(2, 1, 3)$' },
				{ text: '$(0, 0, 7)$' }
			],
			explain:
				'In $n_1x + n_2y + n_3z = d$ the coefficients are the normal: $(2, -1, 3)$. Do not drop the minus sign; the 7 is $\\mathbf{n} \\cdot \\mathbf{a}$.'
		}
	]
};

export default lesson;
