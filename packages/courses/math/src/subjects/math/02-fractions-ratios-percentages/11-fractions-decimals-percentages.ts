import type { Entity } from '@dfs/engine';
import {
	bar,
	grid,
	group,
	panel,
	placeChart,
	table,
	tableRowHeights,
	text
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/02-fractions-ratios-percentages/11-fractions-decimals-percentages.md
 * Score cards (a `group` box plus a `text`) keep ids `card…` and `txt…` so they slide
 * between steps. The 10 × 10 grid `g` is Amit's 3/4 throughout.
 */

type Entities = Record<string, Entity>;

/** First `n` cells of a 10 × 10 grid, column by column (so 70 = 7 full columns). */
const byColumns = (n: number) =>
	Array.from({ length: n }, (_, i) => (i % 10) * 10 + Math.floor(i / 10));

/** Amit's three quarters: three 5 × 5 quadrants. */
const QUARTERS = [
	{ r0: 0, c0: 0, r1: 5, c1: 5, tone: 'given' as const },
	{ r0: 0, c0: 5, r1: 5, c1: 10, tone: 'given' as const },
	{ r0: 5, c0: 0, r1: 10, c1: 5, tone: 'given' as const }
];

interface Card {
	name: string;
	value: string;
	x: number;
	hot?: boolean;
}

/** Score cards in a row at height y. Big on step 1, small afterwards. */
function cards(list: Card[], y: number, big = false): Entities {
	const out: Entities = {};
	for (const c of list) {
		out[`card${c.name}`] = group(c.x, y, big ? 200 : 180, big ? 90 : 50, {
			style: 'box',
			tone: c.hot ? 'result' : 'muted',
			filled: c.hot
		});
		out[`txt${c.name}`] = text(c.x, y, `${c.name}: ${c.value}`, {
			size: big ? 28 : 20,
			tone: c.hot ? 'result' : 'ink'
		});
	}
	return out;
}

const RAW: Card[] = [
	{ name: 'Amit', value: '$\\frac{3}{4}$', x: 160 },
	{ name: 'Bela', value: '0.7', x: 400 },
	{ name: 'Chen', value: '72%', x: 640 }
];

const PERCENT: Card[] = [
	{ name: 'Amit', value: '75%', x: 160, hot: true },
	{ name: 'Chen', value: '72%', x: 400 },
	{ name: 'Bela', value: '70%', x: 640 }
];

const COMMON: { frac: string; dec: string; pct: string; n: number }[] = [
	{ frac: '$\\frac{1}{2}$', dec: '0.5', pct: '50%', n: 50 },
	{ frac: '$\\frac{1}{4}$', dec: '0.25', pct: '25%', n: 25 },
	{ frac: '$\\frac{3}{4}$', dec: '0.75', pct: '75%', n: 75 },
	{ frac: '$\\frac{1}{5}$', dec: '0.2', pct: '20%', n: 20 },
	{ frac: '$\\frac{1}{10}$', dec: '0.1', pct: '10%', n: 10 },
	{ frac: '$\\frac{1}{3}$', dec: '$0.\\dot{3}$', pct: '33.3…%', n: 33 }
];

const COMMON_ROWS = COMMON.map((_, i) => `row${i + 1}`);

/**
 * The common-conversions table: a header `common` plus one single-row table
 * per conversion (`row1`…`row6`), so each row can be tapped. Row `hi` is lit.
 */
function commonTable(hi: number): Entities {
	const colW = [110, 110, 120];
	const rows = [['Fraction', 'Decimal', 'Percent'], ...COMMON.map((c) => [c.frac, c.dec, c.pct])];
	const heights = tableRowHeights({ rows, rowH: 34 });
	const out: Entities = { common: table(50, 60, [rows[0]!], { colW, rowH: 34, size: 18 }) };
	let y = 60 + heights[0]!;
	for (let i = 1; i < rows.length; i++) {
		out[COMMON_ROWS[i - 1]!] = table(50, y, [rows[i]!], {
			colW,
			rowH: 34,
			size: 18,
			header: false,
			highlightRow: i === hi ? 0 : undefined
		});
		y += heights[i]!;
	}
	return out;
}

/** Bela's grid and place chart, before and after the reveal. */
function belaScene(revealed: boolean): Entities {
	return {
		...cards(RAW, 50),
		g: grid(40, 110, 10, 10, { cell: 22, regions: QUARTERS }),
		gLabel: text(150, 360, 'Amit: $\\frac{3}{4}$', { size: 18 }),
		g2: grid(300, 110, 10, 10, { cell: 22, shaded: revealed ? byColumns(70) : [] }),
		g2Label: text(410, 360, revealed ? '70 squares' : 'Bela', { size: 18 }),
		pc: placeChart(545, 110, ['Ones', 'Tenths', 'Hundredths'], ['0', '7', null], {
			colW: 75,
			pointAfter: 0
		}),
		q: text(657, 300, revealed ? 'Bela: 0.7 = 70%' : 'Bela: 0.7 = ?%', {
			size: 26,
			tone: revealed ? 'result' : 'unknown'
		})
	};
}

const lesson: LessonInput = {
	id: 'fractions-decimals-percentages',
	title: 'Converting fractions, decimals, percentages',
	summary: 'Three ways to write the same amount, all on one 10 × 10 grid.',
	minutes: 9,
	level: 'beginner',
	version: 1,
	requires: ['decimals-and-place-value', 'equivalent-fractions'],
	metrics: [
		{ key: 'frac', label: 'Fraction' },
		{ key: 'dec', label: 'Decimal' },
		{ key: 'pct', label: 'Percent' }
	],
	goals: [
		{ text: 'Percent means “out of 100”', step: 2 },
		{ text: 'Fraction → decimal → percent using hundredths', step: 4 },
		{ text: 'Percent → fraction in simplest form', step: 6 },
		{ text: 'Handle fractions that don’t fit into 100, including recurring decimals', step: 8 }
	],
	steps: [
		{
			short: 'The question',
			chapter: 'problem',
			title: 'Three scores, three languages',
			body: [
				'Three friends took the same test. Amit’s score is $\\frac{3}{4}$ of the marks. Bela’s is 0.7. Chen’s is 72%.',
				'They can’t compare, because each score is written differently. To compare, we need to write them all the same way.'
			],
			changes: ['+ three score cards', '+ question'],
			metrics: { frac: '?', dec: '?', pct: '?' },
			scene: {
				entities: {
					...cards(RAW, 200, true),
					q: text(400, 340, 'Who did best? ?', { size: 30, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Out of 100',
			chapter: 'explore',
			title: 'One whole, 100 squares',
			body: [
				'Take one whole and cut it into 100 equal squares. One square is $\\frac{1}{100}$, which as a decimal is 0.01.',
				'There is a third name for it: <b>1 percent</b>, written 1%. “Per cent” means “out of 100”. So a <b>percentage</b> is a number of hundredths.'
			],
			callout: {
				kind: 'concept',
				text: '$1\\% = \\frac{1}{100} = 0.01$. And $100\\% = \\frac{100}{100} = 1$ whole.'
			},
			changes: ['+ 10 × 10 grid', '+ one square highlighted'],
			metrics: { frac: '$\\frac{1}{100}$', dec: '0.01', pct: '1%' },
			scene: {
				entities: {
					...cards(RAW, 50),
					g: grid(60, 110, 10, 10, { cell: 30, shaded: [0], tone: 'accent' }),
					whole: text(590, 170, '1 whole = 100 squares', { size: 24 }),
					one: text(590, 260, '$\\frac{1}{100}$ = 0.01 = 1%', { size: 28, tone: 'accent' })
				}
			}
		},
		{
			short: 'Three quarters',
			chapter: 'explore',
			title: 'Shade three quarters',
			body: [
				'Amit’s score is $\\frac{3}{4}$. Cut the grid into 4 equal parts. Each part is $100 \\div 4 = 25$ squares, so 3 parts are 75 squares.',
				'So $\\frac{3}{4}$ of the grid is 75 of the 100 squares.'
			],
			changes: ['~ grid split into quarters', '+ 75 squares shaded'],
			metrics: { frac: '$\\frac{3}{4}$', dec: '?', pct: '?' },
			scene: {
				entities: {
					...cards(RAW, 50),
					g: grid(60, 110, 10, 10, {
						cell: 30,
						regions: QUARTERS.map((q) => ({ ...q, label: '25' })),
						cutRow: 5,
						cutCol: 5
					}),
					whole: text(590, 200, '$\\frac{3}{4}$ of 100 squares', { size: 24 }),
					count: text(590, 270, '75 squares', { size: 32, tone: 'result' })
				}
			}
		},
		{
			short: 'Translate',
			chapter: 'derive',
			title: 'Why $\\frac{3}{4}$ = 0.75 = 75%',
			body: [
				'Equivalent fractions do the translating. Multiply top and bottom by 25 to get hundredths: $\\frac{3}{4} = \\frac{75}{100}$.',
				'75 hundredths is written <b>0.75</b> as a decimal, and <b>75%</b> as a percentage. Three names, one amount. Every conversion goes through hundredths.'
			],
			callout: {
				kind: 'concept',
				text: 'Fraction → hundredths → decimal (0.75) and percent (75%). Decimal → percent: count the hundredths, which is the same as × 100.'
			},
			changes: ['+ panel', '+ place chart 0.75'],
			metrics: { frac: '$\\frac{3}{4}$', dec: '0.75', pct: '75%' },
			scene: {
				entities: {
					...cards(RAW, 50),
					g: grid(60, 110, 10, 10, { cell: 30, regions: QUARTERS, cutRow: 5, cutCol: 5 }),
					calc: panel(
						430,
						100,
						340,
						[
							'$\\frac{3}{4} = \\frac{3 \\times 25}{4 \\times 25} = \\frac{75}{100}$',
							'75 hundredths = 0.75',
							'75 hundredths = 75%'
						],
						{ lineH: 44 }
					),
					pc: placeChart(450, 280, ['Ones', 'Tenths', 'Hundredths'], ['0', '7', '5'], {
						colW: 100,
						pointAfter: 0
					})
				}
			}
		},
		{
			short: 'Bela’s score',
			chapter: 'predict',
			title: 'What percent is 0.7?',
			body: ['Bela scored 0.7. Write it as a percentage. Think about what the 7 is worth.'],
			callout: {
				kind: 'warn',
				text: '0.7 is 7 tenths = 70 hundredths = 70%. It is not 7%. 7% is 0.07.'
			},
			changes: ['+ second grid', '~ place chart 0.7'],
			metrics: { frac: '?', dec: '0.7', pct: '?' },
			predict: {
				question: '0.7 = ?',
				choices: [
					{ text: '70%', correct: true },
					{
						text: '7%',
						hint: 'The 7 is in the tenths place. One tenth is 10 squares, so 7 tenths is how many squares?'
					},
					{
						text: '0.7%',
						hint: '0.7% would be less than one square. 0.7 is most of the grid.'
					}
				]
			},
			scene: { entities: belaScene(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: belaScene(true) },
							metrics: { frac: '?', dec: '0.7', pct: '70%' }
						}
					: {}
		},
		{
			short: 'Back again',
			chapter: 'technique',
			title: 'Percent to fraction, and the answer',
			body: [
				'Chen scored 72%, which is $\\frac{72}{100}$. To simplify, divide top and bottom by the HCF, 4: $\\frac{18}{25}$. As a decimal it is 0.72.',
				'Now all three are in hundredths: 75%, 72%, 70%. <b>Amit did best</b>, then Chen, then Bela.'
			],
			changes: ['+ third grid 72%', '~ panel', '~ score cards in percent'],
			metrics: { frac: '$\\frac{18}{25}$', dec: '0.72', pct: '72%' },
			scene: {
				entities: {
					...cards(PERCENT, 50),
					g: grid(30, 110, 10, 10, { cell: 15, regions: QUARTERS }),
					gLabel: text(105, 285, 'Amit 75%', { size: 17 }),
					g2: grid(195, 110, 10, 10, { cell: 15, shaded: byColumns(70) }),
					g2Label: text(270, 285, 'Bela 70%', { size: 17 }),
					g3: grid(360, 110, 10, 10, { cell: 15, shaded: byColumns(72), tone: 'blue' }),
					g3Label: text(435, 285, 'Chen 72%', { size: 17 }),
					calc: panel(
						530,
						110,
						250,
						[
							'72% = $\\frac{72}{100}$',
							'HCF of 72 and 100 is 4',
							'$\\frac{72}{100} = \\frac{18}{25}$'
						],
						{ lineH: 44, size: 17 }
					)
				}
			}
		},
		{
			short: 'Not out of 100',
			chapter: 'explore',
			title: 'Three eighths: go to thousandths',
			body: [
				'$\\frac{3}{8}$ is harder: 8 does not divide 100 exactly. But 8 does divide 1000: $1000 \\div 8 = 125$. So $\\frac{3}{8} = \\frac{375}{1000} = 0.375$.',
				'In hundredths that is 37.5, so $\\frac{3}{8} = 37.5\\%$: 37 and a half squares of the grid. Percentages can have decimals too.'
			],
			changes: ['+ 3/8 example with thousandths', '+ grid with 37.5 squares'],
			metrics: { frac: '$\\frac{3}{8}$', dec: '0.375', pct: '37.5%' },
			scene: {
				entities: {
					g: grid(590, 25, 10, 10, { cell: 6, regions: QUARTERS }),
					g2: grid(655, 25, 10, 10, { cell: 6, shaded: byColumns(70) }),
					g3: grid(720, 25, 10, 10, { cell: 6, shaded: byColumns(72), tone: 'blue' }),
					g38: grid(40, 110, 10, 10, { cell: 28, shaded: 37 }),
					half: bar(40 + 7 * 28, 110 + 3 * 28, 28, 2, { h: 28, shaded: [0] }),
					calc: panel(
						345,
						110,
						435,
						[
							'8 doesn’t go into 100 exactly',
							'8 goes into 1000: $1000 \\div 8 = 125$',
							'$\\frac{3}{8} = \\frac{3 \\times 125}{8 \\times 125} = \\frac{375}{1000} = 0.375$',
							'0.375 = 37.5 hundredths = 37.5%'
						],
						{ lineH: 46, size: 17, highlight: 3 }
					),
					count: text(562, 370, '37.5 squares', { size: 26, tone: 'result' })
				}
			}
		},
		{
			short: 'Never ending',
			chapter: 'explore',
			title: 'One third goes on forever',
			body: [
				'Try $\\frac{1}{3}$: share 100 squares among 3. Each gets 33, with 1 square left. Cut that square into 10 strips: each gets 3 more, with 1 strip left. It happens <b>every time</b>.',
				'So $\\frac{1}{3} = 0.333…$, with 3s that never stop. This is a <b>recurring decimal</b>, written $0.\\dot{3}$ (a dot over the repeating digit). As a percentage, $\\frac{1}{3} \\approx 33.3\\%$ (≈ means “about”).'
			],
			callout: {
				kind: 'insight',
				text: 'Write the fraction in simplest form first. If its denominator does not divide any of 10, 100, 1000… exactly, the decimal never ends; it repeats.'
			},
			changes: ['+ sharing animation for 1/3', '~ panel'],
			metrics: { frac: '$\\frac{1}{3}$', dec: '0.333…', pct: '33.3…%' },
			scene: {
				entities: {
					...(Object.fromEntries(
						[0, 1, 2].flatMap((k) => [
							[
								`ring${k}`,
								group(140, 100 + k * 110, 180, 60, {
									style: 'ring',
									tone: 'muted',
									label: 'gets 33',
									labelPos: 'bottom'
								})
							],
							[`share${k}`, grid(74, 82 + k * 110, 3, 11, { cell: 12, shaded: 33 })]
						])
					) as Entities),
					left: grid(300, 85, 1, 1, { cell: 30, shaded: 1, tone: 'accent' }),
					leftLabel: text(345, 100, '1 square left', { size: 18, anchor: 'start' }),
					strips: bar(300, 210, 220, 10, {
						h: 40,
						shaded: 9,
						partLabels: ['1', '1', '1', '2', '2', '2', '3', '3', '3', ''],
						label: '1 square = 10 strips',
						below: '3 each, 1 strip left'
					}),
					calc: panel(
						565,
						90,
						210,
						['0.3', '0.33', '0.333…', '$\\frac{1}{3} = 0.\\dot{3} = 33.\\dot{3}\\%$'],
						{ lineH: 42, highlight: 3 }
					)
				}
			}
		},
		{
			short: 'Useful ones',
			chapter: 'insight',
			title: 'A table worth knowing',
			body: [
				'Some conversions come up all the time. You don’t need to memorise them: each one can be rebuilt on the grid in a few seconds.',
				'But after a little practice you will start to recognise them, and that makes estimating with money and data much faster.'
			],
			changes: ['+ common conversions table', '+ mini grid'],
			metrics: { frac: '$\\frac{1}{2}$', dec: '0.5', pct: '50%' },
			interact: {
				kind: 'tap',
				key: 'row',
				label: 'Tap a row of the table',
				mode: 'one',
				targets: COMMON.map((_, i) => `row${i + 1}`)
			},
			scene: { entities: {} },
			live: (v) => {
				const i = Math.max(1, COMMON_ROWS.indexOf(String(v.row)) + 1);
				const r = COMMON[i - 1]!;
				return {
					scene: {
						entities: {
							...commonTable(i),
							mini: grid(470, 110, 10, 10, { cell: 25, shaded: r.n, topLabel: r.pct })
						}
					},
					metrics: { frac: r.frac, dec: r.dec, pct: r.pct }
				};
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Percent means “out of 100”: $1\\% = \\frac{1}{100} = 0.01$.</li><li>Fraction → decimal/percent: rename to hundredths (or thousandths).</li><li>Decimal → percent: count hundredths (× 100). 0.7 = 70%, 0.07 = 7%.</li><li>Percent → fraction: write over 100, then simplify.</li><li>Some fractions, like $\\frac{1}{3}$, give recurring decimals.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: finding a percentage of an amount, like 15% of ₹600.'
			},
			metrics: { frac: '$\\frac{3}{4}$', dec: '0.75', pct: '75%' },
			scene: {
				entities: {
					...cards(PERCENT, 50),
					g: grid(290, 110, 10, 10, { cell: 22, regions: QUARTERS }),
					gLabel: text(400, 380, '$\\frac{3}{4}$ = 0.75 = 75%', { size: 26, tone: 'result' })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'What is 0.05 as a percentage?',
			choices: [{ text: '50%' }, { text: '5%', correct: true }, { text: '0.5%' }],
			explain: '0.05 is 5 hundredths, and percent means out of 100: 5%.'
		},
		{
			kind: 'number',
			question: 'Write $\\frac{3}{5}$ as a percentage.',
			answer: 60,
			unit: '%',
			explain: '$\\frac{3}{5} = \\frac{60}{100} = 60\\%$.'
		}
	]
};

export default lesson;
