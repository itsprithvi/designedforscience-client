import type { Entity, Tone } from '@dfs/engine';
import { block, grid, group, panel, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/01-number-sense/08-visual-division.md
 * Blocks keep their ids (F flats, R rods, U units; X rods and V units made
 * by exchanging), so they slide from the pile into the friends' rings.
 */

type Entities = Record<string, Entity>;

const S = 5;
const RING_X = [300, 485, 670];
const RING_Y = 130;

const all = (parts: Entities[]): Entities =>
	parts.reduce<Entities>((acc, p) => ({ ...acc, ...p }), {});
const range = (n: number) => Array.from({ length: n }, (_, i) => i);

// Positions in the pile (left of the stage).
const pileFlat = (id: string, k: number, tone: Tone = 'given'): Entities => ({
	[id]: block(25 + k * 7, 60 + k * 7, 'flat', { s: S, tone })
});
const pileRod = (id: string, j: number, tone: Tone = 'given'): Entities => ({
	[id]: block(125 + (j % 7) * 9, 60 + Math.floor(j / 7) * 58, 'rod', { s: S, tone })
});
const pileUnit = (id: string, j: number, tone: Tone = 'given'): Entities => ({
	[id]: block(25 + (j % 5) * 8, 165 + Math.floor(j / 5) * 8, 'unit', { s: S, tone })
});

// Positions inside friend i's ring.
const left0 = (i: number) => RING_X[i]! - 82;
const ringFlat = (id: string, i: number, k: number): Entities => ({
	[id]: block(left0(i) + k * 54, 105, 'flat', { s: S, tone: 'given' })
});
const ringRod = (id: string, i: number, k: number): Entities => ({
	[id]: block(left0(i) + 112 + k * 8, 105, 'rod', { s: S, tone: 'given' })
});
const ringUnit = (id: string, i: number, k: number): Entities => ({
	[id]: block(left0(i) + 150 + (k % 2) * 8, 105 + Math.floor(k / 2) * 8, 'unit', {
		s: S,
		tone: 'given'
	})
});

const rings = (labels?: string[]): Entities =>
	all(
		RING_X.map((x, i) => ({
			[`g${i}`]: group(x, RING_Y, 180, 100, {
				style: 'ring',
				tone: 'muted',
				label: `Friend ${i + 1}`
			}),
			...(labels ? { [`gl${i}`]: text(x, 196, labels[i]!, { size: 18, tone: 'result' }) } : {})
		}))
	);

const q = (s: string, tone: Tone) => ({ q: text(400, 25, s, { size: 26, tone }) });

const LINES = [
	'7 hundreds ÷ 3 = 2 hundreds each, 1 hundred left',
	'1 hundred = 10 tens; 10 + 4 = 14 tens',
	'14 tens ÷ 3 = 4 tens each, 2 tens left',
	'2 tens = 20 ones; 20 + 5 = 25 ones',
	'25 ÷ 3 = 8 each, 1 left',
	'3 × 248 + 1 = 744 + 1 = 745 ✓'
];
const work = (lines: string[], highlight?: number) => ({
	work: panel(20, 215, 520, lines, { lineH: 30, size: 16, highlight })
});

/** Rods in the order they are dealt: the 4 original tens, then the 10 from the hundred. */
const TENS = [...range(4).map((k) => `R${k}`), ...range(10).map((k) => `X${k}`)];
/** Units in the order they are dealt: the 5 original ones, then the 20 from two tens. */
const ONES = [...range(5).map((k) => `U${k}`), ...range(20).map((k) => `V${k}`)];

const flatsDealt = (): Entities =>
	all(range(6).map((k) => ringFlat(`F${k}`, k % 3, Math.floor(k / 3))));
const tensDealt = (): Entities =>
	all(range(12).map((k) => ringRod(TENS[k]!, k % 3, Math.floor(k / 3))));
const onesDealt = (): Entities =>
	all(range(24).map((k) => ringUnit(ONES[k]!, k % 3, Math.floor(k / 3))));

/** Everything shared: 2 flats, 4 rods, 8 units in each ring, one unit left. */
const shared = (): Entities => ({
	...flatsDealt(),
	...tensDealt(),
	...onesDealt(),
	...pileUnit('V19', 0, 'accent')
});

const LONG = [
	'3 ) 745 → 248',
	'−6   (3 × 2 hundreds) → 1 hundred left',
	'14   (1 hundred = 10 tens, + 4 tens)',
	'−12   (3 × 4 tens) → 2 tens left',
	'25   (2 tens = 20 ones, + 5 ones)',
	'−24   (3 × 8 ones) → 1 left'
];

const CHUNKS: Record<string, number> = { c1: 1, c2: 2, c5: 5, c10: 10 };

/** 13 groups of 12 for 156 ÷ 12, taken out `size` groups at a time. */
function chunked(size: number): { scene: Entities; lines: string[] } {
	const sizes: number[] = [];
	for (let left = 13; left > 0; left -= Math.min(size, left)) sizes.push(Math.min(size, left));
	const out: Entities = {};
	let g = 0;
	sizes.forEach((n, c) => {
		const tone: Tone = c % 2 ? 'given' : 'blue';
		for (let k = 0; k < n; k++, g++) {
			const cx = 290 + (g % 5) * 106;
			const cy = 80 + Math.floor(g / 5) * 50;
			out[`b${g}`] = group(cx, cy, 96, 40, { style: 'box', tone, filled: true });
			out[`d${g}`] = grid(cx - 36, cy - 12, 2, 6, { cell: 12, dots: true, tone });
		}
	});
	const lines =
		size === 10
			? ['$156 - 120 = 36$', '$36 - 36 = 0$', '$10 + 3 = 13$ groups']
			: [
					`Take ${size} group${size > 1 ? 's' : ''} of 12 (${size * 12}) at a time`,
					`${sizes.length} chunks empty 156`,
					size === 1
						? '$1 + 1 + \\dots + 1$ (13 times) $= 13$ groups'
						: `$${sizes.join(' + ')} = 13$ groups`
				];
	if (size === 10) {
		out.l10 = text(502, 42, '10 groups of 12 = 120', { size: 16, tone: 'blue' });
		out.l3 = text(660, 180, '3 groups of 12 = 36', { size: 16, tone: 'given' });
	}
	return { scene: out, lines };
}

const lesson: LessonInput = {
	id: 'visual-division',
	title: 'Long division as grouping',
	summary:
		'Share base-10 blocks fairly, biggest first, and every line of long division suddenly makes sense.',
	minutes: 9,
	level: 'beginner',
	version: 1,
	requires: ['visual-multiplication', 'division-as-sharing'],
	metrics: [
		{ key: 'each', label: 'Each gets' },
		{ key: 'left', label: 'Left over' },
		{ key: 'check', label: 'Check' }
	],
	goals: [
		{ text: 'Share a big number one place value at a time, biggest first', step: 2 },
		{ text: 'Explain why a leftover hundred becomes ten tens', step: 3 },
		{
			text: 'Read each line of written long division as a block move, including zeros and remainders',
			step: 8
		},
		{ text: 'Divide by a bigger number by taking out groups', step: 9 }
	],
	steps: [
		{
			short: 'The question',
			chapter: 'problem',
			title: 'How do three friends share ₹745 fairly?',
			body: [
				'Three friends have ₹745 to share equally. Think of it as 7 hundreds, 4 tens and 5 ones, shown here as blocks.',
				'Each friend must get the same amount. How much is that?'
			],
			changes: ['+ 7 flats, 4 rods, 5 units', '+ three empty groups', '+ question 745 ÷ 3 = ?'],
			metrics: { each: '?', left: 745, check: '?' },
			scene: {
				entities: {
					...all(range(7).map((k) => pileFlat(`F${k}`, k))),
					...all(range(4).map((k) => pileRod(`R${k}`, k))),
					...all(range(5).map((k) => pileUnit(`U${k}`, k))),
					...rings(),
					...q('$745 \\div 3 = ?$', 'unknown')
				}
			}
		},
		{
			short: 'Hundreds first',
			chapter: 'explore',
			title: 'Share the biggest blocks first',
			body: [
				'Start with the biggest blocks, the hundreds. Deal them out one at a time, like cards.',
				'Each friend gets <b>2 hundreds</b>. That uses 6 of them, so 1 hundred is left. It cannot go to one friend without being unfair.'
			],
			changes: ['~ 6 flats move into the groups (2 each)', '+ panel line 1'],
			metrics: { each: 200, left: 145, check: '?' },
			scene: {
				entities: {
					...flatsDealt(),
					...pileFlat('F6', 0, 'accent'),
					...all(range(4).map((k) => pileRod(`R${k}`, k))),
					...all(range(5).map((k) => pileUnit(`U${k}`, k))),
					...rings(),
					...q('$745 \\div 3 = ?$', 'unknown'),
					...work(LINES.slice(0, 1))
				}
			}
		},
		{
			short: 'Exchange',
			chapter: 'derive',
			title: 'Break the leftover hundred into tens',
			body: [
				'One hundred is the same amount as <b>ten tens</b>. Swapping it for 10 rods changes nothing about how much there is.',
				'Now the pile has $10 + 4 = 14$ tens. Tens are smaller pieces, so they can be shared.'
			],
			callout: {
				kind: 'insight',
				text: 'This swap is the whole secret of long division. It is the same exchange as borrowing in subtraction.'
			},
			changes: ['~ 1 flat → 10 rods', '+ tag "14 tens"', '+ panel line 2'],
			metrics: { each: 200, left: 145, check: '?' },
			scene: {
				entities: {
					...flatsDealt(),
					...all(TENS.map((id, j) => pileRod(id, j, j >= 4 ? 'accent' : 'given'))),
					tag: text(155, 190, '14 tens', { size: 16, tone: 'accent' }),
					...all(range(5).map((k) => pileUnit(`U${k}`, k))),
					...rings(),
					...q('$745 \\div 3 = ?$', 'unknown'),
					...work(LINES.slice(0, 2))
				}
			}
		},
		{
			short: 'Share the tens',
			chapter: 'predict',
			title: 'How many tens does each friend get?',
			body: [
				'Share the 14 tens among 3 friends. $3 \\times 4 = 12$, and $3 \\times 5 = 15$ is too many.'
			],
			revealBody: ['So each friend gets <b>4 tens</b>, and $14 - 12 = 2$ tens are left.'],
			changes: ['~ (after you answer) 12 rods move into the groups (4 each)', '+ panel line 3'],
			metrics: { each: 200, left: 145, check: '?' },
			predict: {
				question: '14 tens shared among 3. How many tens each, and how many left?',
				choices: [
					{ text: '4 each, 2 left', correct: true },
					{
						text: '5 each, 0 left',
						hint: '5 tens for 3 friends needs 15 tens. You only have 14.'
					},
					{
						text: '3 each, 5 left',
						hint: '5 tens left is enough to give each friend one more.'
					}
				]
			},
			scene: { entities: {} },
			live: ({ revealed }) => ({
				scene: {
					entities: {
						...flatsDealt(),
						...(revealed
							? {
									...tensDealt(),
									...pileRod('X8', 0, 'accent'),
									...pileRod('X9', 1, 'accent')
								}
							: all(TENS.map((id, j) => pileRod(id, j)))),
						...all(range(5).map((k) => pileUnit(`U${k}`, k))),
						...rings(),
						...q('$745 \\div 3 = ?$', 'unknown'),
						...work(LINES.slice(0, revealed ? 3 : 2))
					}
				},
				metrics: revealed
					? { each: 240, left: 25, check: '?' }
					: { each: 200, left: 145, check: '?' }
			})
		},
		{
			short: 'Exchange again',
			chapter: 'explore',
			title: 'Tens become ones, then share',
			body: [
				'Do the same move again. The 2 leftover tens become 20 ones, and with the 5 ones that makes 25 ones.',
				'Deal them out: <b>8 ones each</b> uses 24, and 1 one is left over.'
			],
			changes: [
				'~ 2 rods → 20 units',
				'~ 24 units move into the groups (8 each)',
				'+ panel lines 4–5'
			],
			metrics: { each: 248, left: 1, check: '?' },
			scene: {
				entities: {
					...shared(),
					tag: text(85, 190, '25 ones', { size: 16, tone: 'accent' }),
					...rings(),
					...q('$745 \\div 3 = ?$', 'unknown'),
					...work(LINES.slice(0, 5))
				}
			}
		},
		{
			short: 'The remainder',
			chapter: 'insight',
			title: 'What is left is the remainder',
			body: [
				'Each friend gets <b>₹248</b>, and ₹1 is left. The amount left after fair sharing is the <b>remainder</b>.',
				'Check it by multiplying back: $3 \\times 248 = 744$, and $744 + 1 = 745$. Nothing was lost.'
			],
			callout: {
				kind: 'tip',
				text: 'The remainder must be smaller than the number of groups. If 3 or more were left, you could give everyone one more.'
			},
			changes: ['~ groups labelled 248', '~ question shows the answer', '+ panel check line'],
			metrics: { each: 248, left: 1, check: 745 },
			scene: {
				entities: {
					...shared(),
					rem: text(40, 185, 'remainder 1', { size: 16, tone: 'accent', anchor: 'start' }),
					...rings(['248', '248', '248']),
					...q('$745 \\div 3 = 248$ remainder 1', 'result'),
					...work(LINES, 5)
				}
			}
		},
		{
			short: 'The written method',
			chapter: 'technique',
			title: 'Long division is a record of the blocks',
			body: [
				'Here is the written method next to the blocks. Each line is one move you already made.',
				'“Bring down the 4” means: the 1 leftover hundred became 10 tens, and you <b>join them with the 4 tens</b> already there. That is why the next number is 14.'
			],
			changes: ['~ panel shows the full long division layout'],
			metrics: { each: 248, left: 1, check: 745 },
			scene: {
				entities: {
					...shared(),
					rem: text(40, 185, 'remainder 1', { size: 16, tone: 'accent', anchor: 'start' }),
					...rings(['248', '248', '248']),
					...q('$745 \\div 3 = 248$ remainder 1', 'result'),
					...work(LONG, 2)
				}
			}
		},
		{
			short: 'The missing zero',
			chapter: 'insight',
			title: 'When a place can’t be shared',
			body: [
				'Try $612 \\div 3$. Each friend gets 2 hundreds. Then there is only 1 ten, which cannot be shared among 3.',
				'So each friend gets <b>0 tens</b>. The ten becomes 10 ones, making 12 ones, so each gets 4. The answer is 2 hundreds, 0 tens, 4 ones: <b>204</b>.'
			],
			callout: {
				kind: 'warn',
				text: 'Never skip a place. If a place gives 0 each, write the 0. Writing 24 would mean each friend got only ₹24.'
			},
			changes: [
				'~ new problem 612 ÷ 3',
				'+ empty tens slots tagged 0',
				'+ wrong answer 24 crossed out'
			],
			metrics: { each: 204, left: 0, check: 612 },
			scene: {
				entities: {
					...flatsDealt(),
					...all(
						['U0', 'U1', ...range(10).map((k) => `V${k}`)].map((id, k) =>
							ringUnit(id, k % 3, Math.floor(k / 3))
						)
					),
					...all(
						RING_X.map((x, i) => ({
							[`slot${i}`]: group(x + 44, 130, 34, 56, {
								style: 'box',
								tone: 'muted',
								dashed: true
							}),
							[`zero${i}`]: text(x + 44, 130, '0', { size: 20, tone: 'accent' })
						}))
					),
					...rings(['204', '204', '204']),
					...q('$612 \\div 3 = ?$', 'unknown'),
					ans: text(200, 270, '$612 \\div 3 = 204$', { size: 30, tone: 'result' }),
					bad: text(200, 340, '24 ✗', { size: 30, tone: 'error' }),
					strike: segment(165, 340, 235, 340, { tone: 'error', width: 3 })
				}
			}
		},
		{
			short: 'Bigger divisors',
			chapter: 'technique',
			title: 'Take out groups you can count',
			body: [
				'Division also asks: <b>how many groups of 12</b> fit in 156? Dealing to 12 friends would be slow, so take out big chunks you know.',
				'Ten groups of 12 is 120. That leaves 36, which is 3 more groups. So $156 \\div 12 = 10 + 3 = 13$.'
			],
			callout: {
				kind: 'concept',
				text: 'Sharing (how many in each group) and grouping (how many groups) give the same answer: $12 \\times 13 = 156$.'
			},
			changes: ['~ new problem 156 ÷ 12', '+ 10 groups, then 3 groups', '~ panel shows the chunks'],
			metrics: { each: 13, left: 0, check: 156 },
			interact: {
				kind: 'toggle',
				key: 'chunk',
				label: 'Groups at a time',
				value: 'c10',
				options: [
					{ value: 'c1', label: '1' },
					{ value: 'c2', label: '2' },
					{ value: 'c5', label: '5' },
					{ value: 'c10', label: '10' }
				]
			},
			scene: { entities: {} },
			live: (v) => {
				const c = chunked(CHUNKS[String(v.chunk)] ?? 10);
				return {
					scene: {
						entities: {
							bf: block(30, 60, 'flat', { s: S, tone: 'given' }),
							...all(
								range(5).map((k) => ({
									[`br${k}`]: block(95 + k * 9, 60, 'rod', { s: S, tone: 'given' })
								}))
							),
							...all(
								range(6).map((k) => ({
									[`bu${k}`]: block(150 + (k % 2) * 8, 60 + Math.floor(k / 2) * 8, 'unit', {
										s: S,
										tone: 'given'
									})
								}))
							),
							n156: text(95, 135, '156', { size: 22 }),
							q: text(110, 25, '$156 \\div 12 = ?$', { size: 24, tone: 'unknown' }),
							...c.scene,
							work: panel(20, 260, 560, c.lines, { size: 17 })
						}
					},
					metrics: { each: 13, left: 0, check: 156 }
				};
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Share the biggest place first, then move to the next place.</li><li>A leftover hundred becomes 10 tens; a leftover ten becomes 10 ones. “Bring down” means join them.</li><li>If a place gives 0 each, write the 0.</li><li>The remainder is always smaller than the number you divide by.</li><li>Check by multiplying back: groups × each + remainder = the start.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: when a sum has +, −, × and ÷ all together, which do you do first?'
			},
			changes: ['~ summary view'],
			metrics: { each: 248, left: 1, check: 745 },
			scene: {
				entities: {
					...shared(),
					rem: text(40, 185, 'remainder 1', { size: 16, tone: 'accent', anchor: 'start' }),
					...rings(['248', '248', '248']),
					...q('$745 \\div 3 = 248$ remainder 1', 'result'),
					...work(LONG)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question: 'Work out $852 \\div 4$.',
			answer: 213,
			explain:
				'8 hundreds ÷ 4 = 2 hundreds; 5 tens ÷ 4 = 1 ten, the leftover ten becomes 10 ones, plus 2 ones makes 12; 12 ones ÷ 4 = 3. So 213.'
		},
		{
			kind: 'choice',
			question:
				'Sharing 5 hundreds between 2 people gives 2 hundreds each and 1 hundred left. What happens to that hundred?',
			choices: [
				{ text: 'It is the remainder, so you stop' },
				{ text: 'It is traded for 10 tens and shared with the tens', correct: true },
				{ text: 'It becomes 1 ten' }
			],
			explain: 'A hundred is worth 10 tens, so you trade it and keep sharing in the tens place.'
		}
	]
};

export default lesson;
