import type { Entity, Tone } from '@dfs/engine';
import { glass, phColor, phScale } from '@dfs/kit-chem-2d';
import { grid, panel, rect, segment, text } from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Big idea: the pH scale (id ph-scale-simplified: the course has a ph-scale
 * lesson). Universal-indicator colours and the scale come from chem-2d
 * (phScale, phColor). The scale is x 40, w 720 everywhere, so pH p sits at
 * 40 + 48 (p + 0.5). Hydrogen-ion bars are math-2d rects; the "ten times
 * per step" squares are math-2d grids (1, 10 and 100 cells).
 *
 * Numbers (python3): [H⁺] = 10^−pH mol/dm³ (dilute solutions). pH 4 vs 5:
 * 10×. Lemon juice (about pH 2) vs neutral water (7): 10⁵ = 100 000.
 * Pure water: Kw = 1.0 × 10⁻¹⁴ at 25 °C → pH 7.00; Kw = 5.5 × 10⁻¹⁴ at
 * 50 °C → [H⁺] = 2.3 × 10⁻⁷, pH 6.63, still neutral. Blood 7.35–7.45:
 * 10^0.1 = 1.26 (26 % more H⁺ at 7.35); 7.0 vs 7.4: 10^0.4 = 2.51.
 * Clean rain about 5.6 (dissolved CO₂).
 */

type Entities = Record<string, Entity>;

const SX = 40;
const SW = 720;
const X = (p: number) => SX + (p + 0.5) * (SW / 15);

function tag(id: string, x: number, y: number, w: number, words: string, tone: Tone = 'error') {
	return {
		[id]: rect(x, y, w, 34, { tone, fill: 0.12, width: 1.5 }),
		[`${id}T`]: text(x + w / 2, y + 17, words, { size: 16, tone, w: w - 10 })
	};
}

/** 100000 → "100 000". */
const spaced = (n: number) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
const times = (k: number) => (k <= 6 ? spaced(10 ** k) : `$10^{${k}}$`);

// ── Step 1: the popular picture ─────────────────────────────────────────────
function myth(): Entities {
	return {
		...tag('myth1', 150, 24, 500, 'common idea: pH 7 means pure and safe'),
		...tag('myth2', 150, 70, 500, 'common idea: pH 4 is a bit more acidic than pH 5'),
		scale: phScale(SX, 200, SW, {
			items: [4, 5, 7],
			itemLabels: ['pH 4', 'pH 5', 'pH 7']
		}),
		step: segment(X(5), 300, X(4), 300, { arrow: 'end', width: 3, tone: 'unknown' }),
		stepL: text(X(4.5), 330, 'one small step?', { size: 18, tone: 'unknown' }),
		pure: text(X(7) + 60, 315, 'pure?', { size: 18, tone: 'unknown' })
	};
}

// ── Step 2: ten times per step ──────────────────────────────────────────────
function tenTimes(): Entities {
	return {
		bar5: rect(130, 380, 90, 20, { tone: 'error', fill: 0.5, width: 1.5 }),
		bar4: rect(280, 200, 90, 200, { tone: 'error', fill: 0.5, width: 1.5 }),
		bar5L: text(175, 420, 'pH 5', { size: 18 }),
		bar4L: text(325, 420, 'pH 4', { size: 18 }),
		bar5N: text(175, 355, '1 share', { size: 16, tone: 'muted' }),
		bar4N: text(325, 175, '10 shares', { size: 16, tone: 'error' }),
		hT: text(250, 80, 'hydrogen ions in the same volume', { size: 18, w: 380 }),
		work: panel(
			430,
			120,
			340,
			[
				'$[\\ce{H+}] = 10^{-\\text{pH}}$ mol/dm³',
				'pH 5: $10^{-5}$ = 0.000 01',
				'pH 4: $10^{-4}$ = 0.000 1',
				'one step: 10 times more'
			],
			{ title: 'Hydrogen ions', size: 17, highlight: 3 }
		)
	};
}

// ── Step 3: slide along the scale ───────────────────────────────────────────
function slide(p: number) {
	const kind = p < 7 ? 'acidic' : p > 7 ? 'alkaline' : 'neutral';
	const tone: Tone = p < 7 ? 'error' : p > 7 ? 'blue' : 'result';
	const compare =
		p < 7
			? `${times(7 - p)} times more $\\ce{H+}$`
			: p > 7
				? `${times(p - 7)} times fewer $\\ce{H+}$`
				: 'the same: neutral';
	return {
		scene: {
			entities: {
				scale: phScale(SX, 70, SW, { value: p, valueLabel: `pH ${p}` }),
				cup: glass('beaker', 130, 400, { fill: 0.7, liquid: phColor(p), liquidAlpha: 0.7 }),
				work: panel(
					260,
					150,
					510,
					[
						`pH ${p}: ${kind}`,
						p === 0 ? 'hydrogen ions: $10^{0}$ = 1 mol/dm³' : `hydrogen ions: $10^{-${p}}$ mol/dm³`,
						`against neutral water: ${compare}`
					],
					{ title: 'Your liquid', size: 17, highlight: 2 }
				),
				big: text(515, 360, compare, { size: 22, tone, w: 500 })
			}
		}
	};
}
const clampPh = (v: unknown) => Math.max(0, Math.min(14, Math.round(Number(v))));

// ── Step 4: squares that grow ten times ─────────────────────────────────────
function squares(): Entities {
	return {
		g7T: text(87, 200, 'pH 7', { size: 17 }),
		g7: grid(80, 230, 1, 1, { cell: 14, shaded: 1, tone: 'result' }),
		g7N: text(87, 330, '1', { size: 17 }),
		g6T: text(220, 200, 'pH 6', { size: 17 }),
		g6: grid(150, 230, 1, 10, { cell: 14, shaded: 10, tone: 'given' }),
		g6N: text(220, 330, '10', { size: 17 }),
		g5T: text(410, 130, 'pH 5', { size: 17 }),
		g5: grid(340, 160, 10, 10, { cell: 14, shaded: 100, tone: 'error' }),
		g5N: text(410, 330, '100', { size: 17 }),
		more: panel(520, 110, 250, ['pH 4: 1000', 'pH 3: 10 000', 'pH 2: 100 000'], {
			title: 'Keep going',
			size: 17,
			highlight: 2
		}),
		lemon: text(400, 395, 'lemon juice, about pH 2: 100 000 squares', { size: 18, w: 620 })
	};
}

// ── Step 5: why 7 is neutral ────────────────────────────────────────────────
function neutral(): Entities {
	return {
		eq: text(400, 55, '$\\ce{H2O <=> H+ + OH-}$', { size: 24, w: 400 }),
		w25: glass('beaker', 220, 300, { fill: 0.7, liquid: phColor(7), liquidAlpha: 0.7 }),
		w25L: text(220, 330, 'pure water, 25 °C', { size: 17 }),
		w25P: text(220, 360, 'pH 7.0: neutral', { size: 18, tone: 'result' }),
		w50: glass('beaker', 580, 300, { fill: 0.7, liquid: phColor(6.6), liquidAlpha: 0.7 }),
		w50L: text(580, 330, 'pure water, 50 °C', { size: 17 }),
		w50P: text(580, 360, 'pH 6.6: still neutral', { size: 18, tone: 'result' }),
		rule: text(400, 410, 'neutral means as many $\\ce{H+}$ as $\\ce{OH-}$', { size: 19, w: 560 })
	};
}

// ── Step 6: real liquids ────────────────────────────────────────────────────
function real(): Entities {
	return {
		scale: phScale(SX, 150, SW, {
			items: [2, 5.6, 7.4],
			itemLabels: ['lemon juice: about 2', 'clean rain: about 5.6', 'blood: 7.35 to 7.45']
		}),
		work: panel(
			40,
			260,
			720,
			[
				'blood at 7.35 against 7.45: $10^{0.1} = 1.26$, so 26 % more $\\ce{H+}$',
				'blood at 7.0 against 7.4: $10^{0.4} \\approx 2.5$ times the $\\ce{H+}$'
			],
			{ title: 'Small numbers, big changes', size: 17 }
		)
	};
}

// ── Step 7: pH 7 is not "pure" ──────────────────────────────────────────────
function notPure(): Entities {
	const cup = (x: number, label: string) =>
		glass('beaker', x, 250, { fill: 0.7, liquid: phColor(7), liquidAlpha: 0.7, label });
	return {
		...tag('myth1', 150, 24, 500, 'all pH 7: are they all pure?', 'unknown'),
		c1: cup(160, 'pure water'),
		c2: cup(400, 'salt water'),
		c3: cup(640, 'sugar water'),
		same: text(400, 320, 'all three: pH 7, neutral', { size: 19, tone: 'result', w: 500 }),
		std: text(400, 365, 'drinking water may be anywhere from pH 6.5 to 8.5', { size: 17, w: 640 }),
		std2: text(400, 395, '(for example, India’s standard IS 10500)', {
			size: 15,
			tone: 'muted',
			bold: false,
			w: 500
		})
	};
}

const idea: CaseStudyInput = {
	category: 'ideas',
	uses: ['ph-scale', 'ph-calculations'],
	lesson: {
		id: 'ph-scale-simplified',
		title: 'The pH scale: one step is ten times',
		summary:
			'pH 4 sounds a little more acidic than pH 5. It has ten times as many hydrogen ions, and lemon juice has a hundred thousand times more than pure water.',
		level: 'intermediate',
		minutes: 6,
		version: 1,
		requires: [],
		goals: [
			{ text: 'Say what pH measures and why each step is ten times', step: 2 },
			{ text: 'Compare two liquids’ hydrogen ions from their pH', step: 4 },
			{ text: 'Explain why pH 7 means neutral, not pure', step: 5 },
			{ text: 'Read small pH changes in blood as real changes', step: 6 }
		],
		metrics: [],
		steps: [
			{
				short: 'Two numbers',
				chapter: 'problem',
				title: 'Is pH 4 just a bit more acidic than pH 5?',
				body: [
					'The pH scale runs from about 0 to 14, and it looks like an ordinary ruler. So pH 4 sounds only a little more acidic than pH 5.',
					'Another popular idea: pH 7 means “pure” or “safe”. Both ideas sound reasonable. Both are wrong.'
				],
				changes: ['+ the pH scale', '+ two common ideas'],
				scene: { entities: myth() }
			},
			{
				short: 'Ten times a step',
				chapter: 'insight',
				title: 'What pH really counts',
				body: [
					'<b>pH counts hydrogen ions on a scale of tens: each step down means ten times as many hydrogen ions.</b>',
					'Acids make hydrogen ions, $\\ce{H+}$, in water. At pH 5 there are $10^{-5}$ moles of them in each dm³ (litre); at pH 4, $10^{-4}$ moles: ten times more. A scale like this, where each step multiplies, is called <b>logarithmic</b>.'
				],
				callout: {
					kind: 'insight',
					text: 'In a dilute solution, $[\\ce{H+}] = 10^{-\\text{pH}}$ mol/dm³. The minus sign is why a lower pH means more acid.'
				},
				changes: [
					'− the scale and the common ideas',
					'+ hydrogen-ion bars for pH 5 and pH 4',
					'+ the rule'
				],
				scene: { entities: tenTimes() }
			},
			{
				short: 'Slide the pH',
				chapter: 'explore',
				title: 'Slide along the scale',
				body: [
					'Drag the slider. Below 7 the liquid is acidic and has more hydrogen ions than neutral water: 10 times more at pH 6, 100 times at pH 5, a million times at pH 1.',
					'Above 7 it is alkaline: <b>fewer</b> hydrogen ions than neutral water, and more hydroxide ions, $\\ce{OH-}$. The colour is what universal indicator would show.'
				],
				changes: [
					'− the bars',
					'+ slider: pH',
					'+ a beaker in indicator colour',
					'+ the hydrogen ions'
				],
				interact: {
					kind: 'slider',
					controls: [{ key: 'ph', label: 'pH', min: 0, max: 14, step: 1, value: 4 }]
				},
				scene: slide(4).scene,
				live: (v) => slide(clampPh(v.ph))
			},
			{
				short: 'Squares grow',
				chapter: 'explore',
				title: 'Each step: ten times the squares',
				body: [
					'Draw one square for the hydrogen ions in neutral water. pH 6 needs 10 squares; pH 5 needs 100; pH 4 would need 1000.',
					'Lemon juice, at about pH 2, would need <b>100 000</b> squares. Black coffee at pH 5 is a hundred times less acidic than vinegar at about pH 3, not “a bit” less.'
				],
				changes: ['− the slider', '+ squares for pH 7, 6 and 5', '+ the count for lower pH'],
				scene: { entities: squares() }
			},
			{
				short: 'Why 7?',
				chapter: 'derive',
				title: 'Why 7 means neutral',
				body: [
					'Even pure water splits a tiny bit into $\\ce{H+}$ and $\\ce{OH-}$, always in equal numbers. At 25 °C there are $10^{-7}$ mol/dm³ of each, so its pH is 7.',
					'Neutral means <b>as many $\\ce{H+}$ as $\\ce{OH-}$</b>. Warm the water to 50 °C and more of it splits: pH 6.6, yet it is still exactly neutral. So 7 is “neutral at 25 °C”, not a magic number.'
				],
				changes: ['− the squares', '+ pure water at 25 °C and at 50 °C'],
				scene: { entities: neutral() }
			},
			{
				short: 'Lemons and blood',
				chapter: 'explore',
				title: 'Where you meet it: lemons, rain and blood',
				body: [
					'Lemon juice is about pH 2. Clean rain is slightly acidic, about pH 5.6, from carbon dioxide dissolved in it. Your blood stays between <b>pH 7.35 and 7.45</b>.',
					'That band looks tiny, but 7.35 has 26 % more hydrogen ions than 7.45. Blood at pH 7.0 has about 2.5 times the hydrogen ions of normal blood: a medical emergency.'
				],
				changes: [
					'− the two beakers',
					'+ the scale with lemon juice, rain and blood',
					'+ what small changes mean'
				],
				scene: { entities: real() }
			},
			{
				short: 'What it doesn’t say',
				chapter: 'insight',
				title: 'What pH does not tell you',
				body: [
					'pH 7 means <b>neutral</b>: as many hydrogen ions as hydroxide ions. It says nothing about what else is in the water. Salt water and sugar water are pH 7 too, and water at pH 7 can still carry germs or poisons.',
					'The scale is not fenced at 0 and 14 either: very concentrated acids can go below 0, and very concentrated alkalis above 14.'
				],
				callout: {
					kind: 'warn',
					text: 'pH 7 is not “pure” or “safe”, and one pH step is not a small step: it is ten times the hydrogen ions. Two steps is a hundred times.'
				},
				changes: ['− the scale', '+ three liquids, all pH 7', '+ the drinking-water range'],
				scene: { entities: notPure() }
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>pH counts hydrogen ions on a scale of tens: <b>each step is ten times</b>.</li><li>In a dilute solution, $[\\ce{H+}] = 10^{-\\text{pH}}$ mol/dm³: lemon juice (pH 2) has 100 000 times the $\\ce{H+}$ of neutral water.</li><li>pH 7 means neutral at 25 °C (equal $\\ce{H+}$ and $\\ce{OH-}$), not pure or safe.</li><li>Blood stays at 7.35 to 7.45; small pH changes are big chemical changes.</li></ul>'
				],
				changes: ['− the three liquids', '+ the scale with real liquids again'],
				scene: { entities: real() }
			}
		],
		quiz: [
			{
				kind: 'choice',
				question:
					'Tomato juice is about pH 4 and black coffee about pH 5. Compared with the coffee, the tomato juice has…',
				choices: [
					{ text: 'a little more hydrogen ions, about 25 % more' },
					{ text: 'twice as many hydrogen ions' },
					{ text: 'ten times as many hydrogen ions', correct: true }
				],
				explain:
					'Each step down the pH scale means ten times as many hydrogen ions, so one step from 5 to 4 is ten times.'
			},
			{
				kind: 'choice',
				question: 'A glass of water tests at pH 7 (25 °C). What does that tell you?',
				choices: [
					{
						text: 'It is neutral: it has equal amounts of $\\ce{H+}$ and $\\ce{OH-}$',
						correct: true
					},
					{ text: 'It is pure and safe to drink' },
					{ text: 'It has nothing dissolved in it' }
				],
				explain:
					'pH tells you only about hydrogen ions; salt, sugar, germs or poisons can all be in water at pH 7.'
			},
			{
				kind: 'choice',
				question:
					'Lemon juice is about pH 2. How many times more hydrogen ions does it have than neutral water at pH 7?',
				choices: [
					{ text: '5 times' },
					{ text: '100 000 times', correct: true },
					{ text: 'About 3.5 times (7 ÷ 2)' }
				],
				explain: 'Five steps down the scale is $10^5$ = 100 000 times the hydrogen ions.'
			}
		]
	}
};

export default idea;
