import type { Entity, Tone } from '@dfs/engine';
import { dot, group, jump, numberLine, panel, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/09-sequences-vectors-matrices/01-sequences-and-patterns.md
 * Matchsticks are segments keyed `<shape>l` (first left stick) and
 * `<shape>t<k>`, `<shape>b<k>`, `<shape>r<k>` (top, bottom, right of square k),
 * so shapes slide and shrink between steps. For the "count smarter" steps the
 * three sticks of each square are pulled apart a little so a ring fits round
 * each group of 3 without the rings overlapping.
 */

type Entities = Record<string, Entity>;

interface Shape {
	/** Top-left corner of the first square. */
	x: number;
	y: number;
	/** Stick length. */
	L: number;
	/** Extra space before each square's 3 sticks (exploded view). */
	gap?: number;
	tone?: Tone;
	/** Tone of the last square's three sticks. */
	lastTone?: Tone;
	width?: number;
}

/** A row of n matchstick squares: 1 + 3n sticks. */
function sticks(id: string, n: number, s: Shape): Entities {
	const gap = s.gap ?? 0;
	const w = s.width ?? Math.max(3, Math.min(6, s.L / 8));
	const out: Entities = {
		[`${id}l`]: segment(s.x, s.y, s.x, s.y + s.L, { tone: s.tone ?? 'given', width: w })
	};
	for (let k = 1; k <= n; k++) {
		const x0 = s.x + (k - 1) * s.L + k * gap;
		const x1 = x0 + s.L;
		const tone = k === n && s.lastTone ? s.lastTone : (s.tone ?? 'given');
		out[`${id}t${k}`] = segment(x0, s.y, x1, s.y, { tone, width: w });
		out[`${id}b${k}`] = segment(x0, s.y + s.L, x1, s.y + s.L, { tone, width: w });
		out[`${id}r${k}`] = segment(x1, s.y, x1, s.y + s.L, { tone, width: w });
	}
	return out;
}

/** Rings round each square's 3 sticks in an exploded row. */
function rings(n: number, s: Shape & { gap: number }): Entities {
	const out: Entities = {};
	for (let k = 1; k <= n; k++) {
		const x0 = s.x + (k - 1) * s.L + k * s.gap;
		out[`g${k}`] = group(x0 + s.L / 2 + 2, s.y + s.L / 2, s.L + 14, s.L + 24, {
			style: 'ring',
			tone: 'accent',
			label: '3',
			labelPos: 'bottom'
		});
	}
	return out;
}

const term = (n: number) => 3 * n + 1;

/** Position / sticks table with `cols` columns; `known` of them filled in. */
function seqTable(cols: number, known: number, x: number, y: number, colW: number) {
	return table(
		x,
		y,
		[
			['Position ($n$)', ...Array.from({ length: cols }, (_, i) => String(i + 1))],
			['Sticks', ...Array.from({ length: cols }, (_, i) => (i < known ? String(term(i + 1)) : '?'))]
		],
		{ colW: [150, ...Array<number>(cols).fill(colW)], rowH: 44, size: 18 }
	);
}

/** Centre x of table column i (1-based). */
const colX = (x: number, colW: number, i: number) => x + 150 + (i - 0.5) * colW;

/** "+3" jumps under the sticks row between columns 1…to. */
function jumps(x: number, y: number, colW: number, to: number, solid: number): Entities {
	const out: Entities = {};
	for (let i = 1; i < to; i++)
		out[`j${i}`] = jump(colX(x, colW, i) + 6, colX(x, colW, i + 1) - 6, y, {
			below: true,
			height: 26,
			label: '+3',
			tone: i < solid ? 'result' : 'muted',
			dashed: i >= solid
		});
	return out;
}

/** The three small shapes above table columns 1–3. */
function smallShapes(x: number, colW: number, L: number, y = 78): Entities {
	return {
		...sticks('a', 1, { x: colX(x, colW, 1) - L / 2, y, L }),
		...sticks('b', 2, { x: colX(x, colW, 2) - L, y, L }),
		...sticks('c', 3, { x: colX(x, colW, 3) - 1.5 * L, y, L })
	};
}

// Step 2–3 table layout.
const TX = 70;
const TW = 80;
const TY = 250;
// Step 4 table layout (10 columns).
const T4X = 40;
const T4W = 58;

/** Step 5's exploded shape 3. */
const BIG = { x: 120, y: 170, L: 90, gap: 26 };

/** Step 6's exploded row of n squares. */
function rowOf(n: number) {
	const gap = 12;
	const L = Math.min(80, (700 - 12 * gap) / n);
	const width = n * L + n * gap;
	return { x: 400 - width / 2, y: 255, L, gap };
}

/** Dots at every term on a 0–210 number line. */
const NL = { x: 60, y: 375, width: 680, min: 0, max: 210 };
const nlx = (v: number) => NL.x + ((v - NL.min) / (NL.max - NL.min)) * NL.width;

function termDots(): Entities {
	const out: Entities = {
		nl: numberLine({ ...NL, step: 10, labelEvery: 5 })
	};
	for (let n = 1; term(n) <= 210; n++)
		if (term(n) !== 100) out[`d${n}`] = dot(nlx(term(n)), NL.y, { r: 4, tone: 'given' });
	return out;
}

const lesson: LessonInput = {
	id: 'sequences-and-patterns',
	title: 'Sequences and the nth term',
	summary: 'Find the 50th shape in a matchstick pattern without building the first 49.',
	minutes: 8,
	level: 'advanced',
	version: 1,
	requires: ['substitution'],
	metrics: [
		{ key: 'n', label: 'Position' },
		{ key: 'term', label: 'Sticks' },
		{ key: 'diff', label: 'Difference' }
	],
	goals: [
		{ text: 'Name a sequence, its terms and their positions', step: 2 },
		{ text: 'Find the term-to-term rule from the differences', step: 3 },
		{ text: 'Build and use a position-to-term rule, the nth term', step: 6 },
		{ text: 'Check whether a number belongs to a sequence', step: 8 }
	],
	steps: [
		{
			short: '50 squares?',
			chapter: 'problem',
			title: 'How many matchsticks for 50 squares?',
			body: [
				'Here are squares made from matchsticks, laid in a row. One square needs 4 sticks. Two squares need 7. Three squares need 10.',
				'How many sticks would you need for a row of <b>50 squares</b>? You could build all 50… but there is a faster way.'
			],
			changes: ['+ three matchstick shapes', '+ question "50 squares → ? sticks"'],
			metrics: { n: '?', term: '?', diff: '?' },
			scene: {
				entities: {
					...sticks('a', 1, { x: 50, y: 140, L: 40 }),
					...sticks('b', 2, { x: 140, y: 140, L: 40 }),
					...sticks('c', 3, { x: 270, y: 140, L: 40 }),
					p1: text(70, 215, 'shape 1', { size: 16, tone: 'muted' }),
					p2: text(180, 215, 'shape 2', { size: 16, tone: 'muted' }),
					p3: text(330, 215, 'shape 3', { size: 16, tone: 'muted' }),
					c1: text(70, 245, '4 sticks', { size: 18 }),
					c2: text(180, 245, '7 sticks', { size: 18 }),
					c3: text(330, 245, '10 sticks', { size: 18 }),
					q: text(610, 160, '50 squares → ? sticks', { size: 26, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Sequence',
			chapter: 'explore',
			title: 'A list in order is a sequence',
			body: [
				'Write the stick counts in order: 4, 7, 10, … A list of numbers in a set order is called a <b>sequence</b>. Each number in it is a <b>term</b>.',
				'Every term has a <b>position</b>: first, second, third. We use the letter $n$ for the position. So when $n = 3$, the term is 10.'
			],
			callout: {
				kind: 'concept',
				text: 'Sequence = an ordered list. Term = one number in the list. Position $n$ = where it sits in the list.'
			},
			changes: ['+ table: position n and sticks'],
			metrics: { n: 3, term: 10, diff: '?' },
			scene: {
				entities: {
					...smallShapes(TX, TW, 26, 110),
					tbl: seqTable(5, 3, TX, TY, TW)
				}
			}
		},
		{
			short: 'Differences',
			chapter: 'explore',
			title: 'What gets added each time?',
			body: [
				'From 4 to 7 is +3. From 7 to 10 is +3. Look at the pictures: each new square adds a top stick, a bottom stick and a right-hand stick. That is 3 sticks every time.',
				'The rule "add 3 to get the next term" is called the <b>term-to-term rule</b>. The amount added is the <b>difference</b>.'
			],
			changes: ['+ jumps "+3" between terms', '~ newest 3 sticks highlighted'],
			metrics: { n: 3, term: 10, diff: 3 },
			scene: {
				entities: {
					...sticks('a', 1, { x: colX(TX, TW, 1) - 13, y: 110, L: 26 }),
					...sticks('b', 2, { x: colX(TX, TW, 2) - 26, y: 110, L: 26 }),
					...sticks('c', 3, { x: colX(TX, TW, 3) - 39, y: 110, L: 26, lastTone: 'result' }),
					tbl: seqTable(5, 3, TX, TY, TW),
					...jumps(TX, TY + 88, TW, 3, 3)
				}
			}
		},
		{
			short: '10th term?',
			chapter: 'predict',
			title: 'What is the 10th term?',
			body: [
				'Use the term-to-term rule. Keep adding 3, starting from 10 at position 3.',
				'How many sticks does shape 10 need?'
			],
			changes: ['+ table columns 4–10 with ?'],
			metrics: { n: 10, term: '?', diff: 3 },
			predict: {
				question: 'How many sticks for 10 squares?',
				choices: [
					{ text: '31', correct: true },
					{
						text: '30',
						hint: 'Count your +3 jumps again. From position 1 to position 10 there are 9 jumps, starting at 4.'
					},
					{ text: '13', hint: '13 is the 4th term. Keep going to position 10.' },
					{
						text: '40',
						hint: 'That would be 10 squares with 4 separate sticks each. Neighbouring squares share a stick.'
					}
				]
			},
			scene: {
				entities: {
					...smallShapes(T4X, T4W, 18, 110),
					tbl: seqTable(10, 3, T4X, TY, T4W),
					...jumps(T4X, TY + 88, T4W, 10, 3)
				}
			},
			live: ({ revealed }) =>
				revealed
					? {
							scene: {
								entities: {
									...smallShapes(T4X, T4W, 18, 110),
									tbl: seqTable(10, 10, T4X, TY, T4W),
									...jumps(T4X, TY + 88, T4W, 10, 10)
								}
							},
							metrics: { n: 10, term: 31, diff: 3 }
						}
					: {}
		},
		{
			short: 'Count smarter',
			chapter: 'derive',
			title: 'Count the sticks a smarter way',
			body: [
				'Take the first stick on the left on its own. Every square then adds its own top, bottom and right side: <b>3 sticks per square</b>.',
				'Shape 3 is 1 + 3 + 3 + 3 = 1 + 3 × 3 = 10. Shape 50 would be 1 stick plus 50 groups of 3.'
			],
			changes: [
				'~ shape 3 enlarged',
				'+ first stick marked "1"',
				'+ three groups of 3',
				'+ panel line 1'
			],
			metrics: { n: 3, term: 10, diff: 3 },
			scene: {
				entities: {
					...sticks('c', 3, { ...BIG, tone: 'accent' }),
					cl: segment(BIG.x, BIG.y, BIG.x, BIG.y + BIG.L, {
						tone: 'blue',
						width: 6
					}),
					one: text(BIG.x - 22, BIG.y + BIG.L / 2, '1', { size: 24, tone: 'blue' }),
					...rings(3, BIG),
					work: panel(500, 182, 285, ['Shape 3 = 1 + 3 + 3 + 3'], { size: 18 })
				}
			}
		},
		{
			short: 'The nth term',
			chapter: 'derive',
			title: 'A rule that jumps to any position',
			body: [
				'For shape $n$ there are $n$ squares, so the sticks are $1 + 3 \\times n$. We write it as <b>$3n + 1$</b>, the <b>nth term</b>: a position-to-term rule.',
				'Check it: $n = 3$ gives $3 \\times 3 + 1 = 10$. ✓ Now substitute $n = 50$: $3 \\times 50 + 1 = 151$ sticks.'
			],
			callout: {
				kind: 'insight',
				text: 'The difference (3) becomes the number in front of $n$. The extra 1 is the stick that starts the row.'
			},
			changes: ['+ panel lines 2–3', '+ slider for n'],
			metrics: { n: 50, term: 151, diff: 3 },
			interact: {
				kind: 'slider',
				controls: [{ key: 'n', label: 'Squares $n$', min: 1, max: 12, value: 3 }]
			},
			scene: { entities: {} },
			live: (v) => {
				const n = Number(v.n);
				const row = rowOf(n);
				return {
					scene: {
						entities: {
							work: panel(40, 40, 330, [
								'Shape 3 = 1 + 3 + 3 + 3',
								'Shape $n$ = $1 + 3 \\times n$',
								'nth term = $3n + 1$'
							]),
							rule: text(590, 105, `$3 \\times ${n} + 1 = ${term(n)}$`, {
								size: 30,
								tone: 'result'
							}),
							...sticks('c', n, { ...row, tone: 'accent' }),
							cl: segment(row.x, row.y, row.x, row.y + row.L, {
								tone: 'blue',
								width: Math.max(3, Math.min(6, row.L / 8))
							}),
							one: text(row.x - 18, row.y + row.L / 2, '1', { size: 20, tone: 'blue' }),
							...rings(n, row)
						}
					},
					metrics: { n, term: term(n), diff: 3 }
				};
			}
		},
		{
			short: 'Not n + 3',
			chapter: 'insight',
			title: '"Add 3" does not mean "n + 3"',
			body: [
				'A very common mistake is to see "+3" and write the rule as $n + 3$. It works for the first term (4) but then gives 5 and 6, not 7 and 10.',
				'The 3 is added <b>once for every square</b>, so it must be multiplied by $n$. Always test your rule on two or three terms.'
			],
			callout: {
				kind: 'warn',
				text: 'The difference goes <b>in front of</b> $n$ (3n), not after it (n + 3).'
			},
			changes: ['+ comparison row "n + 3"', '+ error highlights on 5 and 6'],
			metrics: { n: 3, term: 10, diff: 3 },
			scene: {
				entities: {
					cmp: table(
						190,
						110,
						[
							['$n$', '1', '2', '3'],
							['real sticks', '4', '7', '10'],
							['$n + 3$', '4', '5', '6']
						],
						{ colW: [180, 80, 80, 80], rowH: 50, size: 20 }
					),
					bad5: rect(450, 212, 80, 46, { tone: 'error', fill: 0.3, width: 2.5 }),
					bad6: rect(530, 212, 80, 46, { tone: 'error', fill: 0.3, width: 2.5 }),
					good: text(400, 320, '$3n + 1$ → 4, 7, 10 ✓', { size: 28, tone: 'result' })
				}
			}
		},
		{
			short: 'Is it in there?',
			chapter: 'technique',
			title: 'Can you use exactly 100 sticks? Or 200?',
			body: [
				'Every term is 1 more than a multiple of 3. So take away the starting 1 and see if 3 divides the rest.'
			],
			revealBody: [
				'$100 - 1 = 99 = 3 \\times 33$, so 100 sticks make <b>shape 33</b>. But $200 - 1 = 199$, and 3 does not divide 199 exactly. So 200 is <b>not</b> in the sequence: it falls between 199 and 202.'
			],
			changes: ['+ panel with two checks', '+ number line with term dots'],
			metrics: { n: '?', term: 100, diff: 3 },
			interact: {
				kind: 'input',
				prompt: 'Which shape uses 100 sticks?',
				answer: 33,
				hints: [
					{ values: [99], text: '99 is 100 − 1. Now divide it by 3.' },
					{ values: [34], text: 'Check: 3 × 34 + 1 = 103, not 100.' }
				],
				otherHint: 'Take away the first stick: 100 − 1 = 99. How many groups of 3 is that?'
			},
			scene: { entities: {} },
			live: ({ revealed }) => ({
				scene: {
					entities: {
						work: panel(
							150,
							60,
							500,
							[
								revealed
									? '$100 - 1 = 99 = 3 \\times 33$ ✓ → shape 33'
									: '$100 - 1 = 99 = 3 \\times ?$',
								'$200 - 1 = 199 = 3 \\times 66 + 1$ ✗'
							],
							{ size: 20, lineH: 44 }
						),
						...termDots(),
						d100: dot(nlx(100), NL.y, {
							r: 8,
							tone: 'result',
							label: revealed ? '100: shape 33' : '100',
							labelPos: 'above'
						}),
						d200: dot(nlx(200), NL.y, { r: 8, tone: 'error', label: '200 ✗', labelPos: 'above' })
					}
				},
				metrics: { n: revealed ? 33 : '?', term: 100, diff: 3 }
			})
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A <b>sequence</b> is a list of numbers in order; each one is a <b>term</b> at position $n$.</li><li>The <b>term-to-term rule</b> tells you how to get the next term.</li><li>The <b>nth term</b> is a position-to-term rule: substitute $n$ to jump straight to any term.</li><li>If the difference is always $d$, the nth term starts with $d \\times n$. Find the rest by checking $n = 1$.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: sequences that always add the same amount have a name, and a quick way to add them all up.'
			},
			changes: ['− panel', '− number line', '~ table back to 5 columns'],
			metrics: { n: 50, term: 151, diff: 3 },
			scene: {
				entities: {
					...smallShapes(TX, TW, 26, 110),
					tbl: seqTable(5, 5, TX, TY, TW),
					...jumps(TX, TY + 88, TW, 5, 5),
					rule: text(660, 160, 'nth term = $3n + 1$', { size: 26, tone: 'result' })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question: 'A sequence has nth term $5n - 2$. What is its 20th term?',
			answer: 98,
			explain: 'Substitute $n = 20$: $5 \\times 20 - 2 = 98$. No need to list the first 19.'
		},
		{
			kind: 'choice',
			question: 'What is the nth term of 7, 11, 15, 19, …?',
			choices: [{ text: '$n + 4$' }, { text: '$4n + 7$' }, { text: '$4n + 3$', correct: true }],
			explain:
				'The difference is 4, so start with $4n$. At $n = 1$, $4n = 4$, and you need 7, so add 3. ($n + 4$ is the “add 4” mistake.)'
		}
	]
};

export default lesson;
