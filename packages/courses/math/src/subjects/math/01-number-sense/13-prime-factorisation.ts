import type { Entity } from '@dfs/engine';
import {
	counter,
	group,
	panel,
	segment,
	text,
	tree,
	type TreeEntity,
	type TreeNode
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/01-number-sense/13-prime-factorisation.md
 * Factor trees use the kit's `tree`; prime leaves are circled. Prime chips
 * are counters with a number inside.
 */

type Entities = Record<string, Entity>;

/** A factor-tree node: [id, x, y, label, parent?, circled?, tone?]. */
type Row = [string, number, number, string, string?, boolean?, TreeNode['tone']?];

function factorTree(rows: Row[], dx = 0, r = 22): TreeEntity {
	const nodes: TreeNode[] = rows.map(([id, x, y, label, , circled, tone]) => ({
		id,
		x: x + dx,
		y,
		label,
		circled,
		tone
	}));
	const edges = rows
		.filter((row) => row[4])
		.map(([id, , , , parent]) => [parent!, id] as [string, string]);
	return tree(nodes, edges, { r });
}

/* 60 = 6 × 10, centred on x = 200. */
const SPLIT_6x10: Row[] = [
	['r', 200, 80, '60'],
	['a', 130, 170, '6', 'r'],
	['b', 270, 170, '10', 'r'],
	['a1', 95, 260, '2', 'a', true],
	['a2', 165, 260, '3', 'a', true],
	['b1', 235, 260, '2', 'b', true],
	['b2', 305, 260, '5', 'b', true]
];

/* 60 = 4 × 15, centred on x = 200. */
const SPLIT_4x15: Row[] = [
	['r', 200, 80, '60'],
	['a', 130, 170, '4', 'r'],
	['b', 270, 170, '15', 'r'],
	['a1', 95, 260, '2', 'a', true],
	['a2', 165, 260, '2', 'a', true],
	['b1', 235, 260, '3', 'b', true],
	['b2', 305, 260, '5', 'b', true]
];

/** Step 6 trees, centred on x = 330 with levels 80 apart. */
const SPLITS: Record<string, { rows: Row[]; levels: string[] }> = {
	'6x10': {
		rows: [
			['r', 330, 70, '60'],
			['a', 250, 150, '6', 'r'],
			['b', 410, 150, '10', 'r'],
			['a1', 210, 230, '2', 'a', true],
			['a2', 290, 230, '3', 'a', true],
			['b1', 370, 230, '2', 'b', true],
			['b2', 450, 230, '5', 'b', true]
		],
		levels: ['60', '6, 10', '2, 3, 2, 5']
	},
	'4x15': {
		rows: [
			['r', 330, 70, '60'],
			['a', 250, 150, '4', 'r'],
			['b', 410, 150, '15', 'r'],
			['a1', 210, 230, '2', 'a', true],
			['a2', 290, 230, '2', 'a', true],
			['b1', 370, 230, '3', 'b', true],
			['b2', 450, 230, '5', 'b', true]
		],
		levels: ['60', '4, 15', '2, 2, 3, 5']
	},
	'2x30': {
		rows: [
			['r', 330, 70, '60'],
			['a', 250, 150, '2', 'r', true],
			['b', 410, 150, '30', 'r'],
			['b1', 370, 230, '2', 'b', true],
			['b2', 450, 230, '15', 'b'],
			['c1', 410, 310, '3', 'b2', true],
			['c2', 490, 310, '5', 'b2', true]
		],
		levels: ['60', '2, 30', '2, 15', '3, 5']
	},
	'3x20': {
		rows: [
			['r', 330, 70, '60'],
			['a', 250, 150, '3', 'r', true],
			['b', 410, 150, '20', 'r'],
			['b1', 370, 230, '2', 'b', true],
			['b2', 450, 230, '10', 'b'],
			['c1', 410, 310, '2', 'b2', true],
			['c2', 490, 310, '5', 'b2', true]
		],
		levels: ['60', '3, 20', '2, 10', '2, 5']
	}
};

/** Prime chips in a row centred at (cx, y). */
function chips(
	prefix: string,
	values: number[],
	cx: number,
	y: number,
	gap: number,
	o: { r?: number; lit?: number[] } = {}
): Entities {
	const out: Entities = {};
	values.forEach((v, i) => {
		out[`${prefix}${i}`] = counter(cx + (i - (values.length - 1) / 2) * gap, y, {
			r: o.r ?? 20,
			text: String(v),
			tone: o.lit?.includes(v) ? 'result' : 'given'
		});
	});
	return out;
}

const tray = (lit: number[] = []): Entities => ({
	tray: group(400, 395, 460, 60, { style: 'tray', tone: 'muted' }),
	...chips('t', [2, 3, 5, 7, 11, 13], 400, 395, 68, { lit })
});

const PF60 = '$2 \\times 2 \\times 3 \\times 5$';

const lesson: LessonInput = {
	id: 'prime-factorisation',
	title: 'Factor trees',
	summary:
		'Split any number again and again until only primes are left. However you split, you always reach the same primes.',
	minutes: 8,
	level: 'beginner',
	version: 1,
	requires: ['prime-and-composite', 'factors-and-multiples'],
	metrics: [
		{ key: 'n', label: 'Number' },
		{ key: 'leaves', label: 'Prime leaves' },
		{ key: 'check', label: 'Check' }
	],
	goals: [
		{ text: 'Split a number with a factor tree until every leaf is prime', step: 3 },
		{ text: 'Write the prime factorisation and check it by multiplying', step: 4 },
		{ text: 'Explain why every tree ends, and see that every tree gives the same primes', step: 6 },
		{ text: 'Use repeated division as a second method', step: 8 }
	],
	steps: [
		{
			short: 'The question',
			chapter: 'problem',
			title: 'Which primes is 60 built from?',
			body: [
				'A <b>prime</b> has exactly two factors, so it cannot be split into smaller factors. A composite number can.',
				'So can every number be built by multiplying primes together? And if so, which primes make 60?'
			],
			changes: ['+ question 60 = ? × ? × …', '+ tray of prime chips'],
			metrics: { n: 60, leaves: '?', check: '?' },
			scene: {
				entities: {
					q: text(400, 170, '$60 = ? \\times ? \\times \\dots$', { size: 44, tone: 'unknown' }),
					...tray()
				}
			}
		},
		{
			short: 'First split',
			chapter: 'explore',
			title: 'Split 60 into any factor pair',
			body: [
				'Pick any factor pair of 60 except 1 × 60. Here, $60 = 6 \\times 10$. Draw two branches down from 60.',
				'This is a <b>factor tree</b>. The numbers at the ends of the branches are its <b>leaves</b>.'
			],
			changes: ['+ root 60 with branches to 6 and 10'],
			metrics: { n: 60, leaves: '?', check: '?' },
			scene: {
				entities: {
					tree1: factorTree(SPLIT_6x10.slice(0, 3), 200),
					...tray()
				}
			}
		},
		{
			short: 'Keep splitting',
			chapter: 'explore',
			title: 'Split again until every leaf is prime',
			body: [
				'6 is composite, so split it: $6 = 2 \\times 3$. 10 is composite too: $10 = 2 \\times 5$.',
				'Now every leaf is prime: 2, 3, 2 and 5. Circle them. A prime can’t split, so <b>the tree is finished</b>.'
			],
			changes: ['+ branches 6 → 2, 3 and 10 → 2, 5', '~ prime leaves circled'],
			metrics: { n: 60, leaves: '2, 3, 2, 5', check: '?' },
			scene: {
				entities: {
					tree1: factorTree(SPLIT_6x10, 200),
					...tray([2, 3, 5])
				}
			}
		},
		{
			short: 'Write it down',
			chapter: 'technique',
			title: 'The prime factorisation of 60',
			body: [
				'Write the leaves as one multiplication, smallest first: $60 = 2 \\times 2 \\times 3 \\times 5$. This is the <b>prime factorisation</b> of 60.',
				'Check it by multiplying back: $2 \\times 2 = 4$, $4 \\times 3 = 12$, $12 \\times 5 = 60$.'
			],
			changes: ['+ sorted leaves 2 × 2 × 3 × 5', '+ panel check'],
			metrics: { n: 60, leaves: '2, 2, 3, 5', check: 60 },
			scene: {
				entities: {
					tree1: factorTree(SPLIT_6x10),
					row1: text(200, 340, PF60, { size: 26, tone: 'result' }),
					work: panel(440, 80, 320, [
						'$2 \\times 2 = 4$',
						'$4 \\times 3 = 12$',
						'$12 \\times 5 = 60$ ✓'
					]),
					q: text(600, 290, `$60 = ${PF60.slice(1)}`, { size: 28, tone: 'result' })
				}
			}
		},
		{
			short: 'A different tree',
			chapter: 'predict',
			title: 'Start with 4 × 15 instead. What happens?',
			body: [
				'Try a different first split: $60 = 4 \\times 15$. Then $4 = 2 \\times 2$ and $15 = 3 \\times 5$.'
			],
			revealBody: [
				'The tree has a different shape, but the leaves are <b>the same primes</b>: two 2s, one 3, one 5.'
			],
			changes: ['+ second tree starting 4 × 15', '+ its sorted leaves'],
			metrics: { n: 60, leaves: '2, 2, 3, 5', check: 60 },
			predict: {
				question: 'If you start with 60 = 4 × 15, which primes will the leaves be?',
				choices: [
					{ text: '2, 2, 3, 5', correct: true },
					{
						text: '2, 3, 5',
						hint: 'Multiply them: 2 × 3 × 5 = 30, not 60. One prime is missing.'
					},
					{ text: '4, 3, 5', hint: '4 is not prime: it still splits into 2 × 2.' }
				]
			},
			scene: { entities: {} },
			live: ({ revealed }) => ({
				scene: {
					entities: {
						tree1: factorTree(SPLIT_6x10),
						row1: text(200, 340, PF60, { size: 26, tone: 'result' }),
						tree2: factorTree(
							revealed
								? SPLIT_4x15
								: SPLIT_4x15.map((r, i): Row =>
										i < 3 ? r : [r[0], r[1], r[2], '?', r[4], false, 'unknown']
									),
							400
						),
						row2: revealed
							? text(600, 340, PF60, { size: 26, tone: 'result' })
							: text(600, 340, '?', { size: 26, tone: 'unknown' }),
						...(revealed
							? { same: text(400, 400, 'same primes', { size: 22, tone: 'result' }) }
							: {})
					}
				}
			})
		},
		{
			short: 'Why it always works',
			chapter: 'derive',
			title: 'Every tree ends, and always with the same primes',
			body: [
				'Why does a tree always finish? Each split turns a number into two <b>smaller</b> numbers, each at least 2. Numbers can’t keep shrinking forever without going below 2, so the splitting must stop. It stops only when no leaf can split, which means every leaf is prime.',
				'You also saw that different trees gave the same primes. That is always true. Mathematicians have proved that <b>every whole number bigger than 1 has exactly one set of prime factors</b>. It is called the Fundamental Theorem of Arithmetic.'
			],
			callout: {
				kind: 'insight',
				text: 'Each number has its own unique prime "recipe", like a fingerprint.'
			},
			changes: ['− second tree', '+ "shrinking" labels', '+ theorem statement'],
			metrics: { n: 60, leaves: '2, 2, 3, 5', check: 60 },
			interact: {
				kind: 'toggle',
				key: 'split',
				label: 'First split',
				value: '6x10',
				options: [
					{ value: '6x10', label: '$6 \\times 10$' },
					{ value: '4x15', label: '$4 \\times 15$' },
					{ value: '2x30', label: '$2 \\times 30$' },
					{ value: '3x20', label: '$3 \\times 20$' }
				]
			},
			scene: { entities: {} },
			live: (v) => {
				const s = SPLITS[String(v.split)] ?? SPLITS['6x10']!;
				const out: Entities = {
					shrink: text(620, 30, 'numbers shrink, but never below 2', {
						size: 16,
						tone: 'accent'
					}),
					tree1: factorTree(s.rows),
					down: segment(545, 60, 545, 320, { arrow: 'end', tone: 'accent', width: 3 })
				};
				s.levels.forEach((l, i) => {
					out[`lv${i}`] = text(570, 70 + i * 80, l, { size: 18, anchor: 'start', bold: false });
				});
				out.row1 = text(330, 365, PF60, { size: 26, tone: 'result' });
				out.thm = text(
					400,
					412,
					'Every whole number above 1 has exactly one prime factorisation.',
					{ size: 18 }
				);
				return { scene: { entities: out } };
			}
		},
		{
			short: 'Common mistakes',
			chapter: 'insight',
			title: 'Two ways a tree goes wrong',
			body: [
				'Left: someone stopped with a 6 still on the tree. 6 is not prime, so it must split into $2 \\times 3$. Then the leaves are 2, 5, 2 and 3: the same primes as before.',
				'Right: splitting $60 = 1 \\times 60$ gives back 60 itself. Nothing gets smaller, so the tree goes on forever. 1 is not prime and never appears as a leaf.'
			],
			callout: {
				kind: 'warn',
				text: 'Only stop when <b>every</b> leaf is prime. Never use 1 as a branch.'
			},
			changes: ['+ tree with a composite leaf', '+ tree using 1 × 60'],
			metrics: { n: 60, leaves: '?', check: '?' },
			scene: {
				entities: {
					xL: text(70, 80, '✗', { size: 40, tone: 'error' }),
					bad1: factorTree([
						['r', 200, 80, '60'],
						['a', 130, 170, '2', 'r', true],
						['b', 270, 170, '30', 'r'],
						['b1', 220, 260, '5', 'b', true],
						['b2', 320, 260, '6', 'b', false, 'error']
					]),
					bad1Lbl: text(320, 310, 'not prime yet', { size: 18, tone: 'error' }),
					xR: text(420, 80, '✗', { size: 40, tone: 'error' }),
					bad2: tree(
						[
							{ id: 'r', x: 520, y: 80, label: '60' },
							{ id: 'a', x: 450, y: 160, label: '1' },
							{ id: 'b', x: 590, y: 160, label: '60' },
							{ id: 'c', x: 520, y: 240, label: '1' },
							{ id: 'd', x: 660, y: 240, label: '60' },
							{ id: 'e', x: 590, y: 320, label: '1', faded: true },
							{ id: 'f', x: 730, y: 320, label: '60', faded: true }
						],
						[
							['r', 'a'],
							['r', 'b'],
							['b', 'c'],
							['b', 'd'],
							['d', 'e'],
							['d', 'f']
						]
					),
					bad2Lbl: text(640, 395, 'never ends', { size: 20, tone: 'error' })
				}
			}
		},
		{
			short: 'Repeated division',
			chapter: 'technique',
			title: 'A second method: divide by primes in order',
			body: [
				'Many schools use a ladder instead of a tree. Divide by the smallest prime that works, write the answer below, and repeat. 84 ÷ 2 = 42, 42 ÷ 2 = 21, 21 ÷ 3 = 7, and 7 ÷ 7 = 1.'
			],
			revealBody: [
				'The primes down the left side are the factorisation: $84 = 2 \\times 2 \\times 3 \\times 7$. It is the same as a tree that always splits off the smallest prime.'
			],
			changes: ['− mistake trees', '+ division ladder for 84', '+ matching tree'],
			metrics: { n: 84, leaves: '?', check: '?' },
			// The learner types the line after 2 | 42; the rest appears on the reveal.
			interact: {
				kind: 'input',
				prompt: 'Next number in the ladder, under 42:',
				answer: 21,
				otherHint: 'Divide by the same prime again if it still works.'
			},
			scene: { entities: {} },
			live: ({ revealed }) => {
				const full: Row[] = [
					['r', 520, 70, '84'],
					['a', 450, 150, '2', 'r', true],
					['b', 590, 150, '42', 'r'],
					['b1', 520, 230, '2', 'b', true],
					['b2', 660, 230, '21', 'b'],
					['c1', 590, 310, '3', 'b2', true],
					['c2', 730, 310, '7', 'b2', true]
				];
				return {
					scene: {
						entities: {
							ladder: panel(
								60,
								60,
								220,
								revealed
									? ['2 | 84', '2 | 42', '3 | 21', '7 | 7', '   | 1']
									: ['2 | 84', '? | 42', '   | ?'],
								{ lineH: 40, size: 24, highlight: revealed ? undefined : 2 }
							),
							tree1: factorTree(revealed ? full : full.slice(0, 3)),
							result: revealed
								? text(170, 340, '$84 = 2 \\times 2 \\times 3 \\times 7$', {
										size: 24,
										tone: 'result'
									})
								: text(170, 340, '$84 = ?$', { size: 24, tone: 'unknown' })
						}
					},
					metrics: revealed
						? { n: 84, leaves: '2, 2, 3, 7', check: 84 }
						: { n: 84, leaves: '?', check: '?' }
				};
			}
		},
		{
			short: 'What it tells you',
			chapter: 'insight',
			title: 'Every factor is made from the same bricks',
			body: [
				'Any factor of 60 is built from some of the same bricks. $2 \\times 2 \\times 3 = 12$ is a factor. So is $3 \\times 5 = 15$.',
				'7 is not among the bricks, so 7 cannot be a factor of 60. So the prime factorisation tells you <b>every factor</b>: each one is built from some of these bricks, and nothing else divides the number.'
			],
			changes: ['− ladder', '+ prime chips grouping into factors', '+ 7 chip bouncing off'],
			metrics: { n: 60, leaves: '2, 2, 3, 5', check: 60 },
			scene: {
				entities: {
					q: text(400, 55, `$60 = ${PF60.slice(1)}`, { size: 30, tone: 'result' }),
					...chips('p', [2, 2, 3, 5], 400, 125, 60),
					gA: group(140, 230, 170, 56),
					...chips('a', [2, 2, 3], 140, 230, 50),
					gALbl: text(140, 290, '$2 \\times 2 \\times 3 = 12$ ✓ factor', {
						size: 16,
						tone: 'result'
					}),
					gB: group(385, 230, 120, 56),
					...chips('b', [3, 5], 385, 230, 50),
					gBLbl: text(385, 290, '$3 \\times 5 = 15$ ✓ factor', { size: 16, tone: 'result' }),
					gC: group(625, 230, 120, 56),
					...chips('c', [2, 5], 625, 230, 50),
					gCLbl: text(625, 290, '$2 \\times 5 = 10$ ✓ factor', { size: 16, tone: 'result' }),
					seven: counter(400, 360, { r: 20, text: '7', tone: 'error' }),
					sevenLbl: text(400, 410, 'no 7 brick, so 7 is not a factor', {
						size: 18,
						tone: 'error'
					})
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Split a number into any factor pair (not 1 × itself), then split again.</li><li>Stop when every leaf is prime. Write the leaves, smallest first.</li><li>Check by multiplying back.</li><li>Every tree ends, and every tree gives the same primes.</li><li>Repeated division by the smallest prime gives the same answer.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: comparing two prime recipes to find the HCF and LCM.'
			},
			changes: ['~ summary view'],
			metrics: { n: 60, leaves: '2, 2, 3, 5', check: 60 },
			scene: {
				entities: {
					tree1: factorTree(SPLIT_6x10),
					tree2: factorTree(SPLIT_4x15, 400),
					a1: segment(200, 295, 340, 350, { arrow: 'end', tone: 'muted' }),
					a2: segment(600, 295, 460, 350, { arrow: 'end', tone: 'muted' }),
					row: text(400, 385, PF60, { size: 30, tone: 'result' })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'What is the prime factorisation of 72?',
			choices: [
				{ text: '2 × 2 × 3 × 6' },
				{ text: '8 × 9' },
				{ text: '2 × 2 × 2 × 3 × 3', correct: true }
			],
			explain:
				'Every factor must be prime: $72 = 8 \\times 9 = 2 \\times 2 \\times 2 \\times 3 \\times 3$. 6, 8 and 9 are not prime.'
		},
		{
			kind: 'number',
			question:
				'A number’s prime factorisation is $2 \\times 3 \\times 3 \\times 7$. What is the number?',
			answer: 126,
			explain: '$2 \\times 3 = 6$, $6 \\times 3 = 18$, $18 \\times 7 = 126$.'
		}
	]
};

export default lesson;
