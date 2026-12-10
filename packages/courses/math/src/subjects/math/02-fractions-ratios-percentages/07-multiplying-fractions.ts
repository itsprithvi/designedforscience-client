import type { Entity } from '@dfs/engine';
import { bar, counter, group, panel, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/02-fractions-ratios-percentages/07-multiplying-fractions.md
 * The kit's grid only has square cells, so the square field is drawn as a
 * stack of bars: one bar per row, each cut into columns. Planted columns are
 * shaded green (`given`); the maize overlap is shaded `accent`.
 */

type Entities = Record<string, Entity>;

const fr = (a: number | string, b: number | string) => `$\\frac{${a}}{${b}}$`;

const FX = 60;
const FY = 110;
const FS = 300;

/**
 * The field as `rows` × `cols`: the first `cols1` columns are planted and,
 * in the first `rows1` rows, those cells are maize.
 */
function field(rows: number, cols: number, rows1: number, cols1: number, numbers = false) {
	const out: Entities = {};
	const h = FS / rows;
	for (let r = 0; r < rows; r++)
		out[`row${r}`] = bar(FX, FY + r * h, FS, cols, {
			h,
			shaded: cols1,
			tone: r < rows1 ? 'accent' : 'given',
			partLabels: numbers
				? Array.from({ length: cols }, (_, c) => String(r * cols + c + 1))
				: undefined
		});
	return out;
}

/** Outline around the maize overlap. */
const overlap = (rows: number, cols: number, rows1: number, cols1: number) => {
	const w = (FS * cols1) / cols;
	const h = (FS * rows1) / rows;
	return group(FX + w / 2, FY + h / 2, w + 8, h + 8, { style: 'box', tone: 'error' });
};

function sq2(a: number, c: number): Entities {
	return {
		...field(4, 7, a, c),
		lab: text(FX + FS / 2, FY - 30, `${fr(a, 4)} of ${fr(c, 7)}`, { size: 20 }),
		calc: panel(
			390,
			140,
			390,
			[
				`$\\frac{${a}}{4} \\times \\frac{${c}}{7} = \\frac{${a} \\times ${c}}{4 \\times 7} = \\frac{${a * c}}{28}$`,
				'$2 \\times \\frac{3}{7} = \\frac{2}{1} \\times \\frac{3}{7} = \\frac{6}{7}$'
			],
			{ lineH: 48, highlight: 0 }
		)
	};
}

const lesson: LessonInput = {
	id: 'multiplying-fractions',
	title: 'Multiplying fractions (area model)',
	summary:
		'A fraction of a fraction, drawn as overlapping strips on a square, shows why we multiply tops and bottoms.',
	minutes: 9,
	level: 'beginner',
	version: 1,
	requires: [
		'fraction-of-a-quantity',
		'visual-multiplication',
		'equivalent-fractions',
		'mixed-numbers'
	],
	metrics: [
		{ key: 'first', label: 'First' },
		{ key: 'second', label: 'Second' },
		{ key: 'product', label: 'Product' }
	],
	goals: [
		{ text: '“×” with a fraction means “of”', step: 3 },
		{ text: 'Show a fraction of a fraction as an overlap on a square', step: 5 },
		{ text: 'Explain why we multiply tops and multiply bottoms', step: 6 },
		{
			text: 'Know that multiplying by a fraction between 0 and 1 makes things smaller',
			step: 7
		}
	],
	steps: [
		{
			short: 'The question',
			chapter: 'problem',
			title: 'Two thirds of four fifths of a field',
			body: [
				'A farmer plants $\\frac{4}{5}$ of her square field. On $\\frac{2}{3}$ of the planted part, she grows maize.',
				'What fraction of the <b>whole field</b> is maize?'
			],
			changes: ['+ square field', '+ question'],
			metrics: { first: '2/3', second: '4/5', product: '?' },
			scene: {
				entities: {
					q: text(400, 40, `${fr(2, 3)} of ${fr(4, 5)} of the field = ?`, {
						size: 26,
						tone: 'unknown'
					}),
					row0: bar(250, 120, FS, 1, { h: FS, label: '1 field' })
				}
			}
		},
		{
			short: 'Whole × fraction',
			chapter: 'explore',
			title: 'Three lots of a quarter',
			body: [
				'Start with something you know. $3 \\times 4$ means 3 groups of 4. So $3 \\times \\frac{1}{4}$ means 3 groups of $\\frac{1}{4}$.',
				'Three quarters together is $\\frac{3}{4}$. Multiplying a whole number by a fraction is <b>repeated adding of equal pieces</b>.'
			],
			changes: ['+ three quarter-bars combining'],
			metrics: { first: 3, second: '1/4', product: '3/4' },
			scene: {
				entities: {
					...Object.fromEntries(
						[70, 160, 250].map((y, i) => [
							`q${i}`,
							bar(60, y, 320, 4, { h: 40, shaded: 1, tone: 'given', label: fr(1, 4) })
						])
					),
					arrow: segment(395, 180, 430, 180, { arrow: 'end', width: 3 }),
					sum: bar(445, 156, 320, 4, { shaded: 3, tone: 'given', label: fr(3, 4) }),
					calc: panel(200, 320, 400, ['$3 \\times \\frac{1}{4}$ = 3 quarters = $\\frac{3}{4}$'], {
						lineH: 48
					})
				}
			}
		},
		{
			short: '“Of” means ×',
			chapter: 'explore',
			title: 'Half a group of 6',
			body: [
				'$3 \\times 6$ means 3 groups of 6. So $\\frac{1}{2} \\times 6$ means <b>half</b> a group of 6, which is 3. You found fractions of amounts like this in an earlier lesson.',
				'So “×” with a fraction means “<b>of</b>”. “$\\frac{2}{3}$ of $\\frac{4}{5}$” is $\\frac{2}{3} \\times \\frac{4}{5}$.'
			],
			callout: {
				kind: 'concept',
				text: '$\\frac{a}{b} \\times$ something = $\\frac{a}{b}$ <b>of</b> that something.'
			},
			changes: ['− bars', '+ 6 counters with half highlighted', '~ panel'],
			metrics: { first: '1/2', second: 6, product: 3 },
			scene: {
				entities: {
					ring: group(400, 150, 320, 80, { label: 'a group of 6', labelPos: 'top' }),
					half: group(334, 150, 160, 64, {
						style: 'box',
						tone: 'result',
						filled: true,
						label: '$\\frac{1}{2}$ of 6 = 3',
						labelPos: 'bottom'
					}),
					...Object.fromEntries(
						Array.from({ length: 6 }, (_, i) => [
							`c${i}`,
							counter(290 + i * 44, 150, {
								tone: i < 3 ? 'result' : 'given',
								opacity: i < 3 ? 1 : 0.45
							})
						])
					),
					calc: panel(
						180,
						260,
						440,
						['$3 \\times 6$ = 3 groups of 6', '$\\frac{1}{2} \\times 6$ = half a group of 6 = 3'],
						{ lineH: 40 }
					)
				}
			}
		},
		{
			short: 'First fraction',
			chapter: 'explore',
			title: 'Plant four fifths of the field',
			body: [
				'Now the field. Cut it into 5 equal columns and shade 4 of them. That is the planted part: $\\frac{4}{5}$ of the field.'
			],
			changes: ['− counters', '~ field cut into 5 columns, 4 shaded'],
			metrics: { first: '2/3', second: '4/5', product: '?' },
			scene: {
				entities: {
					row0: bar(FX, FY, FS, 5, {
						h: FS,
						shaded: 4,
						tone: 'given',
						label: `${fr(4, 5)} planted`
					})
				}
			}
		},
		{
			short: 'Fraction of it',
			chapter: 'explore',
			title: 'Take two thirds of the planted part',
			body: [
				'Now take $\\frac{2}{3}$ of the planted part. Cut across into 3 equal rows and mark 2 of them, only where it is planted.',
				'The maize is where the two shadings overlap. How big is it, as a fraction of the whole field?'
			],
			changes: ['+ 3 rows', '+ maize overlap 2 rows × 4 columns'],
			metrics: { first: '2/3', second: '4/5', product: '?' },
			scene: {
				entities: {
					...field(3, 5, 2, 4),
					box: overlap(3, 5, 2, 4),
					lab: text(FX + FS / 2, FY - 30, `${fr(4, 5)} planted`, { size: 20 }),
					maize: text(400, 210, `maize: ${fr(2, 3)} of the planted part`, {
						size: 20,
						anchor: 'start',
						tone: 'accent'
					}),
					q: text(400, 290, 'fraction of the field = ?', {
						size: 20,
						anchor: 'start',
						tone: 'unknown'
					})
				}
			}
		},
		{
			short: 'Count',
			chapter: 'derive',
			title: 'Why tops multiply and bottoms multiply',
			body: [
				'The cuts make a grid of $3 \\times 5 = 15$ equal small pieces. That is why the <b>bottoms multiply</b>: they tell you how many pieces the whole field is cut into.',
				'The maize covers $2 \\times 4 = 8$ of those pieces. That is why the <b>tops multiply</b>. So $\\frac{2}{3} \\times \\frac{4}{5} = \\frac{8}{15}$ of the field is maize.'
			],
			callout: {
				kind: 'concept',
				text: '$\\frac{a}{b} \\times \\frac{c}{d} = \\frac{a \\times c}{b \\times d}$. No common denominator is needed.'
			},
			changes: ['~ field → 3 × 5 grid with 8 cells bold', '+ panel'],
			metrics: { first: '2/3', second: '4/5', product: '8/15' },
			scene: {
				entities: {
					...field(3, 5, 2, 4, true),
					box: overlap(3, 5, 2, 4),
					calc: panel(
						370,
						150,
						410,
						[
							'small pieces in the field: $3 \\times 5 = 15$',
							'maize pieces: $2 \\times 4 = 8$',
							'$\\frac{2}{3} \\times \\frac{4}{5} = \\frac{2 \\times 4}{3 \\times 5} = \\frac{8}{15}$'
						],
						{ lineH: 44, highlight: 2 }
					)
				}
			}
		},
		{
			short: 'Bigger or smaller?',
			chapter: 'predict',
			title: 'Did multiplying make it bigger?',
			body: [
				'You multiplied $\\frac{4}{5}$ by $\\frac{2}{3}$. With whole numbers, multiplying (by 2, 3, 4…) makes things bigger.',
				'Is the maize, $\\frac{8}{15}$, bigger or smaller than the planted part, $\\frac{4}{5}$?'
			],
			callout: {
				kind: 'warn',
				text: 'Multiplying does not always make bigger. Multiplying by a fraction between 0 and 1 takes only part, so the answer is smaller.'
			},
			changes: ['+ two comparison bars'],
			metrics: { first: '2/3', second: '4/5', product: '8/15' },
			predict: {
				question: 'Is $\\frac{2}{3} \\times \\frac{4}{5}$ bigger or smaller than $\\frac{4}{5}$?',
				choices: [
					{ text: 'Smaller', correct: true },
					{
						text: 'Bigger',
						hint: 'The maize is only part of the planted area. Can a part be bigger than the thing it is part of?'
					},
					{ text: 'The same', hint: 'Look at the field: some planted columns have no maize.' }
				]
			},
			scene: {
				entities: {
					...field(3, 5, 2, 4),
					box: overlap(3, 5, 2, 4),
					planted: bar(400, 150, 360, 5, { shaded: 4, tone: 'given', label: '?' }),
					maize: bar(400, 280, 360, 15, { shaded: 8, tone: 'accent', label: '?' })
				}
			},
			live: ({ revealed }) =>
				revealed
					? {
							scene: {
								entities: {
									...field(3, 5, 2, 4),
									box: overlap(3, 5, 2, 4),
									planted: bar(400, 150, 360, 5, {
										shaded: 4,
										tone: 'given',
										label: `${fr(4, 5)} planted`
									}),
									maize: bar(400, 280, 360, 15, {
										shaded: 8,
										tone: 'accent',
										label: `${fr(8, 15)} maize`,
										below: 'smaller'
									})
								}
							}
						}
					: {}
		},
		{
			short: 'Try another',
			chapter: 'technique',
			title: 'Three quarters of five sevenths',
			body: [
				'The same steps work for any two fractions. $\\frac{3}{4} \\times \\frac{5}{7}$: the grid has $4 \\times 7 = 28$ pieces and the overlap has $3 \\times 5 = 15$. So the answer is $\\frac{15}{28}$.',
				'A whole number fits the rule too, if you write it over 1: $2 = \\frac{2}{1}$. So $2 \\times \\frac{3}{7} = \\frac{6}{7}$, which is 2 lots of $\\frac{3}{7}$.'
			],
			changes: ['− comparison bars', '~ new grid 4 × 7', '~ panel'],
			metrics: { first: '3/4', second: '5/7', product: '15/28' },
			// The storyboard asks for four sliders (both tops and bottoms); a step allows two,
			// so the bottoms stay 4 and 7 and the sliders set the two tops.
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'a', label: 'Top of $\\frac{a}{4}$', min: 0, max: 4, value: 3 },
					{ key: 'c', label: 'Top of $\\frac{c}{7}$', min: 0, max: 7, value: 5 }
				]
			},
			scene: { entities: sq2(3, 5) },
			live: (v) => {
				const a = Number(v.a);
				const c = Number(v.c);
				return {
					scene: { entities: sq2(a, c) },
					metrics: { first: `${a}/4`, second: `${c}/7`, product: `${a * c}/28` }
				};
			}
		},
		{
			short: 'Tidy the answer',
			chapter: 'technique',
			title: 'Simplify, and use mixed numbers',
			body: [
				'After multiplying, tidy the answer. $\\frac{2}{3} \\times \\frac{3}{4} = \\frac{6}{12}$. 6 and 12 share the factor 6, so the answer in simplest form is <b>$\\frac{1}{2}$</b>.',
				'$3 \\times \\frac{3}{4} = \\frac{9}{4}$. That is more than 1 whole: $9 \\div 4 = 2$ remainder 1. So you can write it as the mixed number $2\\frac{1}{4}$. Both names are correct.'
			],
			callout: {
				kind: 'tip',
				text: 'To multiply a mixed number, change it to an improper fraction first: $1\\frac{1}{2} \\times \\frac{2}{3} = \\frac{3}{2} \\times \\frac{2}{3} = \\frac{6}{6} = 1$.'
			},
			changes: ['~ grid → panel with two tidied answers and 9 quarter pieces'],
			metrics: { first: 3, second: '3/4', product: '2 1/4' },
			scene: {
				entities: {
					calc: panel(
						100,
						30,
						600,
						[
							'$\\frac{2}{3} \\times \\frac{3}{4} = \\frac{6}{12} = \\frac{1}{2}$',
							'HCF of 6 and 12 is 6',
							'$3 \\times \\frac{3}{4} = \\frac{3}{1} \\times \\frac{3}{4} = \\frac{9}{4} = 2\\frac{1}{4}$'
						],
						{ lineH: 50, size: 20, highlight: 2 }
					),
					...Object.fromEntries(
						[4, 4, 1].map((s, i) => [
							`nine${i}`,
							bar(60 + i * 250, 260, 200, 4, {
								shaded: s,
								tone: 'given',
								below: s === 4 ? '1 whole' : fr(1, 4)
							})
						])
					)
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>“×” with a fraction means “of”.</li><li>Draw one fraction as columns, the other as rows; the overlap is the answer.</li><li>Multiply the tops; multiply the bottoms.</li><li>No common denominator is needed to multiply.</li><li>Multiplying by a fraction between 0 and 1 makes the answer smaller.</li><li>Simplify the answer; write answers bigger than 1 as mixed numbers if you like.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: dividing by a fraction, and why we “flip and multiply”.'
			},
			metrics: { first: '2/3', second: '4/5', product: '8/15' },
			scene: {
				entities: {
					...field(3, 5, 2, 4),
					box: overlap(3, 5, 2, 4),
					calc: panel(410, 210, 340, ['$\\frac{2}{3} \\times \\frac{4}{5} = \\frac{8}{15}$'], {
						lineH: 50,
						size: 22
					})
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'What is $\\frac{3}{5} \\times \\frac{2}{7}$?',
			choices: [
				{ text: '$\\frac{5}{12}$' },
				{ text: '$\\frac{6}{35}$', correct: true },
				{ text: '$\\frac{6}{12}$' }
			],
			explain:
				'Multiply the tops ($3 \\times 2 = 6$) and the bottoms ($5 \\times 7 = 35$). No common denominator needed.'
		},
		{
			kind: 'number',
			question: 'What is $\\frac{2}{3}$ of $\\frac{3}{4}$ of 24?',
			answer: 12,
			explain:
				'$\\frac{3}{4}$ of 24 is 18, and $\\frac{2}{3}$ of 18 is 12. (Or $\\frac{2}{3} \\times \\frac{3}{4} = \\frac{1}{2}$, and half of 24 is 12.)'
		}
	]
};

export default lesson;
