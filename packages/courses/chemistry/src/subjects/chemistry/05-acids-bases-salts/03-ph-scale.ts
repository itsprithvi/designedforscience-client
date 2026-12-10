import type { Entity } from '@dfs/engine';
import { glass, phColor, phScale } from '@dfs/kit-chem-2d';
import { counter, panel, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/05-acids-bases-salts/03-ph-scale.md
 * Universal-indicator colours come from the kit's phColor(). The scale is
 * x 40, w 720 everywhere, so one cell is 48 wide and pH p sits at
 * 40 + 48 (p + 0.5). Each pH step is ×10 in [H⁺]: pH 2 vs 5 → 10³ = 1000.
 * Dilution of dilute HCl (pH 1): 10ⁿ times → pH 1 + n.
 */

type Entities = Record<string, Entity>;

const SX = 40;
const SW = 720;
const cellX = (p: number) => SX + (p + 0.5) * (SW / 15);

const EXAMPLES = [
	'battery acid',
	'stomach acid',
	'lemon juice',
	'vinegar',
	'tomato juice',
	'black coffee',
	'milk',
	'pure water',
	'baking soda water',
	'toothpaste',
	'soap water',
	'ammonia cleaner',
	'limewater (chuna)',
	'bleach',
	'drain cleaner'
];

const kindOf = (p: number) =>
	p <= 3
		? 'very acidic'
		: p < 7
			? 'acidic'
			: p === 7
				? 'neutral'
				: p <= 10
					? 'alkaline'
					: 'very alkaline';

const colourWord = (p: number) =>
	p <= 2
		? 'red'
		: p <= 4
			? 'orange'
			: p <= 6
				? 'yellow'
				: p === 7
					? 'green'
					: p <= 10
						? 'blue'
						: 'purple';

const uiBeaker = (p: number, label: string) =>
	glass('beaker', 160, 280, {
		w: 160,
		h: 170,
		fill: 0.7,
		liquid: phColor(p),
		liquidAlpha: 0.75,
		label
	});

// ── Step 2: slide along the scale ───────────────────────────────────────────
function scaleStep(p: number) {
	return {
		scene: {
			entities: {
				cup: uiBeaker(p, EXAMPLES[p]!),
				facts: panel(
					330,
					90,
					430,
					[
						`pH ${p}`,
						`Example: ${EXAMPLES[p]}`,
						`Universal indicator: ${colourWord(p)}`,
						kindOf(p).replace(/^./, (c) => c.toUpperCase())
					],
					{ title: 'This liquid', size: 18, highlight: 3 }
				),
				scale: phScale(SX, 370, SW, { value: p, valueLabel: `pH ${p}` })
			}
		},
		metrics: { ph: p, kind: kindOf(p), h: '?' }
	};
}

// ── Steps 1 and 4: lemon against coffee ─────────────────────────────────────
function compare(mode: 'ask' | 'predict' | 'revealed'): Entities {
	const out: Entities = {
		lemon: glass('beaker', 220, 300, {
			w: 140,
			h: 150,
			fill: 0.7,
			liquid: phColor(2),
			liquidAlpha: 0.75,
			label: 'lemon juice: pH 2'
		}),
		coffee: glass('beaker', 580, 300, {
			w: 140,
			h: 150,
			fill: 0.7,
			liquid: phColor(5),
			liquidAlpha: 0.75,
			label: 'black coffee: pH 5'
		})
	};
	if (mode === 'ask')
		out.q = text(400, 400, 'How many times more acidic?', { size: 22, tone: 'unknown' });
	else if (mode === 'predict') out.mid = text(400, 220, '?', { size: 72, tone: 'unknown' });
	else {
		out.arrow = segment(495, 225, 305, 225, { arrow: 'end', width: 3, tone: 'accent' });
		out.mid = text(400, 105, '1000 × as many $\\ce{H+}$', { size: 20, tone: 'accent', w: 260 });
	}
	return out;
}

// ── Step 3: three beakers of ions ───────────────────────────────────────────
function ions(): Entities {
	const out: Entities = {
		top: text(400, 60, 'A model: real liquids hold billions of ions', { size: 20 })
	};
	const cases: [number, number, string, string][] = [
		[2, 5, 'acid, pH 2', 'more H⁺ than OH⁻'],
		[7, 3, 'neutral, pH 7', 'equal numbers'],
		[12, 1, 'alkali, pH 12', 'more OH⁻ than H⁺']
	];
	cases.forEach(([p, nh, name, note], k) => {
		const x = 140 + 260 * k;
		out[`b${k}`] = glass('beaker', x, 330, {
			w: 180,
			h: 200,
			fill: 0.75,
			liquid: phColor(p),
			liquidAlpha: 0.2,
			label: name
		});
		for (let i = 0; i < 6; i++) {
			const h = i < nh;
			out[`i${k}_${i}`] = counter(x - 50 + 50 * (i % 3), 225 + 58 * Math.floor(i / 3), {
				r: 20,
				tone: h ? 'error' : 'blue',
				text: h ? '$\\ce{H+}$' : '$\\ce{OH-}$'
			});
		}
		out[`n${k}`] = text(x, 385, note, { size: 16, bold: false });
	});
	return out;
}

// ── Step 5: ×10 per step ────────────────────────────────────────────────────
function tenfold(): Entities {
	const out: Entities = {
		work: panel(
			SX,
			30,
			SW,
			[
				'pH 5 → 4 → 3 → 2: three steps down',
				'Each step: 10 times as many H⁺',
				'$10 \\times 10 \\times 10 = 10^3 = 1000$'
			],
			{ title: 'Coffee to lemon juice', size: 18, highlight: 2 }
		),
		scale: phScale(SX, 240, SW),
		big: text(400, 330, 'pH 1 compared with pH 7: $10^6$ = 1 000 000 times as many $\\ce{H+}$', {
			size: 18,
			w: 700
		}),
		up: text(400, 380, 'Each step up: 10 times fewer $\\ce{H+}$', { size: 18, bold: false, w: 500 })
	};
	[5, 4, 3].forEach((p, i) => {
		out[`a${i}`] = segment(cellX(p) - 6, 220, cellX(p - 1) + 6, 220, {
			arrow: 'end',
			width: 2.5,
			tone: 'accent'
		});
		out[`t${i}`] = text((cellX(p) + cellX(p - 1)) / 2, 200, '×10', { size: 16, tone: 'accent' });
	});
	return out;
}

// ── Step 6: dilution ────────────────────────────────────────────────────────
const DILUTIONS = [1, 10, 100, 1000, 10000];
const fmt = (n: number) => n.toLocaleString('en-US').replace(/,/g, ' ');

function dilute(times: number) {
	const n = Math.max(0, DILUTIONS.indexOf(times));
	const t = DILUTIONS[n]!;
	const p = 1 + n;
	const share = t === 1 ? 'all of the start' : `1/${fmt(t)} of the start`;
	return {
		scene: {
			entities: {
				cup: uiBeaker(p, 'dilute hydrochloric acid'),
				facts: panel(
					330,
					90,
					430,
					[
						t === 1 ? 'Not diluted yet' : `Diluted ${fmt(t)} times`,
						`H⁺ in each drop: ${share}`,
						`pH ${p}`
					],
					{ title: 'Adding water', size: 18, highlight: 2 }
				),
				scale: phScale(SX, 370, SW, { value: p, valueLabel: `pH ${p}` })
			}
		},
		metrics: { ph: p, kind: kindOf(p), h: share }
	};
}

const lesson: LessonInput = {
	id: 'ph-scale',
	title: 'The pH scale from 0 to 14',
	summary:
		'Lemon juice is pH 2 and black coffee is pH 5. Is the lemon juice a little more acidic, or a thousand times more?',
	level: 'beginner',
	minutes: 9,
	version: 1,
	requires: ['indicators', 'ions'],
	metrics: [
		{ key: 'ph', label: 'pH' },
		{ key: 'kind', label: 'Acid or alkali' },
		{ key: 'h', label: 'H⁺ compared' }
	],
	goals: [
		{
			text: 'Read pH from universal indicator and say whether a liquid is acidic, neutral or alkaline',
			step: 2
		},
		{ text: 'Explain pH in terms of hydrogen ions and hydroxide ions', step: 3 },
		{ text: 'Show that each step down the pH scale means 10 times as many hydrogen ions', step: 5 },
		{ text: 'Predict how the pH changes when an acid is diluted', step: 6 }
	],
	steps: [
		{
			short: 'Lemon or coffee',
			chapter: 'problem',
			title: 'How much more acidic is lemon juice than coffee?',
			body: [
				'A few drops of <b>universal indicator</b> in lemon juice turn it red-orange: pH 2. In black coffee it turns yellow: pH 5.',
				'Both are acids, and lemon juice is more acidic. But how much more? Twice as acidic? Three times? To answer, you need to know what the pH number actually counts.'
			],
			callout: {
				kind: 'concept',
				text: 'Universal indicator is a mixture of several indicators, so it has a different colour for each pH.'
			},
			changes: ['+ lemon juice at pH 2', '+ black coffee at pH 5', '+ the question'],
			metrics: { ph: '2 and 5', kind: '?', h: '?' },
			scene: { entities: compare('ask') }
		},
		{
			short: 'The pH scale',
			chapter: 'explore',
			title: 'pH runs from 0 to 14: low is acidic, high is alkaline',
			body: [
				'Drag the slider along the <b>pH scale</b>. Below 7 is <b>acidic</b>. Exactly 7 is <b>neutral</b>, like pure water. Above 7 is <b>alkaline</b>.',
				'The further from 7, the stronger the effect. Stomach acid, at pH 1 to 2, is far more acidic than milk at about 6.5. Drain cleaner at 14 is far more alkaline than baking soda water at about 8.'
			],
			callout: {
				kind: 'warn',
				text: 'The scale runs “backwards” for acids: a lower pH means more acidic, not less. pH 1 is much more acidic than pH 6.'
			},
			changes: [
				'− the two beakers',
				'+ one beaker in universal indicator',
				'+ pH scale with a slider'
			],
			metrics: scaleStep(2).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'ph', label: 'pH', min: 0, max: 14, step: 1, value: 2 }]
			},
			scene: scaleStep(2).scene,
			live: (v) => scaleStep(Math.max(0, Math.min(14, Math.round(Number(v.ph)))))
		},
		{
			short: 'Counting ions',
			chapter: 'insight',
			title: 'pH tells you how many hydrogen ions there are',
			body: [
				'Every watery liquid holds some hydrogen ions, $\\ce{H+}$, and some hydroxide ions, $\\ce{OH-}$. Acids give away extra $\\ce{H+}$. Alkalis give extra $\\ce{OH-}$.',
				'In an <b>acid</b>, $\\ce{H+}$ outnumber $\\ce{OH-}$. In a <b>neutral</b> liquid the numbers are equal. In an <b>alkali</b>, $\\ce{OH-}$ outnumber $\\ce{H+}$. The pH is a measure of how many $\\ce{H+}$ there are: the <b>lower the pH, the more $\\ce{H+}$</b>.'
			],
			callout: {
				kind: 'insight',
				text: 'Even pure water has a few $\\ce{H+}$ and $\\ce{OH-}$ ions. It is neutral because it has the same number of each, not because it has none.'
			},
			changes: ['− slider, beaker and scale', '+ three beakers with H⁺ and OH⁻ ions'],
			metrics: {
				ph: '2, 7, 12',
				kind: 'acid, neutral, alkali',
				h: 'lower pH, more H⁺'
			},
			scene: { entities: ions() }
		},
		{
			short: 'How many times?',
			chapter: 'predict',
			title: 'Lemon juice against coffee, counted in ions',
			body: [
				'Lemon juice is pH 2. Black coffee is pH 5. How many times as many hydrogen ions does the lemon juice hold?'
			],
			revealBody: [
				'<b>1000 times</b> as many. The pH scale doesn’t go up in equal steps of “a bit more acid”. Each step is ten times as many $\\ce{H+}$ as the one above it.'
			],
			changes: [
				'− the three beakers',
				'+ lemon juice and coffee',
				'~ (after you answer) the 1000 × arrow'
			],
			metrics: { ph: '2 and 5', kind: 'acidic', h: '?' },
			predict: {
				question: 'Lemon juice (pH 2) holds how many times as many H⁺ as black coffee (pH 5)?',
				choices: [
					{
						text: '3 times: the pH numbers are 3 apart',
						hint: 'Each step on the scale is not an equal amount. Try 10 times per step.'
					},
					{
						text: '2.5 times, because 5 ÷ 2 = 2.5',
						hint: 'pH is not a fraction of acid. Each step down is 10 times as many H⁺.'
					},
					{ text: '1000 times', correct: true },
					{
						text: 'Lemon juice has fewer, because 2 is less than 5',
						hint: 'Lower pH means more acidic, so lemon juice has more H⁺, not fewer.'
					}
				]
			},
			scene: { entities: compare('predict') },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: compare('revealed') },
							metrics: { ph: '2 and 5', kind: 'acidic', h: 'lemon: 1000 × coffee' }
						}
					: {}
		},
		{
			short: 'Ten times a step',
			chapter: 'derive',
			title: 'Each step down the scale is 10 times as many H⁺',
			body: [
				'Go down the scale from coffee to lemon juice: pH 5, 4, 3, 2. That is three steps, and each one means <b>10 times as many</b> $\\ce{H+}$.',
				'So lemon juice holds $10 \\times 10 \\times 10 = 10^3 = 1000$ times as many $\\ce{H+}$ as coffee. Stomach acid at pH 1 holds $10^6$, a million times as many as pure water at pH 7.'
			],
			callout: {
				kind: 'concept',
				text: '$10^3$ is scientific notation for $10 \\times 10 \\times 10$: a 1 followed by three zeros.'
			},
			changes: ['− beakers', '+ pH scale with ×10 arrows', '+ working: 10 × 10 × 10 = 1000'],
			metrics: { ph: '2 and 5', kind: 'acidic', h: 'lemon: 1000 × coffee' },
			scene: { entities: tenfold() }
		},
		{
			short: 'Add water',
			chapter: 'explore',
			title: 'Diluting an acid raises its pH towards 7',
			body: [
				'Start with dilute hydrochloric acid at pH 1. Dilute it 10 times: 1 drop of acid made up to 10 drops with water. Each drop now holds a tenth of the $\\ce{H+}$, so the pH goes up by <b>1</b>.',
				'Drag the slider. Every tenfold dilution raises the pH by one step: 10 times gives pH 2, 100 times pH 3, and 10 000 times pH 5.'
			],
			callout: {
				kind: 'insight',
				text: 'Keep adding water and the pH creeps closer and closer to 7, but never passes it. Water alone can’t turn an acid into an alkali.'
			},
			changes: [
				'+ dilute hydrochloric acid',
				'+ slider: times diluted',
				'~ pH scale with a pointer'
			],
			metrics: dilute(1).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{
						key: 'times',
						label: 'Times diluted',
						min: 1,
						max: 10000,
						value: 1,
						snaps: DILUTIONS
					}
				]
			},
			scene: dilute(1).scene,
			live: (v) => {
				const x = Number(v.times);
				const nearest = DILUTIONS.reduce((a, b) => (Math.abs(b - x) < Math.abs(a - x) ? b : a));
				return dilute(nearest);
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>The <b>pH scale</b> runs from 0 to 14. Below 7 is acidic, 7 is neutral, above 7 is alkaline.</li><li>Universal indicator shows the pH by its colour: red for very acidic, green for neutral, purple for very alkaline.</li><li>Lower pH means more hydrogen ions, $\\ce{H+}$. Neutral means equal $\\ce{H+}$ and $\\ce{OH-}$.</li><li>Each step down the scale is <b>10 times</b> as many $\\ce{H+}$: pH 2 has 1000 times as many as pH 5.</li><li>Diluting an acid tenfold raises its pH by about 1, but never past 7.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: mix an acid with an alkali and watch the pH head for 7. What do they turn into?'
			},
			changes: ['− beaker and slider', '+ pH scale with everyday items'],
			metrics: { ph: '0–14', kind: 'acid · neutral · alkali', h: '×10 per step' },
			scene: {
				entities: {
					scale: phScale(SX, 170, SW, {
						items: [1, 2, 3, 5, 7, 8, 10, 12, 13],
						itemLabels: [
							'stomach',
							'lemon',
							'vinegar',
							'coffee',
							'water',
							'baking soda',
							'soap',
							'chuna',
							'bleach'
						],
						captions: ['acid', 'neutral', 'alkali']
					}),
					r1: text(400, 335, 'Each step down: 10 times as many $\\ce{H+}$', { size: 20, w: 560 }),
					r2: text(400, 385, 'pH 7 is neutral: equal $\\ce{H+}$ and $\\ce{OH-}$', {
						size: 20,
						bold: false,
						w: 560
					})
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'Tomato juice is about pH 4 and milk is about pH 6. How many times as many hydrogen ions does the tomato juice hold?',
			answer: 100,
			unit: 'times',
			explain: 'Two steps down the scale, each 10 times as many $\\ce{H+}$: $10 \\times 10 = 100$.'
		},
		{
			kind: 'choice',
			question: 'A dilute acid at pH 2 is diluted 100 times with water. What is its new pH?',
			choices: [{ text: '3' }, { text: '4', correct: true }, { text: '7' }, { text: '0' }],
			explain:
				'Each tenfold dilution raises the pH by 1. 100 times is two tenfold steps, so the pH goes from 2 to 4.'
		}
	]
};

export default lesson;
