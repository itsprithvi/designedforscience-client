import type { Entity } from '@dfs/engine';
import { leaf } from '@dfs/kit-bio-2d';
import { card, nestedSets, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/botany/README.md, module 00, sorting-life.
 * The rank table is drawn from rects and texts (`rk…` ids) so single cells
 * can change colour; the triangle on its left shows group size.
 *
 * Facts (NCERT Class 11 ch. 1, Table 1.1): mango = Plantae, Angiospermae,
 * Dicotyledonae, Sapindales, Anacardiaceae, Mangifera, indica; wheat =
 * Plantae, Angiospermae, Monocotyledonae, Poales, Poaceae, Triticum,
 * aestivum. Amrapali mango: Dashehari × Neelum (IARI). Bread wheat arose
 * from crosses between three wild grass species. Most cultivated bananas
 * are sterile and are grown from suckers.
 */

type Entities = Record<string, Entity>;

const RANKS = ['Kingdom', 'Division', 'Class', 'Order', 'Family', 'Genus', 'Species'];
const MANGO = [
	'Plantae',
	'Angiospermae',
	'Dicotyledonae',
	'Sapindales',
	'Anacardiaceae',
	'$\\textit{Mangifera}$',
	'$\\textit{indica}$'
];
const WHEAT = [
	'Plantae',
	'Angiospermae',
	'Monocotyledonae',
	'Poales',
	'Poaceae',
	'$\\textit{Triticum}$',
	'$\\textit{aestivum}$'
];

// ── Step 1: a jumbled shop ───────────────────────────────────────────────────
const ITEMS: [string, number, number][] = [
	['mango', 130, 110],
	['soap', 300, 110],
	['rice', 470, 110],
	['toothpaste', 640, 110],
	['banana', 130, 220],
	['wheat flour', 300, 220],
	['shampoo', 470, 220],
	['guava', 640, 220]
];

function shop(): Entities {
	const out: Entities = {};
	[145, 255].forEach((y, i) => {
		out[`shelf${i}`] = segment(50, y, 750, y, { width: 4, tone: 'muted' });
	});
	ITEMS.forEach(([name, x, y], i) => {
		out[`it${i}`] = card(x, y, name, { w: 140, h: 48, size: 16 });
	});
	out.q = text(400, 330, 'Thousands of items. How would you arrange them', { size: 18 });
	out.q2 = text(400, 360, 'so that anyone could find anything?', { size: 18 });
	out.qm = text(400, 410, '?', { size: 34, tone: 'unknown' });
	return out;
}

// ── Step 2: groups inside groups ─────────────────────────────────────────────
function nesting(): Entities {
	return {
		nest: nestedSets(60, 50, 680, 340, [
			{ label: 'Supermarket' },
			{ label: 'Food' },
			{ label: 'Fruit' },
			{ label: 'Mangoes' },
			{ label: 'Alphonso' }
		]),
		it0: card(200, 290, 'mango', { w: 120, h: 44, size: 16, tone: 'given' }),
		down: text(560, 420, 'each step down: a smaller group, more alike', { size: 16, bold: false })
	};
}

// ── Steps 3–5: the rank table ────────────────────────────────────────────────
const TX = 270;
const TY = 60;
const RH = 42;
const COLS = [150, 170, 180]; // Rank, Mango, Wheat

function rankTable(mango: boolean, wheat: boolean): Entities {
	const out: Entities = {};
	const head = ['Rank', 'Mango', 'Wheat'];
	const xs = [TX, TX + COLS[0]!, TX + COLS[0]! + COLS[1]!];
	head.forEach((h, c) => {
		if (c === 2 && !wheat) return;
		out[`rkH${c}`] = rect(xs[c]!, TY, COLS[c]!, RH, { tone: 'muted', fill: 0.2, width: 1.5 });
		out[`rkHT${c}`] = text(xs[c]! + COLS[c]! / 2, TY + RH / 2, h, { size: 16 });
	});
	RANKS.forEach((r, i) => {
		const y = TY + RH * (i + 1);
		const shared = MANGO[i] === WHEAT[i];
		out[`rkR${i}`] = rect(xs[0]!, y, COLS[0]!, RH, { tone: 'muted', fill: 0.06, width: 1.5 });
		out[`rkRT${i}`] = text(xs[0]! + 12, y + RH / 2, r, { size: 16, anchor: 'start' });
		out[`rkM${i}`] = rect(xs[1]!, y, COLS[1]!, RH, {
			tone: wheat ? (shared ? 'result' : 'given') : 'muted',
			fill: wheat ? 0.18 : 0.04,
			width: 1.5
		});
		out[`rkMT${i}`] = text(xs[1]! + COLS[1]! / 2, y + RH / 2, mango ? MANGO[i]! : '?', {
			size: 15,
			bold: false,
			tone: mango ? 'ink' : 'unknown'
		});
		if (wheat) {
			out[`rkW${i}`] = rect(xs[2]!, y, COLS[2]!, RH, {
				tone: shared ? 'result' : 'given',
				fill: 0.18,
				width: 1.5
			});
			out[`rkWT${i}`] = text(xs[2]! + COLS[2]! / 2, y + RH / 2, WHEAT[i]!, {
				size: 15,
				bold: false
			});
		}
	});
	return out;
}

function sizeTriangle(): Entities {
	const top = TY + RH;
	const bottom = TY + RH * 8;
	return {
		tri: polygon([40, top, 240, top, 140, bottom], { tone: 'teal', fill: 0.18, width: 2 }),
		triT: text(140, top + 30, 'many members', { size: 15 }),
		triT2: text(140, top + 54, 'little in common', { size: 14, bold: false }),
		triB: text(140, bottom + 22, 'few members, much alike', { size: 14 })
	};
}

// ── Step 6–7: what is a species? ─────────────────────────────────────────────
function speciesTest(): Entities {
	return {
		a1: card(120, 90, 'Dashehari mango', { w: 180, h: 50, size: 16, tone: 'result' }),
		a2: card(330, 90, 'Neelum mango', { w: 180, h: 50, size: 16, tone: 'result' }),
		ax: text(225, 90, '×', { size: 26 }),
		aA: segment(225, 120, 225, 165, { arrow: 'end', width: 2.5, tone: 'result' }),
		a3: card(225, 195, 'Amrapali: fertile', { w: 210, h: 50, size: 16, tone: 'result' }),
		aV: text(225, 250, 'same species', { size: 16, tone: 'result' }),
		b1: card(540, 90, 'horse', { w: 110, h: 50, size: 16, tone: 'given' }),
		b2: card(690, 90, 'donkey', { w: 110, h: 50, size: 16, tone: 'given' }),
		bx: text(615, 90, '×', { size: 26 }),
		bA: segment(615, 120, 615, 165, { arrow: 'end', width: 2.5, tone: 'given' }),
		b3: card(615, 195, 'mule: sterile', { w: 180, h: 50, size: 16, tone: 'given' }),
		bV: text(615, 250, 'different species', { size: 16, tone: 'given' }),
		def: text(400, 340, 'A species: individuals that can breed together', { size: 18 }),
		def2: text(400, 372, 'and have fertile offspring', { size: 18 })
	};
}

function stretch(): Entities {
	return {
		w0: card(110, 90, 'wild grass A', { w: 150, h: 44, size: 15, tone: 'muted' }),
		w1: card(270, 90, 'wild grass B', { w: 150, h: 44, size: 15, tone: 'muted' }),
		w2: card(430, 90, 'wild grass C', { w: 150, h: 44, size: 15, tone: 'muted' }),
		wA0: segment(130, 114, 250, 186, { arrow: 'end', width: 2, tone: 'muted' }),
		wA1: segment(270, 114, 270, 186, { arrow: 'end', width: 2, tone: 'muted' }),
		wA2: segment(410, 114, 290, 186, { arrow: 'end', width: 2, tone: 'muted' }),
		w3: card(270, 215, 'bread wheat', { w: 170, h: 50, size: 17, tone: 'given' }),
		w4: text(270, 270, 'three species crossed', { size: 15, bold: false }),
		ban: card(640, 140, 'banana plant', { w: 170, h: 50, size: 17, tone: 'result' }),
		banA: segment(640, 167, 640, 200, { arrow: 'end', width: 2, tone: 'result' }),
		ban2: card(640, 225, 'suckers, no seeds', { w: 190, h: 44, size: 15, tone: 'result' }),
		ban3: text(640, 270, 'not grown from seed', { size: 15, bold: false }),
		foot: text(400, 350, 'So botanists also compare shape, structure and DNA', { size: 17 }),
		foot2: text(400, 380, 'to decide where one species ends and the next begins', {
			size: 17,
			bold: false
		})
	};
}

// ── Step 8: herbarium ────────────────────────────────────────────────────────
function herbarium(): Entities {
	return {
		sheet: rect(60, 40, 230, 370, { tone: 'muted', fill: 0.08, width: 2 }),
		pressed: leaf(175, 175, 'simple', { s: 0.6 }),
		tag: rect(80, 320, 190, 76, { tone: 'given', fill: 0.15, width: 1.5 }),
		tagT1: text(175, 340, '$\\textit{Mangifera indica}$ L.', { size: 15 }),
		tagT2: text(175, 364, 'Anacardiaceae', { size: 14, bold: false }),
		tagT3: text(175, 384, 'place · date · collector', { size: 14, bold: false }),
		h1: text(330, 80, 'Herbarium', { size: 20, anchor: 'start', tone: 'given' }),
		h1b: text(330, 110, 'pressed, dried plants on labelled sheets,', {
			size: 15,
			anchor: 'start',
			bold: false
		}),
		h1c: text(330, 134, 'kept for centuries for checking', {
			size: 15,
			anchor: 'start',
			bold: false
		}),
		h2: text(330, 190, 'Botanical garden', { size: 20, anchor: 'start', tone: 'result' }),
		h2b: text(330, 220, 'living plants, each labelled with its name:', {
			size: 15,
			anchor: 'start',
			bold: false
		}),
		h2c: text(330, 244, 'Kew (England), Howrah (Kolkata), Lucknow', {
			size: 15,
			anchor: 'start',
			bold: false
		}),
		h3: text(330, 300, 'Identification key', { size: 20, anchor: 'start', tone: 'unknown' }),
		h3b: text(330, 330, 'pairs of questions that lead to a name', {
			size: 15,
			anchor: 'start',
			bold: false
		})
	};
}

// ── Step 9: a key ────────────────────────────────────────────────────────────
type Pick = 'banana' | 'rice' | 'mango' | 'neem';
const LEAVES: { id: Pick; x: number; parent: 'q2' | 'q3'; edge: string }[] = [
	{ id: 'banana', x: 120, parent: 'q2', edge: 'very broad' },
	{ id: 'rice', x: 300, parent: 'q2', edge: 'long, narrow' },
	{ id: 'mango', x: 500, parent: 'q3', edge: 'one blade' },
	{ id: 'neem', x: 680, parent: 'q3', edge: 'many leaflets' }
];
const NODE: Record<'q1' | 'q2' | 'q3', [number, number]> = {
	q1: [400, 60],
	q2: [210, 160],
	q3: [590, 160]
};

function key(pick: Pick | 'none'): Entities {
	const on = (id: Pick) => pick === id;
	const side = pick === 'banana' || pick === 'rice' ? 'q2' : pick === 'none' ? '' : 'q3';
	const out: Entities = {
		q1: card(400, 60, 'Leaf veins?', { w: 170, h: 46, size: 16, tone: 'unknown' }),
		q2: card(210, 160, 'Leaf blade?', { w: 160, h: 46, size: 16, tone: 'unknown' }),
		q3: card(590, 160, 'Leaf made of?', { w: 170, h: 46, size: 16, tone: 'unknown' }),
		e1: segment(370, 84, 240, 136, {
			width: side === 'q2' ? 4 : 2,
			tone: side === 'q2' ? 'accent' : 'muted'
		}),
		e1T: text(270, 100, 'parallel', { size: 15, bold: false }),
		e2: segment(430, 84, 560, 136, {
			width: side === 'q3' ? 4 : 2,
			tone: side === 'q3' ? 'accent' : 'muted'
		}),
		e2T: text(530, 100, 'net', { size: 15, bold: false })
	};
	for (const l of LEAVES) {
		const [px, py] = NODE[l.parent];
		out[`k${l.id}`] = card(l.x, 270, l.id, {
			w: 120,
			h: 42,
			size: 16,
			tone: on(l.id) ? 'accent' : 'result'
		});
		out[`ke${l.id}`] = segment(px + (l.x < px ? -20 : 20), py + 24, l.x, 248, {
			width: on(l.id) ? 4 : 2,
			tone: on(l.id) ? 'accent' : 'muted'
		});
		out[`keT${l.id}`] = text((px + l.x) / 2 + (l.x < px ? -60 : 60), 212, l.edge, {
			size: 14,
			bold: false
		});
	}
	out.lfbanana = {
		...leaf(120, 360, 'simple', { venation: 'parallel', s: 0.3 }),
		scaleX: 1.6,
		origin: [120, 360]
	};
	out.lfrice = {
		...leaf(300, 360, 'simple', { venation: 'parallel', s: 0.3 }),
		scaleX: 0.6,
		origin: [300, 360]
	};
	out.lfmango = leaf(500, 360, 'simple', { s: 0.3 });
	out.lfneem = leaf(680, 360, 'compound', { s: 0.3 });
	return out;
}

function recapScene(): Entities {
	return { ...sizeTriangle(), ...rankTable(true, true) };
}

const lesson: LessonInput = {
	id: 'sorting-life',
	title: 'Sorting life: from kingdom to species',
	summary:
		'How would you sort a supermarket so anyone could find anything? Biologists sort every living thing the same way: groups inside groups, from kingdom down to species.',
	level: 'beginner',
	minutes: 9,
	version: 1,
	requires: ['naming-living-things'],
	metrics: [
		{ key: 'ranks', label: 'Ranks' },
		{ key: 'split', label: 'Mango and wheat part at' }
	],
	goals: [
		{ text: 'Put the ranks from kingdom to species in order', step: 3 },
		{ text: 'Classify the mango from kingdom to species', step: 4 },
		{ text: 'Define a species and say where plants stretch the definition', step: 7 },
		{ text: 'Use a two-choice key to name a plant', step: 9 }
	],
	steps: [
		{
			short: 'Sort a supermarket',
			chapter: 'problem',
			title: 'How would you sort a supermarket?',
			body: [
				'A big supermarket holds thousands of different items. Shoppers who have never been there still find the mangoes in a minute.',
				'Biologists have named and described about 1.7–1.8 million species (NCERT’s figure), and more are found every year. <b>How do you arrange that many so anyone can find any one?</b>'
			],
			changes: ['+ two shelves of mixed-up items'],
			metrics: { ranks: '?', split: '?' },
			scene: { entities: shop() }
		},
		{
			short: 'Groups in groups',
			chapter: 'explore',
			title: 'Groups inside groups',
			body: [
				'A shop sorts items into big groups (food), then smaller groups inside them (fruit), then smaller ones again (mangoes), down to one variety (Alphonso).',
				'Each step down, the group gets smaller and its members are more alike. You find anything by choosing one group at each level.'
			],
			changes: ['− shelves', '+ nested boxes: supermarket → food → fruit → mangoes → Alphonso'],
			metrics: { ranks: '?', split: '?' },
			scene: { entities: nesting() }
		},
		{
			short: 'Seven ranks',
			chapter: 'derive',
			title: 'Biology’s seven main levels',
			body: [
				'Biologists use the same idea with seven main levels, called <b>ranks</b> or categories: <b>kingdom → division → class → order → family → genus → species</b>. For animals, “phylum” is used in place of division.',
				'Arranging living things into ranks like this is <b>classification</b>, and the arrangement is the <b>taxonomic hierarchy</b>. A group at any rank, such as the mango family, is called a <b>taxon</b>.'
			],
			callout: {
				kind: 'tip',
				text: 'The triangle shows the pattern: a kingdom holds a huge number of species with little in common; a genus holds a few with a lot in common.'
			},
			changes: ['− shop boxes', '+ the seven ranks', '+ a triangle for group size'],
			metrics: { ranks: '7', split: '?' },
			scene: { entities: { ...sizeTriangle(), ...rankTable(false, false) } }
		},
		{
			short: 'The mango',
			chapter: 'explore',
			title: 'The mango, rank by rank',
			body: [
				'Here is the mango on every rank. It is a plant (Plantae), a flowering plant (Angiospermae), and its seed has two seed leaves (Dicotyledonae).',
				'Its order is Sapindales and its family Anacardiaceae, which also holds the cashew. Its genus is <i>Mangifera</i> and its species <i>indica</i>. The last two words make its scientific name, <i>Mangifera indica</i>.'
			],
			changes: ['~ the mango column fills in'],
			metrics: { ranks: '7', split: '?' },
			scene: { entities: { ...sizeTriangle(), ...rankTable(true, false) } }
		},
		{
			short: 'Mango and wheat',
			chapter: 'insight',
			title: 'Where mango and wheat part ways',
			body: [
				'Add wheat beside the mango. Both are plants, and both are flowering plants. At class they split: wheat’s seed has one seed leaf (Monocotyledonae).',
				'Green cells are shared, amber ones differ. The further down the ranks two living things stay together, the closer relatives they are.'
			],
			changes: ['+ a wheat column', '~ shared ranks turn green, different ones amber'],
			metrics: { ranks: '7', split: 'class' },
			scene: { entities: { ...sizeTriangle(), ...rankTable(true, true) } }
		},
		{
			short: 'What is a species?',
			chapter: 'derive',
			title: 'The bottom rank: species',
			body: [
				'The Dashehari and Neelum mangoes were crossed to give a new variety, Amrapali, which is fertile. All three are one species, <i>Mangifera indica</i>.',
				'A horse and a donkey can breed, but their offspring, a mule, is sterile. So horse and donkey are separate species. A <b>species</b> is a group of individuals that can breed together and have <b>fertile offspring</b>.'
			],
			changes: ['− rank table', '+ mango × mango → fertile', '+ horse × donkey → sterile mule'],
			metrics: { ranks: '7', split: 'class' },
			scene: { entities: speciesTest() }
		},
		{
			short: 'Plants bend the rule',
			chapter: 'insight',
			title: 'Where plants stretch the definition',
			body: [
				'Plants often break the tidy rule. Different plant species sometimes cross and give fertile offspring. Bread wheat itself came from crosses between three wild grass species.',
				'Other plants hardly breed at all. Most bananas you eat have no proper seeds and are grown from shoots, called suckers, from the base of the plant. Botanists also compare shape, structure and DNA to decide where one species ends.'
			],
			callout: {
				kind: 'warn',
				text: 'The “can breed together” test is a useful guide, not a law. For many plants, species are drawn from many lines of evidence.'
			},
			changes: [
				'− mangoes, horse and donkey',
				'+ three wild grasses → bread wheat',
				'+ banana → suckers'
			],
			metrics: { ranks: '7', split: 'class' },
			scene: { entities: stretch() }
		},
		{
			short: 'Tools',
			chapter: 'technique',
			title: 'How botanists keep track',
			body: [
				'A <b>herbarium</b> is a store of pressed, dried plants on sheets, each labelled with its name, family, place, date and collector. Botanists compare new finds against them.',
				'A <b>botanical garden</b> grows living plants with their names, such as the Royal Botanic Gardens at Kew in England or the Indian Botanical Garden at Howrah, Kolkata. Museums keep specimens too.'
			],
			changes: ['− wheat and banana', '+ a herbarium sheet', '+ three tools'],
			metrics: { ranks: '7', split: 'class' },
			scene: { entities: herbarium() }
		},
		{
			short: 'A key',
			chapter: 'technique',
			title: 'Name a plant with a key',
			body: [
				'An <b>identification key</b> asks pairs of opposite questions. Each answer sends you down one branch until only one name is left. Pick a plant to see its route.',
				'Each pair of choices is called a <b>couplet</b>. Because every question splits in two, this is a <b>dichotomous key</b> (<i>dicha</i> = in two).'
			],
			changes: ['− herbarium', '+ a key for four plants', '+ a switch to pick a plant'],
			metrics: { ranks: '7', split: 'class' },
			interact: {
				kind: 'toggle',
				key: 'pick',
				label: 'Plant',
				value: 'mango',
				options: [
					{ value: 'banana', label: 'Banana' },
					{ value: 'rice', label: 'Rice' },
					{ value: 'mango', label: 'Mango' },
					{ value: 'neem', label: 'Neem' }
				]
			},
			scene: { entities: key('mango') },
			live: (v) => {
				const p = String(v.pick);
				return {
					scene: {
						entities: key(p === 'banana' || p === 'rice' || p === 'neem' ? p : 'mango')
					}
				};
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Classification</b> sorts living things into groups inside groups, like a well-run shop.</li><li>The ranks: <b>kingdom → division (phylum for animals) → class → order → family → genus → species</b>. Higher ranks hold more members with less in common.</li><li>Mango: Plantae, Angiospermae, Dicotyledonae, Sapindales, Anacardiaceae, <i>Mangifera</i>, <i>indica</i>.</li><li>A <b>species</b> breeds to give fertile offspring; plants that cross or grow without seeds stretch that rule.</li><li>Tools: <b>herbarium</b>, <b>botanical garden</b>, museum and <b>dichotomous key</b>.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: is a mushroom a plant? The five kingdoms, and the three domains of modern biology.'
			},
			changes: ['− key', '+ the full rank table again'],
			metrics: { ranks: '7', split: 'class' },
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Which rank comes between order and genus?',
			choices: [
				{ text: 'Class' },
				{ text: 'Family', correct: true },
				{ text: 'Species' },
				{ text: 'Division' }
			],
			explain: 'The order is kingdom, division, class, order, family, genus, species.'
		},
		{
			kind: 'choice',
			question:
				'Plants A and B are in the same family. Plants A and C are in the same genus. Which pair is probably more alike?',
			choices: [
				{ text: 'A and B' },
				{ text: 'They are equally alike' },
				{ text: 'A and C', correct: true }
			],
			explain:
				'A genus sits below a family, so members of one genus share more features than members of one family.'
		},
		{
			kind: 'choice',
			question:
				'A gardener crosses two plants. The seeds grow well, but the new plants never make seeds of their own. What does this suggest?',
			choices: [
				{ text: 'The two parents are probably different species', correct: true },
				{ text: 'The two parents are the same variety' },
				{ text: 'The new plants are not alive' },
				{ text: 'Seeds always fail in the second generation' }
			],
			explain:
				'Sterile offspring, as with the mule, suggest the parents belong to different species.'
		},
		{
			kind: 'choice',
			question: 'Why does an identification key ask questions in pairs?',
			choices: [
				{ text: 'So you can skip questions you do not like' },
				{
					text: 'Each pair of opposite choices splits the plants in two, until one name is left',
					correct: true
				},
				{ text: 'Because every plant has two names' },
				{ text: 'To list every feature of each plant' }
			],
			explain:
				'A dichotomous key works by couplets: each answer removes part of the list, until one plant remains.'
		}
	]
};

export default lesson;
