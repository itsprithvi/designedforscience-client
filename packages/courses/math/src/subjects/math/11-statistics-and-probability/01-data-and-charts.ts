import type { Entity, Tone } from '@dfs/engine';
import {
	bar,
	chart,
	counter,
	group,
	panel,
	sector,
	table,
	tally,
	text,
	type CounterStyle
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/11-statistics-and-probability/01-data-and-charts.md
 * The 20 fruit counters keep the ids f0…f19 (7 mango, 5 apple, 4 banana,
 * 3 orange, 1 grapes) so they slide from the pile into rows. The kit has no
 * strip-to-pie morph: the fraction strip (step 5) is replaced by a pie of
 * 20 coloured sectors (step 6).
 */

type Entities = Record<string, Entity>;

const FRUITS: { name: string; style: CounterStyle; n: number; tone: Tone; pct: number }[] = [
	{ name: 'Mango', style: 'mango', n: 7, tone: 'given', pct: 35 },
	{ name: 'Apple', style: 'apple', n: 5, tone: 'error', pct: 25 },
	{ name: 'Banana', style: 'banana', n: 4, tone: 'teal', pct: 20 },
	{ name: 'Orange', style: 'orange', n: 3, tone: 'accent', pct: 15 },
	{ name: 'Grapes', style: 'grapes', n: 1, tone: 'unknown', pct: 5 }
];
const NAMES = FRUITS.map((f) => f.name);
const COUNTS = FRUITS.map((f) => f.n);
const TONES = FRUITS.map((f) => f.tone);

/** Fruit index of counter k (0…19). */
const fruitOf = (k: number) => {
	let acc = 0;
	for (let i = 0; i < FRUITS.length; i++) {
		acc += FRUITS[i]!.n;
		if (k < acc) return i;
	}
	return FRUITS.length - 1;
};

/** A fixed shuffle of the 20 counters over a jittered 5 × 4 grid. */
const ORDER = [3, 12, 7, 19, 0, 16, 9, 5, 14, 1, 10, 17, 4, 13, 8, 2, 18, 6, 15, 11];
function pile(): Entities {
	const out: Entities = {};
	ORDER.forEach((k, slot) => {
		const c = slot % 5;
		const r = Math.floor(slot / 5);
		const jx = Math.round(Math.sin(slot * 2.3 + 1) * 22);
		const jy = Math.round(Math.cos(slot * 1.7 + 2) * 18);
		const f = FRUITS[fruitOf(k)]!;
		out[`f${k}`] = counter(90 + c * 100 + jx, 130 + r * 85 + jy, { style: f.style, r: 17 });
	});
	return out;
}

const ROW_Y = [90, 155, 220, 285, 350];
const ROW_X = 190;
const GAP = 40;

/** Counters sorted into rows inside labelled rings. */
function rows(): Entities {
	const out: Entities = {};
	let k = 0;
	FRUITS.forEach((f, i) => {
		const y = ROW_Y[i]!;
		out[`ring${i}`] = group(ROW_X + ((f.n - 1) * GAP) / 2, y, f.n * GAP + 16, 52, {
			style: 'ring',
			tone: 'muted'
		});
		out[`name${i}`] = text(ROW_X - 30, y, f.name, { size: 17, anchor: 'end' });
		for (let j = 0; j < f.n; j++, k++)
			out[`f${k}`] = counter(ROW_X + j * GAP, y, { style: f.style, r: 15 });
	});
	return out;
}

/** Tally table: Fruit · Tally · Frequency, with a tally entity in each Tally cell. */
function tallyTable(
	x: number,
	y: number,
	colW: [number, number, number],
	rowH: number,
	size: number,
	h: number
): Entities {
	const out: Entities = {
		tab: table(
			x,
			y,
			[
				['Fruit', 'Tally', 'Frequency'],
				...FRUITS.map((f) => [f.name, '', String(f.n)]),
				['Total', '', '20']
			],
			{ colW, rowH, size }
		)
	};
	FRUITS.forEach((f, i) => {
		out[`tal${i}`] = tally(x + colW[0] + 10, y + rowH * (i + 1.5), f.n, { h });
	});
	return out;
}

const BIG_TABLE = () => tallyTable(470, 90, [100, 100, 110], 38, 16, 24);
const SMALL_TABLE = () => tallyTable(565, 50, [75, 65, 80], 28, 14, 18);

const barChart = (o: Partial<Parameters<typeof chart>[6]> = {}) =>
	chart(80, 70, 420, 230, NAMES, [COUNTS], {
		max: 8,
		ticks: 1,
		catTones: TONES,
		yLabel: 'Number of students',
		...o
	});

/** 20 equal sectors, coloured by fruit, starting at 12 o'clock going clockwise. */
function pieSlices(cx: number, cy: number, r: number, labels: boolean): Entities {
	const out: Entities = {};
	let k = 0;
	FRUITS.forEach((f, i) => {
		const start = k;
		for (let j = 0; j < f.n; j++, k++)
			out[`pie${k}`] = sector(cx, cy, r, 90 - (k + 1) * 18, 90 - k * 18, { tone: f.tone });
		if (labels) {
			const mid = 90 - ((start + k) / 2) * 18;
			const a = (mid * Math.PI) / 180;
			const lr = r + 42;
			out[`pl${i}`] = text(cx + lr * Math.cos(a), cy - lr * Math.sin(a), `${f.name} ${f.pct}%`, {
				size: 15
			});
		}
	});
	return out;
}

const fruitRule = (name: string, n: number, pct: number) => `${name}: $\\frac{${n}}{20}$ = ${pct}%`;

const lesson: LessonInput = {
	id: 'data-and-charts',
	title: 'Data, tally tables, bar and pie charts',
	summary: 'Turn a messy pile of answers into a picture anyone can read in two seconds.',
	minutes: 8,
	level: 'advanced',
	version: 1,
	requires: ['fractions-decimals-percentages'],
	metrics: [
		{ key: 'total', label: 'Total' },
		{ key: 'mango', label: 'Mango' },
		{ key: 'share', label: 'Mango share' }
	],
	goals: [
		{ text: 'Know what data is, and sort it into groups', step: 2 },
		{ text: 'Count with a tally table', step: 3 },
		{ text: 'Draw and read a bar chart', step: 4 },
		{ text: 'Draw and read a pie chart from fractions of the total', step: 6 },
		{ text: 'Spot a bar chart that misleads', step: 7 }
	],
	steps: [
		{
			short: 'The pile',
			chapter: 'problem',
			title: 'Which fruit should the class buy?',
			body: [
				'Your class is planning a picnic. The teacher asks all 20 students, "What is your favourite fruit?" Each answer is drawn here as a little fruit.',
				'Looking at the pile, can you tell which fruit is the favourite? How many people chose it? It is hard to see in a jumble.'
			],
			changes: ['+ 20 fruit counters, scattered'],
			metrics: { total: '?', mango: '?', share: '?' },
			scene: {
				entities: {
					...pile(),
					q: text(400, 40, 'Which fruit is the favourite? ?', { size: 24, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Sort',
			chapter: 'explore',
			title: 'Sort the answers into groups',
			body: [
				'The answers you collect are called <b>data</b>: facts or answers gathered so you can learn something from them.',
				'Put matching answers together. Now each kind of fruit has its own row, and you can start to compare.'
			],
			callout: {
				kind: 'concept',
				text: 'Data that are names or kinds (like fruit, colour or sport) are called <b>categorical data</b>. Data that are measured or counted numbers (like height or runs) are called <b>numerical data</b>.'
			},
			changes: ['~ counters move into 5 rows, one per fruit', '+ 5 group rings with fruit names'],
			metrics: { total: '?', mango: '?', share: '?' },
			scene: {
				entities: {
					...rows(),
					q: text(400, 40, 'Which fruit is the favourite? ?', { size: 24, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Tally',
			chapter: 'technique',
			title: 'Count with tally marks',
			body: [
				'Draw one short line for each answer. When you reach the fifth, draw it <b>across the first four</b>. That makes a bundle of 5, which is quick to count.',
				'The number of times something appears is its <b>frequency</b>. Mango has a frequency of 7. Add the frequencies to check nobody was missed: $7 + 5 + 4 + 3 + 1 = 20$.'
			],
			callout: {
				kind: 'tip',
				text: 'Always check the frequencies add up to the number of people you asked.'
			},
			changes: ['+ tally table with frequencies 7, 5, 4, 3, 1 and total 20'],
			metrics: { total: 20, mango: 7, share: '?' },
			scene: {
				entities: {
					...rows(),
					...BIG_TABLE(),
					q: text(400, 40, 'Which fruit is the favourite? ?', { size: 24, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Bar chart',
			chapter: 'explore',
			title: 'Draw each count as a bar',
			body: [
				'A <b>bar chart</b> draws each frequency as a bar. The taller the bar, the more people chose it.',
				'Read a bar by looking across from its top to the number scale on the side. The mango bar reaches 7. Now the favourite jumps out at once.'
			],
			callout: {
				kind: 'tip',
				text: 'Bars in a bar chart have gaps between them, because each bar is a separate category.'
			},
			changes: ['− counters and rings', '+ bar chart with bars 7, 5, 4, 3, 1'],
			metrics: { total: 20, mango: 7, share: '?' },
			scene: { entities: { ch: barChart(), ...SMALL_TABLE() } }
		},
		{
			short: 'Part of the whole',
			chapter: 'predict',
			title: 'What fraction of the class chose mango?',
			body: [
				'Sometimes you care less about "how many" and more about "what part of the class". That is a fraction of the total.',
				'7 students chose mango, out of 20 students in all.'
			],
			changes: ['+ fraction strip of 20 cells, 7 shaded'],
			metrics: { total: 20, mango: 7, share: '?' },
			predict: {
				question: 'What fraction of the class chose mango?',
				choices: [
					{ text: '$\\frac{7}{20}$', correct: true },
					{
						text: '$\\frac{7}{13}$',
						hint: '13 is everyone who did not choose mango. The whole is all 20 students.'
					},
					{
						text: '$\\frac{1}{7}$',
						hint: 'Mango is 7 of the students, not 1. Count the shaded cells, then all the cells.'
					}
				]
			},
			scene: { entities: {} },
			live: ({ revealed }) => ({
				scene: {
					entities: {
						ch: barChart(),
						...SMALL_TABLE(),
						strip: bar(80, 385, 640, 20, { h: 34, shaded: 7, tone: 'given' }),
						stripQ: text(192, 352, revealed ? '$\\frac{7}{20} = 35\\%$' : '?', {
							size: revealed ? 20 : 24,
							tone: revealed ? 'result' : 'unknown'
						})
					}
				},
				metrics: { total: 20, mango: 7, share: revealed ? '$\\frac{7}{20}$ = 35%' : '?' }
			})
		},
		{
			short: 'Pie chart',
			chapter: 'derive',
			title: 'Bend the strip into a circle',
			body: [
				'A <b>pie chart</b> is a circle cut into slices. The whole circle is the whole class.',
				'There are 20 students, so each student gets $\\frac{1}{20}$ of the circle, which is 5%. Mango has 7 students, so its slice is $\\frac{7}{20}$ of the circle, or 35%.',
				'The slices must fill the circle exactly, because every student is in exactly one slice: $35 + 25 + 20 + 15 + 5 = 100\\%$.'
			],
			callout: {
				kind: 'warn',
				text: 'A slice shows a <b>fraction</b>, not a count. A 35% slice could be 7 students or 350 students. You need the total to know.'
			},
			changes: [
				'~ fraction strip curls into a pie chart of 20 sectors',
				'+ worked panel of fractions and percentages'
			],
			metrics: { total: 20, mango: 7, share: '$\\frac{7}{20}$ = 35%' },
			scene: {
				entities: {
					...pieSlices(220, 235, 135, true),
					work: panel(
						425,
						40,
						355,
						[
							'1 student = $\\frac{1}{20}$ of the circle = 5%',
							...FRUITS.map((f) => fruitRule(f.name, f.n, f.pct)),
							'Total: 100%'
						],
						{ lineH: 30, size: 16, highlight: 1 }
					)
				}
			}
		},
		{
			short: 'Misleading chart',
			chapter: 'insight',
			title: 'The same data can tell a different story',
			body: [
				'Both charts show the same data: 7 chose mango and 5 chose apple. On the left, the mango bar is a little taller. On the right, it looks <b>three times</b> as tall.',
				'The right chart starts its scale at 4, so it chops off the bottom of every bar. 7 is not three times 5. It is only 2 more.'
			],
			callout: {
				kind: 'warn',
				text: 'Before you compare bars, check where the number scale starts. If it does not start at 0, the heights can fool you.'
			},
			changes: [
				'− pie chart',
				'+ two bar charts of mango vs apple, one starting at 0 and one starting at 4'
			],
			metrics: { total: 20, mango: 7, share: '35%' },
			interact: {
				kind: 'toggle',
				key: 'start',
				label: 'Right chart',
				value: '4',
				options: [
					{ value: '0', label: 'Starts at 0' },
					{ value: '4', label: 'Starts at 4' }
				]
			},
			scene: { entities: {} },
			live: (v) => {
				const min = String(v.start) === '0' ? 0 : 4;
				const two = (x: number, m: number) =>
					chart(x, 90, 250, 270, ['Mango', 'Apple'], [[7, 5]], {
						min: m,
						max: 8,
						ticks: 1,
						catTones: ['given', 'error'],
						values: true,
						gap: 0.4
					});
				return {
					scene: {
						entities: {
							left: two(100, 0),
							right: two(470, min),
							lt: text(225, 50, 'Starts at 0', { size: 20 }),
							rt: text(595, 50, `Starts at ${min}`, {
								size: 20,
								tone: min ? 'error' : 'ink'
							})
						}
					},
					metrics: { total: 20, mango: 7, share: '35%' }
				};
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Data</b> are facts or answers you collect.</li><li>A <b>tally</b> counts in bundles of 5; the count is the <b>frequency</b>.</li><li>A <b>bar chart</b> shows each frequency as a bar height.</li><li>A <b>pie chart</b> shows each group as a fraction of the whole circle; slices add to 100%.</li><li>Check the scale starts at 0 before you compare bars.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: what is a "typical" value in a set of numbers? Three different averages.'
			},
			changes: ['− comparison charts', '+ summary of tally, bar and pie'],
			metrics: { total: 20, mango: 7, share: '35%' },
			scene: {
				entities: {
					...tallyTable(20, 110, [65, 55, 72], 30, 14, 18),
					ch: chart(272, 110, 300, 200, NAMES, [COUNTS], {
						max: 8,
						ticks: 2,
						catTones: TONES,
						gap: 0.25
					}),
					...pieSlices(690, 210, 75, false),
					pieCap: text(690, 310, 'Mango 35%', { size: 16 }),
					head: text(400, 50, 'Mango wins: 7 of 20 = 35%', { size: 26, tone: 'result' })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'In a pie chart of 40 students, 10 chose cricket. What angle does the cricket slice get?',
			answer: 90,
			unit: '°',
			explain: '10 out of 40 is a quarter of the class, and a quarter of 360° is 90°.'
		},
		{
			kind: 'choice',
			question:
				'A bar chart’s scale starts at ₹50, not ₹0. It shows bars for ₹60 and ₹70. On the chart, the ₹70 bar looks…',
			choices: [
				{ text: 'only a little taller than the ₹60 bar' },
				{ text: 'twice as tall as the ₹60 bar', correct: true },
				{ text: 'the same height as the ₹60 bar' }
			],
			explain:
				'Measured from ₹50, the bars are 10 and 20 tall, so ₹70 looks double ₹60 although it is only about 17% more. Check the scale starts at 0.'
		}
	]
};

export default lesson;
