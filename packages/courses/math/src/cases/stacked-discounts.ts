import type { Entity } from '@dfs/engine';
import { bar, card, circle, counter, panel, polygon, segment, text } from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Storyboard: curriculum/cases/stacked-discounts.md
 * Trainers at ₹2,000. Bars use one scale where it matters: ₹2,000 = 600
 * units (steps 2, 3, 5, 6). The trainers (shoe) and price tag (tag*) keep
 * their ids so they slide between steps 1, 2 and 7.
 */

type Entities = Record<string, Entity>;

const PRICE = 2000;

/** ₹ with Indian digit grouping (1,440; 5,00,000). */
function inr(n: number): string {
	const s = String(Math.round(n));
	if (s.length <= 3) return `₹${s}`;
	const head = s.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ',');
	return `₹${head},${s.slice(-3)}`;
}

/** A hanging price tag: point on the left with a hole, text in the middle. */
function tag(
	id: string,
	x: number,
	y: number,
	w: number,
	value: string,
	o: { tone?: 'given' | 'result' | 'unknown' | 'muted'; size?: number; alpha?: number } = {}
): Entities {
	const h = 50;
	const tone = o.tone ?? 'given';
	return {
		[`${id}Shape`]: polygon(
			[x, y, x + 22, y - h / 2, x + w, y - h / 2, x + w, y + h / 2, x + 22, y + h / 2],
			{
				tone,
				fill: 0.25,
				width: 2,
				alpha: o.alpha ?? 1
			}
		),
		[`${id}Hole`]: circle(x + 14, y, 4, { tone: 'ink', alpha: o.alpha ?? 1 }),
		[`${id}Text`]: text(x + 22 + (w - 22) / 2, y, value, {
			size: o.size ?? 22,
			tone: tone === 'muted' ? 'muted' : 'ink',
			alpha: o.alpha ?? 1
		})
	};
}

/** The trainers, at a size and place. */
const shoe = (x: number, y: number, r: number): Entities => ({
	shoe: counter(x, y, { style: 'shoe', r, tone: 'blue' })
});

const SCALE = 600 / PRICE;

/** One row: what is kept (green) and what this discount cut (red), with labels. */
function row(id: string, y: number, title: string, kept: number, cut: number): Entities {
	const x = 80;
	const wk = kept * SCALE;
	const wc = cut * SCALE;
	return {
		[`${id}T`]: text(x, y - 16, title, { size: 16, anchor: 'start', bold: false, tone: 'muted' }),
		[`${id}K`]: bar(x, y, Math.max(wk, 0.01), 1, { h: 44, shaded: 1, tone: 'result' }),
		[`${id}C`]: bar(x + wk, y, Math.max(wc, 0.01), 1, {
			h: 44,
			shaded: 1,
			tone: 'error',
			alpha: cut > 0 ? 0.6 : 0
		}),
		[`${id}P`]: text(x + wk + wc + 12, y + 22, inr(kept), { size: 20, anchor: 'start' })
	};
}

/** Two discounts a% then b%: the three rows and the comparison line. */
function sale(a: number, b: number, once = false) {
	const p1 = PRICE * (1 - a / 100);
	const p2 = p1 * (1 - b / 100);
	const real = Math.round((1 - p2 / PRICE) * 1000) / 10;
	const entities: Entities = {
		...row('r0', 70, 'start', PRICE, 0),
		...(once
			? row('r1', 170, `after ${a}% off`, p1, PRICE - p1)
			: row('r1', 170, `after ${a}% off ${inr(PRICE)}`, p1, PRICE - p1)),
		...(once ? {} : row('r2', 270, `after ${b}% off ${inr(p1)}`, p2, p1 - p2)),
		sum: text(80, 370, once ? `one cut of ${a}%` : `added together: ${a}% + ${b}% = ${a + b}%`, {
			size: 20,
			anchor: 'start',
			tone: 'muted'
		}),
		real: text(80, 410, `real discount: ${real}%`, { size: 22, anchor: 'start', tone: 'result' })
	};
	return {
		entities,
		metrics: { price: inr(once ? p1 : p2), saved: inr(PRICE - (once ? p1 : p2)), pct: `${real}%` }
	};
}

const ORDERS: Record<string, [number, number, boolean]> = {
	'20-10': [20, 10, false],
	'10-20': [10, 20, false],
	'30': [30, 0, true]
};

const shoeAndTag = (): Entities => ({
	...shoe(90, 70, 36),
	...tag('tag', 140, 70, 110, '₹2,000', { size: 20 })
});

const caseStudy: CaseStudyInput = {
	category: 'money',
	uses: ['percentages', 'percentage-change'],
	lesson: {
		id: 'stacked-discounts',
		title: '20% off, then 10% more: is it 30%?',
		summary:
			'A shop takes 20% off, then 10% more at the till. Find out why that is not 30% off, and what it really is.',
		level: 'beginner',
		minutes: 6,
		version: 1,
		metrics: [
			{ key: 'price', label: 'You pay' },
			{ key: 'saved', label: 'Saved' },
			{ key: 'pct', label: 'Total off' }
		],
		steps: [
			{
				short: 'Two discounts',
				chapter: 'problem',
				title: '20% off, then 10% more',
				body: [
					'A pair of trainers costs ₹2,000. The shop has a sale: <b>20% off</b>. Then, at the till, you get an <b>extra 10% off</b>.',
					"20 + 10 = 30. So is it 30% off? Let's work out what you really pay."
				],
				changes: ['+ trainers', '+ price tag ₹2,000', '+ two sale stickers', '+ "you pay ₹ ?"'],
				metrics: { price: '?', saved: '?', pct: '?' },
				scene: {
					entities: {
						shelf: segment(50, 335, 360, 335, { tone: 'muted', width: 4 }),
						...shoe(170, 265, 70),
						...tag('tag', 260, 160, 140, '₹2,000', { size: 24 }),
						s1: card(560, 90, '20% off', { w: 170, h: 56, tone: 'accent', size: 24 }),
						s2: card(580, 180, 'extra 10% off at the till', {
							w: 250,
							h: 60,
							tone: 'accent',
							size: 18
						}),
						q1: text(580, 290, 'you pay ₹ ?', { size: 30, tone: 'unknown' }),
						q2: text(580, 345, 'total off = ? %', { size: 24, tone: 'unknown' })
					}
				}
			},
			{
				short: 'First discount',
				chapter: 'explore',
				title: 'Take off 20%',
				body: [
					'<b>Per cent</b> means "out of 100". So 20% means 20 out of every 100. Cut the price into 10 equal parts of ₹200: each part is 10% of the price.',
					'20% is 2 parts, which is ₹400. Take them off and the price is <b>₹1,600</b>.'
				],
				changes: ['~ trainers move up', '+ bar of ₹2,000 in 10 parts', '~ 2 parts shaded: −₹400'],
				metrics: { price: '₹1,600', saved: '₹400', pct: '20%' },
				scene: {
					entities: {
						...shoeAndTag(),
						full: bar(100, 210, 600, 10, {
							h: 60,
							partLabels: Array<string>(10).fill('₹200'),
							shaded: [8, 9],
							tone: 'error',
							label: '₹2,000 = 100%'
						}),
						cutL: text(640, 300, '20% = ₹400 off', { size: 18, tone: 'error' }),
						pay: text(400, 370, 'you pay ₹1,600', { size: 28, tone: 'result' })
					}
				}
			},
			{
				short: 'Second discount',
				chapter: 'predict',
				title: 'Now 10% off ₹1,600',
				body: ['At the till, the extra 10% comes off. What do you pay now?'],
				revealBody: [
					'10% of ₹1,600 is ₹1,600 ÷ 10 = ₹160. So you pay ₹1,600 − ₹160 = <b>₹1,440</b>.',
					'The second 10% was taken from a <b>smaller</b> price. So it saved only ₹160, not ₹200.'
				],
				callout: {
					kind: 'warn',
					text: 'Every percentage is a percentage of something. The 20% was of ₹2,000. The extra 10% was of ₹1,600, the price at the till.'
				},
				changes: [
					'~ ₹2,000 bar fades',
					'+ ₹1,600 bar in 10 parts',
					'~ (after the reveal) one part of ₹160 shaded'
				],
				metrics: { price: '?', saved: '?', pct: '?' },
				predict: {
					question: 'You pay…',
					choices: [
						{ text: '₹1,440', correct: true },
						{
							text: '₹1,400',
							hint: 'That takes 10% of ₹2,000. But the till only sees the sale price, ₹1,600.'
						},
						{ text: '₹1,500', hint: '10% of ₹1,600 is ₹1,600 ÷ 10. Is that ₹100?' }
					]
				},
				scene: { entities: {} },
				live: ({ revealed }) => ({
					scene: {
						entities: {
							full: bar(100, 140, 600, 10, {
								h: 50,
								partLabels: Array<string>(10).fill('₹200'),
								shaded: [8, 9],
								tone: 'error',
								label: '₹2,000 = 100%',
								alpha: 0.35
							}),
							sale: bar(100, 290, 480, 10, {
								h: 50,
								partLabels: Array<string>(10).fill(revealed ? '₹160' : '?'),
								shaded: revealed ? [9] : [],
								tone: 'error',
								label: '₹1,600 = 100%'
							}),
							...(revealed
								? {
										cutL: text(556, 365, '10% = ₹160 off', { size: 18, tone: 'error' }),
										pay: text(600, 315, 'you pay ₹1,440', {
											size: 22,
											tone: 'result',
											anchor: 'start'
										})
									}
								: {
										pay: text(600, 315, 'you pay ₹ ?', {
											size: 22,
											tone: 'unknown',
											anchor: 'start'
										})
									})
						}
					},
					metrics: revealed
						? { price: '₹1,440', saved: '₹560', pct: '?' }
						: { price: '?', saved: '?', pct: '?' }
				})
			},
			{
				short: 'The real discount',
				chapter: 'derive',
				title: '₹560 off ₹2,000 is 28%',
				body: [
					'In all, you saved ₹400 + ₹160 = ₹560. As a part of the first price, that is $560 \\div 2000 = 0.28$, which is <b>28%</b>.',
					'There is a quicker way. 20% off leaves 80%, so multiply by 0.8. 10% off leaves 90%, so multiply by 0.9. Together, $0.8 \\times 0.9 = 0.72$. You pay 72% of the price, so the discount is 28%.'
				],
				callout: {
					kind: 'concept',
					text: 'Discounts one after another multiply. They do not add.'
				},
				changes: ['− the two bars', '+ one bar split into ₹1,440, ₹400 and ₹160', '+ panel'],
				metrics: { price: '₹1,440', saved: '₹560', pct: '28%' },
				scene: {
					entities: {
						full: bar(60, 120, 680, 3, {
							h: 60,
							widths: [1440, 400, 160],
							partLabels: ['you pay ₹1,440', '₹400', '₹160'],
							shaded: [1, 2],
							tone: 'error',
							label: '₹2,000'
						}),
						cutL: text(645, 205, '28% off', { size: 20, tone: 'error' }),
						calc: panel(190, 250, 420, [
							'saved = 400 + 160 = ₹560',
							'$560 \\div 2000 = 0.28 = 28\\%$',
							'$0.8 \\times 0.9 = 0.72$',
							'you pay 72%, so 28% off'
						])
					}
				}
			},
			{
				short: 'Any two sales',
				chapter: 'explore',
				title: 'Make your own sale',
				body: [
					'Move the two sliders to make your own sale. Watch the final price, and compare the real discount with the two percentages added together.',
					'Try 50% off and then another 50% off. Is it free?'
				],
				callout: {
					kind: 'insight',
					text: '50% off, then 50% off, leaves $0.5 \\times 0.5 = 0.25$ of the price. That is 75% off, not 100%.'
				},
				changes: ['− panel', '+ three bars that follow the sliders'],
				metrics: { price: '₹1,440', saved: '₹560', pct: '28%' },
				interact: {
					kind: 'slider',
					controls: [
						{ key: 'a', label: 'first discount (%)', min: 0, max: 50, step: 5, value: 20 },
						{ key: 'b', label: 'second discount (%)', min: 0, max: 50, step: 5, value: 10 }
					]
				},
				scene: { entities: sale(20, 10).entities },
				live: (vars) => {
					const s = sale(Number(vars.a ?? 20), Number(vars.b ?? 10));
					return { scene: { entities: s.entities }, metrics: s.metrics };
				}
			},
			{
				short: 'Order',
				chapter: 'explore',
				title: 'Does the order matter?',
				body: [
					'What if the shop took 10% off first, and then 20%? Switch between the choices and compare.',
					'10% off ₹2,000 leaves ₹1,800. Then 20% of ₹1,800 is ₹360, which leaves ₹1,440 again. Multiplying works in any order: $0.9 \\times 0.8 = 0.72$. Only a single 30% cut gets you to ₹1,400.'
				],
				callout: {
					kind: 'tip',
					text: 'It works the same in dollars. A \\$50 jacket at 20% off and then 10% off costs \\$50 × 0.72 = \\$36.'
				},
				changes: ['~ bars follow the chosen order'],
				metrics: { price: '₹1,440', saved: '₹560', pct: '28%' },
				interact: {
					kind: 'toggle',
					key: 'order',
					label: 'Discounts',
					value: '20-10',
					options: [
						{ value: '20-10', label: '20% then 10%' },
						{ value: '10-20', label: '10% then 20%' },
						{ value: '30', label: '30% at once' }
					]
				},
				scene: { entities: sale(20, 10).entities },
				live: (vars) => {
					const [a, b, once] = ORDERS[String(vars.order)] ?? ORDERS['20-10']!;
					const s = sale(a, b, once);
					return { scene: { entities: s.entities }, metrics: s.metrics };
				}
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>A percentage is always a percentage of something. A second discount is taken from the lower price.</li><li>20% off, then 10% off, is 28% off, not 30%: $0.8 \\times 0.9 = 0.72$.</li><li>Discounts in a row multiply, and the order does not matter.</li></ul>',
					'<b>Maths used:</b> percentages (what "per cent" means) and percentage change (multipliers like 0.8).'
				],
				changes: ['− bars', '+ trainers with old and new price tags'],
				metrics: { price: '₹1,440', saved: '₹560', pct: '28%' },
				scene: {
					entities: {
						shelf: segment(50, 335, 360, 335, { tone: 'muted', width: 4 }),
						...shoe(170, 265, 70),
						...tag('tag', 420, 130, 150, '₹2,000', { size: 24, tone: 'muted' }),
						strike: segment(450, 130, 560, 130, { tone: 'error', width: 4 }),
						...tag('newTag', 420, 220, 150, '₹1,440', { size: 26, tone: 'result' }),
						eq: text(560, 330, '$0.8 \\times 0.9 = 0.72$ → 28% off', { size: 24, tone: 'result' })
					}
				}
			}
		]
	}
};

export default caseStudy;
