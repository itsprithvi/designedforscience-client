import type { Entity } from '@dfs/engine';
import { counter, grid, group, panel, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/00-counting-and-operations/06-multiplication-as-repeated-addition.md
 * Samosas keep the ids s0…s11 throughout, so they slide from plates into
 * the array, turn, and regroup instead of popping in and out.
 */

type Entities = Record<string, Entity>;

const PLATE_X = [130, 303, 476, 649];
const PLATE_Y = 235;

/** `plates` plates of `each` samosas, centred across the stage. */
function plates(count: number, each: number, label = true): Entities {
	const out: Entities = {};
	const xs = count === 1 ? [400] : PLATE_X.slice(0, count);
	let k = 0;
	xs.forEach((cx, p) => {
		out[`plate${p}`] = group(cx, PLATE_Y, 150, 84, {
			style: 'plate',
			tone: 'muted',
			label: label ? String(each) : undefined,
			labelPos: 'bottom'
		});
		for (let i = 0; i < each; i++, k++) {
			const dx = (i - (each - 1) / 2) * 34;
			out[`s${k}`] = counter(cx + dx, PLATE_Y, { tone: 'given' });
		}
	});
	return out;
}

/** Samosas s0… laid out as an array of `rows` × `cols`, centred at (cx, cy). */
function array(rows: number, cols: number, cx: number, cy: number, gap = 50): Entities {
	const out: Entities = {};
	for (let r = 0; r < rows; r++)
		for (let c = 0; c < cols; c++)
			out[`s${r * cols + c}`] = counter(
				cx + (c - (cols - 1) / 2) * gap,
				cy + (r - (rows - 1) / 2) * gap,
				{
					tone: 'given'
				}
			);
	return out;
}

const repeated = (rows: number, cols: number) =>
	rows <= 5
		? `$${Array<string>(rows).fill(String(cols)).join(' + ')} = ${rows * cols}$`
		: `$${cols} + ${cols} + \\dots + ${cols} \\text{ (${rows} times)} = ${rows * cols}$`;

const CASES: Record<string, { groups: number; size: number; label: string }> = {
	'4x1': { groups: 4, size: 1, label: '$4 \\times 1 = 4$' },
	'1x4': { groups: 1, size: 4, label: '$1 \\times 4 = 4$' },
	'4x0': { groups: 4, size: 0, label: '$4 \\times 0 = 0$' },
	'0x4': { groups: 0, size: 4, label: '$0 \\times 4 = 0$' }
};

const lesson: LessonInput = {
	id: 'multiplication-as-repeated-addition',
	title: 'Multiplication: equal groups and arrays',
	summary:
		'Multiplication is a shortcut for adding equal groups. Arrange the groups in rows and you will see why 4 × 3 = 3 × 4.',
	minutes: 8,
	level: 'beginner',
	version: 1,
	requires: ['addition-as-combining'],
	metrics: [
		{ key: 'groups', label: 'Groups' },
		{ key: 'size', label: 'Each' },
		{ key: 'total', label: 'Total' }
	],
	goals: [
		{ text: 'Multiplication means adding equal groups', step: 2 },
		{ text: 'Read and write $4 \\times 3 = 12$', step: 3 },
		{ text: 'Show multiplication as an array of rows and columns', step: 4 },
		{ text: 'Order does not change a product: $4 \\times 3 = 3 \\times 4$', step: 5 },
		{ text: 'Multiplying by 1 and by 0', step: 7 }
	],
	steps: [
		{
			short: 'Samosas',
			chapter: 'problem',
			title: 'How many samosas are there?',
			body: [
				'There are 4 plates. Each plate has 3 samosas.',
				'How many samosas are there altogether? You could count them one at a time. Let’s find a smarter way, and see exactly why it works.'
			],
			changes: ['+ 4 plates of 3 samosas', '+ "? samosas"'],
			metrics: { groups: 4, size: 3, total: '?' },
			scene: {
				entities: {
					...plates(4, 3, false),
					q: text(400, 100, '? samosas', { size: 32, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Equal groups',
			chapter: 'explore',
			title: 'Add the same number again and again',
			body: [
				'Every plate has the <b>same</b> number of samosas. Groups like this are called <b>equal groups</b>.',
				'So you can add 3 for each plate: 3, then 6, then 9, then 12. Counting up in threes like this is called <b>skip counting</b>. There are <b>12</b> samosas.'
			],
			changes: [
				'+ "3" label on each plate',
				'+ running totals 3, 6, 9, 12',
				'+ panel line "3 + 3 + 3 + 3 = 12"',
				'~ "?" → "12"'
			],
			metrics: { groups: 4, size: 3, total: 12 },
			scene: {
				entities: {
					...plates(4, 3),
					t0: text(PLATE_X[0]!, 160, '3', { size: 24, tone: 'accent' }),
					t1: text(PLATE_X[1]!, 160, '6', { size: 24, tone: 'accent' }),
					t2: text(PLATE_X[2]!, 160, '9', { size: 24, tone: 'accent' }),
					t3: text(PLATE_X[3]!, 160, '12', { size: 24, tone: 'accent' }),
					q: text(400, 90, '12 samosas', { size: 32, tone: 'result' }),
					work: panel(230, 330, 340, ['$3 + 3 + 3 + 3 = 12$'])
				}
			}
		},
		{
			short: 'The times sign',
			chapter: 'technique',
			title: 'A shorter way to write it: $4 \\times 3$',
			body: [
				'Writing “3 + 3 + 3 + 3” gets long. So we write <b>4 × 3</b>, read “4 times 3” or “4 groups of 3”. The sign × means <b>multiply</b>.',
				'The answer, 12, is called the <b>product</b>. Multiplication is <b>repeated addition</b> of equal groups.'
			],
			callout: {
				kind: 'tip',
				text: 'Some books read 4 × 3 as “3 groups of 4” instead. Don’t worry: you’ll see in two steps that both give the same answer.'
			},
			changes: ['+ panel line "4 × 3 = 12"'],
			metrics: { groups: 4, size: 3, total: 12 },
			scene: {
				entities: {
					...plates(4, 3),
					q: text(400, 90, '4 groups of 3', { size: 30, tone: 'ink' }),
					work: panel(230, 320, 340, ['$3 + 3 + 3 + 3 = 12$', '$4 \\times 3 = 12$'], {
						highlight: 1
					})
				}
			}
		},
		{
			short: 'Rows',
			chapter: 'explore',
			title: 'Line them up into an array',
			body: [
				'Take the samosas off the plates and line each plate’s samosas up in a row. Now you have <b>4 rows of 3</b>.',
				'A neat rectangle of objects in rows and columns is called an <b>array</b>. 4 rows of 3 is a picture of 4 × 3. Counting the dots gives 12, as before.'
			],
			changes: ['− plates', '~ samosas rearranged into a 4 × 3 array'],
			metrics: { groups: 4, size: 3, total: 12 },
			scene: {
				entities: {
					...array(4, 3, 330, 215),
					rows: text(215, 215, '4 rows', { size: 22, tone: 'accent' }),
					cols: text(330, 100, '3 in each row', { size: 20, tone: 'accent' }),
					work: panel(500, 180, 230, ['$4 \\times 3 = 12$'])
				}
			}
		},
		{
			short: 'Turn it',
			chapter: 'predict',
			title: 'What is $3 \\times 4$?',
			body: ['You know 4 × 3 = 12. What is 3 × 4, three groups of four?'],
			revealBody: [
				'Turn the array on its side. Now it has <b>3 rows of 4</b>. It is the same 12 dots, only turned. So 3 × 4 = 12 too.',
				'This works for any array. Turning never adds or removes a dot, so <b>swapping the two numbers never changes the product</b>.'
			],
			callout: {
				kind: 'insight',
				text: 'Every times-table fact gives you a second one free: 4 × 3 = 3 × 4, 7 × 5 = 5 × 7, and so on.'
			},
			changes: [
				'+ "3 × 4 = ?"',
				'~ (after you answer) the array turns to 3 rows of 4',
				'~ "?" → "12"'
			],
			metrics: { groups: 3, size: 4, total: '?' },
			predict: {
				question: '$3 \\times 4$ is…',
				choices: [
					{ text: '12', correct: true },
					{ text: '7', hint: '7 is 3 + 4. Multiplying makes 3 groups of 4.' },
					{
						text: 'a different number from $4 \\times 3$',
						hint: 'Turn the 4-by-3 array on its side. Did any dot appear or vanish?'
					}
				]
			},
			scene: {
				entities: {
					...array(4, 3, 330, 215),
					rows: text(215, 215, '4 rows', { size: 22, tone: 'accent' }),
					q: text(600, 215, '$3 \\times 4 = ?$', { size: 34, tone: 'unknown' })
				}
			},
			live: ({ revealed }) =>
				revealed
					? {
							scene: {
								entities: {
									...array(3, 4, 330, 215),
									rows: text(175, 215, '3 rows', { size: 22, tone: 'accent' }),
									q: text(600, 215, '$3 \\times 4 = 12$', { size: 34, tone: 'result' })
								}
							},
							metrics: { groups: 3, size: 4, total: 12 }
						}
					: {}
		},
		{
			short: 'Not plus',
			chapter: 'insight',
			title: '$4 \\times 3$ is not $4 + 3$',
			body: [
				'4 + 3 puts a group of 4 with a group of 3. That makes 7.',
				'4 × 3 makes <b>4 groups, each of 3</b>. That makes 12. The numbers look alike, but the pictures are very different.'
			],
			callout: {
				kind: 'warn',
				text: 'Mixing up + and × is one of the most common slips. Before you work it out, picture it: joining two piles, or several equal groups?'
			},
			changes: ['+ two cards: joining vs equal groups'],
			metrics: { groups: 4, size: 3, total: 12 },
			scene: {
				entities: {
					cardA: group(205, 235, 300, 280, {
						style: 'box',
						tone: 'muted',
						label: 'joining',
						labelPos: 'bottom'
					}),
					cardB: group(595, 235, 300, 280, {
						style: 'box',
						tone: 'muted',
						label: '4 groups of 3',
						labelPos: 'bottom'
					}),
					...Object.fromEntries(
						Array.from({ length: 7 }, (_, i) => [
							`p${i}`,
							counter(115 + i * 30, 235, { tone: i < 4 ? 'given' : 'blue', r: 12 })
						])
					),
					eqA: text(205, 140, '$4 + 3 = 7$', { size: 28 }),
					...array(4, 3, 595, 255, 40),
					eqB: text(595, 140, '$4 \\times 3 = 12$', { size: 28 })
				}
			}
		},
		{
			short: 'Times 1 and 0',
			chapter: 'derive',
			title: 'What happens with 1 and 0?',
			body: [
				'4 × 1 means 4 groups with 1 in each. That is 4. Multiplying by <b>1</b> leaves a number unchanged.',
				'4 × 0 means 4 plates with nothing on them: 0 + 0 + 0 + 0 = 0. And 0 × 4 means no plates at all, so again 0. Multiplying by <b>0</b> always gives 0.'
			],
			callout: {
				kind: 'concept',
				text: 'Multiplying does not always make a number bigger. × 1 keeps it the same; × 0 makes it zero.'
			},
			changes: ['− comparison cards', '+ four cases to switch between'],
			metrics: { groups: 4, size: 1, total: 4 },
			interact: {
				kind: 'toggle',
				key: 'case',
				label: 'Case',
				value: '4x1',
				options: [
					{ value: '4x1', label: '$4 \\times 1$' },
					{ value: '1x4', label: '$1 \\times 4$' },
					{ value: '4x0', label: '$4 \\times 0$' },
					{ value: '0x4', label: '$0 \\times 4$' }
				]
			},
			scene: { entities: {} },
			live: (v) => {
				const c = CASES[String(v.case)] ?? CASES['4x1']!;
				return {
					scene: {
						entities: {
							...(c.groups
								? plates(c.groups, c.size)
								: { none: text(400, 235, 'no plates at all', { size: 24, tone: 'muted' }) }),
							eq: text(400, 100, c.label, {
								size: 34,
								tone: c.groups * c.size ? 'result' : 'error'
							})
						}
					},
					metrics: { groups: c.groups, size: c.size, total: c.groups * c.size }
				};
			}
		},
		{
			short: 'Build any product',
			chapter: 'explore',
			title: 'Make your own array',
			body: [
				'Drag the sliders to build any array up to 10 by 10. The product is the number of dots.',
				'Try 6 × 7, then 7 × 6. Same 42 dots, turned. Every line of a times table is one of these arrays.'
			],
			changes: ['+ an array you can resize with two sliders', '+ live working'],
			metrics: { groups: 6, size: 7, total: 42 },
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'rows', label: 'Rows', min: 1, max: 10, value: 6 },
					{ key: 'cols', label: 'Columns', min: 1, max: 10, value: 7 }
				]
			},
			scene: { entities: {} },
			live: (v) => {
				const rows = Number(v.rows);
				const cols = Number(v.cols);
				return {
					scene: {
						entities: {
							arr: grid(60, 40, rows, cols, { cell: 36, dots: true }),
							work: panel(
								460,
								150,
								320,
								[`$${rows} \\times ${cols} = ${rows * cols}$`, repeated(rows, cols)],
								{
									title: 'rows × columns = product',
									size: 16
								}
							)
						}
					},
					metrics: { groups: rows, size: cols, total: rows * cols }
				};
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Multiplication</b> adds equal groups: 4 × 3 = 3 + 3 + 3 + 3 = 12.</li><li>The answer is called the <b>product</b>.</li><li>An <b>array</b> shows a product as rows and columns.</li><li>Turning the array shows <b>order doesn’t matter</b>: 4 × 3 = 3 × 4.</li><li>Any number × 1 is itself. Any number × 0 is 0.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: run multiplication backwards. Share 12 samosas equally. That is division.'
			},
			changes: ['− sliders', '+ recap card'],
			metrics: { groups: 4, size: 3, total: 12 },
			scene: {
				entities: {
					...array(4, 3, 200, 225),
					rules: panel(
						360,
						90,
						400,
						[
							'$a \\times b$ = $a$ groups of $b$',
							'$4 \\times 3 = 3 + 3 + 3 + 3 = 12$',
							'$a \\times b = b \\times a$',
							'$n \\times 1 = n$',
							'$n \\times 0 = 0$'
						],
						{ title: 'Rules', size: 17 }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question: 'An auto-rickshaw has 3 wheels. How many wheels do 6 auto-rickshaws have?',
			answer: 18,
			unit: 'wheels',
			explain: '6 groups of 3: $3 + 3 + 3 + 3 + 3 + 3 = 18$, so $6 \\times 3 = 18$.'
		},
		{
			kind: 'choice',
			question: 'What is $9 \\times 0$?',
			choices: [{ text: '0', correct: true }, { text: '9' }, { text: '1' }],
			explain: '9 groups of nothing is still nothing, so $9 \\times 0 = 0$.'
		}
	]
};

export default lesson;
