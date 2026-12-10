import type { Entity, Tone } from '@dfs/engine';
import { periodicTable } from '@dfs/kit-chem-2d';
import { card, panel, rect, segment, text } from '@dfs/kit-math-2d';
import { tapped } from '../../../live';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/01-atoms-and-elements/01-elements-and-symbols.md
 * Element tiles have no kit entity: each is a rect with a big symbol and the
 * name under it (ids tile0…tile7 stay fixed so the switch swaps in place).
 *
 * Checks (python3): body by mass O 65 + C 18 + H 10 + N 3 = 96%; crust
 * O 46, Si 28, Al 8, Fe 5 (87%); air by volume N 78, O 21, Ar 0.9 (99.9%).
 * 118 elements known, 94 found in nature.
 */

type Entities = Record<string, Entity>;

/** A substance card, 150 × h, centred at (x, y). */
const sub = (x: number, y: number, label: string, tone?: Tone, h = 70) =>
	card(x, y, label, { w: 150, h, size: 20, ...(tone ? { tone } : {}) });

/** An element tile: a box with the symbol big and the name (and an old name) under it. */
function tile(id: string, x: number, y: number, sym: string, name: string, old = '', w = 150) {
	const out: Entities = {
		[`${id}Box`]: rect(x - w / 2, y - 60, w, 120, { tone: 'blue', fill: 0.1 }),
		[`${id}Sym`]: text(x, y - 18, sym, { size: 40 }),
		[`${id}Name`]: text(x, y + 26, name, { size: 16, bold: false })
	};
	if (old) out[`${id}Old`] = text(x, y + 46, old, { size: 14, tone: 'muted', bold: false });
	return out;
}

const ENGLISH: [string, string][] = [
	['H', 'hydrogen'],
	['C', 'carbon'],
	['O', 'oxygen'],
	['N', 'nitrogen'],
	['Ca', 'calcium'],
	['Cl', 'chlorine'],
	['Mg', 'magnesium'],
	['S', 'sulfur']
];
const LATIN: [string, string, string][] = [
	['Na', 'sodium', 'natrium'],
	['K', 'potassium', 'kalium'],
	['Fe', 'iron', 'ferrum'],
	['Cu', 'copper', 'cuprum'],
	['Ag', 'silver', 'argentum'],
	['Au', 'gold', 'aurum'],
	['Pb', 'lead', 'plumbum'],
	['Sn', 'tin', 'stannum']
];
const COLS = [130, 310, 490, 670];

function symbols(src: string) {
	const e: Entities = {};
	const list = src === 'latin' ? LATIN : ENGLISH.map(([s, n]) => [s, n, ''] as const);
	list.forEach(([s, n, old], i) =>
		Object.assign(e, tile(`tile${i}`, COLS[i % 4]!, i < 4 ? 160 : 300, s, n, old))
	);
	e.rule = text(400, 400, 'first letter capital, second letter small', { size: 18 });
	return {
		scene: { entities: e },
		metrics: {
			known: '?',
			nature: '?',
			sym: list.map(([s]) => s).join(', ')
		}
	};
}

// ── Step 3: which is an element? ───────────────────────────────────────────
const FOUR: [string, string][] = [
	['water', 'hydrogen + oxygen'],
	['air', 'a mixture of gases'],
	['gold', 'can’t be split'],
	['salt', 'sodium + chlorine']
];
function four(revealed: boolean) {
	const e: Entities = {};
	FOUR.forEach(([name, cap], i) => {
		e[`f${i}`] = sub(COLS[i]!, 170, name, revealed && i === 2 ? 'result' : undefined, 80);
		if (revealed)
			e[`fc${i}`] = text(COLS[i]!, 250, cap, {
				size: 15,
				tone: i === 2 ? 'result' : 'muted'
			});
	});
	return { scene: { entities: e } };
}

// ── Step 4: tap the elements ───────────────────────────────────────────────
const EIGHT = ['iron', 'sugar', 'oxygen', 'water', 'copper', 'salt', 'carbon', 'chalk'];
const IS_ELEMENT = new Set(['iron', 'oxygen', 'copper', 'carbon']);
function sort(picked: Set<string>, revealed: boolean) {
	const e: Entities = {};
	EIGHT.forEach((name, i) => {
		const on = revealed ? IS_ELEMENT.has(name) : picked.has(`s_${name}`);
		e[`s_${name}`] = sub(COLS[i % 4]!, i < 4 ? 150 : 270, name, on ? 'result' : undefined);
	});
	if (revealed) e.found = text(400, 375, '4 of these 8 are elements', { size: 20, tone: 'result' });
	return { scene: { entities: e } };
}

// ── Step 7: the periodic table ─────────────────────────────────────────────
const WHERE: Record<string, { heat: Record<string, number>; cap: string; sym: string }> = {
	body: {
		heat: { O: 0.9, C: 0.45, H: 0.3, N: 0.15 },
		cap: 'Your body by mass: oxygen 65%, carbon 18%, hydrogen 10%, nitrogen 3%',
		sym: 'O, C, H, N'
	},
	crust: {
		heat: { O: 0.9, Si: 0.6, Al: 0.3, Fe: 0.2 },
		cap: 'Earth’s crust by mass: oxygen 46%, silicon 28%, aluminium 8%, iron 5%',
		sym: 'O, Si, Al, Fe'
	},
	air: {
		heat: { N: 0.9, O: 0.4, Ar: 0.12 },
		cap: 'Air by volume: nitrogen 78%, oxygen 21%, argon 0.9%',
		sym: 'N, O, Ar'
	}
};
function table118(where: string) {
	const w = WHERE[where] ?? WHERE.body!;
	return {
		scene: {
			entities: {
				pt: periodicTable(58, 40, {
					cell: 38,
					cellH: 36,
					fBlock: true,
					highlight: Object.keys(w.heat),
					fadeOthers: true,
					heat: w.heat
				}),
				cap: text(400, 405, w.cap, { size: 16 })
			}
		},
		metrics: { known: 118, nature: 94, sym: w.sym }
	};
}

const lesson: LessonInput = {
	id: 'elements-and-symbols',
	title: 'Elements: the 118 ingredients of everything',
	summary:
		'Water, salt, sugar, gold and air look nothing alike, yet everything around you is built from a short list of basic ingredients. Meet them and learn their one- and two-letter names.',
	level: 'beginner',
	minutes: 8,
	version: 1,
	requires: ['pure-substances-and-mixtures'],
	metrics: [
		{ key: 'known', label: 'Elements known' },
		{ key: 'nature', label: 'Found in nature' },
		{ key: 'sym', label: 'Symbols' }
	],
	goals: [
		{
			text: 'Say what an element is: a pure substance that can’t be broken down into simpler substances',
			step: 2
		},
		{ text: 'Tell elements apart from substances made of two or more elements', step: 4 },
		{
			text: 'Read and write element symbols, with a capital first letter and a small second letter',
			step: 6
		},
		{
			text: 'Know that there are 118 elements, arranged in the periodic table, and that a few of them make up most of everything',
			step: 7
		}
	],
	steps: [
		{
			short: 'Millions of things',
			chapter: 'problem',
			title: 'How many ingredients make everything?',
			body: [
				'Look around a kitchen: water, salt, sugar, a gold ring, a copper pot, the air you breathe. Chemists know of <b>millions</b> of different substances.',
				'A few dozen ingredients make every dish in a cookbook. Is stuff the same? <b>Is everything built from a short list of basic ingredients, and how many are there?</b>'
			],
			callout: {
				kind: 'concept',
				text: 'In the last module you met pure substances: stuff with only one kind of particle in it. Some pure substances can be broken down into others. This lesson is about the ones that can’t.'
			},
			changes: ['+ six everyday substances', '+ a question mark'],
			metrics: { known: '?', nature: '?', sym: '?' },
			scene: {
				entities: {
					k0: sub(120, 140, 'water'),
					k1: sub(290, 140, 'salt'),
					k2: sub(460, 140, 'sugar'),
					k3: sub(120, 250, 'a gold ring'),
					k4: sub(290, 250, 'air'),
					k5: sub(460, 250, 'a copper pot'),
					q: text(660, 170, '?', { size: 72, tone: 'unknown' }),
					qText: text(660, 260, 'basic ingredients?', { size: 20, tone: 'unknown' }),
					many: text(400, 370, 'millions of different substances', { size: 18, tone: 'muted' })
				}
			}
		},
		{
			short: 'Breaking things down',
			chapter: 'explore',
			title: 'Break a substance into simpler ones',
			body: [
				'Heat sugar in a pan for long enough and it turns black. The black stuff is <b>carbon</b>, and steam (water) escapes. Pass electricity through water and it splits into two gases, <b>hydrogen</b> and <b>oxygen</b>.',
				'But nothing chemists do can split carbon, hydrogen or oxygen into anything simpler. A substance like this is an <b>element</b>: a pure substance that can’t be broken down into simpler substances.'
			],
			callout: {
				kind: 'tip',
				text: 'Splitting water uses a small battery, so it is safe to watch. Heating sugar until it turns black is a job for an adult: the pan gets very hot.'
			},
			changes: [
				'− kitchen cards and ?',
				'+ sugar breaks into carbon and water',
				'+ water splits into hydrogen and oxygen'
			],
			metrics: { known: '?', nature: '?', sym: '?' },
			scene: {
				entities: {
					k2: sub(130, 210, 'sugar'),
					a1: segment(210, 195, 300, 135, { arrow: 'end', tone: 'muted' }),
					a2: segment(210, 225, 300, 285, { arrow: 'end', tone: 'muted' }),
					heat: text(232, 210, 'heat', { size: 16, tone: 'muted', anchor: 'start' }),
					carbon: sub(380, 120, 'carbon', 'result'),
					k0: sub(380, 300, 'water'),
					a3: segment(460, 290, 560, 258, { arrow: 'end', tone: 'muted' }),
					a4: segment(460, 315, 560, 345, { arrow: 'end', tone: 'muted' }),
					elec: text(440, 378, 'electricity', { size: 16, tone: 'muted', anchor: 'start' }),
					hyd: sub(640, 250, 'hydrogen', 'result'),
					oxy: sub(640, 350, 'oxygen', 'result'),
					stop: text(640, 120, 'can’t be split', { size: 18, tone: 'result' })
				}
			}
		},
		{
			short: 'Element or not?',
			chapter: 'predict',
			title: 'Which one is an element?',
			body: [
				'Here are four everyday substances. Only one of them is an element. Which one can’t be broken down into anything simpler?'
			],
			revealBody: [
				'<b>Gold.</b> However you heat it, melt it or dissolve it, you only ever get gold back.',
				'Water splits into hydrogen and oxygen, and salt into sodium and chlorine. Air is not one substance at all: it is a mixture of gases, mostly nitrogen and oxygen.'
			],
			callout: {
				kind: 'concept',
				text: 'Melting doesn’t break a substance down. Melted gold is still gold, and melted ice is still water. Splitting a substance takes a chemical change.'
			},
			changes: [
				'− the chain',
				'+ water, air, gold and salt',
				'~ (after you answer) gold is marked as the element'
			],
			metrics: { known: '?', nature: '?', sym: '?' },
			predict: {
				question: 'Which one is an element?',
				choices: [
					{
						text: 'water',
						hint: 'Electricity splits water into hydrogen and oxygen, so water is made of two elements.'
					},
					{
						text: 'air',
						hint: 'Air is a mixture of several gases, mostly nitrogen and oxygen. Each of those is an element, but air is not one substance.'
					},
					{ text: 'gold', correct: true },
					{
						text: 'salt',
						hint: 'Salt can be split, using electricity, into sodium (a metal) and chlorine (a gas).'
					}
				]
			},
			scene: four(false).scene,
			live: ({ revealed }) => four(revealed === true)
		},
		{
			short: 'Spot the elements',
			chapter: 'explore',
			title: 'Tap the elements',
			body: [
				'Some of these are elements. The others are made of two or more elements joined together. <b>Tap all the elements.</b>'
			],
			callout: {
				kind: 'insight',
				text: 'Most things around you are not elements: they are elements joined together. That is how a short list of elements can make millions of substances.'
			},
			changes: ['− four cards', '+ eight substances to sort'],
			metrics: { known: '?', nature: '?', sym: '?' },
			interact: {
				kind: 'tap',
				key: 'el',
				label: 'substances',
				targets: EIGHT.map((n) => `s_${n}`),
				mode: 'many',
				answer: ['s_iron', 's_oxygen', 's_copper', 's_carbon'],
				hints: [
					{
						targets: ['s_sugar'],
						text: 'Heating sugar leaves black carbon and gives off water, so sugar is not an element.'
					},
					{ targets: ['s_water'], text: 'Electricity splits water into hydrogen and oxygen.' },
					{ targets: ['s_salt'], text: 'Salt is made of sodium and chlorine.' },
					{
						targets: ['s_chalk'],
						text: 'Chalk is made of calcium, carbon and oxygen. Heating it strongly gives off a gas.'
					}
				]
			},
			scene: sort(new Set(), false).scene,
			live: (v) => sort(new Set(tapped(v.el)), v.revealed === true)
		},
		{
			short: 'Symbols',
			chapter: 'insight',
			title: 'Every element has a symbol',
			body: [
				'Writing “oxygen” again and again is slow, and every language spells it differently. So every element has a <b>symbol</b> of one or two letters, used by chemists all over the world.',
				'Most symbols come from the English name: C for carbon, Ca for calcium, Cl for chlorine. A few come from old Latin names: sodium is Na from <i>natrium</i>, and iron is Fe from <i>ferrum</i>. Switch between them.'
			],
			callout: {
				kind: 'tip',
				text: 'The first letter is always a capital. The second letter, if there is one, is always small: Mg, never MG or mg.'
			},
			changes: [
				'− the eight substances',
				'+ eight element tiles',
				'+ switch: English or Latin names'
			],
			metrics: symbols('english').metrics,
			interact: {
				kind: 'toggle',
				key: 'src',
				value: 'english',
				options: [
					{ value: 'english', label: 'From English names' },
					{ value: 'latin', label: 'From Latin names' }
				]
			},
			scene: symbols('english').scene,
			live: (v) => symbols(String(v.src))
		},
		{
			short: 'Why case matters',
			chapter: 'prove',
			title: 'Why the small letter matters',
			body: [
				'Read symbols letter by letter. <b>A capital letter always starts a new element</b>, and a small letter belongs to the capital in front of it.',
				'So Co is one symbol: cobalt, a hard grey metal. CO is two symbols, C and O: carbon and oxygen joined together into a poisonous gas called carbon monoxide.'
			],
			callout: {
				kind: 'warn',
				text: 'Writing CO when you mean Co turns a metal into a poisonous gas. Always check that the second letter of a symbol is small.'
			},
			changes: ['− element tiles', '+ Co beside CO', '+ the capital-letter rule'],
			metrics: { known: '?', nature: '?', sym: 'Co ≠ CO' },
			scene: {
				entities: {
					co: text(200, 140, 'Co', { size: 72 }),
					coBr: segment(150, 190, 250, 190, { width: 3, tone: 'blue' }),
					coN: text(200, 215, '1 symbol', { size: 16, tone: 'blue' }),
					coName: text(200, 260, 'cobalt', { size: 22 }),
					coWhat: text(200, 292, '1 element: a metal', { size: 16, bold: false }),
					CO: text(600, 140, 'CO', { size: 72 }),
					cBr: segment(552, 190, 592, 190, { width: 3, tone: 'accent' }),
					oBr: segment(608, 190, 652, 190, { width: 3, tone: 'accent' }),
					cN: text(572, 215, 'C', { size: 16, tone: 'accent' }),
					oN: text(630, 215, 'O', { size: 16, tone: 'accent' }),
					COName: text(600, 260, 'carbon + oxygen', { size: 22 }),
					COWhat: text(600, 292, '2 elements: a poisonous gas', { size: 16, bold: false }),
					rule: panel(150, 340, 500, ['Every capital letter starts a new symbol.'], {
						size: 18
					})
				}
			}
		},
		{
			short: 'All 118',
			chapter: 'explore',
			title: 'All the elements in one table',
			body: [
				'Chemists have found or made <b>118 elements</b>, and they fit in one chart, the <b>periodic table</b>, one box each. 94 of them are found in nature, some only in tiny traces. Scientists have made the rest, often only a speck at a time.',
				'A handful of elements make up most of everything. Switch between your body, the Earth’s crust (its rocky outer layer) and the air.'
			],
			callout: {
				kind: 'insight',
				text: 'Four elements, oxygen, carbon, hydrogen and nitrogen, make up 96% of your body’s mass. Most of that oxygen and hydrogen is in water.'
			},
			changes: ['− Co and CO', '+ the periodic table', '+ switch: body, crust or air'],
			metrics: table118('body').metrics,
			interact: {
				kind: 'toggle',
				key: 'where',
				value: 'body',
				options: [
					{ value: 'body', label: 'Your body' },
					{ value: 'crust', label: 'Earth’s crust' },
					{ value: 'air', label: 'The air' }
				]
			},
			scene: table118('body').scene,
			live: (v) => table118(String(v.where))
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>An <b>element</b> is a pure substance that can’t be broken down into simpler substances.</li><li>Most substances are elements joined together: water is hydrogen and oxygen, salt is sodium and chlorine.</li><li>There are <b>118 elements</b>, one box each in the periodic table; 94 are found in nature.</li><li>Every element has a <b>symbol</b> of one or two letters: a capital, then a small letter.</li><li>Some symbols come from Latin names: Na (sodium), Fe (iron), Au (gold).</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: what is the smallest possible piece of gold? Cut it in half again and again to find out.'
			},
			changes: ['− periodic table', '+ six tiles', '+ rules'],
			metrics: { known: 118, nature: 94, sym: 'H, C, O, Na, Fe, Au' },
			scene: {
				entities: {
					...tile('tile0', 90, 150, 'H', 'hydrogen', '', 110),
					...tile('tile1', 210, 150, 'C', 'carbon', '', 110),
					...tile('tile2', 330, 150, 'O', 'oxygen', '', 110),
					...tile('tile3', 90, 290, 'Na', 'sodium', 'natrium', 110),
					...tile('tile4', 210, 290, 'Fe', 'iron', 'ferrum', 110),
					...tile('tile5', 330, 290, 'Au', 'gold', 'aurum', 110),
					rules: panel(
						420,
						70,
						350,
						[
							'Element: can’t be split',
							'118 elements, 94 in nature',
							'Symbol: 1 or 2 letters',
							'Capital first, small second',
							'Some symbols come from Latin'
						],
						{ title: 'Rules', size: 18 }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Which of these is written correctly as the symbol for calcium?',
			choices: [{ text: 'CA' }, { text: 'ca' }, { text: 'Ca', correct: true }, { text: 'C' }],
			explain:
				'A symbol starts with a capital letter, and any second letter is small. CA would mean two elements, and C is carbon.'
		},
		{
			kind: 'choice',
			question:
				'Passing electricity through a liquid splits it into two different gases. What does this tell you about the liquid?',
			choices: [
				{ text: 'It is an element, because it is pure' },
				{
					text: 'It is not an element, because it broke down into simpler substances',
					correct: true
				},
				{ text: 'It is an element, because gases are made' },
				{ text: 'Nothing: any liquid can be split' }
			],
			explain:
				'An element can’t be broken down into simpler substances. This liquid could (water does exactly this), so it is not an element.'
		}
	]
};

export default lesson;
