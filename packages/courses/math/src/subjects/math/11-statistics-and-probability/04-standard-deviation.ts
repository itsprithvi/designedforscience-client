import type { Entity, Tone } from '@dfs/engine';
import {
	dotPlot,
	grid,
	interval,
	numberLine,
	panel,
	segment,
	sx,
	table,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/11-statistics-and-probability/04-standard-deviation.md
 * Squares drawn to the dot plot's scale (60 units per cm) would cover each
 * other, so the squares on the distances sit in their own row under the
 * plot, drawn as unit-cell grids (sq0…sq7, same order as the sorted
 * values). The "pour and re-level" animation is shown as its two end
 * states side by side (the 32-cell pile and the 8 squares of 4). The
 * storyboard's second callout on step 5 is kept as a body paragraph.
 */

type Entities = Record<string, Entity>;

const TRAY_A = [2, 4, 4, 4, 5, 5, 7, 9];
const TRAY_B = [4, 5, 5, 5, 5, 5, 5, 6];
const DIST_A = TRAY_A.map((v) => Math.abs(v - 5)); // 3, 1, 1, 1, 0, 0, 2, 4

type Scale = { x: number; w: number; xmin: number; xmax: number };
const FULL: Scale = { x: 100, w: 600, xmin: 0, xmax: 10 };
const X = (s: Scale, v: number) => sx({ ...s, y: 0, h: 1, ymin: 0, ymax: 1 }, v);

/** Dot plot with its baseline at `base` and a number line just below. */
function tray(
	id: 'A' | 'B',
	values: number[],
	base: number,
	s: Scale,
	o: { r?: number; unstack?: boolean; alpha?: number; tone?: Tone; labelEvery?: number } = {}
): Entities {
	const h = Math.min(190, base - 30);
	const f: Frame = { ...s, y: base - h, h, ymin: 0, ymax: 1 };
	const alpha = o.alpha ?? 1;
	return {
		[`dp${id}`]: {
			...dotPlot(f, values, {
				r: o.r ?? 8,
				unstack: o.unstack,
				tone: o.tone ?? (id === 'A' ? 'result' : 'teal')
			}),
			alpha
		},
		[`nl${id}`]: {
			...numberLine({
				x: s.x,
				y: base + 10,
				width: s.w,
				min: s.xmin,
				max: s.xmax,
				labelEvery: o.labelEvery ?? 1
			}),
			alpha
		}
	};
}

/** Scene y of row i in an unstacked dot plot (see dotPositions). */
const rowY = (base: number, r: number, i: number) => base - r - 2 - i * r * 2.6;

/** Distance segments from each (unstacked) dot to the mean, with their lengths. */
function distances(
	values: number[],
	mean: number,
	base: number,
	s: Scale,
	r: number,
	prefix = 'd'
): Entities {
	const out: Entities = {};
	values.forEach((v, i) => {
		const y = rowY(base, r, i);
		const d = Math.abs(v - mean);
		if (d > 0)
			out[`${prefix}${i}`] = segment(X(s, v), y, X(s, mean), y, { tone: 'accent', width: 3 });
		const left = v < mean;
		out[`${prefix}l${i}`] = text(X(s, v) + (left ? -r - 6 : r + 6), y, String(d), {
			size: 14,
			anchor: left ? 'end' : 'start',
			tone: 'accent'
		});
	});
	return out;
}

const meanLine = (s: Scale, m: number, y0: number, y1: number, label: string): Entities => ({
	ml: segment(X(s, m), y0, X(s, m), y1, { dashed: true, tone: 'ink', width: 2 }),
	mlL: text(X(s, m), y0 - 14, label, { size: 15 })
});

/** The squares on the distances, in a row along a floor at y = floor. */
function squares(
	x0: number,
	floor: number,
	cell: number,
	labels: (d: number) => string,
	slot = 70,
	gap = 20
): Entities {
	const out: Entities = {};
	let x = x0;
	DIST_A.forEach((d, i) => {
		const w = Math.max(d * cell, slot);
		const cx = x + w / 2;
		out[`sq${i}`] = grid(cx - (d * cell) / 2, floor - d * cell, d, d, {
			cell,
			shaded: d * d,
			tone: d === 4 ? 'error' : 'accent'
		});
		out[`sl${i}`] = text(cx, floor - d * cell - 14, labels(d), { size: 14 });
		x += w + gap;
	});
	return out;
}
const squareLabel = (d: number) => (d ? `$${d}^2 = ${d * d}$` : '$0$');

const lesson: LessonInput = {
	id: 'standard-deviation',
	title: 'Standard deviation',
	summary:
		'Build the standard deviation out of real squares, and see it as the side of the "average square".',
	minutes: 10,
	level: 'advanced',
	version: 1,
	requires: ['spread-and-box-plots', 'squares-cubes-and-roots'],
	metrics: [
		{ key: 'mean', label: 'Mean' },
		{ key: 'variance', label: 'Variance' },
		{ key: 'sd', label: 'SD' }
	],
	goals: [
		{ text: "Measure each value's distance from the mean", step: 2 },
		{ text: 'Square the distances and find the average square, the variance', step: 4 },
		{ text: 'Take the square root to get the standard deviation', step: 5 },
		{ text: 'Know that standard deviation measures spread, not size', step: 7 },
		{ text: 'Know the difference between population and sample standard deviation', step: 8 }
	],
	steps: [
		{
			short: 'Two trays',
			chapter: 'problem',
			title: 'Which tray grew more evenly?',
			body: [
				'Each tray has 8 seedlings. Their heights, in centimetres, are shown as dots. Both trays have a mean height of 5 cm.',
				'Tray B looks more even. But <b>how much</b> more? You want one number that measures spread and uses every seedling, not only the middle half.'
			],
			changes: ['+ two dot plots with mean line at 5'],
			metrics: { mean: '5 cm', variance: '?', sd: '?' },
			scene: {
				entities: {
					q: text(400, 30, 'How spread out? ?', { size: 22, tone: 'unknown' }),
					tA: text(30, 140, 'Tray A', { size: 16, anchor: 'start', tone: 'result' }),
					...tray('A', TRAY_A, 170, FULL),
					tB: text(30, 340, 'Tray B', { size: 16, anchor: 'start', tone: 'teal' }),
					...tray('B', TRAY_B, 380, FULL),
					...meanLine(FULL, 5, 80, 390, 'mean 5 cm')
				}
			}
		},
		{
			short: 'Distances',
			chapter: 'explore',
			title: 'How far is each seedling from the mean?',
			body: [
				'Spread is about how far values are from the centre. So measure each seedling’s <b>distance from the mean</b>.',
				'The seedling at 2 cm is 3 cm from the mean. The one at 9 cm is 4 cm away. Distances are always 0 or more, whichever side of the mean the value is on.'
			],
			changes: [
				'~ Tray A dots spread into 8 rows',
				'+ distance segments 3, 1, 1, 1, 0, 0, 2, 4',
				'~ Tray B faded'
			],
			metrics: { mean: '5 cm', variance: '?', sd: '?' },
			scene: {
				entities: {
					tA: text(30, 160, 'Tray A', { size: 16, anchor: 'start', tone: 'result' }),
					...meanLine(FULL, 5, 60, 250, 'mean 5 cm'),
					...tray('A', TRAY_A, 240, FULL, { unstack: true }),
					...distances(TRAY_A, 5, 240, FULL, 8),
					tB: {
						...text(30, 350, 'Tray B', { size: 16, anchor: 'start', tone: 'teal' }),
						alpha: 0.3
					},
					...tray('B', TRAY_B, 390, FULL, { r: 7, alpha: 0.3 })
				}
			}
		},
		{
			short: 'Square them',
			chapter: 'derive',
			title: 'Turn each distance into a square',
			body: [
				'Now build a square on each distance. A distance of 3 cm gives a square of area $3^2 = 9$. A distance of 4 cm gives $4^2 = 16$.',
				'Notice what squaring does: the far-away seedling at 9 cm makes a square of 16, while the close ones make squares of 1. Squaring makes <b>far values count extra</b>.'
			],
			callout: {
				kind: 'insight',
				text: 'Why squares and not plain distances? Both are real measures of spread. Squares became the standard because far-away values then matter more, and because squares have neat properties that a lot of later maths relies on.'
			},
			changes: ['+ a square on each distance: areas 9, 1, 1, 1, 0, 0, 4, 16'],
			metrics: { mean: '5 cm', variance: '?', sd: '?' },
			scene: {
				entities: {
					tA: text(30, 160, 'Tray A', { size: 16, anchor: 'start', tone: 'result' }),
					...meanLine(FULL, 5, 60, 250, 'mean 5 cm'),
					...tray('A', TRAY_A, 240, FULL, { unstack: true }),
					...distances(TRAY_A, 5, 240, FULL, 8),
					...squares(80, 420, 20, squareLabel)
				}
			}
		},
		{
			short: 'Average square',
			chapter: 'derive',
			title: 'Level the squares: the variance',
			body: [
				'Add up the areas of all the squares: $9 + 1 + 1 + 1 + 0 + 0 + 4 + 16 = 32$. Now share that area equally between the 8 seedlings, exactly as you found a mean by levelling: $32 ÷ 8 = 4$.',
				'This "average square" is called the <b>variance</b>. Tray A has a variance of 4. Its units are square centimetres, because it is an area.'
			],
			changes: ['~ squares merge into 32 cells, then split into 8 squares of area 4', '+ panel'],
			metrics: { mean: '5 cm', variance: '4 cm²', sd: '?' },
			scene: {
				entities: {
					pile: grid(80, 90, 4, 8, { cell: 24, shaded: 32, tone: 'accent' }),
					pileL: text(176, 66, 'total 32', { size: 18 }),
					arrow: segment(300, 138, 360, 138, { arrow: 'end', width: 3, tone: 'muted' }),
					...Object.fromEntries(
						Array.from({ length: 8 }, (_, i) => [
							`even${i}`,
							grid(380 + i * 50, 120, 2, 2, { cell: 18, shaded: 4, tone: 'result' })
						])
					),
					evenL: text(575, 92, '8 squares of area 4', { size: 18, tone: 'result' }),
					work: panel(
						60,
						240,
						680,
						[
							'Total area: $9 + 1 + 1 + 1 + 0 + 0 + 4 + 16 = 32$',
							'Shared between 8 seedlings: $32 ÷ 8 = 4$',
							'Variance = 4 cm²'
						],
						{ size: 18, highlight: 2 }
					)
				}
			}
		},
		{
			short: 'Square root',
			chapter: 'derive',
			title: 'The side of the average square',
			body: [
				'The variance is in cm², but heights are in cm. To get back to centimetres, take the side of the average square: $\\sqrt{4} = 2$. This is the <b>standard deviation</b>, or <b>SD</b>.',
				'Tray A’s standard deviation is <b>2 cm</b>. Roughly speaking, it is a typical distance from the mean, with far-away seedlings counting extra.',
				'Recipe: find the mean; find each distance from it; square each distance; find the mean of the squares (variance); take the square root (standard deviation). The symbol is $\\sigma$, the Greek letter "sigma".'
			],
			callout: {
				kind: 'warn',
				text: 'The SD is not the plain average distance. The average distance here is $(3 + 1 + 1 + 1 + 0 + 0 + 2 + 4) ÷ 8 = 1.5$ cm. The SD is larger, 2 cm, because squaring made the far seedlings count extra.'
			},
			changes: ['+ side of average square marked 2 cm; band from 3 to 7 shaded'],
			metrics: { mean: '5 cm', variance: '4 cm²', sd: '2 cm' },
			scene: {
				entities: (() => {
					const S: Scale = { x: 60, w: 400, xmin: 0, xmax: 10 };
					return {
						ghostSq: {
							...grid(X(S, 3), 180, 2, 2, { cell: 40, shaded: 4, tone: 'result' }),
							alpha: 0.4
						},
						avgSq: grid(X(S, 5), 180, 2, 2, { cell: 40, shaded: 4, tone: 'result' }),
						side: interval(X(S, 5), X(S, 7), 175, {
							style: 'brace',
							label: '2 cm',
							tone: 'result'
						}),
						...tray('A', TRAY_A, 330, S),
						band: interval(X(S, 3), X(S, 7), 400, { tone: 'result' }),
						bandL: text(X(S, 7) + 14, 400, '1 SD either side', {
							size: 15,
							anchor: 'start',
							tone: 'result'
						}),
						work: panel(
							478,
							120,
							302,
							[
								'Variance = 4 cm²',
								'SD = $\\sqrt{4} = 2$ cm',
								'$\\sigma = \\sqrt{\\dfrac{\\text{sum of (distance from mean)}^2}{n}}$'
							],
							{ size: 15, highlight: 1 }
						)
					};
				})()
			}
		},
		{
			short: 'Tray B',
			chapter: 'predict',
			title: "What is Tray B's standard deviation?",
			body: [
				'Tray B’s seedlings are 4, 5, 5, 5, 5, 5, 5 and 6 cm. Only two are away from the mean, each by 1 cm.'
			],
			revealBody: [
				'Follow the same recipe. Two squares of area 1 give a total of 2. Shared between 8: $2 ÷ 8 = 0.25$. The side of that square is $\\sqrt{0.25} = 0.5$ cm, because $0.5 × 0.5 = 0.25$.'
			],
			changes: ['+ Tray B distances and squares', '~ Tray A moved to the top'],
			metrics: { mean: '5 cm', variance: 'A 4, B ?', sd: 'A 2, B ?' },
			predict: {
				question: "Is Tray B's SD bigger or smaller than Tray A's 2 cm?",
				choices: [
					{ text: 'Much smaller', correct: true },
					{
						text: 'The same, because the means are equal',
						hint: 'Equal means say nothing about spread. Look how close the dots are.'
					},
					{ text: 'Bigger', hint: 'Tray B’s distances are tiny, so its squares are tiny.' }
				]
			},
			scene: { entities: {} },
			live: ({ revealed }) => {
				const S: Scale = { x: 60, w: 500, xmin: 0, xmax: 10 };
				const out: Entities = {
					...tray('A', TRAY_A, 90, S, { r: 6 }),
					tA: text(590, 70, 'Tray A: SD 2 cm', { size: 16, anchor: 'start', tone: 'result' }),
					...meanLine(S, 5, 175, 340, 'mean 5 cm'),
					...tray('B', TRAY_B, 330, S, { r: 7, unstack: true }),
					...distances(TRAY_B, 5, 330, S, 7, 'b'),
					tB: text(590, 170, 'Tray B', { size: 16, anchor: 'start', tone: 'teal' }),
					bsq0: grid(600, 230, 1, 1, { cell: 50, shaded: 1, tone: 'teal' }),
					bsq1: grid(690, 230, 1, 1, { cell: 50, shaded: 1, tone: 'teal' }),
					bsqL0: text(625, 214, '$1^2 = 1$', { size: 14 }),
					bsqL1: text(715, 214, '$1^2 = 1$', { size: 14 })
				};
				if (revealed)
					out.work = panel(
						585,
						300,
						195,
						['Total area: $1 + 1 = 2$', 'Variance: $2 ÷ 8 = 0.25$', 'SD: $\\sqrt{0.25} = 0.5$ cm'],
						{ size: 14, highlight: 2 }
					);
				else out.q = text(680, 340, 'SD = ?', { size: 22, tone: 'unknown' });
				return {
					scene: { entities: out },
					metrics: revealed
						? { mean: '5 cm', variance: 'A 4, B 0.25', sd: 'A 2, B 0.5' }
						: { mean: '5 cm', variance: 'A 4, B ?', sd: 'A 2, B ?' }
				};
			}
		},
		{
			short: 'Shift everything',
			chapter: 'insight',
			title: 'Does taller mean more spread out?',
			body: [
				'A month later, every seedling in Tray A has grown exactly 10 cm. Will the standard deviation grow too?',
				'Slide and watch. The mean moves from 5 to 15. But every seedling moved by the same amount, so every <b>distance from the mean</b> is unchanged. The squares are the same, so the SD stays <b>2 cm</b>.'
			],
			callout: {
				kind: 'warn',
				text: 'Standard deviation measures <b>spread</b>, not size. Tall plants can have a small SD; short plants can have a big one.'
			},
			changes: ['+ slider adding the same amount to every seedling', '− Tray B'],
			metrics: { mean: '5 cm', variance: '4 cm²', sd: '2 cm' },
			interact: {
				kind: 'slider',
				controls: [{ key: 'add', label: 'Add to every seedling (cm)', min: 0, max: 10, value: 0 }]
			},
			scene: { entities: {} },
			live: (v) => {
				const add = Number(v.add);
				const S: Scale = { x: 50, w: 700, xmin: 0, xmax: 25 };
				const vals = TRAY_A.map((h) => h + add);
				const m = 5 + add;
				return {
					scene: {
						entities: {
							...meanLine(S, m, 95, 260, `mean = ${m} cm`),
							...tray('A', vals, 250, S, { r: 7, unstack: true, labelEvery: 5 }),
							...distances(vals, m, 250, S, 7),
							...squares(50 + add * 28, 420, 14, (d) => String(d * d), 36, 10)
						}
					},
					metrics: { mean: `${m} cm`, variance: '4 cm²', sd: '2 cm' }
				};
			}
		},
		{
			short: 'Population or sample',
			chapter: 'technique',
			title: 'Dividing by 8, or by 7?',
			body: [
				'So far the 8 seedlings were the <b>whole group</b> you care about. That whole group is called the <b>population</b>, and you divide by 8. This gives the <b>population standard deviation</b>, $\\sigma$.',
				'Sometimes your values are only a <b>sample</b>: a few seedlings picked to stand for a whole field. Then statisticians divide by one less, 7, which gives the <b>sample standard deviation</b>, $s ≈ 2.14$ cm. Dividing by a slightly smaller number corrects for a small sample usually looking a little less spread out than the whole field.'
			],
			callout: {
				kind: 'tip',
				text: 'Calculators often have two buttons: $\\sigma_n$ or $\\sigma_x$ (divide by $n$) and $s_x$ or $\\sigma_{n−1}$ (divide by $n − 1$). Check which one a question asks for. In this course, "SD" means population SD unless it says "sample".'
			},
			changes: ['+ panel comparing population (÷ 8) and sample (÷ 7) SD'],
			metrics: { mean: '5 cm', variance: '4 cm²', sd: '2 cm' },
			interact: {
				kind: 'toggle',
				key: 'kind',
				label: 'Divide by',
				value: 'pop',
				options: [
					{ value: 'pop', label: 'Population (÷ n)' },
					{ value: 'sample', label: 'Sample (÷ (n − 1))' }
				]
			},
			scene: { entities: {} },
			live: (v) => {
				const sample = String(v.kind) === 'sample';
				return {
					scene: {
						entities: {
							tA: text(30, 120, 'Tray A', { size: 16, anchor: 'start', tone: 'result' }),
							...tray('A', TRAY_A, 150, FULL),
							cmp: table(
								140,
								220,
								[
									['Population SD ($\\sigma$)', 'Sample SD ($s$)'],
									['$32 ÷ 8 = 4$', '$32 ÷ 7 ≈ 4.57$'],
									['$\\sqrt{4} = 2$', '$\\sqrt{4.57} ≈ 2.14$']
								],
								{ colW: 260, rowH: 48, size: 18, highlightCol: sample ? 1 : 0, tone: 'result' }
							),
							res: text(400, 400, sample ? 'Sample SD ≈ 2.14 cm' : 'Population SD = 2 cm', {
								size: 22,
								tone: 'result'
							})
						}
					},
					metrics: { mean: '5 cm', variance: '4 cm²', sd: sample ? '2.14 cm' : '2 cm' }
				};
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Find each value’s <b>distance from the mean</b>.</li><li><b>Square</b> each distance, then find the mean of the squares: the <b>variance</b>.</li><li>Take the <b>square root</b>: the standard deviation, back in the original units.</li><li>SD measures spread, not size. Adding the same amount to every value does not change it.</li><li>Population SD divides by $n$; sample SD divides by $n − 1$.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Later, the standard deviation measures the width of the famous bell curve.'
			},
			changes: ['− panel and slider', '+ summary'],
			metrics: { mean: '5 cm', variance: '4 cm²', sd: '2 cm' },
			scene: {
				entities: {
					sum: text(400, 40, 'A: SD 2 cm · B: SD 0.5 cm', { size: 26, tone: 'result' }),
					...tray('A', TRAY_A, 180, FULL),
					band: interval(X(FULL, 3), X(FULL, 7), 250, { tone: 'result' }),
					bandL: text(X(FULL, 7) + 14, 250, '1 SD either side', {
						size: 15,
						anchor: 'start',
						tone: 'result'
					}),
					...squares(60, 420, 14, (d) => String(d * d), 36, 10),
					avgSq: grid(640, 340, 2, 2, { cell: 30, shaded: 4, tone: 'result' }),
					avgL: text(670, 318, 'average square = 4', { size: 15, tone: 'result' })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'Find the standard deviation (divide by n) of 2, 4, 4, 4, 5, 5, 7, 9. Their mean is 5.',
			answer: 2,
			explain:
				'Distances from 5: 3, 1, 1, 1, 0, 0, 2, 4. Squares add to $9 + 1 + 1 + 1 + 0 + 0 + 4 + 16 = 32$; $32 \\div 8 = 4$; $\\sqrt{4} = 2$.'
		},
		{
			kind: 'choice',
			question:
				'Every seedling in a tray grows another 3 cm. What happens to the standard deviation of their heights?',
			choices: [
				{ text: 'it goes up by 3 cm' },
				{ text: 'it stays the same', correct: true },
				{ text: 'it is multiplied by 3' }
			],
			explain:
				'Every value and the mean move up by 3, so every distance from the mean is unchanged. SD measures spread, not size.'
		}
	]
};

export default lesson;
