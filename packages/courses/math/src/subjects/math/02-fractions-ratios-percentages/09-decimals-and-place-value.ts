import type { Entity } from '@dfs/engine';
import {
	at,
	bar,
	counter,
	dot,
	grid,
	jump,
	numberLine,
	panel,
	placeChart,
	segment,
	table,
	text
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/02-fractions-ratios-percentages/09-decimals-and-place-value.md
 * The place chart keeps the id `pc`, the pencil and ruler `pencil`/`ruler`.
 */

type Entities = Record<string, Entity>;

const fr = (a: number | string, b: number | string) => `$\\frac{${a}}{${b}}$`;

/** Grid cell indices for a decimal shaded by whole columns, then squares down the next column. */
function byColumns(hundredths: number): number[] {
	const out: number[] = [];
	for (let k = 0; k < hundredths; k++) {
		const col = Math.floor(k / 10);
		const row = k % 10;
		out.push(row * 10 + col);
	}
	return out;
}

/** Pencil and ruler, small at the top (steps 2–4). */
const objectsTop = (): Entities => ({
	pencil: bar(40, 30, 160, 1, { h: 20, shaded: 1, tone: 'accent', below: '0.25 m' }),
	ruler: bar(240, 30, 160, 10, { h: 20, tone: 'given', below: '0.3 m' })
});

const HEAD5 = ['Hundreds', 'Tens', 'Ones', 'Tenths', 'Hundredths'];
const pc5 = (digits: (string | null)[], o: Partial<Parameters<typeof placeChart>[4]> = {}) =>
	placeChart(100, 100, HEAD5, digits, { colW: 120, h: 120, pointAfter: 2, ...o });

const LINE01 = numberLine({ x: 100, y: 385, width: 600, min: 0, max: 1, step: 0.1 });

type Cur = 'inr' | 'usd';

function wallet(cur: Cur): Entities {
	const inr = cur === 'inr';
	return {
		pc: placeChart(40, 40, ['Ones', 'Tenths', 'Hundredths'], ['4', '7', '5'], {
			colW: 110,
			h: 110,
			pointAfter: 0
		}),
		...Object.fromEntries(
			[0, 1, 2, 3].map((i) => [
				`coin${i}`,
				counter(85 + i * 64, 220, {
					r: 26,
					style: 'coin',
					tone: 'given',
					text: inr ? '₹1' : '\\$1'
				})
			])
		),
		coinsT: text(181, 275, inr ? '4 rupees' : '4 dollars', { size: 18 }),
		g: grid(480, 70, 10, 10, {
			cell: 22,
			shaded: byColumns(75),
			tone: 'result',
			topLabel: inr ? '₹1 = 100 paise' : '\\$1 = 100 cents'
		}),
		gT: text(590, 310, inr ? '75 paise' : '75 cents', { size: 18 }),
		total: text(400, 380, inr ? '₹4.75' : '\\$4.75', { size: 36, tone: 'result' })
	};
}

const lesson: LessonInput = {
	id: 'decimals-and-place-value',
	title: 'Decimals: zooming into place value',
	summary:
		'Keep dividing by 10 past the ones place and you discover tenths, hundredths and the decimal point.',
	minutes: 9,
	level: 'beginner',
	version: 1,
	requires: ['place-value', 'fractions-as-parts'],
	metrics: [
		{ key: 'ones', label: 'Ones' },
		{ key: 'tenths', label: 'Tenths' },
		{ key: 'hundredths', label: 'Hundredths' }
	],
	goals: [
		{
			text: 'Each place is worth one tenth of the place to its left, even past the ones',
			step: 2
		},
		{
			text: 'Tenths and hundredths are equal parts of 1, and have places on the number line',
			step: 5
		},
		{ text: 'Compare decimals place by place, from the left', step: 6 },
		{ text: 'Zeros on the right of a decimal do not change its value', step: 7 }
	],
	steps: [
		{
			short: 'The question',
			chapter: 'problem',
			title: 'Which is longer: 0.25 m or 0.3 m?',
			body: [
				'A pencil is 0.25 m long. A ruler is 0.3 m long. Which one is longer?',
				'25 looks bigger than 3. But is 0.25 bigger than 0.3? To be sure, we need to know what the digits after the dot mean.'
			],
			changes: ['+ pencil 0.25 m', '+ ruler 0.3 m', '+ question'],
			metrics: { ones: '?', tenths: '?', hundredths: '?' },
			scene: {
				entities: {
					q: text(400, 60, 'Which is longer? ?', { size: 30, tone: 'unknown' }),
					pencil: bar(250, 140, 300, 1, { h: 30, shaded: 1, tone: 'accent', below: '0.25 m' }),
					ruler: bar(250, 250, 300, 10, { h: 40, tone: 'given', below: '0.3 m' }),
					note: text(400, 380, 'not drawn to scale', { size: 15, tone: 'muted' })
				}
			}
		},
		{
			short: 'Keep going right',
			chapter: 'explore',
			title: 'Past the ones place',
			body: [
				'In place value, each column is worth 10 times the column to its right. Read it the other way: moving one place right <b>divides by 10</b>. Hundreds ÷ 10 = tens. Tens ÷ 10 = ones.',
				'What is one ÷ 10? It is $\\frac{1}{10}$, one <b>tenth</b>. And a tenth ÷ 10 is $\\frac{1}{100}$, one <b>hundredth</b>. The <b>decimal point</b> is the dot that marks where the ones end and the parts of one begin.'
			],
			callout: {
				kind: 'concept',
				text: 'The places after the point are tenths, hundredths, thousandths… There is no “oneths” place.'
			},
			changes: ['+ place chart', '+ tenths and hundredths columns', '+ decimal point'],
			metrics: { ones: '?', tenths: '?', hundredths: '?' },
			scene: {
				entities: {
					...objectsTop(),
					pc: pc5([null, null, null, null, null], { highlight: [3, 4] }),
					...Object.fromEntries(
						[0, 1, 2, 3].map((i) => [
							`d${i}`,
							jump(160 + i * 120, 280 + i * 120, 232, {
								below: true,
								height: 30,
								tone: 'accent',
								label: '÷ 10'
							})
						])
					),
					tag: text(
						580,
						320,
						'1 ÷ 10 = $\\frac{1}{10}$, $\\frac{1}{10} \\div 10 = \\frac{1}{100}$',
						{
							size: 18,
							tone: 'accent'
						}
					)
				}
			}
		},
		{
			short: 'One tenth',
			chapter: 'explore',
			title: 'Cut one whole into ten equal parts',
			body: [
				'Cut one whole into 10 equal parts. Each part is one tenth: $\\frac{1}{10}$. As a decimal we write <b>0.1</b>: 0 ones and 1 tenth.',
				'Shade 3 parts and you have $\\frac{3}{10}$, which is <b>0.3</b>.'
			],
			changes: ['+ bar of 10 tenths', '+ digits in chart'],
			metrics: { ones: 0, tenths: 1, hundredths: 0 },
			scene: {
				entities: {
					...objectsTop(),
					pc: pc5([null, null, '0', '1', null]),
					one: bar(100, 280, 600, 10, { shaded: 1, tone: 'result', label: '1' }),
					tenth: text(130, 250, `${fr(1, 10)} = 0.1`, { size: 18, anchor: 'start', tone: 'result' })
				}
			}
		},
		{
			short: 'On the line',
			chapter: 'explore',
			title: 'Tenths are places on the number line',
			body: [
				'Put the bar on a number line from 0 to 1. Each small gap is 0.1 long.',
				'The ruler, 0.3 m, sits 3 gaps to the right of 0. Like fractions, decimals are <b>numbers with places on the line</b>.'
			],
			changes: ['+ number line 0–1 in tenths', '+ dot at 0.3'],
			metrics: { ones: 0, tenths: 3, hundredths: 0 },
			scene: {
				entities: {
					...objectsTop(),
					pc: pc5([null, null, '0', '3', null]),
					one: bar(100, 280, 600, 10, { shaded: 3, tone: 'result', label: '1' }),
					line: LINE01,
					r: dot(at(LINE01, 0.3), LINE01.y, { tone: 'result', label: 'ruler 0.3' })
				}
			}
		},
		{
			short: 'Zoom in',
			chapter: 'explore',
			title: 'Hundredths: cut each tenth into ten',
			body: [
				'To get smaller parts, cut each tenth into 10 equal pieces. One whole now has 100 pieces, each a <b>hundredth</b>: $\\frac{1}{100} = 0.01$.',
				'0.25 means 2 tenths and 5 hundredths. That is 2 full columns and 5 more squares: 25 hundredths. On the line, the pencil sits halfway between 0.2 and 0.3.'
			],
			changes: ['~ bar → 10 × 10 grid', '+ 25 squares shaded', '+ zoomed line with dot at 0.25'],
			metrics: { ones: 0, tenths: 2, hundredths: 5 },
			scene: {
				entities: (() => {
					const zoom = numberLine({
						x: 380,
						y: 170,
						width: 380,
						min: 0.2,
						max: 0.3,
						step: 0.01,
						labelEvery: 5
					});
					const whole = numberLine({
						x: 380,
						y: 330,
						width: 380,
						min: 0,
						max: 1,
						step: 0.1,
						labelEvery: 5
					});
					return {
						g: grid(60, 80, 10, 10, { cell: 24, shaded: byColumns(25), tone: 'result' }),
						gT: text(180, 350, '0.25 = 25 hundredths', { size: 18 }),
						zoom,
						p: dot(at(zoom, 0.25), zoom.y, { tone: 'result', label: 'pencil 0.25' }),
						whole,
						z0: segment(at(whole, 0.2), 320, at(zoom, 0.2), 214, {
							dashed: true,
							tone: 'muted',
							width: 1.5
						}),
						z1: segment(at(whole, 0.3), 320, at(zoom, 0.3), 214, {
							dashed: true,
							tone: 'muted',
							width: 1.5
						})
					};
				})()
			}
		},
		{
			short: 'Compare',
			chapter: 'predict',
			title: 'So which is longer?',
			body: ['Now you can answer the first question. Which is bigger: 0.25 or 0.3?'],
			callout: {
				kind: 'warn',
				text: 'More digits does not mean bigger. Compare place by place from the left: 3 tenths beat 2 tenths, so 0.3 > 0.25.'
			},
			changes: ['~ one grid → two grids', '+ both dots on 0–1 line'],
			metrics: { ones: 0, tenths: '2 / 3', hundredths: '5 / 0' },
			predict: {
				question: 'Which is bigger?',
				choices: [
					{ text: '0.3', correct: true },
					{
						text: '0.25',
						hint: 'Compare tenths first. 0.25 has 2 tenths; 0.3 has 3 tenths. Which is more?'
					},
					{ text: 'They are equal', hint: 'Count the shaded squares on each grid.' }
				]
			},
			scene: { entities: {} },
			live: ({ revealed }) => {
				const line = { ...LINE01, y: 370 };
				return {
					scene: {
						entities: {
							g: grid(130, 40, 10, 10, { cell: 22, shaded: byColumns(25), tone: 'result' }),
							g2: grid(450, 40, 10, 10, { cell: 22, shaded: byColumns(30), tone: 'result' }),
							line,
							p: dot(at(line, 0.25), line.y, { tone: revealed ? 'accent' : 'muted' }),
							r: dot(at(line, 0.3), line.y, { tone: revealed ? 'result' : 'muted' }),
							// The grids are named from the start; only the comparison waits for the reveal.
							gT: text(240, 285, revealed ? '0.25: 25 squares' : '0.25', { size: 18 }),
							g2T: text(560, 285, revealed ? '0.3: 30 squares' : '0.3', {
								size: 18,
								tone: revealed ? 'result' : undefined
							}),
							...(revealed
								? {
										pT: text(at(line, 0.25) - 8, 340, '0.25', { size: 16, anchor: 'end' }),
										rT: text(at(line, 0.3) + 8, 340, '0.3', {
											size: 16,
											anchor: 'start',
											tone: 'result'
										})
									}
								: {})
						}
					}
				};
			}
		},
		{
			short: 'Zeros at the end',
			chapter: 'derive',
			title: 'Why 0.3 = 0.30',
			body: [
				'Each tenth is 10 hundredths, so 3 tenths are 30 hundredths. Writing a 0 in the hundredths place says “no extra hundredths”. It changes nothing.',
				'So <b>0.3 = 0.30</b>. This helps when comparing: write 0.30 and 0.25 with the same number of places, and compare 30 hundredths with 25 hundredths.'
			],
			callout: {
				kind: 'tip',
				text: 'To compare decimals, give them the same number of decimal places by adding zeros on the right.'
			},
			changes: ['~ 0.3 grid shows 30 small squares', '+ panel'],
			metrics: { ones: 0, tenths: 3, hundredths: 0 },
			scene: {
				entities: {
					g2: grid(50, 60, 10, 10, { cell: 28, shaded: byColumns(30), tone: 'result' }),
					pc: placeChart(380, 50, ['Ones', 'Tenths', 'Hundredths'], ['0', '3', '0'], {
						colW: 125,
						h: 110,
						pointAfter: 0,
						highlight: [2]
					}),
					calc: panel(
						390,
						200,
						360,
						['3 tenths = 30 hundredths', `${fr(3, 10)} = ${fr(30, 100)}`, '0.3 = 0.30'],
						{ lineH: 40, highlight: 2 }
					)
				}
			}
		},
		{
			short: 'Thousandths',
			chapter: 'explore',
			title: 'Zoom once more',
			body: [
				'You can keep zooming. A hundredth cut into 10 gives a <b>thousandth</b>: $\\frac{1}{1000} = 0.001$.',
				'The same digit 7 is worth a different amount in each place. 0.7 is 7 tenths, 0.07 is 7 hundredths, 0.007 is 7 thousandths. Each place to the right is worth <b>one tenth</b> of the place before it.'
			],
			changes: ['+ thousandths column', '+ three example rows', '~ number line zooms'],
			metrics: { ones: 0, tenths: '7 / 0 / 0', hundredths: '0 / 7 / 0' },
			scene: {
				entities: (() => {
					const a = numberLine({
						x: 100,
						y: 230,
						width: 600,
						min: 0,
						max: 0.1,
						step: 0.01,
						labelEvery: 5
					});
					const b = numberLine({
						x: 100,
						y: 365,
						width: 600,
						min: 0,
						max: 0.01,
						step: 0.001,
						labelEvery: 5
					});
					return {
						pc: placeChart(
							40,
							30,
							['Ones', 'Tenths', 'Hundredths', 'Thousandths'],
							['0', '0', '0', '7'],
							{ colW: 110, h: 110, pointAfter: 0, highlight: [3] }
						),
						calc: panel(
							510,
							30,
							250,
							[`0.7 = ${fr(7, 10)}`, `0.07 = ${fr(7, 100)}`, `0.007 = ${fr(7, 1000)}`],
							{ lineH: 38 }
						),
						a,
						b,
						z0: segment(at(a, 0), 272, at(b, 0), 345, { dashed: true, tone: 'muted', width: 1.5 }),
						z1: segment(at(a, 0.01), 240, at(b, 0.01), 345, {
							dashed: true,
							tone: 'muted',
							width: 1.5
						}),
						p: dot(at(b, 0.007), b.y, { tone: 'result' }),
						pT: text(at(b, 0.007) + 12, 335, '0.007', { size: 17, anchor: 'start', tone: 'result' })
					};
				})()
			}
		},
		{
			short: 'Money',
			chapter: 'insight',
			title: 'Decimals in your wallet',
			body: [
				'One rupee is 100 paise, so one paisa is a hundredth of a rupee. ₹4.75 means 4 rupees and 75 hundredths of a rupee: 75 paise.',
				'Dollars work the same way: 100 cents make a dollar, so \\$4.75 is 4 dollars and 75 cents. Prices are written to <b>2 decimal places</b> because coins count hundredths.'
			],
			changes: ['+ 4 coins and a 100-square grid for ₹4.75', '+ ₹/$ toggle'],
			metrics: { ones: 4, tenths: 7, hundredths: 5 },
			interact: {
				kind: 'toggle',
				key: 'cur',
				label: 'Currency',
				value: 'inr',
				options: [
					{ value: 'inr', label: '₹' },
					{ value: 'usd', label: '\\$' }
				]
			},
			scene: { entities: wallet('inr') },
			live: (v) => ({ scene: { entities: wallet(v.cur === 'usd' ? 'usd' : 'inr') } })
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Each place is worth $\\frac{1}{10}$ of the place on its left. After ones come tenths, hundredths, thousandths.</li><li>The decimal point separates whole ones from parts of one.</li><li>Decimals are points on the number line, like fractions.</li><li>Compare place by place from the left; add zeros on the right to line them up.</li><li>0.3 = 0.30: zeros on the right after the point change nothing.</li></ul>'
			],
			callout: { kind: 'next', text: 'Next: adding, multiplying and dividing decimals.' },
			metrics: { ones: 0, tenths: 3, hundredths: 0 },
			scene: {
				entities: (() => {
					const line = { ...LINE01, y: 320 };
					return {
						pc: table(
							90,
							40,
							[
								['Hundreds', 'Tens', 'Ones', '.', 'Tenths', 'Hundredths', 'Thousandths'],
								['', '', '0', '.', '2', '5', ''],
								['', '', '0', '.', '3', '0', '']
							],
							{
								colW: [95, 70, 70, 30, 85, 130, 140],
								rowH: 46,
								size: 16,
								highlightRow: 2,
								tone: 'result'
							}
						),
						line,
						p: dot(at(line, 0.25), line.y, { tone: 'accent' }),
						r: dot(at(line, 0.3), line.y, { tone: 'result' }),
						pT: text(at(line, 0.25) - 8, 290, '0.25', { size: 16, anchor: 'end' }),
						rT: text(at(line, 0.3) + 8, 290, '0.3', { size: 16, anchor: 'start', tone: 'result' })
					};
				})()
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Which is the biggest?',
			choices: [{ text: '0.58' }, { text: '0.6', correct: true }, { text: '0.509' }],
			explain: 'Compare tenths first: 0.6 has 6 tenths, the others have 5.'
		},
		{
			kind: 'number',
			question: 'What is the 4 in 2.347 worth? Give it as a decimal.',
			answer: 0.04,
			explain:
				'After the point come tenths (3), hundredths (4), thousandths (7). So the 4 is worth 0.04.'
		}
	]
};

export default lesson;
