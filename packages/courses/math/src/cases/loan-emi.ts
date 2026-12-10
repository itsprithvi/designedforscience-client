import type { Entity } from '@dfs/engine';
import {
	axes,
	bar,
	card,
	chart,
	counter,
	grid,
	panel,
	plot,
	point,
	polygon,
	rect,
	segment,
	sx,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Storyboard: curriculum/cases/loan-emi.md
 * ₹5,00,000 at 9% a year (r = 0.0075 a month) for n = 60 months.
 * EMI = L·r·(1+r)^n / ((1+r)^n − 1) ≈ ₹10,379.18. The schedule below is
 * computed, not typed in, so every month's split is exact.
 */

type Entities = Record<string, Entity>;

const L = 500000;
const R = 0.09 / 12;
const emiFor = (n: number) => (L * R * (1 + R) ** n) / ((1 + R) ** n - 1);
const EMI = emiFor(60);

/** Month m (1…60): interest that month, part that pays off the loan, owed after. */
const SCHEDULE = (() => {
	const out: { interest: number; principal: number; owed: number }[] = [];
	let owed = L;
	for (let m = 1; m <= 60; m++) {
		const interest = owed * R;
		const principal = EMI - interest;
		owed = Math.max(0, owed - principal);
		out.push({ interest, principal, owed });
	}
	return out;
})();

/** ₹ with Indian digit grouping (10,379; 5,00,000). */
function inr(n: number): string {
	const s = String(Math.round(n));
	if (s.length <= 3) return `₹${s}`;
	const head = s.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ',');
	return `₹${head},${s.slice(-3)}`;
}

function bank(): Entities {
	return {
		roof: polygon([50, 150, 210, 150, 130, 95], { tone: 'muted', fill: 0.5, width: 2 }),
		hall: rect(65, 150, 130, 110, { tone: 'muted', fill: 0.2, width: 2 }),
		p0: segment(90, 160, 90, 250, { tone: 'muted', width: 6 }),
		p1: segment(130, 160, 130, 250, { tone: 'muted', width: 6 }),
		p2: segment(170, 160, 170, 250, { tone: 'muted', width: 6 }),
		bankL: text(130, 280, 'bank', { size: 18, tone: 'muted' })
	};
}

const months = (shaded = 0): Entities => ({
	cal: grid(268, 315, 5, 12, {
		cell: 22,
		shaded,
		tone: 'result',
		topLabel: '60 monthly payments',
		leftLabel: '5 years'
	})
});

/** The EMI as two joined bars: interest (red) then the part paying off the loan (green). */
function split(x: number, y: number, w: number, interest: number): Entities {
	const wi = (interest / EMI) * w;
	return {
		eI: bar(x, y, Math.max(wi, 0.01), 1, { h: 50, shaded: 1, tone: 'error' }),
		eP: bar(x + wi, y, Math.max(w - wi, 0.01), 1, { h: 50, shaded: 1, tone: 'result' })
	};
}

const F: Frame = { x: 80, y: 70, w: 380, h: 260, xmin: 0, xmax: 60, ymin: 0, ymax: 5 };
const OWED_CURVE = [0, 5, ...SCHEDULE.flatMap((s, i) => [i + 1, s.owed / 100000])];

function monthScene(m: number) {
	const s = SCHEDULE[m - 1]!;
	const entities: Entities = {
		ax: axes(F, { xstep: 12, ystep: 1, xlabel: 'months', ylabel: '₹ lakh still owed' }),
		owedCurve: plot(F, OWED_CURVE, { tone: 'blue' }),
		now: segment(sx(F, m), F.y, sx(F, m), F.y + F.h, { tone: 'accent', width: 2, dashed: true }),
		dotM: point(F, m, s.owed / 100000, { tone: 'accent' }),
		eT: text(640, 95, `month ${m}: EMI ₹10,379`, { size: 20 }),
		...split(520, 120, 240, s.interest),
		iL: text(520, 205, `interest ${inr(s.interest)}`, { size: 18, tone: 'error', anchor: 'start' }),
		pL: text(520, 240, `pays off loan ${inr(s.principal)}`, {
			size: 18,
			tone: 'result',
			anchor: 'start'
		}),
		oL: text(520, 300, `still owed ${inr(s.owed)}`, { size: 20, anchor: 'start' })
	};
	return {
		entities,
		metrics: { emi: '₹10,379', interest: inr(s.interest), balance: inr(s.owed), total: '?' }
	};
}

/** Step 5: the loan grows to month 60; each EMI grows for the months left. */
function timeline(): Entities {
	const xs = [130, 230, 330, 430, 530, 630];
	const pow = ['59', '58', '57', '', '1', '0'];
	const out: Entities = {
		loan: card(110, 90, '₹5,00,000', { w: 140, h: 50, tone: 'blue' }),
		loanArrow: segment(185, 90, 600, 90, { tone: 'blue', width: 3, arrow: 'end' }),
		loanPow: text(392, 66, 'grows for 60 months: $\\times 1.0075^{60}$', {
			size: 16,
			tone: 'blue'
		}),
		grown: card(680, 90, '₹7,82,841', { w: 140, h: 50, tone: 'blue' }),
		line: segment(80, 330, 730, 330, { tone: 'muted', width: 2, arrow: 'end' }),
		lineL: text(730, 355, 'month', { size: 14, tone: 'muted', anchor: 'end' })
	};
	xs.forEach((x, i) => {
		if (i === 3) {
			out.dots = text(x, 290, '…', { size: 28, tone: 'muted' });
			return;
		}
		const m = i < 3 ? i + 1 : i === 4 ? 59 : 60;
		out[`pay${i}`] = card(x, 290, '$P$', { w: 60, h: 44, tone: 'given' });
		out[`pow${i}`] = text(
			x,
			240,
			pow[i] === '0'
				? '$\\times 1$'
				: pow[i] === '1'
					? '$\\times 1.0075$'
					: `$\\times 1.0075^{${pow[i]}}$`,
			{ size: 16, tone: 'accent' }
		);
		out[`m${i}`] = text(x, 352, String(m), { size: 15, tone: 'muted' });
	});
	out.sum = text(400, 405, 'grown EMIs added up = grown loan', { size: 20, tone: 'result' });
	out.tie = segment(680, 120, 680, 190, { tone: 'result', width: 2, dashed: true });
	out.tieL = text(690, 165, 'must match', { size: 15, tone: 'result', anchor: 'start' });
	out.sumC = card(680, 210, 'sum of grown $P$s', { w: 180, h: 40, tone: 'result', size: 16 });
	return out;
}

const YEARS = [3, 5, 10, 20];

function lengthScene(years: number) {
	const n = years * 12;
	const emi = emiFor(n);
	const totalPaid = emi * n;
	const k = Math.max(0, YEARS.indexOf(years));
	const entities: Entities = {
		cmp: chart(
			100,
			110,
			420,
			250,
			YEARS.map((y) => `${y} years`),
			[YEARS.map(() => 5), YEARS.map((y) => (emiFor(y * 12) * y * 12 - L) / 100000)],
			{
				max: 6,
				ticks: 1,
				yLabel: '₹ lakh',
				tones: ['blue', 'error'],
				legend: ['loan', 'interest'],
				highlight: [k]
			}
		),
		info: panel(538, 120, 242, [
			`EMI: ${inr(emi)}`,
			`months: ${n}`,
			`total paid: ${inr(totalPaid)}`,
			`interest: ${inr(totalPaid - L)}`
		])
	};
	return {
		entities,
		metrics: {
			emi: inr(emi),
			interest: '₹3,750',
			balance: '₹5,00,000',
			total: inr(totalPaid - L)
		}
	};
}

const guessCards = (revealed: boolean): Entities => ({
	g0: card(180, 200, '₹8,333', {
		w: 180,
		h: 70,
		size: 26,
		crossed: revealed,
		tone: revealed ? 'muted' : undefined
	}),
	g1: card(400, 200, '₹12,083', {
		w: 180,
		h: 70,
		size: 26,
		crossed: revealed,
		tone: revealed ? 'muted' : undefined
	}),
	g2: card(620, 200, '₹10,379', { w: 180, h: 70, size: 26, tone: revealed ? 'result' : undefined }),
	...(revealed
		? {
				c0: text(180, 270, 'forgets the interest', { size: 16, tone: 'muted' }),
				c1: text(400, 270, 'too much interest', { size: 16, tone: 'muted' }),
				c2: text(620, 270, 'the real EMI', { size: 16, tone: 'result' })
			}
		: {})
});

const caseStudy: CaseStudyInput = {
	category: 'money',
	uses: ['simple-and-compound-interest', 'geometric-progressions'],
	lesson: {
		id: 'loan-emi',
		title: 'Where does a loan EMI come from?',
		summary:
			'Borrow ₹5,00,000 at 9% a year for 5 years and you pay ₹10,379 a month. See exactly where that number comes from.',
		level: 'advanced',
		minutes: 7,
		version: 1,
		metrics: [
			{ key: 'emi', label: 'EMI' },
			{ key: 'interest', label: 'Interest' },
			{ key: 'balance', label: 'Still owed' },
			{ key: 'total', label: 'Total interest' }
		],
		steps: [
			{
				short: 'The loan',
				chapter: 'problem',
				title: 'How much do you pay each month?',
				body: [
					'A family borrows ₹5,00,000 (5 lakh rupees) from a bank to buy a car. The bank charges <b>interest</b> of 9% a year: extra money for lending.',
					'They will pay it back in <b>equal monthly payments</b> over 5 years, which is 60 months. Each payment is called an <b>EMI</b>, short for "equated monthly instalment". How big is each EMI?'
				],
				changes: ['+ bank', '+ family', '+ two arrows', '+ grid of 60 months'],
				metrics: { emi: '?', interest: '?', balance: '₹5,00,000', total: '?' },
				scene: {
					entities: {
						...bank(),
						f0: counter(640, 190, { style: 'person', r: 44, tone: 'blue' }),
						f1: counter(715, 205, { style: 'person', r: 32, tone: 'teal' }),
						fL: text(675, 270, 'family', { size: 18, tone: 'muted' }),
						give: segment(225, 160, 585, 160, { tone: 'blue', width: 3, arrow: 'end' }),
						giveL: text(405, 138, '₹5,00,000 now', { size: 20, tone: 'blue' }),
						back: segment(585, 235, 225, 235, { tone: 'unknown', width: 3, arrow: 'end' }),
						backL: text(405, 213, '₹ ? every month', { size: 20, tone: 'unknown' }),
						...months()
					}
				}
			},
			{
				short: 'Monthly interest',
				chapter: 'explore',
				title: '9% a year is 0.75% a month',
				body: [
					'Banks work out interest every month. 9% a year shared over 12 months is 9 ÷ 12 = <b>0.75% a month</b>, or 0.0075 as a decimal.',
					"In month 1 the family owes ₹5,00,000. That month's interest is 0.0075 × 5,00,000 = <b>₹3,750</b>. Each EMI pays the month's interest first. The rest pays off part of the loan."
				],
				changes: [
					'− bank, family and grid',
					'+ monthly rate',
					'+ loan bar',
					'+ EMI split into interest and the rest'
				],
				metrics: { emi: '?', interest: '₹3,750', balance: '₹5,00,000', total: '?' },
				scene: {
					entities: {
						rate: text(400, 60, '9% a year ÷ 12 = 0.75% a month', { size: 26, tone: 'accent' }),
						owe: bar(100, 140, 600, 1, {
							h: 50,
							shaded: 1,
							tone: 'blue',
							label: 'owed in month 1: ₹5,00,000'
						}),
						calc: text(400, 225, '0.0075 × 5,00,000 = ₹3,750', { size: 22, tone: 'error' }),
						eT: text(400, 290, 'EMI = ?', { size: 22, tone: 'unknown' }),
						...split(100, 315, 600, SCHEDULE[0]!.interest),
						iL: text(100, 395, 'interest ₹3,750', { size: 18, tone: 'error', anchor: 'start' }),
						pL: text(700, 395, 'the rest pays off the loan', {
							size: 18,
							tone: 'result',
							anchor: 'end'
						})
					}
				}
			},
			{
				short: 'Your guess',
				chapter: 'predict',
				title: 'Guess the EMI',
				body: ['Here are three numbers people often get for the EMI. Which one is right?'],
				revealBody: [
					'The EMI is <b>₹10,379</b>. It is more than ₹8,333 because of interest. It is less than ₹12,083 because the amount owed keeps shrinking, so the interest does too. The next steps show where ₹10,379 comes from.'
				],
				changes: [
					'− bars',
					'+ three cards',
					'~ (after the reveal) right card green, others crossed'
				],
				metrics: { emi: '?', interest: '₹3,750', balance: '₹5,00,000', total: '?' },
				predict: {
					question: 'The EMI is…',
					choices: [
						{ text: '₹10,379', correct: true },
						{
							text: '₹8,333',
							hint: 'That is ₹5,00,000 ÷ 60. It pays back the loan but forgets the interest.'
						},
						{
							text: '₹12,083',
							hint: 'That charges 9% a year on the full ₹5,00,000 for all 5 years. But each EMI pays off some of the loan, so later months charge interest on less.'
						}
					]
				},
				scene: { entities: guessCards(false) },
				live: ({ revealed }) =>
					revealed
						? {
								scene: { entities: guessCards(true) },
								metrics: { emi: '₹10,379', interest: '₹3,750', balance: '₹5,00,000', total: '?' }
							}
						: {}
			},
			{
				short: 'Month by month',
				chapter: 'explore',
				title: 'Watch the loan shrink',
				body: [
					'Move the slider through the 60 months. The EMI stays ₹10,379 every month, but how it splits changes.',
					'In month 1, ₹3,750 is interest and ₹6,629 pays off the loan. By month 60, only ₹77 is interest. As the amount owed shrinks, so does the interest on it.'
				],
				callout: {
					kind: 'warn',
					text: 'Halfway through the time is not halfway paid. After month 30, the family still owes about ₹2,77,903, more than half the loan, because early EMIs are mostly interest.'
				},
				changes: ['− cards', '+ graph of what is still owed', '+ EMI split for the chosen month'],
				metrics: monthScene(1).metrics,
				interact: {
					kind: 'slider',
					controls: [{ key: 'm', label: 'month', min: 1, max: 60, step: 1, value: 1 }]
				},
				scene: { entities: monthScene(1).entities },
				live: (vars) => {
					const s = monthScene(Math.min(60, Math.max(1, Math.round(Number(vars.m ?? 1)))));
					return { scene: { entities: s.entities }, metrics: s.metrics };
				}
			},
			{
				short: 'Grow to the end',
				chapter: 'derive',
				title: 'Let every rupee grow to the end',
				body: [
					'Here is a fair way to compare money paid at different times. Imagine every amount keeps growing at 0.75% a month until the end of month 60.',
					'Unpaid, the loan would grow to $500000 \\times 1.0075^{60} \\approx$ ₹7,82,841. Call the EMI $P$. The first EMI grows for 59 months, the next for 58, and the last one not at all. To clear the loan, the grown EMIs must add up to the grown loan.'
				],
				changes: [
					'− graph',
					'+ the loan growing to month 60',
					'+ six EMI cards with growth factors'
				],
				metrics: { emi: '?', interest: '₹3,750', balance: '₹5,00,000', total: '?' },
				scene: { entities: timeline() }
			},
			{
				short: 'A geometric series',
				chapter: 'derive',
				title: 'Add up a geometric progression',
				body: [
					'Add the grown EMIs: $P + 1.0075P + 1.0075^2P + \\dots + 1.0075^{59}P$. Each term is 1.0075 times the one before, so this is a <b>geometric progression</b> (GP) with 60 terms.',
					'The GP sum gives $P \\times \\dfrac{1.0075^{60} - 1}{0.0075} \\approx 75.424 \\times P$. Set it equal to the grown loan: $75.424 \\times P = 782841$. So $P \\approx$ <b>₹10,379</b>.'
				],
				callout: {
					kind: 'concept',
					text: 'EMI $= \\dfrac{L \\times r \\times (1+r)^n}{(1+r)^n - 1}$, where $L$ is the loan, $r$ the monthly rate and $n$ the number of months.'
				},
				changes: ['− timeline', '+ panel of working'],
				metrics: { emi: '₹10,379', interest: '₹3,750', balance: '₹5,00,000', total: '?' },
				scene: {
					entities: {
						calc: panel(
							130,
							40,
							540,
							[
								'$S = P + 1.0075P + \\dots + 1.0075^{59}P$',
								'$S = P \\times \\dfrac{1.0075^{60} - 1}{0.0075}$',
								'$S \\approx 75.424 \\times P$',
								'$75.424 \\times P = 782841$',
								'$P \\approx 782841 \\div 75.424 \\approx 10379$'
							],
							{ size: 22, lineH: 54, highlight: 4 }
						)
					}
				}
			},
			{
				short: 'Longer loans',
				chapter: 'explore',
				title: 'Smaller EMI, more interest',
				body: [
					'Switch the length of the loan. A longer loan gives a smaller EMI, because the ₹5,00,000 is spread over more months. But interest is charged for longer too.',
					'Over 5 years, the family pays 60 × ₹10,379.18 ≈ ₹6,22,751 in all, so ₹1,22,751 is interest. Over 20 years, the EMI drops to ₹4,499, but the interest grows to about ₹5,79,671, more than the loan itself.'
				],
				callout: {
					kind: 'tip',
					text: 'Lenders usually show the rate, the EMI and the total amount payable before you sign. This case shows how those numbers are linked; it is not advice on whether to borrow.'
				},
				changes: [
					'− panel of working',
					'+ chart of loan and interest',
					'+ panel for the chosen length'
				],
				metrics: lengthScene(5).metrics,
				interact: {
					kind: 'toggle',
					key: 'years',
					label: 'Loan length',
					value: '5',
					options: YEARS.map((y) => ({ value: String(y), label: `${y} years` }))
				},
				scene: { entities: lengthScene(5).entities },
				live: (vars) => {
					const y = Number(vars.years ?? 5);
					const s = lengthScene(YEARS.includes(y) ? y : 5);
					return { scene: { entities: s.entities }, metrics: s.metrics };
				}
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>9% a year is 0.75% a month. Each EMI pays that month\'s interest first, then pays off some of the loan.</li><li>Early EMIs are mostly interest; later ones mostly pay off the loan.</li><li>Grow everything to the end: the EMIs form a geometric progression whose sum must match the grown loan.</li><li>₹5,00,000 at 9% for 5 years: EMI ₹10,379, total interest ₹1,22,751. Longer loans: smaller EMI, more interest.</li></ul>',
					'<b>Maths used:</b> simple and compound interest (interest on what is owed, month after month) and geometric progressions (the sum of the grown EMIs).'
				],
				changes: ['− chart', '+ grid of 60 paid months', '+ formula'],
				metrics: { emi: '₹10,379', interest: '₹77', balance: '₹0', total: '₹1,22,751' },
				scene: {
					entities: {
						formula: text(400, 110, 'EMI $= \\dfrac{L \\times r \\times (1+r)^n}{(1+r)^n - 1}$', {
							size: 28,
							tone: 'result'
						}),
						...months(60),
						paid: text(400, 220, '60 × ₹10,379.18 ≈ ₹6,22,751 paid in all', { size: 20 })
					}
				}
			}
		]
	}
};

export default caseStudy;
