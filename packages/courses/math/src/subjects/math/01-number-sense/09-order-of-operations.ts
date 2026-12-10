import type { Entity } from '@dfs/engine';
import {
	counter,
	dot,
	group,
	jump,
	numberLine,
	panel,
	segment,
	table,
	text,
	tile,
	tree,
	type TreeEntity,
	type TreeNode
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/01-number-sense/09-order-of-operations.md
 * Expression trees use the kit's `tree`. A collapsed operation node keeps
 * its place and shows its value, so a tree "collapses" without moving.
 * Collapse sequences in steps 3, 4, 5 and 9 are drawn as a strip of trees
 * (before → after each collapse), since one step is one snapshot.
 */

type Entities = Record<string, Entity>;

/** An expression-tree node at a fixed position. `value` is shown once it collapses. */
interface ENode {
	id: string;
	x: number;
	y: number;
	label: string;
	value?: string;
	kids?: [ENode, ENode];
}

const N = (
	id: string,
	x: number,
	y: number,
	label: string,
	value?: string,
	kids?: [ENode, ENode]
): ENode => ({ id, x, y, label, value, kids });

/**
 * Draw an expression tree shifted by `dx`. Nodes in `collapsed` show their
 * value (tone result) and hide everything below them; `next` is highlighted.
 * Nodes in `bare` drop their label (a tap tile on top shows it instead).
 */
function exprTree(
	root: ENode,
	collapsed: string[] = [],
	o: { dx?: number; next?: string; bare?: string[] } = {}
): TreeEntity {
	const dx = o.dx ?? 0;
	const nodes: TreeNode[] = [];
	const edges: [string, string][] = [];
	const walk = (n: ENode) => {
		const done = collapsed.includes(n.id);
		nodes.push({
			id: n.id,
			x: n.x + dx,
			y: n.y,
			label: done ? (n.value ?? n.label) : o.bare?.includes(n.id) ? '' : n.label,
			tone: done ? 'result' : n.id === o.next ? 'accent' : undefined
		});
		if (done || !n.kids) return;
		for (const k of n.kids) {
			edges.push([n.id, k.id]);
			walk(k);
		}
	};
	walk(root);
	return tree(nodes, edges);
}

const arrow = (x1: number, x2: number, y: number) =>
	segment(x1, y, x2, y, { arrow: 'end', tone: 'muted', width: 2.5 });

/* 2 + 3 × 4 */
const T_234 = N('add', 140, 130, '+', '14', [
	N('a2', 85, 210, '2'),
	N('mul', 195, 210, '×', '12', [N('m3', 155, 290, '3'), N('m4', 235, 290, '4')])
]);

/* (2 + 3) × 4 */
const T_BR = N('mul', 160, 130, '×', '20', [
	N('add', 105, 210, '+', '5', [N('a2', 65, 290, '2'), N('a3', 145, 290, '3')]),
	N('m4', 215, 210, '4')
]);

/* 12 ÷ 3 × 2 */
const T_DIV = N('mul', 160, 130, '×', '8', [
	N('div', 105, 210, '÷', '4', [N('d12', 65, 290, '12'), N('d3', 145, 290, '3')]),
	N('m2', 215, 210, '2')
]);

/* 8 − 2 × (−3) */
const T_NEG = N('sub', 140, 130, '−', '14', [
	N('s8', 85, 210, '8'),
	N('mul', 195, 210, '×', '$-6$', [N('m2', 155, 290, '2'), N('m3', 235, 290, '$-3$')])
]);

/* 20 − 2 × (3 + 4) + 6 ÷ 2: leaves 70 apart, one row per depth. */
const T_LONG = N('a', 248, 110, '+', '9', [
	N('b', 121, 180, '−', '6', [
		N('l20', 60, 250, '20'),
		N('c', 182, 250, '×', '14', [
			N('l2', 130, 320, '2'),
			N('d', 235, 320, '+', '7', [N('l3', 200, 390, '3'), N('l4', 270, 390, '4')])
		])
	]),
	N('e', 375, 180, '÷', '3', [N('l6', 340, 250, '6'), N('l2b', 410, 250, '2')])
]);
const LONG_ORDER = ['d', 'c', 'e', 'b', 'a'];
const LONG_RANK = ['brackets', '× ÷', '× ÷', '+ −', '+ −'];

/*
 * Tapping the long tree: each operation node is covered by a tile whose id
 * says how many nodes were collapsed when it was drawn ("s2_e" = node e at
 * state 2). A one-mode tap then carries the whole state, and the correct
 * tile of every state is in `answer`, so wrong taps only show a hint.
 */
const LONG_OPS: Record<string, ENode> = {};
const findOps = (n: ENode) => {
	if (!n.kids) return;
	LONG_OPS[n.id] = n;
	n.kids.forEach(findOps);
};
findOps(T_LONG);
const tapId = (k: number, id: string) => `s${k}_${id}`;
const LONG_TARGETS = LONG_ORDER.flatMap((_, k) => LONG_ORDER.map((id) => tapId(k, id)));
const LONG_ANSWER = LONG_ORDER.map((id, k) => tapId(k, id));
const BELOW = 'Something below this must be worked out first.';
const SAME = 'These are the same rank: which is further left?';
/** Hint for tapping `id` when `k` nodes are collapsed (in LONG_ORDER). */
function longHint(k: number, id: string): string {
	const open = (n: ENode): boolean =>
		Boolean(n.kids?.some((c) => (c.kids && !LONG_ORDER.slice(0, k).includes(c.id)) || open(c)));
	if (open(LONG_OPS[id]!)) return BELOW;
	if (k === 0) return 'Brackets come first.';
	if (k === 2) return '× and ÷ come before + and −.';
	return SAME;
}
const LONG_HINTS = LONG_ORDER.flatMap((_, k) =>
	LONG_ORDER.slice(k + 1).map((id) => ({ targets: [tapId(k, id)], text: longHint(k, id) }))
);
/** Nodes collapsed after the tap `v` (one-mode value, e.g. "s2_e"). */
function longDone(v: unknown): number {
	const m = /s(\d)_(\w+)$/.exec(typeof v === 'string' ? v : '');
	if (!m) return 0;
	const k = Number(m[1]);
	return LONG_ORDER[k] === m[2] ? k + 1 : k;
}
/** Tap tiles over the operation nodes still to collapse. */
function longTiles(done: number): Entities {
	const out: Entities = {};
	const r = 22;
	for (const id of LONG_ORDER.slice(done)) {
		const n = LONG_OPS[id]!;
		out[tapId(done, id)] = tile(n.x - r * 1.3, n.y - r * 0.85, '1', {
			w: r * 2.6,
			h: r * 1.7,
			label: n.label,
			tone: 'muted'
		});
	}
	return out;
}

/** A filmstrip: the full tree, then after each collapse, with arrows between. */
function strip(root: ENode, order: string[], arrowY = 170): Entities {
	return {
		tree: exprTree(root),
		tree2: exprTree(root, order.slice(0, 1), { dx: 260 }),
		tree3: exprTree(root, order, { dx: 520 }),
		ar1: arrow(258, 318, arrowY),
		ar2: arrow(518, 618, arrowY)
	};
}

const ladder = (x: number, y: number, w: number, rowH: number): Entities => ({
	ladder: table(
		x,
		y,
		[
			['1 · Brackets / Parentheses'],
			['2 · Orders / Indices / Exponents (powers)'],
			['3 · × and ÷, left to right'],
			['4 · + and −, left to right']
		],
		{ colW: w, rowH, header: false, size: 16 }
	)
});

const lesson: LessonInput = {
	id: 'order-of-operations',
	title: 'BODMAS / PEMDAS as an expression tree',
	summary:
		'Is 2 + 3 × 4 equal to 20 or 14? Build a tree, collapse it from the bottom, and never argue about it again.',
	minutes: 9,
	level: 'beginner',
	version: 1,
	requires: [
		'visual-multiplication',
		'adding-and-subtracting-integers',
		'division-as-sharing',
		'exponents'
	],
	metrics: [
		{ key: 'rank', label: 'Doing now' },
		{ key: 'left', label: 'Ops left' },
		{ key: 'value', label: 'Value' }
	],
	goals: [
		{ text: 'Explain why × and ÷ are done before + and −', step: 2 },
		{ text: 'Draw a calculation as an expression tree and collapse it from the bottom', step: 3 },
		{ text: 'Work left to right when operations have the same rank', step: 6 },
		{
			text: 'Use BODMAS, BIDMAS or PEMDAS on a long calculation, including negative numbers',
			step: 9
		}
	],
	steps: [
		{
			short: 'The question',
			chapter: 'problem',
			title: '20 or 14?',
			body: [
				'Asha and Ben both work out $2 + 3 \\times 4$. Asha adds first and gets 20. Ben multiplies first and gets 14.',
				'Their arithmetic is correct. They only disagree about <b>which operation to do first</b>. Who is right?'
			],
			changes: ['+ expression 2 + 3 × 4 = ?', '+ two answer cards'],
			metrics: { rank: '?', left: 2, value: '?' },
			scene: {
				entities: {
					expr: text(400, 90, '$2 + 3 \\times 4 = ?$', { size: 40, tone: 'unknown' }),
					cardA: group(215, 270, 330, 130, { style: 'box', tone: 'muted', label: 'Asha' }),
					cardB: group(585, 270, 330, 130, { style: 'box', tone: 'muted', label: 'Ben' }),
					sayA1: text(215, 250, '$2 + 3 = 5$', { size: 22, bold: false }),
					sayA2: text(215, 290, 'then $5 \\times 4 = 20$', { size: 22, bold: false }),
					sayB1: text(585, 250, '$3 \\times 4 = 12$', { size: 22, bold: false }),
					sayB2: text(585, 290, 'then $2 + 12 = 14$', { size: 22, bold: false })
				}
			}
		},
		{
			short: 'Why multiply first',
			chapter: 'derive',
			title: 'A multiplication is a packed-up addition',
			body: [
				'Remember what $3 \\times 4$ means: 3 groups of 4, or $4 + 4 + 4$. It is a <b>shorthand for one amount</b>, 12.',
				'So $2 + 3 \\times 4$ means 2 apples plus three bags of 4. Unpack it: $2 + 4 + 4 + 4 = 14$. Ben is right.'
			],
			callout: {
				kind: 'insight',
				text: 'Multiplication is packed-up addition, so it must be unpacked into one number before you add. That is why × comes before +.'
			},
			changes: [
				'+ 2 loose counters and 3 groups of 4',
				'+ panel lines 1–2',
				"~ Ben's card turns green"
			],
			metrics: { rank: '× ÷', left: 2, value: 14 },
			scene: {
				entities: {
					expr: text(400, 45, '$2 + 3 \\times 4$', { size: 30 }),
					cardA: group(125, 150, 200, 60, { style: 'box', tone: 'muted' }),
					cardB: group(125, 240, 200, 60, { style: 'box', tone: 'result', filled: true }),
					sayA1: text(125, 150, 'Asha: 20', { size: 20, bold: false }),
					sayB1: text(125, 240, 'Ben: 14', { size: 20, tone: 'result' }),
					...Object.fromEntries(
						[0, 1].map((i) => [
							`loose${i}`,
							counter(305 + i * 34, 175, { style: 'apple', tone: 'error', r: 12 })
						])
					),
					looseLbl: text(322, 225, '2', { size: 18, tone: 'muted' }),
					...Object.fromEntries(
						[0, 1, 2].map((g) => [`bag${g}`, group(450 + g * 110, 175, 92, 76, { tone: 'accent' })])
					),
					...Object.fromEntries(
						Array.from({ length: 12 }, (_, i) => {
							const g = Math.floor(i / 4);
							const k = i % 4;
							return [
								`ap${i}`,
								counter(450 + g * 110 + (k % 2 ? 17 : -17), 175 + (k < 2 ? -16 : 18), {
									style: 'apple',
									tone: 'error',
									r: 11
								})
							];
						})
					),
					bagsLbl: text(560, 112, '$3 \\times 4$', { size: 22, tone: 'accent' }),
					work: panel(290, 270, 470, [
						'$3 \\times 4$ means $4 + 4 + 4$',
						'$2 + 3 \\times 4 = 2 + 4 + 4 + 4 = 14$'
					])
				}
			}
		},
		{
			short: 'The tree',
			chapter: 'insight',
			title: 'Draw it as a tree',
			body: [
				'An <b>expression tree</b> shows what is done to what. Numbers sit at the leaves. Each operation joins the two things below it.',
				'The lowest operation is worked out first. "3 × 4" collapses into 12. Then "2 + 12" collapses into 14. You always collapse from the bottom up.'
			],
			changes: ['− counters', '+ expression tree', '~ × node collapses to 12, then + node to 14'],
			metrics: { rank: '× ÷', left: 0, value: 14 },
			scene: {
				entities: {
					expr: text(400, 45, '$2 + 3 \\times 4$', { size: 30 }),
					...strip(T_234, ['mul', 'add']),
					work: panel(260, 340, 280, ['$3 \\times 4 = 12$', '$2 + 12 = 14$'], { lineH: 30 })
				}
			}
		},
		{
			short: 'Brackets',
			chapter: 'explore',
			title: 'Brackets reshape the tree',
			body: [
				'What if Asha really meant "add 2 and 3, then multiply by 4"? She writes <b>brackets</b>: $(2 + 3) \\times 4$.',
				'Brackets say "this part is one thing". In the tree, the addition moves to the bottom, so it is done first: $5 \\times 4 = 20$.'
			],
			callout: {
				kind: 'tip',
				text: 'Brackets are always done first, because whatever is inside them sits lowest in the tree.'
			},
			changes: ['~ expression gains brackets', '~ tree changes shape', '~ value becomes 20'],
			metrics: { rank: 'brackets', left: 0, value: 20 },
			scene: {
				entities: {
					expr: text(400, 45, '$(2 + 3) \\times 4$', { size: 30 }),
					shade: group(105, 250, 150, 136, {
						style: 'box',
						tone: 'accent',
						filled: true,
						dashed: true
					}),
					...strip(T_BR, ['add', 'mul']),
					work: panel(260, 340, 280, ['$2 + 3 = 5$', '$5 \\times 4 = 20$'], { lineH: 30 })
				}
			}
		},
		{
			short: 'Same rank',
			chapter: 'predict',
			title: 'What is $12 \\div 3 \\times 2$?',
			body: [
				'Multiplication and division are partners: each one undoes the other. So neither one outranks the other. They have the <b>same rank</b>.'
			],
			revealBody: [
				'When operations share a rank, you work <b>from left to right</b>, the way you read: $12 \\div 3 = 4$, then $4 \\times 2 = 8$.'
			],
			changes: ['~ new expression 12 ÷ 3 × 2', '+ tree with ÷ lower than ×'],
			metrics: { rank: '× ÷', left: 2, value: '?' },
			predict: {
				question: 'What is $12 \\div 3 \\times 2$?',
				choices: [
					{ text: '8', correct: true },
					{
						text: '2',
						hint: 'That multiplies first: 12 ÷ 6. But × and ÷ have the same rank, so go left to right: divide by 3 first.'
					}
				]
			},
			scene: {
				entities: {
					expr: text(400, 200, '$12 \\div 3 \\times 2 = ?$', { size: 40, tone: 'unknown' })
				}
			},
			live: ({ revealed }) =>
				revealed
					? {
							scene: {
								entities: {
									expr: text(400, 45, '$12 \\div 3 \\times 2 = 8$', { size: 30, tone: 'result' }),
									...strip(T_DIV, ['div', 'mul']),
									work: panel(260, 340, 280, ['$12 \\div 3 = 4$', '$4 \\times 2 = 8$'], {
										lineH: 30
									})
								}
							},
							metrics: { rank: '× ÷', left: 0, value: 8 }
						}
					: {}
		},
		{
			short: 'Why left to right',
			chapter: 'derive',
			title: 'Walk it on the number line',
			body: [
				'Each step of $10 - 4 + 3$ is an instruction to walk. Start at 10, walk 4 left to 6, then 3 right to <b>9</b>.',
				'If you added first you would do $10 - 7 = 3$. But that walks 7 left, which nobody asked for. The minus sign belongs to the 4 only, and the plus sign belongs to the 3.'
			],
			callout: {
				kind: 'warn',
				text: 'PEMDAS does not mean "multiply before divide" or "add before subtract". M and D share a rank. A and S share a rank. Within a rank, go left to right.'
			},
			changes: ['− tree', '+ number line with two jumps', '+ crossed-out wrong answer 3'],
			metrics: { rank: '+ −', left: 0, value: 9 },
			scene: {
				entities: {
					expr: text(400, 50, '$10 - 4 + 3$', { size: 32 }),
					line: numberLine({ x: 100, y: 260, width: 600, min: 0, max: 12 }),
					wrong: jump(600, 250, 260, {
						height: 200,
						dashed: true,
						tone: 'error',
						label: '$10 - 7 = 3$ ✗'
					}),
					j1: jump(600, 400, 260, { height: 80, tone: 'accent', label: '$-4$' }),
					j2: jump(400, 550, 260, { height: 120, below: true, tone: 'accent', label: '$+3$' }),
					ghost: dot(250, 260, { hollow: true, tone: 'error' }),
					start: dot(600, 260, { tone: 'given' }),
					end: dot(550, 260, { tone: 'result' })
				}
			}
		},
		{
			short: 'The names',
			chapter: 'technique',
			title: 'BODMAS, BIDMAS and PEMDAS are the same ladder',
			body: [
				'Different countries use different memory words for the same order. <b>BODMAS</b>: Brackets, Orders, Division and Multiplication, Addition and Subtraction. <b>BIDMAS</b> says Indices instead of Orders. <b>PEMDAS</b>: Parentheses, Exponents, Multiplication and Division, Addition and Subtraction.',
				'"Orders", "indices" and "exponents" all mean <b>powers</b>, which you met in the powers lesson: $2^3 = 2 \\times 2 \\times 2 = 8$. A power is packed-up multiplication, so it is unpacked first, before × and ÷: $3 \\times 2^2 = 3 \\times 4 = 12$, not $6^2 = 36$.'
			],
			callout: {
				kind: 'concept',
				text: 'Every name gives four ranks, not six. Rungs 3 and 4 each hold two partners.'
			},
			changes: ['− number line', '+ four-rung ladder', '+ three memory words'],
			metrics: { rank: '?', left: '?', value: '?' },
			scene: {
				entities: {
					ladder: table(
						25,
						100,
						[
							['Rung', 'BODMAS', 'BIDMAS', 'PEMDAS'],
							['1 · Brackets / Parentheses', 'B', 'B', 'P'],
							['2 · Orders / Indices / Exponents (powers)', 'O', 'I', 'E'],
							['3 · × and ÷, left to right', 'D M', 'D M', 'M D'],
							['4 · + and −, left to right', 'A S', 'A S', 'A S']
						],
						{ colW: [430, 105, 105, 105], rowH: 60, size: 16 }
					),
					where1: text(507, 75, 'India, UK', { size: 15, tone: 'muted' }),
					where2: text(612, 75, 'UK', { size: 15, tone: 'muted' }),
					where3: text(717, 75, 'USA', { size: 15, tone: 'muted' })
				}
			}
		},
		{
			short: 'A long one',
			chapter: 'technique',
			title: 'Collapse a big tree, one node at a time',
			body: [
				'Brackets first: $3 + 4 = 7$. Then the × and ÷: $2 \\times 7 = 14$ and $6 \\div 2 = 3$. That leaves $20 - 14 + 3$.',
				'Now only + and − are left, so go left to right: $20 - 14 = 6$, then $6 + 3 = 9$. The answer is <b>9</b>. Each line of working is the tree with one more node collapsed.'
			],
			changes: ['~ new expression and tree', '~ nodes collapse one by one', '+ panel lines'],
			metrics: { rank: '+ −', left: 0, value: 9 },
			interact: {
				kind: 'tap',
				key: 'node',
				label: 'Tap the node to work out next',
				mode: 'one',
				targets: LONG_TARGETS,
				answer: LONG_ANSWER,
				hints: LONG_HINTS
			},
			scene: { entities: {} },
			live: (v) => {
				const done = longDone(v.node);
				const shown = [0, 1, 1, 2, 3, 4][done] ?? 4;
				return {
					scene: {
						entities: {
							expr: text(400, 45, '$20 - 2 \\times (3 + 4) + 6 \\div 2$', { size: 28 }),
							tree: exprTree(T_LONG, LONG_ORDER.slice(0, done), {
								bare: LONG_ORDER.slice(done)
							}),
							...longTiles(done),
							work: panel(
								490,
								110,
								280,
								['$20 - 2 \\times 7 + 6 \\div 2$', '$20 - 14 + 3$', '$6 + 3$', '$9$'],
								{ title: 'Working', shown, highlight: shown - 1 }
							)
						}
					},
					metrics: {
						rank: LONG_RANK[done] ?? '+ −',
						left: 5 - done,
						value: done === 5 ? 9 : '?'
					}
				};
			}
		},
		{
			short: 'Negative numbers',
			chapter: 'explore',
			title: 'The ladder works for negatives too',
			body: [
				'The same ranks hold with negative numbers. First the multiplication: $2 \\times (-3) = -6$.',
				'Then $8 - (-6)$. Taking away a negative is the same as adding, so it is $8 + 6 = 14$. The brackets around $-3$ only keep its minus sign from looking like a subtraction.'
			],
			changes: ['~ new expression with a negative number', '~ tree collapses to 14'],
			metrics: { rank: '+ −', left: 0, value: 14 },
			scene: {
				entities: {
					expr: text(400, 45, '$8 - 2 \\times (-3)$', { size: 30 }),
					...strip(T_NEG, ['mul', 'sub']),
					work: panel(130, 350, 540, ['$8 - 2 \\times (-3) = 8 - (-6) = 8 + 6 = 14$'])
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>× and ÷ are packed-up + and −, so they are done first.</li><li>Brackets go first of all; powers (packed-up ×) come next.</li><li>Equal ranks (× with ÷, + with −) go left to right.</li><li>An expression tree is collapsed from the bottom up.</li><li>BODMAS, BIDMAS and PEMDAS are three names for the same four-rung ladder.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: divisibility rules, quick tests that tell you if a number shares out evenly.'
			},
			changes: ['~ summary view'],
			metrics: { rank: 'done', left: 0, value: 14 },
			scene: {
				entities: {
					...ladder(30, 110, 400, 56),
					tree: exprTree(T_234, [], { dx: 460 }),
					expr: text(620, 370, '$2 + 3 \\times 4 = 14$', { size: 30, tone: 'result' })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question: 'Work out $5 + 3 \\times 4$.',
			answer: 17,
			explain: 'Multiply first: $3 \\times 4 = 12$, then $5 + 12 = 17$.'
		},
		{
			kind: 'choice',
			question: 'What is $20 - 8 \\div 2 + 1$?',
			choices: [{ text: '7' }, { text: '4' }, { text: '17', correct: true }],
			explain: 'Divide first: $8 \\div 2 = 4$. Then left to right: $20 - 4 + 1 = 17$.'
		}
	]
};

export default lesson;
