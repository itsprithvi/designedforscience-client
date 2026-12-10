import type { Entity } from '@dfs/engine';
import {
	axes,
	counter,
	grid,
	group,
	panel,
	plot,
	point,
	segment,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Big idea: exponential growth (doubling beats adding).
 * All big numbers are exact (BigInt for the chessboard). The pond is a
 * 64-cell grid (8 × 8) that is full on day 30, so day d covers 2^(d − 24) cells.
 */

type Entities = Record<string, Entity>;

const commas = (v: bigint | number) => BigInt(v).toLocaleString('en-US');

/** A "common idea" label: a dashed box with words in it. */
const tag = (x: number, y: number, words: string, w = 190): Entities => ({
	tagBox: group(x, y, w, 40, { style: 'box', tone: 'unknown', dashed: true }),
	tagText: text(x, y, words, { size: 16, tone: 'unknown' })
});

/* ── Adding vs doubling ── */

/** First day on which doubling from 1 beats starting at 1 and adding a each day. */
const crossDay = (a: number) => {
	let n = 1;
	while (2 ** n <= 1 + a * n) n++;
	return n;
};
const ADDS = [1, 10, 100, 1000, 10000];
const snapTo = (raw: number, snaps: number[]) =>
	snaps.reduce((s, b) => (Math.abs(b - raw) < Math.abs(s - raw) ? b : s));

function race(a: number): Entities {
	const c = crossDay(a);
	const days = c + 2;
	const top = 2 ** days * 1.1;
	const F: Frame = { x: 70, y: 80, w: 390, h: 260, xmin: 0, xmax: days, ymin: 0, ymax: top };
	const dbl: number[] = [];
	const add: number[] = [];
	for (let d = 0; d <= days; d++) {
		dbl.push(d, 2 ** d);
		add.push(d, 1 + a * d);
	}
	return {
		rAx: axes(F, { xstep: days > 12 ? 4 : 2, ystep: top * 2, grid: false }),
		rXl: text(F.x + F.w / 2, F.y + F.h + 45, 'days', { size: 15, tone: 'muted' }),
		rAdd: plot(F, add, { tone: 'blue', width: 3, dots: add }),
		rDbl: plot(F, dbl, { tone: 'error', width: 3, dots: dbl }),
		rCross: segment(F.x + (c / days) * F.w, F.y, F.x + (c / days) * F.w, F.y + F.h, {
			tone: 'muted',
			width: 2,
			dashed: true
		}),
		rCrossL: text(F.x + (c / days) * F.w, F.y - 20, `day ${c}`, { size: 16, tone: 'result' }),
		rk1: segment(530, 110, 570, 110, { tone: 'blue', width: 3 }),
		rk1l: text(580, 110, `add ${commas(a)} a day`, { size: 16, tone: 'blue', anchor: 'start' }),
		rk2: segment(530, 150, 570, 150, { tone: 'error', width: 3 }),
		rk2l: text(580, 150, 'double every day', { size: 16, tone: 'error', anchor: 'start' }),
		rPanel: panel(500, 200, 275, [
			'after 30 days:',
			`adding: ${commas(1 + 30 * a)}`,
			`doubling: ${commas(2 ** 30)}`
		])
	};
}

/* ── Rice on a chessboard ── */

const GRAIN_MG = 25;
function massOf(grains: bigint): string {
	const grams = Number(grains) * (GRAIN_MG / 1000);
	const t = grams / 1e6;
	if (t >= 1e9) return `≈ ${Math.round(t / 1e9)} billion tonnes`;
	if (t >= 1e6) return `≈ ${Math.round(t / 1e6)} million tonnes`;
	if (t >= 1e3) return `≈ ${Math.round(t / 1e3)} thousand tonnes`;
	if (t >= 1) return `≈ ${Math.round(t)} tonnes`;
	if (grams >= 1000) return `≈ ${Math.round(grams / 1000)} kg`;
	if (grams >= 1) return `≈ ${Math.round(grams)} g`;
	return `≈ ${Math.round(grams * 1000)} mg`;
}

function board(k: number): Entities {
	const onSquare = 2n ** BigInt(k - 1);
	const total = 2n ** BigInt(k) - 1n;
	return {
		cb: grid(60, 70, 8, 8, { cell: 36, shaded: k, tone: 'given' }),
		cbL: text(204, 385, `squares 1 to ${k} filled`, { size: 16, tone: 'muted' }),
		cbP: panel(380, 80, 390, [
			`on square $${k}$: $2^{${k - 1}}$ grains`,
			`= ${commas(onSquare)}`,
			`total so far: $2^{${k}} - 1$`,
			`= ${commas(total)}`
		]),
		cbM: text(575, 330, `weight of the total: ${massOf(total)}`, { size: 17, tone: 'result' }),
		cbM2: text(575, 365, '(at about 25 mg a grain)', { size: 15, tone: 'muted' })
	};
}

/* ── The pond ── */

function pond(day: number, o: { x?: number; label?: boolean } = {}): Entities {
	const cells = 2 ** (day - 24);
	const x = o.x ?? 80;
	const out: Entities = {
		pond: grid(x, 90, 8, 8, { cell: 34, shaded: cells, tone: 'teal' }),
		pondL: text(x + 136, 395, `day ${day}: ${pctOf(cells)} covered`, {
			size: 18,
			tone: day === 30 ? 'result' : 'ink'
		})
	};
	return out;
}
const pctOf = (cells: number) => {
	const p = (100 * cells) / 64;
	return p >= 10 ? `${Math.round(p)}%` : `${Math.round(p * 10) / 10}%`;
};

/* ── Bacteria: doubling vs reality ── */

const BF: Frame = { x: 80, y: 80, w: 400, h: 260, xmin: 0, xmax: 12, ymin: 0, ymax: 1.2 };
const expPts = (() => {
	const out: number[] = [];
	for (let i = 0; i <= 120; i++) {
		const t = (12 * i) / 120;
		const y = 0.01 * 2 ** (t / 1.2);
		if (y > 1.18) break;
		out.push(t, y);
	}
	return out;
})();
const sPts = (() => {
	const out: number[] = [];
	for (let i = 0; i <= 120; i++) {
		const t = (12 * i) / 120;
		out.push(t, 1 / (1 + 99 * 2 ** (-t / 1.2)));
	}
	return out;
})();

/* ── Slow exponential: 1% a year vs adding 1 a year ── */

const SF: Frame = { x: 80, y: 80, w: 400, h: 260, xmin: 0, xmax: 100, ymin: 0, ymax: 320 };
const slowExp = Array.from({ length: 101 }, (_, t) => [t, 100 * 1.01 ** t]).flat();
const slowAdd = [0, 100, 100, 300];

const study: CaseStudyInput = {
	category: 'ideas',
	uses: ['exponents', 'simple-and-compound-interest', 'exponential-and-log-graphs'],
	lesson: {
		id: 'exponential-growth',
		title: 'Exponential growth: why doubling beats everything',
		summary:
			'A pond is full of lilies on day 30. When was it half full? Not day 15. Doubling outruns any steady adding, and our instincts keep missing it.',
		level: 'intermediate',
		minutes: 7,
		requires: [],
		version: 1,
		goals: [
			{ text: 'Say what exponential growth is: multiplying by the same factor each step', step: 2 },
			{ text: 'See doubling overtake adding, however big the adding', step: 3 },
			{ text: 'Work out the rice on a chessboard: 2⁶⁴ − 1 grains', step: 5 },
			{ text: 'Know that real growth cannot stay exponential forever', step: 7 }
		],
		metrics: [
			{ key: 'grow', label: 'Growth' },
			{ key: 'val', label: 'Amount' }
		],
		steps: [
			{
				short: 'The lily pond',
				chapter: 'problem',
				title: 'When is the pond half full?',
				body: [
					'Lily pads cover a pond. Every day the covered area <b>doubles</b>. On day 30 the pond is completely covered.',
					'On which day was it half covered? Many people answer "day 15", picturing doubling as fast but steady growth, like adding the same amount each day.'
				],
				changes: ['+ pond on day 30', '+ "common idea" label'],
				metrics: { grow: '× 2 a day', val: 'full on day 30' },
				scene: {
					entities: {
						...pond(30),
						...tag(600, 130, 'common idea'),
						guess: text(600, 200, 'half full on day 15?', { size: 20, tone: 'unknown' }),
						rule: text(600, 290, 'covered area doubles daily', { size: 17, tone: 'ink' })
					}
				}
			},
			{
				short: 'Multiply, not add',
				chapter: 'insight',
				title: 'What exponential growth actually is',
				body: [
					'<b>Exponential growth multiplies by the same factor in each equal step of time, so it eventually overtakes growth that adds a fixed amount, however large that amount is.</b>',
					'The answer to the pond: <b>day 29</b>. Doubling works backwards too: one day before full, it was half full.'
				],
				callout: {
					kind: 'concept',
					text: 'Adding 10 a day: 1, 11, 21, 31… (linear growth). Doubling: 1, 2, 4, 8, 16… (exponential growth). The doubling line starts slower, then shoots past.'
				},
				changes: ['− pond', '+ adding 10 a day vs doubling'],
				metrics: { grow: '+10 vs × 2', val: 'overtakes on day 6' },
				scene: { entities: race(10) }
			},
			{
				short: 'Add more?',
				chapter: 'explore',
				title: 'Can adding ever win?',
				body: [
					'Make the daily adding as big as you like: 1, 10, 100, even 10,000 a day. Doubling starts from just 1.',
					'Doubling always catches up. Making the adding <b>10 times bigger</b> only buys about 4 more days, because $2^{3.3} \\approx 10$. After 30 days, doubling reaches more than a billion.'
				],
				changes: ['~ amount added each day', '~ the day doubling takes the lead'],
				metrics: { grow: '+10 vs × 2', val: 'overtakes on day 6' },
				interact: {
					kind: 'slider',
					controls: [
						{ key: 'add', label: 'Added each day', min: 1, max: 10000, value: 10, snaps: ADDS }
					]
				},
				scene: { entities: race(10) },
				live: (vars) => {
					const a = snapTo(Number(vars.add), ADDS);
					return {
						scene: { entities: race(a) },
						metrics: { grow: `+${commas(a)} vs × 2`, val: `overtakes on day ${crossDay(a)}` }
					};
				}
			},
			{
				short: 'Rice on a chessboard',
				chapter: 'explore',
				title: 'Rice on a chessboard',
				body: [
					'An old story: a wise man asks a king for 1 grain of rice on the first square of a chessboard, 2 on the second, 4 on the third, doubling on each of the 64 squares.',
					"Move along the board. The first row is about a spoonful. By the last square the total is about <b>18 billion billion grains</b>: hundreds of years of the whole world's rice harvest."
				],
				changes: ['− graph', '+ chessboard', '+ grains on the square and in total'],
				metrics: { grow: '× 2 a square', val: '255 grains' },
				interact: {
					kind: 'slider',
					controls: [{ key: 'k', label: 'Square', min: 1, max: 64, value: 8 }]
				},
				scene: { entities: board(8) },
				live: (vars) => {
					const k = Math.max(1, Math.min(64, Math.round(Number(vars.k))));
					return {
						scene: { entities: board(k) },
						metrics: {
							grow: '× 2 a square',
							val: `${commas(2n ** BigInt(k) - 1n)} grains`
						}
					};
				}
			},
			{
				short: 'Why 2⁶⁴ − 1',
				chapter: 'derive',
				title: 'Why the total is 2⁶⁴ − 1',
				body: [
					'Look at the first squares: 1, 2, 4, 8. Each square holds <b>one more grain than all the squares before it put together</b>: $1 + 2 + 4 = 7$, one less than 8.',
					'So the first $k$ squares hold $2^k - 1$ grains in total. For the whole board: $2^{64} - 1 = 18{,}446{,}744{,}073{,}709{,}551{,}615$ grains.'
				],
				changes: ['− chessboard', '+ grains on squares 1 to 4', '+ running totals'],
				metrics: { grow: '× 2 a square', val: '15 grains' },
				scene: {
					entities: {
						...[1, 2, 4, 8].reduce<Entities>((acc, n, row) => {
							const y = 110 + row * 70;
							acc[`sq${row}`] = text(70, y, `square ${row + 1}`, {
								size: 16,
								tone: 'muted',
								anchor: 'start'
							});
							for (let j = 0; j < n; j++)
								acc[`g${row}_${j}`] = counter(190 + j * 26, y, { r: 9, tone: 'given' });
							return acc;
						}, {}),
						sums: panel(
							450,
							80,
							320,
							[
								'$1 = 2 - 1$',
								'$1 + 2 = 4 - 1$',
								'$1 + 2 + 4 = 8 - 1$',
								'$1 + 2 + 4 + 8 = 16 - 1$',
								'all 64: $2^{64} - 1$'
							],
							{ highlight: 4 }
						)
					}
				}
			},
			{
				short: 'The day before',
				chapter: 'explore',
				title: 'The pond, the day before',
				body: [
					'Back to the pond. Slide through the last week. On day 24 one small patch is covered; on day 25, about 3%. Most of the week the pond looks almost empty.',
					'Then it goes from half covered on day 29 to full on day 30. <b>With doubling, most of the change happens at the very end</b>, which is why it so often catches people by surprise.'
				],
				changes: ['− rice', '+ pond', '~ day slider'],
				metrics: { grow: '× 2 a day', val: `${pctOf(2)} covered` },
				interact: {
					kind: 'slider',
					controls: [{ key: 'day', label: 'Day', min: 24, max: 30, value: 25 }]
				},
				scene: {
					entities: {
						...pond(25),
						note: text(600, 160, 'the pond looks', { size: 18, tone: 'ink' }),
						note2: text(600, 195, 'almost empty…', { size: 18, tone: 'ink' })
					}
				},
				live: (vars) => {
					const d = Math.max(24, Math.min(30, Math.round(Number(vars.day))));
					const cells = 2 ** (d - 24);
					return {
						scene: {
							entities: {
								...pond(d),
								note: text(600, 160, d >= 29 ? 'one day ago' : 'the pond looks', {
									size: 18,
									tone: 'ink'
								}),
								note2: text(600, 195, d >= 29 ? 'it was only half' : 'almost empty…', {
									size: 18,
									tone: d >= 29 ? 'result' : 'ink'
								})
							}
						},
						metrics: { grow: '× 2 a day', val: `${pctOf(cells)} covered` }
					};
				}
			},
			{
				short: 'Where you meet it',
				chapter: 'explore',
				title: 'Where you meet it: bacteria',
				body: [
					'In ideal lab conditions, the gut bacterium <i>E. coli</i> can divide about every 20 minutes. That is 72 doublings a day: one cell could, on paper, become $2^{72} \\approx 4.7 \\times 10^{21}$ cells in 24 hours, weighing a few thousand tonnes.',
					'It never happens. Food and space run out, and growth slows into an <b>S-shaped curve</b>. Early on, though, the real curve and the doubling curve match closely, which is why early outbreaks and viral posts can grow so fast.'
				],
				changes: ['− pond', '+ pure doubling (dashed)', '+ real growth, which levels off'],
				metrics: { grow: '× 2 every 20 min', val: '2⁷² on paper' },
				scene: {
					entities: {
						bAx: axes(BF, { xstep: 100, ystep: 100, grid: false }),
						bXl: text(BF.x + BF.w / 2, BF.y + BF.h + 45, 'time', { size: 15, tone: 'muted' }),
						bYl: text(BF.x, BF.y - 30, 'number of bacteria', {
							size: 15,
							tone: 'muted',
							anchor: 'start'
						}),
						bExp: plot(BF, expPts, { tone: 'error', width: 3, dashed: true }),
						bS: plot(BF, sPts, { tone: 'teal', width: 3 }),
						bk1: segment(530, 140, 570, 140, { tone: 'error', width: 3, dashed: true }),
						bk1l: text(580, 140, 'doubling forever', { size: 16, tone: 'error', anchor: 'start' }),
						bk2: segment(530, 180, 570, 180, { tone: 'teal', width: 3 }),
						bk2l: text(580, 180, 'real growth', { size: 16, tone: 'teal', anchor: 'start' }),
						bLim: text(640, 260, 'food runs out:', { size: 17, tone: 'ink' }),
						bLim2: text(640, 290, 'growth levels off', { size: 17, tone: 'ink' })
					}
				}
			},
			{
				short: 'What it does not say',
				chapter: 'insight',
				title: 'What it does NOT say',
				body: [
					'"Exponential" does not mean "very fast". It means a fixed <i>percentage</i> growth in each step. Growth of 1% a year is exponential too, and doubles only about every 70 years. Starting from 100, after 100 years it is only at about 270, still behind simply adding 2 a year (300). It does overtake in the end, after about 128 years.',
					'And no real quantity grows exponentially forever: something always runs out.'
				],
				callout: {
					kind: 'warn',
					text: 'Two mix-ups: "doubling is just steady fast growth" (no: each step adds more than the one before, and each doubling adds as much as everything there was before it) and "exponential means huge" (slow exponential growth exists; what matters is the doubling time).'
				},
				changes: ['− bacteria', '+ 1% a year vs adding 2 a year, over 100 years'],
				metrics: { grow: '× 1.01 a year', val: 'doubles in ≈ 70 years' },
				scene: {
					entities: {
						wAx: axes(SF, { xstep: 20, ystep: 100, grid: false }),
						wXl: text(SF.x + SF.w / 2, SF.y + SF.h + 45, 'years', { size: 15, tone: 'muted' }),
						wAdd: plot(SF, slowAdd, { tone: 'blue', width: 3 }),
						wExp: plot(SF, slowExp, { tone: 'error', width: 3 }),
						wk1: segment(530, 140, 570, 140, { tone: 'blue', width: 3 }),
						wk1l: text(580, 140, 'add 2 a year: 300', { size: 16, tone: 'blue', anchor: 'start' }),
						wk2: segment(530, 180, 570, 180, { tone: 'error', width: 3 }),
						wk2l: text(580, 180, `grow 1% a year: ${Math.round(100 * 1.01 ** 100)}`, {
							size: 16,
							tone: 'error',
							anchor: 'start'
						}),
						wEnd: point(SF, 100, 100 * 1.01 ** 100, { tone: 'error', r: 6 }),
						wNote: text(640, 270, 'exponential, but slow', { size: 17, tone: 'result' })
					}
				}
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>Exponential growth multiplies by the same factor each step; linear growth adds the same amount.</li><li>Doubling overtakes any fixed adding: 64 doublings on a chessboard give $2^{64} - 1$ grains.</li><li>Most of the change comes at the end: the pond is half full the day before it is full.</li><li>Exponential is not the same as fast, and real growth always levels off in the end.</li></ul>'
				],
				callout: {
					kind: 'next',
					text: 'See the curves and their logarithms in "Exponential growth and log graphs".'
				},
				changes: ['+ summary'],
				metrics: { grow: '+10 vs × 2', val: 'overtakes on day 6' },
				scene: { entities: race(10) }
			}
		],
		quiz: [
			{
				kind: 'choice',
				question:
					'Algae double in area every day and cover a lake on day 40. When did they cover a quarter of it?',
				choices: [
					{ text: 'Day 10' },
					{ text: 'Day 20' },
					{ text: 'Day 38', correct: true },
					{ text: 'Day 39' }
				],
				explain: 'Halve once for each day back: half on day 39, a quarter on day 38.'
			},
			{
				kind: 'choice',
				question: 'Which statement about doubling and adding is true?',
				choices: [
					{
						text: 'Doubling from 1 eventually overtakes adding any fixed amount each day',
						correct: true
					},
					{ text: 'Adding a big enough amount each day stays ahead forever' },
					{ text: 'Doubling is just adding the same amount again and again' }
				],
				explain:
					'Doubling adds more each day than the day before, so it always catches up with a fixed daily amount.'
			},
			{
				kind: 'choice',
				question: 'A town grows by 1% every year. Is that exponential growth?',
				choices: [
					{ text: 'No, it is far too slow to count' },
					{
						text: 'Yes: it multiplies by 1.01 each year and doubles about every 70 years',
						correct: true
					},
					{ text: 'Only if it keeps going for ever' }
				],
				explain:
					'Exponential means growing by the same factor each step, whatever the speed; at 1% a year the doubling time is about 70 years.'
			}
		]
	}
};

export default study;
