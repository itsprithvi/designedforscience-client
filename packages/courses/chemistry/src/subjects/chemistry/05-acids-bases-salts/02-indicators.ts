import type { Entity, Tone } from '@dfs/engine';
import { glass } from '@dfs/kit-chem-2d';
import { counter, panel, polygon, rect, segment, table, text } from '@dfs/kit-math-2d';
import { tapped } from '../../../live';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/05-acids-bases-salts/02-indicators.md
 * Paper strips are two rects (dry top, wet bottom) so only the wet end
 * changes colour. Litmus colours use the `error` (red) and `blue` tones;
 * turmeric is `given` (yellow) turning `accent` (red-brown). Red cabbage
 * colours are CSS colours on the tube liquid.
 */

type Entities = Record<string, Entity>;
type Liquid = 'lemon' | 'water' | 'soap';

const LIQ: Record<Liquid, { name: string; color: string; verdict: string }> = {
	lemon: { name: 'lemon juice', color: '#f2d64b', verdict: 'acid' },
	water: { name: 'water', color: '#cfe3ea', verdict: 'neutral' },
	soap: { name: 'soap water', color: '#8ec5ea', verdict: 'base' }
};

const asLiquid = (v: unknown): Liquid => (v === 'water' || v === 'soap' ? v : 'lemon');

// ── Beaker and strips ───────────────────────────────────────────────────────
const SURFACE = 270; // liquid level in the beaker (base 390, 200 tall, 60 % full)

/** A paper strip at centre x: dry top in `dry`, wet end in `wet`. */
function strip(id: string, x: number, dry: Tone, wet: Tone, name: string): Entities {
	return {
		[`${id}Dry`]: rect(x - 15, 160, 30, SURFACE - 160, { tone: dry, fill: 0.8, width: 1.5 }),
		[`${id}Wet`]: rect(x - 15, SURFACE, 30, 60, { tone: wet, fill: 0.8, width: 1.5 }),
		[`${id}L`]: text(x, 140, name, { size: 16 })
	};
}

const beaker = (color: string, label: string) =>
	glass('beaker', 220, 390, { w: 240, h: 200, fill: 0.6, liquid: color, liquidAlpha: 0.4, label });

// ── Step 2: litmus ──────────────────────────────────────────────────────────
function litmus(l: Liquid) {
	const redWet: Tone = l === 'soap' ? 'blue' : 'error';
	const blueWet: Tone = l === 'lemon' ? 'error' : 'blue';
	const red = l === 'soap' ? 'turns blue' : 'stays red';
	const blue = l === 'lemon' ? 'turns red' : 'stays blue';
	return {
		scene: {
			entities: {
				beaker: beaker(LIQ[l].color, LIQ[l].name),
				...strip('red', 165, 'error', redWet, 'red litmus'),
				...strip('blue', 285, 'blue', blueWet, 'blue litmus'),
				facts: panel(
					420,
					120,
					350,
					[`Red litmus: ${red}`, `Blue litmus: ${blue}`, `Verdict: ${LIQ[l].verdict}`],
					{ title: 'What the strips say', size: 18, highlight: 2 }
				)
			}
		},
		metrics: { red, blue, verdict: LIQ[l].verdict }
	};
}

// ── Step 3: only one strip ──────────────────────────────────────────────────
function oneStrip(revealed: boolean): Entities {
	const out: Entities = {
		beaker: beaker('#d8e6ec', 'unknown liquid'),
		...strip('blue', 285, 'blue', 'blue', 'blue litmus'),
		q: text(160, 220, '?', { size: 48, tone: 'unknown' })
	};
	if (revealed) {
		delete out.q;
		Object.assign(out, strip('red', 165, 'error', 'error', 'red litmus'));
		out.facts = panel(
			420,
			120,
			350,
			['Blue stays blue: not an acid', 'Red turns blue: base', 'Red stays red: neutral'],
			{ title: 'Test with both strips', size: 18 }
		);
	}
	return out;
}

// ── Step 4: turmeric ────────────────────────────────────────────────────────
function turmeric(l: Liquid) {
	return {
		scene: {
			entities: {
				beaker: beaker(LIQ[l].color, LIQ[l].name),
				...strip('tur', 220, 'given', l === 'soap' ? 'accent' : 'given', 'turmeric paper'),
				facts: panel(
					420,
					120,
					350,
					['In lemon juice: yellow', 'In water: yellow', 'In soap water: red-brown'],
					{ title: 'Turmeric paper', size: 18, highlight: ['lemon', 'water', 'soap'].indexOf(l) }
				)
			}
		},
		metrics: { red: '–', blue: '–', verdict: LIQ[l].verdict }
	};
}

// ── Step 1: the shirts ──────────────────────────────────────────────────────
function shirt(id: string, cx: number, cy: number, stain: Tone): Entities {
	return {
		[id]: polygon(
			[
				cx - 35,
				cy - 90,
				cx - 70,
				cy - 80,
				cx - 110,
				cy - 40,
				cx - 85,
				cy - 15,
				cx - 70,
				cy - 30,
				cx - 70,
				cy + 90,
				cx + 70,
				cy + 90,
				cx + 70,
				cy - 30,
				cx + 85,
				cy - 15,
				cx + 110,
				cy - 40,
				cx + 70,
				cy - 80,
				cx + 35,
				cy - 90,
				cx,
				cy - 70
			],
			{ fill: 0, width: 2.5 }
		),
		[`${id}S`]: counter(cx + 15, cy + 25, { r: 24, tone: stain })
	};
}

// ── Step 6: red cabbage ─────────────────────────────────────────────────────
const CABBAGE = '#6a3d9a';
const TUBES: { id: string; name: string; color: string; word: string; verdict: string }[] = [
	{ id: 'tLemon', name: 'lemon juice', color: '#c8102e', word: 'red', verdict: 'acid' },
	{ id: 'tVinegar', name: 'vinegar', color: '#e0559a', word: 'pink', verdict: 'acid' },
	{ id: 'tWater', name: 'water', color: CABBAGE, word: 'purple', verdict: 'neutral' },
	{ id: 'tSoda', name: 'baking soda', color: '#3b6fc4', word: 'blue', verdict: 'base' },
	{ id: 'tSoap', name: 'soap water', color: '#3aa655', word: 'green', verdict: 'base' }
];
const TUBE_X = [120, 260, 400, 540, 680];

function tubes(done: string[], title: string): Entities {
	const out: Entities = { top: text(400, 60, title, { size: 22 }) };
	TUBES.forEach((t, i) => {
		const on = done.includes(t.id);
		const x = TUBE_X[i]!;
		out[t.id] = glass('tube', x, 330, {
			w: 40,
			h: 170,
			fill: 0.6,
			liquid: on ? t.color : CABBAGE,
			liquidAlpha: 0.75,
			label: t.name
		});
		if (on) {
			out[`c${i}`] = text(x, 382, t.word, { size: 16, bold: false });
			out[`v${i}`] = text(x, 408, t.verdict, {
				size: 17,
				tone: t.verdict === 'acid' ? 'error' : t.verdict === 'base' ? 'blue' : 'result'
			});
		}
	});
	return out;
}

const TOGGLE_OPTIONS = [
	{ value: 'lemon', label: 'Lemon juice' },
	{ value: 'water', label: 'Water' },
	{ value: 'soap', label: 'Soap water' }
];

const lesson: LessonInput = {
	id: 'indicators',
	title: 'Indicators: litmus, turmeric and red cabbage',
	summary:
		'A yellow haldi stain turns red when you scrub it with soap. Find out how a colour change tells an acid from a base.',
	level: 'beginner',
	minutes: 8,
	version: 1,
	requires: ['acids-and-bases-around-us'],
	metrics: [
		{ key: 'red', label: 'Red litmus' },
		{ key: 'blue', label: 'Blue litmus' },
		{ key: 'verdict', label: 'Verdict' }
	],
	goals: [
		{ text: 'Use red and blue litmus to sort a liquid into acid, neutral or base', step: 2 },
		{ text: 'Explain why one litmus strip that doesn’t change isn’t enough', step: 3 },
		{ text: 'Explain the turmeric stain that turns red with soap', step: 4 },
		{ text: 'Show that a two-colour indicator answers only one yes-or-no question', step: 5 },
		{ text: 'Use red cabbage juice to sort several liquids at once', step: 6 }
	],
	steps: [
		{
			short: 'The haldi stain',
			chapter: 'problem',
			title: 'Why does soap turn a yellow stain red?',
			body: [
				'Dal leaves a yellow turmeric (haldi) stain on a white shirt. Scrub it with soap and the stain turns <b>red-brown</b>. Rinse the soap out and it goes yellow again.',
				'Nothing was added to the stain except soap. So why does it change colour, and why does the colour come back?'
			],
			callout: {
				kind: 'concept',
				text: 'Last lesson: you can’t taste lab chemicals. This lesson finds a safe way to tell acids from bases.'
			},
			changes: [
				'+ a shirt with a yellow haldi stain',
				'+ the same stain after soap, red-brown',
				'+ the question'
			],
			metrics: { red: '?', blue: '?', verdict: '?' },
			scene: {
				entities: {
					...shirt('s1', 180, 210, 'given'),
					...shirt('s2', 620, 210, 'accent'),
					arrow: segment(330, 210, 470, 210, { arrow: 'end', width: 3, tone: 'accent' }),
					arrowL: text(400, 185, 'soap', { size: 18 }),
					l1: text(180, 330, 'haldi stain: yellow', { size: 17 }),
					l2: text(620, 330, 'scrubbed with soap: red-brown', { size: 17 }),
					q: text(400, 400, 'Why does the colour change?', { size: 22, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Litmus paper',
			chapter: 'explore',
			title: 'Litmus turns red in acid and blue in base',
			body: [
				'An <b>indicator</b> is a dye that has one colour in acids and a different colour in bases. Litmus is a dye from lichens, crusty growths on rocks and bark, soaked into paper strips.',
				'Switch the liquid. Acids turn blue litmus <b>red</b>. Bases turn red litmus <b>blue</b>. Something that is neither, like pure water, is <b>neutral</b>: neither strip changes.'
			],
			callout: { kind: 'tip', text: 'A memory aid: Base turns litmus Blue. Both start with B.' },
			changes: [
				'− shirts',
				'+ beaker with red and blue litmus',
				'+ switch: lemon juice, water, soap water'
			],
			metrics: litmus('lemon').metrics,
			interact: {
				kind: 'toggle',
				key: 'liquid',
				label: 'Liquid',
				value: 'lemon',
				options: TOGGLE_OPTIONS
			},
			scene: litmus('lemon').scene,
			live: (v) => litmus(asLiquid(v.liquid))
		},
		{
			short: 'Only one strip',
			chapter: 'predict',
			title: 'Blue litmus didn’t change. What is the liquid?',
			body: [
				'You dip blue litmus into a clear liquid. It stays blue. What can you say about the liquid?'
			],
			revealBody: [
				'Blue litmus only answers one question: “Is it an acid?” Staying blue means <b>no, it isn’t an acid</b>. It could be a base, or it could be neutral.',
				'To decide, dip red litmus as well. If red litmus turns blue, it’s a base. If it stays red too, the liquid is neutral.'
			],
			callout: {
				kind: 'warn',
				text: 'An indicator that doesn’t change only tells you what the liquid is not. Use both strips before you decide.'
			},
			changes: [
				'~ the liquid is unknown',
				'− red litmus',
				'+ (after you answer) red litmus and the two possible results'
			],
			metrics: { red: '?', blue: 'stays blue', verdict: '?' },
			predict: {
				question: 'Blue litmus stays blue. The liquid is…',
				choices: [
					{
						text: 'a base',
						hint: 'Pure water leaves blue litmus blue too, and water is neutral, not a base.'
					},
					{ text: 'an acid', hint: 'Acids turn blue litmus red. This strip stayed blue.' },
					{ text: 'a base or neutral: test with red litmus too', correct: true }
				]
			},
			scene: { entities: oneStrip(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: oneStrip(true) },
							metrics: { red: '?', blue: 'stays blue', verdict: 'not an acid' }
						}
					: {}
		},
		{
			short: 'Turmeric paper',
			chapter: 'explore',
			title: 'Turmeric spots bases: it turns red-brown',
			body: [
				'Paper soaked in turmeric is an indicator too. Switch the liquid. It stays <b>yellow</b> in acids and in neutral water, and turns <b>red-brown</b> in bases.',
				'Now the shirt makes sense. Soap is a base, so the turmeric stain turns red-brown. Rinse the soap away and the stain is yellow again. The dye is not ruined: its colour flips back and forth.'
			],
			callout: {
				kind: 'insight',
				text: 'An indicator’s colour change can go both ways. Add a base and it changes; take the base away and it changes back.'
			},
			changes: ['− litmus strips', '+ turmeric paper', '~ panel: turmeric’s colours'],
			metrics: turmeric('lemon').metrics,
			interact: {
				kind: 'toggle',
				key: 'liquid',
				label: 'Liquid',
				value: 'lemon',
				options: TOGGLE_OPTIONS
			},
			scene: turmeric('lemon').scene,
			live: (v) => turmeric(asLiquid(v.liquid))
		},
		{
			short: 'One question each',
			chapter: 'prove',
			title: 'A two-colour indicator answers one question',
			body: [
				'Look at turmeric: it is yellow in acids and yellow in water. So a yellow strip can’t tell you which one you have. It only answers <b>“Is it a base?”</b>',
				'Phenolphthalein works the same way: pink means base. Methyl orange is the other way round: red means acid. Each two-colour indicator answers <b>one yes-or-no question</b>. Litmus answers two because it comes as two strips.'
			],
			callout: {
				kind: 'concept',
				text: 'Phenolphthalein and methyl orange are lab indicators. Use a few drops, wear goggles, and never taste them.'
			},
			changes: ['− beaker', '+ table of four indicators', '+ the question each one answers'],
			metrics: { red: '–', blue: '–', verdict: '?' },
			scene: {
				entities: {
					colours: table(
						40,
						40,
						[
							['Indicator', 'In acid', 'Neutral', 'In base'],
							['litmus', 'red', 'no change', 'blue'],
							['turmeric', 'yellow', 'yellow', 'red-brown'],
							['phenolphthalein', 'colourless', 'colourless', 'pink'],
							['methyl orange', 'red', 'yellow', 'yellow']
						],
						{ colW: [210, 170, 170, 170], rowH: 40, size: 16 }
					),
					asks: panel(
						40,
						265,
						720,
						[
							'Turmeric and phenolphthalein: is it a base?',
							'Methyl orange: is it an acid?',
							'Litmus: two strips, two questions'
						],
						{ title: 'The question each one answers', size: 18 }
					)
				}
			}
		},
		{
			short: 'Red cabbage',
			chapter: 'explore',
			title: 'Red cabbage juice has a colour for everything',
			body: [
				'Boil chopped red cabbage in water (with an adult) and you get a purple juice. It is an indicator with <b>many colours</b>. Tap each tube to add a liquid to the cabbage juice.',
				'Lemon juice turns it red and vinegar pink. Water leaves it purple. Baking soda turns it blue and soap water green. One juice sorts acids, neutral and bases, and even hints at how strongly acidic each one is.'
			],
			callout: {
				kind: 'tip',
				text: 'Lemon juice (red) is more strongly acidic than vinegar (pink). The next lesson puts a number on “how strongly”.'
			},
			changes: [
				'− table',
				'+ five tubes of red cabbage juice',
				'~ each tapped tube changes colour'
			],
			metrics: { red: '–', blue: '–', verdict: '?' },
			interact: {
				kind: 'tap',
				key: 'added',
				label: 'Tap a tube to add its liquid',
				mode: 'many',
				targets: TUBES.map((t) => t.id)
			},
			scene: { entities: tubes([], 'Red cabbage juice in every tube') },
			live: (v) => {
				const done = tapped(v.added);
				const last = TUBES.find((t) => t.id === done.at(-1));
				return {
					scene: { entities: tubes(done, 'Red cabbage juice in every tube') },
					metrics: { red: '–', blue: '–', verdict: last ? last.verdict : '?' }
				};
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>An <b>indicator</b> is a dye with one colour in acids and another in bases.</li><li>Litmus: acids turn blue litmus red; bases turn red litmus blue; neutral changes neither.</li><li>Turmeric turns red-brown in bases; it stays yellow in acids and water.</li><li>A two-colour indicator answers one question. “No change” only says what a liquid is not.</li><li>Red cabbage juice has many colours, so it also hints at how strong an acid or base is.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: universal indicator and the pH scale, a number from 0 to 14 for how acidic or alkaline something is.'
			},
			changes: ['~ all five tubes coloured', '~ new heading'],
			metrics: {
				red: 'turns blue in base',
				blue: 'turns red in acid',
				verdict: 'acid, neutral or base'
			},
			scene: {
				entities: {
					...tubes(
						TUBES.map((t) => t.id),
						'Indicators change colour: acid or base?'
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'You dip red litmus paper into a liquid and it turns blue. The liquid is…',
			choices: [
				{ text: 'an acid' },
				{ text: 'neutral' },
				{ text: 'a base', correct: true },
				{ text: 'either an acid or neutral' }
			],
			explain: 'Bases turn red litmus blue. An acid or a neutral liquid would leave red litmus red.'
		},
		{
			kind: 'choice',
			question: 'A few drops of methyl orange turn red in a liquid. The liquid is…',
			choices: [
				{ text: 'an acid', correct: true },
				{ text: 'a base' },
				{ text: 'neutral' },
				{ text: 'pure water' }
			],
			explain: 'Methyl orange answers the question “Is it an acid?”: red means yes.'
		}
	]
};

export default lesson;
