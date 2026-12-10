import type { Entity, Tone } from '@dfs/engine';
import { card, grid, group, panel, pascal, pathLattice, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/09-sequences-vectors-matrices/08-binomial-theorem.md
 * The choice tree is drawn from cards (nodes) and coloured segments (red =
 * pick a, blue = pick b), because the kit's tree has grey edges only. The
 * 8 leaf cards keep ids l0…l7 so they slide from the tree into the buckets.
 * The lattice keeps the id `tri` so it grows, shrinks and recentres.
 */

type Entities = Record<string, Entity>;

const LEAVES = ['aaa', 'aab', 'aba', 'abb', 'baa', 'bab', 'bba', 'bbb'];
const tone = (ch: string): Tone => (ch === 'a' ? 'error' : 'blue');

/** One bracket box "(a + b)" with a red a-tile and a blue b-tile. */
function bracket(i: number, x: number, y: number, w = 140, h = 70): Entities {
	return {
		[`br${i}`]: group(x, y, w, h, { style: 'box', tone: 'muted' }),
		[`ta${i}`]: card(x - w / 4, y, '$a$', { w: 44, h: 40, tone: 'error', size: 20 }),
		[`tb${i}`]: card(x + w / 4, y, '$b$', { w: 44, h: 40, tone: 'blue', size: 20 })
	};
}

interface TreeLayout {
	top: number;
	dy: number;
	leafY: number;
}

/** The 3-level choice tree: each level one bracket, left = a (red), right = b (blue). */
function choiceTree(L: TreeLayout, leaves: boolean): Entities {
	const out: Entities = {};
	const xAt = (level: number, k: number) => {
		const n = 2 ** level;
		const span = 720 / n;
		return 40 + span * (k + 0.5);
	};
	out.root = card(400, L.top, 'start', { w: 70, h: 30, size: 15 });
	for (let level = 1; level <= 3; level++)
		for (let k = 0; k < 2 ** level; k++) {
			const ch = k % 2 === 0 ? 'a' : 'b';
			const x = xAt(level, k);
			const y = L.top + level * L.dy;
			const px = level === 1 ? 400 : xAt(level - 1, Math.floor(k / 2));
			const py = y - L.dy;
			out[`e${level}_${k}`] = segment(px, py + 15, x, y - 15, { tone: tone(ch), width: 2.5 });
			out[`n${level}_${k}`] = card(x, y, `$${ch}$`, {
				w: 34,
				h: 30,
				size: 16,
				tone: tone(ch)
			});
		}
	if (leaves)
		LEAVES.forEach((s, i) => {
			out[`l${i}`] = card(xAt(3, i), L.leafY, s, { w: 64, h: 34, size: 17 });
		});
	return out;
}

/** Bucket k collects the leaves with k b's. */
const BUCKETS = [
	{ label: '$a^3$', x: 90, w: 100, leaves: [0] },
	{ label: '$a^2b$', x: 275, w: 230, leaves: [1, 2, 4] },
	{ label: '$ab^2$', x: 525, w: 230, leaves: [3, 5, 6] },
	{ label: '$b^3$', x: 710, w: 100, leaves: [7] }
];

function buckets(): Entities {
	const out: Entities = {};
	BUCKETS.forEach((b, k) => {
		out[`bk${k}`] = group(b.x, 275, b.w, 66, {
			tone: k === 1 ? 'result' : 'muted',
			label: b.label
		});
		b.leaves.forEach((li, j) => {
			const x = b.x + (j - (b.leaves.length - 1) / 2) * 70;
			out[`l${li}`] = card(x, 275, LEAVES[li]!, { w: 62, h: 34, size: 17 });
		});
		out[`bc${k}`] = text(b.x, 330, String(b.leaves.length), {
			size: 20,
			tone: k === 1 ? 'result' : 'ink'
		});
	});
	return out;
}

/** Row labels "row 0" … beside a lattice whose top node is at (x, y). */
const rowLabels = (n: number, x: number, y: number, dy: number): Entities =>
	Object.fromEntries(
		Array.from({ length: n + 1 }, (_, r) => [
			`rl${r}`,
			text(x, y + r * dy, `row ${r}`, { size: 15, tone: 'muted', bold: false })
		])
	);

/** Pascal values for rows 0…4, then row 5 as "?". */
const ROW5_UNKNOWN: (string | number)[][] = [...pascal(4), Array<string>(6).fill('?')];

const theorem = [
	'$(a + b)^4 = a^4 + 4a^3b + 6a^2b^2 + 4ab^3 + b^4$',
	'$(a + b)^n = \\sum_{k=0}^{n} {}^nC_k\\, a^{n-k} b^k$',
	'$(x + 2)^3 = x^3 + 3x^2(2) + 3x(2^2) + 2^3$',
	'$= x^3 + 6x^2 + 12x + 8$',
	'check $x = 1$: $3^3 = 27$ and $1 + 6 + 12 + 8 = 27$ ✓'
];

const squareScene = (revealed: boolean): Entities => ({
	sq: grid(80, 115, 5, 5, {
		cell: 50,
		regions: [
			{ r0: 0, c0: 0, r1: 2, c1: 2, tone: 'error', label: '$a^2$' },
			{ r0: 2, c0: 2, r1: 5, c1: 5, tone: 'blue', label: '$b^2$' },
			{ r0: 0, c0: 2, r1: 2, c1: 5, tone: revealed ? 'unknown' : 'teal', label: '$ab$' },
			{ r0: 2, c0: 0, r1: 5, c1: 2, tone: revealed ? 'unknown' : 'teal', label: '$ab$' }
		]
	}),
	ta: text(130, 92, '2', { size: 20, tone: 'error' }),
	tb: text(255, 92, '3', { size: 20, tone: 'blue' }),
	la: text(58, 165, '2', { size: 20, tone: 'error' }),
	lb: text(58, 290, '3', { size: 20, tone: 'blue' }),
	side: text(205, 395, 'side $a + b = 2 + 3 = 5$', { size: 18, bold: false }),
	work: revealed
		? panel(
				400,
				130,
				370,
				['$(2 + 3)^2 = 25$', '$2^2 + 3^2 = 13$', 'missing: $2 \\times (2 \\times 3) = 12$'],
				{
					highlight: 2
				}
			)
		: panel(400, 130, 370, ['$a = 2$, $b = 3$', '$(2 + 3)^2 = ?$', '$2^2 + 3^2 = ?$'])
});

const lesson: LessonInput = {
	id: 'binomial-theorem',
	title: "Pascal's triangle and the binomial theorem",
	summary: 'Expand (a + b) to any power by counting paths, not by multiplying brackets.',
	minutes: 10,
	level: 'advanced',
	version: 1,
	requires: ['combinations', 'expanding-brackets', 'exponents'],
	metrics: [
		{ key: 'n', label: 'Power' },
		{ key: 'terms', label: 'Products' },
		{ key: 'coeff', label: 'Coefficient' }
	],
	goals: [
		{ text: 'See why $(a + b)^2 \\ne a^2 + b^2$ using area', step: 2 },
		{ text: 'Explain each term of $(a + b)^n$ as a choice from each bracket', step: 4 },
		{ text: "Build Pascal's triangle and prove its adding rule with paths", step: 6 },
		{ text: 'Expand $(a + b)^n$ with ${}^nC_k$ coefficients', step: 8 }
	],
	steps: [
		{
			short: '(a + b)⁴?',
			chapter: 'problem',
			title: 'What is $(a + b)^4$?',
			body: [
				'$(a + b)^4$ means four copies of $(a + b)$ multiplied together. Expanding it the long way takes many lines.',
				'Is there a pattern that gives the answer straight away?'
			],
			changes: ['+ question', '+ four bracket boxes'],
			metrics: { n: 4, terms: '?', coeff: '?' },
			scene: {
				entities: {
					q: text(400, 110, '$(a + b)^4 = (a + b)(a + b)(a + b)(a + b) = ?$', {
						size: 28,
						tone: 'unknown'
					}),
					...bracket(0, 145, 260),
					...bracket(1, 315, 260),
					...bracket(2, 485, 260),
					...bracket(3, 655, 260)
				}
			}
		},
		{
			short: 'A trap first',
			chapter: 'predict',
			title: 'Is $(a + b)^2$ equal to $a^2 + b^2$?',
			body: [
				'Before going to power 4, check power 2. Many people believe $(a + b)^2 = a^2 + b^2$.',
				'Test it with $a = 2$, $b = 3$. What is $(2 + 3)^2$, and does it match $2^2 + 3^2$?'
			],
			callout: {
				kind: 'warn',
				text: '$(a + b)^2 = a^2 + 2ab + b^2$. The two $ab$ rectangles are always there. In the same way, $(a + b)^n$ for $n \\ge 2$ is not $a^n + b^n$, apart from special values such as $a = 0$ or $b = 0$.'
			},
			changes: ['− bracket boxes', '+ 5 × 5 square split into 4 regions', '+ panel'],
			metrics: { n: 2, terms: '?', coeff: '?' },
			predict: {
				question: 'Is $(2 + 3)^2$ equal to $2^2 + 3^2$?',
				choices: [
					{ text: 'No: 25 vs 13', correct: true },
					{ text: 'Yes, both are 13', hint: '$(2 + 3)^2 = 5^2$. What is $5 \\times 5$?' },
					{ text: 'Yes, both are 25', hint: '$2^2 + 3^2 = 4 + 9$.' }
				]
			},
			scene: { entities: squareScene(false) },
			live: ({ revealed }) => ({ scene: { entities: squareScene(revealed) } })
		},
		{
			short: 'One from each',
			chapter: 'explore',
			title: 'Every term is a choice',
			body: [
				'To expand $(a + b)(a + b)(a + b)$, you pick <b>one letter from each bracket</b> and multiply them. Do this in every possible way and add everything.',
				'Each bracket gives 2 choices, so there are $2 \\times 2 \\times 2 = 8$ products: aaa, aab, aba, abb, baa, bab, bba, bbb.'
			],
			changes: ['− square', '+ three brackets', '+ 3-level tree with 8 leaves'],
			metrics: { n: 3, terms: 8, coeff: '?' },
			scene: {
				entities: {
					...bracket(0, 250, 50, 120, 52),
					...bracket(1, 400, 50, 120, 52),
					...bracket(2, 550, 50, 120, 52),
					...choiceTree({ top: 120, dy: 62, leafY: 365 }, true)
				}
			}
		},
		{
			short: 'Group the leaves',
			chapter: 'derive',
			title: 'How many give $a^2b$?',
			body: [
				'aab, aba and baa are all equal to $a^2b$: order does not matter when you multiply. There are 3 of them because you <b>choose which 1 of the 3 brackets</b> gives the $b$: ${}^3C_1 = 3$.',
				'So the number in front of each term, its <b>coefficient</b>, is a "choose" number: $1, 3, 3, 1$.'
			],
			callout: {
				kind: 'insight',
				text: 'The coefficient of $a^{n-k}b^k$ is ${}^nC_k$ (also written $\\binom{n}{k}$): the number of ways to choose which $k$ brackets give $b$.'
			},
			changes: ['+ four buckets', '+ panel'],
			metrics: { n: 3, terms: 8, coeff: 3 },
			scene: {
				entities: {
					...choiceTree({ top: 40, dy: 48, leafY: 0 }, false),
					...buckets(),
					work: panel(160, 360, 480, ['$(a + b)^3 = a^3 + 3a^2b + 3ab^2 + b^3$'])
				}
			}
		},
		{
			short: 'Paths',
			chapter: 'explore',
			title: 'Count paths down a triangle',
			body: [
				'Turn the choices into a walk. Start at the top. For each bracket, step down-left (pick $a$) or down-right (pick $b$).',
				'Write in each spot how many different walks reach it. The rows come out as 1; 1 1; 1 2 1; 1 3 3 1. This is <b>Pascal\'s triangle</b>. We call the top row "row 0", so row 3 is the coefficients of $(a + b)^3$.',
				'A walk of $n$ steps that ends at spot $k$ (counting spots from 0 at the left) took $k$ down-right steps. So the count there is ${}^nC_k$: choose which $k$ steps go right.'
			],
			changes: ['− tree and buckets', '+ path lattice with counts'],
			metrics: { n: 3, terms: 8, coeff: 3 },
			scene: {
				entities: {
					tri: pathLattice(300, 50, 4, { dx: 80, dy: 70 }),
					...rowLabels(4, 50, 50, 70),
					kl: text(630, 150, 'down-left: pick $a$', { size: 18, tone: 'error' }),
					kr: text(630, 190, 'down-right: pick $b$', { size: 18, tone: 'blue' }),
					kn: text(630, 250, 'number = walks that get here', {
						size: 16,
						tone: 'muted',
						bold: false
					})
				}
			}
		},
		{
			short: 'Adding rule',
			chapter: 'prove',
			title: 'Why each number is the sum of the two above',
			body: [
				'Every walk into a spot must arrive from <b>one of the two spots above it</b>, its last step coming either from the upper-left or the upper-right. No walk comes through both.',
				"So the paths to a spot = paths to the upper-left one + paths to the upper-right one. That is <b>Pascal's rule</b>: ${}^nC_k = {}^{n-1}C_{k-1} + {}^{n-1}C_k$."
			],
			changes: ['~ node 6 and its parents highlighted', '+ paths into 6', '+ panel'],
			metrics: { n: 4, terms: 16, coeff: 6 },
			scene: {
				entities: {
					tri: pathLattice(300, 50, 4, {
						dx: 80,
						dy: 70,
						highlight: [4, 2],
						parents: true,
						paths: [4, 2]
					}),
					...rowLabels(4, 50, 50, 70),
					work: panel(
						500,
						120,
						280,
						[
							'$6 = 3 + 3$',
							'${}^4C_2 = {}^3C_1 + {}^3C_2$',
							'${}^nC_k = {}^{n-1}C_{k-1} + {}^{n-1}C_k$'
						],
						{ size: 17, highlight: 2 }
					)
				}
			}
		},
		{
			short: 'Row 5',
			chapter: 'predict',
			title: 'Build the next row yourself',
			body: [
				'Each new number is the sum of the two above it. The edges are always 1.',
				'What is row 5?'
			],
			changes: ['+ row 5 of "?" nodes'],
			metrics: { n: 5, terms: 32, coeff: '?' },
			predict: {
				question: 'Row 5 of Pascal’s triangle is…',
				choices: [
					{ text: '1 5 10 10 5 1', correct: true },
					{ text: '1 5 10 5 1', hint: 'Row 5 has 6 numbers, one more than row 4.' },
					{ text: '1 4 10 10 4 1', hint: 'The second number is 1 + 4.' }
				]
			},
			scene: {
				entities: {
					tri: pathLattice(300, 50, 5, { dx: 80, dy: 70, values: ROW5_UNKNOWN }),
					...rowLabels(5, 50, 50, 70)
				}
			},
			live: ({ revealed }) =>
				revealed
					? {
							scene: {
								entities: {
									tri: pathLattice(300, 50, 5, { dx: 80, dy: 70 }),
									...rowLabels(5, 50, 50, 70)
								}
							}
						}
					: {}
		},
		{
			short: 'Expand',
			chapter: 'technique',
			title: 'The binomial theorem',
			body: [
				'Read the coefficients from row $n$ of the triangle, then let the powers of $a$ go down while the powers of $b$ go up. This is the <b>binomial theorem</b> ("binomial" means two terms, like $a + b$):',
				'$(a + b)^n = {}^nC_0 a^n + {}^nC_1 a^{n-1}b + \\dots + {}^nC_n b^n$. The $\\sum$ sign is short for "add these up for $k = 0, 1, \\dots, n$". For $(x + 2)^3$: row 3 gives $x^3 + 6x^2 + 12x + 8$.'
			],
			changes: ['~ lattice shrinks', '+ panel with theorem and example'],
			metrics: { n: 4, terms: 16, coeff: 6 },
			interact: {
				kind: 'input',
				prompt: 'What is the coefficient of $x^2y^3$ in $(x + y)^5$?',
				answer: 10,
				hints: [
					{ values: [5], text: 'Look in row 5, at spot 3 (counting from 0 at the left).' },
					{
						values: [1],
						text: 'Only $x^5$ and $y^5$ have coefficient 1. Choose which 3 brackets give $y$.'
					}
				],
				otherHint: 'Choose which 3 of the 5 brackets give $y$: read row 5 of the triangle.'
			},
			scene: {
				entities: {
					tri: pathLattice(150, 60, 5, { dx: 46, dy: 56, highlight: [4, 2] }),
					work: panel(310, 50, 470, theorem, { size: 16, highlight: 0 })
				}
			},
			live: ({ revealed }) =>
				revealed
					? {
							scene: {
								entities: {
									tri: pathLattice(150, 60, 5, { dx: 46, dy: 56, highlight: [5, 3] }),
									work: panel(310, 50, 470, theorem, { size: 16, highlight: 0 }),
									ans: text(545, 395, 'coefficient of $x^2y^3$: ${}^5C_3 = 10$', {
										size: 20,
										tone: 'result'
									})
								}
							},
							metrics: { n: 5, terms: 32, coeff: 10 }
						}
					: {}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>$(a + b)^n$: pick $a$ or $b$ from each of $n$ brackets, in every way, and add.</li><li>The coefficient of $a^{n-k}b^k$ is ${}^nC_k$, the ways to choose which brackets give $b$.</li><li>Pascal\'s triangle: each number is the sum of the two above, because each path arrives from one of them.</li><li>$(a + b)^2 = a^2 + 2ab + b^2$, never $a^2 + b^2$.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next, a new strand: numbers that do not live on the number line at all.'
			},
			changes: ['− panel', '~ triangle centred'],
			metrics: { n: 5, terms: 32, coeff: 10 },
			scene: {
				entities: {
					tri: pathLattice(400, 50, 5, { dx: 70, dy: 56 }),
					rule: text(400, 395, '$(a + b)^n = \\sum {}^nC_k\\, a^{n-k} b^k$', { size: 26 })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question: 'What is the coefficient of $x^2$ in $(1 + x)^6$?',
			answer: 15,
			explain: 'Choose which 2 of the 6 brackets give an $x$: ${}^6C_2 = 15$.'
		},
		{
			kind: 'choice',
			question: 'Which is the expansion of $(x + 1)^3$?',
			choices: [
				{ text: '$x^3 + 1$' },
				{ text: '$x^3 + 3x + 1$' },
				{ text: '$x^3 + 3x^2 + 3x + 1$', correct: true }
			],
			explain:
				'Row 3 of Pascal’s triangle is 1 3 3 1, so the coefficients are 1, 3, 3, 1. Dropping the middle terms is the $a^2 + b^2$ mistake again.'
		}
	]
};

export default lesson;
