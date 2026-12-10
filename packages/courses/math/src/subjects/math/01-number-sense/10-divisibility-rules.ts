import type { Entity } from '@dfs/engine';
import {
	at,
	block,
	blocks,
	circle,
	counter,
	dot,
	grid,
	group,
	numberLine,
	placeChart,
	segment,
	table,
	text
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/01-number-sense/10-divisibility-rules.md
 * The pack-size table keeps the id `packs` so its rows fill in from step to
 * step. Splitting blocks is drawn with counters in rings (a ten) and a
 * 10 × 10 grid cut into four 25s (a hundred).
 */

type Entities = Record<string, Entity>;

const SIZES = ['2', '3', '4', '5', '6', '9', '10'] as const;
type Size = (typeof SIZES)[number];

/** Pack-size table with known answers filled in and the rest "?". */
function packs(known: Partial<Record<Size, '✓' | '✗'>>, x = 460, y = 60): Entities {
	return {
		packs: table(
			x,
			y,
			[['Pack size', 'None left over?'], ...SIZES.map((s) => [s, known[s] ?? '?'])],
			{ colW: [130, 170], rowH: 38, size: 18 }
		)
	};
}

const PLACES = ['Thousands', 'Hundreds', 'Tens', 'Ones'];
const chart7452 = (o: { highlight?: number[]; fade?: number[] } = {}) =>
	placeChart(40, 130, PLACES, ['7', '4', '5', '2'], o);

/** `n` counters in a row centred at (cx, y). */
function row(prefix: string, n: number, cx: number, y: number, gap: number, o = {}): Entities {
	const out: Entities = {};
	for (let i = 0; i < n; i++)
		out[`${prefix}${i}`] = counter(cx + (i - (n - 1) / 2) * gap, y, { r: 11, ...o });
	return out;
}

/** Multiples of 3 up to 60 as dots on the line: even ones orange, odd ones grey. */
const LINE = { x: 60, y: 250, width: 680, min: 0, max: 60 };

const digitSum = (n: number) =>
	String(n)
		.split('')
		.reduce((a, d) => a + Number(d), 0);

const lesson: LessonInput = {
	id: 'divisibility-rules',
	title: 'Divisibility rules (2, 3, 4, 5, 6, 9, 10)',
	summary:
		'Tell whether a huge number shares out evenly by looking only at its digits, and see why each test works.',
	minutes: 9,
	level: 'beginner',
	version: 1,
	requires: ['division-as-sharing', 'place-value'],
	metrics: [
		{ key: 'number', label: 'Number' },
		{ key: 'last2', label: 'Last two' },
		{ key: 'sum', label: 'Digit sum' },
		{ key: 'passes', label: 'Divides by' }
	],
	goals: [
		{ text: 'Explain the tests for 10, 2 and 5 using tens blocks', step: 3 },
		{ text: 'Explain the test for 4 using hundreds', step: 4 },
		{ text: 'Explain the digit-sum test for 3 and 9', step: 6 },
		{ text: 'Explain why 6 needs both the 2-test and the 3-test', step: 8 }
	],
	steps: [
		{
			short: 'The question',
			chapter: 'problem',
			title: 'Can 7452 sweets be packed evenly?',
			body: [
				'There are 7452 sweets. We want equal packs with nothing left over. A number <b>divides</b> another exactly when sharing leaves no remainder. Then we say the second number is <b>divisible</b> by the first.',
				"Which pack sizes work? Let's find tests that only look at the digits."
			],
			changes: ['+ place chart for 7452', '+ table of pack sizes, all "?"'],
			metrics: { number: 7452, last2: '?', sum: '?', passes: '?' },
			scene: {
				entities: {
					chart: chart7452(),
					...packs({})
				}
			}
		},
		{
			short: 'Tens',
			chapter: 'derive',
			title: 'Why only the last digit matters for 10',
			body: [
				'Use a smaller number first: 347. Every hundred is 10 tens, so the flats and rods are all <b>whole tens</b>. They pack into 10s perfectly.',
				'Only the ones are not yet in a ten. 347 has 7 ones, so 7 are left over. A number is divisible by 10 exactly when its <b>last digit is 0</b>.'
			],
			changes: ['+ blocks for 347', '+ outlines showing whole tens'],
			metrics: { number: 347, last2: '?', sum: '?', passes: '?' },
			scene: {
				entities: {
					eq: text(400, 70, '$347 = 340 + 7$', { size: 32 }),
					tens: group(290, 220, 520, 150, {
						style: 'box',
						tone: 'muted',
						dashed: true,
						label: 'whole tens: 340',
						labelPos: 'bottom'
					}),
					...blocks('b', { flats: 3, rods: 4 }, { x: 50, y: 160, s: 12 }),
					ones: group(660, 220, 90, 150, {
						style: 'box',
						tone: 'accent',
						filled: true,
						label: '7 left over',
						labelPos: 'bottom'
					}),
					...Object.fromEntries(
						Array.from({ length: 7 }, (_, i) => [
							`bu${i}`,
							block(642 + (i % 2) * 22, 250 - Math.floor(i / 2) * 24, 'unit', {
								s: 14,
								tone: 'accent'
							})
						])
					)
				}
			}
		},
		{
			short: 'Twos and fives',
			chapter: 'derive',
			title: 'A ten splits into 2s and into 5s',
			body: [
				'Ten is 5 pairs, and it is also 2 fives. So every ten, and every hundred, packs perfectly into 2s and into 5s. Again, <b>only the ones can cause trouble</b>.',
				'Divisible by 2: the last digit is 0, 2, 4, 6 or 8. These are the <b>even</b> digits: they split into pairs with none left over. The others (1, 3, 5, 7, 9) are <b>odd</b>. Divisible by 5: the last digit is 0 or 5. 347 ends in 7, so it passes neither.'
			],
			changes: ['+ one rod split into pairs and into fives'],
			metrics: { number: 347, last2: '?', sum: '?', passes: 'none' },
			scene: {
				entities: {
					eq: text(400, 60, '$10 = 5 \\times 2 = 2 \\times 5$', { size: 30 }),
					rod: block(30, 110, 'rod', { s: 22 }),
					rodLbl: text(41, 360, '10', { size: 18 }),
					...Object.fromEntries(
						[0, 1, 2, 3, 4].map((i) => [`pr${i}`, group(120 + i * 80, 160, 66, 40)])
					),
					...Object.fromEntries(
						Array.from({ length: 10 }, (_, i) => [
							`p${i}`,
							counter(120 + Math.floor(i / 2) * 80 + (i % 2 ? 15 : -15), 160, { r: 11 })
						])
					),
					...Object.fromEntries([0, 1].map((i) => [`fr${i}`, group(200 + i * 180, 270, 170, 44)])),
					...Object.fromEntries(
						Array.from({ length: 10 }, (_, i) => [
							`f${i}`,
							counter(200 + Math.floor(i / 5) * 180 + ((i % 5) - 2) * 30, 270, { r: 11 })
						])
					),
					pairsLbl: text(560, 160, '5 pairs', { size: 20, tone: 'accent' }),
					fivesLbl: text(560, 270, '2 fives', { size: 20, tone: 'accent' }),
					...Object.fromEntries(
						Array.from({ length: 7 }, (_, i) => [
							`bu${i}`,
							block(690 + (i % 2) * 22, 280 - Math.floor(i / 2) * 24, 'unit', {
								s: 14,
								tone: 'accent'
							})
						])
					),
					unitsLbl: text(708, 330, '7 ones', { size: 18, tone: 'accent' })
				}
			}
		},
		{
			short: 'Fours',
			chapter: 'derive',
			title: 'A hundred splits into 4s, a ten does not',
			body: [
				'A hundred is 4 groups of 25, so <b>every hundred packs into 4s</b>. So does every thousand, which is 10 hundreds.',
				'But a ten does not: 10 is two 4s and 2 left over. So the tens can cause trouble too. For 4, check the number made by the <b>last two digits</b>.'
			],
			changes: ['− 347 blocks', '+ a flat split into four 25s', '+ a rod failing to split into 4s'],
			metrics: { number: 7452, last2: 52, sum: '?', passes: '?' },
			scene: {
				entities: {
					hLbl: text(150, 85, '1 hundred', { size: 20 }),
					flat: grid(40, 110, 10, 10, {
						cell: 22,
						regions: [
							{ r0: 0, c0: 0, r1: 5, c1: 5, tone: 'blue', label: '25' },
							{ r0: 0, c0: 5, r1: 5, c1: 10, tone: 'teal', label: '25' },
							{ r0: 5, c0: 0, r1: 10, c1: 5, tone: 'teal', label: '25' },
							{ r0: 5, c0: 5, r1: 10, c1: 10, tone: 'blue', label: '25' }
						]
					}),
					hEq: text(150, 370, '$100 = 4 \\times 25$ ✓', { size: 24, tone: 'result' }),
					tLbl: text(580, 130, '1 ten', { size: 20 }),
					...Object.fromEntries([0, 1].map((i) => [`g${i}`, group(455 + i * 150, 200, 136, 44)])),
					...Object.fromEntries(
						Array.from({ length: 8 }, (_, i) => [
							`t${i}`,
							counter(455 + Math.floor(i / 4) * 150 + ((i % 4) - 1.5) * 30, 200, { r: 11 })
						])
					),
					...row('left', 2, 717, 200, 30, { tone: 'error' }),
					tEq: text(580, 290, '$10 = 4 \\times 2 + 2$ ✗', { size: 24, tone: 'error' })
				}
			}
		},
		{
			short: 'Test 7452 for 4',
			chapter: 'predict',
			title: 'Which part of 7452 decides the 4-test?',
			body: ['To test 7452 for 4, which do you check?'],
			revealBody: [
				'7452 is 7400 + 52. The 7400 is made of whole hundreds, so it packs into 4s. Only 52 needs checking, and $52 = 4 \\times 13$.',
				'So 7452 is divisible by 4. It ends in 2, so it is also divisible by 2, but not by 5 or 10.'
			],
			changes: ['~ place chart: last two digits glow', '~ table rows 2, 4, 5, 10 filled'],
			metrics: { number: 7452, last2: 52, sum: '?', passes: '?' },
			predict: {
				question: 'To test 7452 for 4, which do you check?',
				choices: [
					{
						text: 'the last digit, 2',
						hint: 'A ten does not pack into 4s, so the tens digit matters too.'
					},
					{ text: 'the last two digits, 52', correct: true },
					{
						text: 'all the digits added, 18',
						hint: 'Adding digits is a different test. A hundred packs into 4s, so only the last two digits matter.'
					}
				]
			},
			scene: { entities: { chart: chart7452(), ...packs({}) } },
			live: ({ revealed }) =>
				revealed
					? {
							scene: {
								entities: {
									chart: chart7452({ fade: [0, 1], highlight: [2, 3] }),
									bigLbl: text(130, 105, '7400: packs into 4s', { size: 15, tone: 'muted' }),
									lastLbl: text(310, 105, '52', { size: 20, tone: 'accent' }),
									eq: text(220, 320, '$52 = 4 \\times 13$ ✓', { size: 26, tone: 'result' }),
									...packs({ '2': '✓', '4': '✓', '5': '✗', '10': '✗' })
								}
							},
							metrics: { number: 7452, last2: 52, sum: '?', passes: '2, 4' }
						}
					: {}
		},
		{
			short: 'Threes and nines',
			chapter: 'derive',
			title: 'Every block is a pile of 9s plus one',
			body: [
				'$10 = 9 + 1$, $100 = 99 + 1$ and $1000 = 999 + 1$. The 9, 99 and 999 parts all pack into 9s, and into 3s, perfectly.',
				'So each block leaves exactly <b>one</b> extra unit. The leftovers are one per block, which is the <b>digit sum</b>: $7 + 4 + 5 + 2 = 18$. Since 18 packs into 9s and 3s, so does 7452.'
			],
			callout: {
				kind: 'tip',
				text: 'Divisible by 3: the digit sum is divisible by 3. Divisible by 9: the digit sum is divisible by 9. But 12 has digit sum 3, so it passes the 3-test and fails the 9-test.'
			},
			changes: [
				'+ blocks for 7452 split into 9s and single units',
				'~ single units gather into 18',
				'~ table rows 3 and 9 filled ✓'
			],
			metrics: { number: 7452, last2: 52, sum: 18, passes: '2, 3, 4, 9' },
			scene: {
				entities: {
					cube: block(62, 70, 'cube', { s: 7 }),
					flat: block(270, 98, 'flat', { s: 7 }),
					rod: block(487, 98, 'rod', { s: 7 }),
					unit: block(653, 147, 'unit', { s: 14 }),
					cubeEq: text(110, 200, '$1000 = 999 + 1$', { size: 18 }),
					flatEq: text(305, 200, '$100 = 99 + 1$', { size: 18 }),
					rodEq: text(490, 200, '$10 = 9 + 1$', { size: 18 }),
					unitEq: text(660, 200, '$1$', { size: 18 }),
					cubeN: text(110, 232, '7 of these', { size: 16, tone: 'muted' }),
					flatN: text(305, 232, '4 of these', { size: 16, tone: 'muted' }),
					rodN: text(490, 232, '5 of these', { size: 16, tone: 'muted' }),
					unitN: text(660, 232, '2 of these', { size: 16, tone: 'muted' }),
					nines: group(190, 330, 300, 70, {
						style: 'tray',
						tone: 'muted',
						label: 'packs into 9s'
					}),
					ninesTxt: text(190, 330, '999s, 99s and 9s', { size: 18, tone: 'muted' }),
					ones: group(590, 330, 290, 70, {
						style: 'tray',
						tone: 'result',
						label: 'one left from each block'
					}),
					...Object.fromEntries(
						Array.from({ length: 18 }, (_, i) => [
							`u${i}`,
							counter(494 + (i % 9) * 24, 318 + Math.floor(i / 9) * 24, {
								r: 9,
								tone: 'result'
							})
						])
					),
					sumEq: text(590, 395, '$7 + 4 + 5 + 2 = 18$', { size: 20, tone: 'result' })
				}
			}
		},
		{
			short: 'The trap',
			chapter: 'insight',
			title: 'Ending in 4 is not enough',
			body: [
				'Does 134 divide by 4? It ends in 4, so it is tempting to say yes.',
				'But tens do not pack into 4s, so you must check 34, not 4. 34 is eight 4s and 2 left over. So 134 is <b>not</b> divisible by 4.'
			],
			callout: {
				kind: 'warn',
				text: 'For 4, always check the last <b>two</b> digits. A last digit that divides by 4 proves nothing.'
			},
			changes: ['+ 134 with blocks', '+ 34 split into 4s with 2 left over'],
			metrics: { number: 134, last2: 34, sum: 8, passes: 2 },
			scene: {
				entities: {
					// 134 is drawn as "13" + "4" so the ring can be centred on the last digit.
					num: text(140, 80, '13', { size: 48, anchor: 'end' }),
					num4: text(166, 80, '4', { size: 48 }),
					ring: circle(166, 80, 24, { tone: 'error' }),
					tempt: text(330, 80, 'ends in 4 ✓?', { size: 22, tone: 'muted' }),
					strike: segment(255, 80, 405, 80, { tone: 'error', width: 3 }),
					hund: block(40, 150, 'flat', { s: 12, ghost: true }),
					hundLbl: text(100, 292, '100: packs into 4s', { size: 15, tone: 'muted' }),
					...blocks('t', { rods: 3, units: 4 }, { x: 190, y: 150, s: 12, tone: 'accent' }),
					lastLbl: text(230, 292, '34', { size: 20, tone: 'accent' }),
					...Object.fromEntries(
						Array.from({ length: 8 }, (_, g) => [
							`g${g}`,
							group(380 + (g % 4) * 100, 170 + Math.floor(g / 4) * 60, 90, 36)
						])
					),
					...Object.fromEntries(
						Array.from({ length: 32 }, (_, i) => {
							const g = Math.floor(i / 4);
							return [
								`c${i}`,
								counter(380 + (g % 4) * 100 + ((i % 4) - 1.5) * 20, 170 + Math.floor(g / 4) * 60, {
									r: 8
								})
							];
						})
					),
					...row('left', 2, 575, 290, 30, { tone: 'error', r: 9 }),
					leftLbl: text(680, 290, '2 left over', { size: 16, tone: 'error' }),
					eq: text(400, 380, '$134 = 4 \\times 33 + 2$ ✗', { size: 26, tone: 'error' })
				}
			}
		},
		{
			short: 'Sixes',
			chapter: 'derive',
			title: '6 needs both 2 and 3',
			body: [
				'Count in 3s: 3, 6, 9, 12, 15, 18… They go odd, even, odd, even. Each step adds 3, which is one pair plus one single. That single either partners a lone counter or is left alone, so odd and even take turns.',
				'The even ones are 6, 12, 18, 24, 30, which is counting in 6s. So a number is divisible by 6 exactly when it passes <b>both</b> the 2-test and the 3-test. 7452 is even with digit sum 18, so it passes.'
			],
			callout: {
				kind: 'tip',
				text: "Two tests together don't always combine this way: 12 passes both the 2-test and the 4-test, but $12 \\div 8$ leaves 4 over."
			},
			changes: [
				'− 134 scene',
				'+ number line with multiples of 3, even ones coloured',
				'~ table row 6 filled ✓'
			],
			metrics: { number: 7452, last2: 52, sum: 18, passes: '2, 3, 4, 6, 9' },
			interact: {
				kind: 'slider',
				controls: [{ key: 'n', label: 'Number', min: 1, max: 60, value: 18 }]
			},
			scene: { entities: {} },
			live: (v) => {
				const n = Math.round(Number(v.n));
				const even = n % 2 === 0;
				const by3 = digitSum(n) % 3 === 0;
				const by6 = n % 6 === 0;
				const badge = (ok: boolean) => (ok ? 'result' : 'muted');
				const mult: Entities = {};
				for (let m = 3; m <= 60; m += 3)
					mult[`m${m}`] = dot(at(LINE, m), LINE.y, {
						r: 7,
						tone: m % 2 === 0 ? 'given' : 'muted'
					});
				return {
					scene: {
						entities: {
							b2: text(170, 80, `even? ${even ? '✓' : '✗'}`, { size: 22, tone: badge(even) }),
							b3: text(400, 80, `digit sum ÷ 3? ${by3 ? '✓' : '✗'}`, {
								size: 22,
								tone: badge(by3)
							}),
							b6: text(630, 80, `÷ 6? ${by6 ? '✓' : '✗'}`, { size: 22, tone: badge(by6) }),
							sumLbl: text(400, 120, `digit sum of ${n} = ${digitSum(n)}`, {
								size: 16,
								tone: 'muted',
								bold: false
							}),
							line: numberLine({ ...LINE, step: 3, labelEvery: 2 }),
							...mult,
							pick: dot(at(LINE, n), LINE.y, {
								r: 11,
								tone: by6 ? 'result' : 'blue',
								label: String(n)
							}),
							note: text(400, 350, 'even multiples of 3 = multiples of 6', {
								size: 22,
								tone: 'accent'
							})
						}
					}
				};
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>10: last digit 0. 2: last digit even. 5: last digit 0 or 5. (Tens always pack, so only the ones matter.)</li><li>4: the last two digits divide by 4. (Hundreds always pack into 4s.)</li><li>3 and 9: the digit sum divides by 3 or by 9. (Each block is a pile of 9s plus one.)</li><li>6: passes the 2-test and the 3-test.</li><li>So 7452 sweets pack evenly into 2s, 3s, 4s, 6s and 9s, but not 5s or 10s.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: factors and multiples, every way a number can be split into equal groups.'
			},
			changes: ['~ table complete'],
			metrics: { number: 7452, last2: 52, sum: 18, passes: '2, 3, 4, 6, 9' },
			scene: {
				entities: {
					packs: table(
						50,
						60,
						[
							['Pack size', 'None left over?', 'Why'],
							['2', '✓', 'last digit 2 is even'],
							['3', '✓', 'digit sum 18'],
							['4', '✓', 'last two digits: $52 = 4 \\times 13$'],
							['5', '✗', 'last digit is not 0 or 5'],
							['6', '✓', 'passes the 2-test and the 3-test'],
							['9', '✓', 'digit sum 18'],
							['10', '✗', 'last digit is not 0']
						],
						{ colW: [130, 170, 400], rowH: 40, size: 18 }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Is 4,815 divisible by 9?',
			choices: [
				{ text: 'No, because it ends in 5' },
				{ text: 'Yes, because its digits add up to 18', correct: true },
				{ text: 'No, because it is odd' }
			],
			explain: '$4 + 8 + 1 + 5 = 18$, and 18 is divisible by 9, so 4,815 is too.'
		},
		{
			kind: 'choice',
			question: 'Which of these numbers is divisible by 6?',
			choices: [{ text: '226' }, { text: '135' }, { text: '234', correct: true }, { text: '304' }],
			explain:
				'234 is even and its digits add to 9 (a multiple of 3), so it passes both tests. 135 is odd; 226 and 304 fail the 3-test.'
		}
	]
};

export default lesson;
