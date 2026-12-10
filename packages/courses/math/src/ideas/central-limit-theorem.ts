import type { Entity } from '@dfs/engine';
import {
	axes,
	chart,
	galton,
	group,
	histogram,
	panel,
	plot,
	segment,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Big idea: the central limit theorem.
 * Every histogram is exact (no simulation): the chances of each total of n
 * dice come from adding the faces' chances one die at a time (convolution).
 * Heights are drawn as density (chance ÷ bar width), rescaled to fill the
 * frame, so the shapes compare fairly as n changes.
 */

type Entities = Record<string, Entity>;

const FAIR = [1, 1, 1, 1, 1, 1].map((w) => w / 6);
/** A lopsided spinner with faces 1–6: lands on 1 half the time. */
const LOPSIDED = [0.5, 0.2, 0.1, 0.08, 0.07, 0.05];

/** Chances of each total n…6n when n independent copies are added. */
function totals(weights: number[], n: number): number[] {
	let dist = [1];
	for (let k = 0; k < n; k++) {
		const next = new Array<number>(dist.length + 5).fill(0);
		dist.forEach((p, i) => weights.forEach((w, f) => (next[i + f]! += p * w)));
		dist = next;
	}
	return dist; // index i ↔ total n + i
}

const meanOf = (w: number[]) => w.reduce((a, p, f) => a + p * (f + 1), 0);
const sdOf = (w: number[]) => {
	const m = meanOf(w);
	return Math.sqrt(w.reduce((a, p, f) => a + p * (f + 1 - m) ** 2, 0));
};

/** Histogram of the average of n, its axes and (optionally) the matching bell curve. */
function averages(
	weights: number[],
	n: number,
	f0: { x: number; y: number; w: number; h: number },
	o: { bell?: boolean; prefix?: string; tone?: 'blue' | 'given' | 'teal' | 'accent' } = {}
): Entities {
	const p = o.prefix ?? '';
	const dist = totals(weights, n);
	const edges = [...dist.map((_, i) => (n + i - 0.5) / n), (6 * n + 0.5) / n];
	const heights = dist.map((q) => q * n);
	const mu = meanOf(weights);
	const s = sdOf(weights) / Math.sqrt(n);
	const peak = 1 / (s * Math.sqrt(2 * Math.PI));
	const top = Math.max(...heights, o.bell ? peak : 0) * 1.12;
	const F: Frame = { ...f0, xmin: 0.5, xmax: 6.5, ymin: 0, ymax: top };
	const out: Entities = {
		[`${p}ax`]: axes(F, { xstep: 1, ystep: top * 2, grid: false }),
		[`${p}hist`]: histogram(F, edges, heights, { tone: o.tone ?? 'blue' })
	};
	if (o.bell) {
		const pts: number[] = [];
		for (let i = 0; i <= 160; i++) {
			const x = 0.5 + (6 * i) / 160;
			pts.push(x, peak * Math.exp(-((x - mu) ** 2) / (2 * s * s)));
		}
		out[`${p}bell`] = plot(F, pts, { tone: 'accent', width: 3, dashed: true });
	}
	return out;
}

/** A "common idea" label: a dashed box with words in it. */
const tag = (x: number, y: number, words: string, w = 190): Entities => ({
	tagBox: group(x, y, w, 40, { style: 'box', tone: 'unknown', dashed: true }),
	tagText: text(x, y, words, { size: 16, tone: 'unknown' })
});

const H = { x: 60, y: 90, w: 450, h: 240 };

const fmt = (v: number) => (Math.round(v * 100) / 100).toFixed(2);

function diceStep(n: number): Entities {
	return {
		...averages(FAIR, n, H, { bell: true }),
		xl: text(285, 380, 'average of the dice', { size: 16, tone: 'muted' }),
		info: panel(545, 100, 225, [
			`dice averaged: ${n}`,
			'middle: 3.5',
			`spread: ± ${fmt(sdOf(FAIR) / Math.sqrt(n))}`
		]),
		key1: segment(555, 260, 595, 260, { tone: 'accent', width: 3, dashed: true }),
		key1l: text(605, 260, 'perfect bell', { size: 15, tone: 'accent', anchor: 'start' })
	};
}

function spinnerStep(n: number): Entities {
	return {
		...averages(LOPSIDED, n, H, { bell: true, tone: 'teal' }),
		xl: text(285, 380, 'average of the spins', { size: 16, tone: 'muted' }),
		info: panel(545, 100, 225, [
			`spins averaged: ${n}`,
			`middle: ${fmt(meanOf(LOPSIDED))}`,
			`spread: ± ${fmt(sdOf(LOPSIDED) / Math.sqrt(n))}`
		]),
		key1: segment(555, 260, 595, 260, { tone: 'accent', width: 3, dashed: true }),
		key1l: text(605, 260, 'perfect bell', { size: 15, tone: 'accent', anchor: 'start' })
	};
}

const DICE_SNAPS = [1, 2, 3, 5, 10];
const SPIN_SNAPS = [1, 2, 5, 10, 30];
const snap = (raw: number, snaps: number[]) =>
	snaps.reduce((a, b) => (Math.abs(b - raw) < Math.abs(a - raw) ? b : a));

/** Ways to roll each total with 1, 2 and 3 dice. */
const WAYS = [1, 2, 3].map((n) => totals(FAIR, n).map((q) => Math.round(q * 6 ** n)));
const sparse = (from: number, count: number, every: number) =>
	Array.from({ length: count }, (_, i) => ((from + i) % every === 0 ? String(from + i) : ''));

/** 500 balls through a 10-row Galton board, in the proportions the board gives on average. */
const GALTON = Array.from({ length: 11 }, (_, k) => {
	let c = 1;
	for (let j = 0; j < k; j++) c = (c * (10 - j)) / (j + 1);
	return Math.round((500 * c) / 1024);
});

/** An illustrative right-skewed income shape (not real data). */
const INCOME = [4, 16, 21, 18, 13, 9, 6, 4, 3, 2, 1.5, 1.1, 0.8, 0.6, 0.4, 0.3];
const IF: Frame = { x: 60, y: 110, w: 440, h: 220, xmin: 0, xmax: 16, ymin: 0, ymax: 24 };
const INC_TOTAL = INCOME.reduce((a, b) => a + b, 0);
const INC_MEAN = INCOME.reduce((a, h, i) => a + (i + 0.5) * h, 0) / INC_TOTAL;
const INC_MEDIAN = (() => {
	let c = 0;
	for (let i = 0; i < INCOME.length; i++) {
		if (c + INCOME[i]! >= INC_TOTAL / 2) return i + (INC_TOTAL / 2 - c) / INCOME[i]!;
		c += INCOME[i]!;
	}
	return 0;
})();
const MED_X = IF.x + (INC_MEDIAN / 16) * IF.w;
const MEAN_X = IF.x + (INC_MEAN / 16) * IF.w;

const study: CaseStudyInput = {
	category: 'ideas',
	uses: ['probability-basics', 'mean-median-mode', 'standard-deviation', 'normal-distribution'],
	lesson: {
		id: 'central-limit-theorem',
		title: 'The central limit theorem: why averages make bells',
		summary:
			'Not everything in nature is bell-shaped. But average enough random things and a bell appears, whatever they looked like to begin with.',
		level: 'advanced',
		minutes: 7,
		requires: [],
		version: 1,
		goals: [
			{ text: 'Say what the central limit theorem actually claims', step: 2 },
			{ text: 'Watch averages of dice and of a lopsided spinner turn into a bell', step: 4 },
			{ text: 'Explain why middle totals have the most ways to happen', step: 5 },
			{ text: 'Spot quantities that are not bell-shaped, like incomes', step: 7 }
		],
		metrics: [
			{ key: 'n', label: 'Averaged' },
			{ key: 'spread', label: 'Typical spread' }
		],
		steps: [
			{
				short: 'Bells everywhere?',
				chapter: 'problem',
				title: 'Is everything bell-shaped?',
				body: [
					'You have probably seen the <b>bell curve</b>: most values near the middle, fewer and fewer further out. It is often called the normal distribution.',
					'A common belief is that almost everything in nature follows it: heights, exam marks, incomes, the size of cities. Is that what the famous <b>central limit theorem</b> says?'
				],
				changes: ['+ bell curve', '+ "common idea" label'],
				metrics: { n: '—', spread: '—' },
				scene: {
					entities: {
						...averages(FAIR, 10, H, { bell: true }),
						...tag(650, 60, 'common idea', 200),
						q1: text(650, 130, 'heights?', { size: 18, tone: 'ink' }),
						q2: text(650, 180, 'exam marks?', { size: 18, tone: 'ink' }),
						q3: text(650, 230, 'incomes?', { size: 18, tone: 'ink' }),
						q4: text(650, 280, 'everything?', { size: 18, tone: 'unknown' })
					}
				}
			},
			{
				short: 'Averages make bells',
				chapter: 'insight',
				title: 'What it actually says',
				body: [
					'<b>Add up (or average) many independent random amounts, and the result tends to follow a bell curve, whatever shape each single amount has.</b>',
					'One die is flat: each face 1 to 6 has the same chance. The average of 10 dice is already close to a bell. The bell is about <i>averages and sums</i>, not about every single measurement.'
				],
				callout: {
					kind: 'insight',
					text: '"Independent" means one result does not affect another, like separate rolls of a die.'
				},
				changes: ['~ one die on the left', '+ average of 10 dice on the right'],
				metrics: { n: '1 → 10', spread: '—' },
				scene: {
					entities: {
						...averages(FAIR, 1, { x: 50, y: 110, w: 300, h: 200 }, { prefix: 'a' }),
						...averages(FAIR, 10, { x: 450, y: 110, w: 300, h: 200 }, { prefix: 'b' }),
						la: text(200, 70, 'one die', { size: 18, tone: 'blue' }),
						lb: text(600, 70, 'average of 10 dice', { size: 18, tone: 'blue' }),
						arrow: segment(365, 210, 435, 210, { tone: 'accent', width: 3, arrow: 'end' }),
						foot: text(400, 385, 'flat in, bell out', { size: 20, tone: 'result' })
					}
				}
			},
			{
				short: 'Average more dice',
				chapter: 'explore',
				title: 'Average more and more dice',
				body: [
					'Roll some dice and take their average. The bars show the exact chance of every possible average. The dashed line is a perfect bell with the same middle and spread.',
					'Slide from 1 die to 10. With 2 dice you get a triangle; by 5 the bars hug the bell. Notice too that the spread shrinks: <b>averages of more dice stay closer to 3.5</b>.'
				],
				changes: ['~ number of dice averaged', '+ perfect bell for comparison'],
				metrics: { n: '2 dice', spread: '± 1.21' },
				interact: {
					kind: 'slider',
					controls: [
						{ key: 'n', label: 'Dice averaged', min: 1, max: 10, value: 2, snaps: DICE_SNAPS }
					]
				},
				scene: { entities: diceStep(2) },
				live: (vars) => {
					const n = snap(Number(vars.n), DICE_SNAPS);
					return {
						scene: { entities: diceStep(n) },
						metrics: {
							n: `${n} ${n === 1 ? 'die' : 'dice'}`,
							spread: `± ${fmt(sdOf(FAIR) / Math.sqrt(n))}`
						}
					};
				}
			},
			{
				short: 'Any shape works',
				chapter: 'explore',
				title: 'Start from a lopsided shape',
				body: [
					'Now a lopsided spinner, marked 1 to 6. It lands on 1 half the time and on 6 only 5% of the time, so one spin looks nothing like a bell.',
					'Average more spins. It takes longer than with fair dice, but by about 30 spins the average is close to a bell again. <b>The starting shape does not matter much; averaging many of them does.</b>'
				],
				changes: ['~ fair dice → lopsided spinner', '~ slider goes up to 30'],
				metrics: { n: '1 spin', spread: `± ${fmt(sdOf(LOPSIDED))}` },
				interact: {
					kind: 'slider',
					controls: [
						{ key: 'n', label: 'Spins averaged', min: 1, max: 30, value: 1, snaps: SPIN_SNAPS }
					]
				},
				scene: { entities: spinnerStep(1) },
				live: (vars) => {
					const n = snap(Number(vars.n), SPIN_SNAPS);
					return {
						scene: { entities: spinnerStep(n) },
						metrics: {
							n: `${n} ${n === 1 ? 'spin' : 'spins'}`,
							spread: `± ${fmt(sdOf(LOPSIDED) / Math.sqrt(n))}`
						}
					};
				}
			},
			{
				short: 'Why the middle wins',
				chapter: 'derive',
				title: 'Why the middle wins',
				body: [
					'Count the ways. With one die, every total has 1 way. With two dice there are $6 \\times 6 = 36$ outcomes: a total of 2 needs 1 + 1 (1 way), but 7 can be 1 + 6, 2 + 5, 3 + 4, 4 + 3, 5 + 2 or 6 + 1 (<b>6 ways</b>).',
					'Extreme totals need every die to be extreme together, which is rare. Middle totals can be made in many ways, as highs and lows cancel out. Each extra die rounds the hump a little more.'
				],
				changes: ['− histogram', '+ ways to make each total, for 1, 2 and 3 dice'],
				metrics: { n: '1, 2, 3 dice', spread: '—' },
				scene: {
					entities: {
						w1: chart(40, 150, 200, 180, sparse(1, 6, 1), [WAYS[0]!], {
							max: 1.2,
							gap: 0.15
						}),
						w2: chart(290, 150, 220, 180, sparse(2, 11, 2), [WAYS[1]!], {
							max: 6.6,
							gap: 0.1,
							highlight: [5]
						}),
						w3: chart(560, 150, 220, 180, sparse(3, 16, 3), [WAYS[2]!], {
							max: 30,
							gap: 0.05
						}),
						t1: text(140, 80, '1 die: 6 outcomes', { size: 16, tone: 'blue' }),
						t2: text(400, 80, '2 dice: 36 outcomes', { size: 16, tone: 'blue' }),
						t3: text(670, 80, '3 dice: 216 outcomes', { size: 16, tone: 'blue' }),
						hi: text(400, 115, '7: six ways', { size: 16, tone: 'result' }),
						foot: text(400, 400, 'ways to make each total', { size: 18, tone: 'muted' })
					}
				}
			},
			{
				short: 'Where you meet it',
				chapter: 'explore',
				title: 'Where you meet it',
				body: [
					'In a Galton board, each ball bounces left or right at every row of pegs. Where it lands is the <b>sum</b> of 10 small random steps, so the pile forms a bell.',
					'The same idea is why the errors in careful repeated measurements often look like a bell, and why polls work: the share of "yes" in a random sample of 1,000 people is an average, and it usually lands within about $\\pm 3\\%$ of the true share.'
				],
				callout: {
					kind: 'tip',
					text: 'Adult height within one group is roughly bell-shaped too. A common explanation is that it adds up the small effects of many genes and many life factors.'
				},
				changes: ['− charts', '+ Galton board with 500 balls'],
				metrics: { n: '10 bounces', spread: '—' },
				scene: {
					entities: {
						board: galton(70, 40, 380, 370, 10, { counts: GALTON }),
						r1: text(500, 110, 'each ball: 10 bounces', { size: 18, tone: 'ink', anchor: 'start' }),
						r2: text(500, 160, 'left or right, 50 : 50', {
							size: 18,
							tone: 'ink',
							anchor: 'start'
						}),
						r3: text(500, 210, 'landing spot = a sum', {
							size: 18,
							tone: 'result',
							anchor: 'start'
						}),
						r4: text(500, 300, 'polls of 1,000: about ± 3%', {
							size: 18,
							tone: 'blue',
							anchor: 'start'
						})
					}
				}
			},
			{
				short: 'Not everything',
				chapter: 'insight',
				title: 'What it does NOT say',
				body: [
					'It does not say that single measurements are bell-shaped. Incomes are a famous example: in most countries a long tail of very high incomes pulls the <b>mean above the median</b>. The picture shows that kind of shape (an illustration, not real data).',
					'The theorem is about averages and sums of many <i>independent</i> amounts, none of which dominates and each with a limited spread. If one huge factor matters most, or the amounts push each other the same way, there may be no bell at all.'
				],
				callout: {
					kind: 'warn',
					text: 'Two myths: "everything in nature is normal" (it is not: incomes, city sizes and earthquake sizes are strongly skewed) and "30 is always enough" (for lopsided starting shapes you may need many more).'
				},
				changes: ['− Galton board', '+ a skewed, income-like histogram', '+ median and mean'],
				metrics: { n: '—', spread: '—' },
				scene: {
					entities: {
						inc: histogram(IF, INCOME.map((_, i) => i).concat(16), INCOME, { tone: 'given' }),
						incAx: axes(IF, { xstep: 100, ystep: 100, grid: false }),
						med: segment(MED_X, IF.y - 10, MED_X, IF.y + IF.h, {
							tone: 'blue',
							width: 3,
							dashed: true
						}),
						medL: text(MED_X - 4, IF.y - 26, 'median', { size: 15, tone: 'blue', anchor: 'end' }),
						mean: segment(MEAN_X, IF.y - 10, MEAN_X, IF.y + IF.h, {
							tone: 'error',
							width: 3,
							dashed: true
						}),
						meanL: text(MEAN_X + 4, IF.y - 26, 'mean', {
							size: 15,
							tone: 'error',
							anchor: 'start'
						}),
						incL: text(280, 370, 'income → (long tail to the right)', { size: 16, tone: 'muted' }),
						s1: text(640, 140, 'single incomes:', { size: 17, tone: 'ink' }),
						s2: text(640, 170, 'skewed, not a bell', { size: 17, tone: 'error' }),
						s3: text(640, 250, 'averages of many:', { size: 17, tone: 'ink' }),
						s4: text(640, 280, 'tend to a bell', { size: 17, tone: 'result' })
					}
				}
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>The central limit theorem is about <b>sums and averages</b> of many independent random amounts.</li><li>Those tend to a bell curve whatever the shape of each amount (as long as each has a limited spread).</li><li>Middle totals win because they can be made in the most ways; averages also spread less as you add more.</li><li>Single measurements, like incomes, can be very skewed.</li></ul>'
				],
				callout: {
					kind: 'next',
					text: 'See it from the start in "The Galton board and the bell curve".'
				},
				changes: ['+ summary'],
				metrics: { n: '10 dice', spread: `± ${fmt(sdOf(FAIR) / Math.sqrt(10))}` },
				scene: { entities: diceStep(10) }
			}
		],
		quiz: [
			{
				kind: 'choice',
				question: 'What does the central limit theorem say?',
				choices: [
					{ text: 'Almost every quantity in nature is bell-shaped' },
					{
						text: 'Sums or averages of many independent random amounts tend to a bell shape',
						correct: true
					},
					{ text: 'Any 30 measurements will always form a perfect bell' }
				],
				explain:
					'It is about sums and averages of many independent amounts, not about each single quantity.'
			},
			{
				kind: 'choice',
				question:
					'Single household incomes in a country have a long tail of very high values. What can you expect?',
				choices: [
					{ text: 'They form a bell, by the central limit theorem' },
					{ text: 'The mean and the median are equal' },
					{ text: 'The mean is pulled above the median', correct: true }
				],
				explain:
					'Single incomes are skewed; the theorem says nothing about them being bell-shaped, and a long right tail drags the mean up.'
			},
			{
				kind: 'choice',
				question:
					'You average 4 rolls of a fair die instead of 1. What happens to the typical spread around 3.5?',
				choices: [
					{ text: 'It halves', correct: true },
					{ text: 'It quarters' },
					{ text: 'It stays the same' },
					{ text: 'It doubles' }
				],
				explain:
					'The spread of an average shrinks with the square root of how many you average: $\\sqrt{4} = 2$, so it halves.'
			}
		]
	}
};

export default study;
