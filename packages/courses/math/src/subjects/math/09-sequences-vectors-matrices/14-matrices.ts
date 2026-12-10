import type { Entity } from '@dfs/engine';
import { card, counter, matrix, matrixCell, panel, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/09-sequences-vectors-matrices/14-matrices.md
 * The order matrix keeps the id `Q` and the price matrix `P` from step to
 * step, so they slide and grow instead of popping. The "row swings down
 * beside the column" animation is shown as the row highlighted with the
 * pairs written out beside the price column. In step 6 the entries of QP
 * are separate text entities (e00…e11) laid over a blank matrix so they
 * can be tapped.
 */

type Entities = Record<string, Entity>;

const QROWS = [
	['2', '3'],
	['1', '4']
];
const PROWS = [
	['10', '12'],
	['15', '12']
];
const QP = [
	[65, 60],
	[70, 60]
];
const NAMES = ['Asha', 'Ben'];
const CAFES = ['Café 1', 'Café 2'];

/** A row of `n` counters of one style, starting at x. */
function icons(id: string, n: number, x: number, y: number, style: 'cup' | 'samosa'): Entities {
	const out: Entities = {};
	for (let i = 0; i < n; i++) out[`${id}${i}`] = counter(x + i * 34, y, { style, r: 14 });
	return out;
}

const bigQ = (o: Record<string, unknown> = {}) =>
	matrix(200, 200, QROWS, {
		bracket: 'round',
		rowLabels: NAMES,
		colLabels: ['tea', 'samosa'],
		...o
	});

/** Step 6: Q · P = QP, with entry (r, c) lit up and its sum written out. */
function product(r: number, c: number): Entities {
	const qp = matrix(
		560,
		190,
		[
			['', ''],
			['', '']
		],
		{
			bracket: 'round',
			colLabels: CAFES,
			highlight: [[r, c]],
			tone: 'result',
			cellW: 64
		}
	);
	const cells: Entities = {};
	for (let i = 0; i < 2; i++)
		for (let j = 0; j < 2; j++) {
			const p = matrixCell(qp, i, j);
			cells[`e${i}${j}`] = text(p.x, p.y, String(QP[i]![j]), { size: 20, bold: false });
		}
	const q = QROWS[r]!;
	const sum = `${NAMES[r]} at ${CAFES[c]}: $${q[0]} \\times ${PROWS[0]![c]} + ${q[1]} \\times ${PROWS[1]![c]} = ${QP[r]![c]}$`;
	return {
		Q: matrix(170, 190, QROWS, {
			bracket: 'round',
			rowLabels: NAMES,
			rowHighlight: r
		}),
		P: matrix(330, 190, PROWS, {
			bracket: 'round',
			colLabels: CAFES,
			colHighlight: c,
			cellW: 64
		}),
		eq: text(445, 190, '$=$', { size: 26 }),
		qp,
		...cells,
		calc: panel(170, 300, 460, [sum], { size: 18 })
	};
}

const lesson: LessonInput = {
	id: 'matrices',
	title: 'Matrices: adding and multiplying',
	summary: "Work out two friends' bills at two cafés in one go, and see why matrix order matters.",
	minutes: 9,
	level: 'advanced',
	version: 1,
	requires: ['vectors'],
	metrics: [
		{ key: 'size', label: 'Size' },
		{ key: 'asha', label: 'Asha’s bill' },
		{ key: 'ben', label: 'Ben’s bill' }
	],
	goals: [
		{ text: 'Read a matrix: rows, columns, size', step: 2 },
		{ text: 'Add matrices and multiply them by a number', step: 3 },
		{ text: 'Multiply a matrix by a column: row times column', step: 4 },
		{ text: 'Multiply two matrices, and know that $AB \\ne BA$ in general', step: 7 }
	],
	steps: [
		{
			short: 'Who pays what?',
			chapter: 'problem',
			title: 'Who pays what?',
			body: [
				'Asha orders 2 teas and 3 samosas. Ben orders 1 tea and 4 samosas. At Café 1, tea costs ₹10 and a samosa costs ₹15.',
				'How much does each of them pay? Then: what if they go to a second café with different prices?'
			],
			changes: ['+ order cards', '+ price board', '+ question'],
			metrics: { size: '?', asha: '?', ben: '?' },
			scene: {
				entities: {
					cardA: card(190, 100, 'Asha: 2 teas, 3 samosas', { w: 250, h: 50, size: 17 }),
					...icons('ta', 2, 100, 160, 'cup'),
					...icons('sa', 3, 190, 160, 'samosa'),
					cardB: card(190, 240, 'Ben: 1 tea, 4 samosas', { w: 250, h: 50, size: 17 }),
					...icons('tb', 1, 100, 300, 'cup'),
					...icons('sb', 4, 156, 300, 'samosa'),
					price: panel(520, 110, 240, ['tea ₹10', 'samosa ₹15'], { title: 'Café 1', size: 20 }),
					q: text(400, 390, 'Asha pays ₹? Ben pays ₹?', { size: 24, tone: 'unknown' })
				}
			}
		},
		{
			short: 'A grid of numbers',
			chapter: 'explore',
			title: 'Put the orders in a matrix',
			body: [
				'Write the orders as a rectangle of numbers. Each <b>row</b> is a person; each <b>column</b> is an item. A rectangle of numbers like this is a <b>matrix</b>.',
				'This one has 2 rows and 2 columns, so its <b>size</b> is $2 \\times 2$ (rows first). The number in row 2, column 1 is 1: Ben’s teas.'
			],
			changes: ['~ order cards → matrix Q with labels'],
			metrics: { size: '2 × 2', asha: '?', ben: '?' },
			scene: {
				entities: {
					Q: matrix(400, 210, QROWS, {
						bracket: 'round',
						rowLabels: NAMES,
						colLabels: ['tea', 'samosa'],
						name: '$Q =$',
						highlight: [[1, 0]],
						cellW: 70,
						cellH: 54,
						size: 26
					}),
					note: text(400, 330, 'row 2, column 1: Ben’s teas', { size: 18, tone: 'given' }),
					sz: text(400, 380, '2 rows × 2 columns: size $2 \\times 2$', { size: 18, bold: false })
				}
			}
		},
		{
			short: 'Adding',
			chapter: 'technique',
			title: 'Add matching entries',
			body: [
				'On Tuesday they order again. To get the total for both days, add the entries in <b>matching places</b>: Asha’s teas with Asha’s teas, and so on. You can only add matrices of the same size.',
				'If they order exactly double on another day, multiply <b>every</b> entry by 2.'
			],
			changes: ['+ Tuesday matrix', '+ sum matrix', '+ doubled matrix'],
			metrics: { size: '2 × 2', asha: '?', ben: '?' },
			scene: {
				entities: {
					mon: text(160, 90, 'Monday', { size: 18, tone: 'muted' }),
					Q: matrix(160, 160, QROWS, { bracket: 'round' }),
					plus: text(260, 160, '$+$', { size: 26 }),
					tue: text(360, 90, 'Tuesday', { size: 18, tone: 'muted' }),
					T: matrix(
						360,
						160,
						[
							['1', '1'],
							['2', '0']
						],
						{ bracket: 'round' }
					),
					eq: text(460, 160, '$=$', { size: 26 }),
					tot: text(560, 90, 'both days', { size: 18, tone: 'muted' }),
					S: matrix(
						560,
						160,
						[
							['3', '4'],
							['3', '4']
						],
						{
							bracket: 'round',
							highlight: [
								[0, 0],
								[0, 1],
								[1, 0],
								[1, 1]
							],
							tone: 'result'
						}
					),
					dbl: text(280, 320, '2 × Monday $=$', { size: 22 }),
					D: matrix(
						450,
						320,
						[
							['4', '6'],
							['2', '8']
						],
						{
							bracket: 'round',
							highlight: [
								[0, 0],
								[0, 1],
								[1, 0],
								[1, 1]
							],
							tone: 'given'
						}
					)
				}
			}
		},
		{
			short: 'Row times column',
			chapter: 'derive',
			title: 'A bill is a row times a column',
			body: [
				'Asha’s bill: 2 teas at ₹10 plus 3 samosas at ₹15. That is $2 \\times 10 + 3 \\times 15 = $ <b>₹65</b>.',
				'Look at what we did: take Asha’s <b>row</b>, pair each number with the matching number in the price <b>column</b>, multiply the pairs and add. This is how a matrix multiplies a column.'
			],
			changes: [
				'− Tuesday and sum',
				'+ price column',
				'+ row-to-column pairing animation',
				'+ panel'
			],
			metrics: { size: '2 × 2', asha: 65, ben: '?' },
			scene: {
				entities: {
					Q: bigQ({ rowHighlight: 0 }),
					P: matrix(380, 200, [['10'], ['15']], {
						bracket: 'round',
						colLabels: ['Café 1'],
						highlight: [
							[0, 0],
							[1, 0]
						],
						cellW: 64
					}),
					p1: text(560, 178, 'tea: $2 \\times 10 = 20$', { size: 18, tone: 'given' }),
					p2: text(560, 222, 'samosa: $3 \\times 15 = 45$', { size: 18, tone: 'given' }),
					calc: panel(150, 310, 500, ['Asha: $2 \\times 10 + 3 \\times 15 = 20 + 45 = 65$'], {
						size: 19
					})
				}
			}
		},
		{
			short: 'Ben’s bill',
			chapter: 'predict',
			title: 'Ben’s bill',
			body: ['Now Ben’s row. Pair it with the price column the same way.'],
			changes: ['~ highlight Ben’s row', '+ result column'],
			metrics: { size: '2 × 2', asha: 65, ben: '?' },
			predict: {
				question: 'What does Ben pay?',
				choices: [
					{ text: '₹70', correct: true },
					{
						text: '₹55',
						hint: 'That pairs Ben’s tea with the samosa price. Match tea with tea: 1 × 10.'
					},
					{ text: '₹25', hint: 'That adds the prices once each. Multiply by how many he bought.' }
				]
			},
			scene: {
				entities: {
					Q: bigQ({ rowHighlight: 1 }),
					P: matrix(380, 200, [['10'], ['15']], {
						bracket: 'round',
						colLabels: ['Café 1'],
						cellW: 64
					}),
					eq: text(460, 200, '$=$', { size: 26 }),
					R: matrix(540, 200, [['65'], ['?']], { bracket: 'round', cellW: 64 })
				}
			},
			live: ({ revealed }) =>
				revealed
					? {
							scene: {
								entities: {
									Q: bigQ({ rowHighlight: 1 }),
									P: matrix(380, 200, [['10'], ['15']], {
										bracket: 'round',
										colLabels: ['Café 1'],
										cellW: 64
									}),
									eq: text(460, 200, '$=$', { size: 26 }),
									R: matrix(540, 200, [['65'], ['70']], {
										bracket: 'round',
										cellW: 64,
										highlight: [[1, 0]],
										tone: 'result'
									}),
									calc: panel(
										150,
										300,
										500,
										[
											'Ben: $1 \\times 10 + 4 \\times 15 = 70$',
											'$\\begin{pmatrix} 2 & 3 \\\\ 1 & 4 \\end{pmatrix}\\begin{pmatrix} 10 \\\\ 15 \\end{pmatrix} = \\begin{pmatrix} 65 \\\\ 70 \\end{pmatrix}$'
										],
										{ size: 19, lineH: 50 }
									)
								}
							},
							metrics: { size: '2 × 2', asha: 65, ben: 70 }
						}
					: {}
		},
		{
			short: 'Two cafés',
			chapter: 'technique',
			title: 'Multiply two matrices',
			body: [
				'Add Café 2’s prices as a second column. Now each answer is <b>one person’s row times one café’s column</b>: the entry in row $r$, column $c$ uses row $r$ of the left matrix and column $c$ of the right.',
				'Asha at Café 2: $2 \\times 12 + 3 \\times 12 = 60$. Café 2 is cheaper for both of them.'
			],
			callout: {
				kind: 'concept',
				text: 'To multiply, the rows of the left matrix must be as long as the columns of the right one: ($2 \\times$ <b>2</b>) times (<b>2</b> $\\times 2$). The outer numbers give the answer’s size.'
			},
			changes: [
				'~ price column → 2 × 2 price matrix P',
				'~ result → 2 × 2',
				'+ highlight of one entry'
			],
			metrics: { size: '2 × 2', asha: 65, ben: 70 },
			interact: {
				kind: 'tap',
				key: 'cell',
				label: 'Tap an entry of QP',
				mode: 'one',
				targets: ['e00', 'e01', 'e10', 'e11']
			},
			scene: { entities: product(0, 1) },
			live: (v) => {
				const m = /^e(\d)(\d)$/.exec(String(v.cell ?? ''));
				return { scene: { entities: m ? product(Number(m[1]), Number(m[2])) : product(0, 1) } };
			}
		},
		{
			short: 'Order matters',
			chapter: 'insight',
			title: '$PQ$ is not $QP$',
			body: [
				'With ordinary numbers, $3 \\times 5 = 5 \\times 3$. With matrices, swap the order and you get <b>different numbers</b>. $PQ$ mixes Café 1’s tea price with Asha’s order and Café 2’s tea price with Ben’s: it is not anyone’s bill.'
			],
			callout: {
				kind: 'warn',
				text: 'In general $AB \\ne BA$. Always keep matrices in the order the problem needs. (Sometimes one order is not even possible, when the sizes do not fit.)'
			},
			changes: ['+ PQ product', '+ breakdown of entry 32'],
			metrics: { size: '2 × 2', asha: 65, ben: 70 },
			scene: {
				entities: {
					qpn: text(115, 90, '$QP$', { size: 22, tone: 'result' }),
					qp: matrix(
						115,
						170,
						[
							['65', '60'],
							['70', '60']
						],
						{
							bracket: 'round',
							highlight: [
								[0, 0],
								[0, 1],
								[1, 0],
								[1, 1]
							],
							tone: 'result'
						}
					),
					qpl: text(115, 245, 'bills', { size: 18, tone: 'result' }),
					pqn: text(240, 170, '$PQ =$', { size: 22, tone: 'error' }),
					P: matrix(360, 170, PROWS, { bracket: 'round', rowHighlight: 0, tone: 'error' }),
					Q: matrix(500, 170, QROWS, { bracket: 'round', colHighlight: 0, tone: 'error' }),
					eq: text(588, 170, '$=$', { size: 26 }),
					pq: matrix(
						680,
						170,
						[
							['32', '78'],
							['42', '93']
						],
						{ bracket: 'round', highlight: [[0, 0]], tone: 'error' }
					),
					pql: text(680, 245, '?', { size: 24, tone: 'error' }),
					calc: panel(
						120,
						290,
						560,
						[
							'$32 = 10 \\times 2 + 12 \\times 1$',
							'= tea price at Café 1 × Asha’s teas',
							'+ tea price at Café 2 × Ben’s teas'
						],
						{ size: 18 }
					)
				}
			}
		},
		{
			short: 'Identity',
			chapter: 'insight',
			title: 'The identity matrix',
			body: [
				'The matrix with 1s down the diagonal and 0s elsewhere is the <b>identity matrix</b> $I$. Multiplying by it changes nothing, from either side: $IQ = QI = Q$.',
				'It plays the part that the number 1 plays in ordinary multiplication.'
			],
			changes: ['− PQ', '+ identity matrix and checks'],
			metrics: { size: '2 × 2', asha: 65, ben: 70 },
			scene: {
				entities: {
					I: matrix(
						200,
						200,
						[
							['1', '0'],
							['0', '1']
						],
						{
							bracket: 'round',
							name: '$I =$',
							highlight: [
								[0, 0],
								[1, 1]
							],
							cellW: 64,
							cellH: 52,
							size: 26
						}
					),
					calc: panel(
						360,
						130,
						400,
						[
							'$IQ = Q$',
							'$QI = Q$',
							'row 1 of I × column 1 of Q',
							'$= 1 \\times 2 + 0 \\times 1 = 2$'
						],
						{ size: 19 }
					)
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A <b>matrix</b> is a rectangle of numbers; size = rows × columns.</li><li>Add (same size): add matching entries. Multiply by a number: multiply every entry.</li><li>Multiply matrices: entry (row $r$, column $c$) = row $r$ of the left times column $c$ of the right, pair up, multiply, add.</li><li><b>$AB \\ne BA$</b> in general. $I$ leaves any matrix unchanged.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: a $2 \\times 2$ matrix can move every point of the plane. Its columns tell you exactly how.'
			},
			changes: ['− identity', '+ summary product'],
			metrics: { size: '2 × 2', asha: 65, ben: 70 },
			scene: {
				entities: {
					...product(0, 1),
					calc: panel(170, 300, 460, ['row 1 of $Q$ × column 2 of $P$ = 60'], { size: 18 })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: '$A$ is a 2 × 3 matrix and $B$ is a 3 × 2 matrix. What size is $AB$?',
			choices: [
				{ text: '3 × 3' },
				{ text: '2 × 2', correct: true },
				{ text: 'they cannot be multiplied' }
			],
			explain:
				'Each row of $A$ (3 entries) pairs with a column of $B$ (3 entries). $A$ has 2 rows and $B$ has 2 columns, so $AB$ is 2 × 2.'
		},
		{
			kind: 'number',
			question:
				'Work out $\\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix}$$\\begin{pmatrix} 5 \\\\ 6 \\end{pmatrix}$. What is the top entry?',
			answer: 17,
			explain:
				'Top row times the column: $1 \\times 5 + 2 \\times 6 = 17$. (The bottom entry is $15 + 24 = 39$.)'
		}
	]
};

export default lesson;
