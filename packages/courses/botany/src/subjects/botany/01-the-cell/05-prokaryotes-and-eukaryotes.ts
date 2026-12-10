import type { Entity } from '@dfs/engine';
import { cell, organelle } from '@dfs/kit-bio-2d';
import { circle, polygon, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/botany/README.md, module 01, prokaryotes-and-eukaryotes.
 * Facts (NCERT Class 11, ch. 8; Campbell ch. 6 and 25): most bacteria are
 * 1–5 µm (E. coli about 2 µm long); eukaryotic cells mostly 10–100 µm.
 * Prokaryotes: nucleoid, no membrane-bound organelles, 70S ribosomes
 * (50S + 30S), plasmids, bacterial wall of peptidoglycan. Eukaryotes: 80S
 * (60S + 40S) in the cytoplasm. Mitochondria and chloroplasts: double
 * membrane, circular DNA, 70S ribosomes, divide by splitting; endosymbiosis
 * championed by Lynn Margulis (1967).
 * Same-scale drawing (step 1): 6 px per µm, so a 50 µm cell is 300 px and a
 * 2 µm bacterium 12 px; the scale bar is 60 px = 10 µm.
 * Built from generic shapes: the tiny same-scale bacterium and the
 * three-panel endosymbiosis story.
 */

type Entities = Record<string, Entity>;

// ── Step 1: the same scale ──────────────────────────────────────────────────
function sameScale(): Entities {
	return {
		pc: cell(330, 200, 'plant', { detail: 'simple', label: 'leaf cell, about 50 µm' }),
		bac: polygon([620, 197, 630, 197, 632, 200, 630, 203, 620, 203, 618, 200], {
			tone: 'muted',
			fill: 0.6,
			width: 1.5
		}),
		bacP: segment(625, 210, 640, 260, { tone: 'muted', width: 1.2 }),
		bacL: text(650, 280, 'bacterium, about 2 µm', { size: 15 }),
		bar: segment(270, 360, 330, 360, { width: 4 }),
		barL: text(300, 385, '10 µm', { size: 15 }),
		ask: text(650, 130, 'only size?', { size: 20, tone: 'unknown' })
	};
}

// ── Steps 2–4: the bacterium, one feature at a time ─────────────────────────
function bacterium(parts: string[]): Entities {
	return {
		b: cell(370, 225, 'bacterium', {
			labels: parts,
			highlight: parts,
			names: { dna: 'nucleoid: DNA loop' }
		})
	};
}

// ── Step 5: the eukaryotic cell ─────────────────────────────────────────────
function eukaryote(): Entities {
	const parts = ['nucleus', 'mitochondria', 'chloroplasts', 'er', 'golgi', 'vacuole'];
	return { pc: cell(400, 225, 'plant', { labels: parts, highlight: parts }) };
}

// ── Step 6: the table ───────────────────────────────────────────────────────
function compare(): Entities {
	return {
		t: table(
			100,
			55,
			[
				['', 'prokaryote', 'eukaryote'],
				['examples', 'bacteria, archaea', 'plants, animals, fungi'],
				['typical size', '1–5 µm', '10–100 µm'],
				['nucleus', 'no: a nucleoid', 'yes, with envelope'],
				['membrane organelles', 'none', 'many'],
				['ribosomes', '70S', '80S'],
				['DNA', 'one loop + plasmids', 'linear chromosomes'],
				['wall (if any)', 'peptidoglycan (bacteria)', 'cellulose (plants)']
			],
			{ colW: [190, 220, 200], rowH: 42, header: true, size: 16 }
		)
	};
}

// ── Step 7: the mitochondrion looks like a bacterium ────────────────────────
function lookAlike(): Entities {
	return {
		m: organelle(215, 200, 'mitochondrion', {
			s: 0.62,
			highlight: ['dna', 'ribosomes'],
			labels: ['dna', 'ribosomes']
		}),
		mL: text(215, 330, 'mitochondrion', { size: 17, tone: 'accent' }),
		b: cell(585, 200, 'bacterium', {
			s: 0.62,
			hide: 'flagellum',
			highlight: ['dna', 'ribosomes'],
			labels: ['ribosomes']
		}),
		bL: text(585, 330, 'bacterium', { size: 17 }),
		same: text(400, 390, 'both: circular DNA, 70S ribosomes, split in two', {
			size: 17,
			tone: 'result'
		})
	};
}

// ── Step 8: endosymbiosis in three panels ───────────────────────────────────
function capsule(cx: number, cy: number, w: number, h: number): number[] {
	const pts: number[] = [];
	for (let k = 0; k < 12; k++) {
		const a = (k / 12) * 2 * Math.PI;
		pts.push(cx + (w / 2) * Math.cos(a), cy + (h / 2) * Math.sin(a));
	}
	return pts;
}

function story(): Entities {
	return {
		host1: circle(140, 200, 85, { tone: 'teal', filled: true }),
		nuc1: circle(115, 185, 24, { tone: 'unknown', filled: true }),
		bac1: polygon(capsule(265, 130, 56, 24), { tone: 'muted', fill: 0.4 }),
		p1: text(140, 330, '1. a large cell', { size: 15 }),
		p1b: text(140, 352, 'meets a bacterium', { size: 15 }),
		host2: circle(400, 200, 85, { tone: 'teal', filled: true }),
		nuc2: circle(375, 185, 24, { tone: 'unknown', filled: true }),
		wrap2: polygon(capsule(420, 235, 76, 40), { tone: 'teal', fill: 0, dashed: true }),
		bac2: polygon(capsule(420, 235, 56, 24), { tone: 'muted', fill: 0.4 }),
		p2: text(400, 330, '2. swallowed, but', { size: 15 }),
		p2b: text(400, 352, 'not digested', { size: 15 }),
		host3: circle(660, 200, 85, { tone: 'teal', filled: true }),
		nuc3: circle(635, 185, 24, { tone: 'unknown', filled: true }),
		mito3: organelle(675, 235, 'mitochondrion', { s: 0.28 }),
		p3: text(660, 330, '3. many generations later:', { size: 15 }),
		p3b: text(660, 352, 'a mitochondrion', { size: 15 }),
		a12: segment(235, 200, 300, 200, { arrow: 'end', tone: 'muted', width: 2 }),
		a23: segment(495, 200, 560, 200, { arrow: 'end', tone: 'muted', width: 2 }),
		who: text(400, 50, 'endosymbiosis: Lynn Margulis, 1967', { size: 18, tone: 'accent' })
	};
}

function recapScene(): Entities {
	return {
		b: cell(220, 200, 'bacterium', { s: 0.6, hide: 'flagellum', label: 'prokaryote' }),
		pc: cell(580, 200, 'plant', { s: 0.6, label: 'eukaryote' }),
		r: text(400, 380, 'no nucleus, 70S    vs    nucleus, organelles, 80S', { size: 17 })
	};
}

const DONE = { nucleus: 'prokaryote: no · eukaryote: yes', ribo: '70S · 80S' };

const lesson: LessonInput = {
	id: 'prokaryotes-and-eukaryotes',
	title: 'Two kinds of cell',
	summary:
		'A bacterium is about 2 µm long; a leaf cell is 10 to 100 µm across. Size is not the real difference: one kind of cell has a nucleus and organelles, the other has none. And the mitochondria in your cells may once have been bacteria.',
	level: 'beginner',
	minutes: 9,
	version: 1,
	requires: ['organelles', 'bacteria-everywhere'],
	metrics: [
		{ key: 'nucleus', label: 'Nucleus' },
		{ key: 'ribo', label: 'Ribosomes' }
	],
	goals: [
		{ text: 'Compare the sizes of bacterial and plant cells', step: 1 },
		{ text: 'Describe the nucleoid of a prokaryote', step: 2 },
		{ text: 'Name the features of a prokaryotic cell', step: 4 },
		{ text: 'Compare prokaryotes and eukaryotes in a table', step: 6 },
		{ text: 'Give the evidence for endosymbiosis', step: 7 },
		{ text: 'Explain the endosymbiosis idea', step: 8 }
	],
	steps: [
		{
			short: 'Same scale',
			chapter: 'problem',
			title: 'A leaf cell and a bacterium, side by side',
			body: [
				'Here are a leaf cell and a bacterium drawn to the same scale. The leaf cell is about 50 µm across. The bacterium is about 2 µm long, so small it is a speck beside it.',
				'Is size the only difference? <b>What actually separates these two kinds of cell?</b>'
			],
			callout: {
				kind: 'concept',
				text: 'Remember: 1 µm is a thousandth of a millimetre. About 20 such leaf cells, or 500 such bacteria, lined up end to end, make 1 mm.'
			},
			changes: ['+ a leaf cell and a bacterium at the same scale', '+ a 10 µm scale bar'],
			metrics: { nucleus: '?', ribo: '?' },
			scene: { entities: sameScale() }
		},
		{
			short: 'No nucleus',
			chapter: 'explore',
			title: 'A bacterium has no nucleus',
			body: [
				'Zoom in on the bacterium. Its DNA is usually a single long loop, folded up and lying loose in the cytoplasm. There is <b>no nuclear envelope</b> around it.',
				'The region where the DNA lies is called the <b>nucleoid</b>. Cells like this are <b>prokaryotes</b>, from Greek words meaning “before the kernel”: before a nucleus.'
			],
			callout: {
				kind: 'tip',
				text: 'Prokaryotes are the bacteria, including the cyanobacteria (once called blue-green algae), and the archaea. In the five-kingdom system they form the kingdom Monera.'
			},
			changes: ['− the leaf cell', '~ the bacterium, enlarged', '+ its DNA loop picked out'],
			metrics: { nucleus: 'prokaryote: no', ribo: '?' },
			scene: { entities: bacterium(['dna']) }
		},
		{
			short: 'No organelles',
			chapter: 'explore',
			title: 'No membrane-bound organelles',
			body: [
				'A prokaryote has no mitochondria, no chloroplasts, no ER, no Golgi: <b>no organelles wrapped in membrane</b> at all. All its chemistry happens in the cytoplasm or on its cell membrane.',
				'It does have <b>ribosomes</b>, smaller ones called <b>70S</b>. Many bacteria also carry <b>plasmids</b>: small extra loops of DNA, often with genes such as antibiotic resistance.'
			],
			callout: {
				kind: 'insight',
				text: 'Cyanobacteria photosynthesise without chloroplasts: their chlorophyll sits on folded membranes inside the cytoplasm.'
			},
			changes: ['~ ribosomes and plasmids picked out instead'],
			metrics: { nucleus: 'prokaryote: no', ribo: 'prokaryote: 70S' },
			scene: { entities: bacterium(['ribosomes', 'plasmids']) }
		},
		{
			short: 'Wall, flagellum',
			chapter: 'explore',
			title: 'A wall, but not a plant’s wall',
			body: [
				'Most bacteria have a <b>cell wall</b> outside the membrane, but it is not made of cellulose. In bacteria it is made of <b>peptidoglycan</b>, a mesh of sugars linked by short chains of amino acids.',
				'Some bacteria swim with a whip-like <b>flagellum</b>, which spins like a tiny propeller.'
			],
			callout: {
				kind: 'insight',
				text: 'Penicillin stops many bacteria building peptidoglycan. Plant and animal cells have none, which is one reason penicillin can harm bacteria and not our own cells.'
			},
			changes: ['~ the wall and flagellum picked out instead'],
			metrics: { nucleus: 'prokaryote: no', ribo: 'prokaryote: 70S' },
			scene: { entities: bacterium(['wall', 'flagellum']) }
		},
		{
			short: 'Eukaryotes',
			chapter: 'explore',
			title: 'Eukaryotes: a true nucleus and organelles',
			body: [
				'Plants, animals, fungi and protists are <b>eukaryotes</b>, from the Greek for “true kernel”. Their DNA sits inside a <b>nucleus</b> with a double membrane.',
				'They are full of <b>membrane-bound organelles</b>: mitochondria, ER, Golgi, vacuoles and, in plants, chloroplasts. Their ribosomes are larger, called <b>80S</b>.'
			],
			callout: {
				kind: 'tip',
				text: 'The “S” measures how fast a particle settles in a spinning centrifuge, not its weight. That is why a 50S and a 30S part together make a 70S ribosome, not an 80S one.'
			},
			changes: ['− the bacterium', '+ a plant cell, nucleus and organelles picked out'],
			metrics: DONE,
			scene: { entities: eukaryote() }
		},
		{
			short: 'Compared',
			chapter: 'insight',
			title: 'The two kinds of cell compared',
			body: [
				'So the real difference is not size but <b>organisation</b>. A prokaryote is one open space. A eukaryote is divided into many separate compartments by membranes, each with its own job.',
				'Compartments let a big cell keep many different kinds of chemistry going at once without them getting in each other’s way.'
			],
			callout: {
				kind: 'warn',
				text: 'Do not say “bacteria have no DNA” or “no ribosomes”. They have both; what they lack is a nucleus and membrane-bound organelles.'
			},
			changes: ['− the cell', '+ a comparison table'],
			metrics: DONE,
			scene: { entities: compare() }
		},
		{
			short: 'A strange likeness',
			chapter: 'prove',
			title: 'Mitochondria look like bacteria',
			body: [
				'Look inside a mitochondrion. It has its own <b>circular DNA</b>, like a bacterium. It has its own <b>70S ribosomes</b>, the bacterial size, not the 80S of the rest of the cell.',
				'It is about the size of a bacterium, it is wrapped in <b>two membranes</b>, and it makes new mitochondria by <b>splitting in two</b>, as bacteria do. Chloroplasts share every one of these features.'
			],
			callout: {
				kind: 'concept',
				text: 'A cell cannot build a new mitochondrion from scratch. It only grows and divides the ones it already has.'
			},
			changes: [
				'− the table',
				'+ a mitochondrion beside a bacterium, DNA and ribosomes picked out'
			],
			metrics: DONE,
			scene: { entities: lookAlike() }
		},
		{
			short: 'Endosymbiosis',
			chapter: 'derive',
			title: 'A swallowed bacterium that stayed',
			body: [
				'In 1967 the American biologist <b>Lynn Margulis</b> argued for an idea that had been suggested before but ignored: long ago, a large cell swallowed a bacterium and did not digest it. The two lived together, and over many generations the bacterium became the mitochondrion.',
				'Later, a cell that already had mitochondria took in a photosynthesising cyanobacterium, which became the chloroplast. This is the <b>endosymbiotic theory</b> (<i>endo</i> = inside, <i>symbiosis</i> = living together).'
			],
			callout: {
				kind: 'insight',
				text: 'At first many biologists rejected it. Evidence from the DNA of mitochondria and chloroplasts, which is closest to bacterial DNA, later convinced most of them.'
			},
			changes: ['− the two drawings', '+ the story in three panels'],
			metrics: DONE,
			scene: { entities: story() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Prokaryotes</b> (bacteria, archaea): no nucleus (DNA in a <b>nucleoid</b>), no membrane-bound organelles, <b>70S</b> ribosomes, often <b>plasmids</b>; bacterial walls are <b>peptidoglycan</b>.</li><li><b>Eukaryotes</b> (plants, animals, fungi, protists): a true <b>nucleus</b>, membrane-bound organelles, <b>80S</b> ribosomes.</li><li>Most prokaryotes are 1–5 µm; most eukaryotic cells 10–100 µm.</li><li>Mitochondria and chloroplasts have circular DNA, 70S ribosomes, two membranes and divide by splitting: evidence for <b>endosymbiosis</b> (Margulis).</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: how water and dissolved substances move into and out of cells. Diffusion and osmosis.'
			},
			changes: ['− the story', '+ a prokaryote and a eukaryote side by side'],
			metrics: DONE,
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'A newly found cell has DNA in a loop, 70S ribosomes and a wall, but no nucleus. What can you say?',
			choices: [
				{ text: 'It is a plant cell, because it has a wall' },
				{ text: 'It is a prokaryote', correct: true },
				{ text: 'It is a eukaryote with a damaged nucleus' },
				{ text: 'It is not a cell, because it has no nucleus' }
			],
			explain:
				'No nucleus, a DNA loop and 70S ribosomes are the marks of a prokaryote; a wall alone does not make a plant cell.'
		},
		{
			kind: 'choice',
			question: 'Which finding supports the idea that chloroplasts were once free-living bacteria?',
			choices: [
				{ text: 'Chloroplasts are green' },
				{ text: 'Chloroplasts are found only in leaves' },
				{ text: 'Chloroplasts have their own circular DNA and 70S ribosomes', correct: true },
				{ text: 'Chloroplasts make sugar' }
			],
			explain: 'Their own circular DNA and bacterial-type ribosomes point to a bacterial origin.'
		},
		{
			kind: 'choice',
			question: 'A student says, “Bacteria are simple because they have no DNA.” What is wrong?',
			choices: [
				{ text: 'Nothing; bacteria have no DNA' },
				{ text: 'Bacteria have DNA, but it is not inside a nucleus', correct: true },
				{ text: 'Bacteria keep their DNA in mitochondria' },
				{ text: 'Bacteria have DNA only in plasmids' }
			],
			explain:
				'Bacteria have a main DNA loop in the nucleoid and often plasmids; they lack a nucleus, not DNA.'
		}
	]
};

export default lesson;
