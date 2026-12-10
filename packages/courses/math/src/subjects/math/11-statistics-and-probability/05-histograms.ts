import type { Entity } from '@dfs/engine';
import {
	axes,
	counter,
	histogram,
	interval,
	numberLine,
	panel,
	polygon,
	rect,
	sx,
	sy,
	table,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/11-statistics-and-probability/05-histograms.md
 * The kit's histogram ghost layer needs the same class edges, so the
 * 8-class ghosts are a faded second histogram (step 4) and dashed outline
 * rectangles (step 7). Bar areas are shown as numbers in the bars rather
 * than grids of unit cells. The histogram keeps the id h4 (axes ax) so it
 * resizes when its heights or scale change.
 */

type Entities = Record<string, Entity>;

const EDGES4 = [0, 10, 20, 40, 80];
const FREQ4 = [10, 20, 30, 20];
const FD4 = [1, 2, 1.5, 0.5];
const EDGES8 = [0, 10, 20, 30, 40, 50, 60, 70, 80];
const FREQ8 = [10, 20, 18, 12, 8, 6, 4, 2];
const FD8 = FREQ8.map((f) => f / 10);

const groupTable = (x: number, y: number, rowH = 40, colW = [150, 120]): Entities => ({
	tab: table(
		x,
		y,
		[
			['Age (years)', 'Frequency'],
			['0 to 10', '10'],
			['10 to 20', '20'],
			['20 to 40', '30'],
			['40 to 80', '20'],
			['Total', '80']
		],
		{ colW, rowH, size: 17 }
	)
});

/** Frequency frame (equal widths and the wrong picture). */
const FF = (ymax: number): Frame => ({
	x: 80,
	y: 70,
	w: 420,
	h: 290,
	xmin: 0,
	xmax: 80,
	ymin: 0,
	ymax
});
/** Frequency-density frame, narrower to leave room for the table. */
const FD: Frame = { x: 60, y: 80, w: 290, h: 270, xmin: 0, xmax: 80, ymin: 0, ymax: 2 };

const freqAxes = (f: Frame) =>
	axes(f, { xstep: 10, ystep: 5, xlabel: 'Age (years)', ylabel: 'Frequency', grid: false });
const fdAxes = () =>
	axes(FD, {
		xstep: 10,
		ystep: 0.5,
		xlabel: 'Age (years)',
		ylabel: 'Frequency density (people per year)',
		grid: false
	});

/** Class · Frequency · Width · Frequency density, with the 20–40 row optionally hidden. */
const fdTable = (show2040: boolean): Entities => ({
	tab: table(
		400,
		90,
		[
			['Class', 'Frequency', 'Width', 'Frequency density'],
			['0–10', '10', '10', '1'],
			['10–20', '20', '10', '2'],
			['20–40', '30', '20', show2040 ? '1.5' : '?'],
			['40–80', '20', '40', '0.5']
		],
		{ colW: [65, 90, 60, 160], rowH: 40, size: 16, highlightRow: 3 }
	)
});

const AREAS = ['10', '20', '30', '20'];

const lesson: LessonInput = {
	id: 'histograms',
	title: 'Histograms and grouped data',
	summary: 'When groups have different widths, the honest picture uses area, not height.',
	minutes: 9,
	level: 'advanced',
	version: 1,
	requires: ['data-and-charts'],
	metrics: [
		{ key: 'total', label: 'Total' },
		{ key: 'fd', label: 'Frequency density' },
		{ key: 'area', label: 'Bar area' }
	],
	goals: [
		{ text: 'Group numerical data into classes', step: 2 },
		{ text: 'Draw a histogram with equal class widths', step: 3 },
		{ text: 'See why height = frequency fails for unequal widths', step: 4 },
		{ text: 'Use frequency density so that area = frequency', step: 6 },
		{ text: 'Read frequencies back off a histogram', step: 8 }
	],
	steps: [
		{
			short: 'The cinema table',
			chapter: 'problem',
			title: 'Where are the viewers crowded?',
			body: [
				'A cinema asked the ages of all 80 viewers at a film. The manager wrote the answers in four groups.',
				'Notice something odd: the groups are not the same size. "10 to 20" covers 10 years. "40 to 80" covers 40 years. Which ages are really the most crowded?'
			],
			changes: ['+ grouped frequency table with unequal groups'],
			metrics: { total: 80, fd: '?', area: '?' },
			scene: {
				entities: {
					...groupTable(80, 100),
					q: text(590, 220, 'Which ages are most crowded? ?', {
						size: 22,
						tone: 'unknown',
						w: 340
					})
				}
			}
		},
		{
			short: 'Classes',
			chapter: 'explore',
			title: 'Grouping numbers into classes',
			body: [
				'Age is <b>continuous data</b>: it can be any value on a scale, like 14 years and 3 months. With so many possible values, you put them into groups called <b>classes</b>.',
				'The class "10 to 20" means from 10 up to, but not including, 20. In symbols, $10 ≤ \\text{age} < 20$, where $≤$ means "less than or equal to". Someone exactly 20 goes in the next class, so nobody is counted twice.'
			],
			callout: {
				kind: 'concept',
				text: 'The <b>class width</b> is how wide a class is: for $20 ≤ \\text{age} < 40$ it is $40 − 20 = 20$ years.'
			},
			changes: ['+ number line 0–80 with each class as a bracket'],
			metrics: { total: 80, fd: '?', area: '?' },
			scene: {
				entities: (() => {
					const nl = { x: 60, width: 680, min: 0, max: 80 };
					const at = (v: number) => nl.x + (v / 80) * nl.width;
					const out: Entities = {
						...groupTable(80, 40, 36),
						q: text(590, 120, 'Which ages are most crowded? ?', {
							size: 22,
							tone: 'unknown',
							w: 340
						}),
						le: text(590, 200, '≤ means less than or equal to', {
							size: 16,
							bold: false,
							w: 340
						}),
						nl: numberLine({ ...nl, y: 400, step: 10 })
					};
					[0, 1, 2, 3].forEach((i) => {
						out[`cls${i}`] = interval(at(EDGES4[i]!), at(EDGES4[i + 1]!), i % 2 ? 330 : 365, {
							tone: i % 2 ? 'teal' : 'blue',
							start: 'closed',
							end: 'open',
							label: i === 1 ? '$10 ≤ \\text{age} < 20$' : undefined
						});
					});
					return out;
				})()
			}
		},
		{
			short: 'Equal widths',
			chapter: 'explore',
			title: 'A histogram with equal classes',
			body: [
				'Luckily the manager kept the full count, in classes all 10 years wide. Draw a bar for each class, touching its neighbours, on the age scale. This is a <b>histogram</b>.',
				'All the bars are the same width, so the tallest bar has the most people. The 10–20 class is the most crowded, and the crowd thins out with age.'
			],
			callout: {
				kind: 'tip',
				text: 'Histogram bars <b>touch</b>, because the classes join up along a number scale with no gaps. A bar chart has gaps, because its categories are separate.'
			},
			changes: ['~ table → 8 equal-width classes', '+ histogram of 8 touching bars'],
			metrics: { total: 80, fd: '?', area: '?' },
			scene: {
				entities: {
					ax: freqAxes(FF(20)),
					h8: histogram(FF(20), EDGES8, FREQ8, { tone: 'blue' }),
					tab: table(
						570,
						50,
						[['Age', 'Frequency'], ...FREQ8.map((f, i) => [`${i * 10}–${i * 10 + 10}`, String(f)])],
						{ colW: [90, 110], rowH: 32, size: 16 }
					)
				}
			}
		},
		{
			short: 'The wrong picture',
			chapter: 'predict',
			title: 'What goes wrong when widths differ?',
			body: [
				'Now draw the manager’s 4 groups the same way: height = frequency. The 40–80 bar is 20 tall and 40 wide. It looks like a huge crowd of older viewers.'
			],
			revealBody: [
				'Your eye judges a bar by its <b>area</b>, its whole size. The 40–80 bar has 4 times the area of the 10–20 bar, yet both hold exactly <b>20 people</b>.'
			],
			callout: {
				kind: 'warn',
				text: 'With unequal class widths, never draw bar height = frequency. Wide classes look far bigger than they really are.'
			},
			changes: [
				'− equal-width histogram (ghosted)',
				'+ wrong histogram, height = frequency, with areas 100, 200, 600, 800'
			],
			metrics: { total: 80, fd: '?', area: '?' },
			predict: {
				question:
					'Both the 10–20 and the 40–80 groups have 20 people. If both bars are drawn 20 tall, how will they look?',
				choices: [
					{ text: 'The 40–80 bar looks 4 times as big', correct: true },
					{ text: 'They look the same', hint: 'Same height, but how wide is each bar?' },
					{
						text: 'The 10–20 bar looks bigger',
						hint: 'The 40–80 bar covers 40 years, the 10–20 bar only 10.'
					}
				]
			},
			scene: { entities: {} },
			live: ({ revealed }) => ({
				scene: {
					entities: {
						ax: freqAxes(FF(30)),
						h8: { ...histogram(FF(30), EDGES8, FREQ8, { tone: 'muted' }), alpha: 0.3 },
						h4: histogram(FF(30), EDGES4, FREQ4, {
							tone: 'accent',
							areaLabels: revealed ? ['100', '200', '600', '800'] : undefined,
							highlight: revealed ? [1, 3] : undefined
						}),
						...groupTable(545, 100, 38, [120, 110]),
						...(revealed
							? {
									warn: text(400, 30, '40–80 looks 4 times as big as 10–20', {
										size: 20,
										tone: 'error'
									})
								}
							: {})
					}
				},
				metrics: { total: 80, fd: '?', area: revealed ? '40–80 bar: 800' : '?' }
			})
		},
		{
			short: 'Area = frequency',
			chapter: 'derive',
			title: 'Make the area tell the truth',
			body: [
				'Here is the fix. Make each bar’s <b>area</b> equal to the number of people in it.',
				'The area of a rectangle is width × height, the number of cells in its grid. For the 40–80 bar, you need width × height = 20 with a width of 40. So the height must be $20 ÷ 40 = 0.5$.'
			],
			callout: {
				kind: 'concept',
				text: 'Height $= \\dfrac{\\text{frequency}}{\\text{class width}}$ is called the <b>frequency density</b>. Here it means "people per year of age".'
			},
			changes: ['~ 40–80 bar height 20 → 0.5', '+ panel deriving frequency density'],
			metrics: { total: 80, fd: '40–80: 0.5', area: 20 },
			scene: {
				entities: (() => {
					const f = FF(30);
					const out: Entities = {
						ax: freqAxes(f),
						old: { ...histogram(f, [40, 80], [20], { tone: 'muted' }), alpha: 0.25 },
						h4: histogram(f, EDGES4, [10, 20, 30, 0.5], {
							tone: 'accent',
							areaLabels: ['', '', '', 'area 20']
						}),
						work: panel(
							530,
							110,
							250,
							[
								'Area = width × height',
								'We want: area = frequency',
								'So: height = frequency ÷ width',
								'40–80: $20 ÷ 40 = 0.5$'
							],
							{ size: 15, highlight: 3 }
						)
					};
					for (let i = 0; i < 20; i++)
						out[`p${i}`] = counter(sx(f, 42) + (i % 10) * 20.5, i < 10 ? 225 : 275, {
							style: 'person',
							r: 9
						});
					return out;
				})()
			}
		},
		{
			short: 'All the bars',
			chapter: 'predict',
			title: 'Find each frequency density',
			body: [
				'Do the same for every class: frequency ÷ width. Now every bar’s area equals its frequency, and the areas add up to all 80 viewers: $10 + 20 + 30 + 20 = 80$.',
				'The tallest bar is now 10–20, with 2 people per year. That is the most <b>crowded</b> age range. The picture tells the truth.'
			],
			changes: [
				'+ frequency density table',
				'~ bars resized to heights 1, 2, 1.5, 0.5',
				'~ vertical axis → frequency density'
			],
			metrics: { total: 80, fd: '1, 2, ?, 0.5', area: '10, 20, ?, 20' },
			predict: {
				question: 'What is the frequency density for 20–40?',
				choices: [
					{ text: '1.5', correct: true },
					{ text: '30', hint: 'That is the frequency. Divide by the width.' },
					{ text: '15', hint: 'The width is $40 − 20 = 20$, not 2.' }
				]
			},
			scene: { entities: {} },
			live: ({ revealed }) => ({
				scene: {
					entities: {
						ax: fdAxes(),
						h4: histogram(FD, EDGES4, revealed ? FD4 : [1, 2, 0, 0.5], {
							tone: 'accent',
							areaLabels: revealed ? AREAS : ['10', '20', '', '20']
						}),
						...(revealed
							? {}
							: { q: text(sx(FD, 30), sy(FD, 0.3), '?', { size: 30, tone: 'unknown' }) }),
						...fdTable(revealed)
					}
				},
				metrics: revealed
					? { total: 80, fd: '1, 2, 1.5, 0.5', area: '10, 20, 30, 20' }
					: { total: 80, fd: '1, 2, ?, 0.5', area: '10, 20, ?, 20' }
			})
		},
		{
			short: 'Same shape',
			chapter: 'insight',
			title: 'The honest picture matches the detailed one',
			body: [
				'Lay the detailed histogram behind the new one, also drawn with frequency density. The wide bars sit at the <b>average height</b> of the narrow bars they replace.',
				'For example, 1.8 and 1.2 average to 1.5. The same shape comes through: crowded in the teens, thinning out with age.'
			],
			changes: ['+ ghost of 8-class histogram in frequency density'],
			metrics: { total: 80, fd: '1, 2, 1.5, 0.5', area: '10, 20, 30, 20' },
			scene: {
				entities: {
					ax: fdAxes(),
					h4: histogram(FD, EDGES4, FD4, { tone: 'accent' }),
					...Object.fromEntries(
						FD8.map((h, i) => [
							`g${i}`,
							polygon([i * 10, 0, i * 10 + 10, 0, i * 10 + 10, h, i * 10, h], {
								frame: FD,
								tone: 'ink',
								fill: 0,
								dashed: true,
								width: 2
							})
						])
					),
					g18: text(sx(FD, 25), sy(FD, 1.8) - 14, '1.8', { size: 14 }),
					g12: text(sx(FD, 35), sy(FD, 1.2) - 14, '1.2', { size: 14 }),
					...fdTable(true)
				}
			}
		},
		{
			short: 'Reading back',
			chapter: 'technique',
			title: 'How many viewers were aged 30 to 50?',
			body: [
				'To read a histogram, turn the area back into people: frequency = frequency density × width.',
				'The 30–40 part has area $1.5 × 10 = 15$. The 40–50 part has area $0.5 × 10 = 5$. About <b>20 viewers</b> were aged 30 to 50.'
			],
			callout: {
				kind: 'tip',
				text: 'This is an <b>estimate</b>: it assumes people are spread evenly inside each class. Here the full count also gives $12 + 8 = 20$, but it will not always match exactly.'
			},
			changes: ['+ shaded region 30 to 50 with area working'],
			metrics: { total: 80, fd: '1.5 and 0.5', area: '15 + 5 = 20' },
			scene: {
				entities: {
					ax: fdAxes(),
					h4: histogram(FD, EDGES4, FD4, { tone: 'accent' }),
					r1: polygon([30, 0, 40, 0, 40, 1.5, 30, 1.5], {
						frame: FD,
						tone: 'blue',
						fill: 0.6,
						width: 2.5
					}),
					r2: polygon([40, 0, 50, 0, 50, 0.5, 40, 0.5], {
						frame: FD,
						tone: 'blue',
						fill: 0.6,
						width: 2.5
					}),
					r1L: text(sx(FD, 35), sy(FD, 0.75), '15', { size: 16 }),
					r2L: text(sx(FD, 45), sy(FD, 0.5) - 14, '5', { size: 16 }),
					work: panel(
						420,
						120,
						350,
						[
							'Frequency = density × width',
							'30 to 40: $1.5 × 10 = 15$',
							'40 to 50: $0.5 × 10 = 5$',
							'Estimate: $15 + 5 = 20$'
						],
						{ size: 18, highlight: 3 }
					)
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Continuous data is grouped into <b>classes</b>, like $10 ≤ \\text{age} < 20$.</li><li>A <b>histogram</b> has touching bars on a number scale.</li><li>In a histogram, <b>area</b> shows frequency.</li><li><b>Frequency density</b> = frequency ÷ class width. Use it as the bar height.</li><li>Frequency = frequency density × width.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Later, histograms of huge data sets smooth out into a bell-shaped curve, and area still means "how many".'
			},
			changes: ['− panel and shading', '+ area labels'],
			metrics: { total: 80, fd: '1, 2, 1.5, 0.5', area: '10, 20, 30, 20' },
			scene: {
				entities: {
					ax: fdAxes(),
					h4: histogram(FD, EDGES4, FD4, { tone: 'accent', areaLabels: AREAS }),
					frame: rect(440, 170, 320, 90, { tone: 'result', fill: 0.12, width: 2 }),
					big: text(600, 215, 'Area = frequency', { size: 28, tone: 'result' })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question: 'The class $10 \\le t < 30$ has a frequency of 50. What is its frequency density?',
			answer: 2.5,
			explain: 'Frequency density = frequency ÷ class width = $50 \\div 20 = 2.5$.'
		},
		{
			kind: 'choice',
			question:
				'In a histogram, the bar for $50 \\le \\text{age} < 70$ has frequency density 3. How many people are in this class?',
			choices: [{ text: '3' }, { text: '60', correct: true }, { text: '23' }],
			explain:
				'Frequency = frequency density × width = $3 \\times 20 = 60$. The area of the bar shows the frequency.'
		}
	]
};

export default lesson;
