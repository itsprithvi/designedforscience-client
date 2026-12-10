import type { Entity } from '@dfs/engine';
import { glass, molecule, type GlassEntity } from '@dfs/kit-chem-2d';
import { counter, panel, segment, table, text } from '@dfs/kit-math-2d';
import { tapped } from '../../../live';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/05-acids-bases-salts/01-acids-and-bases-around-us.md
 * Six kitchen beakers keep their ids (bLemon…) so they slide from a mixed row
 * into two families. Colour code for the whole module: acids red (`error`),
 * bases blue. Antacid model: 6 pieces of extra acid, each tablet cancels 2.
 */

type Entities = Record<string, Entity>;

interface Item {
	id: string;
	name: string;
	family: 'acid' | 'base';
	what: string;
	look: Partial<GlassEntity>;
}

const ITEMS: Item[] = [
	{
		id: 'bLemon',
		name: 'lemon juice',
		family: 'acid',
		what: 'citric acid',
		look: { fill: 0.6, liquid: '#f2d64b', liquidAlpha: 0.55 }
	},
	{
		id: 'bSoap',
		name: 'soap water',
		family: 'base',
		what: 'slippery',
		look: { fill: 0.6, liquid: '#8ec5ea', liquidAlpha: 0.45, bubbles: 4, phase: 0.2 }
	},
	{
		id: 'bVinegar',
		name: 'vinegar',
		family: 'acid',
		what: 'acetic acid',
		look: { fill: 0.6, liquid: '#e3d6a8', liquidAlpha: 0.45 }
	},
	{
		id: 'bSoda',
		name: 'baking soda',
		family: 'base',
		what: '$\\ce{NaHCO3}$',
		look: { fill: 0.6, liquid: '#cfe3ea', liquidAlpha: 0.35, solid: 0.18, solidColor: '#bdbdbd' }
	},
	{
		id: 'bCurd',
		name: 'curd',
		family: 'acid',
		what: 'lactic acid',
		look: { fill: 0.55, liquid: '#d9d2bf', liquidAlpha: 0.8 }
	},
	{
		id: 'bAntacid',
		name: 'antacid',
		family: 'base',
		what: '$\\ce{Mg(OH)2}$',
		look: { fill: 0.6, liquid: '#c9c9cf', liquidAlpha: 0.7 }
	}
];
const ACIDS = ITEMS.filter((i) => i.family === 'acid').map((i) => i.id);
const ROW_X = [85, 210, 335, 460, 585, 710];

const beaker = (it: Item, x: number, y: number) =>
	glass('beaker', x, y, { w: 80, h: 90, label: it.name, ...it.look });

/** Six beakers in a mixed row; `shown` lists the items whose family is revealed. */
function row(shown: string[]): Entities {
	const out: Entities = {
		ask: text(400, 60, 'Which are acids, and which are bases?', { size: 22, tone: 'unknown' })
	};
	ITEMS.forEach((it, i) => {
		const x = ROW_X[i]!;
		out[it.id] = beaker(it, x, 300);
		if (shown.includes(it.id)) {
			out[`f${i}`] = text(x, 352, it.family, {
				size: 18,
				tone: it.family === 'acid' ? 'error' : 'blue'
			});
			out[`w${i}`] = text(x, 378, it.what, { size: 15, bold: false });
		} else out[`f${i}`] = text(x, 352, '?', { size: 22, tone: 'unknown' });
	});
	return out;
}

/** The beakers sorted into two families, bases at height y. */
function families(y: number): Entities {
	const out: Entities = {
		hAcid: text(210, y - 145, 'Acids', { size: 24, tone: 'error' }),
		hBase: text(585, y - 145, 'Bases', { size: 24, tone: 'blue' })
	};
	const acids = ITEMS.filter((i) => i.family === 'acid');
	const bases = ITEMS.filter((i) => i.family === 'base');
	acids.forEach((it, i) => (out[it.id] = beaker(it, ROW_X[i]!, y)));
	bases.forEach((it, i) => (out[it.id] = beaker(it, ROW_X[i + 3]!, y)));
	return out;
}

// ── Step 6: the antacid model ───────────────────────────────────────────────
const H_POS: [number, number][] = [
	[150, 225],
	[230, 225],
	[310, 225],
	[150, 290],
	[230, 290],
	[310, 290]
];

function stomach(tablets: number) {
	const left = 6 - 2 * tablets;
	const out: Entities = {
		gut: glass('beaker', 230, 390, {
			w: 300,
			h: 260,
			fill: 0.8,
			liquid: '#f08a7a',
			liquidAlpha: 0.3,
			label: 'your stomach'
		})
	};
	H_POS.forEach(([x, y], i) => {
		const gone = i < 2 * tablets;
		out[`h${i}`] = counter(x, y, {
			r: 20,
			tone: 'error',
			text: '$\\ce{H+}$',
			crossed: gone,
			opacity: gone ? 0.3 : 1
		});
	});
	for (let t = 0; t < tablets; t++)
		out[`t${t}`] = counter(160 + 70 * t, 352, { r: 15, tone: 'blue' });
	out.model = panel(
		450,
		120,
		320,
		[
			'6 pieces of extra acid',
			'Each tablet cancels 2',
			`Tablets: ${tablets}`,
			`Extra acid left: ${left}`
		],
		{ title: 'In this model', size: 18, highlight: left === 0 ? 3 : undefined }
	);
	out.key = text(610, 340, 'blue dot: one antacid tablet', { size: 15, bold: false });
	return {
		scene: { entities: out },
		metrics: { acids: 3, bases: 3, extra: left }
	};
}

const lesson: LessonInput = {
	id: 'acids-and-bases-around-us',
	title: 'Lemons, soap and antacids: acids and bases',
	summary:
		'Why is lemon juice sour, why does soap feel slippery, and how does an antacid stop that burning feeling after a spicy meal?',
	level: 'beginner',
	minutes: 8,
	version: 1,
	requires: ['signs-of-a-reaction'],
	metrics: [
		{ key: 'acids', label: 'Acids found' },
		{ key: 'bases', label: 'Bases found' },
		{ key: 'extra', label: 'Extra acid left' }
	],
	goals: [
		{ text: 'Sort everyday things into acids and bases', step: 2 },
		{ text: 'Describe acids and bases, and say what an alkali is', step: 3 },
		{ text: 'Explain why strong bases are as dangerous as strong acids', step: 4 },
		{ text: 'Say what every acid has in common: hydrogen it gives away in water', step: 5 },
		{ text: 'Explain how an antacid cancels extra stomach acid', step: 6 }
	],
	steps: [
		{
			short: 'Six things',
			chapter: 'problem',
			title: 'Sour, bitter, slippery: which family is each in?',
			body: [
				'Here are six things from a kitchen and a medicine cupboard. Lemon juice, vinegar and curd taste sour. Soap and baking soda taste bitter, and soap feels slippery between your fingers.',
				'Chemists sort them into two families: <b>acids</b> and <b>bases</b>. Which family is each one in, and what makes the families different?'
			],
			callout: {
				kind: 'concept',
				text: 'The word acid comes from the Latin “acidus”, which means sour.'
			},
			changes: ['+ six beakers from the kitchen', '+ a ? under each'],
			metrics: { acids: '?', bases: '?', extra: '?' },
			scene: { entities: row([]) }
		},
		{
			short: 'Find the acids',
			chapter: 'explore',
			title: 'Acids taste sour',
			body: [
				'Every acid you can eat tastes <b>sour</b>. Tap each of the three that taste sour.',
				'Lemon juice holds citric acid, vinegar holds acetic acid (also called ethanoic acid) and curd holds lactic acid. The other three are <b>bases</b>: they taste bitter and feel soapy.'
			],
			callout: {
				kind: 'warn',
				text: 'In a lab, never taste or touch anything to test it. Some acids and bases burn skin and are poisonous. Here we only use foods you already know.'
			},
			changes: ['~ each tapped beaker shows its family and the acid in it'],
			metrics: { acids: 0, bases: '?', extra: '?' },
			interact: {
				kind: 'tap',
				key: 'sour',
				label: 'Tap every sour one',
				mode: 'many',
				targets: ITEMS.map((i) => i.id),
				answer: ACIDS,
				hints: [
					{
						targets: ['bSoap'],
						text: 'Soap tastes bitter and feels slippery: that is a base.'
					},
					{ targets: ['bSoda'], text: 'Baking soda tastes bitter, not sour.' },
					{
						targets: ['bAntacid'],
						text: 'An antacid tastes chalky. Its job is to cancel acid, so it can’t be one.'
					}
				]
			},
			scene: { entities: row([]) },
			live: (v) => {
				const picked = tapped(v.sour).filter((id) => ACIDS.includes(id));
				const done = v.revealed === true || ACIDS.every((id) => picked.includes(id));
				return {
					scene: { entities: row(done ? ITEMS.map((i) => i.id) : picked) },
					metrics: done
						? { acids: 3, bases: 3, extra: '?' }
						: { acids: picked.length, bases: '?', extra: '?' }
				};
			}
		},
		{
			short: 'Two families',
			chapter: 'insight',
			title: 'Acids and bases are opposite families',
			body: [
				'<b>Acids</b> taste sour. Strong ones, like the acid in a car battery, eat away metals and marble. Weak ones, like citric acid, are safe to eat.',
				'<b>Bases</b> taste bitter and feel soapy. A base can cancel an acid. A base that dissolves in water is called an <b>alkali</b>: soap water and baking soda water are alkalis.'
			],
			callout: {
				kind: 'insight',
				text: 'Not every acid is dangerous. You eat citric acid in lemons and lactic acid in curd every day.'
			},
			changes: ['~ the beakers sort into acids and bases', '+ a card of facts under each family'],
			metrics: { acids: 3, bases: 3, extra: '?' },
			scene: {
				entities: {
					...families(230),
					pAcid: panel(
						30,
						285,
						360,
						['Taste sour', 'Many eat away metals and marble', 'Weak ones are in food'],
						{ title: 'Acids', size: 16, lineH: 30 }
					),
					pBase: panel(
						410,
						285,
						360,
						['Taste bitter, feel soapy', 'Cancel acids', 'Alkali: a base that dissolves'],
						{ title: 'Bases', size: 16, lineH: 30 }
					)
				}
			}
		},
		{
			short: 'Is a base safe?',
			chapter: 'predict',
			title: 'Vinegar or drain cleaner: which is more dangerous?',
			body: [
				'Vinegar is an acid. Drain cleaner contains sodium hydroxide, $\\ce{NaOH}$, a base. Which one is more dangerous to spill on your hand?'
			],
			revealBody: [
				'Drain cleaner. <b>Strong bases burn skin</b> as badly as strong acids, and they are even worse in the eyes. Vinegar is a weak acid, safe enough to put on food.',
				'So “acid” does not mean dangerous, and “base” does not mean safe. What matters is how strong it is.'
			],
			callout: {
				kind: 'warn',
				text: 'Being the opposite of acids does not make bases harmless. Always wear goggles and gloves with drain cleaner.'
			},
			changes: ['+ vinegar and drain cleaner', '~ (after you answer) a safety label under each'],
			metrics: { acids: 3, bases: 3, extra: '?' },
			predict: {
				question: 'Which is more dangerous to spill on your skin?',
				choices: [
					{
						text: 'Vinegar, because acids burn and bases don’t',
						hint: 'Strong bases burn skin and eyes too. Drain cleaner is a strong base.'
					},
					{ text: 'Drain cleaner: strong bases burn skin too', correct: true },
					{
						text: 'Neither: bases cancel acids, so both are safe',
						hint: 'Cancelling acids is what bases do to acids, not to skin. A strong base attacks skin on its own.'
					}
				]
			},
			scene: { entities: danger(false) },
			live: ({ revealed }) => (revealed ? { scene: { entities: danger(true) } } : {})
		},
		{
			short: 'What acids share',
			chapter: 'derive',
			title: 'Every acid has hydrogen it can give away',
			body: [
				'Look at the formulas. <b>Every acid contains hydrogen</b>, H. In water, an acid lets go of some of its hydrogen as a hydrogen ion, $\\ce{H+}$: a hydrogen atom that has lost its electron.',
				'Having hydrogen is not enough. Water, methane and sugar all contain hydrogen, but they keep hold of it, so they are not acids.',
				'Many bases contain OH, called <b>hydroxide</b>: sodium hydroxide $\\ce{NaOH}$, chuna (slaked lime, $\\ce{Ca(OH)2}$) and the antacid $\\ce{Mg(OH)2}$.'
			],
			callout: {
				kind: 'concept',
				text: 'An acid is a substance that gives away hydrogen ions, $\\ce{H+}$, in water. That is what makes all acids behave alike.'
			},
			changes: [
				'− beakers',
				'+ table of four acids and their formulas',
				'+ HCl letting go of H⁺ in water'
			],
			metrics: { acids: 3, bases: 3, extra: '?' },
			scene: {
				entities: {
					acids: table(
						30,
						50,
						[
							['Acid', 'Formula', 'Found in'],
							['hydrochloric acid', '$\\ce{HCl}$', 'your stomach'],
							['acetic acid', '$\\ce{CH3COOH}$', 'vinegar'],
							['citric acid', '$\\ce{C6H8O7}$', 'lemons'],
							['sulfuric acid', '$\\ce{H2SO4}$', 'car batteries']
						],
						{ colW: [190, 140, 140], rowH: 44, size: 16 }
					),
					hcl: molecule(630, 95, 'hydrogen-chloride', { mode: 'ball' }),
					arrow: segment(630, 140, 630, 200, { arrow: 'end', width: 3, tone: 'accent' }),
					arrowL: text(645, 170, 'in water', { size: 16, anchor: 'start', bold: false }),
					split: molecule(630, 245, 'hydrogen-chloride', {
						mode: 'ball',
						spread: 2.4,
						bonds: [0, 1, 0],
						charges: ['+', '−']
					}),
					hIon: text(570, 295, '$\\ce{H+}$', { size: 18, tone: 'error' }),
					clIon: text(702, 295, '$\\ce{Cl-}$', { size: 18 }),
					notAcid: text(30, 345, 'Hydrogen, but not acids: $\\ce{H2O}$, $\\ce{CH4}$, sugar', {
						size: 18,
						anchor: 'start',
						w: 600
					}),
					bases: text(
						30,
						395,
						'Many bases have OH: $\\ce{NaOH}$, $\\ce{Ca(OH)2}$, $\\ce{Mg(OH)2}$',
						{ size: 18, anchor: 'start', tone: 'blue', w: 600 }
					)
				}
			}
		},
		{
			short: 'The antacid',
			chapter: 'explore',
			title: 'A base cancels an acid',
			body: [
				'Too much stomach acid feels like burning in your chest. An antacid such as milk of magnesia is a <b>base</b>. Drag the slider to swallow tablets.',
				'Each tablet cancels some of the extra acid. In this model, one tablet cancels two pieces, so <b>three tablets</b> cancel all six. Acid and base cancel each other out.'
			],
			callout: {
				kind: 'tip',
				text: 'The next lessons show how to measure how acidic something is, and what an acid and a base turn into when they cancel.'
			},
			changes: [
				'− table and molecules',
				'+ stomach with 6 pieces of extra acid',
				'+ slider for antacid tablets'
			],
			metrics: stomach(0).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'tablets', label: 'Antacid tablets', min: 0, max: 3, step: 1, value: 0 }]
			},
			scene: stomach(0).scene,
			live: (v) => stomach(Math.max(0, Math.min(3, Math.round(Number(v.tablets)))))
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Acids</b> taste sour: citric acid in lemons, acetic acid in vinegar, lactic acid in curd.</li><li><b>Bases</b> taste bitter and feel soapy. An <b>alkali</b> is a base that dissolves in water.</li><li>Every acid gives away hydrogen ions, $\\ce{H+}$, in water. Many bases contain hydroxide, OH.</li><li>Strong acids and strong bases both burn. Never taste or touch lab chemicals.</li><li>A base cancels an acid: that is how an antacid works.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: you can’t taste chemicals in a lab, so how do you tell an acid from a base? With a dye that changes colour.'
			},
			changes: ['− stomach and slider', '+ the two families side by side'],
			metrics: { acids: 3, bases: 3, extra: 0 },
			scene: {
				entities: {
					...families(230),
					sAcid: text(210, 300, 'sour · give away $\\ce{H+}$', { size: 18, w: 340 }),
					sBase: text(585, 300, 'bitter, soapy · cancel acids', { size: 18, w: 340 }),
					all: text(400, 380, 'An acid and a base cancel each other out.', { size: 22 })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Which of these is an acid?',
			choices: [
				{ text: '$\\ce{KOH}$' },
				{ text: '$\\ce{CH4}$' },
				{ text: '$\\ce{HNO3}$', correct: true },
				{ text: '$\\ce{Ca(OH)2}$' }
			],
			explain:
				'Nitric acid, $\\ce{HNO3}$, gives away hydrogen ions in water. Methane has hydrogen but keeps hold of it, and the other two are bases with hydroxide.'
		},
		{
			kind: 'choice',
			question: 'What is an alkali?',
			choices: [
				{ text: 'Any acid that is weak' },
				{ text: 'A base that dissolves in water', correct: true },
				{ text: 'A salt that tastes bitter' },
				{ text: 'Any substance that contains hydrogen' }
			],
			explain:
				'Bases cancel acids. The ones that dissolve in water, like soap and baking soda, are called alkalis.'
		}
	]
};

/** Step 4: vinegar against drain cleaner. */
function danger(revealed: boolean): Entities {
	const out: Entities = {
		vin: glass('beaker', 200, 300, {
			fill: 0.6,
			liquid: '#e3d6a8',
			liquidAlpha: 0.45,
			label: 'vinegar'
		}),
		drain: glass('beaker', 600, 300, {
			fill: 0.6,
			liquid: '#9fb6d6',
			liquidAlpha: 0.45,
			label: 'drain cleaner'
		}),
		vinF: text(200, 352, 'acid', { size: 18, tone: 'error' }),
		drainF: text(600, 352, 'base', { size: 18, tone: 'blue' })
	};
	if (revealed) {
		out.vinS = text(200, 384, 'weak acid: safe to eat', { size: 17, bold: false });
		out.drainS = text(600, 384, 'strong base: burns skin', { size: 17, tone: 'error' });
		out.gear = text(600, 412, 'wear gloves and goggles', { size: 15, bold: false });
	} else out.q = text(400, 230, '?', { size: 72, tone: 'unknown' });
	return out;
}

export default lesson;
