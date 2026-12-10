import type { Entity, Tone } from '@dfs/engine';
import {
	axes,
	circle,
	line,
	panel,
	plot,
	point,
	rect,
	sample,
	segment,
	sx,
	sy,
	table,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/00-measurement/09-graphs-of-data.md
 * No physics kit yet: a spring is a zigzag of segments with fixed ids. Ids stay
 * fixed across steps (p0–p5 readings, tbl, fit, gap1–gap5), so the anomaly
 * slides from 11.0 to 9.1 cm and the line turns instead of popping.
 *
 * Readings (g → cm): 0 → 0, 100 → 3.2, 200 → 5.8, 300 → 11.0 (re-measured 9.1),
 * 400 → 12.1, 500 → 14.9. Least squares through (0, 0) with 9.1: exactly
 * 0.03 cm/g, so the best line ends at (500 g, 15 cm): 3 above, 2 below, total
 * gap 0.7 cm. Gradient 15 cm ÷ 500 g = 3 cm per 100 g; 350 g → 10.5 cm.
 */

type Entities = Record<string, Entity>;

const MASSES = [0, 100, 200, 300, 400, 500];
const FIRST = [0, 3.2, 5.8, 11.0, 12.1, 14.9]; // as first measured
const GOOD = [0, 3.2, 5.8, 9.1, 12.1, 14.9]; // with 300 g measured again
const ODD = 3; // index of the anomaly
const BEST = 15; // cm at 500 g on the best-fit line
const SLOPE = BEST / 500; // cm per g
const ASK = 350; // g

const cm = (v: number) => `${v.toFixed(1)} cm`;
const per100 = (top: number) => cm(top / 5);

const F: Frame = { x: 90, y: 70, w: 420, h: 300, xmin: 0, xmax: 600, ymin: 0, ymax: 18 };
const graph = () =>
	axes(F, {
		xstep: 100,
		ystep: 3,
		xlabel: 'mass hung on the spring (g)',
		ylabel: 'stretch (cm)'
	});

/** Points p0…p(n−1); `ys` gives the stretches; `guide` adds guides to that index. */
function points(ys: number[], n = 6, guide = -1): Entities {
	const out: Entities = {};
	for (let i = 0; i < n; i++)
		out[`p${i}`] = point(F, MASSES[i]!, ys[i]!, { r: 6, tone: 'accent', guides: i === guide });
	return out;
}

/** The readings table; `big` for step 1, else the small one on the right. */
function readings(o: { big?: boolean; ys?: string[]; highlight?: number } = {}) {
	const ys = o.ys ?? FIRST.map((v) => v.toFixed(1));
	return table(
		o.big ? 500 : 560,
		o.big ? 70 : 80,
		[['Mass (g)', 'Stretch (cm)'], ...MASSES.map((m, i) => [String(m), ys[i]!])],
		{
			colW: o.big ? [120, 130] : [100, 110],
			rowH: o.big ? 40 : 36,
			size: o.big ? 18 : 16,
			highlightRow: o.highlight
		}
	);
}

// ── Step 1: a spring with and without a weight ─────────────────────────────
const COILS = 8;
/** A spring hanging from (x, top), `len` units long: short leads and a zigzag. */
function spring(id: string, x: number, top: number, len: number): Entities {
	const lead = 12;
	const zig = (len - 2 * lead) / (2 * COILS);
	const out: Entities = {
		[`${id}t`]: segment(x, top, x, top + lead, { width: 2.5 }),
		[`${id}b`]: segment(x, top + len - lead, x, top + len, { width: 2.5 })
	};
	let px = x;
	let py = top + lead;
	for (let i = 0; i < 2 * COILS; i++) {
		const nx = i === 2 * COILS - 1 ? x : x + (i % 2 === 0 ? 12 : -12);
		const ny = py + zig;
		out[`${id}z${i}`] = segment(px, py, nx, ny, { width: 2.5, tone: 'blue' });
		px = nx;
		py = ny;
	}
	return out;
}

const SCALE1 = 10; // scene units per cm in step 1
const springs = (): Entities => ({
	sup: segment(60, 60, 320, 60, { width: 5 }),
	...spring('sa', 120, 60, 100),
	saL: text(120, 185, 'no weight', { size: 16, tone: 'muted', bold: false }),
	...spring('sb', 250, 60, 100 + ASK * SLOPE * SCALE1),
	wt: rect(218, 265, 64, 40, { tone: 'accent', fill: 0.85, label: '350 g' }),
	rest: segment(135, 160, 300, 160, { width: 1.5, tone: 'muted', dashed: true }),
	br: segment(300, 160, 300, 265, { arrow: 'both', width: 2, tone: 'unknown' }),
	brL: text(312, 212, '? cm', { size: 20, anchor: 'start', tone: 'unknown' })
});

// ── Step 2: plot the readings one by one ───────────────────────────────────
function plotting(n: number) {
	const i = n - 1;
	return {
		scene: {
			entities: {
				graph: graph(),
				...points(FIRST, n, i),
				tbl: readings({ highlight: n })
			}
		},
		metrics: { mass: `${MASSES[i]} g`, stretch: cm(FIRST[i]!), per100: '?' }
	};
}

// ── Step 3: which line? ────────────────────────────────────────────────────
function whichLine(revealed: boolean) {
	const zigzag = MASSES.flatMap((m, i) => [m, FIRST[i]!]);
	return {
		scene: {
			entities: {
				graph: graph(),
				...points(FIRST),
				tbl: readings(),
				note1: text(665, 360, 'Real readings never', {
					size: 16,
					tone: 'muted',
					bold: false
				}),
				note2: text(665, 384, 'sit exactly in a row', {
					size: 16,
					tone: 'muted',
					bold: false
				}),
				...(revealed
					? {
							zig: plot(F, zigzag, { tone: 'error', dashed: true, width: 2, alpha: 0.6 }),
							fit: line(F, SLOPE, 0, { tone: 'result' }),
							fitL: text(110, 92, '✓ best fit', { size: 17, anchor: 'start', tone: 'result' }),
							zigL: text(110, 120, '✗ dot to dot', { size: 17, anchor: 'start', tone: 'error' })
						}
					: {})
			}
		},
		metrics: { mass: `${ASK} g`, stretch: '?', per100: '?' }
	};
}

// ── Step 5: drag the line ──────────────────────────────────────────────────
const ghost = () =>
	point(F, MASSES[ODD]!, FIRST[ODD]!, { r: 6, tone: 'muted', hollow: true, alpha: 0.5 });

function fitting(top: number) {
	const m = top / 500;
	const best = Math.abs(top - BEST) < 1e-9;
	const gaps: Entities = {};
	let above = 0;
	let below = 0;
	let total = 0;
	for (let i = 1; i < MASSES.length; i++) {
		const x = MASSES[i]!;
		const gap = GOOD[i]! - m * x;
		if (gap > 0.04) above++;
		if (gap < -0.04) below++;
		total += Math.abs(gap);
		gaps[`gap${i}`] = segment(sx(F, x), sy(F, GOOD[i]!), sx(F, x), sy(F, m * x), {
			width: 2,
			tone: 'blue',
			dashed: true
		});
	}
	const lines = [
		`Above the line: ${above}`,
		`Below the line: ${below}`,
		`Total gap: ${total.toFixed(1)} cm`
	];
	if (best) lines.push('Best fit ✓');
	return {
		scene: {
			entities: {
				graph: graph(),
				p3g: ghost(),
				fit: line(F, m, 0, { tone: best ? 'result' : 'blue' }),
				...gaps,
				...points(GOOD),
				end: point(F, 500, top, { r: 10, tone: 'result' }),
				gapsP: panel(550, 90, 220, lines, { title: 'Gaps', highlight: best ? 3 : undefined }),
				drag: text(660, 320, 'Drag the end of the line', { size: 16, tone: 'muted', bold: false })
			}
		},
		metrics: { mass: '500 g', stretch: cm(top), per100: per100(top) }
	};
}

// ── Steps 6–7, 9: the best-fit graph ───────────────────────────────────────
const fitted = (): Entities => ({
	graph: graph(),
	fit: line(F, SLOPE, 0, { tone: 'result' }),
	...points(GOOD)
});

const gradient = (hi?: number) =>
	panel(550, 90, 220, ['up ÷ across', '= 15 cm ÷ 500 g', '= 0.03 cm per g', '= 3 cm per 100 g'], {
		title: 'Gradient',
		highlight: hi
	});

function readOff(revealed: boolean) {
	const y = SLOPE * ASK;
	return {
		scene: {
			entities: {
				...fitted(),
				grad: gradient(3),
				up: segment(sx(F, ASK), sy(F, 0), sx(F, ASK), sy(F, y), {
					width: 2,
					tone: 'accent',
					dashed: true
				}),
				upL: text(sx(F, ASK) + 8, 352, '350 g', { size: 15, anchor: 'start', tone: 'accent' }),
				...(revealed
					? {
							ans: point(F, ASK, y, { r: 8, tone: 'result', guides: true }),
							ansL: text(110, 180, cm(y), { size: 18, anchor: 'start', tone: 'result' })
						}
					: {})
			}
		},
		metrics: { mass: `${ASK} g`, stretch: revealed ? cm(y) : '?', per100: per100(BEST) }
	};
}

// ── Step 8: three shapes of graph ──────────────────────────────────────────
interface Mini {
	id: string;
	x: number;
	title: string;
	frame: Omit<Frame, 'x' | 'y' | 'w' | 'h'>;
	xstep: number;
	ystep: number;
	xlabel: string;
	ylabel: string;
	cap: [string, string];
	tone: Tone;
}

const G = 9.8;
const MINIS: Mini[] = [
	{
		id: 'a',
		x: 70,
		title: 'Stretch',
		frame: { xmin: 0, xmax: 500, ymin: 0, ymax: 15 },
		xstep: 250,
		ystep: 5,
		xlabel: 'mass (g)',
		ylabel: 'stretch (cm)',
		cap: ['Straight, through (0, 0)', 'proportional'],
		tone: 'result'
	},
	{
		id: 'b',
		x: 330,
		title: 'Whole length',
		frame: { xmin: 0, xmax: 500, ymin: 0, ymax: 25 },
		xstep: 250,
		ystep: 5,
		xlabel: 'mass (g)',
		ylabel: 'length (cm)',
		cap: ['Straight, not through (0, 0)', 'starts at 10 cm'],
		tone: 'blue'
	},
	{
		id: 'c',
		x: 590,
		title: 'Pendulum',
		frame: { xmin: 0, xmax: 4, ymin: 0, ymax: 5 },
		xstep: 1,
		ystep: 1,
		xlabel: 'string (m)',
		ylabel: 'swing (s)',
		cap: ['A curve:', 'a different rule'],
		tone: 'accent'
	}
];

function shapes(): Entities {
	const out: Entities = {};
	for (const m of MINIS) {
		const f: Frame = { x: m.x, y: 125, w: 170, h: 150, ...m.frame };
		const cx = m.x + 85;
		out[`${m.id}T`] = text(cx, 66, m.title, { size: 18 });
		out[`${m.id}Ax`] = axes(f, {
			xstep: m.xstep,
			ystep: m.ystep,
			xlabel: m.xlabel,
			ylabel: m.ylabel
		});
		out[`${m.id}Ln`] =
			m.id === 'a'
				? line(f, SLOPE, 0, { tone: m.tone })
				: m.id === 'b'
					? line(f, SLOPE, 10, { tone: m.tone })
					: plot(
							f,
							sample(f, (L) => 2 * Math.PI * Math.sqrt(L / G), 60),
							{ tone: m.tone }
						);
		out[`${m.id}C0`] = text(cx, 352, m.cap[0], { size: 15 });
		out[`${m.id}C1`] = text(cx, 376, m.cap[1], { size: 15, tone: 'muted', bold: false });
	}
	return out;
}

const lesson: LessonInput = {
	id: 'graphs-of-data',
	title: 'From a table of readings to a best-fit line',
	summary:
		'Hang weights on a spring, plot the readings, spot the odd one out and draw the best-fit line. Then read off a stretch you never measured.',
	level: 'beginner',
	minutes: 9,
	version: 1,
	requires: ['errors-and-uncertainty'],
	metrics: [
		{ key: 'mass', label: 'Mass' },
		{ key: 'stretch', label: 'Stretch' },
		{ key: 'per100', label: 'Per 100 g' }
	],
	goals: [
		{ text: 'Plot readings: what you change goes across, what you measure goes up', step: 2 },
		{ text: 'Spot an anomalous reading and deal with it', step: 4 },
		{ text: 'Draw a line of best fit, not dot to dot', step: 5 },
		{ text: 'Find the gradient of a line, with its units', step: 6 },
		{ text: 'Read a new value from the line', step: 7 }
	],
	steps: [
		{
			short: 'Stretching a spring',
			chapter: 'problem',
			title: 'How far will 350 g stretch the spring?',
			body: [
				'Hang weights on a spring and it stretches. Priya hung six different masses and measured the stretch each time, from 0 g up to 500 g.',
				'Her table has no reading for 350 g. <b>How far will 350 g stretch the spring?</b> And does anything in the table look odd to you?'
			],
			changes: ['+ spring with and without a weight', '+ table of six readings'],
			metrics: { mass: `${ASK} g`, stretch: '?', per100: '?' },
			scene: {
				entities: {
					...springs(),
					tbl: readings({ big: true }),
					askT: text(625, 390, '350 g → ? cm', { size: 20 })
				}
			}
		},
		{
			short: 'Plot the points',
			chapter: 'explore',
			title: 'Each reading becomes a point',
			body: [
				'Put <b>what you change</b> (the mass) across the bottom, and <b>what you measure</b> (the stretch) up the side. Each row of the table becomes one point.',
				'Drag the slider to plot the readings one at a time. Go up from the mass, across from the stretch, and mark the point where they meet.'
			],
			callout: {
				kind: 'tip',
				text: 'Pick a scale with even steps that uses most of the graph: here each square is 100 g across and 3 cm up.'
			},
			changes: ['− springs', '~ table moves right', '+ axes', '+ points, one per reading'],
			metrics: plotting(6).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'n', label: 'Readings plotted', min: 1, max: 6, step: 1, value: 6 }]
			},
			scene: plotting(6).scene,
			live: (v) => plotting(Math.max(1, Math.min(6, Math.round(Number(v.n)))))
		},
		{
			short: 'Which line?',
			chapter: 'predict',
			title: 'How should the line go?',
			body: [
				'The points nearly make a straight line, but not quite. Each reading has a small error. How should you draw the line?'
			],
			revealBody: [
				'Draw <b>one smooth line</b> that follows the trend, with the points scattered on both sides of it. It is called the <b>line of best fit</b>.',
				'Joining dot to dot copies every small error. The best-fit line averages them out.'
			],
			changes: ['− guides', '~ (after you answer) + a dot-to-dot zigzag and the best-fit line'],
			metrics: whichLine(false).metrics,
			predict: {
				question: 'Which is the best way to draw the line?',
				choices: [
					{
						text: 'join each point to the next, dot to dot',
						hint: 'Every reading has a small error. A zigzag copies the errors; the real rule is smooth.'
					},
					{
						text: 'a straight line through the first and the last points only',
						hint: 'That trusts two readings and ignores the other four. Every good reading should help place the line.'
					},
					{
						text: 'one smooth straight line, with points scattered on both sides',
						correct: true
					},
					{
						text: 'a line that passes exactly through every point',
						hint: 'No straight line can do that here: the points don’t sit perfectly in a row.'
					}
				]
			},
			scene: whichLine(false).scene,
			live: ({ revealed }) => whichLine(revealed === true)
		},
		{
			short: 'The odd one out',
			chapter: 'insight',
			title: 'One reading doesn’t fit',
			body: [
				'The 300 g point is far from the others: 11.0 cm. A reading that doesn’t fit the pattern is called an <b>anomaly</b> (an anomalous result). Maybe the weight was still bouncing when Priya read the ruler.',
				'Don’t bend the line to reach it, and don’t quietly rub it out. Check it: measure again. The new reading is 9.1 cm, right on the trend.'
			],
			callout: {
				kind: 'warn',
				text: 'Never pull the line towards one odd point. If you can’t measure again, leave the anomaly out of the line, and say that you did.'
			},
			changes: ['+ ring round the 300 g point', '~ 300 g reading 11.0 → 9.1 cm'],
			metrics: { mass: '300 g', stretch: cm(GOOD[ODD]!), per100: '?' },
			scene: {
				entities: {
					graph: graph(),
					p3g: ghost(),
					ring: circle(sx(F, 300), sy(F, FIRST[ODD]!), 18, { tone: 'error', dashed: true }),
					ringL: text(sx(F, 300), sy(F, FIRST[ODD]!) - 32, 'anomaly', {
						size: 16,
						tone: 'error'
					}),
					...points(GOOD),
					tbl: readings({
						ys: FIRST.map((v, i) => (i === ODD ? '11.0 → 9.1' : v.toFixed(1))),
						highlight: ODD + 1
					}),
					again: text(665, 365, 'Measured again: 9.1 cm', { size: 16, tone: 'result' })
				}
			}
		},
		{
			short: 'Fit the line',
			chapter: 'explore',
			title: 'Drag the line to fit',
			body: [
				'The line starts at (0, 0), because no weight means no stretch. That is a reading too. Drag the other end until the line fits.',
				'A good line has <b>about as many points above as below</b>, and the gaps between the points and the line add up to as little as possible.'
			],
			changes: [
				'− ring and table',
				'+ line with a handle',
				'+ gaps from each point',
				'+ gap readout'
			],
			metrics: fitting(18).metrics,
			interact: {
				kind: 'drag',
				handles: [
					{
						target: 'end',
						label: 'the end of the line',
						frame: F,
						y: { key: 'top', min: 10, max: 18, step: 0.5, value: 18 }
					}
				]
			},
			scene: fitting(18).scene,
			live: (v) => fitting(Math.max(10, Math.min(18, Math.round(Number(v.top) * 2) / 2)))
		},
		{
			short: 'Read the slope',
			chapter: 'derive',
			title: 'How steep is the line?',
			body: [
				'How steep the line is tells you the rule. Pick two points <b>on the line</b>, far apart. Go across from one and up to the other.',
				'The line rises 15 cm for 500 g across. Divide: 15 cm ÷ 500 g = 0.03 cm per gram, which is <b>3 cm for every 100 g</b>. This steepness is called the <b>gradient</b> (or slope), and it has units.'
			],
			callout: {
				kind: 'tip',
				text: 'Use a big triangle and read its corners from the line, not from the readings. Then every reading helps, and small reading errors matter less.'
			},
			changes: [
				'− gaps, handle and readout',
				'+ triangle: 500 g across, 15 cm up',
				'+ gradient working'
			],
			metrics: { mass: '500 g', stretch: cm(BEST), per100: per100(BEST) },
			scene: {
				entities: {
					...fitted(),
					across: segment(sx(F, 50), sy(F, 1.5), sx(F, 550), sy(F, 1.5), {
						width: 2.5,
						tone: 'accent',
						dashed: true
					}),
					acrossL: text(sx(F, 350), sy(F, 1.5) - 16, '500 g across', { size: 16, tone: 'accent' }),
					rise: segment(sx(F, 550), sy(F, 1.5), sx(F, 550), sy(F, 16.5), {
						width: 2.5,
						tone: 'accent',
						dashed: true
					}),
					riseL: text(sx(F, 550) - 12, sy(F, 9), '15 cm up', {
						size: 16,
						anchor: 'end',
						tone: 'accent'
					}),
					grad: gradient(3)
				}
			}
		},
		{
			short: 'Read off 350 g',
			chapter: 'predict',
			title: 'How far for 350 g?',
			body: [
				'Now answer Priya’s question. Go up from 350 g to the line, then across to the stretch axis. Or use the gradient: 3 cm for every 100 g.'
			],
			revealBody: [
				'The line gives <b>10.5 cm</b>. With the gradient: 350 g is 3.5 lots of 100 g, and 3.5 × 3 cm = 10.5 cm.'
			],
			callout: {
				kind: 'insight',
				text: 'Reading between your readings is safe. Going far beyond them is risky: with 5 kg the spring might stretch out of shape, and the line would no longer be true.'
			},
			changes: [
				'− triangle',
				'+ guide up from 350 g',
				'~ (after you answer) + the point at 10.5 cm'
			],
			metrics: readOff(false).metrics,
			interact: {
				kind: 'input',
				prompt: 'A 350 g mass stretches the spring by about … cm.',
				answer: SLOPE * ASK,
				tolerance: 0.3,
				hints: [
					{
						values: [9.1],
						text: 'That is the reading for 300 g. 350 g is halfway between 300 g and 400 g.'
					},
					{ values: [12.1], text: 'That is the reading for 400 g. 350 g is a little less.' }
				],
				otherHint: 'Go up from 350 g to the line, then across. Or: 3.5 × 3 cm.'
			},
			scene: readOff(false).scene,
			live: ({ revealed }) => readOff(revealed === true)
		},
		{
			short: 'Shapes of graphs',
			chapter: 'insight',
			title: 'The shape tells you the rule',
			body: [
				'The shape of a graph tells you what kind of rule you have. A straight line through (0, 0) means <b>double one, double the other</b>. The stretch does this, so stretch and mass are <b>proportional</b>.',
				'Plot the spring’s whole length instead and the line starts at 10 cm. It is still straight, but 200 g doesn’t give twice the length of 100 g. The pendulum from the first lesson gave a curve: a different rule again.'
			],
			changes: ['− big graph', '+ three small graphs: through (0, 0), not through (0, 0), a curve'],
			metrics: { mass: `${ASK} g`, stretch: cm(SLOPE * ASK), per100: per100(BEST) },
			scene: { entities: shapes() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Plot <b>what you change across</b> and <b>what you measure up</b>. Each reading is one point.</li><li>Draw <b>one smooth line of best fit</b>, with points on both sides. Never join the dots.</li><li>An <b>anomaly</b> is a reading that doesn’t fit. Measure it again; don’t bend the line to it.</li><li>The <b>gradient</b> is up ÷ across, with units: 15 cm ÷ 500 g = 3 cm per 100 g.</li><li>Read new values from the line: 350 g → 10.5 cm. A straight line through (0, 0) means proportional.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next, in the Motion module: where is something? Position, distance and displacement.'
			},
			changes: ['− small graphs', '+ best-fit graph', '+ recap card'],
			metrics: { mass: `${ASK} g`, stretch: cm(SLOPE * ASK), per100: per100(BEST) },
			scene: {
				entities: {
					...fitted(),
					rules: panel(
						530,
						90,
						245,
						[
							'Change across, measure up',
							'One smooth best-fit line',
							'Anomaly? Measure again',
							'Gradient = up ÷ across',
							'350 g → 10.5 cm'
						],
						{ title: 'Rules', size: 15 }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'You drop a ball from different heights and measure how high it bounces. Which goes across the graph?',
			choices: [
				{ text: 'the bounce height' },
				{ text: 'the drop height', correct: true },
				{ text: 'the time of the bounce' },
				{ text: 'either one, it does not matter' }
			],
			explain: 'What you change goes across; what you measure goes up.'
		},
		{
			kind: 'number',
			question:
				'A straight line goes through (0 g, 0 cm) and (400 g, 8 cm). What is its gradient, in cm per 100 g?',
			answer: 2,
			unit: 'cm per 100 g',
			explain: 'Gradient = up ÷ across = 8 cm ÷ 400 g, which is 2 cm for every 100 g.'
		}
	]
};

export default lesson;
