import type { Entity } from '@dfs/engine';
import { burner, glass, molecule } from '@dfs/kit-chem-2d';
import { card, circle, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import { tapped } from '../../../live';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/04-reactions-and-equations/01-signs-of-a-reaction.md
 * The delivery tube is an open polygon and the thermometer is built from a
 * rect, a circle and a red rect column (the kit has neither).
 *
 * Numbers (checked with python3): 25 cm³ each of 1 mol/dm³ acid and alkali
 * give out about 1.4 kJ, warming 50 g of solution by 6.8 °C: 25 → 32 °C.
 */

type Entities = Record<string, Entity>;

const VINEGAR = '#d9b44a';
const HALDI = '#f2b705';
const HALDI_RED = '#b5341b';
const MILKY = '#c9ced6';

// ── Step 2 and the recap: the five sign cards ───────────────────────────────
type Sign = 'gas' | 'colour' | 'heat' | 'solid' | 'smell';
const SIGNS: { id: Sign; label: string; metric: string; example: string; caption: string }[] = [
	{
		id: 'gas',
		label: 'Gas',
		metric: 'gas',
		example: 'vinegar + baking soda',
		caption: 'Bubbles of a new gas fizz out of vinegar and baking soda.'
	},
	{
		id: 'colour',
		label: 'Colour',
		metric: 'colour change',
		example: 'haldi + soap',
		caption: 'Haldi turns red-brown when soap is added.'
	},
	{
		id: 'heat',
		label: 'Heat or light',
		metric: 'heat and light',
		example: 'a burning candle',
		caption: 'A burning candle gives out heat and light.'
	},
	{
		id: 'solid',
		label: 'Solid forms',
		metric: 'solid forms',
		example: 'limewater + breath',
		caption: 'Breathe out through a straw into limewater: a white solid forms.'
	},
	{
		id: 'smell',
		label: 'Smell',
		metric: 'new smell',
		example: 'milk going sour',
		caption: 'Milk left out goes sour: a new, sour smell.'
	}
];
const CARD_X = [95, 245, 400, 555, 705];

function signCards(y: number, picked: string): Entities {
	const out: Entities = {};
	SIGNS.forEach((s, i) => {
		out[`c_${s.id}`] = card(CARD_X[i]!, y, s.label, {
			w: 130,
			h: 56,
			size: 16,
			...(picked === s.id ? { tone: 'given' as const } : {})
		});
	});
	return out;
}

const arrow = (id: string, x1: number, x2: number, y: number): Entities => ({
	[id]: segment(x1, y, x2, y, { arrow: 'end', width: 3, tone: 'accent' })
});

/** The example picture for one sign (centred under the cards). */
function example(sign: string): Entities {
	switch (sign) {
		case 'gas':
			return {
				exA: glass('conical', 400, 345, {
					w: 140,
					h: 170,
					fill: 0.45,
					liquid: VINEGAR,
					bubbles: 12,
					phase: 0.3
				})
			};
		case 'colour':
			return {
				exA: glass('tube', 290, 345, {
					h: 170,
					fill: 0.6,
					liquid: HALDI,
					liquidAlpha: 0.7,
					label: 'haldi water'
				}),
				...arrow('exArrow', 345, 455, 260),
				exB: glass('tube', 510, 345, {
					h: 170,
					fill: 0.6,
					liquid: HALDI_RED,
					liquidAlpha: 0.7,
					label: 'with soap'
				})
			};
		case 'heat':
			return { exA: burner('candle', 400, 345, { flame: 1 }) };
		case 'solid':
			return {
				exA: glass('tube', 290, 345, {
					h: 170,
					fill: 0.6,
					liquid: 'blue',
					liquidAlpha: 0.1,
					label: 'limewater'
				}),
				...arrow('exArrow', 345, 455, 260),
				exB: glass('tube', 510, 345, {
					h: 170,
					fill: 0.6,
					liquid: MILKY,
					liquidAlpha: 0.85,
					solid: 0.08,
					solidColor: '#f4f4f4',
					label: 'after breathing out'
				})
			};
		case 'smell':
			return {
				exA: glass('beaker', 290, 345, {
					w: 110,
					h: 130,
					fill: 0.6,
					liquid: '#f1ede2',
					liquidAlpha: 0.9,
					label: 'fresh milk'
				}),
				...arrow('exArrow', 365, 435, 280),
				exB: glass('beaker', 510, 345, {
					w: 110,
					h: 130,
					fill: 0.6,
					liquid: '#e8dfba',
					liquidAlpha: 0.9,
					solid: 0.16,
					solidColor: '#f7f1d8',
					label: 'sour milk'
				})
			};
		default:
			return {};
	}
}

function fiveSigns(sign: string) {
	const s = SIGNS.find((k) => k.id === sign);
	return {
		scene: {
			entities: {
				...signCards(70, sign),
				...example(sign),
				cap: text(400, 410, s ? s.caption : 'Tap a card to see an example.', {
					size: 18,
					tone: s ? 'ink' : 'muted'
				})
			}
		},
		metrics: { sign: s ? s.metric : '?', new: s ? 'yes' : '?' }
	};
}

// ── Step 3: boiling water ───────────────────────────────────────────────────
function boiling(revealed: boolean): Entities {
	const out: Entities = {
		pan: glass('beaker', 220, 290, {
			w: 130,
			h: 120,
			fill: 0.65,
			bubbles: 10,
			phase: 0.6
		}),
		bun: burner('bunsen', 220, 405, { flame: 0.25, air: true }),
		panL: text(220, 140, 'boiling water', { size: 17 }),
		zl1: segment(250, 210, 448, 150, { dashed: true, width: 1.5, tone: 'muted' }),
		zl2: segment(250, 222, 448, 250, { dashed: true, width: 1.5, tone: 'muted' }),
		zoom: circle(560, 200, 120, { dashed: true })
	};
	if (revealed) {
		out.w1 = molecule(505, 150, 'water', { r: 16, angle: 20 });
		out.w2 = molecule(625, 195, 'water', { r: 16, angle: -35 });
		out.w3 = molecule(530, 255, 'water', { r: 16, angle: 160 });
		out.zoomL = text(560, 355, 'inside a bubble: water particles', { size: 17 });
	} else out.q = text(560, 200, '?', { size: 72, tone: 'unknown' });
	return out;
}

// ── Step 4: the limewater test ──────────────────────────────────────────────
function limewaterTest(): Entities {
	return {
		flask: glass('conical', 190, 330, {
			w: 120,
			h: 140,
			fill: 0.4,
			liquid: VINEGAR,
			bubbles: 10,
			phase: 0.5,
			stopper: true,
			label: 'vinegar + baking soda'
		}),
		pipe: polygon([190, 178, 190, 110, 560, 110, 560, 300], {
			open: true,
			fill: 0,
			width: 4,
			tone: 'muted'
		}),
		lime: glass('tube', 560, 340, {
			h: 160,
			fill: 0.55,
			liquid: MILKY,
			liquidAlpha: 0.85,
			solid: 0.07,
			solidColor: '#f4f4f4',
			label: 'limewater turns milky'
		}),
		result: panel(
			265,
			165,
			250,
			['The gas turns limewater milky', 'So it is carbon dioxide', 'It was not there at the start'],
			{ title: 'Test the gas', size: 16, lineH: 32, highlight: 2 }
		)
	};
}

// ── Step 5: sort six changes ────────────────────────────────────────────────
const CHANGES: { id: string; label: string; reaction: boolean; note: string }[] = [
	{ id: 'rust', label: 'Rusting nail', reaction: true, note: 'colour: brown rust' },
	{ id: 'butter', label: 'Melting butter', reaction: false, note: 'physical change' },
	{ id: 'match', label: 'Burning matchstick', reaction: true, note: 'heat and light' },
	{ id: 'sugar', label: 'Dissolving sugar', reaction: false, note: 'physical change' },
	{ id: 'milk', label: 'Milk going sour', reaction: true, note: 'new smell' },
	{ id: 'boil', label: 'Water boiling', reaction: false, note: 'physical change' }
];
const SORT_X = [160, 400, 640];
const SORT_Y = [110, 270];

function sorting(picked: string[], revealed: boolean) {
	const out: Entities = {};
	CHANGES.forEach((c, i) => {
		const x = SORT_X[i % 3]!;
		const y = SORT_Y[Math.floor(i / 3)]!;
		const tone = revealed
			? c.reaction
				? 'result'
				: undefined
			: picked.includes(c.id)
				? 'given'
				: undefined;
		out[`k_${c.id}`] = card(x, y, c.label, { w: 200, h: 64, size: 17, ...(tone ? { tone } : {}) });
		if (revealed)
			out[`n_${c.id}`] = text(x, y + 56, c.note, {
				size: 15,
				tone: c.reaction ? 'result' : 'muted',
				bold: c.reaction
			});
	});
	return {
		scene: { entities: out },
		metrics: revealed ? { sign: 'colour, heat, smell', new: '3 of 6' } : { sign: '?', new: '?' }
	};
}

// ── Step 6: acid + alkali with a thermometer ────────────────────────────────
function thermometer(x: number, top: number, bottom: number, level: number): Entities {
	return {
		thTube: rect(x - 6, top, 12, bottom - top, { fill: 0, width: 2, tone: 'ink' }),
		thCol: rect(x - 3, level, 6, bottom - level, { fill: 1, width: 0, tone: 'error' }),
		thBulb: circle(x, bottom + 8, 10, { filled: true, tone: 'error' })
	};
}

function neutralise(): Entities {
	const clear = { fill: 0.5, liquid: 'blue', liquidAlpha: 0.1 };
	return {
		top: text(400, 60, 'No fizz. No colour change. Still a reaction.', { size: 20 }),
		acid: glass('beaker', 110, 330, { w: 90, h: 100, ...clear, label: 'dilute acid' }),
		plus: text(185, 285, '+', { size: 28 }),
		alk: glass('beaker', 260, 330, { w: 90, h: 100, ...clear, label: 'dilute alkali' }),
		...arrow('mix', 325, 435, 285),
		salt: glass('beaker', 530, 330, {
			w: 130,
			h: 140,
			fill: 0.55,
			liquid: 'blue',
			liquidAlpha: 0.1,
			label: 'salt + water'
		}),
		...thermometer(565, 150, 310, 228),
		reading: text(690, 230, '25 °C → 32 °C', { size: 18, tone: 'error' })
	};
}

// ── Step 7: recap ───────────────────────────────────────────────────────────
function recapScene(): Entities {
	const out: Entities = { ...signCards(150, '') };
	SIGNS.forEach((s, i) => {
		out[`e_${s.id}`] = text(CARD_X[i]!, i % 2 ? 232 : 202, s.example, { size: 15, bold: false });
	});
	out.all = text(400, 320, 'A sign is a clue. A new substance is the proof.', { size: 20 });
	return out;
}

const lesson: LessonInput = {
	id: 'signs-of-a-reaction',
	title: 'Fizz, colour, heat: signs of a reaction',
	summary:
		'You can’t see particles rearrange, so how do you know a reaction happened? Learn the five clues, and the test that turns a clue into proof.',
	level: 'beginner',
	minutes: 7,
	version: 1,
	requires: ['physical-and-chemical-change'],
	metrics: [
		{ key: 'sign', label: 'Sign' },
		{ key: 'new', label: 'New substance?' }
	],
	goals: [
		{ text: 'Name the five signs of a chemical reaction', step: 2 },
		{ text: 'Explain why one sign alone does not prove a reaction', step: 3 },
		{ text: 'Use a test to prove that a new substance formed', step: 4 },
		{ text: 'Sort everyday changes into reactions and physical changes', step: 5 }
	],
	steps: [
		{
			short: 'Fizz in the kitchen',
			chapter: 'problem',
			title: 'How can you tell something new was made?',
			body: [
				'Drop baking soda into vinegar and it fizzes. Scrub a haldi (turmeric) stain with soap and it turns red. Light a candle and it glows and gets hot.',
				'In each one a <b>new substance</b> forms: a chemical reaction happens. But particles are far too small to see. So what clues tell you?'
			],
			callout: {
				kind: 'concept',
				text: 'A chemical reaction is a change that makes a new substance. Melting and dissolving are not reactions: nothing new forms.'
			},
			changes: [
				'+ fizzing vinegar',
				'+ haldi stain turning red',
				'+ burning candle',
				'+ the question'
			],
			metrics: { sign: '?', new: '?' },
			scene: {
				entities: {
					exA: glass('conical', 150, 300, {
						fill: 0.4,
						liquid: VINEGAR,
						bubbles: 10,
						phase: 0.2,
						label: 'vinegar + baking soda'
					}),
					exB: glass('tube', 400, 300, {
						fill: 0.6,
						liquid: HALDI_RED,
						liquidAlpha: 0.7,
						label: 'haldi + soap'
					}),
					candle: burner('candle', 640, 300, { flame: 1, label: 'candle' }),
					q: text(400, 395, 'You can’t see the particles. So what are the clues?', {
						size: 20,
						tone: 'unknown'
					})
				}
			}
		},
		{
			short: 'Five clues',
			chapter: 'explore',
			title: 'Five signs that a reaction happened',
			body: [
				'Chemists look for five signs. Each one hints that the particles have <b>rearranged</b> into something new.',
				'A gas fizzes out. The colour changes. Heat or light is given out. A solid appears in a clear liquid. Or a new smell forms. Tap each card to see an example.'
			],
			callout: {
				kind: 'tip',
				text: 'The solid that suddenly appears in a liquid has a name: a precipitate.'
			},
			changes: ['− the three pictures', '+ five sign cards', '+ an example of the tapped sign'],
			metrics: fiveSigns('').metrics,
			interact: {
				kind: 'tap',
				key: 'sign',
				label: 'Tap a sign',
				targets: SIGNS.map((s) => `c_${s.id}`),
				mode: 'one'
			},
			scene: fiveSigns('').scene,
			live: (v) => fiveSigns(String(v.sign ?? '').replace(/^c_/, ''))
		},
		{
			short: 'Bubbles in a pan',
			chapter: 'predict',
			title: 'Do bubbles always mean a reaction?',
			body: [
				'Heat a pan of water and it bubbles hard. Bubbles were one of the five signs. So is boiling a chemical reaction?'
			],
			revealBody: [
				'No. The bubbles are <b>steam</b>: water particles spread out as a gas. They are still water. Cool the steam on a cold plate and you get water back.',
				'A sign is a clue, not proof. You must also ask: is the stuff at the end a different substance?'
			],
			callout: {
				kind: 'warn',
				text: 'Bubbles, warmth and colour changes can also come from physical changes: boiling, heating from outside, mixing paints. A reaction is certain only when a new substance is made.'
			},
			changes: [
				'− sign cards',
				'+ boiling water over a burner',
				'+ zoom on a bubble',
				'~ (after you answer) water particles appear in the bubble'
			],
			metrics: { sign: 'gas (bubbles)', new: '?' },
			predict: {
				question: 'A pan of water bubbles as it boils. Is that a chemical reaction?',
				choices: [
					{
						text: 'Yes: bubbles are a sign of a reaction',
						hint: 'Look inside a bubble: it is water as a gas. Nothing new was made.'
					},
					{
						text: 'Yes: the water got hotter',
						hint: 'The heat came from the burner. A reaction that gives out heat gets hot by itself.'
					},
					{ text: 'No: the bubbles are still water, as steam', correct: true },
					{
						text: 'No: reactions never make bubbles',
						hint: 'Many reactions make bubbles, like vinegar and baking soda. What matters is what the bubbles are made of.'
					}
				]
			},
			scene: { entities: boiling(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: boiling(true) },
							metrics: { sign: 'gas (bubbles)', new: 'no, still water' }
						}
					: {}
		},
		{
			short: 'Test the gas',
			chapter: 'prove',
			title: 'Proving that a new gas was made',
			body: [
				'To be sure the fizz is a new substance, <b>test the gas</b>. Lead it through a tube into clear limewater.',
				'The limewater turns milky. That is the test for carbon dioxide gas. Vinegar and baking soda had no carbon dioxide gas in them at the start, so a new substance really was made.'
			],
			callout: {
				kind: 'tip',
				text: 'Limewater is chuna (slaked lime) dissolved in water and filtered. It is a safe test with goggles on, but keep it away from your eyes.'
			},
			changes: [
				'− burner and zoom',
				'+ fizzing flask with a delivery tube',
				'+ limewater turning milky',
				'+ the test result'
			],
			metrics: { sign: 'gas', new: 'yes: carbon dioxide' },
			scene: { entities: limewaterTest() }
		},
		{
			short: 'Sort the changes',
			chapter: 'explore',
			title: 'Which of these are reactions?',
			body: [
				'Tap every change that makes a new substance. Look for the signs, then ask: is the stuff at the end something different?'
			],
			revealBody: [
				'Rusting, burning and souring make new substances: brown rust, ash and smoke, sour curds. Each shows a sign: a new colour, heat and light, a new smell.',
				'Melting, dissolving and boiling only change how the particles are arranged. They are <b>physical changes</b>.'
			],
			callout: {
				kind: 'insight',
				text: 'A useful check: a physical change is usually easy to undo. Cool melted butter and it is butter again; you can never turn ash back into a matchstick.'
			},
			changes: [
				'− flask and limewater',
				'+ six everyday changes',
				'~ (after you answer) the three reactions turn green with their signs'
			],
			metrics: sorting([], false).metrics,
			interact: {
				kind: 'tap',
				key: 'picked',
				label: 'Tap every reaction',
				targets: CHANGES.map((c) => `k_${c.id}`),
				mode: 'many',
				answer: ['k_rust', 'k_match', 'k_milk'],
				hints: [
					{
						targets: ['k_butter'],
						text: 'Melted butter sets again in the fridge. It is still butter.'
					},
					{
						targets: ['k_sugar'],
						text: 'Let the water dry up and the sugar is left behind. Nothing new formed.'
					},
					{ targets: ['k_boil'], text: 'Steam is still water, as a gas.' }
				]
			},
			scene: sorting([], false).scene,
			live: (v) =>
				sorting(
					tapped(v.picked).map((t) => t.replace(/^k_/, '')),
					Boolean(v.revealed)
				)
		},
		{
			short: 'No sign at all',
			chapter: 'insight',
			title: 'Some reactions hide their signs',
			body: [
				'Mix a colourless dilute acid with a colourless dilute alkali. Nothing fizzes and nothing changes colour. Yet a reaction happens: a <b>salt and water</b> form.',
				'The only clue is a temperature rise of about 7 °C, which you need a thermometer to notice. So “I see no sign” does not always mean “no reaction”.'
			],
			callout: {
				kind: 'insight',
				text: 'When the signs are too small to see, chemists use tests (like limewater for carbon dioxide) and measurements (like temperature).'
			},
			changes: ['− six cards', '+ acid and alkali mixed', '+ thermometer: 25 °C → 32 °C'],
			metrics: { sign: 'small temperature rise', new: 'yes: a salt and water' },
			scene: { entities: neutralise() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A chemical reaction makes a <b>new substance</b>.</li><li>Five signs: a gas, a colour change, heat or light, a solid forming, a new smell.</li><li>A sign is a clue, not proof: boiling water bubbles but stays water.</li><li>A test proves it: carbon dioxide turns limewater milky.</li><li>Some reactions show almost no sign, so measure (for example, the temperature).</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: writing down what reacts and what is made, in a word equation.'
			},
			changes: ['− beakers and thermometer', '+ the five signs with examples'],
			metrics: { sign: 'gas, colour, heat or light, solid, smell', new: 'the proof' },
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'A reaction gives off a colourless gas. Which observation proves the gas is carbon dioxide?',
			choices: [
				{ text: 'It fizzes out of the liquid' },
				{ text: 'It turns limewater milky', correct: true },
				{ text: 'It has no smell' },
				{ text: 'It makes the beaker feel warm' }
			],
			explain:
				'Fizzing only shows that a gas formed. Turning limewater milky is the test for carbon dioxide.'
		},
		{
			kind: 'choice',
			question: 'You stir sugar into water and it disappears. Is this a chemical reaction?',
			choices: [
				{ text: 'Yes: the sugar has gone' },
				{ text: 'Yes: the water tastes different' },
				{ text: 'No: the sugar is still there, only spread out', correct: true },
				{ text: 'No: nothing ever reacts with water' }
			],
			explain: 'Dissolving is a physical change. Dry the water off and you get the same sugar back.'
		}
	]
};

export default lesson;
