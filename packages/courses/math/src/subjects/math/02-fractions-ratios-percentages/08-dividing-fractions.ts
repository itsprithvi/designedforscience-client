import type { Entity } from '@dfs/engine';
import { at, counter, jump, numberLine, panel, pie, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/02-fractions-ratios-percentages/08-dividing-fractions.md
 * Pizzas keep the ids p1…p3, the hungry faces f0…f7, and the number line
 * keeps the id `line` as it is re-cut from step to step.
 * Step 1 shows 8 hungry faces, more than can be fed, so the count of faces
 * does not give away the answer 6.
 */

type Entities = Record<string, Entity>;

const fr = (a: number | string, b: number | string) => `$\\frac{${a}}{${b}}$`;
const key = (v: number) => String(Math.round(v * 1e9) / 1e9);

function pizzas(cy: number, r: number, xs: number[], halves = false): Entities {
	return Object.fromEntries(
		xs.map((x, i) => [`p${i + 1}`, pie(x, cy, r, halves ? 2 : 1, { shaded: 2, tone: 'given' })])
	);
}

/** A row of `n` faces centred on the stage; fed faces hold a half. */
function faces(y: number, fed: boolean, n = 6): Entities {
	return Object.fromEntries(
		Array.from({ length: n }, (_, i) => [
			`f${i}`,
			counter(400 + (i - (n - 1) / 2) * 60, y, {
				r: 20,
				tone: fed ? 'result' : 'blue',
				text: fed ? '½' : '?'
			})
		])
	);
}

interface Line {
	max: number;
	/** ticks per whole */
	n: number;
	y: number;
	labels?: Record<string, string>;
	labelEvery?: number;
}

const mkLine = (l: Line) =>
	numberLine({
		x: 100,
		y: l.y,
		width: 600,
		min: 0,
		max: l.max,
		step: 1 / l.n,
		labelEvery: l.labelEvery ?? l.n,
		labels: l.labels
	});

/** `count` jumps of size `size` from 0, numbered. */
function hops(
	line: ReturnType<typeof numberLine>,
	count: number,
	size: number,
	o: { prefix?: string; height?: number; tone?: 'result' | 'muted'; numbered?: boolean } = {}
): Entities {
	const out: Entities = {};
	for (let i = 0; i < count; i++)
		out[`${o.prefix ?? 'j'}${i}`] = jump(at(line, i * size), at(line, (i + 1) * size), line.y, {
			height: o.height ?? 40,
			tone: o.tone ?? 'result',
			label: o.numbered === false ? undefined : String(i + 1)
		});
	return out;
}

const L3 = { max: 3, n: 2, y: 240, labelEvery: 2 };
const L4 = { max: 4, n: 3, y: 280 };

/** Step 6/8: 0–4 in thirds with bold jumps of 2/3, optionally the 12 light thirds. */
function twoThirds(light: boolean): Entities {
	const line = mkLine(L4);
	return {
		line,
		...(light
			? hops(line, 12, 1 / 3, { prefix: 'k', height: 22, tone: 'muted', numbered: false })
			: {}),
		...hops(line, 6, 2 / 3, { height: 70 })
	};
}

const lesson: LessonInput = {
	id: 'dividing-fractions',
	title: 'Dividing fractions: why we flip',
	summary: 'How many halves fit in 3? Answer that, and “flip and multiply” stops being magic.',
	minutes: 10,
	level: 'beginner',
	version: 1,
	requires: ['multiplying-fractions'],
	metrics: [
		{ key: 'amount', label: 'Amount' },
		{ key: 'size', label: 'Group size' },
		{ key: 'howMany', label: 'How many fit' }
	],
	goals: [
		{ text: 'Division asks “how many of these fit into that?”', step: 2 },
		{ text: 'Dividing by $\\frac{1}{2}$ is the same as multiplying by 2', step: 5 },
		{ text: 'Dividing by any fraction = multiplying by its reciprocal, with a reason', step: 6 },
		{ text: 'Check a division by multiplying back', step: 8 }
	],
	steps: [
		{
			short: 'The question',
			chapter: 'problem',
			title: 'Three pizzas, half a pizza each',
			body: [
				'You have 3 pizzas. Each person eats exactly $\\frac{1}{2}$ a pizza.',
				'How many people can you feed? This is a division: $3 \\div \\frac{1}{2}$. Before working it out, think about what division really asks.'
			],
			changes: ['+ 3 pizzas', '+ faces', '+ question'],
			metrics: { amount: 3, size: '1/2', howMany: '?' },
			scene: {
				entities: {
					q: text(400, 50, '$3 \\div \\frac{1}{2} = ?$', { size: 34, tone: 'unknown' }),
					...pizzas(180, 80, [200, 400, 600]),
					...faces(340, false, 8)
				}
			}
		},
		{
			short: 'What ÷ asks',
			chapter: 'explore',
			title: 'Division asks “how many fit?”',
			body: [
				'You know $6 \\div 2 = 3$. One way to read it: <b>how many 2s fit into 6?</b> Jump along in steps of 2 from 0, and count the jumps until you reach 6.',
				'That reading works for fractions too. $3 \\div \\frac{1}{2}$ asks: how many halves fit into 3?'
			],
			callout: {
				kind: 'concept',
				text: '$a \\div b$ = how many groups of size $b$ fit into $a$.'
			},
			changes: ['+ number line 0–6', '+ 3 jumps of 2', '+ panel'],
			metrics: { amount: 6, size: 2, howMany: 3 },
			scene: {
				entities: (() => {
					const line = mkLine({ max: 6, n: 1, y: 250, labelEvery: 1 });
					return {
						...pizzas(55, 32, [330, 400, 470]),
						line,
						...hops(line, 3, 2, { height: 80 }),
						calc: panel(170, 320, 460, ['$6 \\div 2$ = how many 2s fit in 6? → 3'], { lineH: 44 })
					};
				})()
			}
		},
		{
			short: 'Guess first',
			chapter: 'predict',
			title: 'How many halves fit in 3?',
			body: ['Now the real question: how many halves fit into 3? Choose before the jumps appear.'],
			callout: {
				kind: 'warn',
				text: 'Dividing by $\\frac{1}{2}$ is not the same as halving. Halving is dividing by 2.'
			},
			changes: ['~ number line 0–3 with half ticks', '− jumps of 2'],
			metrics: { amount: 3, size: '1/2', howMany: '?' },
			predict: {
				question: '$3 \\div \\frac{1}{2} = ?$',
				choices: [
					{ text: '6', correct: true },
					{
						text: '$1\\frac{1}{2}$',
						hint: '$1\\frac{1}{2}$ is half of 3. That answers $3 \\div 2$. How many half-pizzas can you cut from 3 pizzas?'
					},
					{ text: '3', hint: 'Each pizza gives more than one half.' },
					{ text: '$\\frac{1}{6}$', hint: 'Count the pieces: will there be fewer than 1?' }
				]
			},
			scene: {
				entities: {
					...pizzas(80, 45, [290, 400, 510]),
					line: mkLine(L3),
					q: text(400, 340, '$3 \\div \\frac{1}{2} = ?$', { size: 34, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Cut and count',
			chapter: 'explore',
			title: 'Six halves fit in three',
			body: [
				'Cut each pizza in half. Each pizza gives 2 halves, so 3 pizzas give <b>6 halves</b>. You can feed 6 people.',
				'The number line agrees: 6 jumps of $\\frac{1}{2}$ take you from 0 to 3. So $3 \\div \\frac{1}{2} = 6$. The answer is bigger than 3, because the pieces are small.'
			],
			changes: ['~ pizzas cut into halves', '+ 6 half-jumps', '~ faces fed'],
			metrics: { amount: 3, size: '1/2', howMany: 6 },
			scene: {
				entities: (() => {
					const line = mkLine(L3);
					return {
						...pizzas(80, 45, [290, 400, 510], true),
						line,
						...hops(line, 6, 0.5, { height: 50 }),
						...faces(350, true)
					};
				})()
			}
		},
		{
			short: 'The pattern',
			chapter: 'derive',
			title: 'Why dividing by a half doubles',
			body: [
				'Why 6? Each whole holds 2 halves, so 3 wholes hold $3 \\times 2$ halves. In the same way, each whole holds 3 thirds, so $3 \\div \\frac{1}{3} = 3 \\times 3 = 9$.',
				'So <b>dividing by $\\frac{1}{2}$ is the same as multiplying by 2</b>, and dividing by $\\frac{1}{4}$ is the same as multiplying by 4.'
			],
			changes: ['− pizzas', '+ pattern table', '~ number line re-cut per row'],
			metrics: { amount: 3, size: '1/3', howMany: 9 },
			// The table is shown whole; the number line shows the highlighted thirds row.
			scene: {
				entities: (() => {
					const line = mkLine({ max: 3, n: 3, y: 330, labelEvery: 3 });
					return {
						pat: table(
							145,
							30,
							[
								['$3 \\div \\frac{1}{2}$', 'halves in 1 whole: 2', '$3 \\times 2 = 6$'],
								['$3 \\div \\frac{1}{3}$', 'thirds in 1 whole: 3', '$3 \\times 3 = 9$'],
								['$3 \\div \\frac{1}{4}$', 'quarters in 1 whole: 4', '$3 \\times 4 = 12$']
							],
							{ colW: [130, 230, 150], rowH: 46, header: false, highlightRow: 1, tone: 'result' }
						),
						line,
						...hops(line, 9, 1 / 3, { height: 45 })
					};
				})()
			}
		},
		{
			short: 'Any fraction',
			chapter: 'derive',
			title: 'How many two-thirds fit in 4?',
			body: [
				'Now divide by a fraction with a top bigger than 1: $4 \\div \\frac{2}{3}$. First count thirds: 4 wholes hold $4 \\times 3 = 12$ thirds. Then put them in groups of 2 thirds: $12 \\div 2 = 6$ groups.',
				'You multiplied by 3, then divided by 2. That is the same as multiplying by $\\frac{3}{2}$. The fraction $\\frac{3}{2}$ is $\\frac{2}{3}$ <b>flipped</b>. It is called the <b>reciprocal</b> of $\\frac{2}{3}$.'
			],
			callout: {
				kind: 'concept',
				text: 'Dividing by $\\frac{a}{b}$ = multiplying by its reciprocal $\\frac{b}{a}$. The bottom $b$ counts pieces; the top $a$ groups them.'
			},
			changes: ['~ number line 0–4 in thirds', '+ 12 small jumps grouped into 6', '+ panel'],
			metrics: { amount: 4, size: '2/3', howMany: 6 },
			scene: {
				entities: {
					calc: panel(
						150,
						25,
						500,
						[
							'thirds in 4: $4 \\times 3 = 12$',
							'groups of 2 thirds: $12 \\div 2 = 6$',
							'$4 \\div \\frac{2}{3} = 4 \\times 3 \\div 2 = 4 \\times \\frac{3}{2} = 6$'
						],
						{ lineH: 42, highlight: 2 }
					),
					...twoThirds(true)
				}
			}
		},
		{
			short: 'Fraction ÷ fraction',
			chapter: 'technique',
			title: 'How many eighths fit in three quarters?',
			body: [
				'It also works when both are fractions. A ribbon is $\\frac{3}{4}$ m long. How many pieces $\\frac{1}{8}$ m long can you cut? The number line shows <b>6</b> eighths fit in $\\frac{3}{4}$.',
				'With the rule: $\\frac{3}{4} \\times \\frac{8}{1} = \\frac{24}{4}$. 24 quarters make 6 wholes, so the answer is 6. The picture and the rule agree.'
			],
			changes: ['~ number line 0–1 in eighths', '+ 6 jumps', '~ panel'],
			metrics: { amount: '3/4', size: '1/8', howMany: 6 },
			scene: {
				entities: (() => {
					const line = mkLine({
						max: 1,
						n: 8,
						y: 250,
						labelEvery: 8,
						labels: { [key(0.75)]: `${fr(3, 4)} = ${fr(6, 8)}` }
					});
					return {
						line,
						mark: segment(at(line, 0.75), 228, at(line, 0.75), 272, { tone: 'accent', width: 5 }),
						...hops(line, 6, 1 / 8, { height: 45 }),
						calc: panel(
							150,
							320,
							500,
							[
								'$\\frac{3}{4} \\div \\frac{1}{8} = \\frac{3}{4} \\times \\frac{8}{1} = \\frac{24}{4} = 6$'
							],
							{ lineH: 50 }
						)
					};
				})()
			}
		},
		{
			short: 'Check it',
			chapter: 'insight',
			title: 'Multiply back to check',
			body: [
				'Division undoes multiplication. If 6 groups of $\\frac{2}{3}$ fit in 4, then 6 groups of $\\frac{2}{3}$ should make 4.',
				'$6 \\times \\frac{2}{3} = \\frac{12}{3}$, and 12 thirds are 4 wholes. ✓ You can check any fraction division this way.'
			],
			changes: ['~ back to 0–4 line', '~ panel check'],
			metrics: { amount: 4, size: '2/3', howMany: 6 },
			scene: {
				entities: {
					calc: panel(200, 60, 400, ['$6 \\times \\frac{2}{3} = \\frac{12}{3} = 4$ ✓'], {
						lineH: 50,
						size: 22,
						highlight: 0
					}),
					...twoThirds(false)
				}
			}
		},
		{
			short: 'Divide by a whole',
			chapter: 'insight',
			title: 'Share half a pizza among 3',
			body: [
				'The same rule works when you divide by a whole number. Write 3 as $\\frac{3}{1}$; its reciprocal is $\\frac{1}{3}$.',
				'So $\\frac{1}{2} \\div 3 = \\frac{1}{2} \\times \\frac{1}{3} = \\frac{1}{6}$. The picture agrees: half a pizza shared among 3 people gives each <b>$\\frac{1}{6}$</b> of a pizza.'
			],
			changes: ['− number line', '+ half pizza cut into 3'],
			metrics: { amount: '1/2', size: 3, howMany: '1/6' },
			// One pie can only shade in one colour, so the highlighted slice is shown
			// on a second whole pizza beside the first.
			scene: {
				entities: {
					calc: panel(
						180,
						20,
						440,
						['$\\frac{1}{2} \\div 3 = \\frac{1}{2} \\times \\frac{1}{3} = \\frac{1}{6}$'],
						{ lineH: 50 }
					),
					p1: pie(250, 240, 120, 6, {
						shaded: [0, 1, 2],
						tone: 'given',
						label: 'half a pizza, cut into 3'
					}),
					p2: pie(580, 240, 110, 6, {
						shaded: [0],
						tone: 'result',
						label: 'one share: $\\frac{1}{6}$ of a whole'
					})
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>$a \\div b$ asks: how many $b$s fit into $a$?</li><li>Dividing by $\\frac{1}{2}$ doubles: each whole holds 2 halves.</li><li>Dividing by $\\frac{a}{b}$ = multiplying by the reciprocal $\\frac{b}{a}$.</li><li>Dividing by a number between 0 and 1 gives a bigger answer.</li><li>Check by multiplying back.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Later: powers like $2^{-1} = \\frac{1}{2}$, where dividing by fractions comes back.'
			},
			metrics: { amount: 3, size: '1/2', howMany: 6 },
			scene: {
				entities: (() => {
					const line = mkLine({ ...L3, y: 200 });
					return {
						line,
						...hops(line, 6, 0.5, { height: 50 }),
						eq: text(400, 320, '$3 \\div \\frac{1}{2} = 3 \\times 2 = 6$', {
							size: 32,
							tone: 'result'
						})
					};
				})()
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question: 'How many quarter-litre glasses can you fill from 5 litres of juice?',
			answer: 20,
			unit: 'glasses',
			explain: '$5 \\div \\frac{1}{4} = 5 \\times 4 = 20$: each litre fills 4 glasses.'
		},
		{
			kind: 'choice',
			question: 'What is $\\frac{3}{5} \\div \\frac{2}{3}$?',
			choices: [
				{ text: '$\\frac{6}{15}$' },
				{ text: '$\\frac{9}{10}$', correct: true },
				{ text: '$\\frac{10}{9}$' }
			],
			explain:
				'Multiply by the reciprocal of the <i>divisor</i>: $\\frac{3}{5} \\times \\frac{3}{2} = \\frac{9}{10}$.'
		}
	]
};

export default lesson;
