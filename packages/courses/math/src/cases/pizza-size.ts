import type { Entity } from '@dfs/engine';
import { circle, counter, panel, pie, segment, text } from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Storyboard: curriculum/cases/pizza-size.md
 * A pizza is a crust (1-part pie), the topping cut into 8 slices and six
 * pepperoni counters, all scaled from the diameter in inches. Pizzas keep the
 * ids A (the single pizza) and B, C, D, E (smaller ones), so they grow,
 * shrink and slide between steps.
 */

type Entities = Record<string, Entity>;

const PEPPERONI = [
	[0.45, 0.25],
	[-0.4, 0.35],
	[0.1, -0.5],
	[-0.5, -0.25],
	[0.5, -0.3],
	[-0.05, 0.6]
];

/** Pizza `id` of diameter `d` inches centred at (cx, cy), `ppi` scene units per inch. */
function pizza(id: string, cx: number, cy: number, d: number, ppi: number): Entities {
	const r = (d / 2) * ppi;
	const out: Entities = {
		[`${id}crust`]: pie(cx, cy, r, 1, { shaded: 1, tone: 'accent' }),
		[`${id}top`]: pie(cx, cy, r * 0.86, 8, { shaded: 8, tone: 'given' })
	};
	PEPPERONI.forEach(([dx, dy], i) => {
		out[`${id}p${i}`] = counter(cx + dx! * r * 0.86, cy + dy! * r * 0.86, {
			r: Math.max(2, r * 0.09),
			tone: 'error'
		});
	});
	return out;
}

const area = (d: number) => Math.PI * (d / 2) ** 2;
const sq = (v: number) => `${(Math.round(v * 10) / 10).toFixed(1)} sq in`;
const signed = (v: number) =>
	`${v >= 0 ? '+' : '−'}${(Math.round(Math.abs(v) * 10) / 10).toFixed(1)} sq in`;

/** Step 1–3 layout: one 12-inch and two 8-inch at 15 units per inch. */
function deal(): Entities {
	return {
		...pizza('A', 210, 200, 12, 15),
		...pizza('B', 500, 200, 8, 15),
		...pizza('C', 660, 200, 8, 15)
	};
}

const across = (): Entities => ({
	dA: segment(120, 200, 300, 200, { tone: 'ink', width: 2.5, dashed: true }),
	dB: segment(440, 200, 560, 200, { tone: 'ink', width: 2.5, dashed: true }),
	dC: segment(600, 200, 720, 200, { tone: 'ink', width: 2.5, dashed: true })
});

const captions = (): Entities => ({
	same: text(400, 50, 'same price', { size: 22, tone: 'given' }),
	capA: text(210, 325, '12 inches across', { size: 18, tone: 'ink' }),
	capB: text(580, 300, '8 inches across, each', { size: 18, tone: 'ink' })
});

const radii = (): Entities => ({
	dA: segment(210, 200, 300, 200, { tone: 'ink', width: 3 }),
	dB: segment(500, 200, 560, 200, { tone: 'ink', width: 3 }),
	dC: segment(660, 200, 720, 200, { tone: 'ink', width: 3 }),
	rA: text(210, 94, 'r = 6', { size: 16, tone: 'ink' }),
	rB: text(500, 124, 'r = 4', { size: 16, tone: 'ink' }),
	rC: text(660, 124, 'r = 4', { size: 16, tone: 'ink' })
});

/** Step 4: single pizza of diameter D against two 8-inch. */
function grow(D: number): Entities {
	const diff = area(D) - 2 * area(8);
	const verdict =
		Math.abs(diff) < 3
			? { t: 'about the same', tone: 'given' as const }
			: diff > 0
				? { t: 'one pizza wins', tone: 'result' as const }
				: { t: 'two pizzas win', tone: 'error' as const };
	return {
		...pizza('A', 200, 215, D, 15),
		...pizza('B', 520, 215, 8, 15),
		...pizza('C', 680, 215, 8, 15),
		ring: circle(200, 215, (8 * Math.SQRT2 * 15) / 2, { tone: 'ink', dashed: true }),
		ringL: text(200, 40, 'dashed ring: same as two 8-inch', {
			size: 15,
			tone: 'muted',
			bold: false
		}),
		capA: text(200, 380, `${D} inches across`, { size: 18, tone: 'ink' }),
		capB: text(600, 310, '8 inches across, each', { size: 18, tone: 'ink' }),
		verdict: text(600, 360, verdict.t, { size: 24, tone: verdict.tone })
	};
}

const ROOT2 = [
	'one big = two small',
	'$\\pi R^2 = 2 \\times \\pi r^2$',
	'$R^2 = 2r^2$',
	'$R = \\sqrt{2} \\times r \\approx 1.41\\,r$',
	'$1.41 \\times 8 \\approx 11.3$ inches',
	'$1.41 \\times 12 \\approx 17$ inches'
];

const study: CaseStudyInput = {
	category: 'world',
	uses: ['area-of-a-circle', 'squares-cubes-and-roots'],
	lesson: {
		id: 'pizza-size',
		title: 'One big pizza or two small ones?',
		summary:
			'Two 8-inch pizzas sound like more than one 12-inch. The area of a circle says otherwise.',
		level: 'intermediate',
		minutes: 6,
		version: 1,
		metrics: [
			{ key: 'one', label: 'One pizza' },
			{ key: 'two', label: 'Two pizzas' },
			{ key: 'extra', label: 'Difference' }
		],
		steps: [
			{
				short: 'Pizza deal',
				chapter: 'problem',
				title: 'One big pizza or two small ones?',
				body: [
					'A pizza shop sells one <b>12-inch</b> pizza or two <b>8-inch</b> pizzas for the same price. Which deal gives you more pizza?',
					'Pizza sizes are sold in <b>inches</b>, even in India. An inch is 2.54 cm, so 12 inches is about 30 cm and 8 inches is about 20 cm. The size is the <b>diameter</b>: the distance straight across, through the centre.'
				],
				changes: ['+ one 12-inch pizza', '+ two 8-inch pizzas'],
				metrics: { one: '?', two: '?', extra: '?' },
				scene: { entities: { ...deal(), ...across(), ...captions() } }
			},
			{
				short: 'Your guess',
				chapter: 'predict',
				title: 'Which is more pizza?',
				body: [
					'The two small pizzas measure 8 + 8 = 16 inches across in total. The big one is only 12. But you eat the top of the pizza, not its width.'
				],
				revealBody: ["The <b>one 12-inch pizza</b> wins. Let's check with areas."],
				changes: ['+ 8 + 8 = 16 inches'],
				metrics: { one: '?', two: '?', extra: '?' },
				predict: {
					question: 'Which deal gives more pizza to eat?',
					choices: [
						{
							text: 'Two 8-inch pizzas',
							hint: 'Adding widths compares lengths. Pizza is a surface: compare areas.'
						},
						{ text: 'One 12-inch pizza', correct: true },
						{ text: 'They are the same', hint: 'Work out each area with $\\pi r^2$ and compare.' }
					]
				},
				scene: {
					entities: {
						...deal(),
						...across(),
						...captions(),
						sum: text(580, 340, '8 + 8 = 16 inches', { size: 18, tone: 'given' })
					}
				}
			},
			{
				short: 'Areas',
				chapter: 'derive',
				title: 'Area = π r²',
				body: [
					'The area of a circle is $\\pi r^2$, where $r$ is the <b>radius</b>, half the diameter. The 12-inch pizza has $r = 6$, so its area is $\\pi \\times 6^2 \\approx 113.1$ square inches (about 730 cm²).',
					'Each 8-inch pizza has $r = 4$: $\\pi \\times 4^2 \\approx 50.3$ square inches. Two make about 100.5. The big pizza is $36\\pi$ against $32\\pi$: <b>one-eighth more pizza</b>.'
				],
				callout: {
					kind: 'warn',
					text: 'Compare areas, not diameters. The two small pizzas are 16 inches across together, yet they hold less than one 12-inch pizza.'
				},
				changes: ['+ radii', '+ areas'],
				metrics: { one: '113.1 sq in', two: '100.5 sq in', extra: '+12.6 sq in' },
				scene: {
					entities: {
						...deal(),
						...radii(),
						...captions(),
						aA: text(210, 370, '113.1 sq in', { size: 22, tone: 'result' }),
						aB: text(580, 345, '2 × 50.3 = 100.5 sq in', { size: 22, tone: 'given' })
					}
				}
			},
			{
				short: 'Grow the pizza',
				chapter: 'explore',
				title: 'When does one pizza match two?',
				body: [
					'Drag the slider to change the size of the single pizza. The two 8-inch pizzas stay the same.',
					'The dashed ring shows the size where one pizza holds as much as the two small ones. It is about <b>11.3 inches</b>, not 16.'
				],
				changes: ['~ single pizza follows the slider', '+ dashed equal-area ring'],
				metrics: { one: '113.1 sq in', two: '100.5 sq in', extra: '+12.6 sq in' },
				interact: {
					kind: 'slider',
					controls: [
						{ key: 'd', label: 'Single pizza (inches)', min: 8, max: 18, step: 0.5, value: 12 }
					]
				},
				scene: { entities: grow(12) },
				live: (vars) => {
					const D = Math.round(Number(vars.d) * 2) / 2;
					return {
						scene: { entities: grow(D) },
						metrics: {
							one: sq(area(D)),
							two: sq(2 * area(8)),
							extra: signed(area(D) - 2 * area(8))
						}
					};
				}
			},
			{
				short: 'The √2 rule',
				chapter: 'derive',
				title: 'Two pizzas in one',
				body: [
					'For one pizza of radius $R$ to match two of radius $r$: $\\pi R^2 = 2 \\times \\pi r^2$. Divide both sides by π: $R^2 = 2r^2$. Take the square root of both sides: $R = \\sqrt{2} \\times r \\approx 1.41 \\times r$.',
					'So one pizza about 1.41 times as wide matches two. Two 12-inch pizzas match one 17-inch. An <b>18-inch</b> pizza (254.5 sq in) beats two 12-inch pizzas (226.2 sq in).'
				],
				changes: ['~ pizzas: one 18-inch and two 12-inch', '+ panel'],
				metrics: { one: '254.5 sq in', two: '226.2 sq in', extra: '+28.3 sq in' },
				scene: {
					entities: {
						...pizza('A', 120, 220, 18, 10),
						...pizza('B', 290, 220, 12, 10),
						...pizza('C', 420, 220, 12, 10),
						capA: text(120, 345, '18 in: 254.5', { size: 18, tone: 'result' }),
						capB: text(355, 345, '2 × 113.1 = 226.2', { size: 18, tone: 'given' }),
						calc: panel(500, 80, 270, ROOT2, { highlight: 3 })
					}
				}
			},
			{
				short: 'Twice as wide',
				chapter: 'insight',
				title: 'Twice as wide, four times the pizza',
				body: [
					"A 16-inch pizza is twice as wide as an 8-inch one. Its area is $\\pi \\times 8^2 \\approx 201.1$ square inches: <b>four times</b> the 8-inch pizza's 50.3.",
					'Doubling the radius multiplies the area by $2 \\times 2 = 4$, because the radius is squared.'
				],
				callout: {
					kind: 'tip',
					text: 'To compare deals, divide each price by its area. The one with fewer rupees (or dollars) per square inch gives more pizza for your money.'
				},
				changes: ['~ one 16-inch pizza', '~ four 8-inch pizzas'],
				metrics: { one: '201.1 sq in', two: '—', extra: '×4' },
				scene: {
					entities: {
						...pizza('A', 210, 210, 16, 12),
						...pizza('B', 510, 150, 8, 12),
						...pizza('C', 630, 150, 8, 12),
						...pizza('D', 510, 270, 8, 12),
						...pizza('E', 630, 270, 8, 12),
						capA: text(210, 345, '16 inches: 201.1 sq in', { size: 18, tone: 'result' }),
						capB: text(570, 360, '4 × 50.3 = 201.1 sq in', { size: 18, tone: 'given' })
					}
				}
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>Pizza size is the diameter; the amount you eat is the area, $\\pi r^2$.</li><li>One 12-inch (113.1 sq in) beats two 8-inch (100.5 sq in).</li><li>One pizza matches two when it is $\\sqrt{2} \\approx 1.41$ times as wide.</li><li>Twice as wide means four times the pizza.</li><li>Maths used: area of a circle; squares and roots.</li></ul>'
				],
				callout: {
					kind: 'insight',
					text: 'The same rule works for anything round: a wider pipe carries far more water, and a wider plate holds far more food.'
				},
				changes: ['+ summary'],
				metrics: { one: '113.1 sq in', two: '100.5 sq in', extra: '+12.6 sq in' },
				scene: {
					entities: {
						...pizza('A', 210, 200, 12, 12),
						...pizza('B', 500, 200, 8, 12),
						...pizza('C', 640, 200, 8, 12),
						capA: text(210, 310, '12 in: 113.1 sq in', { size: 20, tone: 'result' }),
						capB: text(570, 310, '2 × 8 in: 100.5 sq in', { size: 20, tone: 'given' })
					}
				}
			}
		]
	}
};

export default study;
