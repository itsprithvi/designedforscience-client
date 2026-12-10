import type { Entity } from '@dfs/engine';
import {
	axes,
	chart,
	galton,
	galtonLayout,
	histogram,
	panel,
	plot,
	polygon,
	rect,
	sample,
	segment,
	sx,
	sy,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/11-statistics-and-probability/12-normal-distribution.md
 * Ball counts come from a small seeded simulation of 1000 balls (seed 2158;
 * 10 rows gives 1, 10, 39, 114, 209, 245, 206, 119, 46, 10, 1, close to the
 * expected 1, 10, 44, 117, 205, 246, …). Balls cannot stream down, so the
 * piles appear at once. The smooth curve over the bins is an open polygon
 * of the matching normal curve. The roti data are 1000 weights binned to
 * whole grams (expected counts for mean 50 g, SD 2 g, rounded to total 1000).
 */

type Entities = Record<string, Entity>;

/** Small deterministic RNG (mulberry32). */
function rng(seed: number) {
	let a = seed >>> 0;
	return () => {
		a = (a + 0x6d2b79f5) >>> 0;
		let t = a;
		t = Math.imul(t ^ (t >>> 15), t | 1);
		t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
		return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
	};
}

/** Drop 1000 balls through `rows` rows: counts per bin. */
function simulate(rows: number, seed = 2158): number[] {
	const r = rng(seed);
	const c = Array<number>(rows + 1).fill(0);
	for (let b = 0; b < 1000; b++) {
		let k = 0;
		for (let i = 0; i < rows; i++) if (r() < 0.5) k++;
		c[k]!++;
	}
	return c;
}
const COUNTS: Record<number, number[]> = { 4: simulate(4), 10: simulate(10), 30: simulate(30) };

const pdf = (x: number, m: number, s: number) =>
	Math.exp(-((x - m) ** 2) / (2 * s * s)) / (s * Math.sqrt(2 * Math.PI));

const sdOf = (rows: number) => Math.round((Math.sqrt(rows) / 2) * 100) / 100;

/* The board. */
const BOARD = { x: 50, y: 25, w: 400, h: 370 };
const ROUTE = 'RLRRLLRLRR';

function board(rows: number, o: Parameters<typeof galton>[5] = {}, b = BOARD): Entities {
	return { board: galton(b.x, b.y, b.w, b.h, rows, { tone: 'blue', ...o }) };
}

/** Bin numbers under the board. */
function binNumbers(rows: number, b = BOARD, every = 1): Entities {
	const L = galtonLayout({ ...b, rows });
	const out: Entities = {};
	L.bins.forEach((x, i) => {
		if (i % every === 0)
			out[`bn${i}`] = text(x, L.floor + 16, String(i), { size: 14, bold: false });
	});
	return out;
}

/** The smooth normal curve over the piles (same scale as the bars). */
function curveOver(rows: number, b = BOARD): Entities {
	const L = galtonLayout({ ...b, rows });
	const counts = COUNTS[rows] ?? simulate(rows);
	const maxC = Math.max(...counts);
	const H = L.floor - L.binTop - 4;
	const m = rows / 2;
	const s = Math.sqrt(rows) / 2;
	const pts: number[] = [];
	const n = 80;
	for (let i = 0; i <= n; i++) {
		const k = -0.5 + ((rows + 1) * i) / n;
		const v = Math.min(1, (1000 * pdf(k, m, s)) / maxC);
		pts.push(L.bins[0]! + k * L.binW, L.floor - v * H);
	}
	return { curve: polygon(pts, { open: true, tone: 'accent', width: 3 }) };
}

/* Steps 6: the standard bell. */
const FN: Frame = { x: 70, y: 70, w: 660, h: 300, xmin: -6, xmax: 6, ymin: 0, ymax: 0.85 };

function bell(f: Frame, m: number, s: number, from: number, to: number, n = 80) {
	return sample(f, (x) => pdf(x, m, s), n, from, to);
}

/** Closed area under the curve between a and b (graph units). */
function areaUnder(f: Frame, m: number, s: number, a: number, b: number, scale = 1) {
	const pts = [a, 0];
	const pt = sample(f, (x) => scale * pdf(x, m, s), 60, a, b);
	pts.push(...pt, b, 0);
	return pts;
}

/* Steps 7–9: rotis. */
const FR: Frame = { x: 70, y: 60, w: 460, h: 300, xmin: 42, xmax: 58, ymin: 0, ymax: 220 };
const ROTI = [1, 2, 9, 28, 66, 121, 175, 196, 175, 121, 66, 28, 9, 2, 1];
const ROTI_EDGES = Array.from({ length: 16 }, (_, i) => 42.5 + i);
const rotiCurve = (f: Frame) => sample(f, (x) => 1000 * pdf(x, 50, 2), 100, 42, 58);

const BANDS: Record<string, { k: number; share: string }> = {
	'1': { k: 1, share: '≈ 68%' },
	'2': { k: 2, share: '≈ 95%' },
	'3': { k: 3, share: '≈ 99.7%' }
};

function rotiAxes(f: Frame, small = false): Entities {
	return {
		rAx: axes(f, {
			xstep: small ? 2 : 1,
			ystep: small ? 100 : 50,
			grid: false,
			xlabel: small ? undefined : 'weight (g)',
			ylabel: small ? undefined : 'number of rotis'
		})
	};
}

const lesson: LessonInput = {
	id: 'normal-distribution',
	title: 'The Galton board and the bell curve',
	summary:
		'Drop a thousand balls through a board of pegs and watch the most famous shape in statistics build itself.',
	minutes: 10,
	level: 'advanced',
	version: 1,
	requires: ['binomial-distribution', 'standard-deviation', 'histograms'],
	metrics: [
		{ key: 'rows', label: 'Rows' },
		{ key: 'mean', label: 'Mean' },
		{ key: 'sd', label: 'SD' },
		{ key: 'share', label: 'Share' }
	],
	goals: [
		{ text: "Model a ball's path as a series of left/right bounces", step: 2 },
		{ text: 'Count paths to explain why the middle bins fill most', step: 4 },
		{ text: 'See the bars become a smooth bell curve as rows increase', step: 5 },
		{ text: 'Describe a normal distribution by its mean and standard deviation', step: 6 },
		{ text: 'Use the 68–95–99.7 rule, with probability as area', step: 8 }
	],
	steps: [
		{
			short: 'The board',
			chapter: 'problem',
			title: 'Where will 1000 balls land?',
			body: [
				'Balls drop into the top of this board. At every peg, a ball bounces either left or right, then falls to the next row. After 10 rows, it lands in one of 11 bins.',
				'If you drop 1000 balls, how will they pile up in the bins? Evenly? Or in some shape?'
			],
			changes: ['+ Galton board with 10 rows of pegs and 11 bins'],
			metrics: { rows: 10, mean: '?', sd: '?', share: '?' },
			scene: {
				entities: {
					...board(10),
					...binNumbers(10),
					...Object.fromEntries(
						galtonLayout({ ...BOARD, rows: 10 }).bins.map((x, i) => [
							`bq${i}`,
							text(x, 340, '?', { size: 16, tone: 'unknown' })
						])
					),
					balls: text(620, 140, 'balls: 0 / 1000', { size: 20 }),
					q: text(620, 230, 'Which bins fill up? What shape?', { size: 18, tone: 'unknown' })
				}
			}
		},
		{
			short: 'One ball',
			chapter: 'explore',
			title: 'One ball, ten coin flips',
			body: [
				'At each peg, the ball is equally likely to go left or right, like flipping a fair coin. Each bounce does not depend on the one before.',
				'The bin a ball ends in is the <b>number of times it bounced right</b>. This ball went right 6 times out of 10, so it landed in bin 6. That is a binomial count, with $n = 10$ and $p = \\frac{1}{2}$.'
			],
			changes: ['+ one ball with its L/R path, landing in bin 6'],
			metrics: { rows: 10, mean: '?', sd: '?', share: '?' },
			scene: {
				entities: {
					...board(10, { path: ROUTE }),
					...binNumbers(10),
					...(() => {
						const L = galtonLayout({ ...BOARD, rows: 10 });
						const out: Entities = {};
						let off = 0;
						[...ROUTE].forEach((s, row) => {
							const peg = L.pegs[(row * (row + 1)) / 2]!;
							const x = L.cx + off + (s === 'R' ? 13 : -13);
							out[`lr${row}`] = text(x, peg.y - 9, s, {
								size: 14,
								tone: s === 'R' ? 'blue' : 'accent'
							});
							off += s === 'R' ? L.binW / 2 : -L.binW / 2;
						});
						return out;
					})(),
					tallyR: text(620, 200, 'rights: 6 → bin 6', { size: 22, tone: 'accent' }),
					route: text(620, 250, 'R L R R L L R L R R', { size: 17, tone: 'muted' })
				}
			}
		},
		{
			short: 'Guess the pile',
			chapter: 'predict',
			title: 'Which bins get the most balls?',
			body: [
				'Before any balls drop: which picture will the 1000 balls make?',
				'Think about bin 0. To land there, a ball must go left at <b>every single</b> peg.'
			],
			changes: ['+ three shape thumbnails to choose from'],
			metrics: { rows: 10, mean: '?', sd: '?', share: '?' },
			predict: {
				question: 'Which shape will the balls make?',
				choices: [
					{ text: 'A hump in the middle', correct: true },
					{
						text: 'Flat: all bins equal',
						hint: 'Each bounce is 50–50, but are there as many ways to reach bin 0 as bin 5?'
					},
					{
						text: 'Piles at both edges',
						hint: 'Reaching an edge needs every bounce to go the same way. How likely is that?'
					}
				]
			},
			scene: { entities: {} },
			live: ({ revealed }) => {
				const thumb = (
					id: string,
					y: number,
					vals: number[],
					cap: string,
					on: boolean
				): Entities => ({
					[id]: chart(560, y, 160, 62, ['', '', '', '', ''], [vals], {
						max: 5,
						gap: 0.1,
						tones: [on ? 'result' : 'muted']
					}),
					[`${id}L`]: text(640, y + 84, cap, { size: 15, tone: on ? 'result' : 'ink' })
				});
				return {
					scene: {
						entities: {
							...board(10),
							...binNumbers(10),
							...thumb('thFlat', 30, [3, 3, 3, 3, 3], 'flat (all bins equal)', false),
							...thumb('thHump', 165, [1, 3, 5, 3, 1], 'hump in the middle', !!revealed),
							...thumb('thEdge', 300, [5, 3, 1, 3, 5], 'piles at both edges', false),
							...(revealed
								? { pick: rect(545, 150, 190, 118, { tone: 'result', fill: 0, width: 3 }) }
								: {})
						}
					}
				};
			}
		},
		{
			short: 'Count the paths',
			chapter: 'derive',
			title: 'The middle has the most routes',
			body: [
				'Shrink the board to 4 rows. Every complete route, such as RLRL, has the same chance, $\\left(\\frac{1}{2}\\right)^4 = \\frac{1}{16}$. So count routes.',
				'Only 1 route reaches bin 0 (all left). But <b>6</b> routes reach the middle bin, because there are $\\binom{4}{2} = 6$ ways to choose which 2 of the 4 bounces go right. Middle bins win because there are <b>more ways</b> to get there.'
			],
			callout: {
				kind: 'insight',
				text: 'The number on each peg is the sum of the two numbers above it, because a ball can arrive from the upper left or upper right.'
			},
			changes: ['~ board reduced to 4 rows', '+ route counts on pegs and bins', '+ panel'],
			metrics: { rows: 4, mean: 2, sd: 1, share: '?' },
			scene: {
				entities: {
					...board(4, { routes: true }),
					binsL: text(630, 330, 'numbers under the bins:', { size: 15, tone: 'muted' }),
					binsL2: text(630, 356, 'routes to each bin', { size: 15, tone: 'muted' }),
					work: panel(
						480,
						110,
						300,
						[
							'Total routes: $2^4 = 16$,',
							'each equally likely',
							'P(bin 2) $= \\frac{6}{16} = \\frac{3}{8}$',
							'Routes to bin k $= \\binom{4}{k}$'
						],
						{ size: 17 }
					)
				}
			}
		},
		{
			short: 'More rows',
			chapter: 'explore',
			title: 'Add rows and drop 1000 balls',
			body: [
				'Go back to 10 rows and drop 1000 balls. The piles grow into a hump, a <b>histogram</b> with touching bars: about 246 balls in the middle bin, about 1 in each edge bin.',
				'Add more rows and the bins get narrower. The jagged top of the piles smooths out into a curve that is shaped like a bell.'
			],
			changes: [
				'+ slider for rows (4, 10, 30)',
				'+ balls piling into a histogram',
				'+ smooth curve over the outline'
			],
			metrics: { rows: 10, mean: 5, sd: 1.58, share: '?' },
			interact: {
				kind: 'slider',
				controls: [{ key: 'rows', label: 'Rows', min: 4, max: 30, value: 10, snaps: [4, 10, 30] }]
			},
			scene: { entities: {} },
			live: (v) => {
				const raw = Number(v.rows);
				const rows = [4, 10, 30].reduce((a, b) => (Math.abs(b - raw) < Math.abs(a - raw) ? b : a));
				const counts = COUNTS[rows]!;
				const mid = counts[rows / 2]!;
				return {
					scene: {
						entities: {
							...board(rows, { counts }),
							...binNumbers(rows, BOARD, rows > 10 ? 5 : 1),
							...curveOver(rows),
							info: panel(
								480,
								120,
								300,
								[
									`${rows} rows, ${rows + 1} bins`,
									'1000 balls dropped',
									`middle bin: ${mid} balls`,
									`mean $= ${rows} ÷ 2 = ${rows / 2}$`
								],
								{ size: 17 }
							)
						}
					},
					metrics: { rows, mean: rows / 2, sd: sdOf(rows), share: '?' }
				};
			}
		},
		{
			short: 'The bell curve',
			chapter: 'explore',
			title: 'The normal distribution',
			body: [
				'This smooth bell shape is called the <b>normal distribution</b>. It is symmetrical: the left half is a mirror of the right. So the mean, median and mode are all in the centre.',
				'Two numbers describe it completely: the <b>mean</b> (where the centre is) and the <b>standard deviation</b> (how wide it spreads). A bigger SD gives a wider, flatter bell. The total area under it is always 1, the whole of the probability.'
			],
			changes: ['− board', '+ bell curve with mean and SD sliders'],
			metrics: { rows: '—', mean: 0, sd: 1, share: '100%' },
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'm', label: 'Mean', min: -2, max: 2, step: 0.5, value: 0 },
					{ key: 's', label: 'SD', min: 0.5, max: 2, step: 0.25, value: 1 }
				]
			},
			scene: { entities: {} },
			live: (v) => {
				const m = Number(v.m);
				const s = Number(v.s);
				const peak = pdf(m, m, s);
				return {
					scene: {
						entities: {
							ax: axes(FN, { xstep: 1, ystep: 0.2, grid: false }),
							area: polygon(areaUnder(FN, m, s, -6, 6), {
								frame: FN,
								tone: 'blue',
								fill: 0.25,
								width: 0
							}),
							bellC: plot(FN, bell(FN, m, s, -6, 6, 120), { tone: 'blue', width: 3 }),
							mid: segment(sx(FN, m), sy(FN, 0), sx(FN, m), sy(FN, peak), {
								tone: 'accent',
								dashed: true,
								width: 2
							}),
							midL: text(sx(FN, m), Math.max(40, sy(FN, peak) - 22), 'mean = median = mode', {
								size: 15,
								tone: 'accent'
							}),
							areaL: text(sx(FN, m) + 30 + 40 * s, sy(FN, peak * 0.35), 'total area = 1', {
								size: 15,
								tone: 'blue',
								anchor: 'start'
							})
						}
					},
					metrics: { rows: '—', mean: m, sd: s, share: '100%' }
				};
			}
		},
		{
			short: 'Real data',
			chapter: 'insight',
			title: 'Roti weights from a machine',
			body: [
				'A machine makes rotis that aim for 50 g. Small random effects push each roti a little heavier or lighter, like the bounces on the board. Their weights form a bell: mean <b>50 g</b>, standard deviation <b>2 g</b>.',
				'Many measurements made of lots of small random pushes come out close to normal.'
			],
			callout: {
				kind: 'warn',
				text: 'Not everything is normal. Incomes, for example, have a long tail of very high values on one side, so a bell curve does not fit them.'
			},
			changes: [
				'+ roti-weight histogram with a normal curve, mean 50 g, SD 2 g',
				'+ inset of a lopsided income histogram'
			],
			metrics: { rows: '—', mean: '50 g', sd: '2 g', share: '?' },
			scene: {
				entities: {
					...rotiAxes(FR),
					roti: histogram(FR, ROTI_EDGES, ROTI, { tone: 'teal' }),
					rCurve: plot(FR, rotiCurve(FR), { tone: 'accent', width: 3 }),
					incAx: axes(
						{ x: 590, y: 120, w: 170, h: 110, xmin: 0, xmax: 10, ymin: 0, ymax: 10 },
						{ xstep: 20, ystep: 20, grid: false }
					),
					inc: histogram(
						{ x: 590, y: 120, w: 170, h: 110, xmin: 0, xmax: 10, ymin: 0, ymax: 10 },
						[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
						[5, 9, 7, 5, 3.5, 2.5, 1.7, 1.2, 0.8, 0.5],
						{ tone: 'muted' }
					),
					incBell: plot(
						{ x: 590, y: 120, w: 170, h: 110, xmin: 0, xmax: 10, ymin: 0, ymax: 10 },
						sample(
							{ x: 590, y: 120, w: 170, h: 110, xmin: 0, xmax: 10, ymin: 0, ymax: 10 },
							(x) => 9 * Math.exp(-((x - 5) ** 2) / 4),
							50
						),
						{ tone: 'error', width: 2 }
					),
					incX1: segment(600, 130, 750, 225, { tone: 'error', width: 3 }),
					incX2: segment(600, 225, 750, 130, { tone: 'error', width: 3 }),
					incT: text(675, 80, 'monthly incomes', { size: 15 }),
					incN: text(675, 268, 'long tail: not a bell', { size: 14, tone: 'error' })
				}
			}
		},
		{
			short: '68–95–99.7',
			chapter: 'explore',
			title: 'How much lies within 1, 2 and 3 SDs?',
			body: [
				'For a normal curve, the <b>area</b> under the curve between two weights is the chance a roti falls between them. Measure it, and you always get the same shares:',
				'about <b>68%</b> lie within 1 SD of the mean (48 g to 52 g), about <b>95%</b> within 2 SDs (46 g to 54 g), and about <b>99.7%</b> within 3 SDs (44 g to 56 g). This is the <b>68–95–99.7 rule</b>.',
				'These percentages are measured from the shape of the normal curve, and they hold for every normal curve, whatever its mean and SD.'
			],
			callout: {
				kind: 'warn',
				text: 'Probability is <b>area</b>, not height. The chance of a roti weighing exactly 50.000… g is 0, because a single line has no width. Always ask about a range: "between 48 g and 52 g".'
			},
			changes: ['− income inset', '+ shaded areas within 1, 2, 3 SD with percentages'],
			metrics: { rows: '—', mean: '50 g', sd: '2 g', share: '68%' },
			interact: {
				kind: 'toggle',
				key: 'band',
				label: 'Within',
				value: '1',
				options: [
					{ value: '1', label: '1 SD' },
					{ value: '2', label: '2 SD' },
					{ value: '3', label: '3 SD' }
				]
			},
			scene: { entities: {} },
			live: (v) => {
				const b = BANDS[String(v.band)] ?? BANDS['1']!;
				const lo = 50 - 2 * b.k;
				const hi = 50 + 2 * b.k;
				return {
					scene: {
						entities: {
							...rotiAxes(FR),
							band: polygon(areaUnder(FR, 50, 2, lo, hi, 1000), {
								frame: FR,
								tone: 'teal',
								fill: 0.4,
								width: 0
							}),
							rCurve: plot(FR, rotiCurve(FR), { tone: 'accent', width: 3 }),
							line50: segment(sx(FR, 50), sy(FR, 0), sx(FR, 50), sy(FR, 205), {
								tone: 'ink',
								width: 1.5
							}),
							line50L: text(sx(FR, 50), 44, 'area of a line = 0', { size: 14 }),
							shareL: text(655, 170, `${lo} g to ${hi} g`, { size: 20 }),
							shareP: text(655, 215, b.share, { size: 30, tone: 'teal' })
						}
					},
					metrics: {
						rows: '—',
						mean: '50 g',
						sd: '2 g',
						share: b.share.replace('≈ ', '')
					}
				};
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A Galton board ball’s bin = number of right bounces: a binomial count.</li><li>Middle bins fill most because <b>more routes</b> lead there.</li><li>With many rows, the histogram smooths into the bell-shaped <b>normal distribution</b>.</li><li>A normal curve is set by its mean (centre) and SD (spread); mean = median = mode.</li><li>Probability is area: about 68%, 95% and 99.7% lie within 1, 2 and 3 SDs.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'You have finished Statistics & Probability. You can now describe data, measure chance, and see where the bell curve comes from.'
			},
			changes: ['− toggle', '+ Galton board beside the curve'],
			metrics: { rows: 10, mean: '50 g', sd: '2 g', share: '68% / 95% / 99.7%' },
			scene: {
				entities: {
					...board(10, { counts: COUNTS[10] }, { x: 30, y: 40, w: 300, h: 340 }),
					...(() => {
						const f: Frame = {
							x: 400,
							y: 90,
							w: 360,
							h: 260,
							xmin: 42,
							xmax: 58,
							ymin: 0,
							ymax: 220
						};
						return {
							...rotiAxes(f, true),
							b3: polygon(areaUnder(f, 50, 2, 44, 56, 1000), {
								frame: f,
								tone: 'teal',
								fill: 0.15,
								width: 0
							}),
							b2: polygon(areaUnder(f, 50, 2, 46, 54, 1000), {
								frame: f,
								tone: 'teal',
								fill: 0.25,
								width: 0
							}),
							b1: polygon(areaUnder(f, 50, 2, 48, 52, 1000), {
								frame: f,
								tone: 'teal',
								fill: 0.4,
								width: 0
							}),
							rCurve: plot(f, rotiCurve(f), { tone: 'accent', width: 3 })
						};
					})(),
					res: text(580, 50, '68 – 95 – 99.7', { size: 26, tone: 'result' })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'Roti weights are normal with mean 50 g and SD 2 g. About what percentage weigh between 46 g and 54 g?',
			answer: 95,
			unit: '%',
			explain: '46 g and 54 g are 2 SDs either side of the mean, and about 95% lie within 2 SDs.'
		},
		{
			kind: 'choice',
			question: 'For a normal distribution, which is true?',
			choices: [
				{ text: 'mean = median = mode', correct: true },
				{ text: 'the mean is bigger than the median' },
				{ text: 'the mode sits at one end' }
			],
			explain:
				'The bell curve is symmetric with one peak in the middle, so mean, median and mode are all at the centre.'
		}
	]
};

export default lesson;
