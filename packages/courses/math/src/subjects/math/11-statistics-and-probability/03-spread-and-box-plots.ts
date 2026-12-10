import type { Entity, Tone } from '@dfs/engine';
import {
	boxPlot,
	card,
	dotPlot,
	group,
	interval,
	numberLine,
	panel,
	polygon,
	rect,
	sx,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/11-statistics-and-probability/03-spread-and-box-plots.md
 * Dot plots keep the ids dpA / dpB (with number lines nlA / nlB) so they
 * slide and rescale between steps. The scale is 0–30 as in the storyboard,
 * widened to 0–50 while Class A's slowest student is out at 45. The kit
 * cannot morph dots into cards, so step 4 swaps the dot plot for a row of
 * sorted cards. The box plot is shown whole rather than built piece by piece.
 */

type Entities = Record<string, Entity>;

const A = [4, 6, 7, 8, 9, 10, 11, 12, 14, 15, 25];
const B = [8, 9, 9, 10, 10, 10, 10, 10, 11, 11, 12];
const FIVE_A = [4, 7, 10, 14, 25];
const FIVE_B = [8, 9, 10, 11, 12];

/** Shared x-scale: left edge, width and range. */
const scale = (xmax: number, x = 60, w = 690) => ({ x, w, xmin: 0, xmax, ymin: 0, ymax: 1 });

/** A dot plot whose baseline is `base`, with its number line just below. */
function plot(
	id: 'A' | 'B',
	values: number[],
	base: number,
	sc: ReturnType<typeof scale>,
	o: { tones?: Tone[]; alpha?: number; tone?: Tone; r?: number; line?: boolean } = {}
): Entities {
	const h = Math.min(100, base - 30);
	const f: Frame = { ...sc, y: base - h, h };
	const out: Entities = {
		[`dp${id}`]: {
			...dotPlot(f, values, {
				r: o.r ?? (sc.xmax > 30 ? 6 : 7),
				tone: o.tone ?? (id === 'A' ? 'blue' : 'result'),
				tones: o.tones
			}),
			alpha: o.alpha ?? 1
		}
	};
	if (o.line !== false)
		out[`nl${id}`] = {
			...numberLine({
				x: sc.x,
				y: base + 10,
				width: sc.w,
				min: 0,
				max: sc.xmax,
				step: sc.xmax > 30 ? 5 : 1,
				labelEvery: sc.xmax > 30 ? 1 : 2
			}),
			alpha: o.alpha ?? 1
		};
	return out;
}

const tag = (id: string, x: number, y: number, label: string, tone: Tone = 'ink'): Entities => ({
	[id]: text(x, y, label, { size: 16, anchor: 'start', tone })
});

/** Small upward triangle under value v with a "median 10" note beside it. */
const medianMark = (id: string, sc: ReturnType<typeof scale>, y: number): Entities => {
	const x = sx({ ...sc, y: 0, h: 1 }, 10);
	return {
		[`${id}t`]: polygon([x, y, x - 9, y + 14, x + 9, y + 14], { tone: 'ink', fill: 0.8 }),
		[`${id}l`]: text(x + 14, y + 8, 'median 10', { size: 15, anchor: 'start', bold: false })
	};
};

const S30 = scale(30);
const S50 = scale(50);
const SX = (sc: ReturnType<typeof scale>, v: number) => sx({ ...sc, y: 0, h: 1 }, v);

/** Range brace from lo to hi just above a dot plot. */
const rangeBrace = (
	id: string,
	sc: ReturnType<typeof scale>,
	lo: number,
	hi: number,
	y: number,
	label: string,
	tone: Tone = 'accent'
): Entities => ({
	[id]: interval(SX(sc, lo), SX(sc, hi), y, { style: 'brace', label, tone })
});

const twoClasses = (): Entities => ({
	...tag('tA', 60, 100, 'Class A'),
	...plot('A', A, 150, S30),
	...medianMark('mA', S30, 202),
	...tag('tB', 60, 300, 'Class B', 'result'),
	...plot('B', B, 360, S30),
	...medianMark('mB', S30, 410)
});

const RANGE_A = (sc: ReturnType<typeof scale>, hi: number, y = 125) =>
	rangeBrace('rA', sc, 4, hi, y, `range = $${hi} − 4 = ${hi - 4}$`);

/** Sorted cards for Class A with halves ringed. */
function cardRow(): Entities {
	const out: Entities = {};
	const gap = 64;
	const x0 = 400 - 5 * gap;
	A.forEach((v, i) => {
		const tone: Tone = i === 5 ? 'result' : i === 2 || i === 8 ? 'accent' : 'given';
		out[`k${i}`] = card(x0 + i * gap, 150, String(v), { w: 52, h: 46, size: 20, tone });
	});
	out.lower = group(x0 + 2 * gap, 150, 4 * gap + 68, 70, {
		style: 'ring',
		tone: 'blue',
		label: 'lower half',
		labelPos: 'top'
	});
	out.upper = group(x0 + 8 * gap, 150, 4 * gap + 68, 70, {
		style: 'ring',
		tone: 'blue',
		label: 'upper half',
		labelPos: 'top'
	});
	out.kq1 = text(x0 + 2 * gap, 205, 'Q1', { size: 18, tone: 'accent' });
	out.kmed = text(x0 + 5 * gap, 205, 'median', { size: 18, tone: 'result' });
	out.kq3 = text(x0 + 8 * gap, 205, 'Q3', { size: 18, tone: 'accent' });
	return out;
}

const QUARTILE_LINES = [
	'Median = 10',
	'Lower half 4, 6, 7, 8, 9 → Q1 = 7',
	'Upper half 11, 12, 14, 15, 25 → Q3 = 14'
];

/** Wider scale for the box-plot steps, so each quarter has room for a label. */
const S28 = scale(28, 40, 720);
const PART_TONES: Tone[] = ['blue', 'teal', 'accent', 'error'];
const DOT_TONES: Tone[] = A.map((v) =>
	v === 7 || v === 10 || v === 14 ? 'muted' : PART_TONES[v < 7 ? 0 : v < 10 ? 1 : v < 14 ? 2 : 3]!
);

const lesson: LessonInput = {
	id: 'spread-and-box-plots',
	title: 'Range, quartiles, IQR and box plots',
	summary:
		'Two classes have the same median walk to school, yet one is far more predictable. Measure the difference.',
	minutes: 9,
	level: 'advanced',
	version: 1,
	requires: ['mean-median-mode'],
	metrics: [
		{ key: 'median', label: 'Median' },
		{ key: 'range', label: 'Range' },
		{ key: 'q1q3', label: 'Q1, Q3' },
		{ key: 'iqr', label: 'IQR' }
	],
	goals: [
		{ text: 'Find the range and see its weakness', step: 3 },
		{ text: 'Find the quartiles by splitting sorted data into halves', step: 4 },
		{ text: 'Find the interquartile range and see why it resists extreme values', step: 5 },
		{ text: 'Draw a box plot from five numbers', step: 6 },
		{ text: 'Read a box plot correctly and compare two groups', step: 8 }
	],
	steps: [
		{
			short: 'Two classes',
			chapter: 'problem',
			title: 'Same median. Are the classes the same?',
			body: [
				'Eleven students in each class timed their walk to school, in minutes. Each dot is one student. A chart like this is called a <b>dot plot</b>.',
				'Both classes have a median of 10 minutes. But look at the dots. Are the two classes really alike?'
			],
			changes: ['+ two dot plots, Class A and Class B, both with median 10'],
			metrics: { median: 10, range: '?', q1q3: '?', iqr: '?' },
			scene: {
				entities: {
					...twoClasses(),
					q: text(400, 40, 'Which class is more predictable? ?', { size: 22, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Range',
			chapter: 'explore',
			title: 'The range: from smallest to largest',
			body: [
				'The <b>spread</b> of data means how far apart the values are. The first measure of spread is the <b>range</b>: the largest value minus the smallest value.',
				'Class A has a range of $25 − 4 = 21$ minutes. Class B has a range of $12 − 8 = 4$ minutes. Class B’s times are much closer together.'
			],
			changes: ['+ range brackets on both dot plots'],
			metrics: { median: 10, range: 'A 21, B 4', q1q3: '?', iqr: '?' },
			scene: {
				entities: {
					...twoClasses(),
					...RANGE_A(S30, 25),
					...rangeBrace('rB', S30, 8, 12, 296, 'range = $12 − 8 = 4$', 'result')
				}
			}
		},
		{
			short: 'One extreme value',
			chapter: 'predict',
			title: 'What if one student gets lost?',
			body: [
				'One day, the slowest student in Class A takes a long detour and arrives after 45 minutes. Everyone else is the same.'
			],
			revealBody: [
				'The range jumps from 21 to <b>41</b>. One unusual student nearly doubled it. The range only looks at the two most extreme values, so it can be pulled around by a single one.'
			],
			callout: {
				kind: 'concept',
				text: 'A value far away from the rest of the data is called an <b>outlier</b>.'
			},
			changes: ["~ Class A's largest value slides from 25 to 45", '~ Class B faded'],
			metrics: { median: 10, range: 'A 21', q1q3: '?', iqr: '?' },
			predict: {
				question: 'If the 25 becomes 45, what happens to the range?',
				choices: [
					{ text: 'It goes up by 20', correct: true },
					{
						text: 'It stays the same',
						hint: 'The range is largest minus smallest, and the largest changed.'
					},
					{ text: 'It goes up by 1', hint: 'Only one student changed, but by 20 minutes.' }
				]
			},
			scene: { entities: {} },
			live: ({ revealed }) => {
				const sc = revealed ? S50 : S30;
				const hi = revealed ? 45 : 25;
				return {
					scene: {
						entities: {
							...tag('tA', 60, 100, 'Class A'),
							...plot('A', [...A.slice(0, 10), hi], 150, sc, {
								tones: [...Array<Tone>(10).fill('blue'), 'accent']
							}),
							...RANGE_A(sc, hi),
							...tag('tB', 60, 300, 'Class B', 'muted'),
							...plot('B', B, 360, sc, { alpha: 0.3 }),
							q: text(400, 245, revealed ? '25 → 45' : '25 → 45: range = ?', {
								size: 22,
								tone: revealed ? 'accent' : 'unknown'
							})
						}
					},
					metrics: { median: 10, range: revealed ? 'A 41' : 'A 21', q1q3: '?', iqr: '?' }
				};
			}
		},
		{
			short: 'Quartiles',
			chapter: 'technique',
			title: 'Cut the data into four equal groups',
			body: [
				'The median cuts the sorted data into two halves. Now find the median of <b>each half</b>. That cuts the data into four groups with the same number of values.',
				'These cutting points are the <b>quartiles</b> ("quarter" points). The <b>lower quartile, Q1</b>, is the middle of the lower half: 7. The <b>upper quartile, Q3</b>, is the middle of the upper half: 14.'
			],
			callout: {
				kind: 'tip',
				text: 'With an odd number of values, leave the median out of both halves. Here 11 values: 5 below the median, the median, 5 above.'
			},
			changes: [
				'~ Class A dots become sorted cards',
				'+ halves ringed, Q1 = 7 and Q3 = 14 marked',
				'+ panel'
			],
			metrics: { median: 10, range: 'A 21', q1q3: '7, 14', iqr: '?' },
			scene: {
				entities: {
					...cardRow(),
					work: panel(110, 260, 580, QUARTILE_LINES, { size: 18 })
				}
			}
		},
		{
			short: 'IQR',
			chapter: 'derive',
			title: 'The middle half, and why it is tougher than the range',
			body: [
				'Between Q1 and Q3 sits the <b>middle half</b> of the students. The width of that middle half is the <b>interquartile range</b>, or <b>IQR</b>: $\\text{IQR} = Q3 − Q1 = 14 − 7 = 7$ minutes.',
				'Drag the slowest student out to 45 again. The range jumps, but the IQR stays at 7. Why? Q1 and Q3 only depend on <b>which values sit in the middle</b> of each half. Moving the very last value further away does not change the order, so the middle positions hold the same values.'
			],
			callout: {
				kind: 'insight',
				text: 'The IQR ignores the top quarter and the bottom quarter, so a few extreme values cannot pull it around.'
			},
			changes: ['+ shaded middle half 7 to 14', '~ largest value draggable again'],
			metrics: { median: 10, range: 'A 21', q1q3: '7, 14', iqr: 7 },
			interact: {
				kind: 'slider',
				controls: [{ key: 'big', label: 'Slowest student (min)', min: 25, max: 45, value: 25 }]
			},
			scene: { entities: {} },
			live: (v) => {
				const hi = Number(v.big);
				return {
					scene: {
						entities: {
							...tag('tA', 60, 120, 'Class A'),
							...plot('A', [...A.slice(0, 10), hi], 210, S50, {
								tones: [...Array<Tone>(10).fill('blue'), 'accent']
							}),
							...RANGE_A(S50, hi, 180),
							mid: interval(SX(S50, 7), SX(S50, 14), 272, { tone: 'result' }),
							midL: text(SX(S50, 14) + 14, 272, 'middle half: IQR = 7', {
								size: 16,
								tone: 'result',
								anchor: 'start'
							}),
							work: panel(110, 292, 580, [...QUARTILE_LINES, 'IQR = Q3 − Q1 = 14 − 7 = 7'], {
								size: 17,
								lineH: 28,
								highlight: 3
							})
						}
					},
					metrics: { median: 10, range: `A ${hi - 4}`, q1q3: '7, 14', iqr: 7 }
				};
			}
		},
		{
			short: 'Box plot',
			chapter: 'technique',
			title: 'Five numbers make a box plot',
			body: [
				'Five numbers sum up the whole spread: the <b>minimum</b>, Q1, the median, Q3 and the <b>maximum</b>. They are called the <b>five-number summary</b>.',
				'Draw a <b>box</b> from Q1 to Q3 with a line at the median. Then draw <b>whiskers</b> out to the minimum and the maximum. This picture is a <b>box plot</b> (also called a box-and-whisker plot).'
			],
			callout: {
				kind: 'tip',
				text: 'Many textbooks call a value an outlier if it is more than $1.5 × \\text{IQR}$ beyond a quartile. Here $14 + 1.5 × 7 = 24.5$, so 25 counts as an outlier and is often drawn as a separate cross. This is an agreed rule of thumb, not a law.'
			},
			changes: ['+ box plot for Class A: 4, 7, 10, 14, 25'],
			metrics: { median: 10, range: 21, q1q3: '7, 14', iqr: 7 },
			scene: {
				entities: {
					...tag('tA', 40, 70, 'Class A'),
					...plot('A', A, 120, S28),
					...Object.fromEntries(
						['min', 'Q1', 'median', 'Q3', 'max'].map((name, i) => [
							`bn${i}`,
							text(SX(S28, FIVE_A[i]!), 204, name, { size: 15, tone: 'blue' })
						])
					),
					bpA: boxPlot({ ...S28, y: 232, h: 50 }, FIVE_A, { labels: true }),
					work: panel(200, 340, 400, ['Five-number summary: 4, 7, 10, 14, 25'], { size: 18 })
				}
			}
		},
		{
			short: 'Long ≠ more',
			chapter: 'insight',
			title: 'Which part of the box plot holds the most students?',
			body: [
				'The right whisker, from 14 to 25, is by far the longest part. Does it hold the most students?'
			],
			revealBody: [
				'No. Each part holds <b>2 students</b>, with the 3 students at 7, 10 and 14 sitting exactly on the dividing lines. Every part holds about a quarter of the data.'
			],
			callout: {
				kind: 'warn',
				text: 'A longer part of a box plot does <b>not</b> mean more data. It means the same number of values, more <b>spread out</b>. A short part means they are packed close together.'
			},
			changes: ['~ box plot parts and dots coloured to match; count labels added'],
			metrics: { median: 10, range: 21, q1q3: '7, 14', iqr: 7 },
			predict: {
				question: 'Which part of the box plot holds the most students?',
				choices: [
					{
						text: 'The long right whisker',
						hint: 'Count the dots above it. Long means spread out.'
					},
					{
						text: 'The box',
						hint: 'The box holds the middle half, split into two parts. Count each part.'
					},
					{ text: 'They all hold about the same', correct: true }
				]
			},
			scene: { entities: {} },
			live: ({ revealed }) => {
				const out: Entities = { ...tag('tA', 40, 70, 'Class A') };
				if (revealed)
					PART_TONES.forEach((tone, i) => {
						const a = SX(S28, FIVE_A[i]!);
						const b = SX(S28, FIVE_A[i + 1]!);
						out[`part${i}`] = rect(a, 226, b - a, 62, { tone, fill: 0.22, width: 0 });
						out[`cnt${i}`] = text((a + b) / 2, i % 2 ? 206 : 184, '2 students', { size: 14, tone });
					});
				Object.assign(out, plot('A', A, 120, S28, revealed ? { tones: DOT_TONES } : {}), {
					bpA: boxPlot({ ...S28, y: 232, h: 50 }, FIVE_A, { labels: true })
				});
				if (!revealed)
					out.q = text(400, 340, 'Which part holds the most? ?', { size: 22, tone: 'unknown' });
				return {
					scene: { entities: out },
					metrics: { median: 10, range: 21, q1q3: '7, 14', iqr: 7 }
				};
			}
		},
		{
			short: 'Compare',
			chapter: 'predict',
			title: 'Box plots side by side',
			body: [
				'Now build Class B’s box plot the same way. Sorted, its times are 8, 9, 9, 10, 10, 10, 10, 10, 11, 11, 12.'
			],
			revealBody: [
				'Both boxes have their median line at 10. Class B’s box is tiny, IQR 2 minutes; Class A’s is wide, IQR 7 minutes. Same centre, very different spread. Class B is far more <b>predictable</b>.'
			],
			changes: ['+ Class B box plot: 8, 9, 10, 11, 12'],
			metrics: { median: 10, range: 'A 21, B 4', q1q3: 'A 7, 14 · B 9, 11', iqr: 'A 7, B ?' },
			predict: {
				question: "What is Class B's IQR?",
				choices: [
					{ text: '2', correct: true },
					{ text: '4', hint: 'That is the range, 12 − 8. Use the quartiles.' },
					{ text: '10', hint: '10 is the median. IQR is Q3 − Q1.' }
				]
			},
			scene: { entities: {} },
			live: ({ revealed }) => {
				const S = scale(28, 110, 650);
				return {
					scene: {
						entities: {
							...tag('tA', 20, 80, 'Class A'),
							...plot('A', A, 80, S, { line: false, r: 6 }),
							bpA: boxPlot({ ...S, y: 88, h: 26 }, FIVE_A),
							...tag('tB', 20, 200, 'Class B', 'result'),
							...plot('B', B, 210, S, { line: false, r: 6 }),
							bpB: boxPlot({ ...S, y: 218, h: 26 }, FIVE_B, { tone: 'result' }),
							nl: numberLine({ x: S.x, y: 268, width: S.w, min: 0, max: 28, labelEvery: 2 }),
							work: panel(
								150,
								318,
								500,
								[
									'Lower half 8, 9, 9, 10, 10 → Q1 = 9',
									'Upper half 10, 10, 11, 11, 12 → Q3 = 11',
									'IQR = 11 − 9 = 2'
								],
								{
									size: 17,
									lineH: 30,
									shown: revealed ? 3 : 2,
									highlight: revealed ? 2 : undefined
								}
							)
						}
					},
					metrics: {
						median: 10,
						range: 'A 21, B 4',
						q1q3: 'A 7, 14 · B 9, 11',
						iqr: revealed ? 'A 7, B 2' : 'A 7, B ?'
					}
				};
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Range</b> = maximum − minimum. One extreme value can pull it a long way.</li><li>Sort, split at the median, take the middle of each half: <b>Q1</b> and <b>Q3</b>.</li><li><b>IQR</b> = Q3 − Q1: the width of the middle half. Extreme values barely affect it.</li><li>A <b>box plot</b> draws the five-number summary.</li><li>Each part of a box plot holds about a quarter of the data. Long means spread out, not more.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: a measure of spread that uses every single value, the standard deviation.'
			},
			changes: ['− dot plots', '+ summary label'],
			metrics: { median: 10, range: 'A 21, B 4', q1q3: 'A 7, 14 · B 9, 11', iqr: 'A 7, B 2' },
			scene: {
				entities: {
					sum: text(400, 50, 'A: IQR 7 · B: IQR 2', { size: 26, tone: 'result' }),
					...tag('tA', 20, 145, 'Class A'),
					bpA: boxPlot({ ...scale(28, 110, 650), y: 120, h: 50 }, FIVE_A, { labels: true }),
					...tag('tB', 20, 265, 'Class B', 'result'),
					bpB: boxPlot({ ...scale(28, 110, 650), y: 240, h: 50 }, FIVE_B, {
						labels: true,
						tone: 'result'
					}),
					same: text(400, 360, 'same median, different spread', { size: 20 })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question: 'Find the interquartile range of 2, 4, 5, 7, 9, 10, 12, 15.',
			answer: 6.5,
			tolerance: 0.01,
			explain:
				'Split at the median into 2, 4, 5, 7 and 9, 10, 12, 15. Q1 = 4.5 and Q3 = 11, so IQR = 11 − 4.5 = 6.5.'
		},
		{
			kind: 'choice',
			question:
				'On a box plot, the right whisker (from Q3 to the maximum) is very long. This means…',
			choices: [
				{ text: 'the top quarter of the values are widely spread', correct: true },
				{ text: 'more values lie above Q3 than below Q1' },
				{ text: 'most of the data is in the top quarter' }
			],
			explain:
				'Each part holds about a quarter of the data. A long part means those values are spread out, not that there are more of them.'
		}
	]
};

export default lesson;
