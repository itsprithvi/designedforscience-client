import type { Entity, Tone } from '@dfs/engine';
import {
	circle,
	counter,
	grid,
	group,
	panel,
	segment,
	text,
	type GridRegion
} from '@dfs/kit-math-2d';
import { tapped } from '../../../live';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/01-number-sense/12-prime-and-composite.md
 * The 1–100 sieve is built from a 10 × 10 `grid`: crossed cells are tinted
 * regions with a slash in the colour of the prime that crossed them, each
 * number is a `text`, and primes get a `circle`. Chairs are counters
 * a0…a11 (12) and b0…b6 (7) so they slide between steps.
 */

type Entities = Record<string, Entity>;

const CELL = 36;
const SX = 30;
const SY = 45;
const PRIMES = [2, 3, 5, 7];
const CROSS_TONE: Record<number, Tone> = { 2: 'blue', 3: 'teal', 5: 'given', 7: 'accent' };
const ALL_PRIMES = [
	2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97
];

/** The even numbers 2 crosses out. */
const EVENS = Array.from({ length: 49 }, (_, i) => 4 + 2 * i);

const cellX = (n: number) => SX + ((n - 1) % 10) * CELL;
const cellY = (n: number) => SY + Math.floor((n - 1) / 10) * CELL;

/** Which sieve prime crosses `n` (its smallest prime factor among 2, 3, 5, 7), if any. */
const crosser = (n: number) => PRIMES.find((p) => n > p && n % p === 0);

/**
 * The sieve after `rounds` primes (2, 3, 5, 7) have been used.
 * `picked` limits the crossing in the current round to those numbers (for the taps);
 * `finished` circles every remaining number; `ring` marks one cell.
 */
function sieve(
	rounds: number,
	o: { picked?: number[]; finished?: boolean; glow?: boolean; ring?: number } = {}
): Entities {
	const out: Entities = {};
	const regions: GridRegion[] = [];
	const used = PRIMES.slice(0, rounds);
	const current = used[used.length - 1];
	if (rounds > 0) regions.push({ r0: 0, c0: 0, r1: 1, c1: 1, tone: 'muted' });
	for (let n = 2; n <= 100; n++) {
		const p = crosser(n);
		const crossed =
			p !== undefined &&
			used.includes(p) &&
			(p !== current || o.picked === undefined || o.picked.includes(n));
		const r = Math.floor((n - 1) / 10);
		const c = (n - 1) % 10;
		if (crossed) {
			regions.push({ r0: r, c0: c, r1: r + 1, c1: c + 1, tone: CROSS_TONE[p]! });
			out[`x${n}`] = segment(cellX(n) + 6, cellY(n) + CELL - 6, cellX(n) + CELL - 6, cellY(n) + 6, {
				tone: CROSS_TONE[p],
				width: 2
			});
		} else if (o.glow && n > 7 && p === undefined) {
			regions.push({ r0: r, c0: c, r1: r + 1, c1: c + 1, tone: 'result' });
		}
		const circled = used.includes(n) || (o.finished && p === undefined);
		if (circled)
			out[`o${n}`] = circle(cellX(n) + CELL / 2, cellY(n) + CELL / 2, 15, { tone: 'result' });
	}
	out.sieve = grid(SX, SY, 10, 10, { cell: CELL, regions });
	for (let n = 1; n <= 100; n++)
		out[`n${n}`] = text(cellX(n) + CELL / 2, cellY(n) + CELL / 2, String(n), {
			size: 14,
			bold: false,
			w: CELL
		});
	if (o.ring)
		out.ring = circle(cellX(o.ring) + CELL / 2, cellY(o.ring) + CELL / 2, 22, {
			tone: 'error',
			dashed: true
		});
	return out;
}

/** Numbers 1–100 not crossed out after `rounds` primes (1 counts as crossed once the sieve starts). */
function notCrossed(rounds: number, picked?: number[]) {
	const used = PRIMES.slice(0, rounds);
	const current = used[used.length - 1];
	let left = rounds > 0 ? 99 : 100;
	for (let n = 2; n <= 100; n++) {
		const p = crosser(n);
		if (
			p !== undefined &&
			used.includes(p) &&
			(p !== current || picked === undefined || picked.includes(n))
		)
			left--;
	}
	return left;
}

/** `n` chairs a0… / b0… in rows of `cols`, top-left at (x, y). */
function chairs(
	prefix: string,
	n: number,
	cols: number,
	x: number,
	y: number,
	gap: number,
	r = 14
): Entities {
	const out: Entities = {};
	for (let i = 0; i < n; i++)
		out[`${prefix}${i}`] = counter(x + (i % cols) * gap, y + Math.floor(i / cols) * gap, {
			r,
			style: 'cube',
			tone: 'given'
		});
	return out;
}

/** Factor chips in a row centred at (cx, y). */
function chips(prefix: string, values: number[], cx: number, y: number, gap: number, r = 17) {
	const out: Entities = {};
	values.forEach((v, i) => {
		out[`${prefix}${v}`] = counter(cx + (i - (values.length - 1) / 2) * gap, y, {
			r,
			text: String(v),
			tone: 'result'
		});
	});
	return out;
}

/** A failed attempt: full rows faded, the leftover chair red. */
function attempt(prefix: string, rows: number, per: number, cx: number, y: number): Entities {
	const out: Entities = {};
	let k = 0;
	for (let r = 0; r < rows; r++)
		for (let c = 0; c < per; c++, k++)
			out[`${prefix}${k}`] = counter(cx + (c - (per - 1) / 2) * 38, y + r * 38, {
				r: 13,
				style: 'cube',
				tone: 'given',
				opacity: 0.45
			});
	out[`${prefix}${k}`] = counter(cx - ((per - 1) / 2) * 38, y + rows * 38, {
		r: 13,
		style: 'cube',
		tone: 'error'
	});
	return out;
}

const lesson: LessonInput = {
	id: 'prime-and-composite',
	title: 'Primes and the Sieve of Eratosthenes',
	summary:
		'Some numbers can be arranged into many rectangles, some into only one. Find every prime up to 100 with a 2,000-year-old sieve.',
	minutes: 9,
	level: 'beginner',
	version: 1,
	requires: ['divisibility-rules', 'factors-and-multiples'],
	metrics: [
		{ key: 'n', label: 'Number' },
		{ key: 'factors', label: 'Factors' },
		{ key: 'left', label: 'Not crossed' },
		{ key: 'primes', label: 'Primes found' }
	],
	goals: [
		{ text: 'Use rectangles to compare the factors of 12 and 7', step: 3 },
		{ text: 'Tell prime, composite and the special number 1 apart', step: 4 },
		{ text: 'Run the Sieve of Eratosthenes on 1–100', step: 7 },
		{ text: 'Explain why the sieve can stop after 7', step: 8 }
	],
	steps: [
		{
			short: 'The question',
			chapter: 'problem',
			title: "Why do 12 chairs make neat rows, but 7 don't?",
			body: [
				'You want to set out chairs in a <b>rectangle</b>: equal rows, every row full, at least one row.',
				'12 chairs can do this in several ways. 7 chairs seem stuck in a single line. What is different about 7?'
			],
			changes: ['+ 12 counters in a row', '+ 7 counters in a row', '+ question'],
			metrics: { n: '?', factors: '?', left: '?', primes: '?' },
			scene: {
				entities: {
					q: text(400, 70, 'Other neat rectangles? 12: ? · 7: ?', { size: 28, tone: 'unknown' }),
					l12: text(70, 180, '12', { size: 26 }),
					...chairs('a', 12, 12, 125, 180, 50),
					l7: text(70, 300, '7', { size: 26 }),
					...chairs('b', 7, 7, 125, 300, 50)
				}
			}
		},
		{
			short: 'Rectangles of 12',
			chapter: 'explore',
			title: 'Every rectangle gives two factors',
			body: [
				'12 chairs make 1 row of 12, 2 rows of 6, or 3 rows of 4. Turning a rectangle on its side (6 rows of 2) gives the same pair again.',
				'As you saw in the last lesson, the side lengths of these rectangles are the <b>factors</b> of 12: 1, 2, 3, 4, 6 and 12. That is 6 factors.'
			],
			changes: ['~ 12 counters form three rectangles', '+ factor chips 1, 2, 3, 4, 6, 12'],
			metrics: { n: 12, factors: 6, left: '?', primes: '?' },
			scene: {
				entities: {
					r1: grid(30, 100, 1, 12, { cell: 24, dots: true, tone: 'given' }),
					r1Lbl: text(174, 150, '$1 \\times 12$', { size: 18 }),
					r2: grid(370, 90, 2, 6, { cell: 30, dots: true, tone: 'given' }),
					r2Lbl: text(460, 170, '$2 \\times 6$', { size: 18 }),
					...chairs('a', 12, 4, 610, 80, 34, 12),
					r3Lbl: text(661, 200, '$3 \\times 4$', { size: 18 }),
					work: panel(40, 240, 300, [
						'$1 \\times 12 = 12$',
						'$2 \\times 6 = 12$',
						'$3 \\times 4 = 12$'
					]),
					...chips('k', [1, 2, 3, 4, 6, 12], 580, 310, 60)
				}
			}
		},
		{
			short: 'Rectangles of 7',
			chapter: 'explore',
			title: '7 makes only one rectangle',
			body: [
				'Try 7 chairs in 2 rows: one is left over. In 3 rows: one left over. 4, 5 and 6 rows fail too.',
				'The only rectangle is 1 row of 7. So 7 has only two factors: 1 and 7.'
			],
			changes: ['+ failed rectangle attempts (fade out)', '+ factor chips 1, 7'],
			metrics: { n: 7, factors: 2, left: '?', primes: '?' },
			scene: {
				entities: {
					tryA: text(220, 70, '2 rows: 1 left over', { size: 18, tone: 'error' }),
					...attempt('ta', 2, 3, 220, 110),
					tryB: text(580, 70, '3 rows: 1 left over', { size: 18, tone: 'error' }),
					...attempt('tb', 3, 2, 580, 100),
					...chairs('b', 7, 7, 220, 310, 60),
					oneLbl: text(400, 270, '$1 \\times 7$', { size: 22 }),
					...chips('k', [1, 7], 400, 385, 60)
				}
			}
		},
		{
			short: 'Names',
			chapter: 'insight',
			title: 'Prime, composite, and the odd one out: 1',
			body: [
				'A <b>prime number</b> is a whole number with <b>exactly two</b> factors: 1 and itself. 7 is prime. A <b>composite number</b> has more than two factors, so it makes a real rectangle with at least 2 rows. 12 is composite.',
				'What about 1? Its only factor is 1. One factor is not two, so <b>1 is not prime</b>. It is not composite either.'
			],
			callout: {
				kind: 'warn',
				text: '1 is neither prime nor composite. This is not a guess: with only one factor, it fails the "exactly two" test.'
			},
			changes: ['+ three category boxes holding 7, 12 and 1'],
			metrics: { n: 1, factors: 1, left: '?', primes: '?' },
			scene: {
				entities: {
					boxP: group(150, 250, 240, 270, {
						style: 'box',
						tone: 'result',
						label: 'Prime: exactly 2 factors'
					}),
					boxC: group(400, 250, 240, 270, {
						style: 'box',
						tone: 'blue',
						label: 'Composite: more than 2 factors'
					}),
					boxN: group(650, 250, 220, 270, { style: 'box', tone: 'muted', label: 'Neither' }),
					n7: text(150, 160, '7', { size: 36 }),
					...chairs('b', 7, 7, 72, 245, 26, 10),
					...chips('p', [1, 7], 150, 330, 44, 15),
					n12: text(400, 160, '12', { size: 36 }),
					...chairs('a', 12, 4, 361, 210, 26, 10),
					...chips('c', [1, 2, 3, 4, 6, 12], 400, 330, 34, 14),
					n1: text(650, 160, '1', { size: 36 }),
					one: counter(650, 245, { r: 10, style: 'cube', tone: 'given' }),
					...chips('u', [1], 650, 330, 44, 15)
				}
			}
		},
		{
			short: 'The sieve: 2',
			chapter: 'technique',
			title: 'Cross out everything that 2 can split',
			body: [
				'The <b>Sieve of Eratosthenes</b> (er-a-TOS-the-neez), from ancient Greece, finds primes by crossing out every number that can’t be one. First cross out 1.',
				'2 has factors 1 and 2 only, so circle it: <b>2 is prime</b>. Every other even number has 2 as a factor as well, so it has more than two factors. Cross them all out.'
			],
			callout: {
				kind: 'tip',
				text: '2 is the only even prime. Every other even number has at least three factors: 1, 2 and itself.'
			},
			changes: ['+ 1–100 grid', '~ 1 greyed', '~ 2 circled', '~ 49 even numbers crossed'],
			metrics: { n: 2, factors: 2, left: 50, primes: 1 },
			interact: {
				kind: 'tap',
				key: 'crossed',
				label: 'Tap three multiples of 2 to cross them out',
				mode: 'many',
				targets: Array.from({ length: 100 }, (_, i) => `n${i + 1}`),
				answer: EVENS.map((n) => `n${n}`),
				hints: [
					{ targets: ['n1'], text: '1 is already greyed out: it is neither prime nor composite.' },
					{
						targets: ['n2'],
						text: '2 is prime, so it stays circled. Cross out the other even numbers.'
					}
				],
				otherHint: 'That number is odd, so 2 does not split it. Tap an even number.'
			},
			scene: { entities: {} },
			live: (v) => {
				const taps = tapped(v.crossed).map((id) => Number(id.slice(1)));
				// After three correct taps the rest are crossed automatically.
				const picked = taps.length >= 3 ? undefined : taps;
				const list = [...(picked ?? [])].sort((a, b) => a - b).join(', ');
				return {
					scene: {
						entities: {
							...sieve(1, { picked }),
							key: panel(410, 110, 370, [
								'1: neither, so greyed',
								'2: prime, so circled',
								picked === undefined
									? 'crossed: 4, 6, …, 100'
									: list
										? `crossed: ${list}`
										: 'crossed: none yet'
							])
						}
					},
					metrics: { n: 2, factors: 2, left: notCrossed(1, picked), primes: 1 }
				};
			}
		},
		{
			short: 'The sieve: 3',
			chapter: 'explore',
			title: 'Next, 3',
			body: [
				'The next number not crossed out is 3. Nothing smaller split it, so <b>3 is prime</b>. Circle it, then cross out its <b>multiples</b>, the numbers you land on counting in 3s, that are still there: 9, 15, 21, and so on.',
				'Notice that odd numbers like 9, 15 and 21 have now gone. Being odd does not make a number prime. You can skip 4: anything that 4 splits, 2 already split.'
			],
			changes: ['~ 3 circled', '~ 16 more multiples of 3 crossed'],
			metrics: { n: 3, factors: 2, left: 34, primes: 2 },
			scene: {
				entities: {
					...sieve(2),
					key: panel(410, 110, 370, ['3: prime, so circled', 'crossed: 9, 15, 21, …, 99']),
					note: text(600, 290, '4 is gone: its multiples were crossed with 2', {
						size: 14,
						tone: 'muted',
						bold: false
					})
				}
			}
		},
		{
			short: 'The sieve: 5 and 7',
			chapter: 'explore',
			title: 'Then 5, then 7',
			body: [
				'Circle 5 and cross out the multiples of 5 that are still there: 25, 35, 55, 65, 85, 95.',
				'Circle 7 and do the same: only 49, 77 and 91 are left to cross out. Every other multiple of 7 below 100 was already gone.'
			],
			changes: ['~ 5 and 7 circled', '~ 9 more numbers crossed'],
			metrics: { n: 7, factors: 2, left: 25, primes: 4 },
			scene: {
				entities: {
					...sieve(4, { glow: true }),
					key: panel(
						410,
						110,
						370,
						['5: crossed 25, 35, 55, 65, 85, 95', '7: crossed 49, 77, 91'],
						{
							size: 16
						}
					)
				}
			}
		},
		{
			short: 'Why stop now',
			chapter: 'derive',
			title: 'Why every number left is prime',
			body: [
				'A composite number makes a rectangle with at least 2 rows. Its <b>shorter side</b> is at most as long as its longer side. If the shorter side were 11 or more, the rectangle would hold at least $11 \\times 11 = 121$ counters. That is more than 100.',
				'So every composite number up to 100 has a shorter side from 2 to 10. Each of 2, 3, …, 10 is a multiple of 2, 3, 5 or 7, so the composite number is too, and it has been crossed out. Whatever is left must be prime. There are <b>25 primes</b> below 100.'
			],
			changes: ['+ 11 × 11 rectangle', '~ remaining 21 numbers circled'],
			metrics: { n: '?', factors: '?', left: 25, primes: 25 },
			scene: {
				entities: {
					...sieve(4, { finished: true }),
					big: grid(470, 120, 11, 11, { cell: 20, dots: true, tone: 'blue' }),
					bigLbl: text(590, 90, 'smallest rectangle with both sides 11 or more: 121', {
						size: 14,
						bold: false
					}),
					count: text(580, 380, '25 primes below 100', { size: 24, tone: 'result' })
				}
			}
		},
		{
			short: 'Is 91 prime?',
			chapter: 'predict',
			title: 'Is 91 prime?',
			body: ['91 is odd. It fails the tests for 2, 3 (digit sum 10) and 5. It looks prime.'],
			revealBody: [
				'But it makes a rectangle: <b>7 rows of 13</b>. So 91 is composite. The sieve caught it in the 7 round.'
			],
			callout: {
				kind: 'insight',
				text: 'To check a number, try dividing by the primes 2, 3, 5, 7, … and stop when the prime times itself is bigger than the number.'
			},
			changes: ['+ 91 as a 7 × 13 rectangle'],
			metrics: { n: 91, factors: '?', left: 25, primes: 25 },
			predict: {
				question: 'Is 91 prime?',
				choices: [
					{ text: 'Yes', hint: 'Try dividing by 7.' },
					{ text: 'No', correct: true }
				]
			},
			scene: { entities: {} },
			live: ({ revealed }) => ({
				scene: {
					entities: {
						...sieve(4, { finished: true, ring: revealed ? 91 : undefined }),
						big91: text(590, 110, revealed ? '$91 = 7 \\times 13$' : '91', {
							size: revealed ? 34 : 56,
							tone: revealed ? 'error' : 'unknown'
						}),
						...(revealed
							? {
									rect: grid(450, 200, 7, 13, {
										cell: 22,
										dots: true,
										tone: 'blue',
										topLabel: '13',
										leftLabel: '7'
									})
								}
							: {})
					}
				},
				metrics: { n: 91, factors: revealed ? 4 : '?', left: 25, primes: 25 }
			})
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A factor divides a number with nothing left over.</li><li>Prime: exactly two factors (1 and itself). Composite: more than two.</li><li>1 is neither. 2 is the only even prime.</li><li>The sieve circles each prime and crosses out its multiples.</li><li>Up to 100 you only need 2, 3, 5 and 7, because $11 \\times 11 = 121$. There are 25 primes below 100.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: break any number down into its primes with a factor tree.'
			},
			changes: ['~ final sieve'],
			metrics: { n: '?', factors: '?', left: 25, primes: 25 },
			scene: {
				entities: {
					...sieve(4, { finished: true }),
					list: panel(
						430,
						90,
						340,
						[0, 5, 10, 15, 20].map((i) => ALL_PRIMES.slice(i, i + 5).join(', ')),
						{ title: '25 primes below 100' }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Which of these numbers is prime?',
			choices: [{ text: '27' }, { text: '21' }, { text: '1' }, { text: '29', correct: true }],
			explain:
				'29 has exactly two factors, 1 and 29. $27 = 3 \\times 9$ and $21 = 3 \\times 7$; 1 has only one factor.'
		},
		{
			kind: 'choice',
			question: 'Why is 1 not a prime number?',
			choices: [
				{ text: 'It is odd' },
				{ text: 'It has only one factor, not exactly two', correct: true },
				{ text: 'Nothing divides into it' }
			],
			explain: 'A prime has exactly two factors (1 and itself). 1 has just one.'
		}
	]
};

export default lesson;
