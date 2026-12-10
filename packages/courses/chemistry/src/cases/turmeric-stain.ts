import type { Entity } from '@dfs/engine';
import { glass, phScale } from '@dfs/kit-chem-2d';
import { counter, panel, polygon, segment, table, text } from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Storyboard: curriculum/cases/turmeric-stain.md
 * The shirt is the polygon from the indicators lesson (scaled by s). The
 * stain is two counters at the same spot, yellow (`given`) and red-brown
 * (`accent`), cross-faded with `opacity` so it shifts through orange in the
 * change-over range. The pH scale is the kit's phScale (x 40, w 720, so pH p
 * sits at 40 + 48 (p + 0.5)).
 *
 * Values (typical, rounded): curcumin, the dye in turmeric, is yellow below
 * about pH 7.4 and red-brown above about pH 8.6, shifting through orange in
 * between. Lemon juice about pH 2, vinegar about 3, tap water about 7, soap
 * water about 9–10, washing soda (sodium carbonate) solution about 11.
 */

type Entities = Record<string, Entity>;

const LOW = 7.4;
const HIGH = 8.6;
const SX = 40;
const SW = 720;
const cellX = (p: number) => SX + (p + 0.5) * (SW / 15);

/** 0 = yellow, 1 = red-brown, in between = orange. */
const redness = (p: number) => Math.max(0, Math.min(1, (p - LOW) / (HIGH - LOW)));
const colourWord = (p: number) =>
	p < LOW ? 'yellow' : p > HIGH ? 'red-brown' : 'orange, changing';

// Same everyday examples as the pH-scale lesson.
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

// ── The shirt and its stain ─────────────────────────────────────────────────
const SHIRT = [
	-35, -90, -70, -80, -110, -40, -85, -15, -70, -30, -70, 90, 70, 90, 70, -30, 85, -15, 110, -40,
	70, -80, 35, -90, 0, -70
];

function shirt(id: string, cx: number, cy: number, red: number, s = 1): Entities {
	return {
		[id]: polygon(
			SHIRT.map((v, i) => (i % 2 === 0 ? cx + v * s : cy + v * s)),
			{ fill: 0, width: 2.5 }
		),
		[`${id}Y`]: counter(cx + 15 * s, cy + 25 * s, { r: 24 * s, tone: 'given', opacity: 1 - red }),
		[`${id}R`]: counter(cx + 15 * s, cy + 25 * s, { r: 24 * s, tone: 'accent', opacity: red })
	};
}

// ── Step 1 ──────────────────────────────────────────────────────────────────
function question(): Entities {
	return {
		...shirt('s1', 180, 190, 0),
		...shirt('s2', 620, 190, 1),
		arrow: segment(330, 190, 470, 190, { arrow: 'end', width: 3, tone: 'accent' }),
		arrowL: text(400, 165, 'soap', { size: 18 }),
		l1: text(180, 305, 'haldi stain: yellow', { size: 17 }),
		l2: text(620, 305, 'with soap: red-brown', { size: 17 }),
		scale: phScale(SX, 360, SW),
		q: text(400, 50, 'At what pH does turmeric turn red?', { size: 22, tone: 'unknown' })
	};
}

// ── Step 2: four liquids ────────────────────────────────────────────────────
const LIQUIDS: { id: string; name: string; ph: number; color: string }[] = [
	{ id: 'bLemon', name: 'lemon juice: pH 2', ph: 2, color: '#f2d64b' },
	{ id: 'bVinegar', name: 'vinegar: pH 3', ph: 3, color: '#e3d6a8' },
	{ id: 'bWater', name: 'tap water: pH 7', ph: 7, color: '#cfe3ea' },
	{ id: 'bWash', name: 'washing soda: pH 11', ph: 11, color: '#dfe8ec' }
];
const ROW = [115, 305, 495, 685];

function liquids(revealed: boolean): Entities {
	const out: Entities = {
		ask: text(400, 60, 'Dab each one on a haldi stain', { size: 20, tone: 'muted' })
	};
	LIQUIDS.forEach((l, i) => {
		const x = ROW[i]!;
		out[l.id] = glass('beaker', x, 290, {
			w: 100,
			h: 130,
			fill: 0.6,
			liquid: l.color,
			liquidAlpha: 0.55,
			label: l.name
		});
		if (revealed) {
			const red = redness(l.ph);
			out[`d${i}`] = counter(x, 360, { r: 20, tone: red > 0.5 ? 'accent' : 'given' });
			out[`w${i}`] = text(x, 402, red > 0.5 ? 'red-brown' : 'stays yellow', {
				size: 16,
				tone: red > 0.5 ? 'accent' : 'ink'
			});
		} else out[`d${i}`] = text(x, 365, '?', { size: 26, tone: 'unknown' });
	});
	return out;
}

// ── Step 3: slide the pH ────────────────────────────────────────────────────
function slide(raw: number) {
	const p = Math.round(Math.max(0, Math.min(14, raw)) * 10) / 10;
	const like = EXAMPLES[Math.round(p)]!;
	return {
		scene: {
			entities: {
				...shirt('s1', 170, 175, redness(p)),
				facts: panel(
					380,
					60,
					400,
					[`pH: ${p.toFixed(1)}`, `Example: ${like}`, `Turmeric: ${colourWord(p)}`],
					{ title: 'The stain, wetted', size: 18, highlight: 2 }
				),
				scale: phScale(SX, 330, SW, { value: p, valueLabel: `pH ${p.toFixed(1)}` }),
				zone: segment(cellX(LOW), 405, cellX(HIGH), 405, {
					arrow: 'both',
					width: 2.5,
					tone: 'accent'
				}),
				zoneL: text(cellX(HIGH) + 14, 405, 'turmeric changes: pH 7.4 to 8.6', {
					size: 15,
					anchor: 'start',
					tone: 'accent',
					w: 270
				})
			}
		},
		metrics: { ph: p.toFixed(1), colour: colourWord(p), switch: 'about pH 8.6' }
	};
}

// ── Step 4: which liquids pass the switch ───────────────────────────────────
function sorted(): Entities {
	return {
		tab: table(
			130,
			40,
			[
				['Liquid', 'pH', 'Turmeric'],
				['lemon juice', 'about 2', 'yellow'],
				['tap water', 'about 7', 'yellow'],
				['soap water', '9 to 10', 'red-brown'],
				['washing soda', 'about 11', 'red-brown']
			],
			{ colW: [220, 140, 180], rowH: 40, highlightRow: 3 }
		),
		rule: text(400, 300, 'Above about pH 8.6: red-brown. Below about 7.4: yellow.', {
			size: 19,
			w: 700
		}),
		rinse: text(400, 350, 'Rinse the soap out: back to about pH 7, yellow again', {
			size: 18,
			bold: false,
			w: 700
		}),
		model: text(400, 400, 'Same dye both times: in alkali it gives up an $\\ce{H+}$', {
			size: 18,
			bold: false,
			tone: 'muted',
			w: 700
		})
	};
}

// ── Step 5: soap, rinse ─────────────────────────────────────────────────────
function cycle(): Entities {
	return {
		...shirt('a', 130, 190, 0, 0.8),
		...shirt('b', 400, 190, 1, 0.8),
		...shirt('c', 670, 190, 0, 0.8),
		ab: segment(232, 190, 298, 190, { arrow: 'end', width: 3, tone: 'accent' }),
		abL: text(265, 160, 'soap', { size: 17 }),
		bc: segment(502, 190, 568, 190, { arrow: 'end', width: 3, tone: 'blue' }),
		bcL: text(535, 160, 'rinse', { size: 17, tone: 'blue' }),
		aL: text(130, 290, 'yellow', { size: 17 }),
		bL: text(400, 290, 'red-brown: pH 9–10', { size: 17 }),
		cL: text(670, 290, 'yellow again: pH 7', { size: 17 }),
		sun: text(400, 380, 'Dry it in sunlight: light slowly breaks the dye down', {
			size: 18,
			tone: 'result',
			w: 700
		})
	};
}

const DONE = { ph: 'soap: 9–10', colour: 'red-brown', switch: 'about pH 8.6' };

const study: CaseStudyInput = {
	category: 'kitchen',
	uses: ['indicators', 'ph-scale'],
	lesson: {
		id: 'turmeric-stain',
		title: 'The haldi stain that turns red with soap',
		summary:
			'A yellow turmeric stain turns red-brown the moment soap touches it. Turmeric is a pH indicator with a switch at about pH 8.6, and soap is past it.',
		level: 'beginner',
		minutes: 5,
		version: 1,
		requires: [],
		metrics: [
			{ key: 'ph', label: 'pH' },
			{ key: 'colour', label: 'Turmeric colour' },
			{ key: 'switch', label: 'Turns red above' }
		],
		steps: [
			{
				short: 'A red stain',
				chapter: 'problem',
				title: 'Where on the pH scale does haldi turn red?',
				body: [
					'Dal splashes a yellow turmeric (haldi) stain on a white shirt. Rub soap on it and the stain turns <b>red-brown</b>. In the indicators lesson you saw why: turmeric is an indicator, and soap is a base.',
					'Now put a number on it. Lemon juice doesn’t turn turmeric red, and soap does. At what pH does the colour switch?'
				],
				callout: {
					kind: 'concept',
					text: 'An indicator is a dye with one colour in acids and another in bases. The yellow dye in turmeric is called curcumin.'
				},
				changes: ['+ a yellow haldi stain', '+ the same stain after soap', '+ the question'],
				metrics: { ph: '?', colour: 'yellow → red-brown', switch: '?' },
				scene: { entities: question() }
			},
			{
				short: 'Which one turns it?',
				chapter: 'predict',
				title: 'Four liquids from the kitchen and the laundry',
				body: [
					'You dab four liquids on four haldi stains. Their pH values are on the labels. Which one turns the stain red-brown?'
				],
				revealBody: [
					'<b>Only the washing soda.</b> It is an alkali at about pH 11. Lemon juice and vinegar are acids, and water is neutral, so the stain stays yellow in all three.'
				],
				changes: ['− the shirts', '+ four liquids', '~ (after you answer) the stain colours'],
				metrics: { ph: '2, 3, 7, 11', colour: '?', switch: '?' },
				predict: {
					question: 'Which liquid turns a yellow haldi stain red-brown?',
					choices: [
						{
							text: 'Lemon juice: it is the strongest acid here',
							hint: 'Acids leave turmeric yellow. It changes in bases, not acids.'
						},
						{
							text: 'Vinegar: it is sour, like soap is bitter',
							hint: 'Vinegar is an acid too, at about pH 3. Turmeric stays yellow in acids.'
						},
						{
							text: 'Tap water: any wet stain goes darker',
							hint: 'Water is neutral, about pH 7. A wet haldi stain is still yellow.'
						},
						{ text: 'Washing soda, at about pH 11', correct: true }
					]
				},
				scene: { entities: liquids(false) },
				live: ({ revealed }) =>
					revealed
						? {
								scene: { entities: liquids(true) },
								metrics: { ph: '2, 3, 7, 11', colour: 'red only at 11', switch: '?' }
							}
						: {}
			},
			{
				short: 'Slide the pH',
				chapter: 'explore',
				title: 'Turmeric switches between about pH 7.4 and 8.6',
				body: [
					'Drag the slider to wet the stain with liquids of different pH. All the way from pH 0 up to 7, it stays <b>yellow</b>. Acids and water make no difference.',
					'Just above 7 it starts to change. Through about pH 7.4 to 8.6 it turns orange, and above about <b>pH 8.6</b> it is red-brown. Every alkali stronger than that turns it the same red-brown.'
				],
				changes: ['− the four liquids', '+ the stain and a pH slider', '+ the change-over range'],
				metrics: slide(7).metrics,
				interact: {
					kind: 'slider',
					controls: [{ key: 'ph', label: 'pH', min: 0, max: 14, step: 0.1, value: 7 }]
				},
				scene: slide(7).scene,
				live: (v) => slide(Number(v.ph))
			},
			{
				short: 'Soap is past it',
				chapter: 'derive',
				title: 'Soap water sits above the switch',
				body: [
					'Soap is made from fats and a strong alkali, and soapy water has a pH of about 9 to 10. That is above 8.6, so the stain turns <b>red-brown</b>. Washing soda, at about 11, is further past it.',
					'Rinse the shirt well and the soap washes away. The cloth is back to about pH 7, below 7.4, so the stain is <b>yellow again</b>. The dye was never destroyed.'
				],
				callout: {
					kind: 'insight',
					text: 'Why the colour changes: in an alkali, each curcumin molecule gives up a hydrogen ion, $\\ce{H+}$. The changed molecule absorbs different light, so it looks red. Take the alkali away and it takes the $\\ce{H+}$ back.'
				},
				changes: ['− the slider', '+ table: liquid, pH, turmeric colour', '+ the rule'],
				metrics: DONE,
				scene: { entities: sorted() }
			},
			{
				short: 'Getting it out',
				chapter: 'insight',
				title: 'Red, then yellow again: what really removes it',
				body: [
					'Soap turns the stain red and rinsing turns it yellow, but neither colour change gets rid of the dye. It is still there, in the cloth.',
					'What does work is <b>sunlight</b>. Light slowly breaks curcumin apart. That is why people dry a washed, haldi-stained shirt in the sun, and the stain fades over a day or two.'
				],
				callout: {
					kind: 'warn',
					text: 'The red is not a new, worse stain, and the soap has not burned the cloth. It is the same dye showing that the cloth is alkaline. Rinse the soap out and the yellow comes back.'
				},
				changes: ['− the table', '+ soap, then rinse', '+ sunlight fades the dye'],
				metrics: DONE,
				scene: { entities: cycle() }
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>Turmeric is an <b>indicator</b>: yellow in acids and neutral liquids, red-brown in bases.</li><li>It changes between about pH 7.4 and 8.6; above about <b>pH 8.6</b> it is red-brown.</li><li>Soap water is about pH 9 to 10, so it turns a haldi stain red-brown. Rinse it out and the stain is yellow again.</li><li>Sunlight, not soap, fades the dye.</li><li>Chemistry used: indicators; the pH scale.</li></ul>'
				],
				callout: {
					kind: 'insight',
					text: 'You can use this at home: a strip of paper dipped in haldi paste and dried is turmeric paper. It turns red-brown in anything more alkaline than about pH 8.6.'
				},
				changes: ['− the shirts', '+ pH scale with the switch'],
				metrics: DONE,
				scene: {
					entities: {
						scale: phScale(SX, 170, SW, {
							items: [2, 7, 9.5, 11],
							itemLabels: ['lemon', 'water', 'soap', 'washing soda'],
							captions: ['acid', 'neutral', 'alkali']
						}),
						r1: text(400, 335, 'Turmeric: yellow up to about 7.4, red-brown above about 8.6', {
							size: 20,
							w: 700
						}),
						r2: text(400, 385, 'Soap water, about pH 9–10, is past the switch', {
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
