import type { Entity } from '@dfs/engine';
import {
	at,
	bar,
	circle,
	group,
	interval,
	jump,
	numberLine,
	panel,
	placeChart,
	segment,
	text
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/03-powers-roots-logs/05-scientific-notation.md
 * The sun and atom "icons" are simple circles. Sliding digits are shown as
 * the place chart's state after the slides, with a curved arrow for the
 * slide where the storyboard animates it.
 */

type Entities = Record<string, Entity>;

/** The two cards from step 1; `left`/`right` are the lines under each number. */
function cards(left: string, right: string, tone: 'unknown' | 'result'): Entities {
	return {
		cardS: group(205, 225, 350, 290, { style: 'box', tone: 'muted' }),
		sun: circle(205, 135, 30, { tone: 'accent', filled: true }),
		sunT: text(205, 215, 'Earth to Sun ≈ 150,000,000 km', { size: 18, w: 320 }),
		sunQ: text(205, 300, left, { size: 26, tone }),
		cardA: group(595, 225, 350, 290, { style: 'box', tone: 'muted' }),
		nucleus: circle(595, 135, 7, { tone: 'blue', filled: true }),
		orbit: circle(595, 135, 28, { tone: 'blue', dashed: true }),
		atomT: text(595, 215, 'Hydrogen atom ≈ 0.0000000001 m wide', { size: 17, w: 330 }),
		atomQ: text(595, 300, right, { size: 26, tone })
	};
}

const BIG = [
	'Hundred millions',
	'Ten millions',
	'Millions',
	'Hundred thousands',
	'Ten thousands',
	'Thousands',
	'Hundreds',
	'Tens',
	'Ones',
	'Tenths'
];

const SMALL = [
	'Ones',
	'Tenths',
	'Hundredths',
	'Thousandths',
	'Ten-thousandths',
	'Hundred-thousandths',
	'Millionths',
	'Ten-millionths',
	'Hundred-millionths',
	'Billionths',
	'Ten-billionths'
];

/** Digits of 1.5 × 10^k in the BIG chart (ones = column 8). */
function bigDigits(k: number): (string | null)[] {
	return BIG.map((_, i) => {
		const one = 8 - k;
		if (i === one) return '1';
		if (i === one + 1) return '5';
		if (i > one + 1 && i <= 8) return '0';
		return null;
	});
}

const commas = (v: number) => v.toLocaleString('en-US', { maximumFractionDigits: 1 });

/** The SMALL chart with a 1 (or other digit) `places` columns right of the ones. */
const smallDigits = (digit: string, places: number) =>
	SMALL.map((_, i) => (i < places ? '0' : i === places ? digit : null));

const lesson: LessonInput = {
	id: 'scientific-notation',
	title: 'Standard form: from atoms to galaxies',
	summary:
		'Write the distance to the Sun and the width of an atom in a few symbols, by counting how far the digits slide.',
	minutes: 9,
	level: 'beginner',
	version: 1,
	requires: ['laws-of-exponents', 'decimals-and-place-value'],
	metrics: [
		{ key: 'a', label: 'Front' },
		{ key: 'n', label: 'Power' },
		{ key: 'moves', label: 'Moves' }
	],
	goals: [
		{ text: 'Write a large number in standard form by counting place-value moves', step: 3 },
		{ text: 'Write a small number in standard form with a negative power of 10', step: 5 },
		{ text: 'Compare numbers in standard form', step: 7 },
		{ text: 'Multiply and divide in standard form using the laws of powers', step: 9 }
	],
	steps: [
		{
			short: 'The question',
			chapter: 'problem',
			title: 'How do you write the very big and the very small?',
			body: [
				'The Sun is about <b>150,000,000 km</b> away. A hydrogen atom is about <b>0.0000000001 m</b> across.',
				'Quick: how many zeros does each have? Losing count is very common. Is there a shorter, safer way to write them?'
			],
			changes: ['+ two cards with long numbers', '+ “? × 10^?” under each'],
			metrics: { a: '?', n: '?', moves: '?' },
			scene: { entities: cards('$= ? \\times 10^{?}$', '$= ? \\times 10^{?}$', 'unknown') }
		},
		{
			short: 'Sliding digits',
			chapter: 'explore',
			title: '× 10 slides every digit one place left',
			body: [
				'Start with 1.5. Multiplying by 10 makes everything ten times bigger, so every digit <b>slides one place to the left</b>: 1.5 becomes 15.',
				'Do it again and again. After 8 slides, 1.5 has become 150,000,000. So $150{,}000{,}000 = 1.5 \\times 10 \\times 10 \\times \\dots$ (eight 10s) $= 1.5 \\times 10^8$.'
			],
			changes: ['+ place chart', '~ digits slide left 8 times'],
			metrics: { a: 1.5, n: 8, moves: 8 },
			interact: {
				kind: 'slider',
				controls: [{ key: 'k', label: 'Presses of × 10', min: 0, max: 8, value: 8 }]
			},
			scene: { entities: {} },
			live: (v) => {
				const k = Number(v.k);
				return {
					scene: {
						entities: {
							top: text(400, 60, 'Earth to Sun ≈ 150,000,000 km', { size: 20, tone: 'muted' }),
							pc: placeChart(50, 130, BIG, bigDigits(k), {
								colW: 70,
								h: 120,
								pointAfter: 8,
								highlight: [8 - k]
							}),
							num: text(400, 310, commas(1.5 * 10 ** k), { size: 34, tone: 'result' }),
							eq: text(400, 370, `$1.5 \\times 10^{${k}}$`, { size: 26 }),
							moves: text(680, 370, `moves: ${k}`, { size: 18, tone: 'muted' })
						}
					},
					metrics: { a: 1.5, n: k, moves: k }
				};
			}
		},
		{
			short: 'Standard form',
			chapter: 'insight',
			title: 'A number from 1 to 10, times a power of 10',
			body: [
				'This way of writing is called <b>standard form</b> (or <b>scientific notation</b>): a number that is at least 1 and less than 10, times a power of 10.',
				'The front number keeps the digits that matter. The power says how many places they slid. In symbols: $a \\times 10^n$, where $1 \\le a < 10$.'
			],
			callout: {
				kind: 'tip',
				text: 'In the USA, “standard form” can mean a number written the ordinary way, like 150,000,000. “Scientific notation” means the same thing everywhere.'
			},
			changes: ['+ standard form on the sun card', '+ labels and the 1-to-10 interval'],
			metrics: { a: 1.5, n: 8, moves: 8 },
			scene: {
				entities: {
					sun: circle(110, 90, 26, { tone: 'accent', filled: true }),
					res: text(440, 90, '150,000,000 km = $1.5 \\times 10^8$ km', {
						size: 28,
						tone: 'result',
						w: 560
					}),
					l1: text(230, 180, '1.5: at least 1, less than 10', { size: 18 }),
					l2: text(570, 180, '$10^8$: how many places', { size: 18 }),
					nl: numberLine({ x: 100, y: 320, width: 600, min: 0, max: 10, step: 1 }),
					iv: interval(at({ x: 100, width: 600, min: 0, max: 10 }, 1), 700, 320, {
						tone: 'accent',
						start: 'closed',
						end: 'open'
					}),
					ivL: text(400, 270, '$1 \\le a < 10$', { size: 22, tone: 'accent' })
				}
			}
		},
		{
			short: '45,000',
			chapter: 'predict',
			title: 'Write 45,000 in standard form',
			body: ['Which is 45,000 in standard form?'],
			revealBody: [
				'Slide the digits of 45,000 to the right until only one digit is before the point: 4.5. That took 4 slides, so $45{,}000 = 4.5 \\times 10^4$.',
				'$45 \\times 10^3$ is also equal to 45,000, but it isn’t standard form, because 45 is not less than 10. Standard form means <b>everyone writes each number the same way</b>.'
			],
			changes: ['~ place chart shows 45,000', '+ result 4.5 × 10⁴'],
			metrics: { a: '?', n: '?', moves: '?' },
			predict: {
				question: 'Which is 45,000 in standard form?',
				choices: [
					{
						text: '$45 \\times 10^3$',
						hint: 'It is equal, but the front number must be less than 10.'
					},
					{ text: '$4.5 \\times 10^4$', correct: true },
					{ text: '$4.5 \\times 10^3$', hint: '$4.5 \\times 1000 = 4500$. Count the slides again.' }
				]
			},
			scene: {
				entities: {
					top: text(400, 38, '45,000', { size: 28 }),
					pc: placeChart(130, 110, BIG.slice(4), ['4', '5', '0', '0', '0', null], {
						colW: 90,
						h: 120,
						pointAfter: 4
					}),
					q: text(400, 300, '$45{,}000 = ? \\times 10^{?}$', { size: 30, tone: 'unknown' })
				}
			},
			live: ({ revealed }) =>
				revealed
					? {
							scene: {
								entities: {
									top: text(400, 38, '45,000', { size: 28 }),
									pc: placeChart(130, 110, BIG.slice(4), [null, null, null, null, '4', '5'], {
										colW: 90,
										h: 120,
										pointAfter: 4,
										highlight: [4]
									}),
									slide: jump(175, 535, 110, { height: 40, label: '4 slides', tone: 'accent' }),
									q: text(400, 290, '$45{,}000 = 4.5 \\times 10^4$', { size: 32, tone: 'result' }),
									other: text(400, 355, '$45 \\times 10^3$', { size: 22, tone: 'muted' }),
									otherL: text(400, 395, 'equal, but 45 is not less than 10', {
										size: 18,
										tone: 'muted'
									})
								}
							},
							metrics: { a: 4.5, n: 4, moves: 4 }
						}
					: {}
		},
		{
			short: 'Small numbers',
			chapter: 'derive',
			title: 'Numbers below 1: negative powers of 10',
			body: [
				'0.0003 is less than 1. Its 3 must slide <b>4 places left</b> to become 3, so $0.0003 \\times 10^4 = 3$.',
				'Turn that around: $0.0003 = 3 \\div 10^4 = 3 \\times \\frac{1}{10^4}$. From the laws of powers, $\\frac{1}{10^4} = 10^{-4}$. So $0.0003 = 3 \\times 10^{-4}$.'
			],
			changes: ['+ small number in the place chart', '~ digits slide to make 3', '+ worked lines'],
			metrics: { a: 3, n: -4, moves: 4 },
			scene: {
				entities: {
					pc: placeChart(37, 130, SMALL, smallDigits('3', 4), {
						colW: 66,
						h: 110,
						pointAfter: 0,
						highlight: [4]
					}),
					slide: jump(334, 70, 130, { height: 50, label: '4 places left', tone: 'accent' }),
					work: panel(
						120,
						270,
						560,
						[
							'$0.0003 \\times 10^4 = 3$',
							'$0.0003 = 3 \\div 10^4 = 3 \\times 10^{-4}$',
							'laws of powers: $\\frac{1}{10^4} = 10^{-4}$'
						],
						{ size: 20, highlight: 1 }
					)
				}
			}
		},
		{
			short: 'The atom',
			chapter: 'insight',
			title: 'Big numbers get positive powers, small ones negative',
			body: [
				'The atom’s width, 0.0000000001 m, needs its 1 to slide 10 places left to reach the ones place. So it is $1 \\times 10^{-10}$ m.',
				'A positive power means the number is big (10 or more). A <b>negative power means it is less than 1</b>. $1 \\times 10^{10}$ would be ten billion metres, wider than the Sun.'
			],
			callout: {
				kind: 'warn',
				text: 'Check the sign of the power: is the original number bigger than 10 or smaller than 1? $0.0003 = 3 \\times 10^{-4}$, never $3 \\times 10^4$.'
			},
			changes: [
				'+ atom in standard form',
				'+ crossed-out positive power',
				'+ number line with the sign rule'
			],
			metrics: { a: 1, n: -10, moves: 10 },
			scene: {
				entities: {
					res: text(400, 40, '0.0000000001 m = $1 \\times 10^{-10}$ m', {
						size: 24,
						tone: 'result',
						w: 600
					}),
					pc: placeChart(37, 120, SMALL, smallDigits('1', 10), {
						colW: 66,
						h: 100,
						pointAfter: 0,
						highlight: [10]
					}),
					slide: jump(730, 70, 120, { height: 36, label: '10 places left', tone: 'accent' }),
					nl: numberLine({
						x: 60,
						y: 335,
						width: 680,
						min: 0,
						max: 12,
						step: 1,
						labelEvery: 0,
						labels: { '0': '0', '1': '1', '10': '10' }
					}),
					neg: interval(60, 117, 335, { tone: 'error' }),
					mid: interval(117, 627, 335, { tone: 'teal' }),
					pos: interval(627, 740, 335, { tone: 'result' }),
					negL: text(125, 285, 'less than 1 → negative power', { size: 15, w: 200 }),
					midL: text(372, 285, '$10^0 = 1$', { size: 18 }),
					posL: text(650, 285, '10 or more → positive power', { size: 15, w: 200 }),
					ghost: text(400, 405, '$1 \\times 10^{10}$ ✗', { size: 24, tone: 'error' })
				}
			}
		},
		{
			short: 'Comparing',
			chapter: 'technique',
			title: 'Compare the powers first',
			body: [
				'Which is bigger, $3 \\times 10^5$ or $9 \\times 10^4$? The front numbers suggest 9, but look at the powers first.',
				'$3 \\times 10^5 = 300{,}000$ and $9 \\times 10^4 = 90{,}000$. Since every front number is less than 10, a <b>bigger power always wins</b>. Only when the powers are equal do you compare the front numbers.'
			],
			changes: ['− place chart and line', '+ two comparison bars'],
			metrics: { a: 3, n: 5, moves: '?' },
			scene: {
				entities: {
					l1: text(100, 125, '$3 \\times 10^5 = 300{,}000$', { size: 22, anchor: 'start' }),
					b1: bar(100, 150, 600, 1, { h: 40, shaded: 1, tone: 'blue' }),
					l2: text(100, 255, '$9 \\times 10^4 = 90{,}000$', { size: 22, anchor: 'start' }),
					b2: bar(100, 280, 180, 1, { h: 40, shaded: 1, tone: 'given' }),
					rule: text(400, 385, 'power 5 > power 4', { size: 24, tone: 'accent' })
				}
			}
		},
		{
			short: 'Multiplying',
			chapter: 'derive',
			title: 'Multiply the fronts, add the powers',
			body: [
				'Multiplication can be done in any order, so group the front numbers together and the powers of 10 together. $3 \\times 2 = 6$, and $10^4 \\times 10^5 = 10^{9}$ by adding exponents. The answer is $6 \\times 10^9$.',
				'Sometimes the front comes out 10 or more: $5 \\times 4 = 20$. Write $20 = 2 \\times 10^1$ and add 1 more to the power: $2 \\times 10^{10}$.'
			],
			changes: ['− bars', '+ two worked multiplications'],
			metrics: { a: 2, n: 10, moves: '?' },
			scene: {
				entities: {
					work: panel(
						30,
						50,
						470,
						[
							'$(3 \\times 10^4) \\times (2 \\times 10^5)$',
							'$= (3 \\times 2) \\times (10^4 \\times 10^5)$',
							'$= 6 \\times 10^9$',
							'$(5 \\times 10^3) \\times (4 \\times 10^6) = 20 \\times 10^9$',
							'$20 = 2 \\times 10^1$',
							'$= 2 \\times 10^{10}$'
						],
						{ size: 19, lineH: 40 }
					),
					law: panel(530, 50, 240, ['$a^m \\times a^n = a^{m+n}$'], {
						title: 'Product law',
						highlight: 0,
						size: 20
					})
				}
			}
		},
		{
			short: 'Atoms across 1 mm',
			chapter: 'explore',
			title: 'How many atoms fit across 1 mm?',
			body: [
				'1 millimetre is 0.001 m, which is $1 \\times 10^{-3}$ m. Dividing by the atom’s width: divide the fronts ($1 \\div 1 = 1$) and subtract the powers: $-3 - (-10) = 7$.',
				'So about <b>$10^7$ atoms</b>, ten million, fit side by side across one millimetre. Standard form made that a two-line calculation.'
			],
			changes: [
				'− multiplications',
				'+ magnified millimetre with atoms',
				'+ division worked in standard form'
			],
			metrics: { a: 1, n: 7, moves: '?' },
			scene: {
				entities: {
					mm: segment(100, 130, 700, 130, { width: 4, tone: 'ink' }),
					mmL: text(400, 160, '1 mm', { size: 18 }),
					...Object.fromEntries(
						Array.from({ length: 25 }, (_, i) => [
							`at${i}`,
							circle(112 + i * 24.5, 112, 10, { tone: 'blue', filled: true })
						])
					),
					work: panel(
						120,
						200,
						560,
						[
							'1 mm = 0.001 m = $1 \\times 10^{-3}$ m',
							'$\\dfrac{1 \\times 10^{-3}}{1 \\times 10^{-10}} = 10^{-3 - (-10)} = 10^{7}$'
						],
						{ size: 20 }
					),
					res: text(400, 370, '10,000,000 atoms', { size: 32, tone: 'result' })
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Standard form: $a \\times 10^n$ with $1 \\le a < 10$.</li><li>The power counts how many places the digits slide.</li><li>Numbers of 10 or more get a positive power; numbers less than 1 get a negative power.</li><li>Compare powers first, then front numbers.</li><li>Multiply: multiply fronts, add powers. Divide: divide fronts, subtract powers. Then fix the front if needed.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: square roots that never come out exactly, like $\\sqrt{2}$, and why they can’t be written as fractions.'
			},
			changes: ['~ summary view'],
			metrics: { a: 1.5, n: 8, moves: 8 },
			scene: { entities: cards('$1.5 \\times 10^8$ km', '$1 \\times 10^{-10}$ m', 'result') }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Write 0.00036 in standard form.',
			choices: [
				{ text: '$36 \\times 10^{-5}$' },
				{ text: '$3.6 \\times 10^{4}$' },
				{ text: '$3.6 \\times 10^{-4}$', correct: true },
				{ text: '$3.6 \\times 10^{-3}$' }
			],
			explain: 'The digits slide 4 places to give 3.6, and a number below 1 gets a negative power.'
		},
		{
			kind: 'choice',
			question: 'What is $(3 \\times 10^5) \\times (4 \\times 10^3)$ in standard form?',
			choices: [
				{ text: '$12 \\times 10^{8}$' },
				{ text: '$1.2 \\times 10^{9}$', correct: true },
				{ text: '$1.2 \\times 10^{15}$' }
			],
			explain:
				'Fronts: $3 \\times 4 = 12$; powers: $5 + 3 = 8$. Then fix the front: $12 \\times 10^8 = 1.2 \\times 10^9$.'
		}
	]
};

export default lesson;
