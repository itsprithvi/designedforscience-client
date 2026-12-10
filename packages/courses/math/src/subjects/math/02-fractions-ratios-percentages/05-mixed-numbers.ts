import type { Entity } from '@dfs/engine';
import { at, bar, dot, group, jump, numberLine, panel, pie, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/02-fractions-ratios-percentages/05-mixed-numbers.md
 * The kit has no loose pie slice, so each slice is a small pie with one
 * quarter shaded. Slices s1, s5 and s9 grow into the three pizzas in step 2.
 */

type Entities = Record<string, Entity>;

const fr = (a: number | string, b: number | string) => `$\\frac{${a}}{${b}}$`;

const SLICE_POS: [number, number][] = [
	[120, 170],
	[250, 140],
	[390, 175],
	[530, 140],
	[670, 170],
	[180, 280],
	[320, 300],
	[460, 280],
	[610, 295],
	[250, 395],
	[540, 395]
];

function slices(): Entities {
	const out: Entities = {};
	SLICE_POS.forEach(([x, y], i) => {
		out[`s${i + 1}`] = pie(x, y, 34, 4, { shaded: [i % 4], tone: 'given' });
	});
	return out;
}

/** Three pizzas: 2 full and one with 3 quarters. */
function pizzas(cy: number, r: number, xs: number[], labels = true): Entities {
	const lab = ['1 whole', '1 whole', '3 quarters'];
	const shaded = [4, 4, 3];
	return Object.fromEntries(
		['s1', 's5', 's9'].map((id, i) => [
			id,
			pie(xs[i]!, cy, r, 4, {
				shaded: shaded[i],
				tone: 'given',
				label: labels ? lab[i] : undefined
			})
		])
	);
}

const LINE = numberLine({ x: 100, y: 280, width: 600, min: 0, max: 3, step: 0.25, labelEvery: 4 });

/** 11 quarter jumps along the 0–3 line. */
function jumps(n = 11, tone: 'result' | 'muted' = 'result'): Entities {
	const out: Entities = {};
	for (let i = 0; i < n; i++)
		out[`j${i}`] = jump(at(LINE, i / 4), at(LINE, (i + 1) / 4), LINE.y, { height: 34, tone });
	return out;
}

const point = (): Entities => ({
	p: dot(at(LINE, 2.75), LINE.y, { tone: 'result', r: 10 }),
	pTop: text(at(LINE, 2.75), 200, fr(11, 4), { size: 28, tone: 'result' }),
	pBot: text(at(LINE, 2.75), 340, '$2\\frac{3}{4}$', { size: 26, tone: 'result' })
});

/** Bars in a row, each cut into `parts`, shaded as given. */
function bars(parts: number, shaded: number[], y: number, w: number, gap: number, below: string[]) {
	const total = shaded.length * w + (shaded.length - 1) * gap;
	const x0 = 400 - total / 2;
	return Object.fromEntries(
		shaded.map((s, i) => [
			`bar${i}`,
			bar(x0 + i * (w + gap), y, w, parts, { h: 44, shaded: s, tone: 'given', below: below[i] })
		])
	);
}

const lesson: LessonInput = {
	id: 'mixed-numbers',
	title: 'Mixed numbers and improper fractions',
	summary:
		'Eleven quarters of pizza is more than two whole pizzas. See how to write amounts bigger than one whole.',
	minutes: 8,
	level: 'beginner',
	version: 1,
	requires: ['fractions-as-parts'],
	metrics: [
		{ key: 'parts', label: 'Parts' },
		{ key: 'wholes', label: 'Wholes' },
		{ key: 'left', label: 'Left over' }
	],
	goals: [
		{ text: 'A fraction can be bigger than 1: an improper fraction', step: 3 },
		{ text: 'The same amount as wholes plus a fraction: a mixed number', step: 3 },
		{ text: 'Convert improper → mixed with division and a remainder', step: 5 },
		{ text: 'Convert mixed → improper by counting all the parts', step: 6 }
	],
	steps: [
		{
			short: 'The question',
			chapter: 'problem',
			title: 'Eleven quarters: how many pizzas?',
			body: [
				'Every pizza at a party is cut into 4 equal slices, so each slice is $\\frac{1}{4}$ of a pizza. People eat 11 slices.',
				'That is $\\frac{11}{4}$ of a pizza: 11 quarters. But how many whole pizzas is that?'
			],
			changes: ['+ 11 quarter slices', '+ question'],
			metrics: { parts: 11, wholes: '?', left: '?' },
			scene: {
				entities: {
					q: text(400, 55, `${fr(11, 4)} pizzas = ?`, { size: 32, tone: 'unknown' }),
					...slices()
				}
			}
		},
		{
			short: 'Rebuild',
			chapter: 'explore',
			title: 'Put the slices back together',
			body: [
				'Four quarters make one whole pizza. Fill whole pizzas first.',
				'The 11 slices fill <b>2 whole pizzas</b>, with <b>3 slices</b> left over in a third pizza.'
			],
			changes: ['~ slices → 2 full pizzas + 3 quarters'],
			metrics: { parts: 11, wholes: 2, left: 3 },
			scene: {
				entities: {
					q: text(400, 55, `${fr(11, 4)} pizzas = ?`, { size: 32, tone: 'unknown' }),
					...pizzas(210, 85, [180, 400, 620])
				}
			}
		},
		{
			short: 'Two names',
			chapter: 'explore',
			title: 'Improper fractions and mixed numbers',
			body: [
				'$\\frac{11}{4}$ has a top bigger than its bottom. A fraction whose numerator is equal to or bigger than its denominator is called an <b>improper fraction</b>. Improper does not mean wrong; it means “worth 1 or more”.',
				'The same amount is 2 wholes and $\\frac{3}{4}$ more. We write it $2\\frac{3}{4}$, read “two and three quarters”. A whole number plus a fraction less than 1 is a <b>mixed number</b>.'
			],
			callout: {
				kind: 'concept',
				text: '$2\\frac{3}{4}$ means $2 + \\frac{3}{4}$. The “and” is an addition.'
			},
			changes: ['+ two labels with tags'],
			metrics: { parts: 11, wholes: 2, left: 3 },
			scene: {
				entities: {
					...pizzas(140, 70, [200, 400, 600]),
					imp: text(250, 320, fr(11, 4), { size: 44, tone: 'result' }),
					impT: text(250, 385, 'improper fraction', { size: 16, tone: 'muted' }),
					eq: text(400, 320, '=', { size: 44 }),
					mix: text(550, 320, '$2\\frac{3}{4}$', { size: 44, tone: 'result' }),
					mixT: text(550, 385, 'mixed number', { size: 16, tone: 'muted' })
				}
			}
		},
		{
			short: 'On the line',
			chapter: 'explore',
			title: 'The number line keeps going past 1',
			body: [
				'Cut every gap between whole numbers into quarters. Now take 11 steps of $\\frac{1}{4}$ from 0.',
				'Four steps reach 1, eight steps reach 2, and 3 more steps go past 2. You land at one point with two names: $\\frac{11}{4}$ and $2\\frac{3}{4}$.'
			],
			changes: ['+ number line 0–3 in quarters', '+ 11 jumps', '+ dot'],
			metrics: { parts: 11, wholes: 2, left: 3 },
			scene: {
				entities: {
					...pizzas(75, 40, [300, 400, 500], false),
					line: LINE,
					...jumps(),
					...point()
				}
			}
		},
		{
			short: 'Improper → mixed',
			chapter: 'derive',
			title: 'Why dividing gives the mixed number',
			body: [
				'Every whole uses up 4 quarters. So ask: how many groups of 4 fit in 11? That is $11 \\div 4 = 2$, with <b>3 left over</b>.',
				'The answer to the division is the number of wholes. The remainder is the number of parts left over. The denominator stays the same.'
			],
			callout: {
				kind: 'concept',
				text: 'Improper → mixed: top ÷ bottom. Quotient = wholes; remainder = new top; bottom unchanged.'
			},
			changes: ['+ rings around groups of 4 jumps', '+ panel'],
			metrics: { parts: 11, wholes: 2, left: 3 },
			scene: {
				entities: {
					calc: panel(
						180,
						25,
						400,
						[
							'$11 \\div 4 = 2$ remainder $3$',
							'2 → wholes',
							'3 → quarters left',
							`${fr(11, 4)} $= 2\\frac{3}{4}$`
						],
						{ lineH: 32, size: 17, highlight: 3 }
					),
					r1: group(200, 262, 196, 52, { label: '4 quarters', tone: 'accent' }),
					r2: group(400, 262, 196, 52, { label: '4 quarters', tone: 'accent' }),
					line: LINE,
					...jumps(),
					...point()
				}
			}
		},
		{
			short: 'Mixed → improper',
			chapter: 'derive',
			title: 'Count all the parts',
			body: [
				'Now go the other way: $3\\frac{2}{5}$. Each whole is 5 fifths, so 3 wholes are $3 \\times 5 = 15$ fifths.',
				'Add the 2 extra fifths: $15 + 2 = 17$ fifths. So $3\\frac{2}{5} = \\frac{17}{5}$.'
			],
			callout: {
				kind: 'concept',
				text: 'Mixed → improper: wholes × bottom + top, all over the same bottom.'
			},
			changes: ['− number line', '+ 3 full bars and 1 bar with 2/5', '~ panel'],
			metrics: { parts: 17, wholes: 3, left: 2 },
			scene: {
				entities: {
					label: text(400, 55, '$3\\frac{2}{5}$', { size: 36, tone: 'result' }),
					...bars(5, [5, 5, 5, 2], 110, 160, 30, ['1', '1', '1', fr(2, 5)]),
					calc: panel(
						180,
						220,
						440,
						[
							'3 wholes × 5 fifths = 15 fifths',
							'15 + 2 = 17 fifths',
							`$3\\frac{2}{5} = \\frac{17}{5}$`
						],
						{ highlight: 2 }
					)
				}
			}
		},
		{
			short: 'Check yourself',
			chapter: 'predict',
			title: 'What is two and one third?',
			body: [
				'Write $2\\frac{1}{3}$ as an improper fraction. Remember what the mixed number means before you choose.'
			],
			callout: {
				kind: 'warn',
				text: '$2\\frac{1}{3}$ means 2 <b>plus</b> $\\frac{1}{3}$, not 2 times $\\frac{1}{3}$. It is more than 2.'
			},
			changes: ['− bars', '~ question'],
			metrics: { parts: '?', wholes: 2, left: 1 },
			predict: {
				question: '$2\\frac{1}{3}$ = ?',
				choices: [
					{ text: '$\\frac{7}{3}$', correct: true },
					{
						text: '$\\frac{2}{3}$',
						hint: 'That is 2 times one third. But $2\\frac{1}{3}$ is 2 whole things AND a third, so it is bigger than 2.'
					},
					{
						text: '$\\frac{6}{3}$',
						hint: '$\\frac{6}{3}$ is the 2 wholes. You forgot the extra third.'
					},
					{
						text: '$\\frac{5}{3}$',
						hint: 'Don’t add 2 and 3. Each whole is 3 thirds: $2 \\times 3 + 1$.'
					}
				]
			},
			scene: {
				entities: {
					q: text(400, 120, '$2\\frac{1}{3} = \\frac{?}{3}$', { size: 44, tone: 'unknown' })
				}
			},
			live: ({ revealed }) =>
				revealed
					? {
							scene: {
								entities: {
									q: text(400, 120, '$2\\frac{1}{3} = \\frac{7}{3}$', { size: 44, tone: 'result' }),
									...bars(3, [3, 3, 1], 220, 180, 60, ['3 thirds', '3 thirds', '1 third']),
									sum: text(400, 350, '$3 + 3 + 1 = 7$ thirds', { size: 26, tone: 'result' })
								}
							},
							metrics: { parts: 7, wholes: 2, left: 1 }
						}
					: {}
		},
		{
			short: 'Whole numbers too',
			chapter: 'insight',
			title: 'Every whole number is a fraction',
			body: [
				'The whole number 3 is 12 quarters, so $3 = \\frac{12}{4}$. If each whole is cut into only 1 part, 3 wholes are 3 of those parts, so $3 = \\frac{3}{1}$.',
				'When the remainder is 0, the improper fraction is a <b>whole number</b>. $12 \\div 4 = 3$ exactly.'
			],
			changes: ['− bars', '+ number line and dot at 3 with three names'],
			metrics: { parts: 12, wholes: 3, left: 0 },
			scene: {
				entities: {
					line: LINE,
					p: dot(at(LINE, 3), LINE.y, { tone: 'result', r: 10 }),
					n1: text(at(LINE, 3), 225, '3', { size: 28, tone: 'result' }),
					n2: text(at(LINE, 3), 160, fr(12, 4), { size: 28, tone: 'result' }),
					n3: text(at(LINE, 3), 90, fr(3, 1), { size: 28, tone: 'result' })
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>An improper fraction has top ≥ bottom. It is worth 1 or more.</li><li>A mixed number is wholes plus a fraction: $2\\frac{3}{4} = 2 + \\frac{3}{4}$.</li><li>Improper → mixed: divide; quotient = wholes, remainder = parts left.</li><li>Mixed → improper: wholes × bottom + top, over the same bottom.</li><li>Both names mark the same point on the number line.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Later: multiplying fractions, where answers bigger than 1 are written as mixed numbers.'
			},
			metrics: { parts: 11, wholes: 2, left: 3 },
			scene: {
				entities: {
					calc: panel(
						100,
						30,
						460,
						[
							`${fr(11, 4)}: $11 \\div 4 = 2$ r $3$ → $2\\frac{3}{4}$`,
							'$3\\frac{2}{5} = \\frac{3 \\times 5 + 2}{5} = \\frac{17}{5}$'
						],
						{ lineH: 48, title: 'Both conversions' }
					),
					line: LINE,
					...jumps(),
					...point()
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Write $\\frac{17}{5}$ as a mixed number.',
			choices: [
				{ text: '$2\\frac{3}{5}$' },
				{ text: '$3\\frac{1}{5}$' },
				{ text: '$3\\frac{2}{5}$', correct: true }
			],
			explain: '$17 \\div 5 = 3$ remainder 2: 3 wholes and 2 fifths left.'
		},
		{
			kind: 'number',
			question: '$4\\frac{3}{8} = \\frac{?}{8}$. What is the missing number?',
			answer: 35,
			explain: 'Wholes × bottom + top: $4 \\times 8 + 3 = 35$.'
		}
	]
};

export default lesson;
