import type { Entity } from '@dfs/engine';
import {
	at,
	circle,
	counter,
	dot,
	grid,
	interval,
	jump,
	numberLine,
	panel,
	segment,
	table,
	text
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/01-number-sense/11-factors-and-multiples.md
 * Students are counters s0…s35 (they slide from the cloud into rectangles).
 * Factor chips are counters keyed by value (f1…f36). The arcs joining
 * factor pairs are drawn as nested braces; the square's self-pair is a
 * dashed ring around the 6 chip.
 */

type Entities = Record<string, Entity>;

const FACTORS_36 = [1, 2, 3, 4, 6, 9, 12, 18, 36];

/** Factor chips of 36 in their slots; only `show` are drawn. */
function chips36(
	show: number[],
	o: { x?: number; y?: number; gap?: number; r?: number } = {}
): Entities {
	const { x = 208, y = 380, gap = 48, r = 17 } = o;
	const out: Entities = {};
	FACTORS_36.forEach((f, i) => {
		if (show.includes(f))
			out[`f${f}`] = counter(x + i * gap, y, { r, text: String(f), tone: 'given' });
	});
	return out;
}

/** Students s0… as `rows` × `cols`, top-left counter at (x, y). */
function students(rows: number, cols: number, x: number, y: number, gap: number, r = 11) {
	const out: Entities = {};
	for (let i = 0; i < rows * cols; i++)
		out[`s${i}`] = counter(x + (i % cols) * gap, y + Math.floor(i / cols) * gap, {
			r,
			tone: 'blue'
		});
	return out;
}

/** A loose cloud of 36 students (a jittered 9 × 4 block). */
function cloud(): Entities {
	const out: Entities = {};
	for (let i = 0; i < 36; i++) {
		const c = i % 9;
		const r = Math.floor(i / 9);
		const jx = ((i * 37) % 23) - 11;
		const jy = ((i * 53) % 19) - 9;
		out[`s${i}`] = counter(190 + c * 52 + jx, 190 + r * 52 + jy, { r: 14, tone: 'blue' });
	}
	return out;
}

/** Braces joining factor pairs of 36 above chips at y = `cy` (gap 60 from x 160). */
function pairArcs(x0: number, gap: number, cy: number, spacing: number): Entities {
	const pairs: [number, number][] = [
		[3, 5],
		[2, 6],
		[1, 7],
		[0, 8]
	];
	const out: Entities = {};
	pairs.forEach(([a, b], k) => {
		out[`arc${k}`] = interval(x0 + a * gap, x0 + b * gap, cy - 30 - k * spacing, {
			style: 'brace',
			tone: 'accent'
		});
	});
	return out;
}

/** Number line with jumps of `s` from 0 and labelled landing dots up to `max`. */
function multiplesLine(
	prefix: string,
	s: number,
	line: { x: number; y: number; width: number; min: number; max: number },
	o: { upto?: number; hot?: number[]; labels?: boolean; jumps?: boolean } = {}
): Entities {
	const out: Entities = {};
	const upto = o.upto ?? line.max;
	for (let k = 1; k * s <= upto; k++) {
		const v = k * s;
		if (o.jumps !== false)
			out[`${prefix}j${k}`] = jump(at(line, v - s), at(line, v), line.y, { tone: 'accent' });
		out[`${prefix}d${k}`] = dot(at(line, v), line.y, {
			r: 7,
			tone: o.hot?.includes(v) ? 'result' : 'given',
			label: o.labels === false ? undefined : String(v),
			labelPos: 'below'
		});
	}
	return out;
}

const lesson: LessonInput = {
	id: 'factors-and-multiples',
	title: 'Factors and multiples',
	summary:
		'Factors split a number into equal groups, multiples come from counting in equal steps: two views of one multiplication.',
	minutes: 8,
	level: 'beginner',
	version: 1,
	requires: ['division-as-sharing'],
	metrics: [
		{ key: 'n', label: 'Number' },
		{ key: 'pairs', label: 'Pairs' },
		{ key: 'count', label: 'Factors' },
		{ key: 'step', label: 'Step' }
	],
	goals: [
		{ text: 'Find all factor pairs of a number with rectangles, and know when to stop', step: 3 },
		{ text: 'List multiples by counting in equal steps on a number line', step: 5 },
		{ text: 'Say "is a factor of" and "is a multiple of" correctly, both ways round', step: 7 },
		{ text: 'Spot common factors and common multiples of two numbers', step: 8 }
	],
	steps: [
		{
			short: 'The question',
			chapter: 'problem',
			title: 'What team sizes work for 36 students?',
			body: [
				'A coach has 36 students. She wants every team to be the same size, with nobody left out.',
				"Teams of 2 work. Teams of 5 don't: one student would be left over. Which team sizes work, and how can you be sure you found them all?"
			],
			changes: ['+ 36 counters', '+ question'],
			metrics: { n: 36, pairs: '?', count: '?', step: '?' },
			scene: {
				entities: {
					...cloud(),
					q: text(400, 80, 'Teams of ? with nobody left out', { size: 30, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Rectangles',
			chapter: 'explore',
			title: 'Each rectangle gives a factor pair',
			body: [
				'Arrange the students in a rectangle: equal rows, every row full. 1 row of 36 works. So does 2 rows of 18.',
				'A <b>factor</b> of 36 is a whole number that divides 36 with nothing left over. Each rectangle gives two factors at once: a <b>factor pair</b>. So 1, 36, 2 and 18 are factors.'
			],
			callout: {
				kind: 'concept',
				text: '1 and the number itself are always a factor pair: one long row.'
			},
			changes: [
				'~ counters form 1 × 36, then 2 × 18',
				'+ panel lines',
				'+ factor chips 1, 2, 18, 36'
			],
			metrics: { n: 36, pairs: 2, count: 4, step: '?' },
			scene: {
				entities: {
					long: grid(40, 70, 1, 36, {
						cell: 20,
						dots: true,
						tone: 'blue',
						topLabel: '1 row of 36'
					}),
					...students(2, 18, 145, 170, 30),
					twoLbl: text(400, 140, '2 rows of 18', { size: 17 }),
					work: panel(40, 250, 300, ['$1 \\times 36 = 36$', '$2 \\times 18 = 36$']),
					...chips36([1, 2, 18, 36], { x: 400, y: 300, gap: 45 })
				}
			}
		},
		{
			short: 'Searching in order',
			chapter: 'derive',
			title: 'Try 1, 2, 3… and stop when the pairs meet',
			body: [
				'Try each number of rows in order. 3 rows of 12 works, 4 rows of 9 works, 5 rows fails, 6 rows of 6 works.',
				'Now the two numbers have met. If you tried 9 rows, you would get 9 rows of 4: the <b>4 × 9 rectangle turned on its side</b>. Every pair after this point is one you already have, so you can stop.'
			],
			callout: {
				kind: 'tip',
				text: 'Stop when the number you try, times itself, is bigger than your number. For 36, $7 \\times 7 = 49$ is too big, so 6 is the last one to try.'
			},
			changes: ['+ search table', '~ rectangles 3 × 12, 4 × 9, 6 × 6', '~ factor chips close in'],
			metrics: { n: 36, pairs: 5, count: '?', step: '?' },
			scene: {
				entities: {
					search: table(
						40,
						50,
						[
							['Try', 'Rows of', 'Pair?'],
							['1', '36', '✓'],
							['2', '18', '✓'],
							['3', '12', '✓'],
							['4', '9', '✓'],
							['5', '7, 1 left', '✗'],
							['6', '6', '✓']
						],
						{ colW: [70, 110, 70], rowH: 34, size: 16, highlightRow: 6 }
					),
					...students(6, 6, 440, 80, 32),
					sqLbl: text(520, 50, '6 rows of 6', { size: 18 }),
					...chips36(FACTORS_36, { x: 400, y: 330, gap: 45 })
				}
			}
		},
		{
			short: 'Count them',
			chapter: 'predict',
			title: 'How many factors does 36 have?',
			body: [
				'36 has 5 factor pairs. Four pairs have two different numbers. But the 6 × 6 square pairs 6 with <b>itself</b>, so 6 is counted once.'
			],
			revealBody: [
				'That gives $4 \\times 2 + 1 = 9$ factors. The coach can use teams of 1, 2, 3, 4, 6, 9, 12, 18 or 36.'
			],
			callout: {
				kind: 'insight',
				text: 'A number has an odd number of factors exactly when one of its rectangles is a square.'
			},
			changes: ['+ arcs joining factor pairs', '~ count revealed'],
			metrics: { n: 36, pairs: 5, count: '?', step: '?' },
			predict: {
				question: '36 has 5 factor pairs. How many factors is that?',
				choices: [
					{ text: '10', hint: 'Look at the 6 × 6 square. Is 6 two different factors?' },
					{ text: '9', correct: true },
					{ text: '5', hint: 'Each pair usually gives two factors.' }
				]
			},
			scene: { entities: {} },
			live: ({ revealed }) => ({
				scene: {
					entities: {
						...pairArcs(160, 60, 330, 45),
						...chips36(FACTORS_36, { x: 160, y: 330, gap: 60, r: 20 }),
						self: circle(400, 330, 28, { tone: 'accent', dashed: true }),
						selfLbl: text(400, 378, '$6 \\times 6$', { size: 18, tone: 'accent' }),
						count: revealed
							? text(400, 415, '9 factors', { size: 24, tone: 'result' })
							: text(400, 415, '? factors', { size: 24, tone: 'unknown' })
					}
				},
				metrics: { n: 36, pairs: 5, count: revealed ? 9 : '?', step: '?' }
			})
		},
		{
			short: 'Multiples',
			chapter: 'explore',
			title: 'Counting in 4s gives multiples of 4',
			body: [
				'Now count in equal steps instead. Start at 0 and jump 4 each time: 4, 8, 12, 16, 20…',
				'The numbers you land on are the <b>multiples</b> of 4: $1 \\times 4$, $2 \\times 4$, $3 \\times 4$, and so on. The line never runs out, so the list of multiples <b>never ends</b>.'
			],
			changes: ['− counters, table, chips', '+ number line with jumps of 4'],
			metrics: { n: 4, pairs: '?', count: '?', step: 4 },
			interact: {
				kind: 'slider',
				controls: [{ key: 's', label: 'Step size', min: 2, max: 10, value: 4 }]
			},
			scene: { entities: {} },
			live: (v) => {
				const s = Math.round(Number(v.s));
				const line = { x: 60, y: 280, width: 640, min: 0, max: 40 };
				return {
					scene: {
						entities: {
							title: text(400, 90, `multiples of ${s}`, { size: 26, tone: 'accent' }),
							line: numberLine({ ...line, arrows: true, labelEvery: 0, labels: { 0: '0' } }),
							...multiplesLine('m', s, line),
							more: text(700, 180, 'keeps going…', { size: 17, tone: 'muted' })
						}
					},
					metrics: { n: s, pairs: '?', count: '?', step: s }
				};
			}
		},
		{
			short: 'Two sides',
			chapter: 'insight',
			title: 'One multiplication, two descriptions',
			body: [
				'Look at $4 \\times 9 = 36$ from both ends. 36 splits into 9 rows of 4, so <b>4 is a factor of 36</b>. And counting in 4s, you land on 36 after 9 jumps, so <b>36 is a multiple of 4</b>.',
				'These two sentences say the same fact. A factor goes into a number; a multiple is what you reach by counting in steps.'
			],
			changes: ['+ 4 × 9 grid linked to the jumps', '+ two descriptions'],
			metrics: { n: 36, pairs: '?', count: '?', step: 4 },
			scene: {
				entities: {
					...students(9, 4, 70, 80, 28, 10),
					gridLbl: text(112, 350, '9 rows of 4', { size: 17 }),
					eq: text(490, 70, '$4 \\times 9 = 36$', { size: 30 }),
					a1: segment(450, 92, 380, 130, { arrow: 'end', tone: 'muted' }),
					a2: segment(530, 92, 620, 130, { arrow: 'end', tone: 'muted' }),
					say1: text(360, 155, '4 and 9 are factors of 36', { size: 17, tone: 'accent' }),
					say2: text(630, 155, '36 is a multiple of 4 and of 9', { size: 17, tone: 'accent' }),
					line: numberLine({
						x: 230,
						y: 260,
						width: 520,
						min: 0,
						max: 36,
						labelEvery: 0,
						labels: { 0: '0' }
					}),
					...multiplesLine('m', 4, { x: 230, y: 260, width: 520, min: 0, max: 36 }, { hot: [36] })
				}
			}
		},
		{
			short: "Don't mix them up",
			chapter: 'insight',
			title: 'Factors are few and small; multiples are endless',
			body: [
				'The factors of 12 are 1, 2, 3, 4, 6 and 12. None is bigger than 12, and there are only six.',
				'The multiples of 12 are 12, 24, 36, 48… None is smaller than 12 (except 0, if you start counting there), and they go on forever. <b>12 is on both lists</b>: every number is a factor and a multiple of itself.'
			],
			callout: {
				kind: 'warn',
				text: 'People often swap "factor" and "multiple". Ask: does it go <b>into</b> 12 (factor), or does 12 go into <b>it</b> (multiple)?'
			},
			changes: ['− grid and single line', '+ factor line and multiple line for 12'],
			metrics: { n: 12, pairs: 3, count: 6, step: 12 },
			scene: {
				entities: {
					facLbl: text(400, 90, '6 factors: the list stops', { size: 22, tone: 'accent' }),
					facLine: numberLine({ x: 80, y: 160, width: 620, min: 0, max: 13 }),
					...Object.fromEntries(
						[1, 2, 3, 4, 6, 12].map((f) => [
							`fd${f}`,
							dot(at({ x: 80, width: 620, min: 0, max: 13 }, f), 160, {
								r: f === 12 ? 12 : 9,
								tone: f === 12 ? 'accent' : 'result'
							})
						])
					),
					mulLbl: text(400, 260, 'multiples of 12', { size: 22, tone: 'accent' }),
					mulLine: numberLine({
						x: 80,
						y: 330,
						width: 620,
						min: 0,
						max: 72,
						step: 12,
						arrows: true
					}),
					...Object.fromEntries(
						[12, 24, 36, 48, 60].map((m) => [
							`md${m}`,
							dot(at({ x: 80, width: 620, min: 0, max: 72 }, m), 330, {
								r: m === 12 ? 12 : 9,
								tone: m === 12 ? 'accent' : 'result'
							})
						])
					),
					never: text(690, 290, 'never ends', { size: 18, tone: 'muted' })
				}
			}
		},
		{
			short: 'Shared ones',
			chapter: 'explore',
			title: 'Common factors and common multiples',
			body: [
				'Factors that two numbers share are <b>common factors</b>. 12 and 18 share 1, 2, 3 and 6.',
				'Multiples that two numbers share are <b>common multiples</b>. Counting in 4s and in 6s, you land together on 12, 24, 36… The first of these, 12, is where the two counts first meet.'
			],
			changes: [
				'− lines for 12',
				'+ factor chips for 12 and 18 with shared ones glowing',
				'+ jumps of 4 and 6 with shared landings'
			],
			metrics: { n: '12, 18', pairs: '?', count: '4 shared', step: '4, 6' },
			scene: {
				entities: {
					l12: text(205, 85, 'factors of 12', { size: 16, tone: 'muted' }),
					...Object.fromEntries(
						[1, 2, 3, 4, 6, 12].map((f, i) => [
							`a${f}`,
							counter(60 + i * 58, 120, {
								r: 18,
								text: String(f),
								tone: [1, 2, 3, 6].includes(f) ? 'result' : 'given'
							})
						])
					),
					lc: text(205, 178, 'common factors', { size: 16, tone: 'result' }),
					...Object.fromEntries(
						[1, 2, 3, 6].map((f, i) => [
							`c${f}`,
							counter(118 + i * 58, 215, { r: 18, text: String(f), tone: 'result' })
						])
					),
					...Object.fromEntries(
						[1, 2, 3, 6, 9, 18].map((f, i) => [
							`b${f}`,
							counter(60 + i * 58, 310, {
								r: 18,
								text: String(f),
								tone: [1, 2, 3, 6].includes(f) ? 'result' : 'given'
							})
						])
					),
					l18: text(205, 350, 'factors of 18', { size: 16, tone: 'muted' }),
					lA: text(585, 80, 'jumps of 4', { size: 16, tone: 'muted' }),
					lineA: numberLine({
						x: 410,
						y: 160,
						width: 350,
						min: 0,
						max: 36,
						labelEvery: 0,
						labels: { 0: '0', 12: '12', 24: '24', 36: '36' }
					}),
					...multiplesLine(
						'p',
						4,
						{ x: 410, y: 160, width: 350, min: 0, max: 36 },
						{ hot: [12, 24, 36], labels: false }
					),
					lB: text(585, 240, 'jumps of 6', { size: 16, tone: 'muted' }),
					lineB: numberLine({
						x: 410,
						y: 330,
						width: 350,
						min: 0,
						max: 36,
						labelEvery: 0,
						labels: { 0: '0', 12: '12', 24: '24', 36: '36' }
					}),
					...multiplesLine(
						'q',
						6,
						{ x: 410, y: 330, width: 350, min: 0, max: 36 },
						{ hot: [12, 24, 36], labels: false }
					),
					...Object.fromEntries(
						[12, 24, 36].map((m) => {
							const x = at({ x: 410, width: 350, min: 0, max: 36 }, m);
							return [`link${m}`, segment(x, 200, x, 285, { dashed: true, tone: 'result' })];
						})
					)
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A factor divides a number exactly. Factors come in pairs, one pair per rectangle.</li><li>Search 1, 2, 3… and stop when the pairs meet.</li><li>A multiple is what you land on counting in equal steps. The list never ends.</li><li>"4 is a factor of 36" and "36 is a multiple of 4" mean the same thing.</li><li>Shared factors are common factors; shared multiples are common multiples.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: numbers that have only one rectangle, a single long row. These are the primes.'
			},
			changes: ['~ summary view'],
			metrics: { n: 36, pairs: 5, count: 9, step: 4 },
			scene: {
				entities: {
					...students(6, 6, 130, 60, 28, 10),
					sqLbl: text(200, 38, '$6 \\times 6$', { size: 17 }),
					...pairArcs(45, 38, 390, 25),
					...chips36(FACTORS_36, { x: 45, y: 390, gap: 38, r: 16 }),
					line: numberLine({
						x: 440,
						y: 250,
						width: 320,
						min: 0,
						max: 40,
						labelEvery: 0,
						labels: { 0: '0' }
					}),
					...multiplesLine('m', 4, { x: 440, y: 250, width: 320, min: 0, max: 40 }),
					lineLbl: text(600, 130, 'multiples of 4', { size: 18, tone: 'accent' })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Which list shows all the factors of 18?',
			choices: [
				{ text: '1, 2, 3, 6, 9' },
				{ text: '18, 36, 54, 72' },
				{ text: '1, 2, 3, 6, 9, 18', correct: true }
			],
			explain:
				'The factor pairs are 1 × 18, 2 × 9 and 3 × 6. Do not forget 18 itself; 36, 54 … are multiples.'
		},
		{
			kind: 'number',
			question: 'What is the 7th multiple of 8?',
			answer: 56,
			explain: 'The multiples of 8 are 8, 16, 24, …; the 7th is $7 \\times 8 = 56$.'
		}
	]
};

export default lesson;
