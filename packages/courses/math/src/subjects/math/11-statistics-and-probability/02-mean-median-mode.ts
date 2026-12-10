import type { Entity, Tone } from '@dfs/engine';
import {
	block,
	card,
	dot,
	dotPlot,
	fulcrum,
	numberLine,
	panel,
	polygon,
	segment,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/11-statistics-and-probability/02-mean-median-mode.md
 * Each run block keeps its own id (a0…a11 for innings 1, b0…b2 for
 * innings 2, …) so the levelling slides blocks between stacks. The kit has
 * no drag-a-block interaction, so step 2's drag is a slider that moves the
 * 7 spare blocks one at a time. Score cards keep the ids c12, c3a, c5, c2,
 * c3b (by score) so they slide when sorted.
 */

type Entities = Record<string, Entity>;

const S = 24;
const BASE = 370;
const STACK_X = [80, 170, 260, 350, 440];
const START: string[][] = [
	Array.from({ length: 12 }, (_, i) => `a${i}`),
	['b0', 'b1', 'b2'],
	['c0', 'c1', 'c2', 'c3', 'c4'],
	['d0', 'd1'],
	['e0', 'e1', 'e2']
];
/** The 7 spare blocks of innings 1 and where each goes, in order. */
const MOVES: [string, number][] = [
	['a11', 1],
	['a10', 1],
	['a9', 3],
	['a8', 3],
	['a7', 3],
	['a6', 4],
	['a5', 4]
];

/** Stacks after the first `moved` spare blocks have been moved. */
function stacks(moved: number): string[][] {
	const out = START.map((s) => [...s]);
	for (const [id, to] of MOVES.slice(0, moved)) {
		out[0] = out[0]!.filter((b) => b !== id);
		out[to]!.push(id);
	}
	return out;
}

function stackScene(moved: number, labels = true): Entities {
	const out: Entities = {};
	const st = stacks(moved);
	const movedIds = new Set(MOVES.slice(0, moved).map(([id]) => id));
	st.forEach((ids, i) => {
		const x = STACK_X[i]!;
		ids.forEach((id, k) => {
			out[id] = block(x - S / 2, BASE - (k + 1) * S, 'unit', {
				s: S,
				tone: movedIds.has(id) ? 'accent' : 'given'
			});
		});
		if (labels) {
			out[`inn${i}`] = text(x, BASE + 18, `Innings ${i + 1}`, { size: 14, bold: false });
			out[`val${i}`] = text(x, BASE + 40, String(ids.length), { size: 18 });
		}
	});
	return out;
}

const level = () => ({
	lvl: segment(40, BASE - 5 * S, 480, BASE - 5 * S, { dashed: true, tone: 'result', width: 2.5 })
});

const SCORES = [12, 3, 5, 2, 3];
const CARD_IDS = ['c12', 'c3a', 'c5', 'c2', 'c3b'];

/** Number line 0–max with the dot plot of `values` on it. */
const NL_Y = 370;
const lineFrame = (max: number): Frame => ({
	x: 100,
	y: NL_Y - 140,
	w: 600,
	h: 130,
	xmin: 0,
	xmax: max,
	ymin: 0,
	ymax: 1
});
const X = (f: Frame, v: number) => f.x + ((v - f.xmin) / (f.xmax - f.xmin)) * f.w;

function dotLine(
	values: number[],
	max: number,
	o: { tones?: Tone[]; mean?: number; meanLabel?: string } = {}
): Entities {
	const f = lineFrame(max);
	return {
		dp: dotPlot(f, values, { r: 9, ...o }),
		nl: numberLine({ x: f.x, y: NL_Y, width: f.w, min: 0, max, step: max > 12 ? 5 : 1 })
	};
}

/** A row of score cards centred at y; ids by score. */
function cards(
	order: number[],
	y: number,
	o: { crossed?: number[]; tones?: Record<number, Tone>; lift?: number[] } = {}
): Entities {
	const out: Entities = {};
	const ids = order.map((i) => (i < CARD_IDS.length ? CARD_IDS[i]! : 'c7'));
	const vals = order.map((i) => (i < SCORES.length ? SCORES[i]! : 7));
	const gap = 96;
	const x0 = 400 - ((order.length - 1) * gap) / 2;
	order.forEach((_, j) => {
		out[ids[j]!] = card(x0 + j * gap, y - (o.lift?.includes(j) ? 12 : 0), String(vals[j]), {
			w: 70,
			h: 52,
			size: 24,
			crossed: o.crossed?.includes(j),
			tone: o.tones?.[j] ?? 'given'
		});
	});
	return out;
}

/** Sorted order of the five first-season scores (indices into SCORES). */
const SORTED = [3, 1, 4, 2, 0]; // 2, 3, 3, 5, 12

const medianMarker = (f: Frame, v: number, y: number): Entities => ({
	medTri: polygon([X(f, v), y, X(f, v) - 10, y + 16, X(f, v) + 10, y + 16], {
		tone: 'result',
		fill: 0.8
	}),
	medLbl: text(X(f, v) + 16, y + 9, 'median', { size: 15, tone: 'result', anchor: 'start' })
});

const lesson: LessonInput = {
	id: 'mean-median-mode',
	title: 'Averages: balance point, middle, most common',
	summary: 'Three different ways to find a "typical" number, and why they can disagree.',
	minutes: 9,
	level: 'advanced',
	version: 1,
	requires: ['data-and-charts'],
	metrics: [
		{ key: 'mean', label: 'Mean' },
		{ key: 'median', label: 'Median' },
		{ key: 'mode', label: 'Mode' }
	],
	goals: [
		{ text: 'Find the mean by levelling stacks into equal shares', step: 3 },
		{ text: 'See the mean as the balance point of the data', step: 4 },
		{ text: 'Find the median by sorting and taking the middle', step: 5 },
		{ text: 'Find the mode as the most common value', step: 6 },
		{ text: 'Know when the mean is not the best average', step: 7 }
	],
	steps: [
		{
			short: "Riya's scores",
			chapter: 'problem',
			title: 'What does Riya usually score?',
			body: [
				'Riya scored 12, 3, 5, 2 and 3 runs in her five innings. Each block here is one run.',
				'Her coach wants <b>one number</b> that sums up how many runs she usually scores. Which number should it be?'
			],
			changes: ['+ 5 stacks of blocks: 12, 3, 5, 2, 3'],
			metrics: { mean: '?', median: '?', mode: '?' },
			scene: {
				entities: {
					...stackScene(0),
					q: text(640, 200, "Riya's typical score = ?", { size: 22, tone: 'unknown', w: 260 })
				}
			}
		},
		{
			short: 'Level them',
			chapter: 'explore',
			title: 'Make all the stacks the same height',
			body: [
				'Imagine Riya could share her runs out fairly, so every innings got the same amount. Move blocks from tall stacks to short stacks until all are level.',
				'Every stack ends up <b>5 blocks tall</b>. No blocks were added or lost, only moved.'
			],
			changes: [
				'~ 7 blocks move from the 12-stack to the short stacks; all stacks now 5',
				'+ dashed level line at 5'
			],
			metrics: { mean: '?', median: '?', mode: '?' },
			interact: {
				kind: 'slider',
				controls: [{ key: 'moved', label: 'Blocks moved', min: 0, max: 7, step: 1, value: 0 }]
			},
			scene: { entities: {} },
			live: (v) => {
				const moved = Number(v.moved);
				return {
					scene: {
						entities: {
							...stackScene(moved),
							...(moved === 7 ? level() : {}),
							q: text(640, 200, moved === 7 ? 'All level at 5' : 'Move blocks to level them', {
								size: 20,
								tone: moved === 7 ? 'result' : 'muted',
								w: 260
							})
						}
					},
					metrics: { mean: '?', median: '?', mode: '?' }
				};
			}
		},
		{
			short: 'Add then share',
			chapter: 'derive',
			title: 'Why the mean is "add up, then divide"',
			body: [
				'Levelling never changes the <b>total</b>: there are 25 blocks before and after. Sharing 25 blocks equally between 5 stacks is division: $25 ÷ 5 = 5$.',
				'So you never have to move blocks. Add up all the values, then divide by how many values there are. This fair-share number is called the <b>mean</b>.'
			],
			callout: {
				kind: 'concept',
				text: 'Mean $= \\dfrac{\\text{sum of all values}}{\\text{number of values}}$. Many people say "average" when they mean the mean.'
			},
			changes: ['+ worked panel: total 25, count 5, 25 ÷ 5 = 5'],
			metrics: { mean: 5, median: '?', mode: '?' },
			scene: {
				entities: {
					...stackScene(7),
					...level(),
					work: panel(
						500,
						90,
						280,
						[
							'Total runs:',
							'$12 + 3 + 5 + 2 + 3 = 25$',
							'Number of innings: 5',
							'Fair share: $25 ÷ 5 = 5$',
							'Mean $= \\dfrac{\\text{total}}{\\text{how many}}$'
						],
						{ size: 17, highlight: 3 }
					)
				}
			}
		},
		{
			short: 'Balance point',
			chapter: 'insight',
			title: 'The mean is where the data balances',
			body: [
				'Put each score as an equal weight on a number line, like children on a see-saw. Where must the pivot go so the line stays level?',
				'At <b>5</b>, the mean. The distances on the left add to $3 + 2 + 2 = 7$. The distance on the right is $12 − 5 = 7$. They balance exactly.'
			],
			callout: {
				kind: 'insight',
				text: 'This always works: the distances below the mean add up to the same amount as the distances above it. That is why the mean is the <b>balance point</b>.'
			},
			changes: ['− stacks and panel', '+ number line on a pivot with 5 weights; pivot slides to 5'],
			metrics: { mean: 5, median: '?', mode: '?' },
			interact: {
				kind: 'drag',
				handles: [
					{
						target: 'beam',
						label: 'pivot',
						frame: { x: 100, y: 120, w: 600, h: 200, xmin: 0, xmax: 12, ymin: 0, ymax: 1 },
						x: { key: 'at', min: 0, max: 12, step: 0.5, value: 8 }
					}
				]
			},
			scene: { entities: {} },
			live: (v) => {
				const at = Number(v.at);
				const BY = 250;
				const bx = (val: number) => 100 + (val / 12) * 600;
				const left = SCORES.filter((s) => s < at).reduce((a, s) => a + (at - s), 0);
				const right = SCORES.filter((s) => s > at).reduce((a, s) => a + (s - at), 0);
				const fmt = (n: number) => String(Math.round(n * 10) / 10);
				const out: Entities = {
					beam: fulcrum(SCORES, at, {
						x: 100,
						y: BY,
						w: 600,
						min: 0,
						max: 12,
						pivotLabel: `pivot at ${fmt(at)}`
					}),
					hint: text(400, 400, 'Drag the pivot along the line.', {
						size: 16,
						tone: 'muted',
						bold: false
					})
				};
				if (at === 5) {
					// Distance bars, drawn above the level beam.
					const rowsY = [180, 145, 110];
					const lefts = [2, 3, 3];
					lefts.forEach((s, i) => {
						out[`dl${i}`] = segment(bx(s), rowsY[i]!, bx(5), rowsY[i]!, {
							tone: 'blue',
							width: 4,
							label: String(5 - s)
						});
					});
					out.dr = segment(bx(5), rowsY[0]!, bx(12), rowsY[0]!, {
						tone: 'accent',
						width: 4,
						label: '7'
					});
					out.lt = text(230, 60, 'Left: $3 + 2 + 2 = 7$', { size: 20, tone: 'blue' });
					out.rt = text(570, 60, 'Right: $7$', { size: 20, tone: 'accent' });
				} else {
					out.lt = text(230, 60, `Left: ${fmt(left)}`, { size: 20, tone: 'blue' });
					out.rt = text(570, 60, `Right: ${fmt(right)}`, { size: 20, tone: 'accent' });
				}
				return { scene: { entities: out }, metrics: { mean: 5, median: '?', mode: '?' } };
			}
		},
		{
			short: 'The middle',
			chapter: 'technique',
			title: 'The median: sort, then take the middle',
			body: [
				'Another way to find a typical value: line the scores up from smallest to largest and take the one in the <b>middle</b>. That value is the <b>median</b>.',
				'Sorted, Riya’s scores are 2, 3, 3, 5, 12. Cross off one from each end until one is left: the median is <b>3</b>.'
			],
			callout: {
				kind: 'warn',
				text: 'Always sort first. In the unsorted list 12, 3, 5, 2, 3, the middle number is 5, which is not the median.'
			},
			changes: ['− pivot', '+ score cards, sorted; middle card highlighted'],
			metrics: { mean: 5, median: 3, mode: '?' },
			scene: {
				entities: {
					...Object.fromEntries(
						SCORES.map((s, j) => [
							`u${j}`,
							card(208 + j * 96, 60, String(s), {
								w: 60,
								h: 44,
								size: 20,
								tone: 'muted',
								crossed: j === 2
							})
						])
					),
					unsorted: text(650, 60, 'not sorted!', { size: 16, tone: 'error', anchor: 'start' }),
					...cards(SORTED, 170, { crossed: [0, 1, 3, 4], tones: { 2: 'result' } }),
					medTxt: text(400, 225, 'Median = 3', { size: 20, tone: 'result' }),
					...dotLine(SCORES, 12)
				}
			}
		},
		{
			short: 'Most common',
			chapter: 'explore',
			title: 'The mode: the value that appears most',
			body: [
				'The third kind of average is the <b>mode</b>: the value that appears most often. Riya scored 3 twice and every other score once, so the mode is <b>3</b>.',
				'The mode is the only average that works for non-number data too. In a fruit survey, the mode is the most popular fruit.'
			],
			callout: {
				kind: 'tip',
				text: 'A set can have no mode (all values different) or more than one mode (a tie).'
			},
			changes: ['~ both "3" cards and dots highlighted'],
			metrics: { mean: 5, median: 3, mode: 3 },
			scene: {
				entities: {
					...cards(SORTED, 110, { tones: { 1: 'accent', 2: 'accent' }, lift: [1, 2] }),
					modeTxt: text(400, 185, '3 appears twice. Every other score appears once.', {
						size: 18,
						w: 520
					}),
					...dotLine(SCORES, 12, {
						tones: SCORES.map((s) => (s === 3 ? 'accent' : 'blue'))
					})
				}
			}
		},
		{
			short: 'One huge score',
			chapter: 'predict',
			title: 'What if one score is enormous?',
			body: [
				'In her next season, Riya’s best innings is 40 instead of 12. Her other scores stay the same: 2, 3, 3, 5.'
			],
			revealBody: [
				'Watch the big score grow from 12 to 40, and watch the two markers. The mean is now $\\frac{2 + 3 + 3 + 5 + 40}{5} = \\frac{53}{5} = 10.6$. The median is still <b>3</b>.'
			],
			callout: {
				kind: 'warn',
				text: 'The mean is <b>not</b> always the best average. One extreme value drags the mean towards it, because the mean must balance it. Riya scored 10.6 or more only once, so 10.6 is not "typical". The median ignores how extreme the end values are.'
			},
			changes: ['~ last score slides from 12 to 40', '+ median marker'],
			metrics: { mean: 5, median: 3, mode: 3 },
			predict: {
				question: 'If the 12 becomes 40, what happens?',
				choices: [
					{ text: 'Mean goes up, median stays the same', correct: true },
					{
						text: 'Both go up',
						hint: 'The middle value of 2, 3, 3, 5, 40 is still the third one.'
					},
					{
						text: 'Both stay the same',
						hint: 'The total grows by 28, so the fair share must grow.'
					}
				]
			},
			scene: { entities: {} },
			live: ({ revealed }) => {
				const big = revealed ? 40 : 12;
				const mean = (13 + big) / 5;
				const f = lineFrame(40);
				return {
					scene: {
						entities: {
							...dotLine([2, 3, 3, 5, big], 40, {
								mean,
								meanLabel: `mean = ${mean}`,
								tones: ['blue', 'blue', 'blue', 'blue', 'accent']
							}),
							...medianMarker(f, 3, NL_Y + 40),
							q: text(400, 120, revealed ? 'Mean moves, median stays' : '12 → 40 ?', {
								size: 22,
								tone: revealed ? 'result' : 'unknown'
							})
						}
					},
					metrics: { mean: revealed ? 10.6 : 5, median: 3, mode: 3 }
				};
			}
		},
		{
			short: 'Even count',
			chapter: 'predict',
			title: 'What is the middle of six numbers?',
			body: [
				'Riya plays a sixth innings and scores 7. Sorted, the scores are 2, 3, 3, 5, 7, 12. Cross off from both ends and <b>two</b> values are left in the middle: 3 and 5.'
			],
			revealBody: ['The median is halfway between them: $\\frac{3 + 5}{2} = 4$.'],
			changes: ['+ sixth card (7)', '~ cards re-sorted', '+ median dot at 4'],
			metrics: { mean: '?', median: '?', mode: 3 },
			predict: {
				question: 'What is the median of 2, 3, 3, 5, 7, 12?',
				choices: [
					{ text: '4', correct: true },
					{
						text: '3',
						hint: 'There are two middle values here, 3 and 5. Go halfway between them.'
					},
					{ text: '5', hint: 'Halfway between 3 and 5 is not 5.' }
				]
			},
			scene: { entities: {} },
			live: ({ revealed }) => {
				const f = lineFrame(12);
				const out: Entities = {
					...cards([3, 1, 4, 2, 5, 0], 120, {
						crossed: [0, 1, 4, 5],
						tones: { 2: 'accent', 3: 'accent' }
					}),
					...dotLine([2, 3, 3, 5, 7, 12], 12)
				};
				if (revealed) {
					out.med = dot(X(f, 4), NL_Y, { r: 10, tone: 'result' });
					out.medTxt = text(400, 190, '$\\frac{3 + 5}{2} = 4$', { size: 22, tone: 'result' });
				} else out.medTxt = text(400, 190, 'Median = ?', { size: 22, tone: 'unknown' });
				return {
					scene: { entities: out },
					metrics: revealed
						? { mean: 5.33, median: 4, mode: 3 }
						: { mean: '?', median: '?', mode: 3 }
				};
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Mean</b>: add all values, divide by how many. It is the fair share and the balance point.</li><li><b>Median</b>: sort, then take the middle value (or halfway between the two middle values).</li><li><b>Mode</b>: the value that appears most often.</li><li>One extreme value pulls the mean but hardly moves the median.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: two groups can have the same average but behave very differently. You will measure how spread out data is.'
			},
			changes: ['− number line', '+ three summary panels'],
			metrics: { mean: 5.33, median: 4, mode: 3 },
			scene: {
				entities: {
					...Object.fromEntries(
						Array.from({ length: 25 }, (_, i) => [
							`r${i}`,
							block(55 + Math.floor(i / 5) * 30, 290 - ((i % 5) + 1) * 18, 'unit', { s: 18 })
						])
					),
					capMean: text(130, 350, 'Mean: share equally', { size: 17 }),
					...Object.fromEntries(
						[2, 3, 3, 5, 12].map((s, j) => [
							`rc${j}`,
							card(320 + j * 40, 230, String(s), {
								w: 34,
								h: 40,
								size: 16,
								tone: j === 2 ? 'result' : 'given'
							})
						])
					),
					capMed: text(400, 350, 'Median: middle', { size: 17 }),
					rdp: dotPlot(
						{ x: 560, y: 180, w: 200, h: 100, xmin: 0, xmax: 6, ymin: 0, ymax: 1 },
						[2, 3, 3, 5],
						{ r: 9, tones: ['blue', 'accent', 'accent', 'blue'] }
					),
					rnl: numberLine({ x: 560, y: 290, width: 200, min: 0, max: 6, step: 1 }),
					capMode: text(660, 350, 'Mode: most common', { size: 17 })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question: 'Find the mean of 4, 8, 9, 11 and 13.',
			answer: 9,
			explain: 'Add, then divide: $45 \\div 5 = 9$.'
		},
		{
			kind: 'choice',
			question: 'Scores: 3, 5, 5, 6, 8, 9. What is the mode?',
			choices: [{ text: '5.5' }, { text: '6' }, { text: '5', correct: true }],
			explain:
				'The mode is the value that appears most: 5 appears twice. 5.5 is the median and 6 is the mean.'
		}
	]
};

export default lesson;
