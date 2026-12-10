import type { Entity } from '@dfs/engine';
import { counter, group, logScale, panel, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/03-powers-roots-logs/09-laws-of-logarithms.md
 * The work happens on the left (x < 520); the "Laws of logs" panel sits on
 * the right and gains a line per law. Highlighted table rows are drawn as
 * tinted rectangles over the table. In step 9 the top strip of the slide
 * rule is dragged sideways (it snaps to whole exponent steps).
 */

type Entities = Record<string, Entity>;

const LAWS = [
	'$\\log_b(xy) = \\log_b x + \\log_b y$',
	'$\\log_b \\frac{x}{y} = \\log_b x - \\log_b y$',
	'$\\log_b(x^k) = k \\log_b x$',
	'$\\log_b x = \\frac{\\log_c x}{\\log_c b}$'
];

const laws = (shown: number, highlight?: number): Entities => ({
	laws: panel(540, 40, 240, LAWS, {
		title: 'Laws of logs',
		shown,
		highlight,
		size: 15,
		lineH: 30
	})
});

/* Table of powers of 2, n = 0…12, at (520, 30). */
const PT = { x: 520, y: 30, rowH: 28 };
const powerTable = () =>
	table(
		PT.x,
		PT.y,
		[['$n$', '$2^n$'], ...Array.from({ length: 13 }, (_, n) => [String(n), String(2 ** n)])],
		{ colW: [70, 110], rowH: PT.rowH, size: 15 }
	);
const rowGlow = (n: number) =>
	rect(PT.x, PT.y + PT.rowH * (n + 1), 180, PT.rowH, { tone: 'result', fill: 0.3, width: 2 });

/** The "powers ↔ logs" two-column diagram. */
function diagram(power: string, log: string): Entities {
	return {
		pw: panel(30, 40, 210, [power], { title: 'powers', size: 18 }),
		link: text(258, 78, '↔', { size: 24, tone: 'accent' }),
		lg: panel(280, 40, 240, [log], { title: 'logs', size: 15 })
	};
}

/* Slide rule: two strips of powers of 2 (exponents 0…7), unit 60. */
const SR = { x: 60, unit: 60, top: 190, bottom: 320 };

/** Five ringed groups of three 2-chips, counted 1–15. */
function groupsOfTwos(): Entities {
	const out: Entities = {};
	for (let g = 0; g < 5; g++) {
		out[`g${g}`] = group(78 + g * 95, 270, 84, 36, { style: 'ring', tone: 'blue' });
		for (let j = 0; j < 3; j++)
			out[`c${g * 3 + j}`] = counter(52 + g * 95 + j * 26, 270, {
				r: 11,
				text: '2',
				tone: 'blue',
				label: String(g * 3 + j + 1)
			});
	}
	return out;
}

const lesson: LessonInput = {
	id: 'laws-of-logarithms',
	title: 'Laws of logarithms',
	summary:
		'Logs are exponents, so every law of powers becomes a law of logs, and multiplying big numbers turns into adding small ones.',
	minutes: 10,
	level: 'beginner',
	version: 1,
	requires: ['logarithms'],
	metrics: [
		{ key: 'x', label: 'x' },
		{ key: 'y', label: 'y' },
		{ key: 'logs', label: 'Logs' },
		{ key: 'out', label: 'Result' }
	],
	goals: [
		{ text: 'Derive the product law $\\log_b(xy) = \\log_b x + \\log_b y$', step: 3 },
		{ text: 'Derive the quotient and power laws', step: 6 },
		{ text: 'Avoid the “log of a sum” mistake', step: 7 },
		{ text: 'Derive and use the change-of-base law', step: 8 }
	],
	steps: [
		{
			short: 'The question',
			chapter: 'problem',
			title: 'Multiply 32 × 64 using only addition?',
			body: [
				'Here is a table of powers of 2. Can you work out $32 \\times 64$ without multiplying, using only this table and <b>addition</b>?',
				'This is the idea behind log tables, which scientists used for 350 years.'
			],
			changes: ['+ question', '+ table of powers of 2'],
			metrics: { x: 32, y: 64, logs: '?', out: '?' },
			scene: {
				entities: {
					q: text(250, 150, '$32 \\times 64 = ?$', { size: 40, tone: 'unknown' }),
					rule: text(250, 250, 'rule: you may only add', { size: 20, tone: 'muted' }),
					tab: powerTable()
				}
			}
		},
		{
			short: 'Look up, add',
			chapter: 'explore',
			title: '5 + 6 = 11, and $2^{11} = 2048$',
			body: [
				'Look up 32: it is $2^5$. Look up 64: it is $2^6$. Add the exponents: $5 + 6 = 11$. Look up $2^{11}$: it is 2048.',
				'So $32 \\times 64 = 2048$, and the only sum you did was $5 + 6$. In log words: $\\log_2 32 = 5$, $\\log_2 64 = 6$, and $\\log_2 2048 = 11$.'
			],
			changes: ['~ rows 5, 6 and 11 highlighted', '+ addition 5 + 6 = 11', '~ answer shown'],
			metrics: { x: 32, y: 64, logs: '5 + 6', out: 2048 },
			scene: {
				entities: {
					q: text(250, 150, '$32 \\times 64 = 2048$', { size: 40, tone: 'result' }),
					sum: text(250, 250, '$5 + 6 = 11$', { size: 34, tone: 'accent' }),
					tab: powerTable(),
					h5: rowGlow(5),
					h6: rowGlow(6),
					h11: rowGlow(11)
				}
			}
		},
		{
			short: 'Product law',
			chapter: 'derive',
			title: 'Multiplying numbers adds their logs',
			body: [
				'Letters written side by side mean multiply: $xy$ means $x \\times y$. Say $x = b^m$ and $y = b^n$. Then $\\log_b x = m$ and $\\log_b y = n$. By the product law for powers, $xy = b^m \\times b^n = b^{m+n}$.',
				'So $\\log_b(xy) = m + n$, which is $\\log_b x + \\log_b y$. <b>The log of a product is the sum of the logs.</b> It is the exponent law, read backwards.'
			],
			changes: ['− power table', '+ power law ↔ log law diagram', '+ panel line 1'],
			metrics: { x: 'b^m', y: 'b^n', logs: 'm + n', out: 'b^(m+n)' },
			scene: {
				entities: {
					...diagram('$b^m \\times b^n = b^{m+n}$', '$\\log_b(xy) = \\log_b x + \\log_b y$'),
					l1: text(275, 180, '$x = b^m$ means $\\log_b x = m$', { size: 18 }),
					l2: text(275, 230, '$y = b^n$ means $\\log_b y = n$', { size: 18 }),
					l3: text(275, 280, '$xy = b^{m+n}$ means $\\log_b(xy) = m + n$', { size: 18 }),
					...laws(1, 0)
				}
			}
		},
		{
			short: 'Try it',
			chapter: 'predict',
			title: 'What is $\\log_2(8 \\times 16)$?',
			body: ['What is $\\log_2(8 \\times 16)$?'],
			revealBody: [
				'Use the product law: $\\log_2(8 \\times 16) = \\log_2 8 + \\log_2 16 = 3 + 4 = 7$.',
				'Check directly: $8 \\times 16 = 128$, and $2^7 = 128$. Both routes give <b>7</b>.'
			],
			changes: ['~ new question', '+ worked answer and check'],
			metrics: { x: 8, y: 16, logs: '?', out: '?' },
			predict: {
				question: 'What is $\\log_2(8 \\times 16)$?',
				choices: [
					{ text: '7', correct: true },
					{ text: '12', hint: 'That multiplies the logs, 3 × 4. The product law adds them.' },
					{
						text: '128',
						hint: '128 is 8 × 16 itself. The log asks: 2 to what power gives 128?'
					}
				]
			},
			scene: {
				entities: {
					q: text(270, 160, '$\\log_2(8 \\times 16) = ?$', { size: 38, tone: 'unknown' }),
					...laws(1)
				}
			},
			live: ({ revealed }) =>
				revealed
					? {
							scene: {
								entities: {
									q: text(270, 100, '$\\log_2(8 \\times 16) = 7$', { size: 36, tone: 'result' }),
									w: text(270, 200, '$\\log_2 8 + \\log_2 16 = 3 + 4 = 7$', { size: 24 }),
									chk: text(270, 280, '$8 \\times 16 = 128 = 2^7$ ✓', { size: 24, tone: 'result' }),
									...laws(1, 0)
								}
							},
							metrics: { x: 8, y: 16, logs: '3 + 4', out: 7 }
						}
					: {}
		},
		{
			short: 'Quotient law',
			chapter: 'derive',
			title: 'Dividing numbers subtracts their logs',
			body: [
				'Again let $x = b^m$ and $y = b^n$. Dividing powers subtracts exponents: $\\frac{x}{y} = b^{m-n}$. So $\\log_b \\frac{x}{y} = m - n$.',
				'<b>The log of a quotient is the difference of the logs.</b> Example: $\\log_2 \\frac{64}{8} = 6 - 3 = 3$, and indeed $64 \\div 8 = 8 = 2^3$.'
			],
			changes: ['~ diagram shows quotient laws', '+ example', '+ panel line 2'],
			metrics: { x: 64, y: 8, logs: '6 − 3', out: 3 },
			scene: {
				entities: {
					...diagram(
						'$b^m \\div b^n = b^{m-n}$',
						'$\\log_b\\left(\\frac{x}{y}\\right) = \\log_b x - \\log_b y$'
					),
					ex: text(275, 240, '$\\log_2 \\frac{64}{8} = 6 - 3 = 3$; $\\frac{64}{8} = 8 = 2^3$ ✓', {
						size: 20,
						w: 480
					}),
					...laws(2, 1)
				}
			}
		},
		{
			short: 'Power law',
			chapter: 'derive',
			title: 'A power inside the log comes out in front',
			body: [
				'If $x = b^m$, then $x^k = (b^m)^k = b^{m \\times k}$, so $\\log_b(x^k) = m \\times k = k \\times \\log_b x$. (We write $k \\times \\log_b x$ as $k \\log_b x$.)',
				'<b>A power inside a log becomes a multiplier outside.</b> Example: $8^5$ is five groups of three 2s, fifteen 2s in all, so $\\log_2(8^5) = 5 \\times 3 = 15$.'
			],
			changes: ['~ diagram shows power laws', '+ example with chips', '+ panel line 3'],
			metrics: { x: 8, y: '—', logs: '5 × 3', out: 15 },
			scene: {
				entities: {
					...diagram('$(b^m)^k = b^{m \\times k}$', '$\\log_b(x^k) = k \\log_b x$'),
					ex: text(275, 175, '$\\log_2(8^5) = 5 \\times \\log_2 8 = 5 \\times 3 = 15$', {
						size: 20
					}),
					...groupsOfTwos(),
					cnt: text(275, 330, 'fifteen 2s', { size: 18, tone: 'result' }),
					...laws(3, 2)
				}
			}
		},
		{
			short: 'Sums don’t split',
			chapter: 'insight',
			title: '$\\log(x + y)$ has no shortcut',
			body: [
				'The product law turns a <b>product</b> into a sum. It says nothing about the log of a sum. $\\log_2(8 + 8) = \\log_2 16 = 4$, but $\\log_2 8 + \\log_2 8 = 6$, which is the log of $8 \\times 8$.',
				'In the same way, dividing two logs is not the log of a division. $\\log_2 \\frac{64}{8} = 3$, but $\\frac{\\log_2 64}{\\log_2 8} = 2$.'
			],
			callout: {
				kind: 'warn',
				text: '$\\log(x + y) \\ne \\log x + \\log y$. Check every step against a law: ×→+, ÷→−, power→multiplier.'
			},
			changes: ['− diagram', '+ correct and crossed-out comparisons'],
			metrics: { x: 8, y: 8, logs: '?', out: 4 },
			scene: {
				entities: {
					ok: text(270, 80, '$\\log_2(8 + 8) = \\log_2 16 = 4$', { size: 24, tone: 'result' }),
					bad1: text(270, 160, '$\\log_2 8 + \\log_2 8 = 3 + 3 = 6$ ✗', {
						size: 22,
						tone: 'error'
					}),
					note: text(270, 205, 'that is $\\log_2(8 \\times 8) = \\log_2 64 = 6$', {
						size: 17,
						tone: 'muted'
					}),
					bad2: text(
						270,
						290,
						'$\\frac{\\log_2 64}{\\log_2 8} = \\frac{6}{3} = 2$, but $\\log_2 \\frac{64}{8} = 3$ ✗',
						{ size: 20, tone: 'error', w: 480 }
					),
					...laws(3)
				}
			}
		},
		{
			short: 'Change of base',
			chapter: 'derive',
			title: 'Switch to a base your calculator has',
			body: [
				'Say $y = \\log_b x$, so $b^y = x$. Take the log in any other base $c$ of both sides: $\\log_c(b^y) = \\log_c x$. The power law turns the left side into $y \\times \\log_c b$.',
				'Divide: $y = \\frac{\\log_c x}{\\log_c b}$. So <b>$\\log_b x = \\frac{\\log_c x}{\\log_c b}$</b>. Example: $\\log_8 64 = \\frac{6}{3} = 2$, and $8^2 = 64$.'
			],
			callout: {
				kind: 'tip',
				text: 'This is how a calculator with only a “log” (base 10) button finds $\\log_2 1000 = \\frac{\\log 1000}{\\log 2} \\approx \\frac{3}{0.301} \\approx 9.97$.'
			},
			changes: ['− comparisons', '+ change-of-base derivation', '+ panel line 4'],
			metrics: { x: 64, y: '—', logs: '6 ÷ 3', out: 2 },
			scene: {
				entities: {
					der: panel(
						30,
						40,
						490,
						[
							'Let $y = \\log_b x$, so $b^y = x$.',
							'Take $\\log_c$ of both sides: $\\log_c(b^y) = \\log_c x$.',
							'Power law: $y \\log_c b = \\log_c x$.',
							'$y = \\dfrac{\\log_c x}{\\log_c b}$.',
							'$\\log_8 64 = \\dfrac{\\log_2 64}{\\log_2 8} = \\dfrac{6}{3} = 2$; $8^2 = 64$ ✓'
						],
						{ size: 17, highlight: 3 }
					),
					...laws(4, 3)
				}
			}
		},
		{
			short: 'Slide rule',
			chapter: 'explore',
			title: 'Adding lengths multiplies numbers',
			body: [
				'On a log scale, each number sits at a distance equal to its log. 4 is at distance 2, 8 at distance 3. Slide one scale along the other to <b>add</b> the two distances: $2 + 3 = 5$.',
				'At distance 5 sits 32. So $4 \\times 8 = 32$. This is a <b>slide rule</b>, the “calculator” engineers used until the 1970s. It is the product law, made of wood.'
			],
			changes: ['− panel', '+ two sliding log scales'],
			metrics: { x: 4, y: 8, logs: '2 + 3', out: 32 },
			interact: {
				kind: 'drag',
				handles: [
					{
						target: 'top',
						label: 'top scale',
						frame: { x: SR.x, y: 150, w: 4 * SR.unit, h: 80, xmin: 0, xmax: 4, ymin: 0, ymax: 1 },
						x: { key: 's', min: 0, max: 4, step: 1, value: 2 }
					}
				]
			},
			scene: { entities: {} },
			live: (v) => {
				const s = Number(v.s);
				const k = 3;
				const xa = SR.x + s * SR.unit;
				const xb = SR.x + (s + k) * SR.unit;
				const a = 2 ** s;
				const b = 2 ** k;
				return {
					scene: {
						entities: {
							top: logScale(SR.x, SR.top, {
								unit: SR.unit,
								base: 2,
								from: 0,
								to: 7,
								shift: s,
								tone: 'accent'
							}),
							bottom: logScale(SR.x, SR.bottom, { unit: SR.unit, base: 2, from: 0, to: 7 }),
							pair: segment(xb, SR.top + 28, xb, SR.bottom - 28, {
								dashed: true,
								tone: 'result',
								width: 2.5
							}),
							...(s > 0
								? {
										d1: segment(SR.x, 375, xa, 375, { arrow: 'both', width: 2, tone: 'blue' }),
										d1L: text((SR.x + xa) / 2, 398, `${s} units`, { size: 15, tone: 'blue' })
									}
								: {}),
							d2: segment(xa, 375, xb, 375, { arrow: 'both', width: 2, tone: 'accent' }),
							d2L: text((xa + xb) / 2, 398, `${k} units`, { size: 15, tone: 'accent' }),
							prod: text(400, 80, `$${a} \\times ${b} = ${a * b}$`, { size: 32, tone: 'result' }),
							sum: text(400, 120, `${s} units + ${k} units = ${s + k} units`, {
								size: 18,
								tone: 'muted'
							})
						}
					},
					metrics: { x: a, y: b, logs: `${s} + ${k}`, out: a * b }
				};
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>$\\log_b(xy) = \\log_b x + \\log_b y$ (from $b^m \\times b^n = b^{m+n}$).</li><li>$\\log_b \\frac{x}{y} = \\log_b x - \\log_b y$ (from $b^m \\div b^n = b^{m-n}$).</li><li>$\\log_b(x^k) = k \\log_b x$ (from $(b^m)^k = b^{m \\times k}$).</li><li>$\\log_b x = \\frac{\\log_c x}{\\log_c b}$ (change of base).</li><li>No law splits $\\log(x + y)$.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: graphs of growth. You’ll draw $y = 2^x$ and see that the log graph is its mirror image.'
			},
			changes: ['~ summary view'],
			metrics: { x: '?', y: '?', logs: '?', out: '?' },
			scene: {
				entities: {
					sum: table(
						90,
						60,
						[
							['Law of logs', 'from the law of powers'],
							['$\\log_b(xy) = \\log_b x + \\log_b y$', '$b^m \\times b^n = b^{m+n}$'],
							['$\\log_b \\frac{x}{y} = \\log_b x - \\log_b y$', '$b^m \\div b^n = b^{m-n}$'],
							['$\\log_b(x^k) = k \\log_b x$', '$(b^m)^k = b^{m \\times k}$'],
							['$\\log_b x = \\frac{\\log_c x}{\\log_c b}$', 'change of base']
						],
						{ colW: [340, 280], rowH: 48, size: 18 }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question: 'Work out $\\log 5 + \\log 20$ (base 10).',
			answer: 2,
			explain: 'Adding logs multiplies the numbers: $\\log(5 \\times 20) = \\log 100 = 2$.'
		},
		{
			kind: 'choice',
			question: 'Which statement is true?',
			choices: [
				{ text: '$\\log(x + y) = \\log x + \\log y$' },
				{ text: '$\\log(x^3) = 3\\log x$', correct: true },
				{ text: '$\\log x - \\log y = \\frac{\\log x}{\\log y}$' }
			],
			explain:
				'A power inside the log comes out in front. No law splits $\\log(x + y)$, and subtracting logs gives $\\log \\frac{x}{y}$.'
		},
		{
			kind: 'number',
			question: 'Work out $\\log_2 48 - \\log_2 3$.',
			answer: 4,
			explain: '$\\log_2 \\frac{48}{3} = \\log_2 16 = 4$.'
		}
	]
};

export default lesson;
