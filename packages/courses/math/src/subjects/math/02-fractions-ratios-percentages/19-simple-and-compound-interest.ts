import type { Entity } from '@dfs/engine';
import { bar, chart, group, panel, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/02-fractions-ratios-percentages/19-simple-and-compound-interest.md
 * Balances are bars drawn to scale (₹10,000 = 400 units, so ₹1,000 = 40).
 * The banks are `group` boxes with two roof `segment`s. The × 1.1 machine of
 * step 7 is drawn as a chain of balances joined by "× 1.1" arrows.
 */

type Entities = Record<string, Entity>;

const PX = 0.04; // scene units per rupee

/** A bank: a box with a roof and two lines of text under it. */
function bank(id: string, x: number, line1: string, line2: string): Entities {
	return {
		[`${id}RoofL`]: segment(x - 80, 62, x, 25, { width: 3 }),
		[`${id}RoofR`]: segment(x, 25, x + 80, 62, { width: 3 }),
		[`${id}Box`]: group(x, 92, 140, 60, { style: 'box', tone: 'ink' }),
		[`${id}Name`]: text(x, 92, id === 'bankA' ? 'Bank A' : 'Bank B', { size: 20 }),
		[`${id}L1`]: text(x, 145, line1, { size: 16 }),
		[`${id}L2`]: text(x, 170, line2, { size: 16 })
	};
}

/** The year table: Bank A and Bank B balances for years 1–3. */
const yearTable = (x: number, y: number, a: string[], b: string[], rowH = 40) =>
	table(
		x,
		y,
		[
			['Year', 'Bank A', 'Bank B'],
			['0', '₹10,000', '₹10,000'],
			...[0, 1, 2].map((i) => [String(i + 1), a[i] ?? '?', b[i] ?? '?'])
		],
		{ colW: [90, 150, 150], rowH }
	);

/** One balance row: a base bar, then interest blocks of the given rupee sizes. */
function balance(
	id: string,
	y: number,
	base: number,
	blocks: number[],
	o: { year?: string; baseLabel?: string; blockLabel?: string; tone?: 'accent' | 'teal' } = {}
): Entities {
	const w = base * PX;
	const bw = blocks.reduce((s, v) => s + v, 0) * PX;
	return {
		...(o.year ? { [`${id}Year`]: text(90, y + 18, o.year, { size: 17, anchor: 'end' }) } : {}),
		[`${id}Base`]: bar(100, y, w, 1, {
			h: 36,
			shaded: 1,
			partLabels: [o.baseLabel ?? `₹${base.toLocaleString('en-US')}`]
		}),
		...(blocks.length
			? {
					[`${id}Int`]: bar(100 + w, y, bw, blocks.length, {
						h: 36,
						shaded: blocks.length,
						tone: o.tone ?? 'accent',
						widths: blocks,
						label: o.blockLabel
					})
				}
			: {})
	};
}

/** Money to the cent, with thousands commas: 1102.5 → "1,102.50", 1500 → "1,500". */
const money = (v: number) => {
	const c = Math.round(v * 100) / 100;
	const frac = Math.abs(c % 1) > 1e-9;
	return c.toLocaleString('en-US', {
		minimumFractionDigits: frac ? 2 : 0,
		maximumFractionDigits: 2
	});
};

/** Step 6: Bank B's third year, before and after the reveal. */
function yearThree(revealed: boolean): Entities {
	return {
		...balance('y1', 60, 10000, [1000], { year: 'Year 1', blockLabel: '₹1,000', tone: 'teal' }),
		...balance('y2', 135, 11000, [1100], { year: 'Year 2', blockLabel: '₹1,100', tone: 'teal' }),
		...balance('y3', 210, 12100, [1210], {
			year: 'Year 3',
			blockLabel: revealed ? '₹1,210' : '?',
			tone: revealed ? 'teal' : 'accent'
		}),
		years: yearTable(
			60,
			275,
			['₹11,000', '₹12,000', '₹13,000'],
			['₹11,000', '₹12,100', revealed ? '₹13,310' : '?'],
			30
		),
		...(revealed
			? {
					total: text(645, 228, '= ₹13,310', { size: 22, tone: 'result', anchor: 'start' }),
					gap: text(610, 340, 'Bank B ahead by ₹310', { size: 22, tone: 'result' })
				}
			: { total: text(645, 228, '= ₹ ?', { size: 22, tone: 'unknown', anchor: 'start' }) })
	};
}

const lesson: LessonInput = {
	id: 'simple-and-compound-interest',
	title: 'Simple vs compound interest',
	summary:
		'Two banks offer 10% a year. Build both year by year and watch “interest on interest” pull ahead.',
	minutes: 10,
	level: 'beginner',
	version: 1,
	requires: ['percentage-change', 'exponents'],
	metrics: [
		{ key: 'principal', label: 'Principal' },
		{ key: 'year', label: 'Year' },
		{ key: 'simple', label: 'Simple' },
		{ key: 'compound', label: 'Compound' }
	],
	goals: [
		{ text: 'Know principal, interest, rate and amount', step: 2 },
		{ text: 'Simple interest: the same interest every year, SI = P × R × T ÷ 100', step: 4 },
		{ text: 'Compound interest: interest is added, then earns interest too', step: 6 },
		{ text: 'Compound amount = P × (1 + R/100) multiplied once per year', step: 7 }
	],
	steps: [
		{
			short: 'The question',
			chapter: 'problem',
			title: 'Bank A or Bank B?',
			body: [
				'You have ₹10,000 to save for 3 years. Bank A and Bank B both pay 10% a year. But Bank A pays <b>simple</b> interest and Bank B pays <b>compound</b> interest.',
				'After 3 years, which bank gives you more money, and how much more?'
			],
			changes: ['+ two banks', '+ ₹10,000', '+ empty year table'],
			metrics: { principal: 10000, year: 0, simple: '?', compound: '?' },
			scene: {
				entities: {
					...bank('bankA', 150, '10% a year,', 'simple interest'),
					notes: group(400, 92, 130, 50, { style: 'box', tone: 'given', filled: true }),
					notesText: text(400, 92, '₹10,000', { size: 22 }),
					...bank('bankB', 650, '10% a year,', 'compound interest'),
					years: yearTable(205, 210, [], [])
				}
			}
		},
		{
			short: 'The words',
			chapter: 'explore',
			title: 'Principal, interest, rate',
			body: [
				'The money you put in at the start is the <b>principal</b>. A bank pays you extra money for letting it use your savings; that extra is <b>interest</b>. (When you borrow, you pay interest instead.)',
				'The <b>rate</b> says what percentage is paid as interest each year: here 10% per year. The total in your account is the <b>amount</b>: principal + interest.'
			],
			changes: ['+ principal bar', '+ interest piece', '+ word tags'],
			metrics: { principal: 10000, year: 0, simple: '?', compound: '?' },
			scene: {
				entities: {
					p0: bar(100, 150, 500, 1, { h: 50, shaded: 1, partLabels: ['principal ₹10,000'] }),
					interest: bar(600, 150, 50, 1, { h: 50, shaded: 1, tone: 'accent', label: 'interest' }),
					rate: text(400, 280, 'rate: 10% per year', { size: 24 }),
					amount: text(400, 330, 'amount = principal + interest', { size: 24, tone: 'result' })
				}
			}
		},
		{
			short: 'Bank A',
			chapter: 'explore',
			title: 'Simple interest: the same ₹1,000 every year',
			body: [
				'With <b>simple interest</b>, the bank always pays 10% of the <b>original principal</b>. 10% of ₹10,000 is ₹1,000.',
				'So you get ₹1,000 every year: ₹11,000 after 1 year, ₹12,000 after 2, ₹13,000 after 3. The balance grows by the same step each year.'
			],
			changes: ['+ Bank A stacked bars', '~ table Bank A column filled'],
			metrics: { principal: 10000, year: 3, simple: 13000, compound: '?' },
			scene: {
				entities: {
					note: text(400, 40, 'each ₹1,000 block = 10% of ₹10,000', { size: 18, tone: 'accent' }),
					...balance('a1', 70, 10000, [1000], { year: 'Year 1' }),
					a1Sum: text(560, 88, '= ₹11,000', { size: 20, anchor: 'start' }),
					...balance('a2', 140, 10000, [1000, 1000], { year: 'Year 2' }),
					a2Sum: text(600, 158, '= ₹12,000', { size: 20, anchor: 'start' }),
					...balance('a3', 210, 10000, [1000, 1000, 1000], { year: 'Year 3' }),
					a3Sum: text(640, 228, '= ₹13,000', { size: 20, anchor: 'start' }),
					years: yearTable(200, 270, ['₹11,000', '₹12,000', '₹13,000'], [], 30)
				}
			}
		},
		{
			short: 'The SI formula',
			chapter: 'derive',
			title: 'Why SI = P × R × T ÷ 100',
			body: [
				'Each year’s interest is R% of the principal P, which is $P \\div 100 \\times R$. Over T years you get that same amount T times.',
				'So <b>simple interest</b> $= \\frac{P \\times R \\times T}{100}$. For Bank A: $\\frac{10{,}000 \\times 10 \\times 3}{100} = 3{,}000$, so the amount is ₹13,000. The formula is the picture, written short.'
			],
			callout: {
				kind: 'concept',
				text: '$SI = \\frac{P \\times R \\times T}{100}$, where P = principal, R = rate % per year, T = time in years. Amount = P + SI.'
			},
			changes: ['+ SI panel', '~ interest blocks highlighted'],
			metrics: { principal: 10000, year: 3, simple: 13000, compound: '?' },
			scene: {
				entities: {
					...balance('a3', 90, 10000, [1000, 1000, 1000], {
						year: 'Year 3',
						blockLabel: '× 3'
					}),
					a3Sum: text(640, 108, '= ₹13,000', { size: 20, anchor: 'start' }),
					si: panel(
						100,
						170,
						600,
						[
							'one year’s interest = R% of P = P ÷ 100 × R',
							'T years: $T$ times as much',
							'$SI = \\frac{P \\times R \\times T}{100}$',
							'$= \\frac{10{,}000 \\times 10 \\times 3}{100} = 3{,}000$'
						],
						{ lineH: 50, highlight: 2 }
					)
				}
			}
		},
		{
			short: 'Bank B',
			chapter: 'explore',
			title: 'Compound interest: interest joins the principal',
			body: [
				'With <b>compound interest</b>, the interest is added to your balance at the end of each year. Next year, the bank pays 10% of the <b>new balance</b>.',
				'Year 1: 10% of ₹10,000 = ₹1,000, so you have ₹11,000. Year 2: 10% of ₹11,000 = ₹1,100, so you have ₹12,100. That extra ₹100 is <b>interest on interest</b>.'
			],
			changes: ['+ Bank B stacked bars for years 1–2', '~ table Bank B years 1–2'],
			metrics: { principal: 10000, year: 2, simple: 12000, compound: 12100 },
			scene: {
				entities: {
					...balance('y1', 70, 10000, [1000], {
						year: 'Year 1',
						blockLabel: '₹1,000',
						tone: 'teal'
					}),
					y1Sum: text(560, 88, '= ₹11,000', { size: 20, anchor: 'start' }),
					...balance('y2', 160, 11000, [1100], {
						year: 'Year 2',
						blockLabel: '₹1,100',
						tone: 'teal'
					}),
					y2Sum: text(600, 178, '= ₹12,100', { size: 20, anchor: 'start' }),
					of: text(600, 220, '10% of 11,000', { size: 17, tone: 'teal', anchor: 'start' }),
					years: yearTable(150, 260, ['₹11,000', '₹12,000', '₹13,000'], ['₹11,000', '₹12,100'], 32)
				}
			}
		},
		{
			short: 'Year 3',
			chapter: 'predict',
			title: 'What does Bank B hold after 3 years?',
			body: [
				'You have ₹12,100 at the start of year 3. Bank B adds 10% of that.',
				'What is the balance after 3 years?'
			],
			callout: {
				kind: 'insight',
				text: 'Each year the interest grows, because it is paid on a bigger balance: ₹1,000, then ₹1,100, then ₹1,210.'
			},
			changes: ['+ empty year 3 block'],
			metrics: { principal: 10000, year: 3, simple: 13000, compound: '?' },
			predict: {
				question: 'Bank B after 3 years = ?',
				choices: [
					{ text: '₹13,310', correct: true },
					{ text: '₹13,100', hint: 'That adds ₹1,000 again. This year’s 10% is of ₹12,100.' },
					{
						text: '₹13,200',
						hint: 'That adds ₹1,100 again. The balance grew, so 10% of it grew too.'
					}
				]
			},
			scene: { entities: yearThree(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: yearThree(true) },
							metrics: { principal: 10000, year: 3, simple: 13000, compound: 13310 }
						}
					: {}
		},
		{
			short: 'The CI formula',
			chapter: 'derive',
			title: 'Multiply by 1.1 every year',
			body: [
				'Adding 10% is the same as multiplying by 1.1 (100% + 10% = 110%). Compound interest does that once a year, so after 3 years: $10{,}000 \\times 1.1 \\times 1.1 \\times 1.1 = 13{,}310$.',
				'You know the short way to write “1.1 multiplied by itself 3 times”: the power $1.1^3$. So the amount is $A = P\\left(1 + \\frac{R}{100}\\right)^n$ after $n$ years. The interest is $A - P$ = <b>₹3,310</b>.'
			],
			callout: {
				kind: 'concept',
				text: 'Compound amount $A = P\\left(1 + \\frac{R}{100}\\right)^n$. It gives the total; subtract P to get the interest.'
			},
			changes: ['+ × 1.1 machine with 3 passes', '+ CI panel'],
			metrics: { principal: 10000, year: 3, simple: 13000, compound: 13310 },
			scene: {
				entities: {
					...Object.fromEntries(
						['10,000', '11,000', '12,100', '13,310'].map((v, i) => [
							`v${i}`,
							text(110 + i * 190, 80, v, { size: 24, tone: i === 3 ? 'result' : 'ink' })
						])
					),
					...Object.fromEntries(
						[0, 1, 2].map((i) => [
							`pass${i}`,
							segment(165 + i * 190, 80, 245 + i * 190, 80, {
								arrow: 'end',
								label: '× 1.1',
								tone: 'accent'
							})
						])
					),
					calc: panel(
						60,
						130,
						680,
						[
							'add 10% = × 1.10',
							'$10{,}000 \\times 1.1 \\times 1.1 \\times 1.1 = 13{,}310$',
							'$1.1 \\times 1.1 \\times 1.1$ is written $1.1^3$',
							'$A = P\\left(1 + \\frac{R}{100}\\right)^n$',
							'interest = $A - P$ = 3,310'
						],
						{ lineH: 50, highlight: 3 }
					)
				}
			}
		},
		{
			short: 'Not 30%',
			chapter: 'insight',
			title: '3 years at 10% is not 30% more',
			body: [
				'With simple interest, 3 years at 10% adds exactly 30% of the principal. With compound interest it adds <b>33.1%</b>, because years 2 and 3 grow a bigger balance.',
				'So at Bank B you end up ₹310 better off. When you borrow, the same effect works against you: unpaid interest also starts to earn interest.'
			],
			callout: {
				kind: 'warn',
				text: 'You can’t add the yearly percentages for compound interest. 10% for 3 years compounded is × 1.331, not × 1.3.'
			},
			changes: ['− machine', '+ side-by-side year-3 bars with % growth'],
			metrics: { principal: 10000, year: 3, simple: 13000, compound: 13310 },
			scene: {
				entities: {
					labelA: text(320, 75, 'Bank A: ₹13,000 (+30%)', { size: 22 }),
					...balance('a3', 100, 10000, [1000, 1000, 1000]),
					labelB: text(320, 175, 'Bank B: ₹13,310 (+33.1%)', { size: 22, tone: 'teal' }),
					...balance('y3', 200, 10000, [1000, 1100, 1210], { tone: 'teal' }),
					calc: panel(
						100,
						270,
						600,
						['Bank A: 3,000 ÷ 10,000 = 30%', 'Bank B: 3,310 ÷ 10,000 = 33.1%'],
						{ highlight: 1 }
					)
				}
			}
		},
		{
			short: 'Over time',
			chapter: 'explore',
			title: 'The gap keeps growing',
			body: [
				'Now \\$1,000 at 5% a year. After 2 years, simple interest gives \\$1,100 and compound gives \\$1,102.50: only \\$2.50 apart.',
				'Slide to 10 years: \\$1,500 against \\$1,628.89. At 20 years: \\$2,000 against \\$2,653.30. Simple interest grows by the <b>same step</b> every year; compound interest grows by a <b>bigger step</b> every year, so the gap keeps widening.'
			],
			changes: ['− year-3 bars', '+ two-series chart', '+ years slider'],
			metrics: { principal: 1000, year: 10, simple: 1500, compound: '1,628.89' },
			interact: {
				kind: 'slider',
				controls: [{ key: 'n', label: 'Years', min: 1, max: 20, value: 10 }]
			},
			scene: { entities: {} },
			live: (v) => {
				const n = Math.min(20, Math.max(1, Math.round(Number(v.n))));
				const years = Array.from({ length: n }, (_, i) => i + 1);
				const simple = (y: number) => 1000 + 50 * y;
				const compound = (y: number) => Math.round(1000 * 1.05 ** y * 100) / 100;
				return {
					scene: {
						entities: {
							growth: chart(
								70,
								70,
								460,
								300,
								years.map(String),
								[years.map(simple), years.map(compound)],
								{ tones: ['muted', 'blue'], legend: ['simple', 'compound'], max: 2700 }
							),
							keys: table(
								565,
								70,
								[
									['year', 'simple', 'compound'],
									...[1, 2, 10, 20].map((y) => [
										String(y),
										`\\$${money(simple(y))}`,
										`\\$${money(compound(y))}`
									])
								],
								{
									colW: [50, 70, 90],
									rowH: 34,
									size: 14,
									highlightRow: [1, 2, 10, 20].indexOf(n) + 1 || undefined
								}
							),
							nowYear: text(670, 290, `after ${n} year${n === 1 ? '' : 's'}`, { size: 18 }),
							nowS: text(670, 325, `simple \\$${money(simple(n))}`, { size: 18 }),
							nowC: text(670, 360, `compound \\$${money(compound(n))}`, {
								size: 18,
								tone: 'blue'
							})
						}
					},
					metrics: {
						principal: 1000,
						year: n,
						simple: simple(n),
						compound: money(compound(n))
					}
				};
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Principal = money at the start; interest = extra paid; rate = % per year; amount = principal + interest.</li><li>Simple interest: the same interest every year, on the original principal. $SI = \\frac{P \\times R \\times T}{100}$.</li><li>Compound interest: interest is added each year and then earns interest too.</li><li>Compound amount $A = P\\left(1 + \\frac{R}{100}\\right)^n$; interest $= A - P$.</li><li>Compound interest pulls further ahead every year.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Later: graphs of growth that multiplies by the same number every year, like compound interest.'
			},
			metrics: { principal: 10000, year: 3, simple: 13000, compound: 13310 },
			scene: {
				entities: {
					years: yearTable(
						205,
						50,
						['₹11,000', '₹12,000', '₹13,000'],
						['₹11,000', '₹12,100', '₹13,310'],
						36
					),
					rules: panel(
						150,
						250,
						500,
						[
							'$SI = \\frac{P \\times R \\times T}{100}$',
							'$A = P\\left(1 + \\frac{R}{100}\\right)^n$'
						],
						{ lineH: 44 }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question: 'Find the simple interest on ₹5,000 at 8% per year for 3 years.',
			answer: 1200,
			unit: '₹',
			explain: '$SI = \\frac{5000 \\times 8 \\times 3}{100} = 1200$.'
		},
		{
			kind: 'number',
			question:
				'₹2,000 is invested at 5% per year compound interest. What is the amount after 2 years?',
			answer: 2205,
			unit: '₹',
			explain: '$2000 \\times 1.05 \\times 1.05 = 2205$.'
		},
		{
			kind: 'choice',
			question: 'At the same rate, why does compound interest end up bigger than simple interest?',
			choices: [
				{ text: 'The rate goes up every year' },
				{
					text: 'Each year’s interest is added to the principal and earns interest too',
					correct: true
				},
				{ text: 'The bank charges less tax on it' }
			],
			explain:
				'With compound interest the principal grows each year, so each new year’s interest is bigger.'
		}
	]
};

export default lesson;
