import type { Entity } from '@dfs/engine';
import { chart, counter, dot, numberLine, at, panel, segment, text } from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Storyboard: curriculum/cases/outbreak-r-number.md
 * The spreading tree (steps 1–2) is made of person counters p0…p14 joined by
 * segments e1…e14 (edge i joins person i to its parent ⌊(i−1)/2⌋). The bar
 * chart `bars` keeps its id from step 3 to step 5 so it rescales as R changes.
 */

type Entities = Record<string, Entity>;

const ROWS = [70, 150, 230, 310];

/** Scene position of person i in the binary tree (row = generation − 1). */
function spot(i: number): [number, number] {
	const row = Math.floor(Math.log2(i + 1));
	const k = i + 1 - 2 ** row;
	const n = 2 ** row;
	const gap = row === 3 ? 80 : 600 / n;
	return [400 + (k - (n - 1) / 2) * gap, ROWS[row]!];
}

function spreadTree(): Entities {
	const out: Entities = {};
	for (let i = 1; i < 15; i++) {
		const [x, y] = spot(i);
		const [px, py] = spot(Math.floor((i - 1) / 2));
		out[`e${i}`] = segment(px, py + 18, x, y - 18, { tone: 'muted', width: 2 });
	}
	for (let i = 0; i < 15; i++) {
		const [x, y] = spot(i);
		out[`p${i}`] = counter(x, y, { style: 'person', r: 15, tone: 'accent' });
	}
	ROWS.forEach((y, r) => {
		out[`gl${r}`] = text(30, y, `gen ${r + 1}`, {
			size: 15,
			tone: 'muted',
			anchor: 'start',
			bold: false
		});
		out[`gc${r}`] = text(765, y, String(2 ** r), { size: 18, tone: 'given', anchor: 'end' });
	});
	return out;
}

/** New cases in generations 1…10 for this R. */
const gens = (R: number) => Array.from({ length: 10 }, (_, k) => R ** k);
const sum10 = (R: number) => gens(R).reduce((a, b) => a + b, 0);

/** Friendly number: commas above 100, one decimal below. */
function fmt(v: number): string {
	if (v >= 100) return Math.round(v).toLocaleString('en-US');
	if (v < 0.05) return 'under 0.1';
	return String(Math.round(v * 10) / 10);
}

const CATS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10'];

function bars(R: number, o: { x?: number; w?: number; h?: number; y?: number } = {}): Entities {
	const values = gens(R);
	const { x = 90, y = 80, w = 380, h = 280 } = o;
	return {
		bars: chart(x, y, w, h, CATS, [values], {
			max: Math.max(1, ...values),
			marks: values.map((v, i) => (i === 9 ? fmt(v) : '')),
			tones: [R > 1 ? 'accent' : R < 1 ? 'result' : 'given'],
			yLabel: 'new cases'
		}),
		genL: text(x + w / 2, y + h + 44, 'generation', { size: 15, tone: 'muted', bold: false })
	};
}

function dial(R: number): Entities {
	const word = R > 1.0001 ? 'growing' : R < 0.9999 ? 'fading' : 'steady';
	return {
		word: text(640, 170, word, {
			size: 30,
			tone: word === 'growing' ? 'error' : word === 'fading' ? 'result' : 'given'
		}),
		tot: text(640, 230, `total ≈ ${fmt(sum10(R))}`, { size: 22, tone: 'ink' }),
		totL: text(640, 265, 'after 10 generations', { size: 15, tone: 'muted', bold: false })
	};
}

const NL = { x: 60, width: 380, min: 0, max: 10 };
const RUNNING = [
	1, 1.9, 2.71, 3.439, 4.0951, 4.68559, 5.217031, 5.6953279, 6.12579511, 6.513215599
];

function creep(): Entities {
	const out: Entities = {
		nl: numberLine({ ...NL, y: 250, step: 1 }),
		ten: segment(at(NL, 10), 160, at(NL, 10), 250, { tone: 'result', width: 3, dashed: true }),
		tenL: text(at(NL, 10), 140, '10', { size: 20, tone: 'result' }),
		runL: text(250, 330, 'running total after each generation', {
			size: 15,
			tone: 'muted',
			bold: false
		})
	};
	RUNNING.forEach((v, i) => {
		out[`r${i}`] = dot(at(NL, v), 250 - 10 - (i % 2) * 22, { r: 7, tone: 'accent' });
	});
	return out;
}

const SUM2 = [
	'$S = 1 + 2 + 4 + \\dots + 512$',
	'$2S = 2 + 4 + \\dots + 512 + 1024$',
	'$2S - S = 1024 - 1$',
	'$S = 1023$'
];

const SUM09 = [
	'$S = 1 + 0.9 + 0.81 + \\dots$',
	'$0.9S = 0.9 + 0.81 + \\dots$',
	'$S - 0.9S = 1$',
	'$0.1S = 1$',
	'$S = 1 \\div 0.1 = 10$'
];

const study: CaseStudyInput = {
	category: 'health',
	uses: ['geometric-progressions', 'infinite-geometric-series'],
	lesson: {
		id: 'outbreak-r-number',
		title: 'R: why 2 vs 0.9 changes everything',
		summary:
			'One number decides whether an outbreak grows or fades away. A geometric series shows why.',
		level: 'advanced',
		minutes: 6,
		version: 1,
		metrics: [
			{ key: 'R', label: 'R' },
			{ key: 'gen', label: 'Generation' },
			{ key: 'new', label: 'New cases' },
			{ key: 'total', label: 'Total' }
		],
		steps: [
			{
				short: 'One ill person',
				chapter: 'problem',
				title: 'How far does an illness spread?',
				body: [
					'A new flu-like illness reaches a town. On average, each ill person passes it to <b>2</b> others before they get better. Scientists call this number <b>R</b>, the reproduction number.',
					'Each round of passing it on is a <b>generation</b>. Generation 1 is the first ill person. How many people in total have been ill after 10 generations?'
				],
				changes: ['+ first ill person', '+ three more generations', '+ question'],
				metrics: { R: '2', gen: '10', new: '?', total: '?' },
				scene: {
					entities: {
						...spreadTree(),
						q: text(400, 400, 'after 10 generations: total = ?', { size: 22, tone: 'unknown' })
					}
				}
			},
			{
				short: 'Your guess',
				chapter: 'predict',
				title: 'Guess the total',
				body: [
					'After 4 generations, 1 + 2 + 4 + 8 = 15 people have been ill. Now keep going to generation 10.'
				],
				revealBody: [
					'<b>1,023</b> people. Generation 10 alone has 512 new cases: half of everyone so far.'
				],
				changes: ['+ running total so far'],
				metrics: { R: '2', gen: '10', new: '?', total: '?' },
				predict: {
					question: 'Total ill after 10 generations, with R = 2?',
					choices: [
						{
							text: 'About 20',
							hint: 'Each generation is double the one before, not 2 more. Generation 5 alone has 16.'
						},
						{
							text: 'About 100',
							hint: 'Keep doubling: 16, 32, 64, 128… The new cases alone pass 100 in generation 8.'
						},
						{ text: 'About 1,000', correct: true },
						{
							text: 'About 1,000,000',
							hint: 'That needs about 20 generations of doubling, not 10.'
						}
					]
				},
				scene: {
					entities: {
						...spreadTree(),
						sofar: text(400, 362, 'so far: 1 + 2 + 4 + 8 = 15', { size: 18, tone: 'given' }),
						q: text(400, 405, 'after 10 generations: total = ?', { size: 22, tone: 'unknown' })
					}
				},
				live: ({ revealed }) =>
					revealed
						? {
								scene: {
									entities: {
										...spreadTree(),
										sofar: text(400, 362, 'so far: 1 + 2 + 4 + 8 = 15', {
											size: 18,
											tone: 'given'
										}),
										q: text(400, 405, 'after 10 generations: total = 1,023', {
											size: 22,
											tone: 'result'
										})
									}
								},
								metrics: { R: '2', gen: '10', new: '512', total: '1,023' }
							}
						: {}
			},
			{
				short: 'Add it up',
				chapter: 'derive',
				title: 'A geometric series',
				body: [
					'The new cases 1, 2, 4, 8, … form a <b>geometric progression</b>: each term is the one before times R. Adding up its terms gives a geometric series.',
					'Double the whole sum, $S$, and line it up under the first. Almost every term appears in both, so $2S − S = 1024 − 1$. That gives $S = 2^{10} − 1 = 1023$.'
				],
				callout: {
					kind: 'insight',
					text: 'With R = 2, the newest generation is always about as big as all the earlier ones put together.'
				},
				changes: ['− tree', '+ bar chart of new cases', '+ panel'],
				metrics: { R: '2', gen: '10', new: '512', total: '1,023' },
				scene: {
					entities: {
						...bars(2),
						calc: panel(495, 90, 285, SUM2, { highlight: 3 })
					}
				}
			},
			{
				short: 'Change R',
				chapter: 'explore',
				title: 'Turn the R dial',
				body: [
					'Drag R and watch the 10 generations. Above 1, each generation is bigger than the last and the bars shoot up. Below 1, each generation is smaller and the outbreak fades.',
					'At R = 1 exactly, every generation has 1 new case: 10 in total.'
				],
				callout: {
					kind: 'warn',
					text: 'R = 1.1 and R = 0.9 look almost the same. They are not. Above 1 the cases keep growing with no end; below 1 they shrink away.'
				},
				changes: ['~ bars follow R', '+ growing or fading label'],
				metrics: { R: '2', gen: '10', new: '512', total: '1,023' },
				scene: { entities: { ...bars(2), ...dial(2) } },
				interact: {
					kind: 'slider',
					controls: [{ key: 'R', label: 'R', min: 0.5, max: 2.5, step: 0.1, value: 2 }]
				},
				live: (vars) => {
					const R = Math.round(Number(vars.R) * 10) / 10;
					return {
						scene: { entities: { ...bars(R), ...dial(R) } },
						metrics: { R: String(R), gen: '10', new: fmt(R ** 9), total: fmt(sum10(R)) }
					};
				}
			},
			{
				short: 'R = 0.9',
				chapter: 'predict',
				title: 'What if R is 0.9?',
				body: [
					'Now each ill person passes it to 0.9 others on average. That sounds odd, but it is an average: 10 ill people pass it to about 9 others.',
					'If the illness kept going forever, how many people would be ill in total?'
				],
				revealBody: ['About <b>10</b> people in total, and never more. The outbreak fades out.'],
				changes: ['~ bars for R = 0.9', '+ endless sum'],
				metrics: { R: '0.9', gen: 'all', new: '?', total: '?' },
				predict: {
					question: 'Total ill, forever, with R = 0.9?',
					choices: [
						{
							text: 'It keeps growing without end',
							hint: 'Each generation is smaller than the one before. The new cases shrink towards 0.'
						},
						{ text: 'About 10', correct: true },
						{
							text: 'About 1.9 (1 + 0.9)',
							hint: 'Generation 3 still adds 0.81, generation 4 adds 0.729… Keep adding.'
						},
						{ text: 'About 100', hint: 'Even after 10 generations the total is only about 6.5.' }
					]
				},
				scene: {
					entities: {
						...bars(0.9),
						sum: text(620, 200, '$1 + 0.9 + 0.81 + 0.729 + \\dots = ?$', {
							size: 18,
							tone: 'unknown',
							w: 300
						})
					}
				},
				live: ({ revealed }) =>
					revealed
						? {
								scene: {
									entities: {
										...bars(0.9),
										sum: text(620, 200, '$1 + 0.9 + 0.81 + 0.729 + \\dots = 10$', {
											size: 18,
											tone: 'result',
											w: 300
										})
									}
								},
								metrics: { R: '0.9', gen: 'all', new: '→ 0', total: '10' }
							}
						: {}
			},
			{
				short: 'Why 10?',
				chapter: 'derive',
				title: 'An endless sum with an end',
				body: [
					'Use the same trick. Multiply the sum by 0.9 and subtract. Every term after the first cancels, so $S − 0.9S = 1$.',
					'That gives $0.1S = 1$, so $S = 10$. In general the total is $1 \\div (1 − R)$, as long as R is less than 1. The running total creeps closer and closer to 10 but never passes it.'
				],
				callout: {
					kind: 'insight',
					text: 'This is why hand-washing, vaccines and staying home when ill matter. Each one lowers R a little, and once R is below 1, an outbreak fades.'
				},
				changes: ['− chart', '+ running totals on a number line', '+ panel'],
				metrics: { R: '0.9', gen: 'all', new: '→ 0', total: '10' },
				scene: {
					entities: {
						...creep(),
						calc: panel(480, 80, 290, SUM09, { highlight: 4 })
					}
				}
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>R is how many people each ill person passes an illness to, on average.</li><li>New cases form a geometric progression: each generation is R times the last.</li><li>R = 2: 10 generations give $2^{10} − 1 = 1023$ cases, and it keeps growing.</li><li>R = 0.9: the total never passes $1 \\div (1 − 0.9) = 10$.</li><li>Maths used: geometric progressions and infinite geometric series.</li></ul>'
				],
				callout: {
					kind: 'insight',
					text: 'Real R values change as people act. Bringing R below 1 is what turns a growing outbreak into a fading one.'
				},
				changes: ['+ both outbreaks side by side'],
				metrics: { R: '2 vs 0.9', gen: '10 vs all', new: '512 vs → 0', total: '1,023 vs 10' },
				scene: {
					entities: {
						bars: chart(70, 90, 300, 250, CATS, [gens(2)], {
							max: 512,
							marks: gens(2).map((v, i) => (i === 9 ? '512' : '')),
							tones: ['accent']
						}),
						bars2: chart(450, 90, 300, 250, CATS, [gens(0.9)], {
							max: 1,
							tones: ['result']
						}),
						t1: text(220, 405, 'R = 2: total 1,023', { size: 20, tone: 'accent' }),
						t2: text(600, 405, 'R = 0.9: total → 10', { size: 20, tone: 'result' })
					}
				}
			}
		]
	}
};

export default study;
