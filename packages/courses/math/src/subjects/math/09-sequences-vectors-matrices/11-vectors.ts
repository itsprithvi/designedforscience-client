import type { Entity } from '@dfs/engine';
import {
	axes,
	counter,
	panel,
	point,
	polygon,
	segment,
	sx,
	sy,
	text,
	vector,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/09-sequences-vectors-matrices/11-vectors.md
 * The grid is the storyboard's (x −4…8, y −2…6, 40 px per unit) with its
 * origin moved to (200, 330) so panels fit on the right. The squares on the
 * sides of the 3-4-5 triangle do not fit on that grid (the 3-square would go
 * below the stage), so step 5 draws them on a small copy of the triangle in
 * the right-hand column. The axes keep the id `ax` and tween to the new
 * scale in step 8. Column vectors are written with pmatrix.
 */

type Entities = Record<string, Entity>;

const F: Frame = { x: 40, y: 90, w: 480, h: 320, xmin: -4, xmax: 8, ymin: -2, ymax: 6 };
const G: Frame = { x: 60, y: 58, w: 256, h: 352, xmin: 0, xmax: 8, ymin: 0, ymax: 11 };
const X = (v: number) => sx(F, v);
const Y = (v: number) => sy(F, v);

const minus = (s: string | number) => String(s).replace(/-/g, '−');
const col = (a: string | number, b: string | number) =>
	`\\begin{pmatrix} ${a} \\\\ ${b} \\end{pmatrix}`;
const pair = (a: number, b: number) => `(${minus(a)}, ${minus(b)})`;

/** The same as `root`, in TeX. */
function texRoot(n: number): string {
	const r = Math.sqrt(n);
	if (Number.isInteger(r)) return String(r);
	return `\\sqrt{${n}} \\approx ${(Math.round(r * 100) / 100).toFixed(2)}`;
}

/** √n as an exact number when n is a square, else "√n ≈ x.xx". */
function root(n: number): string {
	const r = Math.sqrt(n);
	if (Number.isInteger(r)) return String(r);
	return `√${n} ≈ ${(Math.round(r * 100) / 100).toFixed(2)}`;
}

const plane = (): Entities => ({
	ax: axes(F, { xlabel: 'east', ylabel: 'north (1 unit = 1 km)' })
});
const home = (): Entities => ({
	H: point(F, 0, 0, { tone: 'ink', r: 8, label: 'home', labelPos: 'nw' })
});
const drone = (): Entities => ({
	drone: counter(X(3) + 24, Y(4) - 20, { style: 'drone', r: 16 })
});

const vecA = () => vector(F, [0, 0], [3, 0], { tone: 'given', width: 4, label: '$\\mathbf{a}$' });
const vecB = () =>
	vector(F, [3, 0], [3, 4], { tone: 'blue', width: 4, label: '$\\mathbf{b}$', labelSide: 'right' });
const vecAB = (label = '$\\mathbf{a} + \\mathbf{b}$') =>
	vector(F, [0, 0], [3, 4], { tone: 'result', width: 4, label });

const sumPanel = () =>
	panel(
		540,
		90,
		240,
		[`$${col(3, 0)} + ${col(0, 4)}$`, `$= ${col('3 + 0', '0 + 4')} = ${col(3, 4)}$`],
		{ lineH: 60, size: 16, highlight: 1 }
	);

const routes = (revealed: boolean): Entities => ({
	...(revealed
		? {
				rectA: polygon([0, 0, 3, 0, 3, 4, 0, 4], { frame: F, tone: 'result', fill: 0.1, width: 0 })
			}
		: {}),
	...plane(),
	...home(),
	a: vecA(),
	b: vecB(),
	ab: vecAB(),
	b2: vector(F, [0, 0], [0, 4], {
		tone: 'blue',
		width: 4,
		ghost: !revealed,
		label: '$\\mathbf{b}$',
		labelSide: 'left'
	}),
	a2: vector(F, [0, 4], [3, 4], {
		tone: 'given',
		width: 4,
		ghost: !revealed,
		label: '$\\mathbf{a}$'
	}),
	...drone(),
	...(revealed
		? {
				same: text(660, 200, '$\\mathbf{a} + \\mathbf{b} = \\mathbf{b} + \\mathbf{a}$', {
					size: 24,
					tone: 'result'
				}),
				both: text(660, 250, 'both routes end at (3, 4)', { size: 17, bold: false })
			}
		: { q: text(660, 200, 'b then a ends at ?', { size: 22, tone: 'unknown' }) })
});

/** Step 6: p then q, with the tip of q dragged to (qx, qy). */
function addLive(qx: number, qy: number) {
	const n = qx * qx + qy * qy;
	const path = Math.sqrt(5) + Math.hypot(qx - 2, qy - 1);
	return {
		scene: {
			entities: {
				...plane(),
				...home(),
				p: vector(F, [0, 0], [2, 1], {
					tone: 'given',
					width: 4,
					label: '$\\mathbf{p}$',
					labelSide: 'right'
				}),
				ab: vector(F, [0, 0], [qx, qy], { tone: 'result', width: 4 }),
				q: vector(F, [2, 1], [qx, qy], {
					tone: 'blue',
					width: 4,
					label: '$\\mathbf{q}$',
					labelSide: 'right'
				}),
				qtip: point(F, qx, qy, { tone: 'blue', r: 9 }),
				work: panel(
					540,
					90,
					240,
					[`$${col(2, 1)} + ${col(qx - 2, qy - 1)} = ${col(qx, qy)}$`, `length $= ${texRoot(n)}$`],
					{ lineH: 60, size: 16, highlight: 1 }
				),
				hint: text(660, 270, 'Drag the tip of q.', { size: 16, tone: 'muted', bold: false })
			}
		},
		metrics: {
			vec: pair(qx, qy),
			path: `≈ ${(Math.round(path * 10) / 10).toFixed(1)} km`,
			length: `${root(n)} km`
		}
	};
}

const kTex = (k: number) => (k === 1 ? '' : k === -1 ? '-' : String(k));

function scaleLive(k: number) {
	return {
		scene: {
			entities: {
				...plane(),
				a: vector(F, [0, 0], [2, 1], {
					tone: 'given',
					width: 4,
					label: '$\\mathbf{a}$',
					labelSide: 'right'
				}),
				ka: vector(F, [0, 0], [2 * k, k], { tone: 'result', width: 3, dashed: true }),
				kv: text(660, 110, `$k = ${k}$`, { size: 22 }),
				kc: text(660, 165, `$k\\mathbf{a} = ${col(2 * k, k)}$`, { size: 20, tone: 'result' }),
				kn: text(
					660,
					210,
					k < 0 ? 'points backwards' : k === 0 ? 'no arrow at all' : 'same direction',
					{
						size: 16,
						tone: 'muted',
						bold: false
					}
				),
				work: panel(
					540,
					250,
					240,
					[
						'$\\mathbf{a} - \\mathbf{b} = \\mathbf{a} + (-\\mathbf{b})$',
						`$${col(4, 1)} - ${col(1, 3)} = ${col(3, -2)}$`
					],
					{ lineH: 60, size: 16, highlight: 1 }
				),
				// Label at the middle of k·a, nudged to its upper-left side.
				kk: text(X(k) - 11, Y(k / 2) - 22, `$${kTex(k)}\\mathbf{a}$`, {
					size: 16,
					tone: 'result'
				})
			}
		}
	};
}

/** Recap inset: a, 2a and −a as three short arrows. */
const Fi: Frame = { x: 560, y: 270, w: 200, h: 90, xmin: -3.5, xmax: 6.5, ymin: -0.5, ymax: 2.5 };

const lesson: LessonInput = {
	id: 'vectors',
	title: 'Vectors: tip to tail',
	summary: 'Add movements by chaining arrows, and find how far you really travelled.',
	minutes: 9,
	level: 'advanced',
	version: 1,
	requires: ['the-cartesian-plane', 'pythagoras-theorem'],
	metrics: [
		{ key: 'vec', label: 'Vector' },
		{ key: 'path', label: 'Path length' },
		{ key: 'length', label: 'Length' }
	],
	goals: [
		{ text: 'Describe a vector as an arrow with components', step: 2 },
		{ text: 'Add vectors tip to tail and by components', step: 3 },
		{ text: "Find a vector's length with Pythagoras", step: 5 },
		{ text: 'Multiply a vector by a number and subtract vectors', step: 7 }
	],
	steps: [
		{
			short: 'How far?',
			chapter: 'problem',
			title: 'How far is the drone from home?',
			body: [
				'A drone takes off from home, flies <b>3 km east</b>, then <b>4 km north</b>.',
				'It has flown 7 km in total. But how far is it from home in a straight line?'
			],
			changes: ['+ axes with compass labels', '+ home point', '+ flight path', '+ "?" distance'],
			metrics: { vec: '?', path: '7 km', length: '?' },
			scene: {
				entities: {
					...plane(),
					leg1: segment(X(0), Y(0), X(3), Y(0), { tone: 'given', width: 3, dashed: true }),
					leg2: segment(X(3), Y(0), X(3), Y(4), { tone: 'blue', width: 3, dashed: true }),
					straight: segment(X(0), Y(0), X(3), Y(4), {
						tone: 'unknown',
						width: 2.5,
						dashed: true,
						label: '?'
					}),
					...home(),
					...drone()
				}
			}
		},
		{
			short: 'Name it',
			chapter: 'explore',
			title: 'An arrow with a size and a direction',
			body: [
				'A <b>vector</b> is an amount with a direction, drawn as an arrow. We write it with its <b>components</b>: how far across and how far up, stacked in a column, $\\begin{pmatrix} 3 \\\\ 0 \\end{pmatrix}$, or as $(3, 0)$.',
				'Where the arrow starts does not matter. Slide it anywhere without turning or stretching it, and it is <b>the same vector</b>: 3 across, 0 up.'
			],
			callout: {
				kind: 'concept',
				text: 'Vectors are printed in bold ($\\mathbf{a}$) or written with an arrow or line ($\\vec{a}$, $\\underline{a}$).'
			},
			changes: ['~ first leg → vector a', '+ ghost copies of a'],
			metrics: { vec: '(3, 0)', path: '7 km', length: '?' },
			scene: {
				entities: {
					...plane(),
					leg2: segment(X(3), Y(0), X(3), Y(4), { tone: 'blue', width: 3, dashed: true }),
					...home(),
					a: vector(F, [0, 0], [3, 0], { tone: 'given', width: 4 }),
					aname: text(X(1.5), Y(0) - 34, `$\\mathbf{a} = ${col(3, 0)}$`, {
						size: 18,
						tone: 'given'
					}),
					g1: vector(F, [-3, 2], [0, 2], { tone: 'given', ghost: true, width: 4 }),
					g1l: text(X(-1.5), Y(2) - 22, 'still $\\mathbf{a}$', { size: 16, tone: 'given' }),
					g2: vector(F, [1, 5], [4, 5], { tone: 'given', ghost: true, width: 4 }),
					g2l: text(X(2.5), Y(5) - 22, 'still $\\mathbf{a}$', { size: 16, tone: 'given' }),
					...drone()
				}
			}
		},
		{
			short: 'Tip to tail',
			chapter: 'explore',
			title: 'Adding means "then"',
			body: [
				'Do $\\mathbf{a}$, then do $\\mathbf{b}$: put the tail of $\\mathbf{b}$ on the tip of $\\mathbf{a}$. The <b>sum</b> $\\mathbf{a} + \\mathbf{b}$ is the single arrow from the very start to the very end.',
				'In components, add across with across and up with up: $\\begin{pmatrix} 3 \\\\ 4 \\end{pmatrix}$.'
			],
			changes: ['− ghosts', '+ vector b at the tip of a', '+ result arrow a + b', '+ panel'],
			metrics: { vec: '(3, 4)', path: '7 km', length: '?' },
			scene: {
				entities: {
					...plane(),
					...home(),
					a: vecA(),
					b: vecB(),
					ab: vecAB(),
					...drone(),
					work: sumPanel()
				}
			}
		},
		{
			short: 'Order?',
			chapter: 'predict',
			title: 'b first, then a?',
			body: ['What if the drone flies 4 km north first, then 3 km east?'],
			changes: ['+ second route b then a'],
			metrics: { vec: '?', path: '7 km', length: '?' },
			predict: {
				question: 'Flying b first, then a, ends…',
				choices: [
					{ text: 'at the same point (3, 4)', correct: true },
					{
						text: 'at a different point',
						hint: 'Count the total across and total up for each route.'
					}
				]
			},
			scene: { entities: routes(false) },
			live: ({ revealed }) => ({
				scene: { entities: routes(revealed) },
				metrics: { vec: revealed ? '(3, 4)' : '?', path: '7 km', length: '?' }
			})
		},
		{
			short: 'Length',
			chapter: 'derive',
			title: 'Pythagoras gives the length',
			body: [
				'The components make a right-angled triangle. The arrow is the longest side. By Pythagoras, its length is $\\sqrt{3^2 + 4^2} = \\sqrt{25} = $ <b>5 km</b>.',
				'The length (or <b>magnitude</b>) of $\\begin{pmatrix} x \\\\ y \\end{pmatrix}$ is written $\\left|\\begin{pmatrix} x \\\\ y \\end{pmatrix}\\right| = \\sqrt{x^2 + y^2}$.'
			],
			callout: {
				kind: 'warn',
				text: 'The drone flew 3 + 4 = 7 km, but it is only 5 km from home. Lengths of vectors do not add like ordinary numbers: $|\\mathbf{a} + \\mathbf{b}|$ is usually less than $|\\mathbf{a}| + |\\mathbf{b}|$. They are equal only when both arrows point the same way.'
			},
			changes: ['− second route', '+ shaded triangle and side squares', '~ panel'],
			metrics: { vec: '(3, 4)', path: '7 km', length: '5 km' },
			scene: {
				entities: {
					tri: polygon([0, 0, 3, 0, 3, 4], { frame: F, tone: 'accent', fill: 0.2, width: 0 }),
					...plane(),
					rt: polygon([2.7, 0, 2.7, 0.3, 3, 0.3], { frame: F, open: true, tone: 'ink', width: 2 }),
					...home(),
					a: vecA(),
					b: vecB(),
					ab: vecAB('$5$ km'),
					...drone(),
					work: panel(
						540,
						90,
						240,
						[
							'$|\\mathbf{a} + \\mathbf{b}|^2 = 3^2 + 4^2 = 25$',
							'$|\\mathbf{a} + \\mathbf{b}| = 5$ km'
						],
						{ size: 16, highlight: 1 }
					),
					s9: polygon([630, 350, 684, 350, 684, 404, 630, 404], {
						tone: 'given',
						fill: 0.25,
						label: '9'
					}),
					s16: polygon([684, 350, 756, 350, 756, 278, 684, 278], {
						tone: 'blue',
						fill: 0.25,
						label: '16'
					}),
					s25: polygon([630, 350, 684, 278, 612, 224, 558, 296], {
						tone: 'result',
						fill: 0.25,
						label: '25'
					}),
					st: polygon([630, 350, 684, 350, 684, 278], { tone: 'accent', fill: 0.35 })
				}
			}
		},
		{
			short: 'Any two vectors',
			chapter: 'technique',
			title: 'Add components, then measure',
			body: [
				'The arrows do not need to point along the axes. $\\begin{pmatrix} 2 \\\\ 1 \\end{pmatrix} + \\begin{pmatrix} 1 \\\\ 3 \\end{pmatrix} = \\begin{pmatrix} 3 \\\\ 4 \\end{pmatrix}$: the same end point as before, by a different route.'
			],
			changes: ['− triangle', '+ vectors p and q', '~ panel'],
			metrics: { vec: '(3, 4)', path: '≈ 5.4 km', length: '5 km' },
			interact: {
				kind: 'drag',
				handles: [
					{
						target: 'qtip',
						label: 'tip of q',
						frame: F,
						x: { key: 'qx', min: -4, max: 8, step: 1, value: 3 },
						y: { key: 'qy', min: -2, max: 6, step: 1, value: 4 }
					}
				]
			},
			scene: { entities: {} },
			live: (v) => addLive(Math.round(Number(v.qx)), Math.round(Number(v.qy)))
		},
		{
			short: 'Stretch, subtract',
			chapter: 'technique',
			title: 'Multiply by a number; subtract',
			body: [
				'Multiplying by a number $k$ stretches the arrow: $2\\mathbf{a}$ is twice as long, same direction. $-\\mathbf{a}$ is the same length, <b>opposite direction</b>. Multiply each component by $k$.',
				'To subtract, add the reverse: $\\mathbf{a} - \\mathbf{b} = \\mathbf{a} + (-\\mathbf{b})$. In components, subtract across from across and up from up.'
			],
			changes: ['− p and q', '+ vector a with slider k', '+ panel for subtraction'],
			metrics: { vec: '(3, −2)', path: '—', length: '√13' },
			interact: {
				kind: 'slider',
				controls: [{ key: 'k', label: 'k', min: -2, max: 3, step: 0.5, value: 2 }]
			},
			scene: { entities: {} },
			live: (v) => scaleLive(Number(v.k))
		},
		{
			short: 'From A to B',
			chapter: 'technique',
			title: 'The vector from A to B',
			body: [
				'To get from A to B, subtract: (end) − (start). From A(1, 2) to B(7, 10) the vector is $\\begin{pmatrix} 6 \\\\ 8 \\end{pmatrix}$.',
				'Its length is $\\sqrt{6^2 + 8^2} = \\sqrt{100} = $ <b>10</b>. That is the distance between the points.'
			],
			changes: ['~ axes rescaled', '+ points A, B', '+ vector AB with components', '~ panel'],
			metrics: { vec: '(6, 8)', path: '—', length: 10 },
			scene: {
				entities: {
					ax: axes(G),
					AB: vector(G, [1, 2], [7, 10], {
						tone: 'result',
						width: 4,
						components: true,
						componentLabels: ['', '8 up']
					}),
					A: point(G, 1, 2, { tone: 'ink', r: 8, label: 'A(1, 2)', labelPos: 'se' }),
					B: point(G, 7, 10, { tone: 'ink', r: 8, label: 'B(7, 10)', labelPos: 'nw' }),
					across: text(sx(G, 5), sy(G, 2) + 20, '6 across', {
						size: 15,
						tone: 'result',
						bold: false
					}),
					work: panel(
						370,
						130,
						410,
						[
							`$\\overrightarrow{AB} = B - A = ${col('7 - 1', '10 - 2')} = ${col(6, 8)}$`,
							'$|\\overrightarrow{AB}| = \\sqrt{36 + 64} = 10$'
						],
						{ lineH: 60, size: 18, highlight: 1 }
					)
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A <b>vector</b> has a size and a direction; write it as components $\\begin{pmatrix} x \\\\ y \\end{pmatrix}$.</li><li>Add tip to tail, or add the components: $\\begin{pmatrix} a \\\\ b \\end{pmatrix} + \\begin{pmatrix} c \\\\ d \\end{pmatrix} = \\begin{pmatrix} a + c \\\\ b + d \\end{pmatrix}$.</li><li>Length: $\\sqrt{x^2 + y^2}$. Lengths do not add like ordinary numbers.</li><li>$k\\mathbf{a}$ stretches (and reverses if $k < 0$); $\\mathbf{a} - \\mathbf{b} = \\mathbf{a} + (-\\mathbf{b})$.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: how much of one vector points along another? That is the dot product.'
			},
			changes: ['− A, B', '~ back to drone picture', '+ inset'],
			metrics: { vec: '(3, 4)', path: '7 km', length: '5 km' },
			scene: {
				entities: {
					...plane(),
					...home(),
					a: vecA(),
					b: vecB(),
					ab: vecAB('$5$ km'),
					...drone(),
					it: text(660, 240, 'stretch and reverse', { size: 16, tone: 'muted', bold: false }),
					i1: vector(Fi, [0, 2], [3, 2], { tone: 'given', label: '$\\mathbf{a}$' }),
					i2: vector(Fi, [0, 1], [6, 1], {
						tone: 'result',
						label: '$2\\mathbf{a}$',
						labelAt: 0.75
					}),
					i3: vector(Fi, [0, 0], [-3, 0], { tone: 'error', label: '$-\\mathbf{a}$' })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question: 'How long is the vector $\\begin{pmatrix} 5 \\\\ 12 \\end{pmatrix}$?',
			answer: 13,
			explain: '$\\sqrt{5^2 + 12^2} = \\sqrt{169} = 13$.'
		},
		{
			kind: 'choice',
			question: 'A is (1, 2) and B is (4, −2). What is $\\overrightarrow{AB}$?',
			choices: [
				{ text: '$\\begin{pmatrix} 5 \\\\ 0 \\end{pmatrix}$' },
				{ text: '$\\begin{pmatrix} 3 \\\\ -4 \\end{pmatrix}$', correct: true },
				{ text: '$\\begin{pmatrix} -3 \\\\ 4 \\end{pmatrix}$' }
			],
			explain:
				'Go from A to B: B − A $= (4 - 1, -2 - 2) = (3, -4)$. A − B points the wrong way; adding the points means nothing here.'
		}
	]
};

export default lesson;
