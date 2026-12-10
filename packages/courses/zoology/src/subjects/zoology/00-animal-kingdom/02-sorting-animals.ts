import type { Entity } from '@dfs/engine';
import { animal } from '@dfs/kit-bio-2d';
import { card, group, polygon, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/zoology/README.md, module 00, sorting-animals.
 * The kit has no shark or dolphin: shark() and dolphin() are polygons here
 * (shark tail fin upright, dolphin flukes flat, seen side on). The arm and
 * flipper bones are segments, coloured bone by bone.
 * Facts: Linnaeus, Systema Naturae 10th ed. (1758) for animal names;
 * Whittaker (1969) five kingdoms; Woese et al. (1990) three domains;
 * early whales with legs (Pakicetus, about 50 million years ago).
 */

type Entities = Record<string, Entity>;

const sci = (s: string) => `$\\textit{${s}}$`;

/** Shift a flat point list by (x, y), scaled by k. */
const at = (pts: number[], x: number, y: number, k = 1) =>
	pts.map((v, i) => Math.round((i % 2 ? y + v * k : x + v * k) * 10) / 10);

function shark(p: string, x: number, y: number, k = 1): Entities {
	return {
		[`${p}body`]: polygon(
			at(
				[
					-80, 0, -40, -20, 0, -26, 12, -56, 32, -24, 70, -14, 100, 0, 70, 12, 30, 18, 0, 20, -40,
					14, -80, 4
				],
				x,
				y,
				k
			),
			{ tone: 'muted', fill: 0.35, width: 2.2 }
		),
		[`${p}tail`]: polygon(at([-78, 2, -112, -44, -98, 2, -108, 30], x, y, k), {
			tone: 'muted',
			fill: 0.35,
			width: 2.2
		}),
		[`${p}fin`]: polygon(at([20, 16, 4, 40, 40, 18], x, y, k), { tone: 'muted', fill: 0.35 }),
		[`${p}g1`]: segment(x + 46 * k, y - 8 * k, x + 44 * k, y + 8 * k, { tone: 'ink', width: 1.5 }),
		[`${p}g2`]: segment(x + 52 * k, y - 9 * k, x + 50 * k, y + 8 * k, { tone: 'ink', width: 1.5 }),
		[`${p}g3`]: segment(x + 58 * k, y - 9 * k, x + 56 * k, y + 7 * k, { tone: 'ink', width: 1.5 })
	};
}

function dolphin(p: string, x: number, y: number, k = 1): Entities {
	return {
		[`${p}body`]: polygon(
			at(
				[
					-90, 0, -60, -16, -20, -26, 4, -28, -6, -52, 28, -26, 60, -18, 84, -8, 108, -3, 86, 4, 60,
					12, 20, 20, -20, 18, -60, 10, -90, 4
				],
				x,
				y,
				k
			),
			{ tone: 'teal', fill: 0.35, width: 2.2 }
		),
		[`${p}tail`]: polygon(at([-88, 2, -120, -8, -126, 2, -120, 12], x, y, k), {
			tone: 'teal',
			fill: 0.35,
			width: 2.2
		}),
		[`${p}fin`]: polygon(at([24, 18, 8, 40, 40, 20], x, y, k), { tone: 'teal', fill: 0.35 })
	};
}

// ── Step 1 ──────────────────────────────────────────────────────────────────
function threeSwimmers(): Entities {
	return {
		wh: animal(150, 160, 'whale', { s: 0.9 }),
		whL: text(150, 240, 'blue whale', { size: 17 }),
		...shark('sh', 410, 165),
		shL: text(410, 240, 'shark', { size: 17 }),
		...dolphin('do', 650, 170),
		doL: text(650, 240, 'dolphin', { size: 17 }),
		you: animal(400, 345, 'human', { s: 0.6 }),
		youL: text(470, 345, 'you', { size: 18, anchor: 'start' }),
		q: text(400, 410, 'Which swimmer is grouped with you, and why?', { size: 17, tone: 'unknown' })
	};
}

// ── Step 2: sorting by home fails ───────────────────────────────────────────
function byHome(): Entities {
	return {
		water: group(210, 230, 340, 300, { style: 'box', label: 'lives in water', tone: 'blue' }),
		land: group(590, 230, 340, 300, {
			style: 'box',
			label: 'lives on land or flies',
			tone: 'given'
		}),
		wh: animal(150, 150, 'whale', { s: 0.5 }),
		...shark('sh', 280, 150, 0.6),
		...dolphin('do', 150, 290, 0.6),
		fi: animal(285, 290, 'fish', { s: 0.5 }),
		bat: animal(510, 150, 'bat', { s: 0.6 }),
		bird: animal(670, 150, 'bird', { s: 0.6 }),
		hu: animal(510, 300, 'human', { s: 0.5 }),
		ti: animal(670, 300, 'tiger', { s: 0.5 }),
		odd: text(400, 418, 'A whale with a shark? A bat with a bird?', { size: 17, tone: 'error' })
	};
}

// ── Step 3: look at the bodies ──────────────────────────────────────────────
function compare(hl?: number): Entities {
	return {
		t: table(
			50,
			60,
			[
				['', 'Whale', 'Shark'],
				['Breathes with', 'lungs: air at the surface', 'gills: oxygen from water'],
				['Its young', 'born alive, fed on milk', 'no milk glands, no suckling'],
				['Hair', 'a few, on the snout', 'none'],
				['Body heat', 'kept warm and steady', 'mostly that of the water'],
				['Tail', 'flat flukes, up and down', 'upright fin, side to side'],
				['Skeleton', 'bone', 'cartilage']
			],
			{ colW: [150, 280, 270], rowH: 44, header: true, size: 15, highlightRow: hl }
		),
		wh: animal(160, 400, 'whale', { s: 0.42 }),
		...shark('sh', 630, 400, 0.42)
	};
}

// ── Step 4: same bones ──────────────────────────────────────────────────────
function bones(): Entities {
	const B = { width: 7 } as const;
	const out: Entities = {
		// Human arm, hanging down.
		hum: segment(200, 90, 200, 200, { ...B, tone: 'accent' }),
		rad: segment(192, 208, 186, 300, { ...B, tone: 'blue' }),
		uln: segment(208, 208, 214, 300, { ...B, tone: 'blue' }),
		armL: text(200, 415, 'your arm', { size: 17 }),
		// Whale flipper: short upper bones, long fingers, inside a paddle.
		pad: polygon([560, 180, 640, 190, 650, 290, 615, 390, 560, 300], {
			tone: 'teal',
			fill: 0.12,
			width: 2
		}),
		whum: segment(590, 110, 596, 175, { ...B, tone: 'accent' }),
		wrad: segment(586, 184, 584, 230, { ...B, tone: 'blue' }),
		wuln: segment(604, 184, 610, 230, { ...B, tone: 'blue' }),
		flipL: text(600, 415, 'a whale’s flipper', { size: 17 }),
		k1: text(400, 120, 'upper arm bone', { size: 16, tone: 'accent' }),
		k2: text(400, 200, 'two forearm bones', { size: 16, tone: 'blue' }),
		k3: text(400, 300, 'wrist and finger bones', { size: 16, tone: 'given' })
	};
	const fingers: [number, number, number, number][] = [
		[170, 310, 160, 370],
		[185, 312, 182, 385],
		[200, 312, 200, 390],
		[215, 312, 218, 385],
		[230, 310, 240, 365]
	];
	fingers.forEach(([a, b, c, d], i) => {
		out[`f${i}`] = segment(a, b, c, d, { width: 4, tone: 'given' });
	});
	const wf: [number, number, number, number][] = [
		[572, 240, 568, 300],
		[586, 240, 590, 350],
		[600, 240, 610, 380],
		[614, 240, 628, 330],
		[626, 238, 638, 290]
	];
	wf.forEach(([a, b, c, d], i) => {
		out[`w${i}`] = segment(a, b, c, d, { width: 4, tone: 'given' });
	});
	return out;
}

// ── Step 5: the ranks ───────────────────────────────────────────────────────
const RANKS: [string, string, string][] = [
	['Kingdom', 'Animalia', 'all animals'],
	['Phylum', 'Chordata', 'backbone, and a few relatives'],
	['Class', 'Mammalia', 'hair and milk'],
	['Order', 'Carnivora', 'mostly meat-eaters'],
	['Family', 'Felidae', 'the cats'],
	['Genus', 'Panthera', 'big cats: tiger, lion, leopard'],
	['Species', 'Panthera tigris', 'the tiger']
];

function ranks(upTo: number): Entities {
	const out: Entities = {};
	RANKS.forEach(([rank, name, note], i) => {
		if (i > upTo) return;
		const w = 400 - i * 40;
		const y = 50 + i * 52;
		out[`r${i}`] = card(230, y, rank === 'Species' ? sci(name) : `${rank}: ${name}`, {
			w,
			h: 42,
			size: 16,
			tone: i === upTo ? 'accent' : undefined
		});
		out[`n${i}`] = text(450, y, note, { size: 15, anchor: 'start', bold: false });
	});
	if (upTo >= 6) out.ti = animal(660, 385, 'tiger', { s: 0.5 });
	return out;
}

// ── Step 6: two-part names ──────────────────────────────────────────────────
function names(): Entities {
	return {
		c0: card(130, 90, 'tiger (English)', { w: 200, h: 44, size: 16 }),
		c1: card(130, 150, 'bagh (Hindi)', { w: 200, h: 44, size: 16 }),
		c2: card(130, 210, 'puli (Tamil)', { w: 200, h: 44, size: 16 }),
		c3: card(130, 270, 'tigre (Spanish)', { w: 200, h: 44, size: 16 }),
		arr: segment(250, 180, 330, 180, { arrow: 'end', tone: 'accent', width: 3 }),
		sci: card(500, 180, sci('Panthera tigris'), { w: 290, h: 64, size: 24, tone: 'accent' }),
		g: text(445, 240, 'genus', { size: 16, tone: 'muted' }),
		sp: text(570, 240, 'species', { size: 16, tone: 'muted' }),
		ex1: text(400, 330, 'Indian peafowl: ' + sci('Pavo cristatus'), { size: 18, bold: false }),
		ex2: text(400, 370, 'You: ' + sci('Homo sapiens'), { size: 18, bold: false })
	};
}

// ── Step 7: shared genus ────────────────────────────────────────────────────
function genusTree(): Entities {
	const box = (id: string, x: number, y: number, s: string, w: number, tone?: 'accent') => ({
		[id]: card(x, y, s, { w, h: 42, size: 16, tone })
	});
	return {
		...box('fam', 400, 60, 'Family Felidae (cats)', 260),
		...box('pan', 240, 170, 'Genus ' + sci('Panthera'), 200, 'accent'),
		...box('fel', 620, 170, 'Genus ' + sci('Felis'), 180),
		...box('t', 110, 290, sci('P. tigris') + ' tiger', 170),
		...box('l', 290, 290, sci('P. leo') + ' lion', 160),
		...box('p', 462, 290, sci('P. pardus') + ' leopard', 170),
		...box('c', 660, 290, sci('F. catus') + ' house cat', 200),
		e0: segment(340, 80, 260, 148, { width: 2, tone: 'muted' }),
		e1: segment(460, 80, 600, 148, { width: 2, tone: 'muted' }),
		e2: segment(220, 192, 120, 268, { width: 2, tone: 'muted' }),
		e3: segment(240, 192, 285, 268, { width: 2, tone: 'muted' }),
		e4: segment(260, 192, 445, 268, { width: 2, tone: 'muted' }),
		e5: segment(630, 192, 655, 268, { width: 2, tone: 'muted' }),
		note: text(
			400,
			380,
			'Same genus = close relatives. The tiger is closer to the lion than to your cat.',
			{
				size: 16,
				bold: false
			}
		)
	};
}

// ── Step 8: five kingdoms ───────────────────────────────────────────────────
function kingdoms(): Entities {
	const K: [string, string][] = [
		['Monera', 'bacteria'],
		['Protista', 'amoeba, diatoms'],
		['Fungi', 'moulds, mushrooms'],
		['Plantae', 'plants'],
		['Animalia', 'animals']
	];
	const out: Entities = {};
	K.forEach(([k, ex], i) => {
		const x = 96 + i * 152;
		out[`k${i}`] = card(x, 140, k, {
			w: 140,
			h: 60,
			size: 18,
			tone: i === 4 ? 'accent' : undefined
		});
		out[`e${i}`] = text(x, 195, ex, { size: 15, bold: false });
	});
	out.five = text(400, 70, 'Five kingdoms (Whittaker, 1969): taught in Indian syllabuses', {
		size: 16
	});
	out.box = group(400, 320, 620, 100, {
		style: 'box',
		tone: 'muted',
		label: 'Research biology today'
	});
	out.d1 = text(400, 305, 'Three domains: Bacteria, Archaea, Eukarya', { size: 17 });
	out.d2 = text(400, 340, 'Animals, plants, fungi and protists all sit in Eukarya', {
		size: 16,
		bold: false
	});
	return out;
}

// ── Step 9: recap ───────────────────────────────────────────────────────────
function recapScene(): Entities {
	return {
		wh: animal(160, 150, 'whale', { s: 0.6 }),
		hu: animal(330, 150, 'human', { s: 0.6 }),
		mam: text(245, 235, 'mammals: lungs, milk, hair', { size: 17, tone: 'result' }),
		...shark('sh', 600, 150, 0.6),
		fish: text(600, 235, 'fish: gills, fins', { size: 17, tone: 'blue' }),
		lad: text(400, 320, 'Kingdom → Phylum → Class → Order → Family → Genus → Species', {
			size: 17
		}),
		nm: text(400, 370, sci('Panthera tigris') + ', ' + sci('Homo sapiens'), {
			size: 18,
			bold: false
		})
	};
}

const lesson: LessonInput = {
	id: 'sorting-animals',
	title: 'Sorting animals: why a whale is not a fish',
	summary:
		'A whale, a shark and a dolphin all swim, yet the whale and dolphin are grouped with you. Biologists sort animals by body features and ancestry, not by where they live.',
	level: 'beginner',
	minutes: 9,
	version: 1,
	requires: ['what-makes-an-animal'],
	metrics: [
		{ key: 'breath', label: 'Whale breathes with' },
		{ key: 'young', label: 'Whale young fed on' },
		{ key: 'group', label: 'Whale’s class' }
	],
	goals: [
		{ text: 'Explain why animals are grouped by body features and ancestry, not habitat', step: 4 },
		{ text: 'Put the ranks from kingdom to species in order', step: 5 },
		{ text: 'Write a two-part scientific name correctly', step: 6 }
	],
	steps: [
		{
			short: 'Three swimmers',
			chapter: 'problem',
			title: 'Three swimmers, one odd one out',
			body: [
				'A blue whale, a shark and a dolphin all live in the sea, all have a streamlined body and all swim with fins and a tail.',
				'Yet biologists put the whale and the dolphin in the same group as you, and the shark in a different one. <b>What do they see that a quick look misses?</b>'
			],
			changes: ['+ a whale, a shark and a dolphin', '+ a person, and a question'],
			metrics: { breath: '?', young: '?', group: '?' },
			scene: { entities: threeSwimmers() }
		},
		{
			short: 'Sort by home?',
			chapter: 'explore',
			title: 'Sorting by where they live goes wrong',
			body: [
				'The obvious way to sort animals is by where they live: water animals in one box, land and flying animals in another.',
				'It falls apart fast. A whale lands next to a shark, and a bat next to a sparrow. Animals that live in the same place often look alike because the place shapes them, <b>not because they are related</b>.'
			],
			changes: [
				'− the three swimmers',
				'+ two boxes: water, and land or air',
				'+ eight animals sorted by home'
			],
			metrics: { breath: '?', young: '?', group: '?' },
			scene: { entities: byHome() }
		},
		{
			short: 'Look closer',
			chapter: 'explore',
			title: 'Look at the bodies, not the habitat',
			body: [
				'Look inside. A whale breathes <b>air with lungs</b> and must come up to breathe. Its calf is born alive and drinks its mother’s <b>milk</b>. It even grows a few hairs on its snout.',
				'A shark takes oxygen from water with gills, and no shark has milk glands to feed its young. Even the tails differ: a whale’s flat flukes beat up and down; a shark’s upright tail fin sweeps side to side.'
			],
			callout: {
				kind: 'tip',
				text: 'Watch a dolphin or a whale swim and you can see it: the tail goes up and down, the way your spine bends when you do a dolphin kick.'
			},
			changes: ['− the two boxes', '+ table: whale and shark, feature by feature'],
			metrics: { breath: 'lungs', young: 'milk', group: '?' },
			scene: { entities: compare() }
		},
		{
			short: 'Same bones',
			chapter: 'derive',
			title: 'Why the features match: shared ancestors',
			body: [
				'Inside a whale’s flipper are the same bones as in your arm: one upper arm bone, two forearm bones, then wrist and finger bones. A shark’s fin has nothing like them.',
				'The best explanation is that whales and humans share ancestors. Fossils about 50 million years old show early whales that still had four legs and lived near water. Biologists group animals by these <b>shared features from shared ancestors</b>.'
			],
			callout: {
				kind: 'insight',
				text: 'So a whale is a <b>mammal</b>, like you, a tiger and a bat. Its fish-like shape is the same answer to the same problem: moving fast through water.'
			},
			changes: [
				'− table',
				'+ the bones of a human arm',
				'+ the same bones inside a whale’s flipper, colour by colour'
			],
			metrics: { breath: 'lungs', young: 'milk', group: 'mammal' },
			scene: { entities: bones() }
		},
		{
			short: 'Boxes in boxes',
			chapter: 'explore',
			title: 'Groups inside groups',
			body: [
				'Biologists sort animals into groups inside groups, from the widest to the narrowest. Follow the tiger down: it is an animal, a chordate, a mammal, a carnivore, a cat, a big cat, and finally a tiger.',
				'Each level is a <b>rank</b>: <b>kingdom, phylum, class, order, family, genus, species</b>. Each step down holds fewer animals that share more features.'
			],
			callout: {
				kind: 'tip',
				text: 'A sentence to remember the order: “Kind People Can Often Find Good Spices.”'
			},
			changes: ['− the bones', '+ seven ranks, wide to narrow, for the tiger'],
			metrics: { breath: 'lungs', young: 'milk', group: 'mammal' },
			scene: { entities: ranks(6) }
		},
		{
			short: 'Two-part names',
			chapter: 'technique',
			title: 'One name the whole world agrees on',
			body: [
				'The same tiger is bagh in Hindi and puli in Tamil. To avoid confusion, every species has one <b>scientific name</b> of two parts: the genus, then the species. The tiger is <i>Panthera tigris</i>.',
				'The rules: write it in <i>italics</i> (underline it by hand), start the genus with a capital and the species with a small letter. The Swedish botanist Carl Linnaeus made this system standard in the 1700s.'
			],
			callout: {
				kind: 'concept',
				text: 'This two-name system is <b>binomial nomenclature</b> (<i>bi</i> = two, <i>nomen</i> = name). After the first mention you may shorten the genus: <i>P. tigris</i>.'
			},
			changes: [
				'− the ranks',
				'+ four common names for the tiger → one scientific name',
				'+ two more examples'
			],
			metrics: { breath: 'lungs', young: 'milk', group: 'mammal' },
			scene: { entities: names() }
		},
		{
			short: 'Shared genus',
			chapter: 'insight',
			title: 'A name tells you who the relatives are',
			body: [
				'The lion is <i>Panthera leo</i> and the leopard is <i>Panthera pardus</i>. The shared first word says they sit in the same genus as the tiger: <b>close relatives</b>.',
				'Your house cat is <i>Felis catus</i>. It is in the same family as the tiger, Felidae, but in a different genus, so it is a more distant cousin.'
			],
			changes: ['− the names', '+ a family tree: Felidae → Panthera and Felis → four species'],
			metrics: { breath: 'lungs', young: 'milk', group: 'mammal' },
			scene: { entities: genusTree() }
		},
		{
			short: 'The kingdoms',
			chapter: 'explore',
			title: 'Animals are one kingdom of five',
			body: [
				'At the top, Indian syllabuses use five kingdoms, proposed by R. H. Whittaker in 1969: Monera (bacteria), Protista (single-celled living things with a nucleus, like amoeba), Fungi, Plantae and <b>Animalia</b>.',
				'Research biology today puts all life into three larger groups called <b>domains</b>: Bacteria, Archaea and Eukarya. Both systems are taught in full in the Botany course.'
			],
			changes: [
				'− the family tree',
				'+ five kingdoms, Animalia highlighted',
				'+ note on the three domains'
			],
			metrics: { breath: 'lungs', young: 'milk', group: 'mammal' },
			scene: { entities: kingdoms() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Animals are grouped by <b>shared body features and shared ancestry</b>, not by where they live.</li><li>A whale breathes with lungs, feeds its young on milk and has hair: it is a <b>mammal</b>, not a fish.</li><li>The ranks, wide to narrow: <b>kingdom → phylum → class → order → family → genus → species</b>.</li><li>Every species has a two-part scientific name, genus then species, in italics: <i>Panthera tigris</i>, <i>Pavo cristatus</i> (<b>binomial nomenclature</b>).</li><li>Indian syllabuses use five kingdoms; research uses three domains.</li></ul>',
				'A scientific name on a zoo sign, a fish market label or a medicine leaflet now tells you who that living thing’s relatives are.'
			],
			callout: {
				kind: 'next',
				text: 'Next: which end of a starfish is its front? Body plans and symmetry.'
			},
			changes: [
				'− kingdoms',
				'+ whale and person together, shark apart',
				'+ the ranks in one line'
			],
			metrics: { breath: 'lungs', young: 'milk', group: 'mammal' },
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'A bat flies like a bird. Why do biologists group it with mammals?',
			choices: [
				{ text: 'It is active at night' },
				{ text: 'It has fur and feeds its young on milk', correct: true },
				{ text: 'It has wings made of feathers' },
				{ text: 'It lives in caves, like many mammals' }
			],
			explain:
				'Grouping follows body features from shared ancestry; hair and milk mark a mammal, whatever it does or wherever it lives.'
		},
		{
			kind: 'choice',
			question: 'Which is the correct way to write the scientific name of the Indian peafowl?',
			choices: [
				{ text: '<i>pavo Cristatus</i>' },
				{ text: '<i>Pavo Cristatus</i>' },
				{ text: '<i>Pavo cristatus</i>', correct: true },
				{ text: '<i>cristatus Pavo</i>' }
			],
			explain:
				'Genus first with a capital letter, then the species in small letters, both in italics.'
		},
		{
			kind: 'choice',
			question: 'Which rank holds the most kinds of animals?',
			choices: [
				{ text: 'Genus' },
				{ text: 'Family' },
				{ text: 'Class' },
				{ text: 'Phylum', correct: true }
			],
			explain:
				'Going down from kingdom, each rank is narrower: phylum is widest of these four, genus the narrowest.'
		},
		{
			kind: 'choice',
			question:
				'The black rat is <i>Rattus rattus</i> and the brown rat is <i>Rattus norvegicus</i>. What does the shared word <i>Rattus</i> tell you?',
			choices: [
				{ text: 'They are the same species' },
				{ text: 'They belong to the same genus, so they are close relatives', correct: true },
				{ text: 'They live in the same place' },
				{ text: 'Nothing: the first word is chosen at random' }
			],
			explain:
				'The first word of a scientific name is the genus, which groups closely related species.'
		}
	]
};

export default lesson;
