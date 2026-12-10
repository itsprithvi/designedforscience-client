import type { Entity } from '@dfs/engine';
import {
	handRule,
	isoAxes,
	isoBox,
	isoPolygon,
	isoVector,
	isoXYZ,
	type IsoFrame,
	type V3
} from '@dfs/kit-iso-3d';
import { arc, panel, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/09-sequences-vectors-matrices/13-cross-product-and-3d-vectors.md
 * The storyboard's frame (origin (300, 330), 40 px per unit) puts the floor
 * pair's far corner and the downward b × a arrow off the stage, so each
 * picture gets its own iso frame: FA for the solar panel and the box walk,
 * FB for the floor pair (room above and below the floor), FC for the unit
 * arrows, FD for the panel beside the long proof. Frames are plain numbers,
 * so the axes `ax` slide between them.
 */

type Entities = Record<string, Entity>;

const FA: IsoFrame = { ox: 260, oy: 300, s: 36 };
const FB: IsoFrame = { ox: 300, oy: 230, s: 28 };
const FC: IsoFrame = { ox: 180, oy: 290, s: 100 };
const FD: IsoFrame = { ox: 170, oy: 310, s: 30 };

const A: V3 = [2, 0, 1];
const B: V3 = [0, 3, 0];
const AB: V3 = [2, 3, 1];
const MID: V3 = [1, 1.5, 0.5];
const add = (p: V3, q: V3, k = 1): V3 => [p[0] + k * q[0], p[1] + k * q[1], p[2] + k * q[2]];
/** The panel's facing direction a × b = (−3, 0, 6). */
const N: V3 = [-3, 0, 6];

const axes3 = (f: IsoFrame, x = 4, y = 5, z = 7): Entities => ({
	ax: isoAxes(f, x, y, z, { tones: ['error', 'result', 'blue'] })
});

/** The solar panel with edges a and b from O. */
function solar(f: IsoFrame, labels = true): Entities {
	return {
		pnl: isoPolygon(f, [[0, 0, 0], A, AB, B], { tone: 'blue', fillOpacity: 0.3 }),
		va: isoVector(f, [0, 0, 0], A, {
			tone: 'accent',
			drop: true,
			label: labels ? '$\\mathbf{a}$' : undefined
		}),
		vb: isoVector(f, [0, 0, 0], B, { tone: 'teal', label: labels ? '$\\mathbf{b}$' : undefined })
	};
}

/** A label at a 3D point. */
const isoText = (f: IsoFrame, p: V3, t: string) => {
	const [x, y] = isoXYZ(f, p);
	return text(x, y, t, { size: 15 });
};

/** Right-angle mark at O between a and b (a small square in the panel's plane). */
function rightMark(f: IsoFrame): Entities {
	const k = 0.7;
	const ua: V3 = [(2 / Math.sqrt(5)) * k, 0, (1 / Math.sqrt(5)) * k];
	const ub: V3 = [0, k, 0];
	const [x1, y1] = isoXYZ(f, ua);
	const [x2, y2] = isoXYZ(f, add(ua, ub));
	const [x3, y3] = isoXYZ(f, ub);
	return {
		rt1: segment(x1, y1, x2, y2, { tone: 'ink', width: 2 }),
		rt2: segment(x2, y2, x3, y3, { tone: 'ink', width: 2 })
	};
}

/** The floor pair a = (2, 0, 0), b = (1, 3, 0) and their parallelogram. */
function floorPair(f: IsoFrame): Entities {
	return {
		pg: isoPolygon(
			f,
			[
				[0, 0, 0],
				[2, 0, 0],
				[3, 3, 0],
				[1, 3, 0]
			],
			{ tone: 'given', fillOpacity: 0.3 }
		),
		pgl: isoText(f, [1.5, 1.5, 0], 'area 6'),
		va: isoVector(f, [0, 0, 0], [2, 0, 0], {
			tone: 'accent',
			label: '$\\mathbf{a}$',
			nudge: [-4, 16]
		}),
		vb: isoVector(f, [0, 0, 0], [1, 3, 0], { tone: 'teal', label: '$\\mathbf{b}$' })
	};
}

/** The 3 × 3 table of products of unit arrows (row × column). */
const PRODUCTS = [
	['$\\times$', '$\\mathbf{i}$', '$\\mathbf{j}$', '$\\mathbf{k}$'],
	['$\\mathbf{i}$', '$\\mathbf{0}$', '$\\mathbf{k}$', '$-\\mathbf{j}$'],
	['$\\mathbf{j}$', '$-\\mathbf{k}$', '$\\mathbf{0}$', '$\\mathbf{i}$'],
	['$\\mathbf{k}$', '$\\mathbf{j}$', '$-\\mathbf{i}$', '$\\mathbf{0}$']
];
const TAB = { colW: 60, rowH: 44 };

/** Tinted boxes over the two table cells each component uses. */
function pairs(x: number, y: number): Entities {
	const cell = (id: string, r: number, c: number, tone: 'error' | 'result' | 'blue') => ({
		[id]: rect(x + c * TAB.colW + 3, y + r * TAB.rowH + 3, TAB.colW - 6, TAB.rowH - 6, {
			tone,
			fill: 0.22,
			width: 2
		})
	});
	return {
		// i: a2b3 (j × k) and a3b2 (k × j)
		...cell('hi1', 2, 3, 'error'),
		...cell('hi2', 3, 2, 'error'),
		// j: a3b1 (k × i) and a1b3 (i × k)
		...cell('hj1', 3, 1, 'result'),
		...cell('hj2', 1, 3, 'result'),
		// k: a1b2 (i × j) and a2b1 (j × i)
		...cell('hk1', 1, 2, 'blue'),
		...cell('hk2', 2, 1, 'blue')
	};
}

/** The cycle i → j → k → i, clockwise round a circle. */
function cycle(cx: number, cy: number, r: number): Entities {
	const at = (deg: number) => [
		cx + r * Math.cos((deg * Math.PI) / 180),
		cy - r * Math.sin((deg * Math.PI) / 180)
	];
	const [ix, iy] = at(90);
	const [jx, jy] = at(-30);
	const [kx, ky] = at(210);
	return {
		cy1: arc(cx, cy, r, 72, -12, { tone: 'result', arrow: true }),
		cy2: arc(cx, cy, r, -48, -132, { tone: 'result', arrow: true }),
		cy3: arc(cx, cy, r, 192, 108, { tone: 'result', arrow: true }),
		ci: text(ix!, iy!, '$\\mathbf{i}$', { size: 22, tone: 'error' }),
		cj: text(jx!, jy!, '$\\mathbf{j}$', { size: 22, tone: 'result' }),
		ck: text(kx!, ky!, '$\\mathbf{k}$', { size: 22, tone: 'blue' }),
		cl: text(cx, cy, '+', { size: 22, tone: 'result' })
	};
}

const lesson: LessonInput = {
	id: 'cross-product-and-3d-vectors',
	title: '3D vectors and the cross product',
	summary: 'Step into 3D and build an arrow that stands at right angles to two others.',
	minutes: 10,
	level: 'advanced',
	version: 1,
	requires: ['dot-product'],
	metrics: [
		{ key: 'vec', label: 'Vector' },
		{ key: 'len', label: 'Length' },
		{ key: 'area', label: 'Area' }
	],
	goals: [
		{ text: 'Describe points and vectors in 3D with three components', step: 2 },
		{ text: 'Find 3D lengths and dot products', step: 4 },
		{
			text: 'Understand the cross product: perpendicular direction, area as length, right-hand rule',
			step: 5
		},
		{ text: 'Derive the component formula and prove it is perpendicular', step: 9 }
	],
	steps: [
		{
			short: 'Solar panel',
			chapter: 'problem',
			title: 'Which way does the solar panel face?',
			body: [
				'A solar panel rests on a roof. Measured from one corner, its edges are the arrows $\\mathbf{a} = (2, 0, 1)$ and $\\mathbf{b} = (0, 3, 0)$, in metres.',
				'Which direction does the panel <b>face</b>, straight out of its surface? And what is its <b>area</b>?'
			],
			changes: ['+ 3D axes', '+ panel with edges a, b', '+ "?" facing arrow and area'],
			metrics: { vec: '?', len: '?', area: '?' },
			scene: {
				entities: {
					...axes3(FA),
					...solar(FA),
					face: isoVector(FA, MID, add(MID, N, 0.5), {
						tone: 'unknown',
						dashed: true,
						label: 'facing = ?',
						nudge: [30, 0]
					}),
					q: text(290, 412, 'area = ?', { size: 22, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Three directions',
			chapter: 'explore',
			title: 'A third axis, pointing up',
			body: [
				'On flat paper you need two numbers. In space you need <b>three</b>: how far along x, along y, and up z. The point $(2, 3, 6)$ is 2 along, 3 across and 6 up.',
				'A 3D vector has three components too, $\\begin{pmatrix}2\\\\3\\\\6\\end{pmatrix}$. Adding, subtracting and stretching work exactly as in 2D, one component at a time.'
			],
			changes: ['− panel', '+ box walk to P', '+ vector OP'],
			metrics: { vec: '(2, 3, 6)', len: '?', area: '?' },
			scene: {
				entities: {
					box: isoBox(FA, 3, 2, 6, { glass: true, hidden: true, tone: 'muted' }),
					...axes3(FA),
					op: isoVector(FA, [0, 0, 0], [2, 3, 6], {
						tone: 'result',
						legs: true,
						legTones: ['error', 'result', 'blue'],
						label: '$P(2, 3, 6)$',
						nudge: [96, -8]
					}),
					l2: text(470, 120, '2 along x', { size: 20, tone: 'error', anchor: 'start' }),
					l3: text(470, 160, '3 along y', { size: 20, tone: 'result', anchor: 'start' }),
					l6: text(470, 200, '6 up z', { size: 20, tone: 'blue', anchor: 'start' })
				}
			}
		},
		{
			short: 'Length in 3D',
			chapter: 'derive',
			title: 'Pythagoras twice',
			body: [
				'First cross the floor: the floor diagonal has length $\\sqrt{2^2 + 3^2} = \\sqrt{13}$. That diagonal and the height 6 make a right-angled triangle standing up.',
				'Use Pythagoras again: length$^2 = 13 + 36 = 49$, so the length is <b>7</b>. In general, $|(x, y, z)| = \\sqrt{x^2 + y^2 + z^2}$.'
			],
			changes: ['+ floor diagonal', '+ upright shaded triangle', '+ panel'],
			metrics: { vec: '(2, 3, 6)', len: 7, area: '?' },
			scene: {
				entities: {
					box: isoBox(FA, 3, 2, 6, { glass: true, hidden: true, tone: 'muted' }),
					...axes3(FA),
					tri: isoPolygon(
						FA,
						[
							[0, 0, 0],
							[2, 3, 0],
							[2, 3, 6]
						],
						{ tone: 'accent', fillOpacity: 0.25, outline: false }
					),
					diag: isoVector(FA, [0, 0, 0], [2, 3, 0], { tone: 'given', width: 4 }),
					dl: text(300, 418, '$\\sqrt{2^2 + 3^2} = \\sqrt{13}$', { size: 18 }),
					up: isoVector(FA, [2, 3, 0], [2, 3, 6], { tone: 'blue', dashed: true, width: 2.5 }),
					ul: text(312, 290, '6', { size: 20, tone: 'blue' }),
					op: isoVector(FA, [0, 0, 0], [2, 3, 6], {
						tone: 'result',
						label: '$P(2, 3, 6)$',
						nudge: [96, -8]
					}),
					calc: panel(470, 90, 310, [
						'floor: $2^2 + 3^2 = 13$',
						'up: $13 + 6^2 = 49$',
						'length $= \\sqrt{49} = 7$'
					])
				}
			}
		},
		{
			short: 'Dot product in 3D',
			chapter: 'technique',
			title: 'Are the panel’s edges at right angles?',
			body: [
				'The shadow argument from 2D works in 3D too, with a third axis: $\\mathbf{a} \\cdot \\mathbf{b} = a_1b_1 + a_2b_2 + a_3b_3$.',
				'For the panel, $\\mathbf{a} \\cdot \\mathbf{b} = 0$, so the edges meet at a right angle. The panel is a rectangle, with area $|\\mathbf{a}| \\times |\\mathbf{b}| = \\sqrt5 \\times 3 \\approx $ <b>6.7 m²</b>. But we still do not know which way it faces.'
			],
			changes: ['− box', '+ panel', '+ right-angle mark', '~ panel lines'],
			metrics: { vec: '(2, 0, 1)', len: '√5', area: '≈ 6.7' },
			scene: {
				entities: {
					...axes3(FA),
					...solar(FA),
					...rightMark(FA),
					calc: panel(
						430,
						80,
						350,
						[
							'$\\mathbf{a} \\cdot \\mathbf{b} = a_1b_1 + a_2b_2 + a_3b_3$',
							'$(2, 0, 1) \\cdot (0, 3, 0) = 0 + 0 + 0 = 0$',
							'so the edges are perpendicular',
							'area $= |\\mathbf{a}| \\times |\\mathbf{b}| = \\sqrt5 \\times 3 \\approx 6.7$ m²'
						],
						{ size: 16 }
					)
				}
			}
		},
		{
			short: 'Cross product',
			chapter: 'insight',
			title: 'An arrow out of the surface',
			body: [
				'The <b>cross product</b> $\\mathbf{a} \\times \\mathbf{b}$ is a <b>vector</b> that:',
				'<ol><li>is at right angles to both $\\mathbf{a}$ and $\\mathbf{b}$;</li><li>has length equal to the area of the parallelogram they make, $|\\mathbf{a}|\\,|\\mathbf{b}| \\sin\\theta$;</li><li>points the way your right thumb points when your fingers curl from $\\mathbf{a}$ to $\\mathbf{b}$ (the <b>right-hand rule</b>).</li></ol>',
				'Try it on two simpler arrows lying on the floor, $\\mathbf{a} = (2, 0, 0)$ and $\\mathbf{b} = (1, 3, 0)$. Their parallelogram has base 2 and height 3, so $\\mathbf{a} \\times \\mathbf{b} = (0, 0, 6)$, pointing straight up.'
			],
			changes: [
				'− panel',
				'+ floor pair a, b with parallelogram',
				'+ a × b arrow',
				'+ right-hand icon'
			],
			metrics: { vec: '(0, 0, 6)', len: 6, area: 6 },
			scene: {
				entities: {
					...axes3(FB, 4, 4.5, 6.5),
					...floorPair(FB),
					axb: isoVector(FB, [0, 0, 0], [0, 0, 6], {
						tone: 'result',
						width: 4,
						label: '$\\mathbf{a} \\times \\mathbf{b} = (0, 0, 6)$',
						labelAt: 'mid',
						nudge: [-60, -40]
					}),
					hand: handRule(640, 330, { from: 'a', to: 'b' }),
					calc: panel(
						450,
						40,
						330,
						[
							'length of $\\mathbf{a} \\times \\mathbf{b}$ = area',
							'$= |\\mathbf{a}|\\,|\\mathbf{b}| \\sin\\theta$',
							'here: base 2 × height 3 = 6'
						],
						{ size: 16 }
					)
				}
			}
		},
		{
			short: 'Swap the order',
			chapter: 'predict',
			title: 'What is $\\mathbf{b} \\times \\mathbf{a}$?',
			body: [
				'Now curl your fingers the other way, from $\\mathbf{b}$ to $\\mathbf{a}$. The parallelogram is the same one.',
				'What is $\\mathbf{b} \\times \\mathbf{a}$?'
			],
			callout: {
				kind: 'warn',
				text: 'Order matters: $\\mathbf{b} \\times \\mathbf{a} = -(\\mathbf{a} \\times \\mathbf{b})$. Unlike the dot product, the answer is an arrow, and swapping flips it.'
			},
			changes: ['~ curl direction b → a', '~ result arrow → ?'],
			metrics: { vec: '?', len: '?', area: 6 },
			predict: {
				question: '$\\mathbf{b} \\times \\mathbf{a}$ is…',
				choices: [
					{ text: '$(0, 0, -6)$: same length, pointing down', correct: true },
					{
						text: '$(0, 0, 6)$: the same as $\\mathbf{a} \\times \\mathbf{b}$',
						hint: 'Curl your right hand from b to a. Where does your thumb point now?'
					},
					{ text: '0', hint: 'The area is still 6, so the length is still 6.' }
				]
			},
			scene: {
				entities: {
					...axes3(FB, 4, 4.5, 6.5),
					...floorPair(FB),
					q: text(640, 120, '$\\mathbf{b} \\times \\mathbf{a} = ?$', { size: 28, tone: 'unknown' }),
					curl: arc(FB.ox, FB.oy, 64, -52, -146, { tone: 'ink', arrow: true }),
					cl: text(640, 250, 'curl from $\\mathbf{b}$ to $\\mathbf{a}$', { size: 20 })
				}
			},
			live: ({ revealed }) =>
				revealed
					? {
							scene: {
								entities: {
									...axes3(FB, 4, 4.5, 6.5),
									...floorPair(FB),
									ghost: {
										...isoVector(FB, [0, 0, 0], [0, 0, 6], { tone: 'result', dashed: true }),
										alpha: 0.35
									},
									bxa: isoVector(FB, [0, 0, 0], [0, 0, -6], {
										tone: 'error',
										width: 4,
										label: '$(0, 0, -6)$',
										labelAt: 'mid',
										nudge: [-64, 20]
									}),
									q: text(640, 120, '$\\mathbf{b} \\times \\mathbf{a} = (0, 0, -6)$', {
										size: 24,
										tone: 'error'
									}),
									hand: handRule(640, 260, { from: 'b', to: 'a', flip: true, tone: 'error' })
								}
							},
							metrics: { vec: '(0, 0, −6)', len: 6, area: 6 }
						}
					: {}
		},
		{
			short: 'Basic arrows',
			chapter: 'derive',
			title: '$\\mathbf{i} \\times \\mathbf{j} = \\mathbf{k}$ and friends',
			body: [
				'Use the three unit arrows. $\\mathbf{i}$ and $\\mathbf{j}$ make a unit square (area 1) on the floor, and the right-hand rule points up, so <b>$\\mathbf{i} \\times \\mathbf{j} = \\mathbf{k}$</b>. Going round the cycle: $\\mathbf{j} \\times \\mathbf{k} = \\mathbf{i}$ and $\\mathbf{k} \\times \\mathbf{i} = \\mathbf{j}$.',
				'Backwards round the cycle gives minus: $\\mathbf{j} \\times \\mathbf{i} = -\\mathbf{k}$. And an arrow crossed with itself makes no parallelogram at all: $\\mathbf{i} \\times \\mathbf{i} = \\mathbf{0}$.'
			],
			changes: ['− floor pair', '+ unit arrows i, j, k', '+ cycle diagram', '+ 3 × 3 table'],
			metrics: { vec: '(0, 0, 1)', len: 1, area: 1 },
			scene: {
				entities: {
					...axes3(FC, 1.5, 1.5, 1.6),
					sq: isoPolygon(
						FC,
						[
							[0, 0, 0],
							[1, 0, 0],
							[1, 1, 0],
							[0, 1, 0]
						],
						{ tone: 'given', fillOpacity: 0.3 }
					),
					sql: isoText(FC, [0.5, 0.5, 0], 'area 1'),
					vi: isoVector(FC, [0, 0, 0], [1, 0, 0], {
						tone: 'error',
						width: 4,
						label: '$\\mathbf{i}$',
						nudge: [6, -22]
					}),
					vj: isoVector(FC, [0, 0, 0], [0, 1, 0], {
						tone: 'result',
						width: 4,
						label: '$\\mathbf{j}$',
						nudge: [-6, -22]
					}),
					vk: isoVector(FC, [0, 0, 0], [0, 0, 1], {
						tone: 'blue',
						width: 4,
						label: '$\\mathbf{k}$',
						labelAt: 'mid',
						nudge: [-4, 0]
					}),
					tab: table(470, 40, PRODUCTS, { ...TAB, size: 18 }),
					tl: text(610, 236, 'row × column', { size: 15, tone: 'muted', bold: false }),
					...cycle(610, 335, 55)
				}
			}
		},
		{
			short: 'Build the formula',
			chapter: 'derive',
			title: 'Multiply out, like brackets',
			body: [
				'Split each vector into its $\\mathbf{i}$, $\\mathbf{j}$, $\\mathbf{k}$ parts. The cross product splits over these parts the way brackets do, keeping the order of each pair. Of the 9 products, 3 are zero; the other 6 pair up, using the table:',
				'<b>$\\mathbf{a} \\times \\mathbf{b} = (a_2b_3 - a_3b_2,\\; a_3b_1 - a_1b_3,\\; a_1b_2 - a_2b_1)$</b>.'
			],
			callout: {
				kind: 'tip',
				text: 'Each component uses the <b>other two</b> components of $\\mathbf{a}$ and $\\mathbf{b}$, in a criss-cross: x uses y and z, y uses z and x, z uses x and y.'
			},
			changes: ['+ panel with formula', '~ table cells highlight in pairs'],
			metrics: { vec: '—', len: '—', area: '—' },
			scene: {
				entities: {
					tab: table(30, 140, PRODUCTS, { ...TAB, size: 18 }),
					tl: text(150, 336, 'row × column', { size: 15, tone: 'muted', bold: false }),
					...pairs(30, 140),
					calc: panel(
						300,
						70,
						480,
						[
							'$\\mathbf{a} \\times \\mathbf{b} = (a_1\\mathbf{i} + a_2\\mathbf{j} + a_3\\mathbf{k})$',
							'$\\qquad\\quad \\times (b_1\\mathbf{i} + b_2\\mathbf{j} + b_3\\mathbf{k})$',
							'9 products; the 3 like $\\mathbf{i} \\times \\mathbf{i}$ are 0',
							'$\\mathbf{i}$: $a_2b_3 - a_3b_2$ (red cells)',
							'$\\mathbf{j}$: $a_3b_1 - a_1b_3$ (green cells)',
							'$\\mathbf{k}$: $a_1b_2 - a_2b_1$ (blue cells)'
						],
						{ size: 17 }
					)
				}
			}
		},
		{
			short: 'Check it',
			chapter: 'prove',
			title: 'It really is perpendicular, and the panel faces…',
			body: [
				'Is the formula’s arrow really at right angles to $\\mathbf{a}$? Take the dot product and expand: the six terms cancel in pairs, giving <b>0</b>. The same happens with $\\mathbf{b}$.',
				'For the panel: $\\mathbf{a} \\times \\mathbf{b} = (-3, 0, 6)$. That is the direction it faces. Its length $\\sqrt{45} \\approx 6.7$ matches the area we found in step 4. ✓'
			],
			changes: ['− table', '+ cancellation panel', '+ solar panel with facing arrow'],
			metrics: { vec: '(−3, 0, 6)', len: '≈ 6.7', area: '≈ 6.7' },
			interact: {
				kind: 'input',
				prompt: 'Work out $(1, 2, 0) \\times (3, 1, 0)$. What is its z-component?',
				answer: -5,
				tolerance: 0
			},
			scene: {
				entities: {
					...axes3(FD, 3, 4, 5),
					...solar(FD),
					face: isoVector(FD, MID, add(MID, N), {
						tone: 'result',
						width: 4,
						label: '$(-3, 0, 6)$',
						nudge: [-53, 11]
					}),
					proof: panel(
						320,
						20,
						460,
						[
							'$\\mathbf{a} \\cdot (\\mathbf{a} \\times \\mathbf{b}) = a_1(a_2b_3 - a_3b_2)$',
							'$\\quad + a_2(a_3b_1 - a_1b_3) + a_3(a_1b_2 - a_2b_1)$',
							'$= \\cancel{a_1a_2b_3} - \\bcancel{a_1a_3b_2} + \\xcancel{a_2a_3b_1}$',
							'$\\quad - \\cancel{a_2a_1b_3} + \\bcancel{a_3a_1b_2} - \\xcancel{a_3a_2b_1}$',
							'$= 0$'
						],
						{ size: 16, lineH: 31 }
					),
					calc: panel(
						320,
						215,
						460,
						[
							'$\\mathbf{a} \\times \\mathbf{b} = (0 \\cdot 0 - 1 \\cdot 3,\\; 1 \\cdot 0 - 2 \\cdot 0,\\; 2 \\cdot 3 - 0 \\cdot 0)$',
							'$= (-3, 0, 6)$',
							'length $= \\sqrt{9 + 0 + 36} = \\sqrt{45} \\approx 6.7$'
						],
						{ size: 16, lineH: 31 }
					)
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>3D vectors have three components; length $\\sqrt{x^2 + y^2 + z^2}$ (Pythagoras twice).</li><li>Dot product in 3D: $a_1b_1 + a_2b_2 + a_3b_3$, a number.</li><li>Cross product $\\mathbf{a} \\times \\mathbf{b}$: a vector at right angles to both, length = parallelogram area, direction by the right-hand rule.</li><li>$\\mathbf{a} \\times \\mathbf{b} = (a_2b_3 - a_3b_2,\\; a_3b_1 - a_1b_3,\\; a_1b_2 - a_2b_1)$, and $\\mathbf{b} \\times \\mathbf{a} = -\\mathbf{a} \\times \\mathbf{b}$.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: use these arrows to describe lines and flat surfaces (planes) in space. The cross product gives a plane’s facing direction.'
			},
			changes: ['− panels', '~ solar panel summary'],
			metrics: { vec: '(−3, 0, 6)', len: '≈ 6.7', area: '≈ 6.7' },
			scene: {
				entities: {
					...axes3(FA),
					...solar(FA),
					face: isoVector(FA, MID, add(MID, N), {
						tone: 'result',
						width: 4,
						label: '$\\mathbf{a} \\times \\mathbf{b} = (-3, 0, 6)$',
						nudge: [80, 0]
					}),
					hand: handRule(650, 300, { from: 'a', to: 'b' }),
					sum: text(650, 130, 'area $= |\\mathbf{a} \\times \\mathbf{b}| \\approx 6.7$ m²', {
						size: 20
					})
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question: 'How long is the 3D vector $(2, 3, 6)$?',
			answer: 7,
			explain: '$\\sqrt{2^2 + 3^2 + 6^2} = \\sqrt{4 + 9 + 36} = \\sqrt{49} = 7$.'
		},
		{
			kind: 'choice',
			question: 'Which is true about $\\mathbf{a} \\times \\mathbf{b}$?',
			choices: [
				{ text: 'It is a number, like the dot product' },
				{
					text: 'It is a vector at right angles to both $\\mathbf{a}$ and $\\mathbf{b}$',
					correct: true
				},
				{ text: 'It points halfway between $\\mathbf{a}$ and $\\mathbf{b}$' }
			],
			explain:
				'The cross product is a vector perpendicular to both, with length equal to the parallelogram’s area. The dot product is the one that gives a number.'
		}
	]
};

export default lesson;
