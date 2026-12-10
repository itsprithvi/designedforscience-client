import type { Entity, Tone } from '@dfs/engine';
import { block, group, placeChart, panel, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/01-number-sense/02-column-addition-and-subtraction.md
 * Blocks keep their ids, so trades are shown by blocks sliding: ten units
 * line up into a rod shape in the next column (carry), ten rods line up
 * side by side into a flat shape. Taken-away blocks are dashed ghosts.
 * The written column method is drawn as a `table` (H | T | O columns).
 */

type Entities = Record<string, Entity>;

const S = 7;
/** Left edge of the block piles in the Hundreds, Tens and Ones columns (chart x 30, colW 150). */
const HX = 45;
const TX = 186;
const OX = 345;

const flat = (id: string, k: number, top: number, tone: Tone, ghost = false): Entities => ({
	[id]: block(HX + k * 10, top + k * 10, 'flat', { s: S, tone, ghost })
});
const rod = (id: string, k: number, top: number, tone: Tone, ghost = false): Entities => ({
	[id]: block(TX + k * 10, top, 'rod', { s: S, tone, ghost })
});
const unit = (
	id: string,
	k: number,
	top: number,
	tone: Tone,
	ghost = false,
	x0 = OX
): Entities => ({
	[id]: block(x0 + (k % 4) * 11, top + Math.floor(k / 4) * 11, 'unit', { s: S, tone, ghost })
});

/** Merge a list of entity maps. */
const all = (parts: Entities[]): Entities =>
	parts.reduce<Entities>((acc, p) => ({ ...acc, ...p }), {});
const range = (n: number) => Array.from({ length: n }, (_, i) => i);

const BLUE: Tone = 'blue';
const GREEN: Tone = 'teal';

const addChart = (highlight?: number[]) =>
	placeChart(30, 40, ['Hundreds', 'Tens', 'Ones'], [null, null, null], {
		colW: 150,
		h: 380,
		highlight,
		tone: 'accent'
	});

const counts = (h: number | string, t: number | string, o: number | string): Entities => ({
	nH: text(105, 395, String(h), { size: 26, tone: 'accent' }),
	nT: text(255, 395, String(t), { size: 26, tone: 'accent' }),
	nO: text(405, 395, String(o), { size: 26, tone: 'accent' })
});

/** Written column method: header, carry/borrow marks, two numbers, answer. */
const working = (rows: string[][], highlightRow?: number) =>
	table(520, 90, [['', 'H', 'T', 'O'], ...rows], {
		colW: [50, 60, 60, 60],
		rowH: 44,
		size: 22,
		highlightRow
	});

/** 347 (blue, top row) and 285 (green, bottom row), each in its own row. */
const separate = (): Entities =>
	all([
		...range(3).map((k) => flat(`aF${k}`, k, 92, BLUE)),
		...range(4).map((k) => rod(`aR${k}`, k, 92, BLUE)),
		...range(7).map((k) => unit(`aU${k}`, k, 92, BLUE)),
		...range(2).map((k) => flat(`bF${k}`, k, 250, GREEN)),
		...range(8).map((k) => rod(`bR${k}`, k, 250, GREEN)),
		...range(5).map((k) => unit(`bU${k}`, k, 250, GREEN))
	]);

const flatsTogether = (): Entities =>
	all([
		...range(3).map((k) => flat(`aF${k}`, k, 92, BLUE)),
		...range(2).map((k) => flat(`bF${k}`, k + 3, 92, GREEN))
	]);

const rodsTogether = (ids: [string, Tone][]): Entities =>
	all(ids.map(([id, tone], k) => rod(id, k, 92, tone)));

const A_RODS: [string, Tone][] = range(4).map((k) => [`aR${k}`, BLUE]);
const B_RODS: [string, Tone][] = range(8).map((k) => [`bR${k}`, GREEN]);
/** The ten units that get carried: a's last five and all of b's. */
const CARRIED: [string, Tone][] = [
	...range(5).map((k): [string, Tone] => [`aU${k + 2}`, BLUE]),
	...range(5).map((k): [string, Tone] => [`bU${k}`, GREEN])
];

/** Ten units stacked into the shape of a rod with its top-left at (x, top). */
const unitsAsRod = (x: number, top: number): Entities =>
	all(CARRIED.map(([id, tone], k) => ({ [id]: block(x, top + k * S, 'unit', { s: S, tone }) })));

const subChart = (highlight?: number[], tone: Tone = 'unknown') =>
	placeChart(30, 150, ['Hundreds', 'Tens', 'Ones'], [null, null, null], {
		colW: 150,
		h: 270,
		highlight,
		tone
	});

/** 532 as blocks in the chart, plus the dashed ghost of 178 above the chart. */
const subStart = (): Entities =>
	all([
		...range(5).map((k) => flat(`F${k}`, k, 200, 'given')),
		...range(3).map((k) => rod(`R${k}`, k, 200, 'given')),
		...range(2).map((k) => unit(`U${k}`, k, 200, 'given')),
		flat('gF0', 0, 45, 'muted', true),
		...range(7).map((k) => rod(`gR${k}`, k, 45, 'muted', true)),
		...range(8).map((k) => unit(`gU${k}`, k, 45, 'muted', true))
	]);

const subWorking = (marks: string[], top: string[], ans: string[], hl?: number) =>
	working([marks, top, ['−', '1', '7', '8'], ans], hl);

const lesson: LessonInput = {
	id: 'column-addition-and-subtraction',
	title: 'Carrying and borrowing with blocks',
	summary:
		'Carrying and borrowing are not magic tricks with little numbers. They are trades, ten ones for a ten, and you can watch them happen with blocks.',
	minutes: 9,
	level: 'beginner',
	version: 1,
	requires: ['place-value', 'subtraction-as-taking-away'],
	metrics: [
		{ key: 'hundreds', label: 'Hundreds' },
		{ key: 'tens', label: 'Tens' },
		{ key: 'ones', label: 'Ones' }
	],
	goals: [
		{ text: 'Add column by column: ones, then tens, then hundreds', step: 2 },
		{ text: 'Carrying is trading 10 ones for 1 ten (or 10 tens for 1 hundred)', step: 3 },
		{ text: 'Borrowing is trading 1 ten for 10 ones (or 1 hundred for 10 tens)', step: 6 },
		{ text: 'Check a subtraction by adding', step: 8 }
	],
	steps: [
		{
			short: 'Two crowds',
			chapter: 'problem',
			title: 'How many students altogether?',
			body: [
				'A school has 347 students in the morning and 285 in the afternoon. How many students is that in total?',
				'Both numbers are built from blocks in the chart. Let’s add them the way the blocks would.'
			],
			changes: ['+ chart with 347 and 285 in blocks', '+ panel "347 + 285 = ?"'],
			metrics: { hundreds: '?', tens: '?', ones: '?' },
			scene: {
				entities: {
					chart: addChart(),
					...separate(),
					work: working([
						['', '', '', ''],
						['', '3', '4', '7'],
						['+', '2', '8', '5'],
						['', '?', '?', '?']
					])
				}
			}
		},
		{
			short: 'Combine each column',
			chapter: 'explore',
			title: 'Push each column together',
			body: [
				'Adding means putting together, so push the blocks in each column into one pile. Hundreds: 3 + 2 = 5. Tens: 4 + 8 = 12. Ones: 7 + 5 = 12.',
				'That’s 5 hundreds, 12 tens and 12 ones. Every block is there, but this can’t be written with one digit per column. Twelve won’t fit in one place.'
			],
			changes: ['~ blocks merge column by column', '+ column counts 5, 12, 12'],
			metrics: { hundreds: 5, tens: 12, ones: 12 },
			scene: {
				entities: {
					chart: addChart([1, 2]),
					...flatsTogether(),
					...rodsTogether([...A_RODS, ...B_RODS]),
					...all(range(7).map((k) => unit(`aU${k}`, k, 92, BLUE))),
					...all(range(5).map((k) => unit(`bU${k}`, k + 7, 92, GREEN))),
					...counts(5, 12, 12),
					work: working([
						['', '', '', ''],
						['', '3', '4', '7'],
						['+', '2', '8', '5'],
						['', '?', '?', '?']
					])
				}
			}
		},
		{
			short: 'Carry',
			chapter: 'derive',
			title: 'Carrying: trade ten ones for a ten',
			body: [
				'Ten ones make a ten, so snap 10 of the 12 ones into a rod and <b>move it to the tens column</b>. The ones column now has 2.',
				'That’s what <b>carrying</b> is. The small “1” you write above the tens is this rod: one real ten, made from ten ones. Nothing was added or lost. The total stayed the same.'
			],
			changes: [
				'~ 10 units → 1 rod moved to Tens',
				'~ Ones = 2',
				'+ carry mark "1" above tens',
				'+ answer digit 2'
			],
			metrics: { hundreds: 5, tens: 13, ones: 2 },
			scene: {
				entities: {
					chart: addChart([1]),
					...flatsTogether(),
					...rodsTogether([...A_RODS, ...B_RODS]),
					...unitsAsRod(TX + 12 * 10, 92),
					...unit('aU0', 0, 92, BLUE),
					...unit('aU1', 1, 92, BLUE),
					...counts(5, 13, 2),
					work: working([
						['', '', '$^{1}$', ''],
						['', '3', '4', '7'],
						['+', '2', '8', '5'],
						['', '?', '?', '2']
					])
				}
			}
		},
		{
			short: 'Carry again',
			chapter: 'technique',
			title: 'Same trade, one column up',
			body: [
				'The tens column has 13 rods. Ten tens make a hundred, so snap 10 rods into a flat and carry it to the hundreds column. 3 rods stay.',
				'Hundreds: 5 + 1 = 6. The answer is <b>632</b> students. In writing: ones first, carry when a column reaches 10 or more, then move left.'
			],
			callout: {
				kind: 'tip',
				text: 'Always start with the ones column. That way any carry is ready before you add the next column.'
			},
			changes: [
				'~ 10 rods → 1 flat moved to Hundreds',
				'~ Tens = 3',
				'~ Hundreds = 6',
				'~ answer "632"'
			],
			metrics: { hundreds: 6, tens: 3, ones: 2 },
			scene: {
				entities: {
					chart: addChart(),
					...flatsTogether(),
					// Ten rods side by side make the sixth hundred.
					...all(
						[...A_RODS.slice(2), ...B_RODS].map(([id, tone], k) => ({
							[id]: block(HX + k * S, 255, 'rod', { s: S, tone })
						}))
					),
					...rod('aR0', 0, 92, BLUE),
					...rod('aR1', 1, 92, BLUE),
					...unitsAsRod(TX + 2 * 10, 92),
					...unit('aU0', 0, 92, BLUE),
					...unit('aU1', 1, 92, BLUE),
					...counts(6, 3, 2),
					work: working(
						[
							['', '$^{1}$', '$^{1}$', ''],
							['', '3', '4', '7'],
							['+', '2', '8', '5'],
							['', '6', '3', '2']
						],
						4
					)
				}
			}
		},
		{
			short: 'Taking away',
			chapter: 'predict',
			title: '$532 - 178$: not enough ones?',
			body: [
				'Now subtract: 532 − 178. Start with the ones, as before. You need to take away 8 ones, but there are only 2 loose ones.',
				'What should you do?'
			],
			revealBody: [
				'<b>Trade a ten</b>. There are 532 cubes in total, plenty to take 178. They’re tied up in rods and flats, so unbundle one.'
			],
			changes: [
				'− addition blocks',
				'+ 532 in blocks',
				'+ dashed ghost of 178',
				'+ panel "532 − 178 = ?"'
			],
			metrics: { hundreds: 5, tens: 3, ones: 2 },
			predict: {
				question: 'Only 2 ones, need to take 8. You should…',
				choices: [
					{
						text: 'do $8 - 2$ instead',
						hint: 'That would take away the wrong amount. The problem says take 8 from the ones.'
					},
					{ text: 'break a ten into 10 ones', correct: true },
					{ text: 'write 0 and move on', hint: 'Then you’d have taken only 2 ones, not 8.' }
				]
			},
			scene: {
				entities: {
					chart: subChart([2]),
					...subStart(),
					work: subWorking(['', '', '', ''], ['', '5', '3', '2'], ['', '?', '?', '?'])
				}
			}
		},
		{
			short: 'Borrow',
			chapter: 'derive',
			title: 'Borrowing: trade a ten for ten ones',
			body: [
				'Unbundle one ten into 10 ones. Now there are 2 tens and 12 ones. The number is still 532, only arranged differently. Take 8 ones: 12 − 8 = 4.',
				'Tens: 2 rods, need 7. Unbundle a hundred into 10 tens: 12 tens. 12 − 7 = 5. Hundreds: 4 − 1 = 3. The answer is <b>354</b>. <b>Borrowing</b> (also called <b>regrouping</b> or <b>exchanging</b>) is this unbundling.'
			],
			changes: [
				'~ 1 rod → 10 units',
				'− 8 units',
				'~ 1 flat → 10 rods',
				'− 7 rods',
				'− 1 flat',
				'~ answer "354"'
			],
			metrics: { hundreds: 3, tens: 5, ones: 4 },
			scene: {
				entities: {
					chart: subChart(),
					// Hundreds: 3 left, 1 taken (dashed).
					...all(range(3).map((k) => flat(`F${k}`, k, 200, 'given'))),
					...flat('gF0', 3, 200, 'muted', true),
					// Tens: 12 after unbundling a hundred; 5 left, 7 taken.
					...rod('R0', 0, 200, 'given'),
					...rod('R1', 1, 200, 'given'),
					...all(range(3).map((k) => rod(`S${k}`, k + 2, 200, 'given'))),
					...all(range(7).map((k) => rod(`gR${k}`, k + 5, 200, 'muted', true))),
					// Ones: 12 after unbundling a ten; 4 left, 8 taken.
					...unit('U0', 0, 200, 'given'),
					...unit('U1', 1, 200, 'given'),
					...unit('B0', 2, 200, 'given'),
					...unit('B1', 3, 200, 'given'),
					...all(range(8).map((k) => unit(`gU${k}`, k + 4, 200, 'muted', true))),
					...counts(3, 5, 4),
					work: subWorking(
						['', '4', '${}^{1}2$', ''],
						['', '$\\cancel{5}$', '$\\cancel{3}$', '${}^{1}2$'],
						['', '3', '5', '4'],
						4
					)
				}
			}
		},
		{
			short: 'The swap mistake',
			chapter: 'insight',
			title: 'Why $52 - 17$ is not 45',
			body: [
				'A very common slip: in the ones column, 2 − 7 feels awkward, so people do 7 − 2 = 5 instead, and get 45.',
				'But the 7 is what you must <b>take away</b>. Swapping takes away the wrong amount. With blocks: unbundle a ten to get 4 tens and 12 ones. 12 − 7 = 5, then 4 − 1 = 3. The answer is <b>35</b>.'
			],
			callout: {
				kind: 'warn',
				text: 'In each column, always take the bottom number from the top number. If the top doesn’t have enough, trade from the next column. Never swap them.'
			},
			changes: ['− 532 blocks', '+ wrong working card', '+ block working card for 52 − 17'],
			metrics: { hundreds: 0, tens: 3, ones: 5 },
			scene: {
				entities: {
					wrong: group(205, 225, 330, 330, {
						style: 'box',
						tone: 'error',
						label: 'wrong',
						labelPos: 'bottom'
					}),
					wq: text(205, 105, '$52 - 17$', { size: 30 }),
					w1: text(205, 180, '$7 - 2 = 5$', { size: 24, tone: 'error' }),
					w2: text(205, 225, '$5 - 1 = 4$', { size: 24, tone: 'error' }),
					w3: text(205, 300, '→ 45', { size: 34, tone: 'error' }),
					right: group(595, 225, 330, 330, {
						style: 'box',
						tone: 'result',
						label: 'right',
						labelPos: 'bottom'
					}),
					rq: text(595, 105, '$52 - 17$', { size: 30 }),
					...all(
						range(4).map((k) => ({
							[`r${k}`]: block(480 + k * 12, 150, 'rod', {
								s: S,
								tone: 'given',
								ghost: k === 3
							})
						}))
					),
					...all(
						range(12).map((k) => ({
							[`u${k}`]: block(580 + (k % 4) * 12, 150 + Math.floor(k / 4) * 12, 'unit', {
								s: S,
								tone: 'given',
								ghost: k >= 5
							})
						}))
					),
					ra: text(595, 300, '35', { size: 34, tone: 'result' })
				}
			}
		},
		{
			short: 'Check by adding',
			chapter: 'technique',
			title: 'Check your answer by adding back',
			body: [
				'Subtraction undoes addition. So if 532 − 178 = 354, then 354 + 178 should give 532.',
				'Add it: 4 + 8 = 12, carry 1. 5 + 7 + 1 = 13, carry 1. 3 + 1 + 1 = 5. You get <b>532</b>. The answer checks out.'
			],
			changes: ['− 52 − 17 cards', '+ check sum 354 + 178 = 532', '+ tick'],
			metrics: { hundreds: 5, tens: 3, ones: 2 },
			scene: {
				entities: {
					sub: text(400, 60, '$532 - 178 = 354$', { size: 30 }),
					check: table(
						285,
						110,
						[
							['', 'H', 'T', 'O'],
							['', '$^{1}$', '$^{1}$', ''],
							['', '3', '5', '4'],
							['+', '1', '7', '8'],
							['', '5', '3', '2']
						],
						{ colW: [50, 60, 60, 60], rowH: 44, size: 22, highlightRow: 4 }
					),
					tick: text(565, 285, '✓', { size: 48, tone: 'result' })
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Work in columns, starting with the <b>ones</b>.</li><li><b>Carrying</b>: when a column has 10 or more, trade 10 of them for 1 of the next place to the left.</li><li><b>Borrowing</b>: when a column doesn’t have enough to take away, trade 1 from the next place left for 10 of this place.</li><li>Trades never change the total, only how it’s arranged.</li><li>Always take the bottom number from the top. Check by adding back.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: line the numbers up on a ruler-like line, the number line.'
			},
			changes: ['− check sum', '+ recap panel'],
			metrics: { hundreds: 3, tens: 5, ones: 4 },
			scene: {
				entities: {
					m1: placeChart(30, 40, ['Tens', 'Ones'], [null, null], { colW: 110, h: 150 }),
					m1rod: block(70, 95, 'rod', { s: S, tone: 'given' }),
					...all(
						range(10).map((k) => ({
							[`m1u${k}`]: block(200, 95 + k * S, 'unit', { s: S, tone: 'given' })
						}))
					),
					m1a: segment(190, 130, 90, 130, { arrow: 'end', tone: 'accent', label: 'carry' }),
					m2: placeChart(30, 240, ['Tens', 'Ones'], [null, null], { colW: 110, h: 150 }),
					m2rod: block(70, 295, 'rod', { s: S, tone: 'given' }),
					...all(
						range(10).map((k) => ({
							[`m2u${k}`]: block(180 + (k % 5) * 11, 315 + Math.floor(k / 5) * 11, 'unit', {
								s: S,
								tone: 'given'
							})
						}))
					),
					m2a: segment(90, 300, 172, 300, { arrow: 'end', tone: 'accent', label: 'borrow' }),
					rules: panel(
						300,
						100,
						470,
						[
							'Ones first, then tens, then hundreds',
							'Carry: 10 in a column → 1 to its left',
							'Borrow: 1 from the left → 10 here',
							'Trades never change the total',
							'Take bottom from top; check by adding'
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
			question: 'Work out $476 + 258$.',
			answer: 734,
			explain:
				'Ones: 6 + 8 = 14, carry 1. Tens: 7 + 5 + 1 = 13, carry 1. Hundreds: 4 + 2 + 1 = 7. So 734.'
		},
		{
			kind: 'choice',
			question: 'How can you check that $503 - 167 = 336$?',
			choices: [
				{ text: 'Add 503 + 167' },
				{ text: 'Add 336 + 167 and see if you get 503', correct: true },
				{ text: 'Work out 336 − 167' }
			],
			explain: 'Adding undoes subtracting: $336 + 167 = 503$, so the answer is right.'
		}
	]
};

export default lesson;
