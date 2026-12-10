import type { Entity } from '@dfs/engine';
import {
	counter,
	dot,
	group,
	logScale,
	machine,
	numberLine,
	panel,
	rect,
	segment,
	table,
	text
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/03-powers-roots-logs/08-logarithms.md
 * The two machines are stacked (two side by side do not fit the stage).
 * Colour-matching base/exponent/result across statements is not drawn.
 * The paired exponent/value scales are a number line over a logScale strip.
 */

type Entities = Record<string, Entity>;

const machines = (): Entities => ({
	pow: machine(400, 110, '2 to the power', { w: 160, h: 84, input: '10', output: '1024' }),
	log: machine(400, 245, '$\\log_2$', {
		w: 160,
		h: 84,
		input: '10',
		output: '1024',
		reverse: true,
		tone: 'result'
	}),
	same: text(400, 370, '$2^{10} = 1024 \\iff \\log_2 1024 = 10$', { size: 28 })
});

const doublingRows = (extra?: number) => {
	const rows = [['Hours', 'Cells', '']];
	for (let h = 0; h <= 10; h++) {
		if (extra !== undefined && h === 10) rows.push(['', String(extra), '']);
		rows.push([String(h), String(2 ** h), h ? '× 2' : '']);
	}
	return rows;
};

/* Paired scales for step 7: exponent line on top, value strip below. */
const UNIT = 90;
const X0 = 120;

const lesson: LessonInput = {
	id: 'logarithms',
	title: 'Logarithms: undoing powers',
	summary:
		'A logarithm answers one question: how many times do I multiply by the base to get this number? Count the doublings and you have it.',
	minutes: 9,
	level: 'beginner',
	version: 1,
	requires: ['laws-of-exponents'],
	metrics: [
		{ key: 'base', label: 'Base' },
		{ key: 'target', label: 'Target' },
		{ key: 'log', label: 'Log' }
	],
	goals: [
		{ text: 'Read $\\log_2 8 = 3$ as “2 to the power 3 makes 8”', step: 3 },
		{ text: 'Work out logs of exact powers, including base 10', step: 5 },
		{
			text: 'Derive $\\log_b 1 = 0$, $\\log_b b = 1$ and logs of fractions from the laws of powers',
			step: 6
		},
		{
			text: 'Place a log between two whole numbers and use it to answer “how many steps?”',
			step: 9
		}
	],
	steps: [
		{
			short: 'The question',
			chapter: 'problem',
			title: 'After how many doublings are there 1024 cells?',
			body: [
				'A jar starts with 1 cell. Every hour, each cell splits in two, so the number of cells doubles.',
				'After how many hours will there be 1024 cells? You know what you multiply by, 2. You know where you want to end up, 1024. The <b>number of steps</b> is the unknown.'
			],
			changes: ['+ jar with 1 cell', '+ question'],
			metrics: { base: 2, target: 1024, log: '?' },
			scene: {
				entities: {
					jar: group(200, 240, 160, 200, { style: 'jar', tone: 'muted' }),
					c0: counter(200, 290, { r: 14, tone: 'result' }),
					clock: text(200, 375, 'hour 0', { size: 18, tone: 'muted' }),
					q: text(560, 230, '1 → 1024 cells: ? hours', { size: 28, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Count doublings',
			chapter: 'explore',
			title: 'Count the jumps from 1',
			body: [
				'Count the doublings: 1, 2, 4, 8, 16, 32, 64, 128, 256, 512, 1024. That is <b>10</b> doublings.',
				'In powers: $2^{10} = 1024$. The answer is the <b>exponent</b>, the number of times you multiply by 2.'
			],
			changes: ['+ doubling table with × 2 jumps', '~ hour 10 row highlighted'],
			metrics: { base: 2, target: 1024, log: 10 },
			scene: {
				entities: {
					jar: group(200, 240, 160, 200, { style: 'jar', tone: 'muted' }),
					big: text(200, 270, '1024', { size: 32, tone: 'result' }),
					clock: text(200, 375, 'hour 10', { size: 18, tone: 'muted' }),
					tab: table(450, 40, doublingRows(), {
						colW: [80, 90, 60],
						rowH: 30,
						size: 15,
						highlightRow: 11
					})
				}
			}
		},
		{
			short: 'Name it',
			chapter: 'insight',
			title: '$\\log_2 1024 = 10$',
			body: [
				'The question “2 to what power gives 1024?” has a name: the <b>logarithm base 2</b> of 1024, written $\\log_2 1024$. Its answer is 10.',
				'$2^{10} = 1024$ and $\\log_2 1024 = 10$ say <b>the same fact</b>. The power machine goes from exponent to result; the log machine goes back from result to exponent.'
			],
			callout: {
				kind: 'concept',
				text: '$\\log_b x = y$ means $b^y = x$. A log is an exponent.'
			},
			changes: ['− jar', '+ power machine and log machine', '+ matched statements'],
			metrics: { base: 2, target: 1024, log: 10 },
			scene: { entities: machines() }
		},
		{
			short: 'log₂ 32',
			chapter: 'predict',
			title: 'What is $\\log_2 32$?',
			body: ['What is $\\log_2 32$?'],
			revealBody: [
				'Ask: how many 2s multiply to make 32? $2 \\times 2 \\times 2 \\times 2 \\times 2 = 32$. That’s five 2s, so $\\log_2 32 = 5$.',
				'It is not $32 \\div 2 = 16$. A log counts <b>how many times</b> you multiply by the base. It never divides the number by the base.'
			],
			callout: {
				kind: 'warn',
				text: '$\\log_2 8$ is 3, not 4. Ask “2 to the what is 8?” and count the 2s.'
			},
			changes: ['− machines', '+ chips collapsing to 32', '+ crossed-out 16'],
			metrics: { base: 2, target: 32, log: '?' },
			predict: {
				question: 'What is $\\log_2 32$?',
				choices: [
					{ text: '16', hint: 'That is 32 ÷ 2. How many 2s do you multiply to get 32?' },
					{ text: '5', correct: true },
					{
						text: '30',
						hint: 'That is 32 − 2. Count the doublings from 1: 2, 4, 8, 16, 32.'
					}
				]
			},
			scene: { entities: { q: text(400, 200, '$\\log_2 32 = ?$', { size: 52, tone: 'unknown' }) } },
			live: ({ revealed }) =>
				revealed
					? {
							scene: {
								entities: {
									q: text(400, 80, '$\\log_2 32 = 5$', { size: 44, tone: 'result' }),
									...Object.fromEntries(
										[0, 1, 2, 3, 4].map((i) => [
											`c${i}`,
											counter(220 + i * 70, 210, {
												r: 22,
												text: '2',
												tone: 'blue',
												label: String(i + 1)
											})
										])
									),
									eq: text(590, 210, '$= 32$', { size: 30 }),
									ghost: text(400, 330, '$32 \\div 2 = 16$ ✗', { size: 28, tone: 'error' })
								}
							},
							metrics: { base: 2, target: 32, log: 5 }
						}
					: {}
		},
		{
			short: 'Base 10',
			chapter: 'explore',
			title: '$\\log_{10}$ counts zeros',
			body: [
				'With base 10, each multiplication adds a zero. So $\\log_{10} 1000 = 3$, because $10^3 = 1000$. And $\\log_{10} 1{,}000{,}000 = 6$.',
				'Base 10 is so common that calculators write it as plain <b>log</b>. When you see “log 1000” with no base, it usually means $\\log_{10} 1000$.'
			],
			changes: ['− chips', '+ base-10 table with counted zeros'],
			metrics: { base: 10, target: '1,000,000', log: 6 },
			scene: {
				entities: {
					tab: table(
						160,
						80,
						[
							['Number', 'as a power of 10', '$\\log_{10}$'],
							['10', '$10^1$', '1'],
							['100', '$10^2$', '2'],
							['1000', '$10^3$', '3'],
							['1,000,000', '$10^6$', '6']
						],
						{ colW: [180, 180, 120], rowH: 50, size: 20, highlightCol: 2 }
					),
					note: text(400, 370, 'number of zeros = $\\log_{10}$', { size: 20, tone: 'accent' })
				}
			}
		},
		{
			short: 'Special values',
			chapter: 'derive',
			title: '$\\log_b 1 = 0$, $\\log_b b = 1$, and logs below zero',
			body: [
				'Every log fact is a power fact read backwards. You found that $2^0 = 1$, so $\\log_2 1 = 0$. And $2^1 = 2$, so $\\log_2 2 = 1$. The same holds for any base $b$: <b>$\\log_b 1 = 0$</b> and <b>$\\log_b b = 1$</b>.',
				'Negative exponents give fractions: $2^{-3} = \\frac{1}{8}$, so $\\log_2 \\frac{1}{8} = -3$. A negative log means the number is <b>less than 1</b>.'
			],
			callout: {
				kind: 'tip',
				text: 'No power of 2 gives 0 or a negative number, so $\\log_2 0$ and $\\log_2 (-4)$ have no answer. Logs only take positive numbers.'
			},
			changes: ['~ base-2 table extends to 2⁰ and negative powers', '+ log labels on each row'],
			metrics: { base: 2, target: '1/8', log: -3 },
			scene: {
				entities: {
					tab: table(
						180,
						50,
						[
							['Power fact', 'Log fact'],
							['$2^{-3} = \\frac{1}{8}$', '$\\log_2 \\frac{1}{8} = -3$'],
							['$2^{-2} = \\frac{1}{4}$', '$\\log_2 \\frac{1}{4} = -2$'],
							['$2^{-1} = \\frac{1}{2}$', '$\\log_2 \\frac{1}{2} = -1$'],
							['$2^0 = 1$', '$\\log_2 1 = 0$'],
							['$2^1 = 2$', '$\\log_2 2 = 1$']
						],
						{ colW: [200, 240], rowH: 40, size: 18 }
					),
					glow: rect(180, 270, 440, 80, { tone: 'result', fill: 0.2, width: 2.5 }),
					read: text(400, 395, 'read each row right to left', { size: 18, tone: 'muted' })
				}
			}
		},
		{
			short: 'In between',
			chapter: 'explore',
			title: '$\\log_2 10$ is between 3 and 4',
			body: [
				'10 is not a power of 2. But $2^3 = 8$ and $2^4 = 16$, and 10 lies between them. So $\\log_2 10$ is <b>between 3 and 4</b>.',
				'Calculators give $\\log_2 10 \\approx 3.32$. You already know it can’t be 3 (too small) or 4 (too big), and that is often enough.'
			],
			changes: ['− table', '+ paired exponent and value scales', '+ dot at 10 with guide'],
			metrics: { base: 2, target: 10, log: '3 to 4' },
			interact: {
				kind: 'slider',
				controls: [{ key: 't', label: 'Target value', min: 1, max: 64, value: 10 }]
			},
			scene: { entities: {} },
			live: (v) => {
				const t = Number(v.t);
				const L = Math.log2(t);
				const exact = Number.isInteger(L);
				const lo = Math.floor(L);
				const x = X0 + L * UNIT;
				const read = exact
					? `$\\log_2 ${t} = ${L}$`
					: `$2^{${lo}} = ${2 ** lo} < ${t} < ${2 ** (lo + 1)} = 2^{${lo + 1}}$`;
				return {
					scene: {
						entities: {
							top: numberLine({ x: X0, y: 140, width: 6 * UNIT, min: 0, max: 6, step: 1 }),
							topL: text(X0 - 20, 140, 'exponent', { size: 16, anchor: 'end' }),
							strip: logScale(X0, 300, { unit: UNIT, base: 2, from: 0, to: 6, label: 'value' }),
							guide: segment(x, 268, x, 150, { dashed: true, tone: 'result', width: 2 }),
							vd: dot(x, 274, { r: 8, tone: 'result' }),
							ed: dot(x, 140, { r: 8, tone: 'result' }),
							vL: text(x + 14, 240, String(t), { size: 18, tone: 'result', anchor: 'start' }),
							read: text(400, 390, read, { size: 24 })
						}
					},
					metrics: { base: 2, target: t, log: exact ? L : `${lo} to ${lo + 1}` }
				};
			}
		},
		{
			short: 'Different bases',
			chapter: 'technique',
			title: 'Change the base, change the question',
			body: [
				'Any positive number except 1 can be a base. For each log, turn it into a power question: “3 to the what is 81?” $3^4 = 81$, so $\\log_3 81 = 4$.',
				'$\\log_{10} \\frac{1}{100}$: “10 to the what is $\\frac{1}{100}$?” $10^{-2} = \\frac{1}{100}$, so the answer is $-2$. <b>Turning a log into a power question</b> works every time.'
			],
			callout: {
				kind: 'concept',
				text: 'Base 1 is never used: $1 \\times 1 \\times \\ldots$ is always 1, so it can’t reach any other number.'
			},
			changes: ['− scales', '+ panel of three logs with their power facts'],
			metrics: { base: 3, target: 81, log: 4 },
			interact: {
				kind: 'input',
				prompt: '$\\log_4 64$ = ?',
				answer: 3,
				otherHint: '4 × 4 = 16. Multiply by 4 once more.'
			},
			scene: { entities: {} },
			live: ({ revealed }) => ({
				scene: {
					entities: {
						facts: panel(
							170,
							60,
							460,
							[
								'$\\log_3 81 = 4$ ← $3^4 = 81$',
								'$\\log_5 25 = 2$ ← $5^2 = 25$',
								'$\\log_{10} \\frac{1}{100} = -2$ ← $10^{-2} = \\frac{1}{100}$'
							],
							{ size: 22, lineH: 46 }
						),
						...(revealed
							? {
									ans: text(400, 330, '$\\log_4 64 = 3$ ← $4^3 = 64$', { size: 26, tone: 'result' })
								}
							: {})
					}
				}
			})
		},
		{
			short: 'How many steps?',
			chapter: 'technique',
			title: 'When do the cells pass 1000?',
			body: [
				'When does the jar first have more than 1000 cells? That asks for $\\log_2 1000$. $2^9 = 512$ is too small and $2^{10} = 1024$ is enough.',
				'So $\\log_2 1000$ is between 9 and 10 (about 9.97). After 9 hours there are 512 cells; after 10 hours, 1024. The jar first has more than 1000 cells <b>after 10 hours</b>. Logs turn “how many steps of growth?” into one question.'
			],
			changes: ['~ table returns with 1000 marked', '+ log scale with 1000'],
			metrics: { base: 2, target: 1000, log: '9 to 10' },
			scene: {
				entities: {
					tab: table(40, 30, doublingRows(1000), {
						colW: [70, 80, 50],
						rowH: 28,
						size: 15,
						highlightRow: 11
					}),
					strip: logScale(290, 250, { unit: 105, base: 2, from: 6, to: 10, exponents: true }),
					mark: segment(290 + 3.966 * 105, 150, 290 + 3.966 * 105, 194, {
						arrow: 'end',
						width: 2.5,
						tone: 'error'
					}),
					markL: text(290 + 3.966 * 105, 132, '1000', { size: 18, tone: 'error' }),
					res: text(510, 350, '$\\log_2 1000 \\approx 9.97$ → after 10 hours', {
						size: 24,
						tone: 'result',
						w: 460
					})
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>$\\log_b x$ asks: $b$ to what power gives $x$?</li><li>$\\log_b x = y$ and $b^y = x$ are the same fact.</li><li>A log counts multiplications. It never divides.</li><li>$\\log_b 1 = 0$ and $\\log_b b = 1$. Numbers less than 1 have negative logs.</li><li>$\\log_{10}$ (written “log”) counts zeros. A log that isn’t whole sits between two whole numbers.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: the laws of logarithms, each one an exponent law read backwards.'
			},
			changes: ['~ summary view'],
			metrics: { base: 2, target: 1024, log: 10 },
			scene: { entities: machines() }
		}
	],
	quiz: [
		{
			kind: 'number',
			question: 'What is $\\log_3 81$?',
			answer: 4,
			explain: '$3 \\times 3 \\times 3 \\times 3 = 81$, so $3^4 = 81$.'
		},
		{
			kind: 'choice',
			question: 'What is $\\log_{10} 0.01$?',
			choices: [{ text: '2' }, { text: '−2', correct: true }, { text: '−100' }],
			explain: '$0.01 = \\frac{1}{100} = 10^{-2}$. Numbers less than 1 have negative logs.'
		}
	]
};

export default lesson;
