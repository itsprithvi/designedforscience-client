import type { Entity, Tone } from '@dfs/engine';
import { box, counter, panel, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/04-algebra/01-variables-and-expressions.md
 * The box b1 keeps its id throughout, so it closes, opens and moves
 * instead of popping. Sweets inside an open box are small counters laid
 * out in a grid over the box face.
 */

type Entities = Record<string, Entity>;

/** `n` small sweets inside an open box of side `size` centred at (cx, cy). */
function sweetsIn(prefix: string, n: number, cx: number, cy: number, size: number): Entities {
	const out: Entities = {};
	const cols = 4;
	const gap = size / 4.6;
	const rows = Math.ceil(n / cols);
	for (let i = 0; i < n; i++) {
		const r = Math.floor(i / cols);
		const inRow = Math.min(cols, n - r * cols);
		const c = i % cols;
		out[`${prefix}${i}`] = counter(
			cx + (c - (inRow - 1) / 2) * gap,
			cy + (r - (rows - 1) / 2) * gap + 4,
			{ r: size / 13, tone: 'given' }
		);
	}
	return out;
}

/** Three loose sweets c0…c2 starting at x. */
const loose = (x: number, y: number, gap = 50): Entities => ({
	c0: counter(x, y, { r: 16, tone: 'given' }),
	c1: counter(x + gap, y, { r: 16, tone: 'given' }),
	c2: counter(x + 2 * gap, y, { r: 16, tone: 'given' })
});

const WORDS = [
	['Words', 'Expression'],
	['5 more than $x$', '$x + 5$'],
	['3 less than $x$', '$x - 3$'],
	['twice $x$', '$2x$'],
	['$x$ shared equally by 4', '$x \\div 4$, also written $\\frac{x}{4}$'],
	['double $x$, then add 1', '$2x + 1$']
];

const FILLINGS: Record<string, [number, number]> = {
	x3y6: [3, 6],
	x4y4: [4, 4],
	x7y1: [7, 1]
};

/** Box `id` named `name`, open and showing `n` sweets. */
const openBox = (id: string, name: string, n: number, x: number, y: number, tone: Tone) => ({
	[id]: box(x, y, name, { size: 100, open: true, tone, content: '' }),
	...sweetsIn(`${id}s`, n, x, y, 100)
});

const lesson: LessonInput = {
	id: 'variables-and-expressions',
	title: 'Mystery boxes: variables and expressions',
	summary: 'Learn to write down a number you cannot see yet, using a box with a name on it.',
	minutes: 8,
	level: 'intermediate',
	version: 1,
	requires: ['the-equals-sign', 'properties-of-operations'],
	metrics: [
		{ key: 'box', label: 'In box' },
		{ key: 'loose', label: 'Loose' },
		{ key: 'total', label: 'Total' }
	],
	goals: [
		{ text: 'A variable is a named box that holds a number', step: 2 },
		{ text: 'An expression is a recipe made of numbers, boxes and operations', step: 4 },
		{ text: '$2x$ means $2 \\times x$, not $2 + x$', step: 6 },
		{ text: 'Turn words like "5 more than" and "twice" into expressions', step: 7 }
	],
	steps: [
		{
			short: 'The question',
			chapter: 'problem',
			title: 'How many sweets, if you cannot see inside the box?',
			body: [
				'Meera has a closed box of sweets. She also holds 3 loose sweets in her hand.',
				'You cannot see inside the box. How could you <b>write down</b> how many sweets she has altogether?'
			],
			changes: ['+ closed box', '+ 3 sweets', '+ question'],
			metrics: { box: '?', loose: '?', total: '?' },
			scene: {
				entities: {
					b1: box(300, 250, '?', { size: 100, tone: 'unknown' }),
					...loose(420, 250),
					q: text(400, 90, 'Total = ?', { size: 40, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Name the box',
			chapter: 'explore',
			title: 'Give the hidden number a name',
			body: [
				'We do not know the number in the box yet, so we give the box a name: $x$.',
				'A <b>variable</b> is a box that holds a number we do not know yet, or a number that can change. The letter is only the name written on the box.'
			],
			callout: {
				kind: 'concept',
				text: 'The letter is not the number. It is the label on the box. Inside, there is always a number.'
			},
			changes: ['~ box label ? → x'],
			metrics: { box: '$x$', loose: 3, total: '?' },
			scene: {
				entities: {
					b1: box(300, 250, '$x$', { size: 100, tone: 'unknown' }),
					...loose(420, 250),
					q: text(400, 90, 'Total = ?', { size: 40, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Open the box',
			chapter: 'explore',
			title: 'Whatever is inside, the total is "the box plus 3"',
			body: [
				'Peek inside. If the box holds 4 sweets, Meera has $4 + 3 = 7$. If it holds 10, she has $10 + 3 = 13$.',
				'The total is always <b>"the box plus 3"</b>. We write that as $x + 3$. It works for every number the box could hold.'
			],
			changes: ['~ box opens', '~ q → Total = x + 3', '+ live value'],
			metrics: { box: 4, loose: 3, total: 7 },
			interact: {
				kind: 'slider',
				controls: [{ key: 'n', label: 'Sweets in the box', min: 0, max: 10, value: 4 }]
			},
			scene: { entities: {} },
			live: (v) => {
				const n = Number(v.n);
				return {
					scene: {
						entities: {
							b1: box(300, 250, '$x$', { size: 100, tone: 'unknown', open: true, content: '' }),
							...sweetsIn('k', n, 300, 250, 100),
							...loose(420, 250),
							q: text(400, 90, 'Total = $x + 3$', { size: 40 }),
							val: text(400, 380, `$${n} + 3 = ${n + 3}$`, { size: 30, tone: 'result' })
						}
					},
					metrics: { box: n, loose: 3, total: n + 3 }
				};
			}
		},
		{
			short: 'Expression',
			chapter: 'insight',
			title: '$x + 3$ is a recipe, not an answer',
			body: [
				'$x + 3$ is called an <b>expression</b>: a recipe made of numbers, variables and operations ($+$, $-$, $\\times$, $\\div$). It has no "=" sign.',
				'An expression does not give one answer. It tells you how to get the answer once you know what is in the box.'
			],
			callout: {
				kind: 'tip',
				text: 'Each part joined by $+$ or $-$ is called a <b>term</b>. $x + 3$ has two terms: $x$ and $3$.'
			},
			changes: ['~ q becomes the main expression', '+ part labels'],
			metrics: { box: '$x$', loose: 3, total: '$x + 3$' },
			scene: {
				entities: {
					b1: box(310, 340, '$x$', { size: 80, tone: 'unknown' }),
					...loose(410, 340, 45),
					q: text(400, 140, '$x + 3$', { size: 60, tone: 'result' }),
					brX: segment(332, 188, 372, 188, { tone: 'muted', width: 3 }),
					brN: segment(432, 188, 468, 188, { tone: 'muted', width: 3 }),
					lX: text(352, 214, 'box', { size: 18, tone: 'muted' }),
					lN: text(450, 214, 'number', { size: 18, tone: 'muted' })
				}
			}
		},
		{
			short: 'Many boxes',
			chapter: 'derive',
			title: 'Three boxes with the same name',
			body: [
				'Each box named $x$ holds the same number. Three of them make $x + x + x$.',
				'Adding the same number 3 times is the same as multiplying by 3. So $x + x + x = 3 \\times x$. Algebra drops the $\\times$ sign: we write <b>$3x$</b>.'
			],
			callout: {
				kind: 'concept',
				text: 'A number written right in front of a box means "multiply". $3x$ means $3 \\times x$. The number in front is called the <b>coefficient</b>.'
			},
			changes: ['− sweets', '+ boxes b2, b3', '+ panel p1'],
			metrics: { box: '$x$', loose: 0, total: '$3x$' },
			scene: {
				entities: {
					b1: box(120, 225, '$x$', { size: 80, tone: 'unknown' }),
					b2: box(230, 225, '$x$', { size: 80, tone: 'unknown' }),
					b3: box(340, 225, '$x$', { size: 80, tone: 'unknown' }),
					p1: panel(470, 140, 260, ['$x + x + x$', '$3 \\times x$', '$3x$'], {
						size: 24,
						lineH: 46,
						highlight: 2
					})
				}
			}
		},
		{
			short: 'Check yourself',
			chapter: 'predict',
			title: 'If the box holds 5, what is $2x$?',
			body: ['Each box holds 5. What is $2x$?'],
			revealBody: ['Two boxes of 5 make $5 + 5 = 10$. So $2x = 2 \\times 5$, which is <b>10</b>.'],
			callout: {
				kind: 'warn',
				text: '$2x$ never means $2 + x$, and it is not "2 next to 5" (52). It means two boxes: $2 \\times x$.'
			},
			changes: ['+ x = 5', '~ boxes open (after answer)'],
			metrics: { box: 5, loose: 0, total: '?' },
			predict: {
				question: 'If $x = 5$, what is $2x$?',
				choices: [
					{ text: '7', hint: 'That is $2 + 5$. But $2x$ means two boxes, $2 \\times x$.' },
					{ text: '10', correct: true },
					{ text: '52', hint: 'Writing 2 next to 5 makes 52, but $2x$ means $2 \\times 5$.' }
				]
			},
			scene: {
				entities: {
					b1: box(320, 260, '$x$', { size: 100, tone: 'unknown' }),
					b2: box(480, 260, '$x$', { size: 100, tone: 'unknown' }),
					q: text(400, 90, '$x = 5$. $\\;2x = ?$', { size: 36, tone: 'unknown' })
				}
			},
			live: ({ revealed }) =>
				revealed
					? {
							scene: {
								entities: {
									...openBox('b1', '$x$', 5, 320, 260, 'unknown'),
									...openBox('b2', '$x$', 5, 480, 260, 'unknown'),
									q: text(400, 90, '$2x = 2 \\times 5 = 10$', { size: 36, tone: 'result' })
								}
							},
							metrics: { box: 5, loose: 0, total: 10 }
						}
					: {}
		},
		{
			short: 'Words to symbols',
			chapter: 'technique',
			title: 'Turning words into expressions',
			body: [
				'Many sentences hide an expression. "5 more than the box" is $x + 5$. "Twice the box" is $2x$.',
				'"3 less than $x$" is $x - 3$: start with the box, then take 3 away. The order matters, because $3 - x$ is different.'
			],
			callout: {
				kind: 'tip',
				text: '$\\frac{x}{4}$ is another way to write $x \\div 4$. The line means "divided by".'
			},
			changes: ['− boxes', '+ table t1'],
			metrics: { box: '$x$', loose: '?', total: '?' },
			scene: {
				entities: {
					t1: table(130, 90, WORDS, { colW: [260, 280], rowH: 44, size: 18 })
				}
			}
		},
		{
			short: 'Two boxes',
			chapter: 'insight',
			title: 'A second unknown gets a second name',
			body: [
				'Rahul also has a box, with a different unknown amount. We give it a different name: $y$. Together they have $x + y$.',
				'Different names <b>may</b> hold different numbers, but they are allowed to be equal. One rule never changes: inside one problem, the same name is always the same box.'
			],
			changes: ['+ box y', '~ q → x + y'],
			metrics: { box: '$x$, $y$', loose: 0, total: '$x + y$' },
			interact: {
				kind: 'toggle',
				key: 'fill',
				label: 'Fillings',
				value: 'x3y6',
				options: [
					{ value: 'x3y6', label: '$x = 3, y = 6$' },
					{ value: 'x4y4', label: '$x = 4, y = 4$' },
					{ value: 'x7y1', label: '$x = 7, y = 1$' }
				]
			},
			scene: { entities: {} },
			live: (v) => {
				const [x, y] = FILLINGS[String(v.fill)] ?? FILLINGS.x3y6!;
				return {
					scene: {
						entities: {
							t1: table(20, 110, WORDS, { colW: [200, 190], rowH: 34, size: 14 }),
							...openBox('b1', '$x$', x, 505, 270, 'blue'),
							...openBox('b4', '$y$', y, 670, 270, 'accent'),
							q: text(590, 110, `$x + y = ${x} + ${y} = ${x + y}$`, { size: 30, tone: 'result' })
						}
					},
					metrics: { box: `${x}, ${y}`, loose: 0, total: x + y }
				};
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A <b>variable</b> is a named box holding a number we do not know yet.</li><li>An <b>expression</b> is a recipe of numbers, variables and operations, with no "=".</li><li>$3x$ means $3 \\times x$, the same as $x + x + x$.</li><li>"3 less than $x$" is $x - 3$; order matters.</li><li>In one problem, the same letter always means the same number.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: put a number into the box and work out the value. That is substitution.'
			},
			changes: ['~ summary view'],
			metrics: { box: '$x$', loose: 3, total: '$x + 3$' },
			scene: {
				entities: {
					b1: box(180, 200, '$x$', { size: 90, tone: 'unknown' }),
					...loose(270, 200, 45),
					q: text(580, 200, '$x + 3$', { size: 48, tone: 'result' }),
					rule: text(400, 340, '$3x = x + x + x$', { size: 28 })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Which expression means “a number $n$, doubled, then 4 taken away”?',
			choices: [{ text: '$4 - 2n$' }, { text: '$2n - 4$', correct: true }, { text: '$2(n - 4)$' }],
			explain: 'Follow the words in order: doubled gives $2n$, then take 4 away: $2n - 4$.'
		},
		{
			kind: 'choice',
			question: 'Which is the same as $4y$?',
			choices: [
				{ text: '$y + 4$' },
				{ text: '$4 + y + y$' },
				{ text: '$y + y + y + y$', correct: true }
			],
			explain: '$4y$ means $4 \\times y$: four copies of the same box added together.'
		}
	]
};

export default lesson;
