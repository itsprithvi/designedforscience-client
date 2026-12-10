import type { Entity, Tone } from '@dfs/engine';
import { grid, panel, segment, text, type GridRegion } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/01-number-sense/07-visual-multiplication.md
 * The hall is one `grid` (id `hall`) throughout; pieces are grid regions.
 * The pieces are too small to hold "20 × 4 = 80" at a readable size, so
 * each piece shows its product and the panel shows the full equations.
 */

type Entities = Record<string, Entity>;

const GX = 70;
const GY = 80;
const C = 14;

interface Piece {
	r0: number;
	r1: number;
	c0: number;
	c1: number;
	tone: Tone;
	label: string;
}

const PIECES: Piece[] = [
	{ r0: 0, r1: 20, c0: 0, c1: 10, tone: 'blue', label: '200' },
	{ r0: 0, r1: 20, c0: 10, c1: 14, tone: 'given', label: '80' },
	{ r0: 20, r1: 23, c0: 0, c1: 10, tone: 'teal', label: '30' },
	{ r0: 20, r1: 23, c0: 10, c1: 14, tone: 'accent', label: '12' }
];

/** The four pieces, with optional per-piece tone/label overrides. */
const regions = (
	o: { tone?: (i: number) => Tone; label?: (i: number) => string | undefined } = {}
): GridRegion[] =>
	PIECES.map((p, i) => ({
		r0: p.r0,
		r1: p.r1,
		c0: p.c0,
		c1: p.c1,
		tone: o.tone ? o.tone(i) : p.tone,
		label: o.label ? o.label(i) : undefined
	}));

const hall = (o: Record<string, unknown> = {}) => ({
	hall: grid(GX, GY, 23, 14, { cell: C, ...o })
});

/** Edge labels for the split: 20 and 3 on the left, 10 and 4 on top. */
const rowLabels = (): Entities => ({
	l20: text(GX - 16, GY + 10 * C, '20', { size: 18, anchor: 'end', tone: 'blue' }),
	l3: text(GX - 16, GY + 21.5 * C, '3', { size: 18, anchor: 'end', tone: 'given' })
});
const colLabels = (cell = C, y = GY): Entities => ({
	t10: text(GX + 5 * cell, y - 18, '10', { size: 18 }),
	t4: text(GX + 12 * cell, y - 18, '4', { size: 18 })
});

const q = (s: string, tone: Tone) => ({ q: text(170, 30, s, { size: 26, tone }) });

const LINES = [
	'$23 = 20 + 3$',
	'$14 = 10 + 4$',
	'$20 \\times 10 = 200$',
	'$20 \\times 4 = 80$',
	'$3 \\times 10 = 30$',
	'$3 \\times 4 = 12$',
	'$200 + 80 + 30 + 12 = 322$'
];
const work = (n: number, highlight?: number) => ({
	work: panel(345, 60, 415, LINES.slice(0, n), { highlight })
});

/** Pad a number with invisible digits so a column of numbers lines up on the right. */
const pad = (n: number, width = 3) => {
	const s = String(n);
	return s.length < width ? `\\phantom{${'0'.repeat(width - s.length)}}${s}` : s;
};

const lesson: LessonInput = {
	id: 'visual-multiplication',
	title: 'Multiplication with area grids',
	summary:
		'Cut a big grid into four friendly pieces and multiply any two numbers without a times table past 9 × 9.',
	minutes: 8,
	level: 'beginner',
	version: 1,
	requires: ['place-value', 'properties-of-operations'],
	metrics: [
		{ key: 'rows', label: 'Rows' },
		{ key: 'cols', label: 'Columns' },
		{ key: 'pieces', label: 'Pieces' },
		{ key: 'total', label: 'Total' }
	],
	goals: [
		{ text: 'See a multiplication as a grid of rows and columns', step: 2 },
		{ text: 'Split a grid by place value into four friendly pieces', step: 6 },
		{
			text: 'Explain why adding the pieces gives the answer, and link it to the column method',
			step: 9
		}
	],
	steps: [
		{
			short: 'The question',
			chapter: 'problem',
			title: 'How many chairs are in 23 rows of 14?',
			body: [
				'A hall has 23 rows of chairs. Each row has 14 chairs. Every square in the grid is one chair.',
				'You could count all the squares one by one. But there is a faster way that never needs a times table bigger than 9 × 9.'
			],
			changes: ['+ grid of 23 rows and 14 columns', '+ question 23 × 14 = ?'],
			metrics: { rows: 23, cols: 14, pieces: '?', total: '?' },
			scene: {
				entities: {
					...hall({ leftLabel: '23', topLabel: '14' }),
					...q('$23 \\times 14 = ?$', 'unknown')
				}
			}
		},
		{
			short: 'Rows times columns',
			chapter: 'explore',
			title: 'A grid is a multiplication',
			body: [
				'Look at a small grid first: 3 rows, with 4 squares in each row. That is 3 groups of 4, so it holds $3 \\times 4 = 12$ squares.',
				'Any grid works the same way. <b>Rows × squares in each row = all the squares.</b> The number of squares covering a shape is called its <b>area</b>.'
			],
			callout: {
				kind: 'concept',
				text: 'A grid with 23 rows of 14 holds $23 \\times 14$ squares. That is what we need to find.'
			},
			changes: ['+ small 3 × 4 grid', '+ panel line "3 × 4 = 12"'],
			metrics: { rows: 23, cols: 14, pieces: 1, total: '?' },
			scene: {
				entities: {
					...hall({
						leftLabel: '23',
						topLabel: '14',
						regions: [{ r0: 0, r1: 23, c0: 0, c1: 14, tone: 'muted' }]
					}),
					...q('$23 \\times 14 = ?$', 'unknown'),
					demo: grid(360, 100, 3, 4, { cell: 36, shaded: 12, tone: 'given' }),
					...Object.fromEntries(
						[1, 2, 3].map((r) => [
							`dl${r}`,
							text(345, 100 + (r - 0.5) * 36, String(r), { size: 18, anchor: 'end' })
						])
					),
					work: panel(320, 260, 440, ['$3$ rows of $4 = 4 + 4 + 4 = 12 = 3 \\times 4$'])
				}
			}
		},
		{
			short: 'Split the rows',
			chapter: 'explore',
			title: 'Cut 23 into tens and ones',
			body: [
				'From place value, 23 is 2 tens and 3 ones: $23 = 20 + 3$.',
				'So cut the rows there. The top part has 20 rows. The bottom part has 3 rows. No chairs are lost; the grid is only split.'
			],
			changes: ['− small grid', '+ cut line after row 20', '~ panel: 23 = 20 + 3'],
			metrics: { rows: '20 + 3', cols: 14, pieces: 2, total: '?' },
			scene: {
				entities: {
					...hall({
						topLabel: '14',
						cutRow: 20,
						regions: [
							{ r0: 0, r1: 20, c0: 0, c1: 14, tone: 'blue' },
							{ r0: 20, r1: 23, c0: 0, c1: 14, tone: 'given' }
						]
					}),
					...rowLabels(),
					...q('$23 \\times 14 = ?$', 'unknown'),
					...work(1)
				}
			}
		},
		{
			short: 'Split the columns',
			chapter: 'explore',
			title: 'Cut 14 into tens and ones',
			body: [
				'Do the same with the columns: $14 = 10 + 4$.',
				'Now the grid is cut into <b>four rectangles</b>. Each one uses only tens or ones, and you can multiply those in your head.'
			],
			changes: ['+ cut line after column 10', '+ panel line "14 = 10 + 4"'],
			metrics: { rows: '20 + 3', cols: '10 + 4', pieces: 4, total: '?' },
			scene: {
				entities: {
					...hall({ cutRow: 20, cutCol: 10, regions: regions() }),
					...rowLabels(),
					...colLabels(),
					...q('$23 \\times 14 = ?$', 'unknown'),
					...work(2)
				}
			}
		},
		{
			short: 'The big piece',
			chapter: 'predict',
			title: 'How many squares are in the $20 \\times 10$ piece?',
			body: ['The top-left piece has 20 rows, and each row has 10 squares.'],
			revealBody: [
				'That is 20 tens. From place value, 10 tens make a hundred, so 20 tens make <b>two hundred</b>: $20 \\times 10 = 200$.'
			],
			callout: {
				kind: 'tip',
				text: 'Multiplying by 10 moves every digit one place to the left: 20 becomes 200.'
			},
			changes: ['~ top-left piece labelled 200'],
			metrics: { rows: '20 + 3', cols: '10 + 4', pieces: 4, total: '?' },
			predict: {
				question: 'How many squares are in the $20 \\times 10$ piece?',
				choices: [
					{
						text: '30',
						hint: 'That is 20 + 10. Each of the 20 rows has 10 squares, so add 10 twenty times.'
					},
					{ text: '200', correct: true },
					{
						text: '2000',
						hint: 'Count the tens: 20 rows of 10 is 20 tens. How many is 20 tens?'
					}
				]
			},
			scene: { entities: {} },
			live: ({ revealed }) => ({
				scene: {
					entities: {
						...hall({
							cutRow: 20,
							cutCol: 10,
							regions: regions({
								tone: (i) => (i === 0 ? 'blue' : 'muted'),
								label: (i) => (i === 0 ? (revealed ? '200' : '?') : undefined)
							})
						}),
						...rowLabels(),
						...colLabels(),
						...q('$23 \\times 14 = ?$', 'unknown'),
						...work(2),
						rowsT: text(540, 330, '20 rows of 10', { size: 22, tone: 'blue' })
					}
				}
			})
		},
		{
			short: 'The other pieces',
			chapter: 'technique',
			title: 'Fill in all four pieces',
			body: [
				'Each piece is a small, friendly multiplication.',
				'$20 \\times 4$ is 20 rows of 4. Read it by columns instead: 4 columns of 20, and 20 is 2 tens. So it is $4 \\times 2$ tens = 8 tens = 80. $3 \\times 10 = 30$. And $3 \\times 4 = 12$.'
			],
			changes: ['~ all four pieces labelled with their products'],
			metrics: { rows: '20 + 3', cols: '10 + 4', pieces: 4, total: '?' },
			scene: {
				entities: {
					...hall({
						cutRow: 20,
						cutCol: 10,
						regions: regions({ label: (i) => PIECES[i]!.label })
					}),
					...rowLabels(),
					...colLabels(),
					...q('$23 \\times 14 = ?$', 'unknown'),
					...work(6)
				}
			}
		},
		{
			short: 'Why adding works',
			chapter: 'derive',
			title: 'Add the pieces back together',
			body: [
				'The four pieces fill the whole grid, with no gaps and no overlaps. So the whole grid holds all four counts added: $200 + 80 + 30 + 12 = 322$.',
				'This is the <b>splitting rule</b> (the distributive property) from earlier: $23 \\times 14 = (20 + 3) \\times (10 + 4)$, and every part of 23 multiplies every part of 14.'
			],
			callout: {
				kind: 'insight',
				text: 'The hall has 322 chairs. You never needed a fact bigger than $3 \\times 4$, plus some zeros.'
			},
			changes: ['+ panel line "200 + 80 + 30 + 12 = 322"', '~ question shows 322'],
			metrics: { rows: 23, cols: 14, pieces: 4, total: 322 },
			scene: {
				entities: {
					...hall({ regions: regions({ label: (i) => PIECES[i]!.label }) }),
					...rowLabels(),
					...colLabels(),
					...q('$23 \\times 14 = 322$', 'result'),
					...work(7, 6)
				}
			}
		},
		{
			short: 'The trap',
			chapter: 'insight',
			title: 'Don’t forget the side pieces',
			body: [
				'A very common mistake is to multiply tens by tens and ones by ones, then stop: $200 + 12 = 212$.',
				'The picture shows what went wrong. Two whole pieces, 80 squares and 30 squares, were never counted. $212 + 80 + 30 = 322$.'
			],
			callout: {
				kind: 'warn',
				text: 'Every part of the first number must multiply every part of the second. Two parts times two parts gives <b>four</b> pieces, not two.'
			},
			changes: ['+ red highlight on the two side pieces', '+ wrong answer 212 crossed out'],
			metrics: { rows: 23, cols: 14, pieces: 4, total: 322 },
			scene: {
				entities: {
					...hall({
						cutRow: 20,
						cutCol: 10,
						regions: regions({
							tone: (i) => (i === 1 || i === 2 ? 'error' : 'result'),
							label: (i) => PIECES[i]!.label
						})
					}),
					...rowLabels(),
					...colLabels(),
					...q('$23 \\times 14 = 322$', 'result'),
					...work(7),
					miss1: text(274, 220, 'missed!', { size: 16, tone: 'error', anchor: 'start' }),
					miss2: text(140, 416, 'missed!', { size: 16, tone: 'error' }),
					wrong: text(545, 370, '$20 \\times 10 + 3 \\times 4 = 212$ ✗', {
						size: 22,
						tone: 'error'
					}),
					strike: segment(400, 370, 690, 370, { tone: 'error', width: 3 })
				}
			}
		},
		{
			short: 'The column method',
			chapter: 'technique',
			title: 'The written method is the same grid',
			body: [
				'The column method you may have seen in school does the same thing in two lines.',
				'The first line, $23 \\times 4 = 92$, is the right-hand strip: $80 + 12$. The second line, $23 \\times 10 = 230$, is the left-hand strip: $200 + 30$. Then $92 + 230 = 322$.'
			],
			callout: {
				kind: 'insight',
				text: 'Nothing is new. The column method only adds the pieces in a different order.'
			},
			changes: ['~ horizontal cut faded, strips coloured', '~ panel shows the column method'],
			metrics: { rows: 23, cols: 14, pieces: 2, total: 322 },
			interact: {
				kind: 'slider',
				controls: [{ key: 'rows', label: 'Rows', min: 11, max: 29, value: 23 }]
			},
			scene: { entities: {} },
			live: (v) => {
				const r = Math.round(Number(v.rows));
				const cell = 12;
				const y = 70;
				const ones = r * 4;
				const tens = r * 10;
				return {
					scene: {
						entities: {
							hall: grid(GX, y, r, 14, {
								cell,
								cutCol: 10,
								regions: [
									{ r0: 0, r1: r, c0: 0, c1: 10, tone: 'blue', label: String(tens) },
									{ r0: 0, r1: r, c0: 10, c1: 14, tone: 'given', label: String(ones) }
								]
							}),
							lr: text(GX - 16, y + (r * cell) / 2, String(r), { size: 18, anchor: 'end' }),
							...colLabels(cell, y),
							q: text(170, 25, `$${r} \\times 14 = ${r * 14}$`, { size: 24, tone: 'result' }),
							work: panel(
								345,
								60,
								415,
								[
									`$\\phantom{\\times}\\;${pad(r)}$`,
									`$\\times\\;${pad(14)}$`,
									'———',
									`$\\phantom{\\times}\\;${pad(ones)}$   ($${r} \\times 4$, right strip)`,
									`$\\phantom{\\times}\\;${pad(tens)}$   ($${r} \\times 10$, left strip)`,
									'———',
									`$\\phantom{\\times}\\;${pad(r * 14)}$`
								],
								{ highlight: 6 }
							)
						}
					},
					metrics: { rows: r, cols: 14, pieces: 2, total: r * 14 }
				};
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A grid with $r$ rows of $c$ squares holds $r \\times c$ squares.</li><li>Split each number into tens and ones. The grid splits into four pieces.</li><li>Multiply each piece, then add all four.</li><li>Missing a piece is the most common mistake: two parts times two parts makes four pieces.</li><li>The column method adds the same pieces, strip by strip.</li></ul>'
			],
			callout: { kind: 'next', text: 'Next: division, which runs this picture backwards.' },
			changes: ['− panel', '~ final summary equation'],
			metrics: { rows: 23, cols: 14, pieces: 4, total: 322 },
			scene: {
				entities: {
					...hall({
						cutRow: 20,
						cutCol: 10,
						regions: regions({ label: (i) => PIECES[i]!.label })
					}),
					...rowLabels(),
					...colLabels(),
					q: text(530, 240, '$23 \\times 14 = 200 + 80 + 30 + 12 = 322$', {
						size: 24,
						tone: 'result'
					})
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'A grid splits $23 \\times 14$ into $20 \\times 10$, $20 \\times 4$, $3 \\times 10$ and $3 \\times 4$. What is $23 \\times 14$?',
			answer: 322,
			explain: '$200 + 80 + 30 + 12 = 322$.'
		},
		{
			kind: 'choice',
			question:
				'A grid for $36 \\times 12$ is split by place value. Which list gives its four pieces?',
			choices: [
				{ text: '300, 6, 20, 12' },
				{ text: '300, 60, 60, 12', correct: true },
				{ text: '30, 60, 60, 12' }
			],
			explain:
				'$30 \\times 10 = 300$, $30 \\times 2 = 60$, $6 \\times 10 = 60$, $6 \\times 2 = 12$; together 432.'
		}
	]
};

export default lesson;
