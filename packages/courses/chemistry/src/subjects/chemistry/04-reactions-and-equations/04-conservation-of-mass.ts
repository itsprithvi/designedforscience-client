import type { Entity } from '@dfs/engine';
import { burner, glass, molecule } from '@dfs/kit-chem-2d';
import { balance, panel, polygon, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/04-reactions-and-equations/04-conservation-of-mass.md
 * The digital scale, the crucible and the tripod are built from rects,
 * polygons and segments (the kit has none of them).
 *
 * Numbers (checked with python3, kit masses): 0.84 g NaHCO3 (84.0) gives
 * 0.84 × 44.0 / 84.0 = 0.44 g CO2 (0.24 L at RTP): 150.00 → 149.56 g.
 * CO2 is 44.0 g per 24 dm³ at RTP = 1.8 g/L. C + O2: 12 + 32 = 44 g.
 * 1.2 g Mg (24.3) joins 0.79 g O → 1.99 g MgO (about 0.8 g and 2.0 g).
 * CaCO3 → CaO + CO2: 10.0 = 5.6 + 4.4 g.
 */

type Entities = Record<string, Entity>;

const VINEGAR = '#d9b44a';

// ── The bottle on a digital scale ───────────────────────────────────────────
interface BottleOpts {
	reading: string;
	capped?: boolean;
	soda?: boolean;
	gas?: boolean;
	bubbles?: number;
}

function bottle(p: string, x: number, y: number, o: BottleOpts): Entities {
	const out: Entities = {
		[`${p}B`]: glass('round', x, y, {
			w: 110,
			h: 150,
			fill: 0.3,
			liquid: VINEGAR,
			bubbles: o.bubbles ?? 0,
			phase: 0.4,
			stopper: Boolean(o.capped)
		}),
		[`${p}T`]: glass('tube', x + 22, y - 10, {
			w: 14,
			h: 50,
			solid: o.soda ? 0.55 : 0,
			solidColor: '#f4f4f4'
		}),
		[`${p}S`]: rect(x - 100, y, 200, 44, { fill: 0.15, width: 2, tone: 'muted' }),
		[`${p}D`]: rect(x - 62, y + 8, 124, 28, { fill: 0, width: 1.5, tone: 'ink' }),
		[`${p}R`]: text(x, y + 22, o.reading, { size: 18, tone: 'result' })
	};
	if (o.gas) {
		out[`${p}G1`] = segment(x - 12, y - 160, x - 22, y - 205, {
			arrow: 'end',
			width: 2.5,
			tone: 'muted'
		});
		out[`${p}G2`] = segment(x + 12, y - 160, x + 22, y - 205, {
			arrow: 'end',
			width: 2.5,
			tone: 'muted'
		});
	}
	return out;
}

// ── Step 2: where did it go? ────────────────────────────────────────────────
function escaped(revealed: boolean): Entities {
	return {
		...bottle('a', 400, 330, { reading: '149.56 g', gas: revealed }),
		...(revealed
			? { gasL: text(400, 105, 'carbon dioxide escapes', { size: 17 }) }
			: { q: text(400, 140, '?', { size: 48, tone: 'unknown' }) })
	};
}

// ── Step 3: open or capped ──────────────────────────────────────────────────
type Case = 'openBefore' | 'openAfter' | 'capBefore' | 'capAfter';
const CASES: Record<
	Case,
	{ title: string; o: BottleOpts; row: number; metrics: { before: string; after: string } }
> = {
	openBefore: {
		title: 'Open, before',
		o: { reading: '150.00 g', soda: true },
		row: 1,
		metrics: { before: '150.00 g', after: '?' }
	},
	openAfter: {
		title: 'Open, after',
		o: { reading: '149.56 g', gas: true },
		row: 1,
		metrics: { before: '150.00 g', after: '149.56 g' }
	},
	capBefore: {
		title: 'Capped, before',
		o: { reading: '180.00 g', soda: true, capped: true },
		row: 2,
		metrics: { before: '180.00 g', after: '?' }
	},
	capAfter: {
		title: 'Capped, after',
		o: { reading: '180.00 g', capped: true, bubbles: 4 },
		row: 2,
		metrics: { before: '180.00 g', after: '180.00 g' }
	}
};

function capped(k: Case) {
	const c = CASES[k];
	return {
		scene: {
			entities: {
				...bottle('a', 250, 330, c.o),
				title: text(250, 60, c.title, { size: 20 }),
				readings: table(
					470,
					170,
					[
						['', 'Before', 'After'],
						['Open', '150.00 g', '149.56 g'],
						['Capped', '180.00 g', '180.00 g']
					],
					{ colW: [100, 100, 100], size: 16, highlightRow: c.row }
				)
			}
		},
		metrics: c.metrics
	};
}

// ── Step 4: carbon + oxygen, atom by atom ───────────────────────────────────
function atomsKept(after: boolean) {
	const entities: Entities = {
		cox: molecule(
			0,
			0,
			{
				els: ['C', 'O', 'O'],
				xy: after ? [600, 150, 545, 150, 655, 150] : [220, 150, 330, 150, 385, 150],
				bonds: after ? [1, 2, 0, 0, 1, 2, 0, 2, 2] : [1, 2, 2, 0, 1, 0, 0, 2, 0]
			},
			{ r: 22 }
		),
		masses: table(
			240,
			245,
			[
				['Atoms', 'Before', 'After'],
				['C', '1', after ? '1' : '?'],
				['O', '2', after ? '2' : '?'],
				['Mass', '12 + 32 = 44 g', after ? '44 g' : '?']
			],
			{ colW: [140, 160, 110], size: 17 }
		)
	};
	if (after) entities.lCO2 = text(600, 200, 'carbon dioxide', { size: 17 });
	else {
		entities.lC = text(220, 200, 'carbon', { size: 17 });
		entities.lO = text(358, 200, 'oxygen', { size: 17 });
	}
	return { scene: { entities }, metrics: { before: '44 g', after: after ? '44 g' : '?' } };
}

// ── Step 5: burning magnesium in a crucible ─────────────────────────────────
function crucible(revealed: boolean) {
	return {
		scene: {
			entities: {
				bun: burner('bunsen', 300, 410, { flame: 0.7, air: true }),
				legL: segment(240, 252, 220, 400, { width: 3 }),
				legR: segment(360, 252, 380, 400, { width: 3 }),
				ring: segment(225, 252, 375, 252, { width: 4 }),
				pot: polygon([262, 200, 338, 200, 325, 250, 275, 250], {
					tone: 'ink',
					fill: 0.08,
					width: 2.5
				}),
				lid: rect(254, 189, 92, 8, { tone: 'ink', fill: 0.5, width: 1.5 }),
				mg: revealed
					? rect(279, 222, 42, 26, { tone: 'muted', fill: 0.2, width: 1.5 })
					: rect(282, 238, 36, 8, { tone: 'muted', fill: 0.8, width: 1 }),
				work: panel(
					460,
					130,
					310,
					revealed
						? ['magnesium: 1.2 g', '+ oxygen from the air: 0.8 g', '= magnesium oxide: 2.0 g']
						: ['magnesium: 1.2 g', 'white ash: ? g'],
					{ title: 'Masses', size: 16, lineH: 32, ...(revealed ? { highlight: 2 } : {}) }
				)
			}
		},
		metrics: { before: '1.2 g', after: revealed ? '2.0 g' : '?' }
	};
}

// ── Step 6: find the missing mass ───────────────────────────────────────────
function missing(revealed: boolean) {
	return {
		scene: {
			entities: {
				bal: balance(400, 120, 10, revealed ? 10 : 5.6, {
					w: 420,
					leftItems: 0,
					rightItems: 0,
					leftLabel: '10.0 g calcium carbonate',
					rightLabel: revealed ? '5.6 g + 4.4 g' : '5.6 g calcium oxide',
					rightSlot: !revealed,
					leftTone: 'blue',
					rightTone: 'result'
				}),
				sum: text(400, 380, revealed ? '10.0 g = 5.6 g + 4.4 g' : '10.0 g = 5.6 g + ?', {
					size: 24,
					tone: revealed ? 'result' : 'unknown'
				})
			}
		},
		metrics: { before: '10.0 g', after: revealed ? '10.0 g' : '5.6 g + ?' }
	};
}

// ── Step 7: the candle ──────────────────────────────────────────────────────
function candle(): Entities {
	const up = (x1: number, x2: number) =>
		segment(x1, 248, x2, 185, { arrow: 'end', width: 2.5, tone: 'muted' });
	return {
		wick: burner('candle', 260, 380, { flame: 1 }),
		g1: up(248, 230),
		g2: up(260, 260),
		g3: up(272, 290),
		gasL: text(260, 160, 'carbon dioxide + water vapour', { size: 16 }),
		eq: text(580, 120, 'wax + oxygen → carbon dioxide + water', { size: 18 }),
		why: panel(
			390,
			230,
			380,
			[
				'The wax burns away: lighter',
				'The gases fly off into the room',
				'Catch them all: heavier than the wax'
			],
			{ size: 16, lineH: 32, highlight: 2 }
		)
	};
}

const lesson: LessonInput = {
	id: 'conservation-of-mass',
	title: 'Nothing is lost: conservation of mass',
	summary:
		'A fizzing bottle seems to lose mass and burning magnesium gains it. Catch every atom and the scale tells the truth.',
	level: 'beginner',
	minutes: 8,
	version: 1,
	requires: ['word-equations', 'atoms'],
	metrics: [
		{ key: 'before', label: 'Mass before' },
		{ key: 'after', label: 'Mass after' }
	],
	goals: [
		{ text: 'Explain where “missing” mass goes when a gas escapes', step: 2 },
		{ text: 'Show that a sealed reaction keeps the same mass', step: 3 },
		{ text: 'Prove the law from atoms: they are rearranged, never made or destroyed', step: 4 },
		{ text: 'Use “mass of reactants = mass of products” to find a missing mass', step: 6 }
	],
	steps: [
		{
			short: 'The missing mass',
			chapter: 'problem',
			title: 'Where did 0.44 g go?',
			body: [
				'Stand a small tube of 0.84 g of baking soda inside an open bottle of vinegar, on a digital scale: 150.00 g. Tip the bottle so they mix. It fizzes hard, then stops.',
				'The scale now reads <b>149.56 g</b>. 0.44 g has gone. Did the reaction destroy some matter?'
			],
			callout: {
				kind: 'concept',
				text: 'Mass is the amount of matter in something, measured in grams (g) with a scale.'
			},
			changes: [
				'+ bottle on a scale, before',
				'+ the same bottle after fizzing',
				'+ the missing 0.44 g'
			],
			metrics: { before: '150.00 g', after: '149.56 g' },
			scene: {
				entities: {
					...bottle('b', 200, 330, { reading: '150.00 g', soda: true }),
					bL: text(200, 120, 'Before', { size: 20 }),
					...bottle('a', 600, 330, { reading: '149.56 g' }),
					aL: text(600, 120, 'After the fizzing', { size: 20 }),
					q: text(400, 415, '0.44 g is missing. Where did it go?', { size: 20, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Where did it go?',
			chapter: 'predict',
			title: 'What happened to the 0.44 g?',
			body: ['The scale lost 0.44 g while the bottle fizzed. What happened to that mass?'],
			revealBody: [
				'The fizz is <b>carbon dioxide gas</b>. It bubbled out of the open bottle and mixed into the air, taking its mass with it.',
				'The scale weighs only what is on it. To test the idea, you have to catch the gas.'
			],
			callout: {
				kind: 'insight',
				text: 'Gases have mass. One litre of carbon dioxide at room temperature has a mass of about 1.8 g.'
			},
			changes: [
				'− the “before” set-up',
				'~ the “after” set-up moves to the middle',
				'~ (after you answer) gas arrows rise from the bottle'
			],
			metrics: { before: '150.00 g', after: '149.56 g' },
			predict: {
				question: 'Where did the 0.44 g go?',
				choices: [
					{
						text: 'The reaction destroyed it',
						hint: 'Matter is never destroyed in a reaction. What could leave an open bottle?'
					},
					{ text: 'A gas escaped into the air', correct: true },
					{
						text: 'The fizzing used it up as energy',
						hint: 'The fizz is bubbles of gas, and a gas is matter. It has mass.'
					},
					{
						text: 'Nowhere: gases weigh nothing, so the scale is wrong',
						hint: 'Gases do have mass: a litre of carbon dioxide is about 1.8 g. The scale is right.'
					}
				]
			},
			scene: { entities: escaped(false) },
			live: ({ revealed }) => (revealed ? { scene: { entities: escaped(true) } } : {})
		},
		{
			short: 'Catch the gas',
			chapter: 'explore',
			title: 'Cap the bottle and nothing is lost',
			body: [
				'Now use a strong fizzy-drink bottle with its <b>cap screwed on</b>. Tip it to mix, and the gas has nowhere to go.',
				'Switch between the four pictures. With the cap off, the reading drops by 0.44 g. With the cap on, it stays at <b>180.00 g</b> before and after. Not one gram is lost.'
			],
			callout: {
				kind: 'tip',
				text: 'This is a safe experiment with small amounts. Use a bottle made for fizzy drinks, and only 0.84 g of baking soda, so the gas can’t burst it.'
			},
			changes: [
				'− the floating gas',
				'+ a table of readings',
				'+ switch: open or capped, before or after'
			],
			metrics: capped('openBefore').metrics,
			interact: {
				kind: 'toggle',
				key: 'case',
				label: 'Bottle',
				value: 'openBefore',
				options: [
					{ value: 'openBefore', label: 'Open, before' },
					{ value: 'openAfter', label: 'Open, after' },
					{ value: 'capBefore', label: 'Capped, before' },
					{ value: 'capAfter', label: 'Capped, after' }
				]
			},
			scene: capped('openBefore').scene,
			live: (v) => {
				const k = String(v.case);
				return capped(k in CASES ? (k as Case) : 'openBefore');
			}
		},
		{
			short: 'Count the atoms',
			chapter: 'prove',
			title: 'Atoms are rearranged, never made or destroyed',
			body: [
				'Why must the mass stay the same? Look at carbon burning in oxygen. Before: 1 carbon atom and 2 oxygen atoms. After: the same <b>1 carbon and 2 oxygen</b>, joined as carbon dioxide.',
				'Each atom keeps its own mass. A carbon atom is 12 times as heavy as a hydrogen atom, an oxygen atom 16 times. So 12 g of carbon and 32 g of oxygen make exactly <b>44 g</b> of carbon dioxide.'
			],
			callout: {
				kind: 'concept',
				text: 'This is the law of conservation of mass: in a reaction, the total mass of the products equals the total mass of the reactants.'
			},
			changes: [
				'− bottle and table',
				'+ carbon and oxygen atoms',
				'+ atom and mass table',
				'+ switch: before or after'
			],
			metrics: atomsKept(false).metrics,
			interact: {
				kind: 'toggle',
				key: 'when',
				label: 'Show',
				value: 'before',
				options: [
					{ value: 'before', label: 'Before' },
					{ value: 'after', label: 'After' }
				]
			},
			scene: atomsKept(false).scene,
			live: (v) => atomsKept(String(v.when) === 'after')
		},
		{
			short: 'Burning magnesium',
			chapter: 'predict',
			title: 'Does burning make things lighter?',
			body: [
				'Heat 1.2 g of magnesium ribbon in a crucible. It burns with a blinding white light and turns to white ash. The lid is lifted a little now and then to let air in, and no ash escapes. What is the mass of the ash?'
			],
			revealBody: [
				'The ash is heavier: <b>2.0 g</b>. Magnesium joined with oxygen from the air: magnesium + oxygen → magnesium oxide. The 0.8 g of oxygen was always there, as a gas you couldn’t see on the scale.'
			],
			callout: {
				kind: 'warn',
				text: 'Burning does not destroy mass. When wood or a candle seems to get lighter, its products are gases that fly away. When the product is a solid you can catch, like magnesium oxide, the mass goes up.'
			},
			changes: [
				'− atoms and table',
				'+ magnesium in a crucible over a burner',
				'+ masses panel',
				'~ (after you answer) white ash, and the oxygen that joined'
			],
			metrics: crucible(false).metrics,
			predict: {
				question: '1.2 g of magnesium burns and all the ash is kept. The ash has a mass of…',
				choices: [
					{
						text: 'less than 1.2 g: burning uses some up',
						hint: 'Nothing escapes from the crucible. Burning does not destroy matter.'
					},
					{
						text: 'exactly 1.2 g: nothing is added or lost',
						hint: 'Burning needs something from the air. Where does it end up?'
					},
					{ text: 'more than 1.2 g: something joins it', correct: true }
				]
			},
			scene: crucible(false).scene,
			live: ({ revealed }) => (revealed ? crucible(true) : {})
		},
		{
			short: 'Find the missing mass',
			chapter: 'technique',
			title: 'Mass of reactants = mass of products',
			body: [
				'Heat 10.0 g of calcium carbonate (marble chips, or limestone) strongly. It breaks down into 5.6 g of calcium oxide (quicklime, chuna) and carbon dioxide gas, which escapes.',
				'calcium carbonate → calcium oxide + carbon dioxide',
				'The mass of the reactants equals the mass of the products. What mass of carbon dioxide was made?'
			],
			callout: {
				kind: 'tip',
				text: 'Write the masses under the word equation, then make both sides add up to the same total.'
			},
			changes: [
				'− crucible',
				'+ a balance: reactants against products',
				'+ the missing mass',
				'~ (after you answer) the balance levels'
			],
			metrics: missing(false).metrics,
			interact: {
				kind: 'input',
				prompt: 'Mass of carbon dioxide made, in grams',
				answer: 4.4,
				tolerance: 0.05,
				hints: [
					{
						values: [15.6],
						text: 'Carbon dioxide is a product, so it goes on the same side as the calcium oxide: 10.0 = 5.6 + ?'
					},
					{
						values: [5.6],
						text: 'That is the calcium oxide. What must you add to 5.6 to get 10.0?'
					}
				],
				otherHint: 'Subtract: 10.0 − 5.6.'
			},
			scene: missing(false).scene,
			live: ({ revealed }) => missing(Boolean(revealed))
		},
		{
			short: 'The shrinking candle',
			chapter: 'insight',
			title: 'Where does a candle go?',
			body: [
				'A candle gets shorter as it burns, so it seems to lose mass. But wax + oxygen → carbon dioxide + water, and both products are <b>gases</b> at flame temperature. They spread into the room.',
				'Catch every bit of gas and its mass would be more than the wax that burned, because oxygen from the air joined in. The total mass never changes.'
			],
			callout: {
				kind: 'insight',
				text: 'Every “lost” or “gained” mass in a reaction is a gas leaving or joining. Keep everything in a closed container and the mass stays the same.'
			},
			changes: [
				'− balance',
				'+ a burning candle with its gases',
				'+ the word equation and what happens'
			],
			metrics: { before: 'wax + oxygen', after: 'the same total, as gases' },
			scene: { entities: candle() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>In any reaction, the <b>total mass of the products equals the total mass of the reactants</b>.</li><li>That is because atoms are only rearranged: none are made or destroyed.</li><li>If the mass seems to drop, a gas escaped. If it seems to rise, a gas from the air joined in.</li><li>In a closed container, the mass stays exactly the same.</li><li>To find a missing mass: mass before = mass after.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: if every atom is kept, an equation must show the same atoms on both sides. Time to balance equations.'
			},
			changes: ['− candle', '+ a level balance: reactants = products'],
			metrics: { before: 'reactants', after: 'the same mass' },
			scene: {
				entities: {
					bal: balance(400, 120, 3, 3, {
						w: 420,
						leftLabel: 'reactants',
						rightLabel: 'products',
						leftTone: 'blue',
						rightTone: 'result'
					}),
					all: text(400, 380, 'Atoms are rearranged, never made or destroyed.', {
						size: 20,
						tone: 'accent'
					})
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'5.6 g of iron is heated with 3.2 g of sulfur, and they react completely to make iron sulfide. What mass of iron sulfide is made?',
			answer: 8.8,
			tolerance: 0.01,
			unit: 'g',
			explain: 'Mass of products = mass of reactants: $5.6 + 3.2 = 8.8$ g.'
		},
		{
			kind: 'choice',
			question: 'Steel wool (iron) is burned on an open balance. What happens to the reading?',
			choices: [
				{ text: 'It goes down, because burning destroys some iron' },
				{ text: 'It stays exactly the same' },
				{ text: 'It goes up, because oxygen from the air joins the iron', correct: true },
				{ text: 'It goes down, because a gas escapes' }
			],
			explain:
				'Iron + oxygen → iron oxide. The oxygen joining from the air was never on the scale before, so the reading rises.'
		}
	]
};

export default lesson;
