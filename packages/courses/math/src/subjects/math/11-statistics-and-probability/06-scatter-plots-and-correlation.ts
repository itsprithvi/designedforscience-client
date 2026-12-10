import type { Entity } from '@dfs/engine';
import {
	axes,
	line,
	panel,
	point,
	polygon,
	segment,
	sx,
	sy,
	table,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/11-statistics-and-probability/06-scatter-plots-and-correlation.md
 * The 8 days keep the ids p0…p7 so the points move between data sets and
 * plots. The pivoting line is turned with a drag handle H that rides the
 * line at 33 °C (dragging it up or down sets the slope). The tilted band is
 * a polygon ellipse. The football-goals set gets its own 0–4 scale so its
 * points are not squashed flat. The storyboard's second callout on step 5
 * is kept as a body paragraph.
 */

type Entities = Record<string, Entity>;

const TEMP = [18, 20, 22, 24, 26, 28, 30, 32];
const ICE = [12, 18, 17, 25, 30, 30, 33, 43];
const SUNBURN = [3, 5, 4, 7, 8, 9, 9, 12];

const F: Frame = { x: 80, y: 60, w: 440, h: 320, xmin: 15, xmax: 35, ymin: 0, ymax: 50 };

const iceAxes = (f: Frame = F, ylabel = 'Ice creams sold') =>
	axes(f, { xstep: 5, ystep: f.ymax > 10 ? 10 : 1, xlabel: 'Temperature (°C)', ylabel });

const points = (ys: number[], f: Frame = F): Entities =>
	Object.fromEntries(ys.map((y, i) => [`p${i}`, point(f, TEMP[i]!, y, { tone: 'blue', r: 7 })]));

const dataTable = (): Entities => ({
	tab: table(
		30,
		150,
		[
			['Temperature (°C)', ...TEMP.map(String)],
			['Ice creams sold', ...ICE.map(String)]
		],
		{ colW: [150, 46, 46, 46, 46, 46, 46, 46, 46], rowH: 44, size: 16 }
	)
});

const cornerTable = (): Entities => ({
	tab: table(610, 60, [['°C', 'Sold'], ...TEMP.map((t, i) => [String(t), String(ICE[i])])], {
		colW: [70, 80],
		rowH: 30,
		size: 15
	})
});

const SETS: Record<string, { label: string; ys: number[]; r: string; kind: string; ymax: number }> =
	{
		ice: { label: 'Ice creams sold', ys: ICE, r: '0.97', kind: 'positive, strong', ymax: 50 },
		chai: {
			label: 'Cups of hot chai',
			ys: [40, 35, 37, 30, 27, 26, 20, 19],
			r: '−0.98',
			kind: 'negative, strong',
			ymax: 50
		},
		goals: {
			label: 'Goals in the football match',
			ys: [2, 0, 3, 1, 1, 3, 0, 2],
			r: '0',
			kind: 'no correlation',
			ymax: 4
		},
		water: {
			label: 'Bottles of water',
			ys: [10, 22, 14, 30, 18, 34, 24, 30],
			r: '0.69',
			kind: 'positive, weaker',
			ymax: 50
		}
	};

/** A tilted ellipse (scene units) around the ice-cream points. */
function band(): Entity {
	const a = { x: sx(F, 18), y: sy(F, 12) };
	const b = { x: sx(F, 32), y: sy(F, 43) };
	const cx = (a.x + b.x) / 2;
	const cy = (a.y + b.y) / 2;
	const ang = Math.atan2(b.y - a.y, b.x - a.x);
	const R1 = Math.hypot(b.x - a.x, b.y - a.y) / 2 + 40;
	const R2 = 42;
	const pts: number[] = [];
	for (let k = 0; k < 48; k++) {
		const t = (k / 48) * 2 * Math.PI;
		const u = R1 * Math.cos(t);
		const v = R2 * Math.sin(t);
		pts.push(
			cx + u * Math.cos(ang) - v * Math.sin(ang),
			cy + u * Math.sin(ang) + v * Math.cos(ang)
		);
	}
	return polygon(pts, { tone: 'blue', fill: 0.12, width: 1.5 });
}

const num = (v: number) => String(Math.round(v * 100) / 100).replace('-', '−');
/** "y = 2x − 24" for slope m through the mean point (25, 26). */
function lineText(m: number) {
	const c = 26 - 25 * m;
	const mx = m === 0 ? '' : `${m === 1 ? '' : m === -1 ? '−' : num(m)}x`;
	const cs = c === 0 ? '' : mx ? ` ${c < 0 ? '−' : '+'} ${num(Math.abs(c))}` : num(c);
	return `$y = ${mx}${cs || (mx ? '' : '0')}$`;
}

const meanPoint = (f: Frame = F): Entities => ({
	mp: point(f, 25, 26, { tone: 'result', r: 10, label: 'mean point', labelPos: 'se' })
});

const bestLine = (f: Frame = F): Entities => ({ fit: line(f, 2, -24, { tone: 'ink', width: 3 }) });

/** Dashed path from 27 °C up to the line and across to the sales axis, and the prediction dot. */
const prediction = (): Entities => ({
	up: segment(sx(F, 27), sy(F, 0), sx(F, 27), sy(F, 30), {
		dashed: true,
		tone: 'accent',
		width: 2.5
	}),
	across: segment(sx(F, 27), sy(F, 30), sx(F, 15), sy(F, 30), {
		dashed: true,
		tone: 'accent',
		width: 2.5
	}),
	pred: point(F, 27, 30, { tone: 'accent', r: 9, label: 'prediction', labelPos: 'nw' })
});

const lesson: LessonInput = {
	id: 'scatter-plots-and-correlation',
	title: 'Scatter plots, correlation, best-fit lines',
	summary:
		'Plot two measurements at once, find the line that balances them, and learn why "goes together" is not "causes".',
	minutes: 10,
	level: 'advanced',
	version: 1,
	requires: ['equation-of-a-line', 'mean-median-mode'],
	metrics: [
		{ key: 'mean', label: 'Mean point' },
		{ key: 'r', label: 'r' },
		{ key: 'line', label: 'Best-fit line' },
		{ key: 'pred', label: 'Prediction 27 °C' }
	],
	goals: [
		{ text: 'Plot paired data as a scatter plot', step: 2 },
		{ text: 'Describe correlation: positive, negative or none, strong or weak', step: 4 },
		{
			text: 'Show that a line through the mean point balances the gaps, and draw a best-fit line',
			step: 5
		},
		{ text: 'Use the line to predict, and know when not to', step: 6 },
		{ text: 'Know that correlation does not prove causation', step: 7 }
	],
	steps: [
		{
			short: 'Eight days',
			chapter: 'problem',
			title: 'How many ice creams for a 27 °C day?',
			body: [
				'An ice-cream seller wrote down the temperature at noon and how many ice creams she sold, for 8 days.',
				'Tomorrow will be 27 °C, a temperature that is not in her table. How many ice creams should she bring?'
			],
			changes: ['+ table of 8 days (temperature, sales)'],
			metrics: { mean: '?', r: '?', line: '?', pred: '?' },
			scene: {
				entities: {
					...dataTable(),
					q: text(665, 172, '27 °C → ? ice creams', { size: 20, tone: 'unknown', w: 230 })
				}
			}
		},
		{
			short: 'Plot the pairs',
			chapter: 'explore',
			title: 'Each day becomes one point',
			body: [
				'Each day gives a <b>pair</b> of numbers: a temperature and a number of sales. Plot each pair as one point, with temperature across and sales up.',
				'A graph of paired data plotted as points is called a <b>scatter plot</b> (or scatter graph). The points rise from left to right.'
			],
			changes: ['+ axes', '+ 8 points', '~ table shrinks to the corner'],
			metrics: { mean: '?', r: '?', line: '?', pred: '?' },
			scene: { entities: { ax: iceAxes(), ...points(ICE), ...cornerTable() } }
		},
		{
			short: 'Moving together',
			chapter: 'explore',
			title: 'What the pattern says',
			body: [
				'On hotter days, she tends to sell more. When two measurements tend to change together like this, we say they are <b>correlated</b>.',
				'Here, as one goes up, the other tends to go up too. That is a <b>positive correlation</b>. The points sit close to a straight path, so it is <b>strong</b>.'
			],
			changes: ['+ tilted band around the points'],
			metrics: { mean: '?', r: '?', line: '?', pred: '?' },
			scene: {
				entities: {
					ax: iceAxes(),
					band: band(),
					...points(ICE),
					note: text(sx(F, 21), sy(F, 42), 'hotter → more sales', { size: 18, tone: 'blue' }),
					...cornerTable()
				}
			}
		},
		{
			short: 'Kinds of correlation',
			chapter: 'explore',
			title: 'Positive, negative or none',
			body: [
				'Switch between the four data sets. When one measurement goes up as the other goes <b>down</b>, that is a <b>negative correlation</b>. When there is no pattern, there is <b>no correlation</b>.',
				'A calculator can measure how close the points are to a straight line with the <b>correlation coefficient</b>, $r$. It runs from $−1$ (a perfect falling line) through $0$ (no straight-line pattern) to $1$ (a perfect rising line).'
			],
			callout: {
				kind: 'tip',
				text: 'The closer $r$ is to $1$ or $−1$, the stronger the correlation. Its sign tells you the direction, not the strength: $r = −0.98$ is stronger than $r = 0.69$.'
			},
			changes: ['+ toggle between 4 data sets with r labels'],
			metrics: { mean: '?', r: 0.97, line: '?', pred: '?' },
			interact: {
				kind: 'toggle',
				key: 'set',
				label: 'Data set',
				value: 'ice',
				options: [
					{ value: 'ice', label: 'Ice creams' },
					{ value: 'chai', label: 'Hot chai' },
					{ value: 'goals', label: 'Football goals' },
					{ value: 'water', label: 'Water bottles' }
				]
			},
			scene: { entities: {} },
			live: (v) => {
				const set = SETS[String(v.set)] ?? SETS.ice!;
				const f: Frame = { ...F, ymax: set.ymax };
				return {
					scene: {
						entities: {
							ax: iceAxes(f, set.label),
							...points(set.ys, f),
							rl: text(660, 180, `$r = ${set.r}$`, { size: 30, tone: 'result' }),
							kind: text(660, 230, set.kind, { size: 18, w: 230 })
						}
					},
					metrics: { mean: '?', r: set.r, line: '?', pred: '?' }
				};
			}
		},
		{
			short: 'The balancing line',
			chapter: 'derive',
			title: 'A line that balances the gaps',
			body: [
				'Find the <b>mean point</b>: the mean temperature, 25, and the mean sales, 26. Now pivot a line around it and measure each point’s vertical gap to the line.',
				'Turn it any way you like: the gaps above always add up to the same as the gaps below. That is the balance idea from the mean, now in two directions. Any line through the mean point balances. The <b>line of best fit</b> is the turn that also makes the gaps as small as possible overall.',
				'The best-fit line does not need to pass through any data point. Here it goes through the mean point and close to all the points, which is what matters. Calculators find it by making the squared gaps as small as possible.'
			],
			callout: {
				kind: 'insight',
				text: 'Why does it always balance? The sales above the mean (26) balance the sales below it, and the temperatures balance around 25 too. A line through (25, 26) splits both balances evenly.'
			},
			changes: ['+ mean point (25, 26)', '+ line pivoting around it, with gap segments'],
			metrics: { mean: '(25, 26)', r: 0.97, line: '$y = 2x − 24$', pred: '?' },
			interact: {
				kind: 'drag',
				handles: [
					{
						target: 'H',
						label: 'handle on the line',
						frame: {
							x: F.x,
							y: F.y,
							w: F.w,
							h: F.h,
							xmin: F.xmin,
							xmax: F.xmax,
							ymin: F.ymin,
							ymax: F.ymax
						},
						y: { key: 'm', min: -1, max: 3, step: 0.25, value: 0.5 },
						project: (p) => ({
							m: (F.ymin + ((F.y + F.h - p.y) / F.h) * (F.ymax - F.ymin) - 26) / 8
						})
					}
				]
			},
			scene: { entities: {} },
			live: (v) => {
				const m = Number(v.m);
				const c = 26 - 25 * m;
				const out: Entities = { ax: iceAxes() };
				let above = 0;
				let below = 0;
				TEMP.forEach((t, i) => {
					const y = ICE[i]!;
					const ly = m * t + c;
					if (Math.abs(y - ly) < 1e-9) return;
					if (y > ly) above += y - ly;
					else below += ly - y;
					out[`gap${i}`] = segment(sx(F, t), sy(F, y), sx(F, t), sy(F, ly), {
						tone: y > ly ? 'blue' : 'accent',
						width: 3
					});
				});
				Object.assign(out, {
					fit: line(F, m, c, { tone: 'ink', width: 3 }),
					...points(ICE),
					...meanPoint(),
					H: point(F, 33, 26 + 8 * m, { tone: 'accent', r: 9, hollow: true }),
					work: panel(
						545,
						40,
						235,
						[
							'Mean temperature:',
							'$(18 + 20 + … + 32) ÷ 8$',
							'$= 200 ÷ 8 = 25$',
							'Mean sales:',
							'$(12 + 18 + … + 43) ÷ 8$',
							'$= 208 ÷ 8 = 26$'
						],
						{ size: 15, lineH: 26 }
					),
					ab: text(662, 255, `Above: total ${num(above)}`, { size: 17, tone: 'blue' }),
					be: text(662, 285, `Below: total ${num(below)}`, { size: 17, tone: 'accent' }),
					eq: text(662, 330, lineText(m), { size: 18 }),
					hint: text(662, 370, 'Drag the orange ring up or down.', {
						size: 15,
						tone: 'muted',
						bold: false,
						w: 230
					})
				});
				return {
					scene: { entities: out },
					metrics: { mean: '(25, 26)', r: 0.97, line: lineText(m), pred: '?' }
				};
			}
		},
		{
			short: 'Predict',
			chapter: 'predict',
			title: 'Use the line for 27 °C',
			body: ['Go up from 27 °C to the line, then across to the sales axis.'],
			revealBody: [
				'Or use the equation: $y = 2 × 27 − 24 = 54 − 24 = 30$.',
				'She should bring about <b>30 ice creams</b>. Predicting inside the range of your data like this is called <b>interpolation</b>.'
			],
			callout: {
				kind: 'warn',
				text: 'Be careful predicting far outside your data, called <b>extrapolation</b>. At 45 °C the line says 66, but people may stay indoors in such heat. The line only knows about 18 °C to 32 °C.'
			},
			changes: ['+ prediction lines and point at (27, 30)', '+ "no data" zone beyond 32 °C'],
			metrics: { mean: '(25, 26)', r: 0.97, line: '$y = 2x − 24$', pred: '?' },
			predict: {
				question: 'Using the line, about how many ice creams at 27 °C?',
				choices: [
					{ text: '30', correct: true },
					{ text: '27', hint: '27 is the temperature. Go up to the line, then across.' },
					{ text: '54', hint: '$2 × 27 = 54$, but the line also subtracts 24.' }
				]
			},
			scene: { entities: {} },
			live: ({ revealed }) => ({
				scene: {
					entities: {
						...(revealed
							? {
									zone: polygon([32.5, 0, 35, 0, 35, 50, 32.5, 50], {
										frame: F,
										tone: 'error',
										fill: 0.12,
										width: 0
									}),
									zoneL: text(sx(F, 33.75), 45, 'no data here', { size: 15, tone: 'error' })
								}
							: {}),
						ax: iceAxes(),
						...bestLine(),
						...points(ICE),
						...meanPoint(),
						...(revealed
							? prediction()
							: {
									at27: point(F, 27, 0, { tone: 'accent', r: 7, label: '27 °C', labelPos: 'ne' })
								}),
						eq: text(665, 150, '$y = 2x − 24$', { size: 22 }),
						q: text(665, 220, revealed ? '27 °C → about 30' : '27 °C → ? ice creams', {
							size: 20,
							tone: revealed ? 'result' : 'unknown',
							w: 230
						})
					}
				},
				metrics: { mean: '(25, 26)', r: 0.97, line: '$y = 2x − 24$', pred: revealed ? 30 : '?' }
			})
		},
		{
			short: 'Not a cause',
			chapter: 'insight',
			title: 'Does eating ice cream cause sunburn?',
			body: [
				'On days when more ice cream is sold, the clinic also sees more sunburn. The two are strongly correlated. Does ice cream cause sunburn?',
				'No. Hot, sunny weather causes <b>both</b>. A hidden third factor like this can make two things move together even though neither causes the other.'
			],
			callout: {
				kind: 'warn',
				text: '<b>Correlation is not causation.</b> A scatter plot can show that two things move together. It cannot show that one makes the other happen. To show cause, you need an experiment that changes one thing and keeps everything else the same.'
			},
			changes: [
				'+ second scatter plot (ice cream vs sunburn)',
				'+ "hot sunny weather" causing both'
			],
			metrics: { mean: '(25, 26)', r: 0.97, line: '$y = 2x − 24$', pred: 30 },
			scene: {
				entities: (() => {
					const FL: Frame = {
						x: 70,
						y: 220,
						w: 270,
						h: 160,
						xmin: 15,
						xmax: 35,
						ymin: 0,
						ymax: 50
					};
					const FR: Frame = {
						x: 470,
						y: 220,
						w: 270,
						h: 160,
						xmin: 0,
						xmax: 50,
						ymin: 0,
						ymax: 15
					};
					return {
						ax: iceAxes(FL),
						...points(ICE, FL),
						ax2: axes(FR, {
							xstep: 10,
							ystep: 5,
							xlabel: 'Ice creams sold',
							ylabel: 'Sunburn cases at the clinic'
						}),
						...Object.fromEntries(
							ICE.map((x, i) => [`s${i}`, point(FR, x, SUNBURN[i]!, { tone: 'error', r: 6 })])
						),
						sun: text(400, 40, 'Hot sunny weather', { size: 22, tone: 'accent' }),
						cIce: text(200, 135, 'ice-cream sales', { size: 18 }),
						cSun: text(600, 135, 'sunburn cases', { size: 18 }),
						a1: segment(340, 60, 230, 112, { arrow: 'end', tone: 'accent', width: 3 }),
						a2: segment(460, 60, 570, 112, { arrow: 'end', tone: 'accent', width: 3 }),
						direct: segment(285, 135, 520, 135, { arrow: 'end', tone: 'muted', width: 2.5 }),
						x1: segment(388, 123, 412, 147, { tone: 'error', width: 4 }),
						x2: segment(388, 147, 412, 123, { tone: 'error', width: 4 })
					};
				})()
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A <b>scatter plot</b> shows paired data as points.</li><li><b>Positive</b> correlation rises, <b>negative</b> falls, <b>none</b> has no pattern. $r$ runs from $−1$ to $1$.</li><li>A line through the <b>mean point</b> balances the gaps above and below; the best-fit line also keeps them small.</li><li>Predict inside your data (interpolation); be wary outside it (extrapolation).</li><li>Correlation is not causation.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: a new kind of question. Not "what happened?" but "how likely is it to happen?" Probability.'
			},
			changes: ['− sunburn plot and cause arrows'],
			metrics: { mean: '(25, 26)', r: 0.97, line: '$y = 2x − 24$', pred: 30 },
			scene: {
				entities: {
					ax: iceAxes(),
					...bestLine(),
					...points(ICE),
					...meanPoint(),
					...prediction(),
					eq: text(665, 150, '$y = 2x − 24$', { size: 22 }),
					q: text(665, 220, '27 °C → about 30 ice creams', { size: 20, tone: 'result', w: 240 })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'A scatter plot of hours of TV watched against test score shows points falling from left to right. This is…',
			choices: [
				{ text: 'positive correlation' },
				{ text: 'negative correlation', correct: true },
				{ text: 'no correlation' }
			],
			explain:
				'As one goes up, the other tends to go down: a negative correlation. It still does not prove TV causes low scores.'
		},
		{
			kind: 'choice',
			question:
				'A best-fit line was made from days between 15 °C and 35 °C. Using it to predict sales on a 45 °C day is…',
			choices: [
				{ text: 'extrapolation, so it may be unreliable', correct: true },
				{ text: 'interpolation, so it is reliable' },
				{ text: 'impossible, since no line goes that far' }
			],
			explain:
				'45 °C is outside the data, so this is extrapolation. The pattern may not hold there.'
		}
	]
};

export default lesson;
