import type { Entity } from '@dfs/engine';
import { animal, microbe, plant } from '@dfs/kit-bio-2d';
import { card, panel, polygon, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/botany/README.md, module 00, five-kingdoms.
 * The mushroom is built from generic shapes (no bio-kit mushroom): a cap
 * polygon, gills, a stalk and, below the soil line, a web of hyphae.
 *
 * Facts: Linnaeus' two kingdoms; Whittaker (1969) five kingdoms, criteria
 * from NCERT Class 11 ch. 2 (cell structure, body organisation, mode of
 * nutrition, reproduction, phylogenetic relationships). Woese and Fox (1977)
 * found the archaea by comparing ribosomal RNA; Woese, Kandler and Wheelis
 * (1990) proposed the three domains. In Woese's tree the archaea are closer
 * to the eukaryotes than to the bacteria. Cambridge 9700 teaches the three
 * domains; IGCSE 0610 uses five kingdoms (animals, plants, fungi,
 * prokaryotes, protoctists).
 */

type Entities = Record<string, Entity>;
type Kingdom = 'monera' | 'protista' | 'fungi' | 'plantae' | 'animalia';

// ── A mushroom from shapes ───────────────────────────────────────────────────
function mushroom(x: number, y: number, k = 1, hyphae = false): Entities {
	// (x, y): where the stalk meets the soil.
	const cap: number[] = [];
	for (let i = 0; i <= 12; i++) {
		const a = Math.PI * (i / 12);
		cap.push(x - Math.cos(a) * 70 * k, y - 110 * k - Math.sin(a) * 48 * k);
	}
	const out: Entities = {
		muCap: polygon(cap, { tone: 'accent', fill: 0.45, width: 2 }),
		muStalk: rect(x - 14 * k, y - 110 * k, 28 * k, 110 * k, {
			tone: 'muted',
			fill: 0.15,
			width: 2
		}),
		muGill: polygon(
			[
				x - 66 * k,
				y - 110 * k,
				x + 66 * k,
				y - 110 * k,
				x + 50 * k,
				y - 100 * k,
				x - 50 * k,
				y - 100 * k
			],
			{
				tone: 'muted',
				fill: 0.35,
				width: 1.5
			}
		)
	};
	if (hyphae) {
		out.soil = segment(x - 170, y, x + 170, y, { width: 3, tone: 'accent' });
		const ends: [number, number][] = [
			[-150, 60],
			[-100, 95],
			[-40, 110],
			[30, 105],
			[95, 90],
			[150, 55]
		];
		ends.forEach(([dx, dy], i) => {
			out[`hy${i}`] = segment(x, y + 4, x + dx, y + dy, { width: 1.5, tone: 'muted' });
			out[`hz${i}`] = segment(x + dx, y + dy, x + dx * 0.75 + (i % 2 ? 20 : -20), y + dy + 18, {
				width: 1.5,
				tone: 'muted'
			});
		});
	}
	return out;
}

// ── Step 1 ───────────────────────────────────────────────────────────────────
function opening(): Entities {
	return {
		...mushroom(200, 330),
		muLab: text(200, 370, 'a button mushroom', { size: 16 }),
		pl: plant(590, 220, 'dicot', { s: 0.7 }),
		plLab: text(590, 400, 'a flowering plant', { size: 16 }),
		q: text(395, 220, '= ?', { size: 40, tone: 'unknown' })
	};
}

// ── Step 2: two kingdoms ─────────────────────────────────────────────────────
function twoKingdoms(): Entities {
	return {
		kP: rect(40, 50, 300, 200, { tone: 'result', fill: 0.1, width: 2 }),
		kPT: text(190, 75, 'Plants', { size: 20, tone: 'result' }),
		kPn: text(190, 150, 'green, rooted, still', { size: 16, bold: false }),
		kA: rect(460, 50, 300, 200, { tone: 'given', fill: 0.1, width: 2 }),
		kAT: text(610, 75, 'Animals', { size: 20, tone: 'given' }),
		kAn: text(610, 150, 'move about, eat food', { size: 16, bold: false }),
		m1: microbe(130, 330, 'bacillus', { s: 0.4 }),
		m1L: text(130, 380, 'bacteria: no nucleus', { size: 15 }),
		...mushroom(400, 375, 0.55),
		muLab: text(400, 405, 'mushroom: not green', { size: 15 }),
		m3: microbe(660, 330, 'amoeba', { s: 0.4 }),
		m3L: text(660, 380, 'amoeba: one cell', { size: 15 }),
		q: text(400, 268, 'Where do these go?', { size: 18, tone: 'unknown' })
	};
}

// ── Step 3: Whittaker's questions ────────────────────────────────────────────
function criteria(): Entities {
	return {
		ask: panel(
			110,
			70,
			580,
			[
				'1. Cell type: is there a nucleus?',
				'2. Body: one cell, or many?',
				'3. Food: makes it, absorbs it, or eats it?',
				'4. Reproduction, and how groups are related'
			],
			{ title: 'Whittaker’s questions (1969)', size: 18, lineH: 46 }
		),
		foot: text(400, 340, 'Five patterns of answers → five kingdoms', { size: 18, tone: 'unknown' })
	};
}

// ── Step 4: the five kingdoms ────────────────────────────────────────────────
const ROWS: Record<Kingdom, [string, string, string, string]> = {
	monera: ['Monera', 'no nucleus', 'one cell', 'varied'],
	protista: ['Protista', 'nucleus', 'mostly one cell', 'varied'],
	fungi: ['Fungi', 'nucleus', 'many (yeast: one)', 'absorbs'],
	plantae: ['Plantae', 'nucleus', 'many', 'makes (light)'],
	animalia: ['Animalia', 'nucleus', 'many', 'eats']
};
const ORDER: Kingdom[] = ['monera', 'protista', 'fungi', 'plantae', 'animalia'];
const EXAMPLE: Record<Kingdom, string> = {
	monera: 'a bacterium',
	protista: 'Paramecium',
	fungi: 'bread mould',
	plantae: 'a flowering plant',
	animalia: 'a frog'
};

function picture(k: Kingdom): Entity {
	if (k === 'monera') return microbe(135, 250, 'bacillus', { s: 0.5 });
	if (k === 'protista') return microbe(135, 250, 'paramecium', { s: 0.6 });
	if (k === 'fungi') return microbe(135, 245, 'fungus', { s: 0.55 });
	if (k === 'plantae') return plant(135, 255, 'dicot', { s: 0.45 });
	return animal(135, 250, 'frog', { s: 0.9 });
}

function fiveKingdoms(k: Kingdom): Entities {
	const out: Entities = {
		[`pic_${k}`]: picture(k),
		picL: text(135, 380, EXAMPLE[k], { size: 16 }),
		kt: table(255, 110, [['Kingdom', 'Cell', 'Body', 'Food'], ...ORDER.map((o) => ROWS[o])], {
			colW: [120, 120, 150, 125],
			rowH: 46,
			header: true,
			size: 16,
			highlightRow: ORDER.indexOf(k) + 1
		})
	};
	ORDER.forEach((o, i) => {
		out[`tap_${o}`] = card(100 + i * 150, 50, ROWS[o][0], {
			w: 130,
			h: 44,
			size: 16,
			tone: o === k ? 'accent' : 'muted'
		});
	});
	return out;
}

const asKingdom = (v: unknown): Kingdom => {
	const id = String(v).replace('tap_', '') as Kingdom;
	return ORDER.includes(id) ? id : 'monera';
};

// ── Step 5: the mushroom answered ────────────────────────────────────────────
function mushroomAnswer(): Entities {
	return {
		...mushroom(220, 250, 1, true),
		muLab: text(220, 62, 'the part you buy: it makes spores', { size: 15 }),
		hyL: text(220, 395, 'threads in the soil: hyphae', { size: 15 }),
		facts: panel(
			430,
			90,
			340,
			[
				'No chlorophyll',
				'Cell walls with chitin',
				'Absorbs food from dead matter',
				'Kingdom Fungi'
			],
			{ title: 'A mushroom', size: 17, highlight: 3, lineH: 40 }
		)
	};
}

// ── Step 6: Woese's tree ─────────────────────────────────────────────────────
function woeseTree(): Entities {
	return {
		root: card(400, 400, 'first cells', { w: 140, h: 40, size: 15, tone: 'muted' }),
		t1: segment(400, 380, 200, 250, { width: 3, tone: 'blue' }),
		t2: segment(400, 380, 520, 290, { width: 3, tone: 'unknown' }),
		t3: segment(520, 290, 420, 160, { width: 3, tone: 'accent' }),
		t4: segment(520, 290, 640, 160, { width: 3, tone: 'result' }),
		dB: card(200, 225, 'Bacteria', { w: 150, h: 46, size: 18, tone: 'blue' }),
		dA: card(420, 135, 'Archaea', { w: 150, h: 46, size: 18, tone: 'accent' }),
		dE: card(640, 135, 'Eukarya', { w: 150, h: 46, size: 18, tone: 'result' }),
		dBn: text(200, 185, 'no nucleus', { size: 14, bold: false }),
		dAn: text(420, 90, 'no nucleus', { size: 14, bold: false }),
		dEn: text(640, 90, 'cells with a nucleus', { size: 14, bold: false }),
		rna: text(190, 60, 'built by comparing ribosomal RNA', { size: 16, tone: 'unknown' })
	};
}

// ── Step 7: kingdoms into domains ────────────────────────────────────────────
function mapping(): Entities {
	const out: Entities = {
		dB: card(620, 90, 'Bacteria', { w: 150, h: 46, size: 18, tone: 'blue' }),
		dA: card(620, 170, 'Archaea', { w: 150, h: 46, size: 18, tone: 'accent' }),
		dE: card(620, 300, 'Eukarya', { w: 150, h: 46, size: 18, tone: 'result' }),
		hK: text(170, 40, 'Five kingdoms', { size: 17 }),
		hD: text(620, 40, 'Three domains', { size: 17 })
	};
	ORDER.forEach((k, i) => {
		const y = 90 + i * 70;
		out[`k${i}`] = card(170, y, ROWS[k][0], { w: 150, h: 44, size: 17 });
		if (k === 'monera') {
			out.mB = segment(248, y - 4, 542, 90, { arrow: 'end', width: 2, tone: 'blue' });
			out.mA = segment(248, y + 4, 542, 170, { arrow: 'end', width: 2, tone: 'accent' });
		} else out[`m${i}`] = segment(248, y, 542, 300, { arrow: 'end', width: 2, tone: 'result' });
	});
	return out;
}

// ── Step 8: which exam ───────────────────────────────────────────────────────
function exams(): Entities {
	return {
		ex: table(
			90,
			80,
			[
				['Syllabus', 'Uses'],
				['NCERT, Indian boards, NEET', 'five kingdoms (Whittaker)'],
				['IGCSE', 'five kingdoms, own names'],
				['A Level (9700)', 'three domains']
			],
			{ colW: [330, 290], rowH: 56, header: true, size: 17 }
		),
		igcse: text(400, 330, 'IGCSE names: prokaryotes, protoctists, fungi, plants, animals', {
			size: 16,
			bold: false
		}),
		vir: text(400, 380, 'Viruses fit in none of the kingdoms: a later lesson', {
			size: 16,
			tone: 'unknown'
		})
	};
}

function recapScene(): Entities {
	return { ...fiveKingdoms('fungi'), picL: text(135, 380, 'Fungi: not plants', { size: 16 }) };
}

const lesson: LessonInput = {
	id: 'five-kingdoms',
	title: 'Five kingdoms and three domains',
	summary:
		'A mushroom sits with the vegetables, yet botanists say it is not a plant. How living things are sorted into five kingdoms, and why modern biology uses three domains.',
	level: 'beginner',
	minutes: 9,
	version: 1,
	requires: ['sorting-life'],
	metrics: [
		{ key: 'kingdoms', label: 'Kingdoms' },
		{ key: 'domains', label: 'Domains' },
		{ key: 'mushroom', label: 'Mushroom is in' }
	],
	goals: [
		{ text: 'Name the five kingdoms and the features used to sort them', step: 4 },
		{ text: 'Explain why a mushroom is not a plant', step: 5 },
		{ text: 'Name the three domains and say how they were found', step: 6 }
	],
	steps: [
		{
			short: 'Is it a plant?',
			chapter: 'problem',
			title: 'Is a mushroom a plant?',
			body: [
				'In a market, mushrooms sit with the vegetables. They grow out of the ground and stay in one place, like plants do.',
				'Yet botanists say a mushroom is not a plant at all. <b>What would make it something else?</b>'
			],
			changes: ['+ a mushroom', '+ a flowering plant', '+ a question mark'],
			metrics: { kingdoms: '?', domains: '?', mushroom: '?' },
			scene: { entities: opening() }
		},
		{
			short: 'Two kingdoms',
			chapter: 'explore',
			title: 'The old way: plants or animals',
			body: [
				'Linnaeus sorted all life into two <b>kingdoms</b>: plants and animals. Fungi were counted as plants, and so, later, were bacteria.',
				'Under the microscope, that split stopped working. Bacteria have no nucleus. A mushroom has no green colour. An amoeba is a single cell that crawls and eats. None fits neatly into either box.'
			],
			changes: ['− mushroom and plant', '+ two kingdoms', '+ three living things that do not fit'],
			metrics: { kingdoms: '2', domains: '?', mushroom: '?' },
			scene: { entities: twoKingdoms() }
		},
		{
			short: 'Better questions',
			chapter: 'derive',
			title: 'Sorting by how life is built and fed',
			body: [
				'In 1969 the American ecologist <b>R. H. Whittaker</b> sorted life by asking better questions. Does the cell have a nucleus? Is the body one cell or many? Does it make its food, absorb it or eat it?',
				'He also used how living things reproduce and how closely they are related. The answers fall into <b>five kingdoms</b>.'
			],
			changes: ['− two kingdoms', '+ Whittaker’s questions'],
			metrics: { kingdoms: '?', domains: '?', mushroom: '?' },
			scene: { entities: criteria() }
		},
		{
			short: 'Five kingdoms',
			chapter: 'explore',
			title: 'The five kingdoms',
			body: [
				'Tap each kingdom. <b>Monera</b>: bacteria, single cells with no nucleus. <b>Protista</b>: mostly single cells with a nucleus, such as <i>Paramecium</i>. <b>Fungi</b>: moulds, yeasts and mushrooms, which absorb their food.',
				'<b>Plantae</b>: many-celled, nearly all making food from light. <b>Animalia</b>: many-celled, eating other living things, with no cell walls.'
			],
			changes: [
				'− questions',
				'+ a table of the five kingdoms',
				'+ five kingdoms to tap, with an example of each'
			],
			metrics: { kingdoms: '5', domains: '?', mushroom: '?' },
			interact: {
				kind: 'tap',
				key: 'k',
				label: 'Tap a kingdom',
				mode: 'one',
				targets: ORDER.map((o) => `tap_${o}`)
			},
			scene: { entities: fiveKingdoms('monera') },
			live: (v) => ({ scene: { entities: fiveKingdoms(asKingdom(v.k)) } })
		},
		{
			short: 'The mushroom',
			chapter: 'insight',
			title: 'Why the mushroom is a fungus',
			body: [
				'A mushroom has no chlorophyll, so it cannot make food from light. It releases chemicals that break down dead leaves or compost, then absorbs what dissolves. Its cell walls contain <b>chitin</b>, the material of an insect’s hard outer skeleton, not cellulose.',
				'The mushroom you buy is only the part that makes spores. Most of the fungus is a web of fine threads in the soil, called <b>hyphae</b>. It belongs to the kingdom <b>Fungi</b>.'
			],
			callout: {
				kind: 'warn',
				text: 'Mushrooms are not plants. “Vegetable” is a kitchen word, not a biology group. DNA shows fungi are closer relatives of animals than of plants.'
			},
			changes: ['− table', '+ mushroom with its threads in the soil', '+ its features'],
			metrics: { kingdoms: '5', domains: '?', mushroom: 'Fungi' },
			scene: { entities: mushroomAnswer() }
		},
		{
			short: 'Three domains',
			chapter: 'prove',
			title: 'How do we know? Reading the RNA',
			body: [
				'In 1977 the American biologist <b>Carl Woese</b> compared ribosomal RNA, a molecule every cell needs to make proteins, across many living things. Its sequence changes slowly, so it shows how closely living things are related.',
				'Living things with no nucleus turned out to be two very different groups. In 1990 he and two colleagues proposed three <b>domains</b>, a rank above kingdom: <b>Bacteria</b>, <b>Archaea</b> and <b>Eukarya</b> (everything with a nucleus).'
			],
			callout: {
				kind: 'insight',
				text: 'Archaea look like bacteria under a microscope, yet their RNA shows they are closer relatives of the eukaryotes. Looks can mislead; molecules decide.'
			},
			changes: ['− mushroom', '+ a tree of life with three branches'],
			metrics: { kingdoms: '5', domains: '3', mushroom: 'Fungi' },
			scene: { entities: woeseTree() }
		},
		{
			short: 'How they fit',
			chapter: 'insight',
			title: 'Kingdoms inside domains',
			body: [
				'The two systems fit together. Monera splits into two domains, Bacteria and Archaea. Protista, Fungi, Plantae and Animalia all belong to the domain Eukarya.',
				'So the mushroom answer does not change: in both systems, fungi are separate from plants.'
			],
			changes: ['− tree', '+ arrows from five kingdoms to three domains'],
			metrics: { kingdoms: '5', domains: '3', mushroom: 'Fungi' },
			scene: { entities: mapping() }
		},
		{
			short: 'Which exam?',
			chapter: 'technique',
			title: 'Which system your exam uses',
			body: [
				'NCERT, the Indian boards and NEET teach <b>Whittaker’s five kingdoms</b>. IGCSE also uses five kingdoms, but calls them prokaryotes, protoctists, fungi, plants and animals.',
				'Cambridge A Level teaches the <b>three domains</b>, with four kingdoms inside Eukarya. Learn both: they describe the same living things.'
			],
			callout: {
				kind: 'tip',
				text: 'NCERT puts algae in its Plant Kingdom chapter, though in the five-kingdom system single-celled algae belong to Protista. Use the grouping your exam asks for.'
			},
			changes: ['− arrows', '+ a table of syllabuses'],
			metrics: { kingdoms: '5', domains: '3', mushroom: 'Fungi' },
			scene: { entities: exams() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Two kingdoms (plants, animals) could not hold bacteria, fungi or single-celled life.</li><li><b>Whittaker (1969)</b>: five kingdoms, <b>Monera, Protista, Fungi, Plantae, Animalia</b>, sorted by cell type, body organisation, nutrition, reproduction and relationships.</li><li>A mushroom is in <b>Fungi</b>: no chlorophyll, chitin walls, absorbs its food.</li><li><b>Woese</b> compared ribosomal RNA: three <b>domains</b>, <b>Bacteria, Archaea, Eukarya</b>.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: bacteria, the tiny cells without a nucleus that turn milk into curd.'
			},
			changes: ['− syllabus table', '+ the five kingdoms again, Fungi highlighted'],
			metrics: { kingdoms: '5', domains: '3', mushroom: 'Fungi' },
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'Yeast is a single cell with a nucleus. It has a cell wall containing chitin and absorbs sugar from its surroundings. Which kingdom?',
			choices: [
				{ text: 'Monera' },
				{ text: 'Protista' },
				{ text: 'Plantae' },
				{ text: 'Fungi', correct: true }
			],
			explain:
				'Yeast is a fungus that happens to be one cell; its nucleus, chitin wall and absorbing way of feeding place it in Fungi.'
		},
		{
			kind: 'choice',
			question:
				'Which of these is a reason a mushroom is not placed with plants in the five-kingdom system?',
			choices: [
				{ text: 'It grows in the ground' },
				{ text: 'It cannot make its own food from light, and absorbs food instead', correct: true },
				{ text: 'It is sold with vegetables' },
				{ text: 'It has many cells' }
			],
			explain:
				'Plants make food by photosynthesis; a mushroom has no chlorophyll and absorbs food, the mark of Fungi.'
		},
		{
			kind: 'choice',
			question: 'What did Carl Woese compare to discover that archaea are a separate domain?',
			choices: [
				{ text: 'The shapes of their cells under a microscope' },
				{ text: 'Where they live' },
				{ text: 'The sequence of their ribosomal RNA', correct: true },
				{ text: 'Whether they have a nucleus' }
			],
			explain:
				'Archaea and bacteria look alike and both lack a nucleus; their ribosomal RNA showed they are very different.'
		},
		{
			kind: 'choice',
			question: 'In the three-domain system, where do the members of the old kingdom Monera go?',
			choices: [
				{ text: 'Into Bacteria and Archaea', correct: true },
				{ text: 'All into Eukarya' },
				{ text: 'Into Protista' },
				{ text: 'They are left out' }
			],
			explain:
				'Monera held every cell without a nucleus; Woese split them into two domains, Bacteria and Archaea.'
		}
	]
};

export default lesson;
