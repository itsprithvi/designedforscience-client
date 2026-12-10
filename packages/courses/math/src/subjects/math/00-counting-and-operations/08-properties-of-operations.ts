import type { Entity, Tone } from '@dfs/engine';
import { counter, grid, group, panel, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/00-counting-and-operations/08-properties-of-operations.md
 * Spins, turns and sliding rings are shown as before-and-after pictures side
 * by side, since a step is one snapshot.
 */

type Entities = Record<string, Entity>;

const RED: Tone = 'accent';
const BLUE: Tone = 'blue';
const GREEN: Tone = 'teal';

const bead = (x: number, y: number, tone: Tone) => counter(x, y, { style: 'bead', tone });

/** The 6 × 7 array of steps 1, 7 and 9, optionally split after column 5. */
const bigArray = (x: number, y: number, cell: number, split = false) =>
	grid(x, y, 6, 7, {
		cell,
		dots: true,
		tone: 'muted',
		...(split
			? {
					cutCol: 5,
					regions: [
						{ r0: 0, c0: 0, r1: 6, c1: 5, tone: BLUE },
						{ r0: 0, c0: 5, r1: 6, c1: 7, tone: RED }
					]
				}
			: {})
	});

const ARR = { x: 80, y: 150, cell: 38 };
/** The 6 × 7 array shrunk to the side (steps 2–3). */
const sideArray = () => grid(620, 300, 6, 7, { cell: 20, dots: true, tone: 'muted' });

/** A row of beads: [count, tone] runs, left to right, ids `${prefix}0…`. */
function beadRow(prefix: string, runs: [number, Tone][], x0: number, y: number, gap = 40) {
	const out: Entities = {};
	let i = 0;
	for (const [n, tone] of runs)
		for (let k = 0; k < n; k++, i++) out[`${prefix}${i}`] = bead(x0 + i * gap, y, tone);
	return out;
}

/** A small counter that may be crossed out or a faint ghost. */
const dotC = (x: number, y: number, o: { crossed?: boolean; ghost?: boolean; r?: number } = {}) =>
	counter(x, y, {
		r: o.r ?? 12,
		tone: o.crossed ? 'muted' : 'given',
		crossed: o.crossed,
		opacity: o.ghost ? 0.15 : 1
	});

/** Step 4 subtraction card: start − take, drawn as counters and crosses. */
function subCard(id: string, cx: number, start: number, take: number): Entities {
	const out: Entities = {
		[`${id}Card`]: group(cx, 130, 340, 150, { style: 'box', tone: 'muted' }),
		[`${id}Title`]: text(cx, 82, `$${start} - ${take}$`, { size: 24 })
	};
	const n = Math.max(start, take);
	for (let i = 0; i < n; i++)
		out[`${id}${i}`] = dotC(cx + (i - (n - 1) / 2) * 28, 135, {
			crossed: start >= take ? i >= start - take : true,
			ghost: i >= start
		});
	out[`${id}Left`] =
		start >= take
			? text(cx, 178, `${start - take} left`, { size: 20, tone: 'result' })
			: text(cx, 178, '?', { size: 26, tone: 'unknown' });
	return out;
}

/** Step 4 division cards: 12 in 3 groups of 4, and 3 among 12 empty plates. */
function divCards(): Entities {
	const out: Entities = {
		dCard: group(200, 330, 340, 170, { style: 'box', tone: 'muted' }),
		dTitle: text(200, 268, '$12 \\div 3 = 4$', { size: 24 }),
		eCard: group(600, 330, 340, 170, { style: 'box', tone: 'muted' }),
		eTitle: text(600, 268, '$3 \\div 12 = ?$', { size: 24, tone: 'unknown' })
	};
	[120, 200, 280].forEach((gx, g) => {
		out[`dRing${g}`] = group(gx, 340, 70, 64, { tone: 'muted' });
		for (let i = 0; i < 4; i++)
			out[`d${g}_${i}`] = dotC(gx + ((i % 2) - 0.5) * 24, 340 + (Math.floor(i / 2) - 0.5) * 24, {
				r: 9
			});
	});
	for (let i = 0; i < 3; i++) out[`e${i}`] = dotC(570 + i * 30, 302, { r: 9 });
	for (let p = 0; p < 12; p++)
		out[`ePlate${p}`] = group(600 + ((p % 6) - 2.5) * 48, 345 + Math.floor(p / 6) * 36, 38, 20, {
			style: 'plate',
			tone: 'muted'
		});
	return out;
}

/** Step 6: two trays of 3 × 4 dots, stacked (A) or side by side (B). */
function trays(reading: string): Entities {
	const cell = 36;
	if (reading === 'B')
		return {
			trayBox1: group(252, 204, 164, 128, { style: 'tray', tone: 'muted' }),
			trayBox2: group(548, 204, 164, 128, { style: 'tray', tone: 'muted' }),
			tray1: grid(180, 150, 3, 4, { cell, dots: true, tone: BLUE }),
			tray2: grid(476, 150, 3, 4, { cell, dots: true, tone: BLUE }),
			lab1: text(252, 300, '$3 \\times 4 = 12$', { size: 20, tone: BLUE }),
			lab2: text(548, 300, '$3 \\times 4 = 12$', { size: 20, tone: BLUE }),
			eq: text(400, 380, '$2 \\times (3 \\times 4) = 2 \\times 12 = 24$', { size: 26 })
		};
	return {
		trayBox1: group(400, 218, 164, 236, { style: 'tray', tone: 'muted' }),
		tray1: grid(328, 110, 3, 4, { cell, dots: true, tone: BLUE }),
		tray2: grid(328, 218, 3, 4, { cell, dots: true, tone: BLUE }),
		lab1: text(300, 218, '6 rows', { size: 20, tone: BLUE, anchor: 'end' }),
		eq: text(400, 380, '$(2 \\times 3) \\times 4 = 6 \\times 4 = 24$', { size: 26 })
	};
}

const lesson: LessonInput = {
	id: 'properties-of-operations',
	title: 'Order, grouping and splitting rules',
	summary:
		'Three rules let you rearrange any sum or product into a friendlier one, and pictures show why each one must be true.',
	minutes: 9,
	level: 'beginner',
	version: 1,
	requires: [
		'multiplication-as-repeated-addition',
		'subtraction-as-taking-away',
		'division-as-sharing'
	],
	metrics: [
		{ key: 'part1', label: 'Part 1' },
		{ key: 'part2', label: 'Part 2' },
		{ key: 'result', label: 'Result' }
	],
	goals: [
		{ text: 'Order doesn’t matter for + and × (the commutative property)', step: 3 },
		{ text: 'Order does matter for − and ÷', step: 4 },
		{ text: 'Grouping doesn’t matter for + and × (the associative property)', step: 6 },
		{
			text: 'Splitting a multiplication into two smaller ones (the distributive property)',
			step: 7
		}
	],
	steps: [
		{
			short: 'Forgotten fact',
			chapter: 'problem',
			title: 'Can you find $6 \\times 7$ using only your 5s and 2s?',
			body: [
				'You remember 6 × 5 = 30 and 6 × 2 = 12. But 6 × 7? Gone.',
				'Is there a way to get 6 × 7 from the facts you do know? There is. First we need three rules about how numbers can be moved around.'
			],
			changes: ['+ 6 × 7 array', '+ "6 × 7 = ?"', '+ two known-fact cards'],
			metrics: { part1: '?', part2: '?', result: '?' },
			scene: {
				entities: {
					array: bigArray(ARR.x, ARR.y, ARR.cell),
					q: text(213, 70, '$6 \\times 7 = ?$', { size: 32, tone: 'unknown' }),
					know1: group(600, 190, 260, 56, { style: 'box', tone: 'muted' }),
					know1Text: text(600, 190, 'I know: $6 \\times 5 = 30$', { size: 20 }),
					know2: group(600, 270, 260, 56, { style: 'box', tone: 'muted' }),
					know2Text: text(600, 270, 'I know: $6 \\times 2 = 12$', { size: 20 })
				}
			}
		},
		{
			short: 'Order for adding',
			chapter: 'derive',
			title: 'Order doesn’t matter when you add',
			body: [
				'Here are 3 red beads and 5 blue beads in a row: 3 + 5. Spin the row around. Now it reads 5 + 3.',
				'Not one bead was added or removed, so the total is still 8. That works for any two numbers: <b>a + b = b + a</b>. Mathematicians call this the <b>commutative property</b> of addition (“commute” means to travel, here to swap places).'
			],
			changes: ['~ array moves aside', '+ bead row 3 + 5', '~ row spins to 5 + 3'],
			metrics: { part1: 3, part2: 5, result: 8 },
			scene: {
				entities: {
					array: sideArray(),
					...beadRow(
						'top',
						[
							[3, RED],
							[5, BLUE]
						],
						120,
						130
					),
					topLabel: text(440, 130, '$3 + 5 = 8$', { size: 26, anchor: 'start' }),
					spin: text(260, 190, 'spin the row', { size: 18, tone: 'muted' }),
					...beadRow(
						'bot',
						[
							[5, BLUE],
							[3, RED]
						],
						120,
						250
					),
					botLabel: text(440, 250, '$5 + 3 = 8$', { size: 26, anchor: 'start' })
				}
			}
		},
		{
			short: 'Order for multiplying',
			chapter: 'derive',
			title: 'Order doesn’t matter when you multiply',
			body: [
				'You saw this with arrays. 3 rows of 5, turned on its side, is 5 rows of 3. Same dots, so the same total, 15.',
				'So <b>a × b = b × a</b>. Multiplication is commutative too.'
			],
			changes: ['− bead row', '+ 3 × 5 array rotating to 5 × 3'],
			metrics: { part1: 3, part2: 5, result: 15 },
			scene: {
				entities: {
					array: sideArray(),
					a35: grid(80, 140, 3, 5, { cell: 36, dots: true, tone: BLUE }),
					a35Label: text(170, 290, '$3 \\times 5 = 15$', { size: 24 }),
					turn: text(310, 194, '→', { size: 30, tone: 'muted' }),
					a53: grid(360, 100, 5, 3, { cell: 36, dots: true, tone: BLUE }),
					a53Label: text(414, 320, '$5 \\times 3 = 15$', { size: 24 })
				}
			}
		},
		{
			short: 'Subtract and divide',
			chapter: 'predict',
			title: 'Can you swap the numbers in $7 - 3$?',
			body: ['Does swapping work for subtraction? Is 7 − 3 the same as 3 − 7?'],
			revealBody: [
				'No. 7 − 3 = 4. But 3 − 7 asks you to take 7 from only 3. Whatever its answer is (you will meet numbers below zero later), it is not 4. Division is the same: 12 ÷ 3 = 4, but 3 ÷ 12 shares 3 things among 12 people, and nobody gets a whole one.'
			],
			callout: {
				kind: 'warn',
				text: 'The swap rule is only for + and ×. Never swap the numbers in a subtraction or a division.'
			},
			changes: ['− array', '+ subtraction cards', '+ division cards'],
			metrics: { part1: 7, part2: 3, result: 4 },
			predict: {
				question: 'Is 7 − 3 the same as 3 − 7?',
				choices: [
					{
						text: 'yes, both are 4',
						hint: 'Start with 3 counters and try to cross out 7. Do you get 4 left?'
					},
					{ text: 'no', correct: true }
				]
			},
			scene: {
				entities: { ...subCard('a', 200, 7, 3), ...subCard('b', 600, 3, 7), ...divCards() }
			}
		},
		{
			short: 'Brackets',
			chapter: 'technique',
			title: 'Brackets mean “do this part first”',
			body: [
				'<b>Brackets</b> ( ) mark the part to work out first. (2 + 3) + 4 means: do 2 + 3 = 5, then add 4. You get 9.',
				'2 + (3 + 4) means: do 3 + 4 = 7, then add 2. Still 9. The ring moved, but the beads did not. So for addition, <b>how you group doesn’t change the total</b>. This is the <b>associative property</b>.'
			],
			callout: {
				kind: 'tip',
				text: 'Grouping does matter for subtraction: (10 − 4) − 2 = 6 − 2 = 4, but 10 − (4 − 2) = 10 − 2 = 8. Division too: (12 ÷ 6) ÷ 2 = 1, but 12 ÷ (6 ÷ 2) = 4.'
			},
			changes: ['− cards', '+ 9-bead row', '+ bracket ring that slides from (2 + 3) to (3 + 4)'],
			metrics: { part1: 5, part2: 4, result: 9 },
			scene: {
				entities: {
					ringA: group(280, 220, 250, 60, { tone: 'ink' }),
					ringB: group(430, 220, 350, 86, { tone: GREEN, dashed: true }),
					...beadRow(
						'b',
						[
							[2, RED],
							[3, BLUE],
							[4, GREEN]
						],
						180,
						220,
						50
					),
					first: text(280, 140, '$(2 + 3) + 4 \\to 5 + 4 = 9$', { size: 24 }),
					then: text(430, 310, '$2 + (3 + 4) \\to 2 + 7 = 9$', { size: 24, tone: GREEN })
				}
			}
		},
		{
			short: 'Grouping for ×',
			chapter: 'derive',
			title: 'Grouping doesn’t matter when you multiply',
			body: [
				'Here are 2 trays, each with 3 rows of 4 dots. Count them two ways.',
				'Way A: 2 trays of 3 rows makes 6 rows, and 6 rows of 4 is 24. That is (2 × 3) × 4. Way B: each tray has 3 × 4 = 12, and 2 trays of 12 is 24. That is 2 × (3 × 4). Same dots, same 24. <b>Multiplication is associative</b> too.'
			],
			changes: [
				'− bead row',
				'+ two trays of 3 × 4 dots',
				'~ trays alternate between "6 rows" and "2 blocks of 12"'
			],
			metrics: { part1: 6, part2: 4, result: 24 },
			interact: {
				kind: 'toggle',
				key: 'reading',
				label: 'Reading',
				value: 'A',
				options: [
					{ value: 'A', label: '$(2 \\times 3) \\times 4$' },
					{ value: 'B', label: '$2 \\times (3 \\times 4)$' }
				]
			},
			scene: { entities: {} },
			live: (v) => {
				const b = String(v.reading) === 'B';
				return {
					scene: { entities: trays(b ? 'B' : 'A') },
					metrics: { part1: b ? 2 : 6, part2: b ? 12 : 4, result: 24 }
				};
			}
		},
		{
			short: 'Splitting',
			chapter: 'prove',
			title: 'Split $6 \\times 7$ into pieces you know',
			body: [
				'Cut the 6 × 7 array after the fifth column. On the left: 6 rows of 5, which is 30. On the right: 6 rows of 2, which is 12. No dot was lost in the cut, so the whole array is 30 + 12 = <b>42</b>.',
				'7 split into 5 + 2, so 6 × 7 split into 6 × 5 plus 6 × 2. This is the <b>distributive property</b>: 6 × (5 + 2) = 6 × 5 + 6 × 2. The multiplication is “distributed” to each part.'
			],
			callout: {
				kind: 'insight',
				text: 'You can split either number any way you like. 6 × 7 is also 3 × 7 + 3 × 7 = 21 + 21 = 42.'
			},
			changes: [
				'− trays',
				'+ 6 × 7 array',
				'+ cut line after column 5',
				'~ blocks coloured and labelled',
				'~ "?" → "42"'
			],
			metrics: { part1: 30, part2: 12, result: 42 },
			scene: {
				entities: {
					array: bigArray(ARR.x, ARR.y, ARR.cell, true),
					q: text(213, 70, '$6 \\times 7 = 42$', { size: 32, tone: 'result' }),
					labA: text(ARR.x + 2.5 * ARR.cell, 122, '$6 \\times 5 = 30$', { size: 18, tone: BLUE }),
					labB: text(ARR.x + 6 * ARR.cell + 8, 122, '$6 \\times 2 = 12$', { size: 18, tone: RED }),
					work: panel(
						420,
						180,
						350,
						['$6 \\times 7 = 6 \\times 5 + 6 \\times 2$', '$= 30 + 12 = 42$'],
						{ size: 20, lineH: 40, highlight: 1 }
					)
				}
			}
		},
		{
			short: 'Put them to work',
			chapter: 'technique',
			title: 'Rearrange to make it friendlier',
			body: [
				'The rules let you rearrange a sum or product into a friendlier order. In 25 + 38 + 75, put 25 and 75 together first: they make 100. Then 100 + 38 = <b>138</b>.',
				'In 4 × 7 × 25, group 4 and 25: 4 × 25 = 100. Then 7 × 100 = <b>700</b>. Look for pairs that make 10, 100 or 1000.'
			],
			changes: ['− array', '+ panel with two worked examples'],
			metrics: { part1: 100, part2: 38, result: 138 },
			scene: {
				entities: {
					ex1: panel(
						40,
						110,
						350,
						[
							'$25 + 38 + 75$',
							'$= 25 + 75 + 38$ (swap)',
							'$= (25 + 75) + 38$ (group)',
							'$= 100 + 38 = 138$'
						],
						{ title: 'Example 1', size: 20, lineH: 40, highlight: 3 }
					),
					ex2: panel(
						410,
						110,
						350,
						[
							'$4 \\times 7 \\times 25$',
							'$= 7 \\times 4 \\times 25$ (swap)',
							'$= 7 \\times (4 \\times 25)$ (group)',
							'$= 7 \\times 100 = 700$'
						],
						{ title: 'Example 2', size: 20, lineH: 40, highlight: 3 }
					)
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Order</b> (commutative): a + b = b + a and a × b = b × a. Not for − or ÷.</li><li><b>Grouping</b> (associative): (a + b) + c = a + (b + c), and the same for ×. Not for − or ÷.</li><li><b>Splitting</b> (distributive): a × (b + c) = a × b + a × c.</li><li><b>Brackets</b> mean “work this out first”.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: which numbers can be split into pairs with none left over? Even and odd numbers.'
			},
			changes: ['− examples', '+ recap panel'],
			metrics: { part1: 30, part2: 12, result: 42 },
			scene: {
				entities: {
					array: bigArray(40, 150, 30, true),
					rules: panel(
						300,
						110,
						470,
						[
							'Order: $a + b = b + a$, $a \\times b = b \\times a$',
							'Grouping: $(a + b) + c = a + (b + c)$',
							'Splitting: $a \\times (b + c) = a \\times b + a \\times c$',
							'Brackets: work this out first'
						],
						{ title: 'Rules', size: 17, lineH: 36 }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Which of these is equal to $6 \\times 14$?',
			choices: [
				{ text: '6 × 10 + 14' },
				{ text: '60 × 4' },
				{ text: '6 × 10 + 6 × 4', correct: true }
			],
			explain: 'Split 14 into 10 and 4, and multiply <i>both</i> parts by 6: $60 + 24 = 84$.'
		},
		{
			kind: 'choice',
			question: 'Which pair gives the same answer both ways round?',
			choices: [
				{ text: '12 ÷ 3 and 3 ÷ 12' },
				{ text: '5 + 9 and 9 + 5', correct: true },
				{ text: '9 − 5 and 5 − 9' }
			],
			explain: 'Order does not matter for + and ×, but it does for − and ÷.'
		},
		{
			kind: 'number',
			question:
				'Use splitting: $7 \\times 12 = 7 \\times 10 + 7 \\times 2$. What is $7 \\times 12$?',
			answer: 84,
			explain: '$70 + 14 = 84$.'
		}
	]
};

export default lesson;
