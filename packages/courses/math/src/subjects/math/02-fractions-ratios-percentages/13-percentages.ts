import type { Entity } from '@dfs/engine';
import { bar, counter, grid, group, interval, panel, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/02-fractions-ratios-percentages/13-percentages.md
 * The school is drawn from a `group` box and two roof `segment`s. The grid
 * `g` is the whole in every step, so it slides and resizes between steps.
 */

type Entities = Record<string, Entity>;

/** First `n` cells of a 10 × 10 grid, column by column (35 = 3 columns + 5). */
const byColumns = (n: number) =>
	Array.from({ length: n }, (_, i) => (i % 10) * 10 + Math.floor(i / 10));

/** The wrong idea shown faded on a card with a red cross. */
function wrongCard(x: number, y: number, w: number, label: string): Entities {
	return {
		wrongCard: group(x, y, w, 60, { style: 'box', tone: 'muted', dashed: true }),
		wrongText: text(x, y, label, { size: 22, tone: 'muted' }),
		wrongCross: segment(x - w / 2 + 20, y + 22, x + w / 2 - 20, y - 22, {
			tone: 'error',
			width: 3
		})
	};
}

/** The two grids of step 6, before and after the reveal. */
function swapScene(revealed: boolean): Entities {
	return {
		left: grid(100, 70, 10, 10, {
			cell: 20,
			shaded: revealed ? byColumns(50) : [],
			topLabel: revealed ? '100% = 80: 50% = 40' : '100% = 80'
		}),
		right: grid(500, 70, 10, 10, {
			cell: 20,
			shaded: revealed ? byColumns(80) : [],
			tone: 'blue',
			topLabel: revealed ? '100% = 50: 80% = 40' : '100% = 50'
		}),
		...(revealed
			? {
					calc: panel(
						130,
						310,
						540,
						[
							'50% of 80 = 80 ÷ 100 × 50',
							'80% of 50 = 50 ÷ 100 × 80',
							'both use the same numbers: 50 × 80 ÷ 100 = 40'
						],
						{ lineH: 32, size: 17, highlight: 2 }
					)
				}
			: { q: text(400, 360, 'Which is bigger?', { size: 28, tone: 'unknown' }) })
	};
}

const lesson: LessonInput = {
	id: 'percentages',
	title: 'Percentages on a 10 × 10 grid',
	summary:
		'Let a 10 × 10 grid stand for any whole, and percentages of money, people or marks become counting squares.',
	minutes: 10,
	level: 'beginner',
	version: 1,
	requires: ['fractions-decimals-percentages', 'decimal-operations'],
	metrics: [
		{ key: 'whole', label: 'Whole' },
		{ key: 'square', label: '1 square' },
		{ key: 'pct', label: 'Percent' },
		{ key: 'part', label: 'Part' }
	],
	goals: [
		{ text: 'Find a percentage of an amount using the grid', step: 3 },
		{ text: 'Build percentages from 10%, 5% and 1%', step: 5 },
		{ text: 'Write one amount as a percentage of another', step: 7 },
		{ text: 'Find the whole when you know a percentage of it', step: 8 }
	],
	steps: [
		{
			short: 'The question',
			chapter: 'problem',
			title: 'How many students walk?',
			body: [
				'A school has 400 students. 35% of them walk to school.',
				'How many students walk? Remember: 35% means 35 out of every 100.'
			],
			changes: ['+ school 400 students', '+ question'],
			metrics: { whole: 400, square: '?', pct: '35%', part: '?' },
			scene: {
				entities: {
					roofL: segment(285, 140, 400, 75, { width: 4 }),
					roofR: segment(400, 75, 515, 140, { width: 4 }),
					school: group(400, 205, 200, 130, { style: 'box', tone: 'ink' }),
					door: group(400, 245, 40, 50, { style: 'box', tone: 'muted', filled: true }),
					count: text(400, 180, '400 students', { size: 22 }),
					q: text(400, 345, '35% walk to school. How many? ?', { size: 28, tone: 'unknown' })
				}
			}
		},
		{
			short: 'The grid is the whole',
			chapter: 'explore',
			title: 'Let 100 squares stand for 400 students',
			body: [
				'Let the whole grid stand for all 400 students. That is 100%. There are 100 squares, so each square holds $400 \\div 100 = 4$ students.',
				'One square is <b>1% of 400</b>, which is 4.'
			],
			changes: ['+ 10 × 10 grid as 400 students', '+ zoom on one square'],
			metrics: { whole: 400, square: 4, pct: '?', part: '?' },
			scene: {
				entities: {
					g: grid(60, 100, 10, 10, {
						cell: 30,
						shaded: [9],
						tone: 'accent',
						topLabel: '100% = 400 students'
					}),
					guideA: segment(360, 100, 490, 120, { dashed: true, tone: 'muted', width: 1.5 }),
					guideB: segment(360, 130, 490, 260, { dashed: true, tone: 'muted', width: 1.5 }),
					zoom: group(560, 190, 140, 140, { style: 'box', tone: 'accent', filled: true }),
					st0: counter(530, 160, { r: 18, tone: 'blue' }),
					st1: counter(590, 160, { r: 18, tone: 'blue' }),
					st2: counter(530, 220, { r: 18, tone: 'blue' }),
					st3: counter(590, 220, { r: 18, tone: 'blue' }),
					tag: text(580, 320, '1 square = 1% = 4 students', { size: 22, tone: 'accent' })
				}
			}
		},
		{
			short: 'Shade 35',
			chapter: 'explore',
			title: '35 squares',
			body: [
				'35% means 35 squares. Each square is 4 students, so 35 squares are $35 \\times 4 = 140$ students.',
				'So <b>140 students</b> walk to school.'
			],
			changes: ['+ 35 squares shaded', '+ panel'],
			metrics: { whole: 400, square: 4, pct: '35%', part: 140 },
			scene: {
				entities: {
					g: grid(40, 100, 10, 10, {
						cell: 30,
						shaded: byColumns(35),
						topLabel: '100% = 400 students'
					}),
					count: text(580, 130, '35 squares × 4 = 140', { size: 26, tone: 'result' }),
					calc: panel(390, 210, 380, ['1% of 400 = 4', '35% of 400 = 35 × 4 = 140'], {
						highlight: 1
					})
				}
			}
		},
		{
			short: 'Why it works',
			chapter: 'derive',
			title: 'A percentage is a fraction of an amount',
			body: [
				'35% is the fraction $\\frac{35}{100}$. To find a fraction of an amount, divide by the bottom to get one part, then multiply by the top to take that many parts.',
				'$400 \\div 100 = 4$ is the value of one square, and $\\times 35$ counts the shaded squares. <b>The grid and the fraction method are the same thing</b>.'
			],
			callout: {
				kind: 'concept',
				text: '$p\\%$ of an amount = amount ÷ 100 × $p$.'
			},
			changes: ['+ panel lines linking to the grid'],
			metrics: { whole: 400, square: 4, pct: '35%', part: 140 },
			scene: {
				entities: {
					g: grid(40, 100, 10, 10, {
						cell: 30,
						shaded: byColumns(35),
						regions: [{ r0: 0, c0: 0, r1: 1, c1: 1, tone: 'accent' }],
						topLabel: '100% = 400 students'
					}),
					calc: panel(
						380,
						90,
						395,
						[
							'1% of 400 = 4',
							'35% of 400 = 35 × 4 = 140',
							'35% = $\\frac{35}{100}$',
							'$\\frac{35}{100}$ of 400 = 400 ÷ 100 × 35 = 140'
						],
						{ lineH: 44, size: 17, highlight: 3 }
					),
					link1: text(390, 330, '÷ 100 → 1 square (4 students)', {
						size: 18,
						tone: 'accent',
						anchor: 'start'
					}),
					link2: text(390, 375, '× 35 → the 35 shaded squares', {
						size: 18,
						tone: 'given',
						anchor: 'start'
					})
				}
			}
		},
		{
			short: 'Building blocks',
			chapter: 'technique',
			title: '10%, 5% and 1% make everything',
			body: [
				'Without a calculator, build any percentage from friendly pieces. 10% is one column: divide by 10, so 10% of \\$60 is \\$6. 5% is half of that: \\$3. 1% is one square: \\$0.60.',
				'17% = 10% + 5% + 1% + 1%, so 17% of \\$60 is $6 + 3 + 0.60 + 0.60 =$ <b>\\$10.20</b>.'
			],
			changes: ['~ grid whole → \\$60', '+ 10%, 5%, 1% pieces', '~ panel'],
			metrics: { whole: 60, square: '0.60', pct: '17%', part: '10.20' },
			scene: {
				entities: {
					g: grid(40, 100, 10, 10, {
						cell: 30,
						regions: [
							{ r0: 0, c0: 0, r1: 10, c1: 1, tone: 'given' },
							{ r0: 0, c0: 1, r1: 5, c1: 2, tone: 'blue' },
							{ r0: 5, c0: 1, r1: 7, c1: 2, tone: 'accent' }
						],
						topLabel: '100% = \\$60'
					}),
					p10: text(385, 110, '10% = \\$6 (one column)', { size: 20, anchor: 'start' }),
					p5: text(385, 155, '5% = \\$3 (half a column)', {
						size: 20,
						anchor: 'start',
						tone: 'blue'
					}),
					p1: text(385, 200, '1% = \\$0.60 (one square)', {
						size: 20,
						anchor: 'start',
						tone: 'accent'
					}),
					calc: panel(
						380,
						250,
						395,
						['17% = 10% + 5% + 1% + 1%', '= 6 + 3 + 0.60 + 0.60 = \\$10.20'],
						{ highlight: 1 }
					)
				}
			}
		},
		{
			short: 'Swap',
			chapter: 'predict',
			title: '50% of 80 or 80% of 50?',
			body: ['Which is bigger: 50% of 80, or 80% of 50? Choose before the squares shade.'],
			callout: {
				kind: 'tip',
				text: '$a\\%$ of $b$ = $b\\%$ of $a$. So 4% of 75 is the same as 75% of 4, which is 3.'
			},
			changes: ['~ two grids: wholes 80 and 50'],
			metrics: { whole: '80 / 50', square: '0.8 / 0.5', pct: '50% / 80%', part: '?' },
			predict: {
				question: 'Which is bigger?',
				choices: [
					{
						text: '50% of 80',
						hint: '50% of 80 is half of 80, which is 40. Now work out 80% of 50: 10% of 50 is 5, so 80% is 8 lots of 5.'
					},
					{
						text: '80% of 50',
						hint: '80% of 50 is 8 lots of 5, which is 40. Now work out 50% of 80: half of 80.'
					},
					{ text: 'They are equal', correct: true }
				]
			},
			scene: { entities: swapScene(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: swapScene(true) },
							metrics: { whole: '80 / 50', square: '0.8 / 0.5', pct: '50% / 80%', part: 40 }
						}
					: {}
		},
		{
			short: 'As a percentage',
			chapter: 'technique',
			title: '18 marks out of 24: what percent?',
			body: [
				'You scored 18 out of 24. As a fraction, that is $\\frac{18}{24}$, which simplifies to $\\frac{3}{4}$.',
				'Rename it in hundredths: $\\frac{3}{4} = \\frac{75}{100}$, so your score is <b>75%</b>. To write one amount as a percentage of another, make a fraction (part over whole), then turn it into hundredths.'
			],
			changes: ['− two grids', '+ bar of 24 morphing into a grid', '~ panel'],
			metrics: { whole: 24, square: 0.24, pct: '75%', part: 18 },
			scene: {
				entities: {
					marks: bar(60, 75, 680, 24, { h: 40, shaded: 18, label: '18 out of 24' }),
					g: grid(60, 160, 10, 10, { cell: 25, shaded: byColumns(75), topLabel: '75 out of 100' }),
					calc: panel(
						400,
						180,
						370,
						[
							'$\\frac{18}{24}$',
							'HCF 6 → $\\frac{3}{4}$',
							'$\\frac{3}{4} = \\frac{75}{100} = 75\\%$'
						],
						{ lineH: 48, highlight: 2 }
					)
				}
			}
		},
		{
			short: 'Find the whole',
			chapter: 'technique',
			title: '30% of a number is 12',
			body: [
				'Sometimes you know the part and the percentage, and you need the whole. “30% of a number is 12. What is the number?”',
				'Split a bar into ten 10% pieces. Three pieces are 12, so one piece is $12 \\div 3 = 4$. Ten pieces are $4 \\times 10 = 40$. The whole is <b>40</b>. Check: 30% of 40 is 12. ✓'
			],
			callout: {
				kind: 'warn',
				text: 'Here 12 is the part, not the whole. Don’t work out 30% of 12. The whole must be bigger than 12.'
			},
			changes: ['− grid', '+ bar of ten 10% parts', '+ wrong card'],
			metrics: { whole: 40, square: 0.4, pct: '30%', part: 12 },
			scene: {
				entities: {
					brace: interval(100, 280, 140, { style: 'brace', label: '30% = 12' }),
					...Object.fromEntries(
						Array.from({ length: 10 }, (_, i) => [
							`pc${i}`,
							text(130 + i * 60, 150, '10%', { size: 15, tone: 'muted' })
						])
					),
					whole: bar(100, 170, 600, 10, {
						h: 56,
						shaded: 3,
						partLabels: Array<string>(10).fill('4')
					}),
					total: text(400, 265, '100% = 40', { size: 28, tone: 'result' }),
					...wrongCard(400, 360, 280, '30% of 12 = 3.6')
				}
			}
		},
		{
			short: 'More than 100%',
			chapter: 'insight',
			title: '150% is more than the whole',
			body: [
				'100% is the whole. So what is 150%? It is the whole plus half of another whole.',
				'150% of 40 is $40 + 20 = 60$. Percentages above 100% are common: “sales are 150% of last year’s” means sales grew to one and a half times as much.'
			],
			callout: {
				kind: 'concept',
				text: '100% = the whole amount. 200% = double. 150% = one and a half times.'
			},
			changes: ['− bar', '+ two grids showing 150%'],
			metrics: { whole: 40, square: 0.4, pct: '150%', part: 60 },
			scene: {
				entities: {
					g: grid(110, 70, 10, 10, { cell: 24, shaded: 100, topLabel: '100% = 40' }),
					g2: grid(450, 70, 10, 10, { cell: 24, shaded: byColumns(50), topLabel: '100% = 40' }),
					l1: text(230, 335, '100% = 40', { size: 20 }),
					l2: text(570, 335, '50% = 20', { size: 20 }),
					sum: text(400, 395, '150% of 40 = 40 + 20 = 60', { size: 28, tone: 'result' })
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>The grid is the whole: 100 squares = 100%. One square = 1% = whole ÷ 100.</li><li>$p\\%$ of an amount = amount ÷ 100 × $p$.</li><li>Build percentages from 10%, 5% and 1%.</li><li>One amount as a percentage of another: part ÷ whole, then into hundredths.</li><li>From a part back to the whole: find 1% (or 10%), then scale up to 100%.</li><li>Over 100% means more than the whole.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: discounts, profit and loss, and percentage change.'
			},
			metrics: { whole: 400, square: 4, pct: '35%', part: 140 },
			scene: {
				entities: {
					g: grid(270, 70, 10, 10, {
						cell: 26,
						shaded: byColumns(35),
						topLabel: '100% = 400 students'
					}),
					sum: text(400, 380, '35% of 400 = 140', { size: 28, tone: 'result' })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question: 'What is 15% of ₹240?',
			answer: 36,
			unit: '₹',
			explain: '10% is 24 and 5% is 12, so 15% is $24 + 12 = 36$.'
		},
		{
			kind: 'number',
			question: 'Ananya scores 42 marks out of 60. What percentage is that?',
			answer: 70,
			unit: '%',
			explain: '$\\frac{42}{60} = \\frac{7}{10} = \\frac{70}{100} = 70\\%$.'
		},
		{
			kind: 'choice',
			question: 'A plant grows to 150% of its old height. Its new height is…',
			choices: [
				{ text: 'half its old height' },
				{ text: '150 cm more than before' },
				{ text: 'one and a half times its old height', correct: true }
			],
			explain: '100% is the old height, so 150% is the whole height plus half of it again.'
		}
	]
};

export default lesson;
