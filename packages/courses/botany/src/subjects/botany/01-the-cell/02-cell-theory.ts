import type { Entity } from '@dfs/engine';
import { cell, cellDivision, microbe } from '@dfs/kit-bio-2d';
import { circle, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/botany/README.md, module 01, cell-theory.
 * Dates (NCERT Class 11, ch. 8; Campbell): Hooke, cork, 1665 (Micrographia);
 * Leeuwenhoek first saw living cells in the 1670s (1674 letter on pond
 * water); Robert Brown named the nucleus, 1831 (orchid cells); Schleiden
 * 1838 (plants); Schwann 1839 (animals; noted the plasma membrane and that
 * the wall is a plant feature); Virchow 1855, "Omnis cellula e cellula".
 * The cork honeycomb and the timeline are built from generic shapes.
 */

type Entities = Record<string, Entity>;

// ── Timeline along the bottom, revealed one event per step ──────────────────
const EVENTS: [string, string][] = [
	['1665', 'Hooke'],
	['1674', 'Leeuwenhoek'],
	['1831', 'Brown'],
	['1838', 'Schleiden'],
	['1839', 'Schwann'],
	['1855', 'Virchow']
];
const evX = (i: number) => 95 + i * 122;

function timeline(n: number, active: number): Entities {
	const out: Entities = {
		tl: segment(60, 390, 740, 390, { tone: 'muted', width: 2 })
	};
	for (let i = 0; i < n; i++) {
		const [year, who] = EVENTS[i]!;
		const hot = i === active;
		out[`ev${i}`] = circle(evX(i), 390, 7, { tone: hot ? 'accent' : 'muted', filled: true });
		out[`evY${i}`] = text(evX(i), 368, year, { size: 15, tone: hot ? 'accent' : 'ink' });
		out[`evN${i}`] = text(evX(i), 414, who, { size: 14, bold: hot });
	}
	return out;
}

// ── Hooke's cork: empty boxes ───────────────────────────────────────────────
function cork(cx: number, cy: number, r: number, cols: number, rows: number): Entities {
	const out: Entities = {};
	const w = Math.sqrt(3) * r;
	for (let j = 0; j < rows; j++)
		for (let i = 0; i < cols; i++) {
			const x = cx + (i - (cols - 1) / 2) * w + (j % 2 ? w / 2 : 0) - w / 4;
			const y = cy + (j - (rows - 1) / 2) * r * 1.5;
			const pts: number[] = [];
			for (let k = 0; k < 6; k++) {
				const a = Math.PI / 6 + (k * Math.PI) / 3;
				pts.push(x + r * Math.cos(a), y + r * Math.sin(a));
			}
			out[`ck${j}_${i}`] = polygon(pts, { tone: 'accent', fill: 0.06, width: 2.4 });
		}
	return out;
}

function step1(): Entities {
	return {
		...cork(250, 190, 30, 6, 5),
		corkL: text(250, 40, 'a thin slice of cork, magnified', { size: 16 }),
		ask: text(600, 170, '?', { size: 72, tone: 'unknown' }),
		askL: text(600, 250, 'why call them “cells”?', { size: 17 }),
		...timeline(1, 0)
	};
}

function step2(): Entities {
	return {
		...cork(200, 190, 26, 5, 5),
		corkL: text(200, 40, 'cork: dead cells', { size: 16 }),
		emptyL: text(200, 330, 'only the walls are left', { size: 15, tone: 'accent' }),
		live: cell(590, 180, 'plant', { s: 0.6, detail: 'simple', label: 'a living plant cell: full' }),
		...timeline(1, 0)
	};
}

function step3(): Entities {
	return {
		para: microbe(250, 180, 'paramecium', { s: 0.75 }),
		paraL: text(250, 320, 'a single-celled creature', { size: 15 }),
		bact: microbe(600, 180, 'coccus', { s: 0.75 }),
		bactL: text(600, 320, 'bacteria', { size: 15 }),
		pond: text(400, 40, 'living cells in pond water and on teeth', { size: 17 }),
		...timeline(2, 1)
	};
}

function step4(): Entities {
	return {
		pc: cell(400, 190, 'plant', {
			s: 0.95,
			detail: 'simple',
			highlight: 'nucleus',
			highlightTone: 'unknown',
			labels: ['nucleus']
		}),
		...timeline(3, 2)
	};
}

function step5(): Entities {
	return {
		pc: cell(215, 180, 'plant', { s: 0.68, detail: 'simple', label: 'plants: Schleiden' }),
		ac: cell(590, 180, 'animal', { s: 0.68, detail: 'simple', label: 'animals: Schwann' }),
		all: text(400, 40, 'every living thing is made of cells', { size: 18, tone: 'result' }),
		...timeline(5, 4)
	};
}

function step6(): Entities {
	return {
		div: cellDivision(400, 175, 'telophase', { s: 0.85, title: false }),
		from: text(400, 40, 'a cell comes only from a cell', { size: 18, tone: 'result' }),
		latin: text(400, 320, 'Omnis cellula e cellula', { size: 17, tone: 'accent' }),
		...timeline(6, 5)
	};
}

function theory(): Entities {
	return {
		card: panel(
			110,
			60,
			580,
			[
				'1. All living things are made of one or more cells.',
				'2. The cell is the basic unit of structure and function of life.',
				'3. Every cell comes from an existing cell.'
			],
			{ title: 'The modern cell theory', size: 18, lineH: 46 }
		),
		...timeline(6, -1)
	};
}

function recapScene(): Entities {
	return {
		...cork(170, 190, 22, 4, 5),
		box: rect(330, 90, 420, 200, { tone: 'result', fill: 0.06, width: 1.5 }),
		r1: text(540, 130, 'all life is made of cells', { size: 18 }),
		r2: text(540, 190, 'cell = unit of structure and function', { size: 18 }),
		r3: text(540, 250, 'every cell from a cell', { size: 18 }),
		...timeline(6, -1)
	};
}

const lesson: LessonInput = {
	id: 'cell-theory',
	title: 'Cork, cells and the cell theory',
	summary:
		'In 1665 Robert Hooke looked at cork and saw rows of empty boxes. It took almost two hundred years, and many people, to turn that glimpse into one of biology’s great ideas: all life is made of cells.',
	level: 'beginner',
	minutes: 8,
	version: 1,
	requires: ['seeing-cells'],
	metrics: [
		{ key: 'year', label: 'Year' },
		{ key: 'idea', label: 'New idea' }
	],
	goals: [
		{ text: 'Explain what Hooke saw in cork and why he called it cells', step: 2 },
		{ text: 'Say who first saw living cells and who named the nucleus', step: 4 },
		{ text: 'State what Schleiden and Schwann proposed', step: 5 },
		{ text: 'Explain what Virchow added', step: 6 },
		{ text: 'State the modern cell theory', step: 7 }
	],
	steps: [
		{
			short: 'Empty boxes',
			chapter: 'problem',
			title: 'Why did Hooke call them “cells”?',
			body: [
				'In 1665 the English scientist <b>Robert Hooke</b> cut a very thin slice of cork, the bark used for bottle stoppers, and looked at it through his microscope.',
				'He saw rows of tiny empty boxes, like a honeycomb. He called each one a “cell”. <b>Why that word, and what was he really looking at?</b>'
			],
			callout: {
				kind: 'concept',
				text: 'Hooke published his drawings in a book called <i>Micrographia</i>. It was one of the first books to show the world through a microscope.'
			},
			changes: ['+ Hooke’s cork, magnified', '+ a timeline starting at 1665'],
			metrics: { year: '1665', idea: '?' },
			scene: { entities: step1() }
		},
		{
			short: 'Dead walls',
			chapter: 'insight',
			title: 'He was looking at walls with nothing inside',
			body: [
				'The boxes reminded Hooke of small rooms. The Latin word <i>cella</i> means a small room, so he called them <b>cells</b>.',
				'Cork is dead tissue. The living insides of its cells had gone long before, leaving only the stiff <b>cell walls</b>. Hooke saw the outlines of cells, not living cells.'
			],
			callout: {
				kind: 'warn',
				text: 'Hooke did not discover living cells or know what they did. He named the boxes; the idea that they are the units of life came much later.'
			},
			changes: ['~ the cork, labelled as dead walls', '+ a living plant cell for comparison'],
			metrics: { year: '1665', idea: 'cells named' },
			scene: { entities: step2() }
		},
		{
			short: 'Living cells',
			chapter: 'explore',
			title: 'The first look at living cells',
			body: [
				'A few years later in the Netherlands, <b>Antonie van Leeuwenhoek</b>, a cloth merchant, made microscopes with one tiny, powerful lens.',
				'In the 1670s he described tiny living things swimming in pond water, and later bacteria scraped from teeth. He was the <b>first to see and describe living cells</b>.'
			],
			callout: {
				kind: 'insight',
				text: 'Leeuwenhoek called them “animalcules”, little animals. Today we know many were single-celled creatures, each a whole living thing in one cell.'
			},
			changes: ['− the cork', '+ a single-celled creature and bacteria', '+ 1674 on the timeline'],
			metrics: { year: '1674', idea: 'living cells seen' },
			scene: { entities: step3() }
		},
		{
			short: 'The nucleus',
			chapter: 'explore',
			title: 'A dark spot in every cell',
			body: [
				'Microscopes kept improving. In 1831 the Scottish botanist <b>Robert Brown</b> looked at cells from orchids and saw a round body inside each one.',
				'He named it the <b>nucleus</b>, from the Latin for a kernel or small nut. It turned out to be in almost every plant and animal cell.'
			],
			callout: {
				kind: 'tip',
				text: 'The same Robert Brown also noticed tiny particles from inside pollen grains jiggling in water. That jiggling is now called Brownian motion.'
			},
			changes: [
				'− the microbes',
				'+ a plant cell with its nucleus picked out',
				'+ 1831 on the timeline'
			],
			metrics: { year: '1831', idea: 'nucleus named' },
			scene: { entities: step4() }
		},
		{
			short: 'Plants and animals',
			chapter: 'derive',
			title: 'Plants are cells. Animals are cells too.',
			body: [
				'In 1838 the German botanist <b>Matthias Schleiden</b> studied many plants and concluded that every part of a plant is made of cells.',
				'In 1839 the zoologist <b>Theodor Schwann</b> found the same in animals. Animal cells have a thin outer layer, now called the cell membrane, but no cell wall. Together they proposed that <b>all living things are made of cells</b> and the things cells produce.'
			],
			callout: {
				kind: 'warn',
				text: 'They could not explain where new cells come from. Schleiden guessed that new cells formed from scratch out of non-living material, a bit like crystals growing. That guess was wrong.'
			},
			changes: [
				'~ the plant cell, smaller',
				'+ an animal cell beside it',
				'+ 1838 and 1839 on the timeline'
			],
			metrics: { year: '1839', idea: 'all life is cells' },
			scene: { entities: step5() }
		},
		{
			short: 'Cells from cells',
			chapter: 'prove',
			title: 'Every cell comes from a cell',
			body: [
				'Watching cells closely, researchers saw them divide: one cell pinches into two. New cells were never seen forming out of nothing.',
				'In 1855 the German doctor <b>Rudolf Virchow</b> summed it up in Latin: <i>Omnis cellula e cellula</i>, <b>every cell comes from a cell</b>. This filled the gap Schleiden and Schwann had left.'
			],
			callout: {
				kind: 'insight',
				text: 'This means every cell in your body, and in a mango tree, traces back through an unbroken chain of divisions to much older cells.'
			},
			changes: ['− the two cells', '+ a cell dividing into two', '+ 1855 on the timeline'],
			metrics: { year: '1855', idea: 'cells from cells' },
			scene: { entities: step6() }
		},
		{
			short: 'The cell theory',
			chapter: 'insight',
			title: 'The modern cell theory',
			body: [
				'Put together, these findings make the <b>cell theory</b>, one of the founding ideas of biology. Most books give it in three lines, shown here.',
				'NCERT gives two lines: all living organisms are made of cells and products of cells, and all cells arise from pre-existing cells.'
			],
			callout: {
				kind: 'warn',
				text: 'Viruses are not made of cells and can copy themselves only inside a living cell. That is one reason biologists argue about whether they are alive.'
			},
			changes: ['− the dividing cell', '+ the three lines of the cell theory'],
			metrics: { year: '1855', idea: 'the cell theory' },
			scene: { entities: theory() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Hooke</b> (1665) saw empty boxes in cork, the walls of dead cells, and named them <b>cells</b> (Latin <i>cella</i>, small room).</li><li><b>Leeuwenhoek</b> (1670s) was the first to see living cells.</li><li><b>Robert Brown</b> (1831) named the <b>nucleus</b>.</li><li><b>Schleiden</b> (1838, plants) and <b>Schwann</b> (1839, animals): all living things are made of cells.</li><li><b>Virchow</b> (1855): every cell comes from a cell, <i>Omnis cellula e cellula</i>.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: plant cells and animal cells, what they share and what only plants have.'
			},
			changes: ['− the panel', '+ the cork, the three ideas and the full timeline'],
			metrics: { year: '1665–1855', idea: 'the cell theory' },
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Hooke’s cork “cells” looked empty. Why?',
			choices: [
				{ text: 'His microscope was too weak to show anything inside' },
				{ text: 'Cork is dead tissue, so only the cell walls were left', correct: true },
				{ text: 'Plant cells are always empty inside' },
				{ text: 'He had stained the cork, which removed the insides' }
			],
			explain: 'Cork cells are dead; their living contents are gone and only the walls remain.'
		},
		{
			kind: 'choice',
			question:
				'A gardener says a cutting grew new roots “from nothing”. Which part of the cell theory says that cannot be the full story?',
			choices: [
				{ text: 'All living things are made of cells' },
				{ text: 'The cell is the unit of function' },
				{ text: 'Every cell comes from an existing cell', correct: true },
				{ text: 'Cells have walls' }
			],
			explain:
				'New root cells come from divisions of cells already in the cutting, as Virchow’s rule says.'
		},
		{
			kind: 'choice',
			question: 'What did Schleiden and Schwann’s theory fail to explain?',
			choices: [
				{ text: 'Whether animals are made of cells' },
				{ text: 'Whether plants are made of cells' },
				{ text: 'How new cells are formed', correct: true },
				{ text: 'What a nucleus is called' }
			],
			explain:
				'They did not know where new cells come from; Virchow showed that they come from existing cells.'
		}
	]
};

export default lesson;
