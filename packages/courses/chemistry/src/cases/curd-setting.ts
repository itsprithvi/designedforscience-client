import type { Entity } from '@dfs/engine';
import { glass, phScale } from '@dfs/kit-chem-2d';
import { counter, panel, segment, text } from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Storyboard: curriculum/cases/curd-setting.md
 * Milk and curd are kit beakers (milk a creamy liquid, set curd drawn as a
 * tall `solid` layer). Casein is 12 counters that keep their ids (c0…c11)
 * and slide from a spread-out grid into one clump as the pH falls; starter
 * bacteria are small teal counters. The pH scale is the kit's phScale.
 *
 * Numbers (python3): milk about pH 6.7, set curd about pH 4.5 (typical
 * values). 6.7 − 4.5 = 2.2 steps; 10^2 = 100, 10^0.2 = 1.585, so
 * 10^2.2 = 158 ≈ 160 times as many H⁺ (6.7 ÷ 4.5 = 1.49 is the wrong
 * guess). Slider: pH 6.0 → 5.0×, 5.5 → 15.8×, 5.2 → 31.6×, 5.0 → 50.1×,
 * 4.6 → 126×. Casein starts to clump at about pH 5.2 and has set by about
 * pH 4.6. Lactose to lactic acid: C12H22O11 + H2O → 4 C3H6O3
 * (C 12 = 12, H 24 = 24, O 12 = 12).
 */

type Entities = Record<string, Entity>;

const MILK = 6.7;
const CURD = 4.5;
const MILK_COLOUR = '#f3efe2';
const CURD_COLOUR = '#efe8d2';

/** How many times as many H⁺ as milk, for a pH p. */
const times = (p: number) => 10 ** (MILK - p);
const fmtTimes = (p: number) => {
	const t = times(p);
	return t < 10 ? t.toFixed(1) : `${Math.round(t)}`;
};
const f1 = (p: number) => p.toFixed(1);

const caseinWord = (p: number) =>
	p >= 5.2 ? 'spread out' : p > 4.6 ? 'clumping' : 'set into curd';

// ── Two beakers: milk and curd ──────────────────────────────────────────────
function pair(curdLabel: string): Entities {
	return {
		milk: glass('beaker', 170, 280, {
			w: 140,
			h: 150,
			fill: 0.7,
			liquid: MILK_COLOUR,
			liquidAlpha: 0.9,
			label: 'milk: pH 6.7'
		}),
		curd: glass('beaker', 630, 280, {
			w: 140,
			h: 150,
			fill: 0.7,
			liquid: CURD_COLOUR,
			liquidAlpha: 0.9,
			solid: 0.65,
			solidColor: CURD_COLOUR,
			label: curdLabel
		})
	};
}

// ── Step 1: the question ────────────────────────────────────────────────────
function question(): Entities {
	return {
		...pair('curd: pH 4.5'),
		arrow: segment(270, 205, 530, 205, { arrow: 'end', width: 3, tone: 'accent' }),
		add: text(400, 170, 'add 1 spoon of curd', { size: 17 }),
		wait: text(400, 240, 'keep warm, 6–8 hours', { size: 16, bold: false }),
		q: text(400, 60, 'How many times more acidic is the curd?', { size: 22, tone: 'unknown' }),
		scale: phScale(40, 370, 720, { value: MILK, valueLabel: 'milk 6.7' })
	};
}

// ── Step 2: bacteria make lactic acid ───────────────────────────────────────
const BUGS: [number, number][] = [
	[120, 200],
	[200, 180],
	[270, 215],
	[150, 260],
	[235, 270],
	[110, 310],
	[190, 315],
	[275, 300]
];

function bacteria(): Entities {
	const out: Entities = {
		pot: glass('beaker', 195, 340, {
			w: 230,
			h: 220,
			fill: 0.85,
			liquid: MILK_COLOUR,
			liquidAlpha: 0.9,
			label: 'warm milk + starter'
		}),
		facts: panel(
			400,
			60,
			370,
			[
				'Starter: bacteria from old curd',
				'Their food: lactose, the milk sugar',
				'What they make: lactic acid',
				'More lactic acid: the pH falls'
			],
			{ title: 'Who makes the acid?', size: 17, highlight: 2 }
		),
		eq: text(590, 290, '$\\ce{C12H22O11 + H2O -> 4C3H6O3}$', { size: 22, w: 360 }),
		eqL: text(590, 330, 'lactose + water → lactic acid', { size: 16, bold: false, w: 360 }),
		key: text(590, 395, 'teal dot: bacteria (drawn huge)', { size: 15, bold: false, w: 360 })
	};
	BUGS.forEach(([x, y], i) => (out[`b${i}`] = counter(x, y, { r: 8, tone: 'teal' })));
	return out;
}

// ── Steps 3 and 4: how many times? ──────────────────────────────────────────
function compare(revealed: boolean): Entities {
	const out = pair('curd: pH 4.5');
	if (revealed) {
		out.arrow = segment(530, 205, 270, 205, { arrow: 'end', width: 3, tone: 'accent' });
		out.mid = text(400, 160, 'about 160 × as many $\\ce{H+}$', {
			size: 20,
			tone: 'accent',
			w: 320
		});
	} else out.mid = text(400, 200, '?', { size: 72, tone: 'unknown' });
	return out;
}

const SX = 40;
const SW = 720;
const cellX = (p: number) => SX + (p + 0.5) * (SW / 15);

function working(): Entities {
	return {
		work: panel(
			SX,
			30,
			SW,
			[
				'$6.7 - 4.5 = 2.2$ steps down the scale',
				'2 whole steps: $10 \\times 10 = 100$ times',
				'the last 0.2 of a step: $10^{0.2} \\approx 1.6$ times',
				'$10^{2.2} = 100 \\times 1.6 \\approx 160$ times'
			],
			{ title: 'Milk to curd', size: 18, highlight: 3 }
		),
		scale: phScale(SX, 290, SW, { items: [CURD, MILK], itemLabels: ['curd 4.5', 'milk 6.7'] }),
		jump: segment(cellX(MILK), 400, cellX(CURD), 400, { arrow: 'end', width: 3, tone: 'accent' }),
		jumpL: text(cellX(MILK) + 20, 400, '≈ 160 × as many $\\ce{H+}$', {
			size: 18,
			anchor: 'start',
			tone: 'accent',
			w: 260
		})
	};
}

// ── Step 5: the casein clumps ───────────────────────────────────────────────
/** Spread-out casein: a loose 4 × 3 grid in the bowl. */
const SPREAD: [number, number][] = Array.from({ length: 12 }, (_, i) => [
	90 + 70 * (i % 4) + (Math.floor(i / 4) % 2) * 20,
	190 + 70 * Math.floor(i / 4)
]);
/** Set curd: the same particles touching in one net. */
const CLUMP: [number, number][] = Array.from({ length: 12 }, (_, i) => [
	140 + 34 * (i % 4) + (Math.floor(i / 4) % 2) * 17,
	245 + 30 * Math.floor(i / 4)
]);

function caseinBowl(p: number): Entities {
	const t = Math.max(0, Math.min(1, (5.2 - p) / 0.6));
	const out: Entities = {
		bowl: glass('beaker', 200, 390, {
			w: 300,
			h: 270,
			fill: 0.85,
			liquid: MILK_COLOUR,
			liquidAlpha: 0.7,
			label: ''
		})
	};
	SPREAD.forEach(([x0, y0], i) => {
		const [x1, y1] = CLUMP[i]!;
		out[`c${i}`] = counter(x0 + (x1 - x0) * t, y0 + (y1 - y0) * t, {
			r: 16,
			tone: 'given',
			text: p >= 5.2 ? '−' : ''
		});
	});
	return out;
}

function clumping(raw: number) {
	const p = Math.round(Math.max(CURD, Math.min(MILK, raw)) * 10) / 10;
	return {
		scene: {
			entities: {
				...caseinBowl(p),
				facts: panel(
					400,
					70,
					380,
					[
						`pH: ${f1(p)}`,
						`$\\ce{H+}$: ${fmtTimes(p)} × as many as milk`,
						`Casein: ${caseinWord(p)}`
					],
					{ title: 'Casein in the milk', size: 18, highlight: 2 }
				),
				scale: phScale(400, 330, 375, { value: p, valueLabel: `pH ${f1(p)}` }),
				key: text(590, 400, 'yellow ball: casein (milk protein)', { size: 15, bold: false, w: 380 })
			}
		},
		metrics: { ph: f1(p), times: `${fmtTimes(p)} ×`, casein: caseinWord(p) }
	};
}

// ── Step 6: curd and paneer ─────────────────────────────────────────────────
function twoWays(): Entities {
	return {
		curd: glass('beaker', 200, 300, {
			w: 150,
			h: 160,
			fill: 0.7,
			liquid: CURD_COLOUR,
			liquidAlpha: 0.9,
			solid: 0.65,
			solidColor: CURD_COLOUR,
			label: 'curd'
		}),
		paneer: glass('beaker', 600, 300, {
			w: 150,
			h: 160,
			fill: 0.7,
			liquid: '#e6e9c4',
			liquidAlpha: 0.6,
			solid: 0.3,
			solidColor: '#f6f2e4',
			label: 'paneer and whey'
		}),
		curdHow: text(200, 360, 'bacteria make the acid', { size: 16, bold: false }),
		curdTime: text(200, 390, 'slowly: 6–8 hours', { size: 16, bold: false }),
		panHow: text(600, 360, 'lemon juice adds the acid', { size: 16, bold: false }),
		panTime: text(600, 390, 'fast: about a minute, in hot milk', { size: 16, bold: false }),
		top: text(400, 70, 'Two ways to add acid to milk', { size: 22 })
	};
}

const START = { ph: '6.7', times: '?', casein: 'spread out' };
const DONE = { ph: '4.5', times: '≈ 160 ×', casein: 'set into curd' };

const study: CaseStudyInput = {
	category: 'kitchen',
	uses: ['ph-scale', 'acids-and-bases-around-us'],
	lesson: {
		id: 'curd-setting',
		title: 'How milk turns into curd',
		summary:
			'Stir a spoon of curd into warm milk and by morning the whole pot has set. Bacteria make an acid, the pH falls, and the milk protein clumps.',
		level: 'beginner',
		minutes: 6,
		version: 1,
		requires: [],
		metrics: [
			{ key: 'ph', label: 'pH' },
			{ key: 'times', label: 'H⁺ compared with milk' },
			{ key: 'casein', label: 'Casein' }
		],
		steps: [
			{
				short: 'Milk to curd',
				chapter: 'problem',
				title: 'How much more acidic is curd than milk?',
				body: [
					'To set curd (dahi), you stir one spoon of old curd into warm milk and leave it covered. By morning the runny milk has turned thick and sour.',
					'Fresh milk has a pH of about 6.7. Set curd is about pH 4.5. How many times as many hydrogen ions, $\\ce{H+}$, does the curd hold?'
				],
				callout: {
					kind: 'concept',
					text: 'pH counts hydrogen ions: the lower the pH, the more $\\ce{H+}$ in each drop.'
				},
				changes: ['+ milk at pH 6.7', '+ set curd', '+ the question'],
				metrics: START,
				scene: { entities: question() }
			},
			{
				short: 'Who makes the acid?',
				chapter: 'insight',
				title: 'Tiny bacteria turn milk sugar into lactic acid',
				body: [
					'The spoon of curd is full of living <b>bacteria</b>, tiny living things too small to see. They are the helpful kind. In warm milk they feed on lactose, the sugar in milk.',
					'As they feed, they make <b>lactic acid</b>, the acid that makes curd sour. The more acid they make, the lower the pH falls.'
				],
				callout: {
					kind: 'insight',
					text: 'Warmth matters: the bacteria work best at about 30 to 40 °C. In a cold kitchen curd takes much longer to set.'
				},
				changes: ['− the two beakers', '+ bacteria in warm milk', '+ lactose → lactic acid'],
				metrics: { ph: 'falling', times: '?', casein: 'spread out' },
				scene: { entities: bacteria() }
			},
			{
				short: 'Your guess',
				chapter: 'predict',
				title: 'Milk at pH 6.7, curd at pH 4.5',
				body: ['The two pH numbers are only 2.2 apart. Make a guess before you work it out.'],
				revealBody: [
					'<b>About 160 times</b> as many. Each whole step down the pH scale is 10 times as many $\\ce{H+}$, so 2.2 steps is far more than 2.2 times.'
				],
				changes: ['− the bacteria', '+ milk and curd', '~ (after you answer) the 160 × arrow'],
				metrics: { ph: '6.7 and 4.5', times: '?', casein: '?' },
				predict: {
					question: 'Curd (pH 4.5) holds how many times as many H⁺ as milk (pH 6.7)?',
					choices: [
						{
							text: 'About 2 times: the pH numbers are 2.2 apart',
							hint: 'pH does not go up in equal steps. Each whole step down is 10 times as many H⁺.'
						},
						{
							text: 'About 1.5 times, because 6.7 ÷ 4.5 ≈ 1.5',
							hint: 'Dividing the pH numbers doesn’t compare the ions. Count steps down the scale instead.'
						},
						{ text: 'About 160 times', correct: true },
						{
							text: 'Fewer, because 4.5 is smaller than 6.7',
							hint: 'A lower pH means more acidic, so the curd has more H⁺, not fewer.'
						}
					]
				},
				scene: { entities: compare(false) },
				live: ({ revealed }) =>
					revealed
						? {
								scene: { entities: compare(true) },
								metrics: { ph: '6.7 and 4.5', times: '≈ 160 ×', casein: '?' }
							}
						: {}
			},
			{
				short: 'Count the steps',
				chapter: 'derive',
				title: '2.2 steps down the scale is about 160 times',
				body: [
					'From milk to curd is $6.7 - 4.5 = 2.2$ steps down the pH scale. Two whole steps give $10 \\times 10 = 100$ times as many $\\ce{H+}$.',
					'The last 0.2 of a step adds a little more: $10^{0.2}$ is about 1.6 (a calculator gives it). So curd holds $10^{2.2} \\approx 100 \\times 1.6 =$ <b>about 160 times</b> as many hydrogen ions as milk.'
				],
				callout: {
					kind: 'tip',
					text: 'Both pH values are typical. Fresh milk is pH 6.6 to 6.8, and curd is pH 4.2 to 4.6, sourer the longer it stands.'
				},
				changes: ['− the beakers', '+ pH scale with milk and curd', '+ the working'],
				metrics: { ph: '6.7 and 4.5', times: '≈ 160 ×', casein: '?' },
				scene: { entities: working() }
			},
			{
				short: 'Watch it set',
				chapter: 'explore',
				title: 'As the pH falls, the milk protein clumps',
				body: [
					'Milk holds a protein called <b>casein</b>, as tiny particles. At pH 6.7 each one carries a small negative charge, so they push each other apart and stay spread through the milk.',
					'Drag the slider to lower the pH. The extra $\\ce{H+}$ cancel the charge. From about pH 5.2 the particles start to stick together, and by about pH 4.6 they form <b>one soft net</b> that traps the water: set curd.'
				],
				changes: ['+ casein particles in milk', '+ slider: the pH', '~ the particles clump'],
				metrics: clumping(MILK).metrics,
				interact: {
					kind: 'slider',
					controls: [
						{ key: 'ph', label: 'pH of the milk', min: 4.5, max: 6.7, step: 0.1, value: 6.7 }
					]
				},
				scene: clumping(MILK).scene,
				live: (v) => clumping(Number(v.ph))
			},
			{
				short: 'Acid, not rot',
				chapter: 'insight',
				title: 'Curd and paneer: two ways to add acid',
				body: [
					'Add lemon juice to hot milk and it splits at once into lumps of paneer (chhena) and a watery, yellow-green whey. The warmth helps the lumps form, but the <b>acid</b> starts it.',
					'Curd sets the same way, slowly, because the bacteria make their acid a little at a time. A fridge doesn’t set curd: it slows the bacteria, so the curd doesn’t get too sour.'
				],
				callout: {
					kind: 'warn',
					text: 'Setting curd is not the milk going bad, and it is not cooking. Heat alone never sets milk: boiled milk stays runny. It is the acid that makes the casein clump.'
				},
				changes: ['− the slider', '+ curd and paneer side by side'],
				metrics: DONE,
				scene: { entities: twoWays() }
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>Bacteria in the starter turn milk sugar into <b>lactic acid</b>.</li><li>The pH falls from about 6.7 to about 4.5: $10^{2.2}$, about <b>160 times</b> as many $\\ce{H+}$.</li><li>The extra $\\ce{H+}$ cancel the charge on the casein, so it clumps into a soft net: curd.</li><li>Lemon juice in hot milk does the same job in a minute: paneer.</li><li>Chemistry used: the pH scale; acids and bases around us.</li></ul>'
				],
				callout: {
					kind: 'insight',
					text: 'Yoghurt and cheese start the same way: bacteria make lactic acid, and the acid sets the milk.'
				},
				changes: ['− curd and paneer', '+ pH scale with milk and curd'],
				metrics: DONE,
				scene: {
					entities: {
						scale: phScale(SX, 170, SW, {
							items: [CURD, MILK],
							itemLabels: ['curd 4.5', 'milk 6.7'],
							captions: ['acid', 'neutral', 'alkali']
						}),
						r1: text(400, 335, 'Lactic acid lowers the pH by 2.2 steps: ≈ 160 × the $\\ce{H+}$', {
							size: 20,
							w: 700
						}),
						r2: text(400, 385, 'Extra $\\ce{H+}$ make the casein clump into curd', {
							size: 20,
							bold: false,
							w: 600
						})
					}
				}
			}
		]
	}
};

export default study;
