import type { Entity } from '@dfs/engine';
import {
	axes,
	chart,
	counter,
	panel,
	plot,
	sample,
	segment,
	sy,
	table,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Storyboard: curriculum/cases/rule-of-72.md
 * ₹10,000 at 8% a year. Coins c0…c19 are flat (scaleY) and stack upwards;
 * they keep their ids between steps 1, 2 and 7. Chart and graph values are
 * in ₹ thousand.
 */

type Entities = Record<string, Entity>;

const BASE_Y = 330;

/** A pile of n flat coins centred on x, bottom coin at BASE_Y. */
function pile(prefix: string, x: number, n: number, faint = false): Entities {
	const out: Entities = {};
	for (let i = 0; i < n; i++) {
		const y = BASE_Y - i * 9;
		out[`${prefix}${i}`] = counter(x, y, {
			style: 'coin',
			r: 34,
			tone: 'given',
			scaleY: 0.32,
			origin: [x, y],
			alpha: faint ? 0.3 : 1
		});
	}
	return out;
}

function coins(after: string, tone: 'unknown' | 'result'): Entities {
	return {
		...pile('c', 200, 10),
		lNow: text(200, 380, '₹10,000 now', { size: 20 }),
		...pile('d', 580, 20, true),
		lLater: text(580, 380, '₹20,000', { size: 20, tone: 'muted' }),
		arrow: segment(290, 230, 490, 230, { tone: 'accent', width: 3, arrow: 'end' }),
		rate: text(390, 205, '8% a year', { size: 20, tone: 'accent' }),
		after: text(390, 262, after, { size: 20, tone })
	};
}

const SAVINGS = Array.from({ length: 11 }, (_, y) => 10 * 1.08 ** y);

/** Years to double at r%, exactly. */
const exact = (r: number) => Math.log(2) / Math.log(1 + r / 100);
const fmt1 = (v: number) =>
	Math.abs(v - Math.round(v)) < 1e-9 ? String(Math.round(v)) : v.toFixed(1);

const F: Frame = { x: 90, y: 70, w: 420, h: 290, xmin: 0, xmax: 40, ymin: 0, ymax: 80 };

function growth(r: number) {
	const T = exact(r);
	const dots: number[] = [];
	[20, 40, 80].forEach((v, k) => {
		const t = T * (k + 1);
		if (t <= F.xmax) dots.push(t, v);
	});
	const entities: Entities = {
		ax: axes(F, { xstep: 10, ystep: 20, xlabel: 'years', ylabel: '₹ thousand' }),
		...Object.fromEntries(
			[20, 40, 80].map((v, k) => [
				`dbl${k}`,
				segment(F.x, sy(F, v), F.x + F.w, sy(F, v), { tone: 'muted', width: 1.5, dashed: true })
			])
		),
		...Object.fromEntries(
			['×2', '×4', '×8'].map((s, k) => [
				`dblL${k}`,
				text(F.x + F.w + 24, sy(F, 20 * 2 ** k), s, { size: 16, tone: 'muted' })
			])
		),
		curve: plot(
			F,
			sample(F, (t) => 10 * (1 + r / 100) ** t, 120),
			{ dots, tone: 'result' }
		),
		calc: panel(570, 120, 200, [
			`rate: ${r}% a year`,
			`exact: ${T.toFixed(1)} years`,
			`72 ÷ ${r} = ${fmt1(72 / r)}`
		])
	};
	return {
		entities,
		metrics: { rate: `${r}%`, years: T.toFixed(1), rule: fmt1(72 / r) }
	};
}

const caseStudy: CaseStudyInput = {
	category: 'money',
	uses: ['simple-and-compound-interest', 'logarithms'],
	lesson: {
		id: 'rule-of-72',
		title: 'When will my money double?',
		summary:
			'Savings at 8% a year double in about 9 years. See why, and the quick "rule of 72" that tells you without a calculator.',
		level: 'beginner',
		minutes: 6,
		version: 1,
		metrics: [
			{ key: 'rate', label: 'Rate' },
			{ key: 'years', label: 'Years to double' },
			{ key: 'rule', label: '72 ÷ rate' }
		],
		steps: [
			{
				short: 'Double it',
				chapter: 'problem',
				title: 'When will ₹10,000 become ₹20,000?',
				body: [
					'You put ₹10,000 in a savings account that pays <b>8% interest</b> a year. Interest is money the bank adds for keeping your money. Each year it is added on, so the next year you earn interest on it too. This is called <b>compound interest</b>.',
					'How many years until you have ₹20,000, double what you started with?'
				],
				changes: [
					'+ stack of 10 coins',
					'+ faint stack of 20 coins',
					'+ arrow "8% a year"',
					'+ "after ? years"'
				],
				metrics: { rate: '8%', years: '?', rule: '?' },
				scene: { entities: coins('after ? years', 'unknown') }
			},
			{
				short: 'Your guess',
				chapter: 'predict',
				title: 'Make a guess',
				body: ['8% of ₹10,000 is ₹800. How long does it take to double?'],
				revealBody: [
					"It takes <b>about 9 years</b>. That is faster than 12.5 years, because each year's interest also earns interest. Let's watch it grow."
				],
				changes: ['~ (after the reveal) "? years" → "about 9 years"'],
				metrics: { rate: '8%', years: '?', rule: '?' },
				predict: {
					question: '₹10,000 at 8% a year doubles in…',
					choices: [
						{ text: 'about 9 years', correct: true },
						{
							text: '12.5 years',
							hint: '100 ÷ 8 = 12.5 assumes you earn the same ₹800 every year. But the interest also earns interest.'
						},
						{
							text: 'about 5 years',
							hint: 'The first year adds only ₹800. Even growing a little each year, five years is not enough to add ₹10,000.'
						}
					]
				},
				scene: { entities: coins('after ? years', 'unknown') },
				live: ({ revealed }) =>
					revealed
						? {
								scene: { entities: coins('after about 9 years', 'result') },
								metrics: { rate: '8%', years: 'about 9', rule: '?' }
							}
						: {}
			},
			{
				short: 'Year by year',
				chapter: 'explore',
				title: 'Multiply by 1.08 every year',
				body: [
					'Keeping 100% and adding 8% gives 108%, so each year you multiply by <b>1.08</b>. ₹10,000 → ₹10,800 → ₹11,664 → ₹12,597 and so on.',
					'After 9 years you have ₹19,990, almost exactly double. The bars grow faster each year, because each 8% is taken from a bigger amount.'
				],
				callout: {
					kind: 'warn',
					text: '8% a year for 9 years is not 9 × 8 = 72% more. With compound interest it is about 100% more, because the interest earns interest too.'
				},
				changes: ['− coin stacks', '+ chart of years 0–10', '+ dashed "double" line'],
				metrics: { rate: '8%', years: 'about 9', rule: '?' },
				scene: {
					entities: {
						bars: chart(
							100,
							90,
							600,
							280,
							SAVINGS.map((_, y) => String(y)),
							[SAVINGS],
							{
								max: 24,
								ticks: 4,
								yLabel: '₹ thousand, end of each year',
								marks: SAVINGS.map((_, y) => (y === 9 ? '₹19,990' : '')),
								highlight: [9],
								tones: ['given']
							}
						),
						dbl: segment(100, 90 + 280 - (20 / 24) * 280, 700, 90 + 280 - (20 / 24) * 280, {
							tone: 'result',
							width: 2,
							dashed: true
						}),
						dblL: text(110, 90 + 280 - (20 / 24) * 280 - 16, 'double: ₹20,000', {
							size: 16,
							tone: 'result',
							anchor: 'start'
						}),
						startL: text(137, 230, '₹10,000', { size: 15, tone: 'ink' }),
						yrs: text(400, 420, 'years', { size: 16, tone: 'muted' })
					}
				}
			},
			{
				short: 'Using logs',
				chapter: 'derive',
				title: '1.08 to the what is 2?',
				body: [
					'After $t$ years you have $10000 \\times 1.08^t$. You want that to be 20,000. Divide both sides by 10,000: $1.08^t = 2$.',
					'So the question is "1.08 to the what is 2?" That is a <b>logarithm</b>: $t = \\log_{1.08} 2$. A calculator gives log 2 ÷ log 1.08 ≈ <b>9.006</b> years.'
				],
				callout: {
					kind: 'insight',
					text: 'The ₹10,000 dropped out. ₹100 or ₹1 lakh at 8% a year both double in about 9 years.'
				},
				changes: ['− chart', '+ panel of working'],
				metrics: { rate: '8%', years: '9.006', rule: '?' },
				scene: {
					entities: {
						calc: panel(
							160,
							70,
							480,
							[
								'after $t$ years: $10000 \\times 1.08^t$',
								'double: $10000 \\times 1.08^t = 20000$',
								'divide by 10000: $1.08^t = 2$',
								'$t = \\log_{1.08} 2$',
								'$t = \\log 2 \\div \\log 1.08 \\approx 9.006$'
							],
							{ size: 22, lineH: 52, highlight: 4 }
						)
					}
				}
			},
			{
				short: 'The shortcut',
				chapter: 'technique',
				title: 'The rule of 72',
				body: [
					'There is a shortcut you can do in your head: <b>years to double ≈ 72 ÷ rate</b>. At 8%, 72 ÷ 8 = 9 years. The exact answer was 9.006.',
					'Why 72? For everyday rates, it lands very close to the exact log answer, as the table shows. And 72 divides neatly by 2, 3, 4, 6, 8, 9 and 12.'
				],
				callout: { kind: 'tip', text: 'Use the rate as a plain number: 72 ÷ 8, not 72 ÷ 0.08.' },
				changes: ['− panel', '+ rule', '+ table'],
				metrics: { rate: '8%', years: '9.006', rule: 9 },
				scene: {
					entities: {
						rule: text(400, 70, 'years to double ≈ 72 ÷ rate', { size: 30, tone: 'result' }),
						tbl: table(
							145,
							130,
							[
								['rate', '72 ÷ rate', 'exact (logs)'],
								['2%', '36', '35.0'],
								['4%', '18', '17.7'],
								['6%', '12', '11.9'],
								['8%', '9', '9.0'],
								['12%', '6', '6.1']
							],
							{ colW: 170, rowH: 46, highlightRow: 4, size: 20 }
						)
					}
				}
			},
			{
				short: 'Any rate',
				chapter: 'explore',
				title: 'Try other rates',
				body: [
					'Move the slider to change the rate. Watch where the curve doubles, doubles again, and doubles a third time.',
					'Each doubling takes the same number of years. At 8%: ×2 after about 9 years, ×4 after 18, ×8 after 27.'
				],
				callout: {
					kind: 'insight',
					text: 'The rule works for anything that grows by a steady percentage. If prices rise about 6% a year, they double in about 72 ÷ 6 = 12 years.'
				},
				changes: ['− table', '+ growth curve and doubling lines', '+ panel'],
				metrics: { rate: '8%', years: '9.0', rule: 9 },
				interact: {
					kind: 'slider',
					controls: [{ key: 'r', label: 'rate (% a year)', min: 1, max: 20, step: 1, value: 8 }]
				},
				scene: { entities: growth(8).entities },
				live: (vars) => {
					const g = growth(Number(vars.r ?? 8));
					return { scene: { entities: g.entities }, metrics: g.metrics };
				}
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>Compound growth multiplies: 8% a year means × 1.08 each year.</li><li>The exact doubling time solves $1.08^t = 2$: $t = \\log_{1.08} 2 \\approx 9.006$ years.</li><li>Rule of 72: years to double ≈ 72 ÷ rate. It works for any steady percentage growth.</li><li>9 years at 8% is about 100% more, not 72% more.</li></ul>',
					'<b>Maths used:</b> simple and compound interest (× 1.08 every year) and logarithms ("1.08 to the what is 2?").'
				],
				changes: ['− graph', '+ coin stacks and the rule'],
				metrics: { rate: '8%', years: '9.006', rule: 9 },
				scene: {
					entities: {
						rule: text(400, 70, 'years to double ≈ 72 ÷ rate', { size: 30, tone: 'result' }),
						...pile('c', 200, 10),
						lNow: text(200, 380, '₹10,000', { size: 20 }),
						...pile('d', 580, 20),
						lLater: text(580, 380, '₹20,000', { size: 20, tone: 'result' }),
						arrow: segment(290, 230, 490, 230, { tone: 'accent', width: 3, arrow: 'end' }),
						rate: text(390, 205, '72 ÷ 8 = 9 years', { size: 20, tone: 'accent' })
					}
				}
			}
		]
	}
};

export default caseStudy;
