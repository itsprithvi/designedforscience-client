import type { Entity, Tone } from '@dfs/engine';
import { box, counter, group, panel, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/04-algebra/03-simplifying-expressions.md
 * The six x boxes (bx0…bx5) and eight counters (ct0…ct7) keep their ids
 * in steps 1–4, so they slide into their groups. Per-term coloured
 * underlines (step 8) are drawn as each term in its own coloured text with
 * a segment under it. The "crossed" y boxes in step 7 get a red X of two
 * segments.
 */

type Entities = Record<string, Entity>;

const xBox = (x: number, y: number, size = 50, tone: Tone = 'blue') =>
	box(x, y, '$x$', { size, tone });

const ct = (x: number, y: number) => counter(x, y, { r: 13, tone: 'given' });

/** Step 1 row in written order: 2 boxes, 3 counters, 4 boxes, 5 counters. */
function writtenRow(y: number): Entities {
	const out: Entities = {};
	let x = 70;
	let b = 0;
	let c = 0;
	const put = (kind: 'b' | 'c', n: number) => {
		for (let i = 0; i < n; i++) {
			if (kind === 'b') {
				out[`bx${b++}`] = xBox(x + 25, y);
				x += 58;
			} else {
				out[`ct${c++}`] = ct(x + 13, y);
				x += 32;
			}
		}
		x += 18;
	};
	put('b', 2);
	put('c', 3);
	put('b', 4);
	put('c', 5);
	return out;
}

/** Six x boxes in a 3 × 2 block centred at (cx, cy). */
function boxBlock(cx: number, cy: number, gap = 70, size = 50): Entities {
	const out: Entities = {};
	for (let i = 0; i < 6; i++)
		out[`bx${i}`] = xBox(cx + ((i % 3) - 1) * gap, cy + (Math.floor(i / 3) - 0.5) * gap, size);
	return out;
}

/** Eight counters in a 4 × 2 block centred at (cx, cy). */
function counterBlock(cx: number, cy: number, gap = 44): Entities {
	const out: Entities = {};
	for (let i = 0; i < 8; i++)
		out[`ct${i}`] = ct(cx + ((i % 4) - 1.5) * gap, cy + (Math.floor(i / 4) - 0.5) * gap);
	return out;
}

/** Eight counters merged into one cube stack at x, bottom y. */
function stack(x: number, bottom: number): Entities {
	const out: Entities = {};
	for (let i = 0; i < 8; i++)
		out[`ct${i}`] = counter(x, bottom - i * 22, { r: 11, style: 'cube', tone: 'given' });
	return out;
}

/** Three blue x boxes and two orange y boxes. */
function xyPile(y: number, o: { open?: boolean; size?: number; xs?: number[] } = {}): Entities {
	const size = o.size ?? 64;
	const xs = o.xs ?? [150, 235, 320, 480, 565];
	const out: Entities = {};
	for (let i = 0; i < 3; i++)
		out[`bx${i}`] = box(xs[i]!, y, '$x$', {
			size,
			tone: 'blue',
			open: o.open,
			content: o.open ? '1' : undefined
		});
	for (let i = 0; i < 2; i++)
		out[`by${i}`] = box(xs[3 + i]!, y, '$y$', {
			size,
			tone: 'accent',
			open: o.open,
			content: o.open ? '10' : undefined
		});
	return out;
}

/** A red X over a box of side s at (x, y). */
const cross = (id: string, x: number, y: number, s: number): Entities => ({
	[`${id}a`]: segment(x - s / 2, y - s / 2, x + s / 2, y + s / 2, { tone: 'error', width: 4 }),
	[`${id}b`]: segment(x + s / 2, y - s / 2, x - s / 2, y + s / 2, { tone: 'error', width: 4 })
});

const lesson: LessonInput = {
	id: 'simplifying-expressions',
	title: 'Like terms',
	summary: 'Sort the boxes by name and a long expression shrinks to a short one.',
	minutes: 8,
	level: 'intermediate',
	version: 1,
	requires: ['variables-and-expressions'],
	metrics: [
		{ key: 'xs', label: '$x$ boxes' },
		{ key: 'ones', label: 'Loose' },
		{ key: 'terms', label: 'Terms' }
	],
	goals: [
		{ text: 'Terms with the same variable part are "like terms"', step: 3 },
		{ text: 'Collect like terms by adding or subtracting their coefficients', step: 4 },
		{ text: 'Unlike terms cannot be merged: $3x + 2y \\ne 5xy$', step: 6 }
	],
	steps: [
		{
			short: 'The question',
			chapter: 'problem',
			title: 'Can this expression be written shorter?',
			body: [
				'Here is a long expression: $2x + 3 + 4x + 5$. Below it are the boxes and loose counters it describes.',
				'Remember, $2x$ means two boxes named $x$. Can you <b>say the same thing in fewer pieces</b>?'
			],
			changes: ['+ expression', '+ row of boxes and counters'],
			metrics: { xs: '?', ones: '?', terms: 4 },
			scene: {
				entities: {
					e1: text(400, 80, '$2x + 3 + 4x + 5$', { size: 40 }),
					...writtenRow(230),
					q: text(400, 370, 'Shorter version $= ?$', { size: 30, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Sort them',
			chapter: 'explore',
			title: 'Put the boxes together and the counters together',
			body: [
				'When we add, the order does not change the total. You met this rule earlier: $3 + 4 = 4 + 3$.',
				'So we may <b>slide the pieces around</b>: boxes with boxes, counters with counters. Nothing was added or lost.'
			],
			changes: ['~ boxes slide into g1', '~ counters slide into g2', '~ e1 reordered'],
			metrics: { xs: '?', ones: '?', terms: 4 },
			scene: {
				entities: {
					e1: text(400, 70, '$2x + 4x + 3 + 5$', { size: 40 }),
					g1: group(230, 230, 270, 170, { style: 'box', tone: 'blue' }),
					...boxBlock(230, 230),
					g2: group(570, 230, 240, 170, { style: 'box', tone: 'given' }),
					...counterBlock(570, 230),
					q: text(400, 385, 'Shorter version $= ?$', { size: 28, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Like terms',
			chapter: 'derive',
			title: 'Why $2x + 4x = 6x$',
			body: [
				'$2x$ is two boxes and $4x$ is four boxes, all with the same name. Count them: <b>six boxes</b>. So $2x + 4x = 6x$.',
				'Terms with the same variable part are called <b>like terms</b>. To combine them, add the numbers in front (the coefficients): $2 + 4 = 6$.'
			],
			callout: {
				kind: 'concept',
				text: 'This is the splitting rule from earlier, used backwards: $2x + 4x = (2 + 4) \\times x$.'
			},
			changes: ['+ panel p1', '+ count labels'],
			metrics: { xs: 6, ones: '?', terms: 4 },
			scene: {
				entities: {
					e1: text(400, 60, '$2x + 4x + 3 + 5$', { size: 36 }),
					g1: group(210, 240, 300, 220, { style: 'box', tone: 'blue' }),
					...boxBlock(210, 250, 90, 56),
					...Object.fromEntries(
						Array.from({ length: 6 }, (_, i) => [
							`n${i}`,
							text(
								210 + ((i % 3) - 1) * 90,
								250 + (Math.floor(i / 3) - 0.5) * 90 - 44,
								String(i + 1),
								{
									size: 16,
									tone: 'muted'
								}
							)
						])
					),
					p1: panel(
						410,
						120,
						360,
						['$2x + 4x$', '$(x + x) + (x + x + x + x)$', '$6$ boxes of $x$', '$= 6x$'],
						{ size: 20, lineH: 42, highlight: 3 }
					)
				}
			}
		},
		{
			short: 'Finish',
			chapter: 'technique',
			title: 'The short version',
			body: [
				'The loose counters combine too: $3 + 5 = 8$. A plain number like 8 is called a <b>constant</b>, because it never changes.',
				'So $2x + 3 + 4x + 5 = 6x + 8$. Four terms became two, and they still describe the same pile.'
			],
			changes: ['~ counters merge', '~ e1 → 6x + 8'],
			metrics: { xs: 6, ones: 8, terms: 2 },
			scene: {
				entities: {
					e1: text(400, 60, '$6x + 8$', { size: 44, tone: 'result' }),
					g1: group(230, 240, 270, 170, {
						style: 'box',
						tone: 'blue',
						label: '$6x$',
						labelPos: 'bottom'
					}),
					...boxBlock(230, 240),
					...stack(560, 320),
					n8: text(610, 245, '8', { size: 28, tone: 'given' }),
					q: text(400, 385, 'Shorter version $= 6x + 8$', { size: 28, tone: 'result' })
				}
			}
		},
		{
			short: 'Different names',
			chapter: 'predict',
			title: 'Can $3x + 2y$ become one term?',
			body: [
				'Now there are two kinds of box: three named $x$ and two named $y$. They may hold different numbers.',
				'Can $3x + 2y$ be written as a single term? Make your choice.'
			],
			changes: ['− first pile', '+ x and y boxes', '+ e2'],
			metrics: { xs: 3, ones: 0, terms: 2 },
			predict: {
				question: 'Can $3x + 2y$ be written as one term?',
				choices: [
					{ text: 'Yes, $5xy$', hint: "Let's test it with real numbers in the next step." },
					{
						text: 'Yes, $5x$',
						hint: 'The $y$ boxes are not $x$ boxes. They may hold different numbers.'
					},
					{ text: 'No, it stays $3x + 2y$', correct: true }
				]
			},
			scene: {
				entities: {
					e2: text(400, 80, '$3x + 2y = ?$', { size: 40, tone: 'unknown' }),
					...xyPile(250)
				}
			}
		},
		{
			short: 'Test it',
			chapter: 'prove',
			title: 'Open the boxes and check',
			body: [
				'Put 1 in each $x$ box and 10 in each $y$ box. Then $3x + 2y = 3 + 20 = 23$.',
				'But $5xy$ means $5 \\times x \\times y = 5 \\times 1 \\times 10 = 50$. Different answers, so they are <b>not equal</b>. $3x + 2y$ is already as short as it can be.'
			],
			callout: {
				kind: 'warn',
				text: 'Only like terms combine. $3x + 2y$ is not $5xy$, and it is not $5x$. Leave unlike terms as they are.'
			},
			changes: ['~ boxes open', '+ panel p2', '+ ≠ sign'],
			metrics: { xs: 3, ones: 0, terms: 2 },
			scene: {
				entities: {
					e2: text(400, 60, '$3x + 2y$', { size: 36 }),
					...xyPile(185, { open: true }),
					p2: panel(
						110,
						290,
						540,
						['$3x + 2y = 3 \\times 1 + 2 \\times 10 = 23$', '$5xy = 5 \\times 1 \\times 10 = 50$'],
						{ size: 22, lineH: 40 }
					),
					ne: text(710, 330, '$23 \\ne 50$', { size: 26, tone: 'error' })
				}
			}
		},
		{
			short: 'Taking away',
			chapter: 'technique',
			title: 'Subtracting like terms',
			body: [
				'Subtracting works the same way. Seven $y$ boxes, take away two: <b>five</b> are left. So $7y - 2y = 5y$.',
				'A box and a loose number are unlike too. $x + 3$ cannot become $4x$: with $x = 10$, $x + 3 = 13$ but $4x = 40$.'
			],
			changes: ['− x/y pile', '+ seven y boxes', '~ two boxes removed', '+ x + 3 example'],
			metrics: { xs: 0, ones: 3, terms: 2 },
			scene: {
				entities: {
					...Object.fromEntries(
						Array.from({ length: 7 }, (_, i) => [
							`by${i}`,
							box(160 + i * 80, 110, '$y$', { size: 56, tone: i < 5 ? 'accent' : 'muted' })
						])
					),
					...cross('xA', 560, 110, 56),
					...cross('xB', 640, 110, 56),
					e3: text(400, 215, '$7y - 2y = 5y$', { size: 36, tone: 'result' }),
					bx0: xBox(150, 330, 56),
					c0: ct(220, 330),
					c1: ct(255, 330),
					c2: ct(290, 330),
					e5: text(530, 330, '$x + 3 \\ne 4x$', { size: 32, tone: 'muted' })
				}
			}
		},
		{
			short: 'All together',
			chapter: 'technique',
			title: 'A full tidy-up',
			body: [
				'Colour each term by its name, then collect each colour. Note that $b$ on its own means $1b$, one box.',
				'$5a + 3a = 8a$. $2b + b = 3b$. The 4 has no partner. Answer: <b>$8a + 3b + 4$</b>.'
			],
			changes: ['− earlier piles', '+ e4 with colours', '+ panel p3'],
			metrics: { xs: '–', ones: 4, terms: 3 },
			scene: {
				entities: {
					...(() => {
						const terms: [string, number, Tone | undefined, number][] = [
							['$5a$', 190, 'blue', 26],
							['$+$', 242, undefined, 0],
							['$2b$', 294, 'accent', 26],
							['$+$', 346, undefined, 0],
							['$3a$', 398, 'blue', 26],
							['$+$', 450, undefined, 0],
							['$4$', 492, 'muted', 14],
							['$+$', 534, undefined, 0],
							['$b$', 576, 'accent', 14]
						];
						const out: Entities = {};
						terms.forEach(([t, x, tone, half], i) => {
							out[`e4t${i}`] = text(x, 90, t, { size: 40, tone });
							if (half)
								out[`e4u${i}`] = segment(x - half, 125, x + half, 125, {
									tone,
									width: 5
								});
						});
						return out;
					})(),
					p3: panel(200, 190, 400, ['$= 5a + 3a + 2b + b + 4$', '$= 8a + 3b + 4$'], {
						size: 26,
						lineH: 50,
						highlight: 1
					})
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Like terms have the <b>same variable part</b>: $2x$ and $4x$, or $3$ and $5$.</li><li>Add or subtract their coefficients: $2x + 4x = 6x$, $7y - 2y = 5y$.</li><li>You may reorder terms when adding.</li><li>Unlike terms stay apart: $3x + 2y$ is <b>not</b> $5xy$.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: what happens when a number multiplies a whole bracket, like $3(x + 4)$?'
			},
			changes: ['~ summary view'],
			metrics: { xs: 6, ones: 8, terms: 2 },
			scene: {
				entities: {
					...Object.fromEntries(
						Array.from({ length: 6 }, (_, i) => [`bx${i}`, xBox(100 + i * 48, 120, 40)])
					),
					s6x: text(220, 180, '$6x$', { size: 30, tone: 'blue' }),
					...Object.fromEntries(
						Array.from({ length: 8 }, (_, i) => [`ct${i}`, ct(470 + i * 32, 120)])
					),
					s8: text(582, 180, '$8$', { size: 30, tone: 'given' }),
					...xyPile(300, { size: 40, xs: [110, 158, 206, 290, 338] }),
					sxy: text(540, 300, '$3x + 2y$', { size: 30 }),
					tick: text(540, 350, '✓ already simplest', { size: 18, tone: 'result' })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Simplify $5a + 3b - 2a + b$.',
			choices: [{ text: '$7ab$' }, { text: '$3a + 4b$', correct: true }, { text: '$3a + 3b$' }],
			explain:
				'Collect $a$ terms: $5a - 2a = 3a$. Collect $b$ terms: $3b + b = 4b$ (a lone $b$ is $1b$).'
		},
		{
			kind: 'choice',
			question: 'Which pair are like terms?',
			choices: [
				{ text: '$3x$ and $3y$' },
				{ text: '$4x$ and $-7x$', correct: true },
				{ text: '$2x$ and $2$' }
			],
			explain: 'Like terms have the same variable part. $4x$ and $-7x$ both have just $x$.'
		},
		{
			kind: 'number',
			question: '$9m - 4m + 2m = ?m$. What number goes in front of $m$?',
			answer: 7,
			explain: 'Work with the coefficients: $9 - 4 + 2 = 7$, so $7m$.'
		}
	]
};

export default lesson;
