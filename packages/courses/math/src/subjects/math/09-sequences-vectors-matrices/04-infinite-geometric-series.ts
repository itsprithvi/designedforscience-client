import type { Entity, Tone } from '@dfs/engine';
import { chart, dot, grid, numberLine, panel, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/09-sequences-vectors-matrices/04-infinite-geometric-series.md
 * The unit square is 240 × 240 at (100, 80) so the question and the panels
 * fit on its right. Piece k is half of what is left, cutting vertically then
 * horizontally in turn; pieces keep the ids p1, p2, … and the running-total
 * dots d1, d2, … so they slide when the number line zooms. The number line
 * "zoom" is a second range (0.99–1) swapped in once n > 7. The input step
 * asks for a decimal, because the answer box only accepts numbers.
 */

type Entities = Record<string, Entity>;

const SQ = { x: 100, y: 80, s: 240 };
const FRAC = ['½', '¼', '⅛', '1/16'];
const TINTS: Tone[] = ['given', 'blue', 'teal', 'accent'];

/** Thousands separated by spaces: 1048576 → "1 048 576". */
const sp = (n: number) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');

/** The first n halving pieces of the unit square, with labels on the first four. */
function pieces(n: number, labels = true): Entities {
	const out: Entities = {
		sq: grid(SQ.x, SQ.y, 1, 1, { cell: SQ.s, topLabel: 'area 1' })
	};
	let x = SQ.x;
	let y = SQ.y;
	let w = SQ.s;
	let h = SQ.s;
	for (let k = 1; k <= n; k++) {
		let px: number, py: number, pw: number, ph: number;
		if (k % 2 === 1) {
			[px, py, pw, ph] = [x, y, w / 2, h];
			x += w / 2;
			w /= 2;
		} else {
			[px, py, pw, ph] = [x, y, w, h / 2];
			y += h / 2;
			h /= 2;
		}
		out[`p${k}`] = rect(px, py, pw, ph, {
			tone: TINTS[(k - 1) % 4],
			fill: Math.min(0.9, 0.35 + 0.08 * k),
			width: k > 8 ? 0.5 : 1.5,
			label: labels && k <= 4 ? FRAC[k - 1] : undefined
		});
	}
	return out;
}

/** The unshaded corner left after n pieces. */
function gapRect(n: number) {
	let x = SQ.x;
	let y = SQ.y;
	let w = SQ.s;
	let h = SQ.s;
	for (let k = 1; k <= n; k++)
		if (k % 2 === 1) {
			x += w / 2;
			w /= 2;
		} else {
			y += h / 2;
			h /= 2;
		}
	return rect(x, y, w, h, { tone: 'unknown', fill: 0.15, width: 3, dashed: true });
}

const NL = { x: 60, y: 385, width: 680 };
/** Step 8's two number lines: 0–1, and the zoom 0.33–0.334. */
const Z1 = (v: number) => 60 + v * 680;
const Z2 = (v: number) => 60 + ((v - 0.33) / 0.004) * 680;

/** Running-total dots for k = 1…n on a number line, zoomed to 0.99–1 when n > 7. */
function totalsLine(n: number, zoom = n > 7): Entities {
	const [min, max] = zoom ? [0.99, 1] : [0, 1.2];
	const pos = (v: number) => NL.x + ((v - min) / (max - min)) * NL.width;
	const out: Entities = {
		nl: zoom
			? numberLine({ ...NL, min, max, step: 0.001, labelEvery: 5 })
			: numberLine({ ...NL, min, max, step: 0.1, labelEvery: 5 }),
		one: segment(pos(1), NL.y - 30, pos(1), NL.y + 10, { tone: 'result', width: 3 })
	};
	for (let k = 1; k <= n; k++) {
		const v = 1 - 0.5 ** k;
		if (v >= min) out[`d${k}`] = dot(pos(v), NL.y, { r: 6, tone: 'accent' });
	}
	return out;
}

/** Running totals for n = 1…8 of the three toggle cases. */
const CASES: Record<string, { totals: number[]; label: string; total: string }> = {
	half: {
		totals: Array.from({ length: 8 }, (_, i) => 1 - 0.5 ** (i + 1)),
		label: 'settles at 1',
		total: '255/256'
	},
	one: { totals: Array.from({ length: 8 }, (_, i) => i + 1), label: 'grows forever', total: '8' },
	two: {
		totals: Array.from({ length: 8 }, (_, i) => 2 ** (i + 1) - 1),
		label: 'grows forever',
		total: '255'
	}
};

const lesson: LessonInput = {
	id: 'infinite-geometric-series',
	title: 'Folding a square: ½ + ¼ + ⅛ + … = 1',
	summary: 'Add up infinitely many pieces and still get exactly 1, and see why.',
	minutes: 9,
	level: 'advanced',
	version: 1,
	requires: ['geometric-progressions'],
	metrics: [
		{ key: 'n', label: 'Pieces' },
		{ key: 'total', label: 'Running total' },
		{ key: 'gap', label: 'Gap left' }
	],
	goals: [
		{ text: 'See the running totals of ½ + ¼ + ⅛ + … close in on 1', step: 4 },
		{ text: 'Understand what the sum of an infinite series means', step: 4 },
		{ text: 'Derive $S_\\infty = \\dfrac{a}{1 - r}$ for $-1 < r < 1$', step: 6 },
		{ text: 'Know when an infinite sum has no finite value', step: 7 }
	],
	steps: [
		{
			short: 'Half again',
			chapter: 'problem',
			title: 'Half, then half of what is left…',
			body: [
				'Here is a square of area 1. Shade half of it. Then shade half of the part that is left. Then half of what is still left. Keep going <b>forever</b>.',
				'The pieces are ½, ¼, ⅛, 1/16, … What do <b>all</b> of them add up to?'
			],
			changes: ['+ unit square', '+ question'],
			metrics: { n: '?', total: '?', gap: '?' },
			scene: {
				entities: {
					...pieces(0),
					q: text(575, 200, '½ + ¼ + ⅛ + 1/16 + … = ?', { size: 28, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Four pieces',
			chapter: 'explore',
			title: 'Four pieces in',
			body: [
				'After 1 piece you have shaded ½. After 2 pieces, ¾. After 3, ⅞. After 4, 15/16.',
				'Look at the gap that is left each time: ½, ¼, ⅛, 1/16. <b>The gap is always the size of the last piece you added.</b>'
			],
			changes: ['+ four shaded pieces', '+ table of totals and gaps'],
			metrics: { n: 4, total: '15/16', gap: '1/16' },
			scene: {
				entities: {
					...pieces(4),
					tbl: table(
						430,
						100,
						[
							['$n$', 'total', 'gap'],
							['1', '½', '½'],
							['2', '¾', '¼'],
							['3', '⅞', '⅛'],
							['4', '15/16', '1/16']
						],
						{ colW: [70, 120, 120], rowH: 40, size: 18 }
					)
				}
			}
		},
		{
			short: 'Past 1?',
			chapter: 'predict',
			title: 'Will the total ever go past 1?',
			body: ['Each new piece fills half of the gap. Think about what that means for the total.'],
			changes: ['+ number line with running totals', '~ gap pulses'],
			metrics: { n: 4, total: '15/16', gap: '1/16' },
			predict: {
				question: 'If you keep adding pieces forever, the total…',
				choices: [
					{ text: 'gets as close to 1 as you like, but never passes it', correct: true },
					{
						text: 'eventually goes past 1',
						hint: 'Each piece only fills half of the gap, so it can never overflow the square.'
					},
					{
						text: 'stops growing at 15/16',
						hint: 'There is still a gap of 1/16, and the next piece fills half of it.'
					}
				]
			},
			scene: { entities: {} },
			live: ({ revealed }) => {
				const n = revealed ? 10 : 4;
				return {
					scene: {
						entities: {
							...pieces(n),
							gap: gapRect(n),
							...totalsLine(n, false),
							oneL: text(NL.x + NL.width / 1.2, NL.y - 46, '1', { size: 18, tone: 'result' }),
							tbl: table(
								430,
								100,
								[
									['$n$', 'total', 'gap'],
									['1', '½', '½'],
									['2', '¾', '¼'],
									['3', '⅞', '⅛'],
									['4', '15/16', '1/16']
								],
								{ colW: [70, 120, 120], rowH: 40, size: 18 }
							)
						}
					},
					metrics: revealed
						? { n: 10, total: '1023/1024', gap: '1/1024' }
						: { n: 4, total: '15/16', gap: '1/16' }
				};
			}
		},
		{
			short: 'The sum',
			chapter: 'insight',
			title: 'Closer than any gap you name',
			body: [
				'After $n$ pieces the gap is $(\\tfrac{1}{2})^n$, so the total is $1 - (\\tfrac{1}{2})^n$. After 10 pieces the gap is 1/1024. After 20 it is about one millionth.',
				'Name any gap, however tiny: enough pieces will make the real gap smaller. So we say the <b>sum of the infinite series</b> is 1. A <b>series</b> means the terms of a sequence added up.'
			],
			callout: {
				kind: 'concept',
				text: 'The sum of an infinite series is the one number its running totals get closer and closer to, as close as you like.'
			},
			changes: ['+ slider for n', '~ number line zooms near 1', '+ panel'],
			metrics: { n: 20, total: '1 − 1/1 048 576', gap: '1/1 048 576' },
			interact: {
				kind: 'slider',
				controls: [{ key: 'n', label: 'Pieces $n$', min: 1, max: 30, value: 4 }]
			},
			scene: { entities: {} },
			live: (v) => {
				const n = Number(v.n);
				const den = sp(2 ** n);
				return {
					scene: {
						entities: {
							...pieces(n),
							...totalsLine(n),
							oneL: text(n > 7 ? NL.x + NL.width : NL.x + NL.width / 1.2, NL.y - 46, '1', {
								size: 18,
								tone: 'result'
							}),
							work: panel(390, 80, 390, [
								'total after $n$ pieces = $1 - (\\tfrac12)^n$',
								'$n = 10$: gap = 1/1024',
								'$n = 20$: gap = 1/1 048 576'
							]),
							now: text(585, 250, `$n = ${n}$: gap = 1/${den}`, { size: 20, tone: 'accent' })
						}
					},
					metrics: { n, total: `1 − 1/${den}`, gap: `1/${den}` }
				};
			}
		},
		{
			short: 'GP formula',
			chapter: 'derive',
			title: 'What happens to $r^n$?',
			body: [
				'The pieces are a GP with $a = \\tfrac12$ and $r = \\tfrac12$. The formula from the last lesson gives $S_n = \\dfrac{a(1 - r^n)}{1 - r}$ (top and bottom both multiplied by −1, so nothing changes).',
				'Here that is $1 - (\\tfrac12)^n$, the same as our picture. As $n$ grows, $(\\tfrac12)^n$ shrinks towards 0, so <b>the total heads to 1</b>.'
			],
			changes: ['− slider', '+ panel with formula', '+ shrinking bars of $r^n$'],
			metrics: { n: '$n$', total: '$1 - (\\tfrac12)^n$', gap: '$(\\tfrac12)^n$' },
			scene: {
				entities: {
					work: panel(30, 90, 430, [
						'$a = \\tfrac12$, $r = \\tfrac12$',
						'$S_n = \\dfrac{a(r^n - 1)}{r - 1} = \\dfrac{a(1 - r^n)}{1 - r}$',
						'$= \\dfrac{\\tfrac12(1 - (\\tfrac12)^n)}{\\tfrac12} = 1 - (\\tfrac12)^n$'
					]),
					rn: chart(
						510,
						110,
						250,
						250,
						['1', '2', '3', '4', '5', '6', '7', '8'],
						[Array.from({ length: 8 }, (_, i) => 0.5 ** (i + 1))],
						{ max: 0.5, tones: ['accent'], yLabel: '$(\\tfrac12)^n$' }
					),
					nLab: text(635, 400, '$n$', { size: 18, tone: 'muted' })
				}
			}
		},
		{
			short: 'General rule',
			chapter: 'derive',
			title: '$S_\\infty = \\dfrac{a}{1 - r}$',
			body: [
				'Multiplying again and again by a number between −1 and 1 makes it smaller and smaller in size: $r^n$ heads to 0. Then $1 - r^n$ heads to 1.',
				'So the infinite sum is <b>$S_\\infty = \\dfrac{a}{1 - r}$</b>, as long as $-1 < r < 1$. For our square: $\\dfrac{1/2}{1/2} = 1$.'
			],
			changes: ['~ panel to general rule', '− bars'],
			metrics: { n: '∞', total: 1, gap: 0 },
			scene: {
				entities: {
					work: panel(
						130,
						100,
						540,
						[
							'If $-1 < r < 1$, $r^n$ gets closer and closer to 0',
							'so $S_n = \\dfrac{a(1 - r^n)}{1 - r}$ gets closer to $\\dfrac{a}{1 - r}$',
							'$S_\\infty = \\dfrac{a}{1 - r}$',
							'$\\dfrac{\\tfrac12}{1 - \\tfrac12} = 1$ ✓'
						],
						{ highlight: 2, size: 20 }
					)
				}
			}
		},
		{
			short: 'When it fails',
			chapter: 'insight',
			title: 'Not every endless sum settles',
			body: [
				'An infinite sum <b>can</b> be finite, but only when the terms shrink fast enough. For a geometric series that means $-1 < r < 1$.',
				'With $r = 1$ you add the same amount forever. With $r = 2$ the pieces get bigger. In both cases the totals grow without end, and there is no sum.'
			],
			callout: {
				kind: 'warn',
				text: 'Infinitely many terms does not mean an infinite total, and shrinking terms alone are not a guarantee either. For a GP, check $-1 < r < 1$ first.'
			},
			changes: ['− panel', '+ toggle with three running-total charts'],
			metrics: { n: 8, total: '255/256', gap: '—' },
			interact: {
				kind: 'toggle',
				key: 'r',
				label: 'Ratio',
				value: 'half',
				options: [
					{ value: 'half', label: '$r = \\tfrac12$' },
					{ value: 'one', label: '$r = 1$' },
					{ value: 'two', label: '$r = 2$' }
				]
			},
			scene: { entities: {} },
			live: (v) => {
				const c = CASES[String(v.r)] ?? CASES.half!;
				const MAXV = 10;
				const F = { x: 140, y: 90, w: 520, h: 290 };
				const y1 = F.y + F.h - F.h / MAXV;
				return {
					scene: {
						entities: {
							run: chart(F.x, F.y, F.w, F.h, ['1', '2', '3', '4', '5', '6', '7', '8'], [c.totals], {
								max: MAXV,
								ticks: 2,
								yLabel: 'running total',
								marks: c.totals.map((t) => (t > MAXV ? '↑' : ''))
							}),
							ref: segment(F.x, y1, F.x + F.w + 20, y1, { tone: 'result', dashed: true, width: 2 }),
							verdict: text(400, 45, c.label, {
								size: 26,
								tone: c.label === 'settles at 1' ? 'result' : 'error'
							}),
							nLab: text(400, 420, 'pieces added', { size: 16, tone: 'muted' })
						}
					},
					metrics: { n: 8, total: c.total, gap: '—' }
				};
			}
		},
		{
			short: '0.333…',
			chapter: 'technique',
			title: '$0.333\\ldots$ is exactly $\\tfrac13$',
			body: [
				'A decimal that repeats forever is an infinite series. $0.333\\ldots$ means $\\tfrac{3}{10} + \\tfrac{3}{100} + \\tfrac{3}{1000} + \\dots$, a GP with $a = \\tfrac{3}{10}$ and $r = \\tfrac{1}{10}$.',
				'Its sum is $\\dfrac{3/10}{9/10} = $ <b>$\\tfrac13$</b>. In the same way, $0.999\\ldots = \\dfrac{9/10}{9/10} = 1$ exactly.'
			],
			changes: ['− toggle charts', '+ panel', '+ zooming number line'],
			metrics: { n: '∞', total: '⅓', gap: 0 },
			interact: {
				kind: 'input',
				prompt: 'Find ¼ + 1/16 + 1/64 + … (type it as a decimal, to 3 places).',
				answer: 1 / 3,
				tolerance: 0.001,
				hints: [{ values: [0.25], text: 'That is only the first term. Use $\\dfrac{a}{1 - r}$.' }],
				otherHint: 'Here $a = \\tfrac14$ and $r = \\tfrac14$. Work out $\\dfrac{1/4}{3/4}$.'
			},
			scene: {
				entities: {
					work: panel(110, 30, 580, [
						'$0.333\\ldots = \\tfrac{3}{10} + \\tfrac{3}{100} + \\tfrac{3}{1000} + \\dots$',
						'$a = \\tfrac{3}{10}$, $r = \\tfrac{1}{10}$',
						'$S_\\infty = \\dfrac{3/10}{9/10} = \\tfrac{3}{9} = \\tfrac13$'
					]),
					nl1: numberLine({ x: 60, y: 245, width: 680, min: 0, max: 1, step: 0.1 }),
					z1: dot(Z1(0.3), 245, { r: 6, tone: 'accent', label: '0.3', labelPos: 'above' }),
					zt1: dot(Z1(1 / 3), 245, { r: 6, tone: 'result' }),
					zoom: segment(Z1(0.33), 258, 60, 345, { tone: 'muted', dashed: true, width: 1.5 }),
					zoom2: segment(Z1(0.334), 258, 740, 345, { tone: 'muted', dashed: true, width: 1.5 }),
					nl2: numberLine({
						x: 60,
						y: 370,
						width: 680,
						min: 0.33,
						max: 0.334,
						step: 0.0005,
						labelEvery: 2
					}),
					a2: dot(Z2(0.33), 370, { r: 7, tone: 'accent', label: '0.33', labelPos: 'above' }),
					a3: dot(Z2(0.333), 370, { r: 7, tone: 'accent', label: '0.333', labelPos: 'above' }),
					third: dot(Z2(1 / 3), 370, { r: 7, tone: 'result', label: '⅓', labelPos: 'above' })
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>An infinite series can have a <b>finite sum</b>: the number its running totals get as close as you like to.</li><li>For a GP with $-1 < r < 1$, $r^n$ shrinks to 0, so $S_\\infty = \\dfrac{a}{1 - r}$.</li><li>If $r \\ge 1$ or $r \\le -1$, the totals never settle and there is no sum.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next, a new topic: counting. How many outfits, PINs or line-ups are possible, without listing them all?'
			},
			changes: ['− panel', '− number line', '~ square back to centre'],
			metrics: { n: '∞', total: 1, gap: 0 },
			scene: {
				entities: {
					...pieces(12),
					t1: text(590, 160, '½ + ¼ + ⅛ + … = 1', { size: 28, tone: 'result' }),
					t2: text(590, 260, '$S_\\infty = \\dfrac{a}{1 - r}$, $-1 < r < 1$', { size: 24 })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question: 'Find the sum to infinity of $6 + 3 + 1.5 + 0.75 + \\dots$',
			answer: 12,
			explain: '$a = 6$, $r = \\frac{1}{2}$: $S_\\infty = \\frac{6}{1 - \\frac{1}{2}} = 12$.'
		},
		{
			kind: 'choice',
			question: 'Which of these series has a sum to infinity?',
			choices: [
				{ text: '$1 + 2 + 4 + 8 + \\dots$' },
				{ text: '$1 - 1 + 1 - 1 + \\dots$' },
				{ text: '$1 - \\frac{1}{2} + \\frac{1}{4} - \\frac{1}{8} + \\dots$', correct: true }
			],
			explain:
				'Only the last has $-1 < r < 1$ ($r = -\\frac{1}{2}$), so it settles (at $\\frac{2}{3}$). With $r = 2$ or $r = -1$ the totals never settle.'
		}
	]
};

export default lesson;
