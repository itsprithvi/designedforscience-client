import type { Entity } from '@dfs/engine';
import {
	axes,
	bar,
	counter,
	dot,
	grid,
	group,
	interval,
	line,
	numberLine,
	panel,
	plot,
	segment,
	sx,
	table,
	text,
	type Frame,
	type GridRegion
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/11-statistics-and-probability/07-probability-basics.md
 * The marbles keep the ids m0 (blue) and m1…m3 (red) so they slide out of
 * the bag into a row and back. The 0–1 strip is two bars (blue share, red
 * shares) sitting exactly on the scale, so the red shares can light up on
 * their own. No hand icon exists in the kit, so step 1 has none. The
 * log-spaced x-axis of step 7 is drawn as axes on log10(draws) with
 * hand-placed tick labels 10, 100, 1000, 10 000.
 */

type Entities = Record<string, Entity>;

const BAG = { x: 130, y: 110, w: 140, h: 130 };

/** The bag with the four marbles inside it. */
function bag(cx = BAG.x, cy = BAG.y, w = BAG.w, h = BAG.h, gap = 34): Entities {
	const pos = [
		[-0.5, -0.4],
		[0.5, -0.4],
		[-0.5, 0.5],
		[0.5, 0.5]
	];
	const out: Entities = {
		bag: group(cx, cy, w, h, { style: 'jar', tone: 'muted' })
	};
	pos.forEach(([dx, dy], i) => {
		out[`m${i}`] = counter(cx + dx! * gap, cy + 8 + dy! * gap, {
			style: 'marble',
			tone: i === 0 ? 'blue' : 'error'
		});
	});
	return out;
}

/** An empty bag (the marbles are out). */
const emptyBag = (): Entities => ({
	bag: group(BAG.x, BAG.y, BAG.w, BAG.h, { style: 'jar', tone: 'muted' })
});

/** The probability scale 0 to 1 with fraction ticks (and decimals underneath). */
function scale(x: number, width: number, y: number): Entities {
	const at = (v: number) => x + v * width;
	return {
		scale: numberLine({
			x,
			width,
			y,
			min: 0,
			max: 1,
			step: 0.25,
			labels: {
				'0': '0',
				'0.25': '$\\frac{1}{4}$',
				'0.5': '$\\frac{1}{2}$',
				'0.75': '$\\frac{3}{4}$',
				'1': '1'
			}
		}),
		dec0: text(at(0), y + 52, '0', { size: 14, tone: 'muted', bold: false }),
		dec1: text(at(0.25), y + 52, '0.25', { size: 14, tone: 'muted', bold: false }),
		dec2: text(at(0.5), y + 52, '0.5', { size: 14, tone: 'muted', bold: false }),
		dec3: text(at(0.75), y + 52, '0.75', { size: 14, tone: 'muted', bold: false }),
		dec4: text(at(1), y + 52, '1', { size: 14, tone: 'muted', bold: false })
	};
}

/* Steps 3–4: scale on the left, marbles in a row above the strip. */
const SX = 60;
const SW = 400;
const SY = 310;
const STRIP_Y = 250;

/** The four marbles in a row, blue first, one above each share of the strip. */
function marbleRow(x0: number, share: number, y: number): Entities {
	const out: Entities = {};
	for (let i = 0; i < 4; i++)
		out[`m${i}`] = counter(x0 + (i + 0.5) * share, y, {
			style: 'marble',
			tone: i === 0 ? 'blue' : 'error'
		});
	return out;
}

/** The 0–1 strip: a blue share and three red shares. */
function strip(
	x0: number,
	w: number,
	y: number,
	h: number,
	redOn: boolean,
	labels = false
): Entities {
	return {
		sBlue: bar(x0, y, w / 4, 1, {
			h,
			shaded: 1,
			tone: 'blue',
			partLabels: labels ? ['$\\frac{1}{4}$'] : undefined
		}),
		sRed: bar(x0 + w / 4, y, (w * 3) / 4, 3, {
			h,
			shaded: redOn ? 3 : 0,
			tone: 'error',
			below: labels ? 'red $\\frac{3}{4}$' : undefined
		})
	};
}

const PANEL3 = [
	'Outcomes: 4 marbles, each equally likely',
	'Blue: 1 of them',
	'P(blue) $= \\frac{1}{4}$'
];

const workPanel = (lines: string[], highlight?: number) =>
	panel(490, 40, 285, lines, { size: 16, lineH: 32, highlight });

/** Step 6: 20 draws, put back each time. true = blue. */
const DRAWS = 'BRRBRRBRBRRBRRBRRBRB'.split('').map((c) => c === 'B');

/* Step 7: running share of blue, on a log10 x-axis. */
const F7: Frame = { x: 90, y: 70, w: 480, h: 280, xmin: 1, xmax: 4, ymin: 0, ymax: 1 };
const RUNS: [number, number][] = [
	[10, 4],
	[20, 8],
	[50, 16],
	[100, 28],
	[1000, 262],
	[10000, 2513]
];
const STOPS = RUNS.map(([n]) => n);
const fmtN = (n: number) => (n >= 10000 ? n.toLocaleString('en-US').replace(',', ' ') : String(n));
const share = (n: number) => {
	const r = RUNS.find(([k]) => k === n)!;
	return Math.round((r[1] / r[0]) * 10000) / 10000;
};

function runGraph(f: Frame, upTo: number, small = false): Entities {
	const pts: number[] = [];
	for (const [n, b] of RUNS) if (n <= upTo) pts.push(Math.log10(n), b / n);
	const tickY = f.y + f.h;
	const out: Entities = {
		gAx: axes(f, {
			xstep: 10,
			ystep: small ? 0.5 : 0.25,
			xlabel: small ? undefined : 'number of draws',
			ylabel: small ? undefined : 'share that were blue'
		}),
		gTheory: line(f, 0, 0.25, {
			dashed: true,
			tone: 'result',
			label: 'theory',
			labelAt: small ? 0.85 : 0.92
		}),
		gRun: plot(f, pts, { tone: 'blue', dots: pts, width: 3 })
	};
	[1, 2, 3, 4].forEach((k) => {
		const x = sx(f, k);
		out[`gt${k}`] = segment(x, tickY - 4, x, tickY + 4, { tone: 'ink', width: 1.4 });
		if (!small || k % 2 === 0)
			out[`gl${k}`] = text(x, tickY + 18, fmtN(10 ** k), { size: 14, bold: false });
	});
	return out;
}

const lesson: LessonInput = {
	id: 'probability-basics',
	title: 'Probability from 0 to 1',
	summary: 'Put a number on "how likely", then watch real experiments creep towards it.',
	minutes: 10,
	level: 'advanced',
	version: 1,
	requires: ['fractions-decimals-percentages'],
	metrics: [
		{ key: 'pBlue', label: 'P(blue)' },
		{ key: 'pNot', label: 'P(not blue)' },
		{ key: 'trials', label: 'Draws' },
		{ key: 'exp', label: 'Experimental' }
	],
	goals: [
		{ text: 'Place events on a probability scale from 0 to 1', step: 2 },
		{ text: 'Find a probability by counting equally likely outcomes', step: 3 },
		{ text: 'Find the probability that an event does not happen', step: 4 },
		{ text: 'Find an experimental probability from trials', step: 6 },
		{
			text: 'See experimental results settle near the theoretical probability as trials grow',
			step: 7
		}
	],
	steps: [
		{
			short: 'The bag',
			chapter: 'problem',
			title: 'How likely is a blue marble?',
			body: [
				'This bag has 3 red marbles and 1 blue marble, all the same size and feel. You shake the bag and take one without looking.',
				'You cannot know for sure which colour you will get. But can you say <b>how likely</b> blue is, as a number?'
			],
			changes: ['+ bag with 3 red and 1 blue marble'],
			metrics: { pBlue: '?', pNot: '?', trials: '?', exp: '?' },
			scene: {
				entities: {
					...bag(400, 250, 220, 200, 60),
					q: text(400, 90, 'Chance of blue = ?', { size: 30, tone: 'unknown' })
				}
			}
		},
		{
			short: 'The scale',
			chapter: 'explore',
			title: 'From impossible to certain',
			body: [
				'<b>Probability</b> is a number that measures how likely something is. It goes from <b>0</b>, which means impossible, to <b>1</b>, which means certain.',
				'There are no green marbles in the bag, so picking green has probability 0. A fair coin landing heads is an even chance: $\\frac{1}{2}$. Everything else sits somewhere in between.'
			],
			callout: {
				kind: 'concept',
				text: 'A probability can be written as a fraction, a decimal or a percentage: $\\frac{1}{2} = 0.5 = 50\\%$. It can never be below 0 or above 1.'
			},
			changes: ['+ probability scale 0 to 1 with words and three example dots'],
			metrics: { pBlue: '?', pNot: '?', trials: '?', exp: '?' },
			scene: {
				entities: {
					...bag(),
					...scale(100, 600, 330),
					w0: text(100, 292, 'impossible', { size: 15, tone: 'muted' }),
					w1: text(220, 292, 'unlikely', { size: 15, tone: 'muted' }),
					w2: text(400, 292, 'even chance', { size: 15, tone: 'muted' }),
					w3: text(580, 292, 'likely', { size: 15, tone: 'muted' }),
					w4: text(700, 292, 'certain', { size: 15, tone: 'muted' }),
					e0: dot(100, 330, { tone: 'error', r: 10 }),
					e1: dot(400, 330, { tone: 'accent', r: 10 }),
					e2: dot(700, 330, { tone: 'result', r: 10 }),
					c0: text(40, 250, 'picking a green marble from this bag', {
						size: 15,
						tone: 'error',
						anchor: 'start'
					}),
					c1: text(400, 215, 'a coin lands heads', { size: 15, tone: 'accent' }),
					c2: text(770, 250, 'the sun rises tomorrow', { size: 15, tone: 'result', anchor: 'end' })
				}
			}
		},
		{
			short: 'Equal shares',
			chapter: 'derive',
			title: 'Count the equally likely outcomes',
			body: [
				'Each possible result is called an <b>outcome</b>. Here there are 4 outcomes, one for each marble. The marbles feel the same, so each one is <b>equally likely</b> to be picked.',
				'"Certain" is 1 whole. Shared equally between 4 marbles, each gets $\\frac{1}{4}$. Blue is 1 of the 4 marbles, so the probability of blue is $\\frac{1}{4}$, written P(blue) $= \\frac{1}{4}$.'
			],
			callout: {
				kind: 'concept',
				text: 'When all outcomes are equally likely: $P(\\text{event}) = \\dfrac{\\text{number of outcomes in the event}}{\\text{total number of outcomes}}$.'
			},
			changes: [
				'~ marbles out of the bag into a row',
				'+ strip of 4 equal shares; blue share marked at 1/4'
			],
			metrics: { pBlue: '$\\frac{1}{4}$', pNot: '?', trials: '?', exp: '?' },
			scene: {
				entities: {
					...emptyBag(),
					...marbleRow(SX, SW / 4, 205),
					...strip(SX, SW, STRIP_Y, 40, false),
					...scale(SX, SW, SY),
					edge: segment(SX + SW / 4, STRIP_Y + 40, SX + SW / 4, SY - 10, {
						tone: 'blue',
						dashed: true,
						width: 2
					}),
					work: workPanel(PANEL3, 2)
				}
			}
		},
		{
			short: 'Not blue',
			chapter: 'predict',
			title: 'What is the chance of NOT blue?',
			body: ['What is the probability of NOT picking blue?'],
			revealBody: [
				'"Not blue" means red here, which is 3 of the 4 marbles: $\\frac{3}{4}$.',
				'Look at the strip. Blue and not-blue together fill the whole strip, because every pick is one or the other, never both. So the two probabilities must add to 1, and P(not blue) $= 1 − \\frac{1}{4} = \\frac{3}{4}$.'
			],
			callout: {
				kind: 'insight',
				text: 'For any event A: P(not A) $= 1 − $ P(A). The event and its opposite always share the whole.'
			},
			changes: ['+ "not blue" shares highlighted, landing at 3/4 width'],
			metrics: { pBlue: '$\\frac{1}{4}$', pNot: '?', trials: '?', exp: '?' },
			predict: {
				question: 'What is the probability of NOT picking blue?',
				choices: [
					{ text: '$\\frac{3}{4}$', correct: true },
					{ text: '$\\frac{1}{3}$', hint: 'Compare with all 4 marbles, not with the other 3.' },
					{ text: '$\\frac{1}{2}$', hint: 'There are two colours, but 3 marbles are red.' }
				]
			},
			scene: { entities: {} },
			live: ({ revealed }) => ({
				scene: {
					entities: {
						...emptyBag(),
						...marbleRow(SX, SW / 4, 205),
						...strip(SX, SW, STRIP_Y, 40, !!revealed),
						...scale(SX, SW, SY),
						...(revealed
							? {
									notBlue: interval(SX + SW / 4, SX + SW, 430, {
										style: 'brace',
										tone: 'error',
										label: 'not blue'
									}),
									work: workPanel(
										[
											...PANEL3,
											'P(not blue) $= \\frac{3}{4}$',
											'$\\frac{1}{4} + \\frac{3}{4} = 1$'
										],
										3
									)
								}
							: { work: workPanel(PANEL3, 2) })
					}
				},
				metrics: {
					pBlue: '$\\frac{1}{4}$',
					pNot: revealed ? '$\\frac{3}{4}$' : '?',
					trials: '?',
					exp: '?'
				}
			})
		},
		{
			short: 'Two colours ≠ half',
			chapter: 'insight',
			title: 'Two possible colours. Is it 50–50?',
			body: [
				'A friend says, "It\'s either red or blue, so it\'s 50–50." That sounds sensible, but it is wrong.',
				"Probability counts <b>equally likely</b> outcomes, not names. The coin's two sides really are equally likely. The bag's two colours are not: red has 3 marbles, blue has 1."
			],
			callout: {
				kind: 'warn',
				text: '"There are two possible results" does not mean each has probability $\\frac{1}{2}$. Always ask: are the outcomes equally likely?'
			},
			changes: ['+ coin strip beside the bag strip', '+ crossed-out "½ each" label'],
			metrics: { pBlue: '$\\frac{1}{4}$', pNot: '$\\frac{3}{4}$', trials: '?', exp: '?' },
			scene: {
				entities: {
					coinH: counter(130, 205, { style: 'coin', tone: 'accent', r: 26, text: 'H' }),
					coinT: counter(250, 205, { style: 'coin', tone: 'accent', r: 26, text: 'T' }),
					coinStrip: bar(70, STRIP_Y, 240, 2, {
						h: 40,
						shaded: [0, 1],
						tone: 'accent',
						partLabels: ['$\\frac{1}{2}$', '$\\frac{1}{2}$'],
						below: 'coin: two equal halves'
					}),
					...marbleRow(440, 80, 205),
					...strip(440, 320, STRIP_Y, 40, true, true),
					wrong: text(600, 130, 'red or blue, so ½ each?', { size: 18, tone: 'error' }),
					strike: segment(490, 130, 710, 130, { tone: 'error', width: 3 })
				}
			}
		},
		{
			short: 'Experiment',
			chapter: 'explore',
			title: 'Try it 20 times',
			body: [
				'Now test it. Pick a marble, note its colour, <b>put it back</b>, shake, and repeat. Each go is called a <b>trial</b>. After 20 trials, you got blue 8 times.',
				'The share of trials that gave blue is the <b>experimental probability</b> (also called relative frequency): $\\frac{8}{20} = 0.4$. The probability from counting outcomes, $\\frac{1}{4} = 0.25$, is the <b>theoretical probability</b>.'
			],
			changes: ['+ 20 draws recorded: 8 blue, 12 red', '+ experimental probability 0.4'],
			metrics: { pBlue: 0.25, pNot: 0.75, trials: 20, exp: 0.4 },
			scene: {
				entities: {
					...bag(),
					draws: grid(270, 70, 4, 5, {
						cell: 44,
						dots: true,
						regions: DRAWS.map((b, i): GridRegion => ({
							r0: Math.floor(i / 5),
							c0: i % 5,
							r1: Math.floor(i / 5) + 1,
							c1: (i % 5) + 1,
							tone: b ? 'blue' : 'error'
						}))
					}),
					back: segment(262, 170, 212, 150, { tone: 'muted', width: 2.5, arrow: 'end' }),
					backL: text(200, 215, 'put back each time', { size: 14, tone: 'muted', bold: false }),
					work: panel(
						270,
						280,
						420,
						['Blue: 8 of 20 draws', 'Experimental probability $= \\frac{8}{20} = 0.4$'],
						{ size: 17, highlight: 1 }
					)
				}
			}
		},
		{
			short: 'Many trials',
			chapter: 'explore',
			title: 'What happens with more and more draws?',
			body: [
				'Keep drawing and keep a running score. Drag the slider to add more draws.',
				'With a few draws, the share of blue jumps around: 0.4, then 0.32. With thousands of draws it settles close to <b>0.25</b>: after 10 000 draws, 2513 were blue, a share of 0.2513.',
				'The more trials you do, the closer the experimental probability tends to get to the theoretical one. This is called the <b>law of large numbers</b>. It says nothing about any single draw.'
			],
			callout: {
				kind: 'warn',
				text: 'A few trials can be far off. 8 blue out of 20 does not mean the theory is wrong, and it does not mean the bag "owes" you red draws.'
			},
			changes: ['− draw grid', '+ running-share graph with a slider for number of draws'],
			metrics: { pBlue: 0.25, pNot: 0.75, trials: '10 000', exp: '0.2513' },
			interact: {
				kind: 'slider',
				controls: [{ key: 'n', label: 'Draws', min: 10, max: 10000, value: 10000, snaps: STOPS }]
			},
			scene: { entities: {} },
			live: (v) => {
				const raw = Number(v.n);
				const n = STOPS.reduce((a, b) => (Math.abs(b - raw) < Math.abs(a - raw) ? b : a));
				const blue = RUNS.find(([k]) => k === n)![1];
				return {
					scene: {
						entities: {
							...bag(700, 130, 120, 120, 30),
							...runGraph(F7, n),
							now: text(700, 260, `${fmtN(n)} draws`, { size: 17 }),
							nowB: text(700, 292, `blue: ${fmtN(blue)}`, { size: 17, tone: 'blue' }),
							nowS: text(700, 324, `share: ${share(n)}`, { size: 17, tone: 'blue' })
						}
					},
					metrics: { pBlue: 0.25, pNot: 0.75, trials: fmtN(n), exp: String(share(n)) }
				};
			}
		},
		{
			short: 'When theory can’t count',
			chapter: 'technique',
			title: 'When outcomes are not equally likely',
			body: [
				'A drawing pin can land point up or point down. These two outcomes are not equally likely, and there is no way to count equal shares. So you must <b>experiment</b>.',
				'In 200 throws it landed point up 120 times: an experimental probability of $\\frac{120}{200} = 0.6$. You can use it to predict: in 50 throws, expect about $0.6 × 50 = 30$ point up.'
			],
			callout: {
				kind: 'tip',
				text: 'Use theoretical probability when outcomes are equally likely and you can count them. Use experimental probability, from many trials, when you cannot.'
			},
			changes: ['− bag and graph', '+ drawing pin with 200-throw results'],
			metrics: { pBlue: 0.25, pNot: 0.75, trials: 200, exp: 0.6 },
			scene: {
				entities: {
					pinUp: counter(150, 120, {
						style: 'pin',
						r: 34,
						flipY: -1,
						origin: [150, 120]
					}),
					pinDown: counter(330, 120, { style: 'pin', r: 34 }),
					pinUpL: text(150, 185, 'point up', { size: 16 }),
					pinDownL: text(330, 185, 'point down', { size: 16 }),
					throws: table(
						80,
						230,
						[
							['Throws', 'Count'],
							['point up', '120'],
							['point down', '80'],
							['total', '200']
						],
						{ colW: [170, 150] }
					),
					work: panel(
						450,
						90,
						330,
						[
							'Experimental P(point up)',
							'$= \\frac{120}{200} = 0.6$',
							'Expected point up in 50 throws',
							'$≈ 0.6 × 50 = 30$'
						],
						{ size: 17 }
					)
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Probability runs from <b>0</b> (impossible) to <b>1</b> (certain).</li><li>With equally likely outcomes: P = outcomes you want ÷ all outcomes.</li><li>P(not A) $= 1 − $ P(A).</li><li>Two possible results are not automatically 50–50.</li><li>Experimental probability = successes ÷ trials. With many trials it tends to settle near the theoretical probability.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: grouping outcomes into sets, and Venn diagrams for "and" and "or".'
			},
			changes: ['− pin', '+ summary scale and graph'],
			metrics: { pBlue: 0.25, pNot: 0.75, trials: '10 000', exp: '0.2513' },
			scene: {
				entities: {
					...scale(50, 320, 250),
					pB: dot(50 + 0.25 * 320, 250, { tone: 'blue', r: 10 }),
					pN: dot(50 + 0.75 * 320, 250, { tone: 'error', r: 10 }),
					pBL: text(50 + 0.25 * 320, 205, 'P(blue) = 0.25', { size: 15, tone: 'blue' }),
					pNL: text(50 + 0.75 * 320, 170, 'P(not blue) = 0.75', { size: 15, tone: 'error' }),
					...runGraph(
						{ x: 460, y: 110, w: 290, h: 200, xmin: 1, xmax: 4, ymin: 0, ymax: 1 },
						10000,
						true
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'A bag has 3 red, 5 green and 2 yellow marbles. You pick one without looking. What is P(green), as a decimal?',
			answer: 0.5,
			explain: '5 green out of $3 + 5 + 2 = 10$ marbles: $\\frac{5}{10} = 0.5$.'
		},
		{
			kind: 'choice',
			question: 'A fair coin is flipped 10 times and lands heads 7 times. Which is true?',
			choices: [
				{ text: 'The coin must be unfair' },
				{
					text: 'The experimental probability of heads is 0.7; the theoretical one is still 0.5',
					correct: true
				},
				{ text: 'The next flip is more likely to be tails' }
			],
			explain:
				'With only 10 flips, results often wander from 0.5. Over many more trials they tend to settle near it. The coin has no memory.'
		}
	]
};

export default lesson;
