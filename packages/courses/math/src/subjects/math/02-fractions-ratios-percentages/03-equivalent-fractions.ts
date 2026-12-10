import type { Entity } from '@dfs/engine';
import { at, bar, dot, interval, numberLine, panel, pie, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/02-fractions-ratios-percentages/03-equivalent-fractions.md
 * The main bar keeps the id `b` while it is re-cut and merged.
 */

type Entities = Record<string, Entity>;

const fr = (a: number | string, b: number | string) => `$\\frac{${a}}{${b}}$`;

const BX = 150;
const BW = 500;

/** Step 3: 1/2 with every part cut into n. */
function recut(n: number): Entities {
	return {
		b: bar(BX, 150, BW, 2 * n, { h: 56, shaded: n, tone: 'given', label: fr(n, 2 * n) }),
		eq: text(400, 300, `$\\frac{1 \\times ${n}}{2 \\times ${n}} = \\frac{${n}}{${2 * n}}$`, {
			size: 32,
			tone: 'result'
		})
	};
}

/** Four aligned number lines (halves, quarters, sixths, eighths) with dots at one half. */
function lines(): Entities {
	const out: Entities = {};
	const ys = [80, 155, 230, 305];
	const names = ['halves', 'quarters', 'sixths', 'eighths'];
	[2, 4, 6, 8].forEach((n, i) => {
		const line = numberLine({
			x: BX,
			y: ys[i]!,
			width: BW,
			min: 0,
			max: 1,
			step: 1 / n,
			labelEvery: n
		});
		out[`l${n}`] = line;
		out[`d${n}`] = dot(at(line, 0.5), line.y, { tone: 'result' });
		out[`t${n}`] = text(at(line, 0.5) + 18, line.y - 22, fr(n / 2, n), {
			size: 18,
			anchor: 'start',
			tone: 'result'
		});
		out[`n${n}`] = text(BX - 20, line.y, names[i]!, { size: 16, anchor: 'end', tone: 'muted' });
	});
	out.guide = segment(400, 60, 400, 320, { dashed: true, tone: 'accent', width: 2 });
	return out;
}

const lesson: LessonInput = {
	id: 'equivalent-fractions',
	title: 'Equivalent fractions and simplifying',
	summary: 'One amount can have many fraction names. Learn why, and how to find the simplest one.',
	minutes: 9,
	level: 'beginner',
	version: 1,
	requires: ['fractions-as-parts', 'hcf-and-lcm'],
	metrics: [
		{ key: 'top', label: 'Numerator' },
		{ key: 'bottom', label: 'Denominator' },
		{ key: 'cut', label: 'Each part cut into' }
	],
	goals: [
		{ text: 'Equivalent fractions are different names for the same amount', step: 3 },
		{ text: 'Multiplying top and bottom by the same number keeps the amount', step: 4 },
		{
			text: 'Simplify by dividing top and bottom by a common factor, best of all the HCF',
			step: 7
		},
		{ text: 'Equivalent fractions sit at the same point on the number line', step: 8 }
	],
	steps: [
		{
			short: 'The question',
			chapter: 'problem',
			title: 'Who ate more pizza?',
			body: [
				'Asha eats $\\frac{1}{2}$ of a pizza. Ben eats $\\frac{2}{4}$ of a pizza of the same size.',
				'Ben says, “My numbers are bigger, so I ate more.” Is he right?'
			],
			changes: ['+ two pizzas', '+ question'],
			metrics: { top: '?', bottom: '?', cut: '?' },
			scene: {
				entities: {
					asha: pie(220, 200, 110, 2, { shaded: 1, tone: 'given', label: `Asha: ${fr(1, 2)}` }),
					ben: pie(580, 200, 110, 4, { shaded: 2, tone: 'given', label: `Ben: ${fr(2, 4)}` }),
					q: text(400, 200, '?', { size: 56, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Line them up',
			chapter: 'explore',
			title: 'Compare the amounts, not the numbers',
			body: [
				'Lay the two amounts side by side as bars. The shaded part of each bar ends in <b>exactly the same place</b>.',
				'So they ate the same amount. $\\frac{1}{2}$ and $\\frac{2}{4}$ are different names for the same amount.'
			],
			changes: ['~ pies → bars', '+ guide line', '~ ? → ='],
			metrics: { top: '1 / 2', bottom: '2 / 4', cut: '?' },
			scene: {
				entities: {
					half: bar(BX, 130, BW, 2, { shaded: 1, tone: 'given', label: fr(1, 2) }),
					quarters: bar(BX, 260, BW, 4, { shaded: 2, tone: 'given', label: fr(2, 4) }),
					guide: segment(400, 115, 400, 325, { dashed: true, tone: 'accent', width: 2 }),
					q: text(720, 220, '=', { size: 56, tone: 'result' })
				}
			}
		},
		{
			short: 'Cut again',
			chapter: 'explore',
			title: 'Cutting more pieces keeps the same amount',
			body: [
				'Start with $\\frac{1}{2}$. Now cut <b>every</b> part into 3 smaller equal pieces. The bar has 6 pieces and 3 of them are shaded: $\\frac{3}{6}$.',
				'The shaded amount did not move at all. Fractions that name the same amount are called <b>equivalent fractions</b>.'
			],
			callout: {
				kind: 'concept',
				text: 'Equivalent fractions: different numbers, same amount. $\\frac{1}{2} = \\frac{2}{4} = \\frac{3}{6} = \\frac{4}{8} = \\frac{5}{10}$.'
			},
			changes: ['~ bar 1/2 → 3/6', '+ slider'],
			metrics: { top: 3, bottom: 6, cut: 3 },
			interact: {
				kind: 'slider',
				controls: [{ key: 'cut', label: 'cut each part into', min: 1, max: 5, value: 3 }]
			},
			scene: { entities: recut(3) },
			live: (v) => {
				const n = Number(v.cut);
				return { scene: { entities: recut(n) }, metrics: { top: n, bottom: 2 * n, cut: n } };
			}
		},
		{
			short: 'Why × works',
			chapter: 'derive',
			title: 'Why top and bottom are multiplied by the same number',
			body: [
				'Take $\\frac{2}{3}$ and cut each part into 4. Every one of the 3 parts becomes 4 pieces, so the whole now has $3 \\times 4 = 12$ pieces. Every shaded part also becomes 4 pieces, so $2 \\times 4 = 8$ are shaded.',
				'Both numbers were multiplied by 4, but nothing was added or taken away. So <b>multiplying top and bottom by the same number keeps the amount the same</b>.'
			],
			callout: {
				kind: 'concept',
				text: '$\\frac{a}{b} = \\frac{a \\times n}{b \\times n}$ for any whole number $n$ (not 0).'
			},
			changes: ['~ bar 1/2 → 2/3 → 8/12', '+ panel'],
			metrics: { top: 8, bottom: 12, cut: 4 },
			scene: {
				entities: {
					before: bar(BX, 60, BW, 3, { h: 44, shaded: 2, tone: 'given', label: fr(2, 3) }),
					b: bar(BX, 160, BW, 12, { h: 44, shaded: 8, tone: 'given', label: fr(8, 12) }),
					calc: panel(
						180,
						250,
						440,
						[
							'parts in the whole: $3 \\times 4 = 12$',
							'shaded parts: $2 \\times 4 = 8$',
							'$\\frac{2}{3} = \\frac{2 \\times 4}{3 \\times 4} = \\frac{8}{12}$'
						],
						{ lineH: 40 }
					)
				}
			}
		},
		{
			short: 'Adding?',
			chapter: 'predict',
			title: 'Is two thirds the same as four fifths?',
			body: [
				'Rahul says: “If multiplying top and bottom by the same number works, adding the same number should work too. So $\\frac{2}{3} = \\frac{4}{5}$.”',
				'Is he right?'
			],
			callout: {
				kind: 'warn',
				text: 'Adding the same number to top and bottom changes the amount. Only multiplying (or dividing) both by the same number keeps it the same.'
			},
			changes: ['− panel', '+ two bars 2/3 and 4/5', '+ Rahul’s claim'],
			metrics: { top: '2 / 4', bottom: '3 / 5', cut: '?' },
			predict: {
				question: 'Is $\\frac{2}{3} = \\frac{4}{5}$?',
				choices: [
					{ text: 'No', correct: true },
					{
						text: 'Yes',
						hint: 'Look at the two bars. Do the shaded parts end in the same place?'
					}
				]
			},
			scene: {
				entities: {
					claim: text(400, 55, `Rahul: add 2 to top and bottom: $\\frac{2}{3} = \\frac{4}{5}$?`, {
						size: 20
					}),
					b: bar(BX, 150, BW, 3, { shaded: 2, tone: 'given', label: '?' }),
					b5: bar(BX, 270, BW, 5, { shaded: 4, tone: 'blue', label: '?' })
				}
			},
			live: ({ revealed }) => {
				if (!revealed) return {};
				const x23 = BX + (BW * 2) / 3;
				const x45 = BX + (BW * 4) / 5;
				return {
					scene: {
						entities: {
							claim: text(
								400,
								55,
								`Rahul: add 2 to top and bottom: $\\frac{2}{3} = \\frac{4}{5}$?`,
								{ size: 20 }
							),
							b: bar(BX, 150, BW, 3, { shaded: 2, tone: 'given', label: fr(2, 3) }),
							b5: bar(BX, 270, BW, 5, { shaded: 4, tone: 'blue', label: fr(4, 5) }),
							g1: segment(x23, 140, x23, 360, { dashed: true, tone: 'accent', width: 2 }),
							g2: segment(x45, 140, x45, 360, { dashed: true, tone: 'accent', width: 2 }),
							gap: interval(x23, x45, 385, { tone: 'error', label: 'gap' })
						}
					}
				};
			}
		},
		{
			short: 'Go backwards',
			chapter: 'explore',
			title: 'Merging pieces: simplifying',
			body: [
				'You can also run it backwards. In $\\frac{6}{8}$, glue the pieces together in pairs. Now the whole has $8 \\div 2 = 4$ parts and $6 \\div 2 = 3$ of them are shaded.',
				'So $\\frac{6}{8} = \\frac{3}{4}$. Making the numbers smaller like this is called <b>simplifying</b>. You may divide top and bottom by any number that divides both exactly: a <b>common factor</b>.'
			],
			changes: ['~ bar 2/3 and 4/5 → bar 6/8 merging to 3/4', '+ panel'],
			metrics: { top: 3, bottom: 4, cut: '÷2' },
			scene: {
				entities: {
					before: bar(BX, 80, BW, 8, { shaded: 6, tone: 'given', label: fr(6, 8) }),
					b: bar(BX, 200, BW, 4, { shaded: 3, tone: 'given', label: fr(3, 4) }),
					calc: panel(
						200,
						300,
						400,
						['$\\frac{6}{8} = \\frac{6 \\div 2}{8 \\div 2} = \\frac{3}{4}$'],
						{ lineH: 50, size: 20 }
					)
				}
			}
		},
		{
			short: 'Simplest form',
			chapter: 'technique',
			title: 'Use the HCF to simplify in one go',
			body: [
				'To get the simplest name in one step, divide by the <b>HCF</b> (highest common factor, also called GCD), the biggest number that divides both. For 12 and 18 the HCF is 6.',
				'$\\frac{12}{18} = \\frac{2}{3}$. Now 2 and 3 share no factor except 1, so you cannot simplify further. This is the fraction’s <b>simplest form</b> (or lowest terms).'
			],
			callout: {
				kind: 'tip',
				text: 'Dividing by a smaller common factor is fine too: $\\frac{12}{18} \\to \\frac{6}{9} \\to \\frac{2}{3}$. It only takes more steps.'
			},
			changes: ['~ bar 6/8 → 12/18 → 2/3', '~ panel shows HCF'],
			metrics: { top: 2, bottom: 3, cut: '÷6' },
			scene: {
				entities: {
					before: bar(40, 100, 400, 18, { shaded: 12, tone: 'given', label: fr(12, 18) }),
					b: bar(40, 240, 400, 3, { shaded: 2, tone: 'given', label: fr(2, 3) }),
					calc: panel(
						470,
						70,
						310,
						[
							'factors of 12: 1, 2, 3, 4, 6, 12',
							'factors of 18: 1, 2, 3, 6, 9, 18',
							'HCF = 6',
							'$\\frac{12 \\div 6}{18 \\div 6} = \\frac{2}{3}$'
						],
						{ lineH: 42, size: 16, highlight: 2 }
					)
				}
			}
		},
		{
			short: 'Same point',
			chapter: 'insight',
			title: 'Equivalent fractions share one point',
			body: [
				'Put the fractions on number lines. $\\frac{1}{2}$, $\\frac{2}{4}$, $\\frac{3}{6}$ and $\\frac{4}{8}$ all land on <b>exactly the same point</b>.',
				'That is what equivalent really means: one number, many names. The simplest form is the name with the smallest numbers.'
			],
			changes: ['− bar', '+ 4 aligned number lines with dots'],
			metrics: { top: 1, bottom: 2, cut: '?' },
			scene: { entities: lines() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Equivalent fractions are different names for the same amount.</li><li>Multiply or divide top and bottom by the same number: the amount stays the same.</li><li>Adding the same number to top and bottom changes the amount.</li><li>Divide top and bottom by the HCF to reach the simplest form.</li><li>Equivalent fractions sit at the same point on the number line.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: which fraction is bigger when the bottoms are different?'
			},
			metrics: { top: 1, bottom: 2, cut: '?' },
			scene: {
				entities: {
					...lines(),
					eq: text(400, 395, '$\\frac{1}{2} = \\frac{2}{4} = \\frac{3}{6} = \\frac{4}{8}$', {
						size: 28,
						tone: 'result'
					})
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Which fraction is equivalent to $\\frac{3}{4}$?',
			choices: [
				{ text: '$\\frac{4}{5}$' },
				{ text: '$\\frac{6}{8}$', correct: true },
				{ text: '$\\frac{5}{6}$' },
				{ text: '$\\frac{3}{8}$' }
			],
			explain:
				'Multiply top and bottom by 2: $\\frac{6}{8}$. Adding 1 to both (giving $\\frac{4}{5}$) changes the amount.'
		},
		{
			kind: 'number',
			question: 'Simplify fully: $\\frac{18}{24} = \\frac{3}{?}$. What is the missing number?',
			answer: 4,
			explain: 'The HCF of 18 and 24 is 6; dividing top and bottom by 6 gives $\\frac{3}{4}$.'
		}
	]
};

export default lesson;
