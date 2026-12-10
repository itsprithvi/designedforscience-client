import type { Entity } from '@dfs/engine';
import { card, rect, table, text } from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Storyboard: curriculum/cases/check-digits.md
 * The Luhn check on 79927398713. Digits are cards d0…d10 on a bank card;
 * the doubled values are cards v0…v10 in a second row below. Counting from
 * the right (check digit = 0), odd places are doubled: left indices 1, 3, 5, 7, 9.
 */

type Entities = Record<string, Entity>;

const RIGHT = '79927398713';
const N = RIGHT.length;
const doubled = (i: number) => (N - 1 - i) % 2 === 1;
const luhnValue = (digit: number, i: number) => {
	if (!doubled(i)) return digit;
	const d = digit * 2;
	return d > 9 ? d - 9 : d;
};
const values = (num: string) => [...num].map((c, i) => luhnValue(Number(c), i));
const total = (num: string) => values(num).reduce((a, b) => a + b, 0);

const DX = 52;
const X0 = 122;
const digitX = (i: number) => X0 + i * DX + (i === N - 1 ? 14 : 0);
const DIGIT_Y = 190;
const VALUE_Y = 322;

/** The bank card with its digits; `wrong` digit indices are shown in the error tone. */
function bankCard(num: string, wrong: number[] = [], y = 0): Entities {
	const out: Entities = {
		plastic: rect(60, 30 + y, 680, 236, { tone: 'blue', fill: 0.12, width: 2 }),
		chip: rect(104, 62 + y, 62, 46, { tone: 'given', fill: 0.55, width: 2 }),
		brand: text(700, 70 + y, 'DEBIT', { size: 18, tone: 'blue', anchor: 'end' })
	};
	[...num].forEach((c, i) => {
		const isCheck = i === N - 1;
		out[`d${i}`] = card(digitX(i), DIGIT_Y + y, c, {
			w: 46,
			h: 60,
			size: 26,
			tone: wrong.includes(i) ? 'error' : isCheck ? 'result' : undefined
		});
	});
	out.checkL = text(digitX(N - 1), DIGIT_Y + 50 + y, 'check digit', { size: 14, tone: 'result' });
	return out;
}

function timesTwo(): Entities {
	const out: Entities = {};
	for (let i = 0; i < N; i++)
		if (doubled(i))
			out[`x${i}`] = text(digitX(i), DIGIT_Y - 46, '×2', { size: 16, tone: 'accent' });
	return out;
}

/** The row of values after doubling ('?' boxes when hidden). */
function valueRow(num: string, hidden = false, wrong: number[] = []): Entities {
	const out: Entities = {};
	values(num).forEach((v, i) => {
		out[`v${i}`] = card(digitX(i), VALUE_Y, hidden ? '?' : String(v), {
			w: 46,
			h: 54,
			size: 24,
			tone: wrong.includes(i) ? 'error' : doubled(i) ? 'accent' : undefined
		});
	});
	out.valueL = text(96, VALUE_Y - 42, 'after doubling:', {
		size: 15,
		tone: 'muted',
		anchor: 'start'
	});
	return out;
}

const sumText = (num: string) => `$${values(num).join(' + ')} = ${total(num)}$`;

function sumLine(num: string, verdict: string, ok: boolean): Entities {
	return {
		sum: text(330, 395, sumText(num), { size: 20, tone: 'ink', w: 560 }),
		verdict: text(700, 395, verdict, { size: 22, tone: ok ? 'result' : 'error' })
	};
}

const TYPOS: Record<string, { num: string; wrong: number[]; verdict: string }> = {
	right: { num: RIGHT, wrong: [], verdict: 'valid ✓' },
	one: { num: '79927898713', wrong: [5], verdict: 'caught ✗' },
	swap: { num: '79927389713', wrong: [6, 7], verdict: 'caught ✗' },
	two: { num: '19527398713', wrong: [0, 2], verdict: 'missed!' }
};

function typoScene(key: string): Entities {
	const t = TYPOS[key] ?? TYPOS.right!;
	const ok = key === 'right';
	return {
		...bankCard(t.num, t.wrong),
		...timesTwo(),
		...valueRow(t.num, false, t.wrong),
		...sumLine(t.num, t.verdict, ok)
	};
}

const DOUBLE_TABLE = [
	['digit', '0', '1', '2', '3', '4', '5', '6', '7', '8', '9'],
	['doubled', '0', '2', '4', '6', '8', '1', '3', '5', '7', '9']
];

const lesson: CaseStudyInput['lesson'] = {
	id: 'check-digits',
	title: 'The last digit that catches typos',
	summary:
		'Type one digit of a card number wrong and the website knows at once. Here is the little sum that catches you.',
	level: 'beginner',
	minutes: 6,
	version: 1,
	metrics: [
		{ key: 'check', label: 'Check digit' },
		{ key: 'total', label: 'Total' },
		{ key: 'verdict', label: 'Result' }
	],
	steps: [
		{
			short: 'The card number',
			chapter: 'problem',
			title: 'How does the website know?',
			body: [
				'Real card numbers have 16 digits. We will use a shorter one, 7992739871 followed by a <b>3</b>; the check works the same way.',
				'That last 3 is the <b>check digit</b>. It is not part of your account number. It is worked out from the other digits, so that a typing slip shows up at once. How?'
			],
			changes: ['+ bank card', '+ 11 digits, check digit highlighted', '+ question'],
			metrics: { check: 3, total: '?', verdict: '?' },
			scene: {
				entities: {
					...bankCard(RIGHT),
					q: text(400, 340, 'valid, or a typo?', { size: 26, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Double every second',
			chapter: 'technique',
			title: 'Step 1: double every second digit',
			body: [
				'Start at the check digit and move left. Leave the check digit alone, <b>double</b> the next digit, leave the next, double the next, and so on.',
				'If doubling gives a two-digit number, add its two digits: 9 × 2 = 18 becomes 1 + 8 = <b>9</b>, and 8 × 2 = 16 becomes 1 + 6 = <b>7</b>. The others stay as they are.'
			],
			changes: ['+ ×2 tags', '+ row of new values', '+ note on two-digit results'],
			metrics: { check: 3, total: '?', verdict: '?' },
			scene: {
				entities: {
					...bankCard(RIGHT),
					...timesTwo(),
					...valueRow(RIGHT),
					note: text(400, 395, '$18 \\to 1 + 8 = 9$, $16 \\to 1 + 6 = 7$', {
						size: 20,
						tone: 'accent',
						w: 420
					})
				}
			}
		},
		{
			short: 'Add them up',
			chapter: 'derive',
			title: 'Step 2: does the total end in 0?',
			body: [
				'Add all the new values: $7 + 9 + 9 + 4 + 7 + 6 + 9 + 7 + 7 + 2 + 3 = 70$.',
				"A number divides exactly by 10 when it <b>ends in 0</b>. 70 does, so the number passes. The check digit 3 was chosen to make this happen: any other last digit would give a total that doesn't end in 0."
			],
			callout: {
				kind: 'concept',
				text: 'This is the <b>Luhn check</b>, named after Hans Peter Luhn, who invented it at IBM in the 1950s. Bank cards and phone IMEI numbers use it.'
			},
			changes: ['− note', '+ sum = 70', '+ "ends in 0 ✓"'],
			metrics: { check: 3, total: 70, verdict: 'valid ✓' },
			scene: {
				entities: {
					...bankCard(RIGHT),
					...timesTwo(),
					...valueRow(RIGHT),
					...sumLine(RIGHT, 'ends in 0 ✓', true)
				}
			}
		},
		{
			short: 'One slip',
			chapter: 'predict',
			title: 'One digit typed wrong',
			body: [
				'You type the number in a hurry and hit <b>8</b> instead of 3 in the sixth place: 79927<b>8</b>98713.'
			],
			revealBody: [
				'The 8 is a doubled digit: 8 × 2 = 16 → 7, where the 3 gave 6. The total becomes <b>71</b>. It doesn\'t end in 0, so the website says "invalid card number" at once.'
			],
			predict: {
				question: 'Will the check catch this slip?',
				choices: [
					{ text: 'Yes: the total will not end in 0', correct: true },
					{
						text: 'No: changing one digit is too small to notice',
						hint: 'Any change to one digit changes the total. Is a change of 1 to 9 enough to leave a number ending in 0?'
					},
					{
						text: 'Only if the slip is in the check digit itself',
						hint: 'Every digit goes into the total, so every digit is checked.'
					}
				]
			},
			changes: ['~ 6th digit 3 → 8', '~ (after the reveal) its new value 6 → 7, total 70 → 71'],
			metrics: { check: 3, total: '?', verdict: '?' },
			scene: {
				entities: {
					...bankCard('79927898713', [5]),
					...timesTwo(),
					...valueRow('79927898713', true),
					sum: text(330, 395, 'total = ?', { size: 22, tone: 'unknown', w: 560 })
				}
			},
			live: ({ revealed }) =>
				revealed
					? {
							scene: {
								entities: {
									...bankCard('79927898713', [5]),
									...timesTwo(),
									...valueRow('79927898713', false, [5]),
									...sumLine('79927898713', 'caught ✗', false)
								}
							},
							metrics: { check: 3, total: 71, verdict: 'caught ✗' }
						}
					: {}
		},
		{
			short: 'Why one slip shows',
			chapter: 'prove',
			title: 'Doubling never mixes two digits up',
			body: [
				'Look at the bottom row: <b>all ten digits give different values</b>. So a slip in a doubled place always changes the total, and so does a slip in a plain place.',
				"The change is between 1 and 9, never 10. If the total ended in 0 before, it can't end in 0 after. <b>Every single wrong digit is caught.</b>"
			],
			callout: {
				kind: 'insight',
				text: "Swapping two neighbouring digits is caught too, because one of them is doubled and the other isn't. The one swap it misses is 09 ↔ 90."
			},
			changes: ['− value row and sum', '+ doubling table'],
			metrics: { check: 3, total: 71, verdict: 'caught ✗' },
			scene: {
				entities: {
					...bankCard('79927898713', [5]),
					...timesTwo(),
					dbl: table(70, 300, DOUBLE_TABLE, {
						colW: [110, ...Array<number>(10).fill(55)],
						rowH: 46,
						header: true,
						size: 20,
						highlightRow: 1
					})
				}
			}
		},
		{
			short: 'Try some typos',
			chapter: 'explore',
			title: 'What gets caught?',
			body: ['Pick a typing mistake and watch the total.'],
			callout: {
				kind: 'warn',
				text: 'A check digit only catches slips. Two slips can cancel out, as in the last example, and anyone can make up a number that passes. The bank still checks that the card is real.'
			},
			changes: ['+ toggle', '~ digits, values, total and verdict follow the choice'],
			interact: {
				kind: 'toggle',
				key: 'typo',
				label: 'Mistake',
				value: 'right',
				options: [
					{ value: 'right', label: 'Typed right' },
					{ value: 'one', label: 'One digit wrong' },
					{ value: 'swap', label: 'Neighbours swapped' },
					{ value: 'two', label: 'Two slips' }
				]
			},
			metrics: { check: 3, total: 70, verdict: 'valid ✓' },
			scene: { entities: typoScene('right') },
			live: (vars) => {
				const key = String(vars.typo);
				const t = TYPOS[key] ?? TYPOS.right!;
				return {
					scene: { entities: typoScene(key) },
					metrics: { check: 3, total: total(t.num), verdict: t.verdict }
				};
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>The last digit of a card number is a check digit, made from the others.</li><li>Double every second digit from the right (add the digits of 10 or more), add everything up.</li><li>A valid number\'s total ends in 0: it divides by 10.</li><li>Any single wrong digit is always caught; two slips can cancel.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Maths used: divisibility rules, multiplication and column addition.'
			},
			changes: ['− toggle', '~ typed right again'],
			metrics: { check: 3, total: 70, verdict: 'valid ✓' },
			scene: { entities: typoScene('right') }
		}
	]
};

const study: CaseStudyInput = {
	category: 'tech',
	uses: [
		'divisibility-rules',
		'multiplication-as-repeated-addition',
		'column-addition-and-subtraction'
	],
	lesson
};

export default study;
