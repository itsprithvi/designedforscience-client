import type { Entity, Tone } from '@dfs/engine';
import {
	at,
	bar,
	circle,
	dot,
	group,
	numberLine,
	panel,
	segment,
	table,
	text,
	tile
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/02-fractions-ratios-percentages/04-comparing-fractions.md
 * Two stacked bars keep the ids `top`/`bot` (with their labels `topL`/`botL`)
 * while they are re-cut from step 2 to step 6.
 */

type Entities = Record<string, Entity>;

const fr = (a: number | string, b: number | string) => `$\\frac{${a}}{${b}}$`;

const BX = 110;
const BW = 380;
const Y1 = 120;
const Y2 = 230;
const BH = 48;

const SCORES = [
	['Team', 'Won', 'Played'],
	['Team A', '3', '5'],
	['Team B', '4', '7']
];

/** The score table, shrunk into the top-right corner. */
const corner = () => table(560, 30, SCORES, { colW: 70, rowH: 30, size: 14 });

interface Pair {
	/** parts and shaded for each bar */
	a: [number, number];
	b: [number, number];
	/** label beside each bar */
	la: string;
	lb: string;
	outline?: boolean;
}

/** Two stacked bars of equal length with labels on the left. */
function pair(p: Pair): Entities {
	const out: Entities = {
		top: bar(BX, Y1, BW, p.a[0], { h: BH, shaded: p.a[1], tone: 'given' }),
		bot: bar(BX, Y2, BW, p.b[0], { h: BH, shaded: p.b[1], tone: 'blue' }),
		topL: text(60, Y1 + BH / 2, p.la, { size: 26 }),
		botL: text(60, Y2 + BH / 2, p.lb, { size: 26 })
	};
	if (p.outline) {
		const wa = (BW * p.a[1]) / p.a[0];
		const wb = (BW * p.b[1]) / p.b[0];
		out.oa = group(BX + wa / 2, Y1 + BH / 2, wa + 8, BH + 10, { style: 'box', tone: 'result' });
		out.ob = group(BX + wb / 2, Y2 + BH / 2, wb + 8, BH + 10, { style: 'box', tone: 'result' });
	}
	return out;
}

const LINE = numberLine({
	x: 100,
	y: 240,
	width: 600,
	min: 0,
	max: 1,
	step: 0.5,
	labels: { '0.5': fr(1, 2) }
});

const ORDER: { v: number; name: string; over40: string }[] = [
	{ v: 0.4, name: fr(2, 5), over40: `${fr(2, 5)} = ${fr(16, 40)}` },
	{ v: 0.5, name: fr(1, 2), over40: `${fr(1, 2)} = ${fr(20, 40)}` },
	{ v: 0.625, name: fr(5, 8), over40: `${fr(5, 8)} = ${fr(25, 40)}` },
	{ v: 0.75, name: fr(3, 4), over40: `${fr(3, 4)} = ${fr(30, 40)}` }
];

/** 0 to 1 in 40ths, with the first `n` fractions placed (as dots, unless `dots` is false). */
function ordered(n: number, y = 160, withPanel = true, dots = true): Entities {
	const line = numberLine({
		x: 100,
		y,
		width: 600,
		min: 0,
		max: 1,
		step: 0.025,
		labelEvery: 0,
		labels: { '0': '0', '1': '1' }
	});
	const out: Entities = { line40: line };
	if (dots)
		ORDER.slice(0, n).forEach((o, i) => {
			out[`o${i}`] = dot(at(line, o.v), y, { tone: 'result', label: o.name });
		});
	if (withPanel)
		out.calc = panel(
			150,
			238,
			500,
			[
				`${ORDER[0]!.over40}, ${ORDER[1]!.over40}`,
				`${ORDER[2]!.over40}, ${ORDER[3]!.over40}`,
				`${fr(2, 5)} < ${fr(1, 2)} < ${fr(5, 8)} < ${fr(3, 4)}`
			],
			{ lineH: 34, shown: n < 4 ? Math.ceil(n / 2) : 3 }
		);
	return out;
}

/** Step 8 cards: where each starts (in 40ths, jumbled) and the drop line. */
const HOME40 = [26, 4, 36, 14];
const HOME_Y = 400;
const LINE40 = { x: 100, y: 160, width: 600, min: 0, max: 40 };
const ON_LINE = 50;

/** A draggable fraction card `k{i}` (a labelled tile) centred at (x, y). */
const fracCard = (i: number, x: number, y: number, tone: Tone = 'muted'): Entities => ({
	[`k${i}`]: tile(x - 28, y - 26, '1', { w: 56, h: 52, label: ORDER[i]!.name, tone })
});

/** Step 8 scene: cards wherever they were dragged; right ones snap to their points. */
function orderCards(vars: Record<string, unknown>): Entities {
	const states = ORDER.map((o, i) => {
		const k = Number(vars[`frac${i}X`]);
		const y = Number(vars[`frac${i}Y`]);
		const onLine = Math.abs(y - LINE40.y) < ON_LINE;
		return { k, y, onLine, right: onLine && k === o.v * 40 };
	});
	const placed = states.filter((c) => c.right).length;
	const out: Entities = ordered(placed, LINE40.y, true, false);
	let hinted = false;
	ORDER.forEach((o, i) => {
		const c = states[i]!;
		const x = at(LINE40, c.k);
		if (c.right) {
			Object.assign(out, fracCard(i, x, 105, 'result'));
			out[`o${i}`] = dot(x, LINE40.y, { tone: 'result' });
		} else if (c.onLine) {
			Object.assign(out, fracCard(i, x, 105, 'error'));
			out[`o${i}`] = dot(x, LINE40.y, { tone: 'error' });
			if (!hinted) {
				hinted = true;
				out.hint = text(Math.min(620, Math.max(180, x)), 205, `${o.over40}, not ${fr(c.k, 40)}`, {
					size: 16,
					tone: 'error'
				});
			}
		} else Object.assign(out, fracCard(i, x, c.y));
	});
	return out;
}

const lesson: LessonInput = {
	id: 'comparing-fractions',
	title: 'Which fraction is bigger?',
	summary: 'Compare any two fractions by making their pieces the same size, then counting.',
	minutes: 8,
	level: 'beginner',
	version: 1,
	requires: ['equivalent-fractions'],
	metrics: [
		{ key: 'first', label: 'First' },
		{ key: 'second', label: 'Second' },
		{ key: 'bigger', label: 'Bigger' }
	],
	goals: [
		{ text: 'Same denominator: compare the numerators', step: 2 },
		{ text: 'Same numerator: the smaller denominator wins', step: 3 },
		{ text: 'Different both: rename with a common denominator, then compare', step: 5 },
		{ text: 'Put several fractions in order on a number line', step: 8 }
	],
	steps: [
		{
			short: 'The question',
			chapter: 'problem',
			title: 'Which team did better?',
			body: [
				'Team A won 3 of its 5 games, so it won $\\frac{3}{5}$ of its games. Team B won 4 of its 7 games: $\\frac{4}{7}$.',
				'Team B won more games. But did it win a bigger <b>fraction</b> of its games? Which is bigger, $\\frac{3}{5}$ or $\\frac{4}{7}$?'
			],
			changes: ['+ score table', '+ question'],
			metrics: { first: '3/5', second: '4/7', bigger: '?' },
			scene: {
				entities: {
					scores: table(220, 100, SCORES, { colW: 120, rowH: 44, size: 20 }),
					q: text(400, 330, `${fr(3, 5)} ? ${fr(4, 7)}`, { size: 40, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Same bottom',
			chapter: 'explore',
			title: 'Same-size pieces: count them',
			body: [
				'Start with a friendlier pair: $\\frac{2}{5}$ and $\\frac{4}{5}$. Both bars are cut into fifths, so every piece is the <b>same size</b>.',
				'Then the one with more pieces is bigger: $\\frac{4}{5} > \\frac{2}{5}$. With the same denominator, compare the numerators.'
			],
			changes: ['+ bars 2/5 and 4/5'],
			metrics: { first: '2/5', second: '4/5', bigger: '4/5' },
			scene: {
				entities: {
					scores: corner(),
					...pair({ a: [5, 2], b: [5, 4], la: fr(2, 5), lb: fr(4, 5), outline: true }),
					cmp: text(400, 360, `${fr(4, 5)} > ${fr(2, 5)}`, { size: 32, tone: 'result' })
				}
			}
		},
		{
			short: 'Same top',
			chapter: 'predict',
			title: 'Three quarters or three eighths?',
			body: [
				'Now both fractions have the same top number: 3 pieces each. But the pieces are cut differently.',
				'Which is bigger, $\\frac{3}{4}$ or $\\frac{3}{8}$?'
			],
			callout: {
				kind: 'warn',
				text: 'A bigger denominator means smaller pieces. With the same numerator, the fraction with the <b>smaller</b> denominator is bigger.'
			},
			changes: ['~ bars → 3/4 and 3/8'],
			metrics: { first: '3/4', second: '3/8', bigger: '?' },
			predict: {
				question: 'Which is bigger?',
				choices: [
					{ text: '$\\frac{3}{4}$', correct: true },
					{
						text: '$\\frac{3}{8}$',
						hint: '8 is bigger than 4, so each eighth is a smaller piece. Three small pieces or three big ones?'
					},
					{ text: 'Equal', hint: 'Both have 3 pieces, but compare the size of a piece.' }
				]
			},
			scene: {
				entities: {
					scores: corner(),
					...pair({ a: [4, 3], b: [8, 3], la: '?', lb: '?' })
				}
			},
			live: ({ revealed }) =>
				revealed
					? {
							scene: {
								entities: {
									scores: corner(),
									...pair({ a: [4, 3], b: [8, 3], la: fr(3, 4), lb: fr(3, 8), outline: true }),
									cmp: text(400, 360, `${fr(3, 4)} is twice as long as ${fr(3, 8)}`, {
										size: 24,
										tone: 'result'
									})
								}
							},
							metrics: { first: '3/4', second: '3/8', bigger: '3/4' }
						}
					: {}
		},
		{
			short: 'The hard case',
			chapter: 'explore',
			title: 'Different tops, different bottoms',
			body: [
				'Back to the teams: $\\frac{3}{5}$ and $\\frac{4}{7}$. Fifths and sevenths are different sizes, so counting pieces does not help.',
				'The bars end very close together. We need the pieces to be the <b>same size</b> before we can count.'
			],
			changes: ['~ bars → 3/5 and 4/7', '+ zoom lens'],
			metrics: { first: '3/5', second: '4/7', bigger: '?' },
			scene: {
				entities: {
					scores: corner(),
					...pair({ a: [5, 3], b: [7, 4], la: fr(3, 5), lb: fr(4, 7) }),
					lens: circle(BX + BW * 0.585, (Y1 + Y2 + BH) / 2, 100, {
						tone: 'accent',
						dashed: true,
						label: 'they end very close together'
					})
				}
			}
		},
		{
			short: 'Same-size pieces',
			chapter: 'derive',
			title: 'Re-cut both into 35ths',
			body: [
				'Equivalent fractions let us rename both with the same denominator. 35 is a multiple of both 5 and 7, so cut each into 35ths. $\\frac{3}{5} = \\frac{21}{35}$ and $\\frac{4}{7} = \\frac{20}{35}$.',
				'Now the pieces match, and 21 pieces beat 20 pieces. <b>Team A did slightly better</b>, even though it won fewer games.'
			],
			callout: {
				kind: 'insight',
				text: 'Renaming does not change either amount. It only makes the pieces the same size so you can count.'
			},
			changes: ['~ both bars re-cut into 35 pieces', '+ panel'],
			metrics: { first: '21/35', second: '20/35', bigger: '3/5' },
			scene: {
				entities: {
					scores: corner(),
					...pair({ a: [35, 21], b: [35, 20], la: fr(21, 35), lb: fr(20, 35) }),
					calc: panel(
						150,
						288,
						500,
						[
							'$\\frac{3}{5} = \\frac{3 \\times 7}{5 \\times 7} = \\frac{21}{35}$',
							'$\\frac{4}{7} = \\frac{4 \\times 5}{7 \\times 5} = \\frac{20}{35}$',
							'$21 > 20$, so $\\frac{3}{5} > \\frac{4}{7}$'
						],
						{ lineH: 25, size: 16, highlight: 2 }
					)
				}
			}
		},
		{
			short: 'Smaller numbers',
			chapter: 'technique',
			title: 'Use the LCM for the smallest common denominator',
			body: [
				'Any common multiple works as a denominator, but the smallest one keeps the numbers small. That is the <b>LCM</b> (lowest common multiple) of the two denominators.',
				'For $\\frac{5}{6}$ and $\\frac{7}{9}$, the LCM of 6 and 9 is 18. So $\\frac{15}{18}$ against $\\frac{14}{18}$: $\\frac{5}{6}$ is bigger.'
			],
			changes: ['~ bars → 5/6 and 7/9, re-cut into 18ths', '~ panel'],
			metrics: { first: '15/18', second: '14/18', bigger: '5/6' },
			scene: {
				entities: {
					scores: corner(),
					...pair({ a: [18, 15], b: [18, 14], la: fr(5, 6), lb: fr(7, 9) }),
					calc: panel(
						500,
						140,
						278,
						[
							'multiples of 6: 6, 12, 18, 24…',
							'multiples of 9: 9, 18, 27…',
							'LCM = 18',
							`${fr(5, 6)} = ${fr(15, 18)}, ${fr(7, 9)} = ${fr(14, 18)}`,
							'$15 > 14$'
						],
						{ size: 14, lineH: 40, highlight: 2 }
					)
				}
			}
		},
		{
			short: 'A shortcut',
			chapter: 'insight',
			title: 'Compare with one half',
			body: [
				'Sometimes you don’t need to rename at all. Is each fraction less or more than one half?',
				'$\\frac{3}{8}$ takes 3 pieces and leaves 5. Fewer taken than left means <b>less than half</b>. $\\frac{5}{9}$ takes 5 pieces and leaves 4. More taken than left means more than half. So $\\frac{5}{9} > \\frac{3}{8}$.'
			],
			changes: ['− bars', '+ number line with half mark and two dots'],
			metrics: { first: '3/8', second: '5/9', bigger: '5/9' },
			scene: {
				entities: {
					line: LINE,
					half: segment(400, 218, 400, 262, { tone: 'accent', width: 5 }),
					a: dot(at(LINE, 3 / 8), LINE.y, { tone: 'blue', label: fr(3, 8) }),
					b: dot(at(LINE, 5 / 9), LINE.y, { tone: 'result', label: fr(5, 9) }),
					aT: text(at(LINE, 3 / 8) + 5, 305, '3 taken, 5 not taken', {
						size: 15,
						anchor: 'end',
						tone: 'blue'
					}),
					bT: text(at(LINE, 5 / 9) - 5, 335, '5 taken, 4 not taken', {
						size: 15,
						anchor: 'start',
						tone: 'result'
					})
				}
			}
		},
		{
			short: 'Put in order',
			chapter: 'technique',
			title: 'Order four fractions',
			body: [
				'To order $\\frac{1}{2}$, $\\frac{2}{5}$, $\\frac{3}{4}$ and $\\frac{5}{8}$, give them all one denominator. The LCM of 2, 5, 4 and 8 is 40.',
				'$\\frac{16}{40} < \\frac{20}{40} < \\frac{25}{40} < \\frac{30}{40}$, so the order is $\\frac{2}{5}$, $\\frac{1}{2}$, $\\frac{5}{8}$, $\\frac{3}{4}$. On the number line, smaller is always further left.'
			],
			changes: ['~ line cut into 40ths', '+ four dots', '~ panel'],
			metrics: { first: '2/5', second: '3/4', bigger: '3/4' },
			interact: {
				kind: 'drag',
				handles: ORDER.map((_, i) => ({
					target: `k${i}`,
					label: `the ${['2/5', '1/2', '5/8', '3/4'][i]} card`,
					x: { key: `frac${i}X`, min: 0, max: 40, step: 1, value: HOME40[i]! },
					y: { key: `frac${i}Y`, min: 60, max: 400, step: 0, value: HOME_Y },
					// Pointer → nearest 40th on the 0–1 line, and the height above it.
					project: (p: { x: number; y: number }) => ({
						[`frac${i}X`]: ((p.x - LINE40.x) / LINE40.width) * 40,
						[`frac${i}Y`]: p.y
					})
				}))
			},
			scene: { entities: {} },
			live: (v) => ({ scene: { entities: orderCards(v) } })
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Same denominator: the bigger numerator is bigger.</li><li>Same numerator: the smaller denominator is bigger (bigger pieces).</li><li>Otherwise, rename both with a common denominator (the LCM is smallest), then compare numerators.</li><li>Quick check: compare each fraction with one half.</li><li>On the number line, the bigger fraction is further right.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: what about fractions bigger than 1, like $\\frac{11}{4}$?'
			},
			metrics: { first: '21/35', second: '20/35', bigger: '3/5' },
			scene: {
				entities: {
					...ordered(4, 120, false),
					scores: table(
						205,
						230,
						[
							['Team', 'Won', 'Played', ''],
							['Team A', '3', '5', 'better'],
							['Team B', '4', '7', '']
						],
						{ colW: [120, 90, 90, 90], rowH: 40, size: 18, highlightRow: 1, tone: 'result' }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Which is bigger: $\\frac{5}{8}$ or $\\frac{2}{3}$?',
			choices: [
				{ text: '$\\frac{5}{8}$' },
				{ text: '$\\frac{2}{3}$', correct: true },
				{ text: 'They are equal' }
			],
			explain:
				'Rename with denominator 24: $\\frac{15}{24}$ and $\\frac{16}{24}$. So $\\frac{2}{3}$ is bigger.'
		},
		{
			kind: 'choice',
			question: 'Which is bigger: $\\frac{2}{7}$ or $\\frac{2}{9}$?',
			choices: [
				{ text: '$\\frac{2}{7}$', correct: true },
				{ text: '$\\frac{2}{9}$' },
				{ text: 'They are equal' }
			],
			explain: 'Same numerator: sevenths are bigger pieces than ninths, so 2 sevenths is more.'
		}
	]
};

export default lesson;
