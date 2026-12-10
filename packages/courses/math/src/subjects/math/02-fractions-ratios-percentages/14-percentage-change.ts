import type { Entity } from '@dfs/engine';
import { bar, group, interval, machine, panel, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/02-fractions-ratios-percentages/14-percentage-change.md
 * Bars are drawn to scale (₹800 = 600 units wide). The jacket, price tags,
 * cricket bat and shoe tag are built from `group` boxes, `segment`s and `text`.
 */

type Entities = Record<string, Entity>;

/** A price tag: a box with text inside. */
function tag(id: string, x: number, y: number, w: number, label: string, tone = 'ink'): Entities {
	return {
		[`${id}Box`]: group(x, y, w, 56, { style: 'box', tone: tone === 'ink' ? 'muted' : 'unknown' }),
		[`${id}Text`]: text(x, y, label, { size: 22, tone: tone === 'ink' ? 'ink' : 'unknown' })
	};
}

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

/** The ₹800 bar: four 25% parts, 600 units wide. */
const whole800 = (y: number, faded = false) =>
	bar(100, y, 600, 4, {
		h: 40,
		shaded: faded ? 0 : 4,
		tone: 'muted',
		label: faded ? '₹800' : '100% = ₹800'
	});

/** The ₹800 bar split: 3 parts kept, 1 part cut off. */
function discount(sale: string, cutLabel: string): Entities {
	return {
		whole: whole800(70),
		price: bar(100, 170, 450, 3, {
			h: 48,
			shaded: 3,
			partLabels: ['₹200', '₹200', '₹200'],
			label: sale === '' ? undefined : '75%',
			below: 'sale price ₹600'
		}),
		cut: bar(590, 170, 150, 1, {
			h: 48,
			shaded: 1,
			tone: 'error',
			partLabels: ['₹200'],
			label: cutLabel,
			below: 'discount ₹200'
		})
	};
}

/** Step 4: raise ₹600 by 25%, before and after the reveal. */
function raiseScene(revealed: boolean): Entities {
	return {
		whole: whole800(90, true),
		base: bar(100, 200, 450, 4, {
			h: 48,
			shaded: 4,
			partLabels: revealed ? ['₹150', '₹150', '₹150', '₹150'] : undefined,
			label: '100% = ₹600'
		}),
		extra: bar(550, 200, 112.5, 1, {
			h: 48,
			shaded: 1,
			tone: 'accent',
			partLabels: [revealed ? '₹150' : '?'],
			label: '+25%'
		}),
		...(revealed
			? {
					edge: segment(700, 110, 700, 300, { dashed: true, tone: 'muted', width: 1.5 }),
					gap: segment(662.5, 290, 700, 290, { arrow: 'both', tone: 'error', width: 2 }),
					gapLabel: text(681, 320, '₹50 short', { size: 18, tone: 'error' }),
					total: text(330, 320, 'new price ₹750', { size: 28, tone: 'result' })
				}
			: { q: text(330, 320, '₹600 + 25% = ?', { size: 28, tone: 'unknown' }) })
	};
}

/** Step 8: the reverse-percentage bar, before and after the reveal. */
function reverseScene(revealed: boolean): Entities {
	return {
		...tag('sale', 400, 60, 320, 'sale price ₹480 (20% off)'),
		brace: interval(100, 580, 190, { style: 'brace', label: '80% = ₹480' }),
		shoes: bar(100, 200, 600, 5, {
			h: 56,
			shaded: 4,
			partLabels: Array<string>(5).fill(revealed ? '₹120' : '20%'),
			below: revealed ? 'original = 5 × ₹120 = ₹600' : 'original = ?'
		})
	};
}

const lesson: LessonInput = {
	id: 'percentage-change',
	title: 'Discounts, profit & loss, % increase/decrease',
	summary:
		'A price drops 25% and then rises 25%. Why isn’t it back where it started? The answer is always “a percentage of what?”',
	minutes: 10,
	level: 'beginner',
	version: 1,
	requires: ['percentages'],
	metrics: [
		{ key: 'original', label: 'Original' },
		{ key: 'change', label: 'Change' },
		{ key: 'newValue', label: 'New' },
		{ key: 'multiplier', label: 'Multiplier' }
	],
	goals: [
		{ text: 'Increase or decrease an amount by a percentage', step: 2 },
		{ text: 'Use a multiplier: 25% off means × 0.75', step: 3 },
		{ text: 'Find a percentage change, always using the original as the base', step: 5 },
		{ text: 'Work profit and loss percentages, and reverse a percentage change', step: 9 }
	],
	steps: [
		{
			short: 'The question',
			chapter: 'problem',
			title: 'Down 25%, up 25%: back to the start?',
			body: [
				'A jacket costs ₹800. In a sale, its price drops by 25%. After the sale, the shop raises the new price by 25%.',
				'Is the jacket back to ₹800? Keep your guess; we will test it.'
			],
			changes: ['+ jacket ₹800', '+ two change arrows', '+ question'],
			metrics: { original: 800, change: '?', newValue: '?', multiplier: '?' },
			interact: {
				kind: 'toggle',
				key: 'money',
				label: 'Price',
				value: 'inr',
				options: [
					{ value: 'inr', label: '₹800' },
					{ value: 'usd', label: '\\$80' }
				]
			},
			scene: { entities: {} },
			live: (v) => {
				const usd = String(v.money) === 'usd';
				const start = usd ? '\\$80' : '₹800';
				return {
					scene: {
						entities: {
							sleeveL: segment(358, 75, 318, 160, { width: 12, tone: 'blue' }),
							sleeveR: segment(442, 75, 482, 160, { width: 12, tone: 'blue' }),
							jacket: group(400, 120, 90, 110, { style: 'box', tone: 'blue', filled: true }),
							zip: segment(400, 68, 400, 172, { width: 2, tone: 'blue' }),
							...tag('t0', 130, 280, 150, start),
							a1: segment(215, 280, 325, 280, { arrow: 'end', label: '−25%', tone: 'error' }),
							...tag('t1', 400, 280, 130, 'sale'),
							a2: segment(475, 280, 585, 280, { arrow: 'end', label: '+25%', tone: 'result' }),
							...tag('t2', 670, 280, 150, usd ? '\\$ ?' : '₹ ?', 'unknown'),
							q: text(400, 380, `back to ${start}?`, { size: 26, tone: 'unknown' })
						}
					},
					metrics: { original: usd ? 80 : 800, change: '?', newValue: '?', multiplier: '?' }
				};
			}
		},
		{
			short: 'A discount',
			chapter: 'explore',
			title: '25% off ₹800',
			body: [
				'A <b>discount</b> is an amount taken off a price. 25% of ₹800 is $800 \\div 4 = 200$, so the discount is ₹200.',
				'The <b>sale price</b> is $800 - 200 =$ <b>₹600</b>.'
			],
			changes: ['+ bar of ₹800', '~ 25% part removed'],
			metrics: { original: 800, change: -200, newValue: 600, multiplier: '?' },
			scene: { entities: discount('', '25%') }
		},
		{
			short: 'One step',
			chapter: 'derive',
			title: 'The multiplier',
			body: [
				'What’s left after taking 25% away? <b>75%</b> of the original. So you can find the sale price in one step: $0.75 \\times 800 = 600$. The number 0.75 is called the <b>multiplier</b>.',
				'An increase works the same way. Increasing by 25% leaves 100% and adds 25%: you get 125% of the original, so the multiplier is 1.25.'
			],
			callout: {
				kind: 'concept',
				text: 'Decrease by $p\\%$: multiply by $(100 - p)\\%$. Increase by $p\\%$: multiply by $(100 + p)\\%$.'
			},
			changes: ['~ remaining parts labelled 75%', '+ panel'],
			metrics: { original: 800, change: -200, newValue: 600, multiplier: 0.75 },
			scene: {
				entities: {
					...discount('75%', '25%'),
					calc: panel(
						100,
						280,
						600,
						[
							'100% − 25% = 75%',
							'new price = 75% of 800 = 0.75 × 800 = 600',
							'increase by 25%: 100% + 25% = 125% → × 1.25'
						],
						{ highlight: 1 }
					)
				}
			}
		},
		{
			short: 'Back up',
			chapter: 'predict',
			title: 'Raise ₹600 by 25%',
			body: ['Now the shop raises the sale price, ₹600, by 25%. What is the new price?'],
			callout: {
				kind: 'warn',
				text: 'Every percentage is a percentage <b>of something</b>. The 25% off was of ₹800; the 25% rise was of ₹600. Different bases give different amounts.'
			},
			changes: ['~ new bar of ₹600 under the faded ₹800 bar'],
			metrics: { original: 600, change: '?', newValue: '?', multiplier: 1.25 },
			predict: {
				question: '₹600 + 25% = ?',
				choices: [
					{ text: '₹750', correct: true },
					{ text: '₹800', hint: '25% of what? This time the 25% is of ₹600, not ₹800.' },
					{ text: '₹775', hint: '25% of 600 is 600 ÷ 4. Work that out first.' }
				]
			},
			scene: { entities: raiseScene(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: raiseScene(true) },
							metrics: { original: 600, change: 150, newValue: 750, multiplier: 1.25 }
						}
					: {}
		},
		{
			short: 'Percentage change',
			chapter: 'technique',
			title: 'Same change, different percentages',
			body: [
				'To find a percentage change, compare the change with the <b>original</b> amount: change ÷ original × 100%.',
				'A price goes from \\$40 to \\$50: the change is \\$10, and $\\frac{10}{40} = 25\\%$. A price goes from \\$50 to \\$40: still a \\$10 change, but $\\frac{10}{50} = 20\\%$. <b>The base is always the amount you started from.</b>'
			],
			callout: {
				kind: 'concept',
				text: 'Percentage change = $\\frac{\\text{change}}{\\text{original}} \\times 100\\%$.'
			},
			changes: ['− jacket bars', '+ two dollar bars', '~ panel'],
			metrics: { original: 40, change: '+10', newValue: 50, multiplier: 1.25 },
			scene: {
				entities: {
					up: bar(100, 80, 400, 4, { h: 44, shaded: 4, label: '\\$40 → \\$50' }),
					upExtra: bar(500, 80, 100, 1, {
						h: 44,
						shaded: 1,
						tone: 'accent',
						partLabels: ['+\\$10']
					}),
					down: bar(100, 190, 500, 5, {
						h: 44,
						shaded: 4,
						label: '\\$50 → \\$40',
						partLabels: ['', '', '', '', '−\\$10']
					}),
					calc: panel(
						100,
						250,
						600,
						[
							'change ÷ original × 100%',
							'$\\frac{10}{40} \\times 100\\% = 25\\%$ increase',
							'$\\frac{10}{50} \\times 100\\% = 20\\%$ decrease'
						],
						{ lineH: 36 }
					)
				}
			}
		},
		{
			short: 'Profit and loss',
			chapter: 'explore',
			title: 'A shopkeeper’s profit',
			body: [
				'A shopkeeper buys a cricket bat for ₹400. That is the <b>cost price</b> (CP). She sells it for ₹500, the <b>selling price</b> (SP). Her <b>profit</b> is the extra: ₹100.',
				'Profit percentage uses the cost price as the base, because that is the original: $\\frac{100}{400} = 25\\%$. If she had sold it for less than ₹400, the difference would be a <b>loss</b>, found the same way.'
			],
			callout: {
				kind: 'tip',
				text: 'Profit % and loss % are percentage changes from the cost price.'
			},
			changes: ['− dollar bars', '+ cricket bat with CP and SP', '~ panel'],
			metrics: { original: 400, change: '+100', newValue: 500, multiplier: 1.25 },
			scene: {
				entities: {
					blade: segment(70, 90, 210, 90, { width: 22, tone: 'accent' }),
					handle: segment(210, 90, 280, 90, { width: 8 }),
					...tag('cp', 440, 90, 220, 'cost price ₹400'),
					...tag('sp', 670, 90, 210, 'selling price ₹500'),
					cost: bar(100, 200, 480, 4, { h: 48, shaded: 4, label: 'cost price ₹400 = 100%' }),
					profit: bar(580, 200, 120, 1, {
						h: 48,
						shaded: 1,
						tone: 'accent',
						partLabels: ['profit'],
						label: '₹100'
					}),
					calc: panel(
						100,
						290,
						600,
						['profit = 500 − 400 = ₹100', 'profit % = $\\frac{100}{400} \\times 100\\% = 25\\%$'],
						{ lineH: 44, highlight: 1 }
					)
				}
			}
		},
		{
			short: 'Going backwards',
			chapter: 'explore',
			title: 'After 20% off it costs ₹480. What was the original?',
			body: [
				'Now the reverse. A pair of shoes is 20% off and costs ₹480. What was the original price?',
				'A common answer is to add 20% of ₹480: $480 + 96 = 576$. But the 20% was taken off the <b>original</b> price, not off ₹480. Which part of the bar is ₹480?'
			],
			changes: ['− bat', '+ shoes ₹480', '+ bar with unknown original', '+ wrong card'],
			metrics: { original: '?', change: '?', newValue: 480, multiplier: 0.8 },
			scene: {
				entities: {
					...tag('sale', 400, 60, 320, 'sale price ₹480 (20% off)'),
					shoes: bar(100, 180, 600, 5, {
						h: 56,
						shaded: 4,
						partLabels: ['', '', '', '', '20% off'],
						label: 'original = ?'
					}),
					...wrongCard(400, 340, 340, '480 + 20% of 480 = 576?')
				}
			}
		},
		{
			short: 'Reverse',
			chapter: 'predict',
			title: 'Which is the original price?',
			body: [
				'After taking 20% off, 80% of the original is left, and that is ₹480. Choose the original price.'
			],
			callout: {
				kind: 'warn',
				text: 'In a reverse percentage, the amount you know is <b>not</b> 100%. Find what percentage it is first (here 80%), then work back to 100%.'
			},
			changes: ['~ bar split into five 20% parts, 4 bracketed as ₹480'],
			metrics: { original: '?', change: '?', newValue: 480, multiplier: 0.8 },
			predict: {
				question: 'Original price = ?',
				choices: [
					{ text: '₹600', correct: true },
					{
						text: '₹576',
						hint: 'That adds 20% of ₹480. But ₹480 is not the 100%. Check: 20% off ₹576 is ₹460.80, not ₹480.'
					},
					{ text: '₹500', hint: '4 parts are ₹480, so 1 part is ₹120. How much are 5 parts?' }
				]
			},
			scene: { entities: reverseScene(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: reverseScene(true) },
							metrics: { original: 600, change: -120, newValue: 480, multiplier: 0.8 }
						}
					: {}
		},
		{
			short: 'Use the multiplier',
			chapter: 'derive',
			title: 'Undo the multiplier by dividing',
			body: [
				'The sale price came from original × 0.8. To go back, <b>divide by the multiplier</b>: $480 \\div 0.8 = 600$. Check: 20% of 600 is 120, and $600 - 120 = 480$. ✓',
				'It works for increases too. A price including 10% tax is \\$66. The original × 1.1 = 66, so the original is $66 \\div 1.1 =$ \\$60.'
			],
			callout: {
				kind: 'concept',
				text: 'Original = new amount ÷ multiplier.'
			},
			changes: ['+ machine forward and backward', '~ panel'],
			metrics: { original: 600, change: -120, newValue: 480, multiplier: 0.8 },
			scene: {
				entities: {
					fwd: machine(320, 80, '$\\times 0.8$', {
						w: 120,
						h: 60,
						input: 'original',
						output: '480'
					}),
					back: machine(320, 180, '$\\div 0.8$', {
						w: 120,
						h: 60,
						input: '600',
						output: '480',
						reverse: true,
						tone: 'result'
					}),
					calc: panel(
						20,
						250,
						360,
						['original × 0.8 = 480', 'original = 480 ÷ 0.8 = 600', 'check: 0.8 × 600 = 480 ✓'],
						{ highlight: 1 }
					),
					tax: panel(
						395,
						250,
						385,
						['price with 10% tax: \\$66', 'original × 1.1 = 66 → 66 ÷ 1.1 = \\$60'],
						{ size: 16 }
					)
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Always ask: a percentage <b>of what</b>?</li><li>Decrease by $p\\%$: × $(100 - p)\\%$. Increase by $p\\%$: × $(100 + p)\\%$.</li><li>Percentage change = change ÷ original × 100%.</li><li>Profit % and loss % use the cost price as the base.</li><li>Reverse: original = new amount ÷ multiplier.</li><li>−25% then +25% does not return to the start.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Later: money in a bank that grows by a percentage every year.'
			},
			metrics: { original: 800, change: -50, newValue: 750, multiplier: 0.9375 },
			scene: {
				entities: {
					whole: whole800(70, true),
					base: bar(100, 150, 450, 4, { h: 40, shaded: 4, label: '₹600 after −25%' }),
					after: bar(100, 235, 562.5, 5, {
						h: 40,
						shaded: 5,
						tone: 'accent',
						label: '₹750 after +25%'
					}),
					m: machine(400, 365, '× or ÷ multiplier', {
						w: 280,
						h: 70,
						input: 'original',
						output: 'new'
					})
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'A phone costs ₹12,000. In a sale it has 15% off. What is the sale price in rupees?',
			answer: 10200,
			unit: '₹',
			explain: 'The multiplier is 85%: $12{,}000 \\times 0.85 = 10{,}200$.'
		},
		{
			kind: 'choice',
			question:
				'A shopkeeper buys a fan for ₹400 and sells it for ₹500. What is the profit percentage?',
			choices: [{ text: '20%' }, { text: '25%', correct: true }, { text: '100%' }],
			explain:
				'Profit % uses the cost price: $\\frac{100}{400} \\times 100\\% = 25\\%$. 20% comes from wrongly dividing by 500.'
		}
	]
};

export default lesson;
