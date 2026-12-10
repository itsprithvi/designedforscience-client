import type { Entity, Tone } from '@dfs/engine';
import { counter, grid, panel, slots, table, text, tree, type TreeNode } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/09-sequences-vectors-matrices/05-counting-principle.md
 * Shirts keep the ids sh0…sh2 and trousers tr0, tr1 from the loose pile to
 * the grid headers. Tree nodes are text boxes tinted with each item's
 * colour; each leaf gets a small shirt + trousers picture beside it. The
 * "stack of 2 layers" is a second grid drawn offset behind the first.
 */

type Entities = Record<string, Entity>;

const SHIRTS: { name: string; tone: Tone }[] = [
	{ name: 'red', tone: 'error' },
	{ name: 'blue', tone: 'blue' },
	{ name: 'green', tone: 'result' }
];
const TROUSERS: { name: string; tone: Tone }[] = [
	{ name: 'black', tone: 'ink' },
	{ name: 'grey', tone: 'muted' }
];

/** A small outfit picture: shirt and trousers side by side. */
const outfit = (id: string, x: number, y: number, s: number, t: number, r = 13): Entities => ({
	[`${id}s`]: counter(x - r - 2, y, { style: 'shirt', tone: SHIRTS[s]!.tone, r }),
	[`${id}t`]: counter(x + r + 2, y, { style: 'trousers', tone: TROUSERS[t]!.tone, r })
});

/** The 3 × 2 outfit grid with shirt and trouser headers. */
const G = { x: 300, y: 130, cell: 90 };
function outfitGrid(): Entities {
	const out: Entities = { og: grid(G.x, G.y, 3, 2, { cell: G.cell }) };
	SHIRTS.forEach((s, i) => {
		out[`sh${i}`] = counter(G.x - 36, G.y + (i + 0.5) * G.cell, {
			style: 'shirt',
			tone: s.tone,
			r: 22
		});
		TROUSERS.forEach((_, j) =>
			Object.assign(
				out,
				outfit(`o${i}${j}`, G.x + (j + 0.5) * G.cell, G.y + (i + 0.5) * G.cell, i, j, 16)
			)
		);
	});
	TROUSERS.forEach((t, j) => {
		out[`tr${j}`] = counter(G.x + (j + 0.5) * G.cell, G.y - 34, {
			style: 'trousers',
			tone: t.tone,
			r: 22
		});
	});
	return out;
}

const shoes = (): Entities => ({
	shoe0: counter(620, 170, { style: 'shoe', tone: 'muted', r: 24 }),
	shoe0L: text(660, 170, 'trainers', { size: 16, anchor: 'start' }),
	shoe1: counter(620, 250, { style: 'shoe', tone: 'accent', r: 24 }),
	shoe1L: text(660, 250, 'sandals', { size: 16, anchor: 'start' })
});

/** Numbered outfit pictures at the end of each tree branch. */
function leaves(): Entities {
	const out: Entities = {};
	SHIRTS.forEach((_, i) =>
		TROUSERS.forEach((_, j) => {
			const k = i * 2 + j;
			const y = 45 + k * 72;
			Object.assign(out, outfit(`o${i}${j}`, 560, y, i, j));
			out[`n${k}`] = text(625, y, String(k + 1), { size: 20, tone: 'accent' });
		})
	);
	return out;
}

const FRIENDS = ['Asha', 'Ben', 'Chen', 'Dev'];
const FRIEND_TONES: Tone[] = ['accent', 'blue', 'teal', 'result'];

const lesson: LessonInput = {
	id: 'counting-principle',
	title: 'The counting principle and factorials',
	summary: 'Count outfits, PINs and queues without listing a single one.',
	minutes: 8,
	level: 'advanced',
	version: 1,
	requires: ['multiplication-as-repeated-addition'],
	metrics: [
		{ key: 'first', label: '1st choice' },
		{ key: 'second', label: '2nd choice' },
		{ key: 'total', label: 'Total ways' }
	],
	goals: [
		{ text: 'Count combined choices with a tree and a grid', step: 3 },
		{ text: 'Use the counting principle: "this AND then that" multiplies', step: 4 },
		{ text: 'Count arrangements with factorials, $n!$', step: 7 }
	],
	steps: [
		{
			short: 'Outfits?',
			chapter: 'problem',
			title: 'How many outfits?',
			body: [
				'You have 3 T-shirts (red, blue, green) and 2 pairs of trousers (black, grey). An outfit is one T-shirt <b>and</b> one pair of trousers.',
				'How many different outfits can you make?'
			],
			changes: ['+ 3 shirts', '+ 2 trousers', '+ question'],
			metrics: { first: '?', second: '?', total: '?' },
			scene: {
				entities: {
					...Object.fromEntries(
						SHIRTS.map((s, i) => [
							`sh${i}`,
							counter(120, 120 + i * 80, { style: 'shirt', tone: s.tone, r: 30 })
						])
					),
					...Object.fromEntries(
						TROUSERS.map((t, j) => [
							`tr${j}`,
							counter(300, 160 + j * 80, { style: 'trousers', tone: t.tone, r: 30 })
						])
					),
					q: text(580, 200, 'outfits = ?', { size: 30, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Tree',
			chapter: 'explore',
			title: 'Branch for each choice',
			body: [
				'Draw a branch for each shirt. From each shirt, draw a branch for each pair of trousers. Every path from left to right is one outfit.',
				'Count the ends of the branches: <b>6 outfits</b>.'
			],
			changes: ['− loose counters', '+ tree with 3 then 6 branches', '+ leaf numbers'],
			metrics: { first: 3, second: 2, total: 6 },
			scene: {
				entities: {
					tr: tree(
						[
							{ id: 'root', x: 80, y: 225, label: 'start' },
							...SHIRTS.map((s, i) => ({
								id: `s${i}`,
								x: 250,
								y: 90 + i * 135,
								label: s.name,
								tone: s.tone
							})),
							...SHIRTS.flatMap((_, i) =>
								TROUSERS.map(
									(t, j) =>
										({
											id: `t${i}${j}`,
											x: 440,
											y: 45 + (i * 2 + j) * 72,
											label: t.name,
											tone: t.tone === 'ink' ? 'muted' : undefined
										}) satisfies TreeNode
								)
							)
						],
						[
							...SHIRTS.map((_, i) => ['root', `s${i}`] as [string, string]),
							...SHIRTS.flatMap((_, i) =>
								TROUSERS.map((_, j) => [`s${i}`, `t${i}${j}`] as [string, string])
							)
						],
						{ r: 24 }
					),
					...leaves()
				}
			}
		},
		{
			short: 'Grid',
			chapter: 'derive',
			title: 'Every shirt meets every trouser',
			body: [
				'Put shirts down the side and trousers across the top. Each cell is one shirt with one pair of trousers, and every possible pair gets exactly one cell.',
				'That is an array with 3 rows of 2, so there are <b>3 × 2 = 6</b> outfits.'
			],
			changes: ['− tree', '+ 3 × 2 grid of outfits'],
			metrics: { first: 3, second: 2, total: 6 },
			scene: {
				entities: {
					...outfitGrid(),
					cap: text(632, 265, '3 rows × 2 columns = 6', { size: 19, tone: 'result' })
				}
			}
		},
		{
			short: 'Add shoes',
			chapter: 'predict',
			title: 'Add shoes',
			body: [
				'Now you also choose shoes: trainers or sandals. Every one of the 6 shirt-and-trouser outfits can go with either pair.',
				'How many complete outfits are there now?'
			],
			callout: {
				kind: 'warn',
				text: '"This AND then that" multiplies. You add only when you pick <b>one or the other</b>, for example a T-shirt OR a jumper.'
			},
			changes: ['+ 2 shoes', '~ question'],
			metrics: { first: 6, second: 2, total: '?' },
			predict: {
				question: 'How many outfits with shoes?',
				choices: [
					{ text: '12', correct: true },
					{
						text: '8',
						hint: 'That is 6 + 2. But each of the 6 outfits can take either pair of shoes. That is 6 groups of 2.'
					},
					{
						text: '7',
						hint: 'That is 3 + 2 + 2, adding the items. Count the outfits, not the clothes.'
					}
				]
			},
			scene: { entities: {} },
			live: ({ revealed }) => ({
				scene: {
					entities: revealed
						? {
								layer2: grid(G.x + 30, G.y + 30, 3, 2, { cell: G.cell }),
								l2: counter(G.x + 2 * G.cell + 15, G.y + 3 * G.cell + 15, {
									style: 'shoe',
									tone: 'accent',
									r: 14
								}),
								...outfitGrid(),
								l1: counter(G.x - 36, G.y - 34, {
									style: 'shoe',
									tone: 'muted',
									r: 14
								}),
								...shoes(),
								cap: text(640, 340, '$3 \\times 2 \\times 2 = 12$', { size: 24, tone: 'result' })
							}
						: {
								...outfitGrid(),
								...shoes(),
								cap: text(640, 340, 'outfits with shoes = ?', { size: 20, tone: 'unknown' })
							}
				},
				metrics: { first: 6, second: 2, total: revealed ? 12 : '?' }
			})
		},
		{
			short: 'The principle',
			chapter: 'insight',
			title: 'Multiply the number of options',
			body: [
				'If one choice can be made in $m$ ways, and the next in $n$ ways whatever you picked first, then together there are <b>$m \\times n$</b> ways. This is the <b>counting principle</b>. It works for any number of choices in a row.'
			],
			callout: {
				kind: 'concept',
				text: 'Draw one box (a "slot") for each choice. Write how many options go in each box. Multiply.'
			},
			changes: ['− grid layers', '+ three slots', '+ panel'],
			metrics: { first: 3, second: 2, total: 12 },
			scene: {
				entities: {
					sl: slots(180, 130, [3, 2, 2], {
						w: 90,
						h: 90,
						gap: 56,
						captions: ['shirt', 'trousers', 'shoes'],
						result: '$= 12$'
					}),
					work: panel(230, 290, 340, ['shirts × trousers × shoes', '$3 \\times 2 \\times 2 = 12$'])
				}
			}
		},
		{
			short: 'PIN codes',
			chapter: 'technique',
			title: 'How many 4-digit PINs?',
			body: [
				'A PIN has 4 digits, and each can be any of 0–9: 10 options per slot. Digits may repeat.',
				'So there are $10 \\times 10 \\times 10 \\times 10 = $ <b>10 000</b> PINs. That matches counting 0000 up to 9999.'
			],
			changes: ['− shirt slots', '+ four digit slots', '+ panel'],
			metrics: { first: 10, second: 10, total: '10 000' },
			interact: {
				kind: 'input',
				prompt: 'How many 3-letter codes can you make from A–Z if letters may repeat?',
				answer: 17576,
				hints: [
					{ values: [78], text: 'That is 26 + 26 + 26. Each slot multiplies.' },
					{
						values: [15600],
						text: 'That stops letters repeating. Here every slot has all 26 letters.'
					}
				],
				otherHint: 'There are 26 letters for each of the 3 slots: $26 \\times 26 \\times 26$.'
			},
			scene: {
				entities: {
					sl: slots(150, 90, [10, 10, 10, 10], {
						w: 80,
						h: 80,
						gap: 44,
						captions: ['1st digit', '2nd digit', '3rd digit', '4th digit']
					}),
					work: panel(200, 250, 400, ['$10 \\times 10 \\times 10 \\times 10 = 10\\,000$']),
					list: text(400, 360, '0000, 0001, …, 9999', { size: 22, tone: 'muted' })
				}
			}
		},
		{
			short: 'Queues',
			chapter: 'derive',
			title: '4 friends in a queue',
			body: [
				'Who stands first? Any of the 4. Once someone is first, only <b>3</b> people are left for second place, then 2, then 1.',
				'So there are $4 \\times 3 \\times 2 \\times 1 = 24$ queues. Multiplying all the whole numbers from $n$ down to 1 is called <b>$n$ factorial</b>, written $n!$. So $4! = 24$.'
			],
			callout: {
				kind: 'insight',
				text: 'The numbers go down because each person can only stand in one place.'
			},
			changes: ['− digit slots', '+ four friends', '+ queue slots filling 4, 3, 2, 1', '~ panel'],
			metrics: { first: 4, second: 3, total: 24 },
			scene: {
				entities: {
					...Object.fromEntries(
						FRIENDS.map((name, i) => [
							`f${i}`,
							counter(150 + i * 124 + 40, 105, {
								style: 'person',
								tone: FRIEND_TONES[i],
								r: 28,
								label: name
							})
						])
					),
					sl: slots(150, 170, [4, 3, 2, 1], {
						w: 80,
						h: 80,
						gap: 44,
						captions: ['1st', '2nd', '3rd', '4th']
					}),
					work: panel(230, 320, 340, ['$4 \\times 3 \\times 2 \\times 1 = 24$', '$= 4!$'])
				}
			}
		},
		{
			short: 'Factorials',
			chapter: 'insight',
			title: 'From $1!$ to $10!$, and $0!$',
			body: [
				'Each factorial is the one before times the next number: $5! = 5 \\times 4! = 120$. They grow very fast: $10! = 3\\,628\\,800$.',
				'What about $0!$? The pattern says $1! = 1 \\times 0!$. Since $1! = 1$, we need <b>$0! = 1$</b>. It also makes sense: there is exactly one way to line up nobody.'
			],
			changes: ['− friends and slots', '+ factorial table', '+ row for 0!'],
			metrics: { first: '—', second: '—', total: '3 628 800' },
			scene: {
				entities: {
					ft: table(
						100,
						40,
						[
							['$n$', '$n!$'],
							['0', '1'],
							['1', '1'],
							['2', '2'],
							['3', '6'],
							['4', '24'],
							['5', '120'],
							['6', '720'],
							['…', '…'],
							['10', '3 628 800']
						],
						{ colW: [80, 150], rowH: 36, size: 18, highlightRow: 1, tone: 'result' }
					),
					...Object.fromEntries(
						[2, 3, 4, 5, 6].map((n) => [
							`x${n}`,
							text(345, 40 + 36 * (n + 1), `× ${n}`, { size: 16, tone: 'accent', anchor: 'start' })
						])
					),
					work: panel(
						430,
						150,
						340,
						['$n! = n \\times (n - 1)!$', '$1! = 1 \\times 0!$, so $0! = 1$'],
						{
							highlight: 1
						}
					)
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Counting principle:</b> $m$ ways, then $n$ ways, gives $m \\times n$ ways in total.</li><li>Draw a slot for each choice, write the options in it, multiply.</li><li>If items cannot be reused, the options shrink by 1 each slot.</li><li>$n! = n \\times (n - 1) \\times \\dots \\times 1$ counts the ways to line up $n$ things; $0! = 1$.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: what if only some of the friends get a place, like gold, silver and bronze? That is a permutation.'
			},
			changes: ['− table', '+ three summary slot rows'],
			metrics: { first: '—', second: '—', total: '—' },
			scene: {
				entities: {
					r1: text(40, 85, 'outfits', { size: 20, anchor: 'start' }),
					s1: slots(180, 55, [3, 2, 2], { w: 60, h: 60, gap: 40, size: 22, result: '$= 12$' }),
					r2: text(40, 210, 'PIN', { size: 20, anchor: 'start' }),
					s2: slots(180, 180, [10, 10, 10, 10], {
						w: 60,
						h: 60,
						gap: 40,
						size: 22,
						result: '$= 10\\,000$'
					}),
					r3: text(40, 335, 'queue', { size: 20, anchor: 'start' }),
					s3: slots(180, 305, [4, 3, 2, 1], { w: 60, h: 60, gap: 40, size: 22, result: '$= 24$' })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question: 'How many 4-digit PINs are there if no digit may be used twice?',
			answer: 5040,
			explain: '10 choices, then 9, then 8, then 7: $10 \\times 9 \\times 8 \\times 7 = 5040$.'
		},
		{
			kind: 'choice',
			question: 'What is $\\dfrac{5!}{3!}$?',
			choices: [{ text: '2' }, { text: '20', correct: true }, { text: '60' }],
			explain:
				'$\\frac{5 \\times 4 \\times 3 \\times 2 \\times 1}{3 \\times 2 \\times 1} = 5 \\times 4 = 20$. You cannot just subtract or divide the 5 and 3.'
		}
	]
};

export default lesson;
