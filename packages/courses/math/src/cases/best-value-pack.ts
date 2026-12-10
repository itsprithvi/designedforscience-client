import type { Entity } from '@dfs/engine';
import { chart, circle, counter, polygon, segment, text } from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Storyboard: curriculum/cases/best-value-pack.md
 * Small sack at x 200, big sack at x 560, both standing on the shelf at
 * y 250. Scoops are 100 g each: 5 for the small pack, 12 for the big one.
 * Sacks and tags keep their ids (sS*, sB*, tS*, tB*) across steps.
 */

type Entities = Record<string, Entity>;
type Tone = 'given' | 'result' | 'error' | 'muted' | 'accent' | 'blue' | 'teal';

const SHELF = 250;

/** A rice sack tied at the top, standing on y = base, centred on cx. */
function sack(
	id: string,
	cx: number,
	base: number,
	w: number,
	h: number,
	words: string[]
): Entities {
	const top = base - h;
	const out: Entities = {
		[`${id}Bag`]: polygon(
			[
				cx - w / 2,
				base,
				cx + w / 2,
				base,
				cx + w / 2 - 10,
				top + 30,
				cx + 14,
				top + 12,
				cx + 26,
				top,
				cx - 26,
				top,
				cx - 14,
				top + 12,
				cx - w / 2 + 10,
				top + 30
			],
			{ tone: 'accent', fill: 0.3, width: 2 }
		),
		[`${id}Tie`]: segment(cx - 16, top + 12, cx + 16, top + 12, { tone: 'error', width: 4 })
	};
	words.forEach((wd, i) => {
		out[`${id}W${i}`] = text(cx, top + 30 + ((h - 30) * (i + 1)) / (words.length + 1), wd, {
			size: i === 0 ? 16 : 20,
			tone: i === 0 ? 'muted' : 'ink',
			bold: i !== 0
		});
	});
	return out;
}

/** A hanging price tag: point on the left with a hole, text in the middle. */
function tag(
	id: string,
	x: number,
	y: number,
	w: number,
	value: string,
	tone: Tone = 'given'
): Entities {
	const h = 44;
	return {
		[`${id}Shape`]: polygon(
			[x, y, x + 20, y - h / 2, x + w, y - h / 2, x + w, y + h / 2, x + 20, y + h / 2],
			{ tone, fill: 0.25, width: 2 }
		),
		[`${id}Hole`]: circle(x + 12, y, 4, { tone: 'ink' }),
		[`${id}Text`]: text(x + 20 + (w - 20) / 2, y, value, { size: 20 })
	};
}

const shelf = (): Entities => ({
	shelf: segment(60, SHELF, 740, SHELF, { tone: 'muted', width: 4 })
});

function sacks(bigWords = ['rice', '1.2 kg'], bigPrice = '₹99', bigTone: Tone = 'given'): Entities {
	return {
		...shelf(),
		...sack('sS', 200, SHELF, 110, 120, ['rice', '500 g']),
		...tag('tS', 262, 160, 86, '₹45'),
		...sack('sB', 520, SHELF, 160, 180, bigWords),
		...tag('tB', 608, 120, 96, bigPrice, bigTone)
	};
}

/** 100 g scoops: 5 under the small sack, 12 (two rows of 6) under the big one. */
function scoops(): Entities {
	const out: Entities = {};
	for (let i = 0; i < 5; i++)
		out[`c${i}`] = counter(200 + (i - 2) * 42, 300, { style: 'cup', r: 17, tone: 'given' });
	for (let i = 0; i < 12; i++)
		out[`d${i}`] = counter(520 + ((i % 6) - 2.5) * 42, 300 + Math.floor(i / 6) * 44, {
			style: 'cup',
			r: 17,
			tone: 'given'
		});
	return out;
}

const tick = (x: number, y: number): Entities => ({
	tick: polygon([x - 18, y, x - 6, y + 14, x + 20, y - 16], {
		open: true,
		tone: 'result',
		width: 6
	})
});

const money = (v: number) => `₹${v.toFixed(2)}`;

/** Step 5: chart of the two unit prices for a big-pack price p. */
function compare(p: number) {
	const unit = p / 12;
	const same = Math.abs(unit - 9) < 1e-9;
	const bigWins = unit < 9;
	const better = same ? 'same' : bigWins ? '1.2 kg pack' : '500 g pack';
	return {
		entities: {
			bars: chart(120, 100, 340, 250, ['500 g for ₹45', `1.2 kg for ₹${p}`], [[9, unit]], {
				max: 10,
				ticks: 2,
				yLabel: '₹ per 100 g',
				marks: [money(9), money(unit)],
				catTones: same ? ['given', 'given'] : bigWins ? ['error', 'result'] : ['result', 'error']
			}),
			...sack('sB', 640, 260, 140, 160, ['rice', '1,200 g']),
			...tag('tB', 600, 60, 96, `₹${p}`, 'given'),
			win: text(
				620,
				330,
				same ? 'same price per 100 g' : bigWins ? 'big pack is cheaper' : 'small pack is cheaper',
				{ size: 20, tone: same ? 'accent' : bigWins ? 'result' : 'error' }
			),
			calc: text(620, 380, `₹${p} ÷ 12 = ${money(unit)}`, { size: 20 })
		} as Entities,
		metrics: { small: '₹9.00', big: money(unit), better }
	};
}

/** A juice bottle standing on y = base, centred on cx. */
function bottle(
	id: string,
	cx: number,
	base: number,
	w: number,
	h: number,
	size: string
): Entities {
	const top = base - h;
	return {
		[`${id}B`]: polygon(
			[
				cx - w / 2,
				base,
				cx + w / 2,
				base,
				cx + w / 2,
				top + h * 0.35,
				cx + 12,
				top + h * 0.15,
				cx + 12,
				top,
				cx - 12,
				top,
				cx - 12,
				top + h * 0.15,
				cx - w / 2,
				top + h * 0.35
			],
			{ tone: 'given', fill: 0.4, width: 2 }
		),
		[`${id}Cap`]: polygon([cx - 14, top - 12, cx + 14, top - 12, cx + 14, top, cx - 14, top], {
			tone: 'error',
			fill: 0.8,
			width: 1.5
		}),
		[`${id}L`]: text(cx, base - h * 0.32, size, { size: 22, bold: true })
	};
}

const caseStudy: CaseStudyInput = {
	category: 'money',
	uses: ['proportion-and-unitary-method', 'rates-and-speed', 'decimal-operations'],
	lesson: {
		id: 'best-value-pack',
		title: 'Is the big pack really cheaper?',
		summary:
			'500 g of rice for ₹45, or 1.2 kg for ₹99? Compare the price of the same amount, and see when bigger is not better.',
		level: 'beginner',
		minutes: 6,
		version: 1,
		metrics: [
			{ key: 'small', label: '500 g pack' },
			{ key: 'big', label: '1.2 kg pack' },
			{ key: 'better', label: 'Better buy' }
		],
		steps: [
			{
				short: 'Two packs',
				chapter: 'problem',
				title: 'Which pack is the better buy?',
				body: [
					'In a shop, a 500 g pack of rice costs ₹45. A 1.2 kg pack of the same rice costs ₹99.',
					'The small pack costs less money, but it also holds less rice. Which pack gives you rice at a lower price?'
				],
				changes: [
					'+ shelf',
					'+ small sack with tag ₹45',
					'+ big sack with tag ₹99',
					'+ "₹ per 100 g = ?"'
				],
				metrics: { small: '?', big: '?', better: '?' },
				scene: {
					entities: {
						...sacks(),
						q: text(400, 330, '₹ per 100 g = ?', { size: 26, tone: 'unknown' })
					}
				}
			},
			{
				short: 'Your guess',
				chapter: 'predict',
				title: 'Make a guess',
				body: ['Before you calculate, make a guess.'],
				revealBody: [
					'The big pack is the better buy here. But how much better? And how could you be sure? To compare fairly, find the price of the <b>same amount</b> of rice from each pack.'
				],
				changes: ['+ (after the reveal) tick over the big sack'],
				metrics: { small: '?', big: '?', better: '?' },
				predict: {
					question: 'Which pack is the better buy?',
					choices: [
						{ text: 'The 1.2 kg pack', correct: true },
						{
							text: 'The 500 g pack',
							hint: '₹45 is less money, but for less than half the rice. Compare the same amount of rice.'
						},
						{
							text: 'They cost the same',
							hint: '1.2 kg is 2.4 times 500 g. Is ₹99 exactly 2.4 times ₹45?'
						}
					]
				},
				scene: {
					entities: {
						...sacks(),
						q: text(400, 330, '₹ per 100 g = ?', { size: 26, tone: 'unknown' })
					}
				},
				live: ({ revealed }) =>
					revealed
						? {
								scene: {
									entities: {
										...sacks(),
										...tick(520, 45),
										q: text(400, 330, '₹ per 100 g = ?', { size: 26, tone: 'unknown' })
									}
								},
								metrics: { small: '?', big: '?', better: '1.2 kg pack' }
							}
						: {}
			},
			{
				short: 'Same units',
				chapter: 'derive',
				title: 'Cut both into 100 g scoops',
				body: [
					'The packs use different units: grams (g) and kilograms (kg). 1 kg = 1,000 g, so 1.2 kg = <b>1,200 g</b>.',
					'Now split both packs into scoops of 100 g. The small pack fills 500 ÷ 100 = 5 scoops. The big pack fills 1,200 ÷ 100 = 12 scoops.'
				],
				callout: {
					kind: 'warn',
					text: 'Compare in the same unit. 1.2 kg is 1,200 g, not 12 g or 120 g. Mixing kg and g is the most common slip.'
				},
				changes: ['~ "1.2 kg" → "1,200 g"', '+ 5 scoops', '+ 12 scoops'],
				metrics: { small: '?', big: '?', better: '1.2 kg pack' },
				scene: {
					entities: {
						...sacks(['rice', '1,200 g']),
						...scoops(),
						nS: text(200, 345, '5 scoops of 100 g', { size: 16, tone: 'muted' }),
						nB: text(520, 392, '12 scoops of 100 g', { size: 16, tone: 'muted' })
					}
				}
			},
			{
				short: 'Price per scoop',
				chapter: 'derive',
				title: 'The price of 100 g',
				body: [
					'Share each price equally between its scoops. Small pack: ₹45 ÷ 5 = <b>₹9.00</b> for 100 g. Big pack: ₹99 ÷ 12 = <b>₹8.25</b> for 100 g.',
					'This is called the <b>unit price</b>: the price of one fixed amount, here 100 g. It is a rate, like a speed. Speed is kilometres per hour; unit price is rupees per 100 g.'
				],
				callout: {
					kind: 'concept',
					text: 'Unit price = price ÷ number of units. The lower unit price is the better buy.'
				},
				changes: ['+ unit price under each row'],
				metrics: { small: '₹9.00', big: '₹8.25', better: '1.2 kg pack' },
				scene: {
					entities: {
						...sacks(['rice', '1,200 g']),
						...scoops(),
						nS: text(200, 345, '₹45 ÷ 5 = ₹9.00 per 100 g', { size: 18 }),
						nB: text(520, 400, '₹99 ÷ 12 = ₹8.25 per 100 g', { size: 18, tone: 'result' })
					}
				}
			},
			{
				short: 'Change the price',
				chapter: 'explore',
				title: 'When does the big pack stop winning?',
				body: [
					'Suppose the shop changes the price of the big pack. Move the slider. At what price does the big pack stop being the better buy?',
					"12 scoops at the small pack's ₹9 each cost 12 × ₹9 = ₹108. So at ₹108 the packs are equal. Above ₹108, the small pack wins."
				],
				changes: ['− scoops', '+ chart of the two unit prices', '~ big tag follows the slider'],
				metrics: { small: '₹9.00', big: '₹8.25', better: '1.2 kg pack' },
				interact: {
					kind: 'slider',
					controls: [
						{ key: 'p', label: 'big pack price (₹)', min: 80, max: 120, step: 1, value: 99 }
					]
				},
				scene: { entities: compare(99).entities },
				live: (vars) => {
					const c = compare(Number(vars.p ?? 99));
					return { scene: { entities: c.entities }, metrics: c.metrics };
				}
			},
			{
				short: 'Not always',
				chapter: 'insight',
				title: 'Bigger is not always cheaper',
				body: [
					'In another shop, 1 litre of juice costs \\$2.40 and a 1.5 litre bottle costs \\$3.75. A litre (L) is 1,000 millilitres (mL), so the bottles hold 10 and 15 lots of 100 mL.',
					'\\$2.40 ÷ 10 = \\$0.24 per 100 mL. \\$3.75 ÷ 15 = \\$0.25 per 100 mL. Here the <b>smaller</b> bottle is the better buy. A bigger pack also saves money only if you use it all before it goes off.'
				],
				callout: {
					kind: 'tip',
					text: 'Many shelf labels print the unit price in small type, like "₹8.25 / 100 g". Check that the labels you compare use the same unit.'
				},
				changes: ['− rice and chart', '+ two juice bottles with tags', '+ unit prices'],
				metrics: { small: '₹9.00', big: '₹8.25', better: '1.2 kg pack' },
				scene: {
					entities: {
						...shelf(),
						...bottle('j1', 220, SHELF, 80, 150, '1 L'),
						...tag('tS', 280, 140, 96, '\\$2.40'),
						...bottle('j2', 520, SHELF, 104, 190, '1.5 L'),
						...tag('tB', 592, 120, 96, '\\$3.75'),
						...tick(220, 60),
						nS: text(220, 300, '\\$2.40 ÷ 10 = \\$0.24 per 100 mL', { size: 18, tone: 'result' }),
						nB: text(560, 350, '\\$3.75 ÷ 15 = \\$0.25 per 100 mL', { size: 18, tone: 'error' })
					}
				}
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>To compare packs, find the price of the same amount: the unit price.</li><li>Change everything to the same unit first: 1.2 kg = 1,200 g.</li><li>Unit price = price ÷ number of units. Lower is better: ₹8.25 beats ₹9.00 per 100 g.</li><li>Bigger is not always cheaper. Check every time.</li></ul>',
					'<b>Maths used:</b> proportion and the unitary method (the price of one unit), rates (rupees per 100 g, like km per hour) and decimal division (₹99 ÷ 12 = ₹8.25).'
				],
				changes: ['− juice', '+ both sacks with unit prices'],
				metrics: { small: '₹9.00', big: '₹8.25', better: '1.2 kg pack' },
				scene: {
					entities: {
						...sacks(['rice', '1,200 g']),
						...tick(520, 45),
						nS: text(200, 300, '₹9.00 / 100 g', { size: 22 }),
						nB: text(520, 300, '₹8.25 / 100 g', { size: 22, tone: 'result' })
					}
				}
			}
		]
	}
};

export default caseStudy;
