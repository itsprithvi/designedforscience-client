import type { Entity } from '@dfs/engine';
import { bar, circle, counter, group, jump, panel, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/02-fractions-ratios-percentages/16-proportion-and-unitary-method.md
 * Notebooks are cube counters (n0…n3 for the 4, m0…m6 for the 7). Price tags
 * and packs are `group` boxes with `text`. The clock in step 9 is a `circle`
 * with two `segment` hands; shirts are small filled boxes on a line.
 */

type Entities = Record<string, Entity>;

const book = (x: number, y: number) => counter(x, y, { style: 'cube', r: 14, tone: 'blue' });

/** A box with a label inside. */
function tag(
	id: string,
	x: number,
	y: number,
	w: number,
	label: string,
	unknown = false
): Entities {
	return {
		[`${id}Box`]: group(x, y, w, 50, { style: 'box', tone: unknown ? 'unknown' : 'muted' }),
		[`${id}Text`]: text(x, y, label, { size: 22, tone: unknown ? 'unknown' : 'ink' })
	};
}

/** Step 1's two groups of notebooks with their tags. */
const shelf: Entities = {
	...Object.fromEntries([0, 1, 2, 3].map((i) => [`n${i}`, book(80 + i * 40, 160)])),
	...tag('t4', 140, 230, 180, '₹60 for 4'),
	...Object.fromEntries([0, 1, 2, 3, 4, 5, 6].map((i) => [`m${i}`, book(400 + i * 40, 160)])),
	...tag('t7', 520, 230, 160, '₹ ?', true)
};

/** The ₹60 bar of 4 notebooks, with a notebook under each part. */
const fourBar = (y: number, labels = true): Entities => ({
	four: bar(100, y, 360, 4, {
		h: 44,
		shaded: 4,
		partLabels: labels ? ['₹15', '₹15', '₹15', '₹15'] : undefined,
		label: '₹60'
	})
});

const sevenBar = (y: number): Entities => ({
	seven: bar(100, y, 630, 7, {
		h: 44,
		shaded: 7,
		tone: 'teal',
		partLabels: Array<string>(7).fill('₹15'),
		label: '₹105'
	})
});

/** The notebook table: items, cost and the constant cost ÷ items. */
const notebookTable = (x: number, y: number) =>
	table(
		x,
		y,
		[
			['items', '1', '2', '3', '4', '5', '6', '7'],
			['cost', '15', '30', '45', '60', '75', '90', '105'],
			['cost ÷ items', '15', '15', '15', '15', '15', '15', '15']
		],
		{ colW: [130, 58, 58, 58, 58, 58, 58, 58], rowH: 42, highlightRow: 2 }
	);

const RICE = {
	usd: { c: '\\$', rows: ['\\$12', '\\$3', '\\$21'], cost: 21, one: 3 },
	inr: { c: '₹', rows: ['₹240', '₹60', '₹420'], cost: 420, one: 60 }
} as const;

/** Step 2's answer cards, with the right one lit after the reveal. */
function guessScene(revealed: boolean): Entities {
	return {
		...shelf,
		q: text(400, 310, '7 notebooks = ?', { size: 28, tone: 'unknown' }),
		...(Object.fromEntries(
			(['₹63', '₹105', '₹120'] as const).flatMap((c, i) => {
				const hot = revealed && c === '₹105';
				return [
					[
						`card${i}`,
						group(250 + i * 150, 385, 120, 50, {
							style: 'box',
							tone: hot ? 'result' : 'muted',
							filled: hot
						})
					],
					[`cardT${i}`, text(250 + i * 150, 385, c, { size: 22, tone: hot ? 'result' : 'ink' })]
				];
			})
		) as Entities)
	};
}

const lesson: LessonInput = {
	id: 'proportion-and-unitary-method',
	title: 'Proportion and the unitary method',
	summary:
		'Find the value of one, and you can find the value of any number. Plus how to spot when this does not work.',
	minutes: 9,
	level: 'beginner',
	version: 1,
	requires: ['ratios'],
	metrics: [
		{ key: 'items', label: 'Items' },
		{ key: 'cost', label: 'Cost' },
		{ key: 'perOne', label: 'Each' }
	],
	goals: [
		{ text: 'Find the value of one, then of any number: the unitary method', step: 4 },
		{ text: 'Two quantities are in proportion when their ratio never changes', step: 5 },
		{ text: 'Scale through a convenient number, not always 1', step: 6 },
		{ text: 'Find the best buy, and spot when quantities are <b>not</b> proportional', step: 9 }
	],
	steps: [
		{
			short: 'The question',
			chapter: 'problem',
			title: '4 notebooks cost ₹60. What about 7?',
			body: [
				'A shop sells 4 notebooks for ₹60. Every notebook costs the same.',
				'You need 7 notebooks. How much will they cost?'
			],
			changes: ['+ 4 notebooks ₹60', '+ 7 notebooks ₹?'],
			metrics: { items: 4, cost: 60, perOne: '?' },
			scene: {
				entities: {
					...shelf,
					q: text(400, 340, '7 notebooks = ?', { size: 30, tone: 'unknown' })
				}
			}
		},
		{
			short: 'First guess',
			chapter: 'predict',
			title: 'Make a guess',
			body: ['Before working it out, which looks right?'],
			callout: {
				kind: 'warn',
				text: 'When things are bought by the item, more items cost more items’ worth. Don’t add the difference in count to the price.'
			},
			changes: ['+ three answer cards'],
			metrics: { items: 7, cost: '?', perOne: '?' },
			predict: {
				question: '7 notebooks cost?',
				choices: [
					{ text: '₹105', correct: true },
					{
						text: '₹63',
						hint: 'You added 3 because 7 is 3 more than 4. But 3 more notebooks cost 3 notebooks’ worth of money, not ₹3.'
					},
					{ text: '₹120', hint: '₹120 buys 8 notebooks (double 4). You need 7.' }
				]
			},
			scene: { entities: guessScene(false) },
			live: ({ revealed }) => (revealed ? { scene: { entities: guessScene(true) } } : {})
		},
		{
			short: 'Value of one',
			chapter: 'explore',
			title: 'How much is one notebook?',
			body: [
				'Find the cost of <b>one</b> notebook first. ₹60 shared equally over 4 notebooks is $60 \\div 4 = 15$.',
				'So one notebook costs ₹15. This is called the <b>unit price</b>: the price of one unit.'
			],
			changes: ['− answer cards', '+ bar of 4 parts', '+ panel'],
			metrics: { items: 1, cost: 15, perOne: 15 },
			scene: {
				entities: {
					...fourBar(90),
					...Object.fromEntries([0, 1, 2, 3].map((i) => [`n${i}`, book(145 + i * 90, 165)])),
					calc: panel(200, 330, 400, ['₹60 ÷ 4 = ₹15 each'], { highlight: 0 })
				}
			}
		},
		{
			short: 'Then any number',
			chapter: 'technique',
			title: 'Seven notebooks',
			body: [
				'Now build 7 notebooks from the cost of one: $7 \\times 15 = 105$. Seven notebooks cost <b>₹105</b>.',
				'This two-step method is the <b>unitary method</b>: first find the value of one (unit), then multiply to get the value of as many as you need.'
			],
			callout: {
				kind: 'concept',
				text: 'Unitary method: ÷ to find one, × to find many.'
			},
			changes: ['+ bar of 7 parts'],
			metrics: { items: 7, cost: 105, perOne: 15 },
			scene: {
				entities: {
					...fourBar(90),
					...Object.fromEntries([0, 1, 2, 3].map((i) => [`n${i}`, book(145 + i * 90, 165)])),
					...sevenBar(225),
					...Object.fromEntries(
						[0, 1, 2, 3, 4, 5, 6].map((i) => [`m${i}`, book(145 + i * 90, 295)])
					),
					calc: panel(200, 330, 400, ['₹60 ÷ 4 = ₹15 each', '7 × ₹15 = ₹105'], {
						highlight: 1
					})
				}
			}
		},
		{
			short: 'Why it works',
			chapter: 'derive',
			title: 'Cost and number are in proportion',
			body: [
				'Every notebook adds the same ₹15. So whatever the number of notebooks, cost ÷ number is always 15. Doubling the notebooks doubles the cost; tripling triples it.',
				'When two quantities always keep the same ratio, they are <b>in proportion</b> (or proportional). 4 : 60 and 7 : 105 are equivalent ratios. That is why the unitary method works.'
			],
			callout: {
				kind: 'concept',
				text: 'A proportion is a statement that two ratios are equal, like 4 : 60 = 7 : 105.'
			},
			changes: ['− bars', '+ table with constant ratio row', '~ panel'],
			metrics: { items: 7, cost: 105, perOne: 15 },
			scene: {
				entities: {
					t: notebookTable(132, 90),
					calc: panel(200, 270, 400, ['4 : 60 = 7 : 105', 'both simplify to 1 : 15'], {
						highlight: 0
					})
				}
			}
		},
		{
			short: 'A shortcut',
			chapter: 'technique',
			title: 'You don’t always need to go down to 1',
			body: [
				'A cake uses 6 eggs and 300 g of flour. You have 9 eggs. How much flour?',
				'You could find the flour for 1 egg (50 g), but there is a shorter path. 3 eggs is half the recipe: 150 g. 9 eggs is three times that: <b>450 g</b>. Any number that divides both counts neatly can be your stepping stone.'
			],
			changes: ['− notebook table', '+ recipe card and ratio table with arrows'],
			metrics: { items: '9 eggs', cost: '450 g flour', perOne: '50 g flour' },
			scene: {
				entities: {
					...tag('recipe', 150, 50, 260, '6 eggs : 300 g flour'),
					half: jump(280, 410, 110, { height: 34, label: '÷ 2' }),
					triple: jump(410, 540, 110, { height: 34, label: '× 3' }),
					t: table(
						115,
						110,
						[
							['eggs', '6', '3', '9'],
							['flour', '300 g', '150 g', '450 g']
						],
						{ colW: [100, 130, 130, 130], rowH: 42, header: false, highlightCol: 3 }
					),
					l300: text(140, 248, '6 eggs: 300 g', { size: 17, anchor: 'end' }),
					f300: bar(150, 230, 300, 2, { h: 36, shaded: 2, tone: 'given' }),
					l150: text(140, 308, '3 eggs: 150 g', { size: 17, anchor: 'end' }),
					f150: bar(150, 290, 150, 1, { h: 36, shaded: 1, tone: 'given' }),
					l450: text(140, 368, '9 eggs: 450 g', { size: 17, anchor: 'end' }),
					f450: bar(150, 350, 450, 3, { h: 36, shaded: 3, tone: 'result' })
				}
			}
		},
		{
			short: 'In dollars',
			chapter: 'explore',
			title: 'Rice by the kilogram',
			body: [
				'4 kg of rice cost \\$12. How much do 7 kg cost? One kilogram costs $12 \\div 4 = 3$ dollars, so 7 kg cost $7 \\times 3 =$ <b>\\$21</b>.',
				'The method doesn’t care what is being counted: notebooks, eggs, kilograms or litres. Find one, then multiply.'
			],
			changes: ['~ new example: rice'],
			metrics: { items: 7, cost: 21, perOne: 3 },
			interact: {
				kind: 'toggle',
				key: 'money',
				label: 'Example',
				value: 'usd',
				options: [
					{ value: 'usd', label: '\\$' },
					{ value: 'inr', label: '₹' }
				]
			},
			scene: { entities: {} },
			live: (v) => {
				const r = RICE[String(v.money) === 'inr' ? 'inr' : 'usd'];
				return {
					scene: {
						entities: {
							t: table(
								260,
								100,
								[
									['rice', 'cost'],
									['4 kg', r.rows[0]],
									['1 kg', r.rows[1]],
									['7 kg', r.rows[2]]
								],
								{ colW: 140, rowH: 48, highlightRow: 3, size: 20 }
							),
							down: segment(580, 176, 580, 214, { arrow: 'end', label: '÷ 4', tone: 'accent' }),
							up: segment(580, 224, 580, 262, { arrow: 'end', label: '× 7', tone: 'result' }),
							sum: text(400, 350, `1 kg costs ${r.rows[1]}, so 7 kg cost ${r.rows[2]}`, {
								size: 22
							})
						}
					},
					metrics: { items: 7, cost: r.cost, perOne: r.one }
				};
			}
		},
		{
			short: 'Best buy',
			chapter: 'technique',
			title: 'Which pack is better value?',
			body: [
				'Shops sell different sizes at different prices. To compare, find the price of the <b>same amount</b> from each. 250 g goes into both 500 g and 750 g.',
				'Small pack: 2 blocks for ₹40, so ₹20 per 250 g. Big pack: 3 blocks for ₹54, so ₹18 per 250 g. The <b>big pack is better value</b>.'
			],
			changes: ['− rice table', '+ two packs split into 250 g blocks'],
			metrics: { items: '250 g', cost: 18, perOne: '₹18 per 250 g' },
			scene: {
				entities: {
					small: bar(100, 110, 240, 2, {
						h: 50,
						shaded: 2,
						tone: 'given',
						partLabels: ['₹20', '₹20'],
						label: '500 g for ₹40',
						below: '2 blocks of 250 g'
					}),
					big: bar(100, 250, 360, 3, {
						h: 50,
						shaded: 3,
						tone: 'teal',
						partLabels: ['₹18', '₹18', '₹18'],
						label: '750 g for ₹54',
						below: '3 blocks of 250 g'
					}),
					bestBox: group(600, 275, 170, 50, { style: 'box', tone: 'result', filled: true }),
					bestText: text(600, 275, 'better value', { size: 22, tone: 'result' }),
					per: text(560, 135, 'per 250 g: ₹20 vs ₹18', { size: 20 })
				}
			}
		},
		{
			short: 'Not always',
			chapter: 'insight',
			title: 'Check before you scale',
			body: [
				'One shirt takes 1 hour to dry on a washing line. How long do 3 shirts take, hung side by side? Still about 1 hour. They dry <b>at the same time</b>.',
				'Drying time is not proportional to the number of shirts. Before you use the unitary method, ask: does doubling one amount really double the other?'
			],
			callout: {
				kind: 'warn',
				text: 'Only scale when the quantities are truly in proportion. Ask: “Does each extra item add the same amount?”'
			},
			changes: ['− tea packs', '+ washing line with 1 or 3 shirts'],
			metrics: { items: 3, cost: '—', perOne: '—' },
			interact: {
				kind: 'toggle',
				key: 'shirts',
				label: 'Shirts',
				value: '3',
				options: [
					{ value: '1', label: '1 shirt' },
					{ value: '3', label: '3 shirts' }
				]
			},
			scene: { entities: {} },
			live: (v) => {
				const three = String(v.shirts) !== '1';
				const xs = three ? [200, 330, 460] : [330];
				return {
					scene: {
						entities: {
							postL: segment(90, 110, 90, 330, { width: 5 }),
							postR: segment(570, 110, 570, 330, { width: 5 }),
							rope: segment(90, 120, 570, 120, { width: 2 }),
							...Object.fromEntries(
								xs.map((x, i) => [
									`sh${i}`,
									group(x, 175, 70, 90, { style: 'box', tone: 'blue', filled: true })
								])
							),
							face: circle(680, 170, 60, { label: '1 hour' }),
							handM: segment(680, 170, 680, 125, { width: 3 }),
							handH: segment(680, 170, 712, 170, { width: 4 }),
							...(three
								? {
										wrong: text(680, 320, '3 hours?', { size: 24, tone: 'muted' }),
										wrongX: segment(630, 335, 730, 305, { tone: 'error', width: 3 })
									}
								: {}),
							count: text(330, 380, three ? '3 shirts: 1 hour' : '1 shirt: 1 hour', {
								size: 24,
								tone: 'result'
							})
						}
					},
					metrics: { items: three ? 3 : 1, cost: '—', perOne: '—' }
				};
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Unitary method: find the value of one, then multiply.</li><li>Quantities are in proportion when their ratio stays the same.</li><li>You can scale through any convenient number, not only 1.</li><li>For best buys, compare the price of the same amount.</li><li>Check that the situation really is proportional before scaling.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: rates, like speed: kilometres for each hour.'
			},
			metrics: { items: 7, cost: 105, perOne: 15 },
			scene: {
				entities: {
					t: notebookTable(132, 40),
					...fourBar(230),
					...sevenBar(340)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question: '6 pens cost ₹90. How much do 10 pens cost?',
			answer: 150,
			unit: '₹',
			explain: 'One pen costs $90 \\div 6 = 15$, so 10 pens cost $10 \\times 15 = 150$.'
		},
		{
			kind: 'choice',
			question: 'Which is better value for dal: 500 g for ₹60 or 1 kg for ₹110?',
			choices: [
				{ text: '500 g for ₹60' },
				{ text: '1 kg for ₹110', correct: true },
				{ text: 'They are the same value' }
			],
			explain:
				'Compare the same amount: 500 g for ₹60 means 1 kg for ₹120, which is more than ₹110.'
		},
		{
			kind: 'choice',
			question:
				'A 1-year-old is 75 cm tall. Can you use proportion to say she will be 750 cm tall at 10?',
			choices: [
				{ text: 'Yes, 10 times the age gives 10 times the height' },
				{ text: 'No, height is not in proportion to age', correct: true }
			],
			explain:
				'Check the situation is proportional before scaling. Children do not grow at a fixed rate per year.'
		}
	]
};

export default lesson;
