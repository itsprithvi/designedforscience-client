import type { Entity, Tone } from '@dfs/engine';
import { dna } from '@dfs/kit-bio-2d';
import { circle, panel, polygon, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/botany/README.md, module 11, transcription.
 * Facts (NCERT Class 12 "Molecular Basis of Inheritance" 6.5; Campbell
 * ch. 17): central dogma (Crick, 1958), reverse transcription in
 * retroviruses. A transcription unit: promoter, structural gene,
 * terminator. DNA-dependent RNA polymerase reads the template strand
 * 3′ → 5′ and builds RNA 5′ → 3′, needs no primer. The coding strand has
 * the same sequence as the RNA (T in place of U). Bacteria: one RNA
 * polymerase (sigma factor for starting, rho factor for some stops).
 * Eukaryotes: RNA polymerase I (most rRNAs), II (mRNA precursor, hnRNA),
 * III (tRNA, 5S rRNA, snRNAs). Processing: 5′ cap (methyl guanosine),
 * poly-A tail (NCERT: 200–300 adenylate residues), splicing out introns and
 * joining exons. Bacteria: no nucleus, translation starts on mRNA still
 * being made.
 * Built from generic shapes: the nucleus and the copy, the central dogma
 * boxes, the gene map, the RNA polymerase, splicing bars, coupled
 * transcription and translation.
 */

type Entities = Record<string, Entity>;

// ── Step 1: one page, photocopied ───────────────────────────────────────────
function library(copy: boolean): Entities {
	const out: Entities = {
		nuc: circle(230, 215, 150, { tone: 'unknown', filled: true }),
		nucT: text(230, 85, 'nucleus', { size: 16, tone: 'unknown' }),
		d: dna(230, 215, 'ATGCCGTA', { step: 34 }),
		dT: text(230, 300, 'DNA stays here', { size: 16, bold: false }),
		cyto: text(610, 85, 'rest of the cell', { size: 16, tone: 'teal' })
	};
	if (copy) {
		out.arr = segment(390, 215, 470, 215, { tone: 'accent', width: 3, arrow: 'end' });
		out.copy = polygon([490, 195, 730, 195, 730, 235, 490, 235], { tone: 'teal', fill: 0.3 });
		out.copyT = text(610, 215, 'AUGCCGUA', { size: 16 });
		out.copyS = text(610, 265, 'a short RNA copy of one gene', { size: 16, bold: false });
		out.q = text(610, 330, 'transcription', { size: 20, tone: 'accent' });
		out.q2 = text(610, 365, 'the copy carries the message out', { size: 16, bold: false });
	} else {
		out.q = text(610, 215, 'How do instructions', { size: 18 });
		out.q2 = text(610, 245, 'get out of the nucleus?', { size: 18 });
		out.qq = text(610, 300, '?', { size: 30, tone: 'unknown' });
	}
	return out;
}

// ── Step 2: central dogma ───────────────────────────────────────────────────
function dogma(): Entities {
	const box = (id: string, x: number, label: string, tone: Tone): Entities => ({
		[id]: polygon([x - 80, 175, x + 80, 175, x + 80, 245, x - 80, 245], { tone, fill: 0.2 }),
		[`${id}T`]: text(x, 210, label, { size: 22, tone })
	});
	return {
		...box('d', 130, 'DNA', 'unknown'),
		...box('r', 400, 'RNA', 'teal'),
		...box('p', 670, 'protein', 'given'),
		a1: segment(215, 210, 315, 210, { tone: 'muted', width: 3, arrow: 'end' }),
		a2: segment(485, 210, 585, 210, { tone: 'muted', width: 3, arrow: 'end' }),
		t1: text(265, 150, 'transcription', { size: 16, tone: 'accent' }),
		t2: text(535, 150, 'translation', { size: 16, tone: 'accent' }),
		rep: polygon([90, 175, 90, 120, 170, 120, 170, 168], {
			tone: 'muted',
			open: true,
			fill: 0,
			width: 2.5,
			arrows: [0, 0, 1]
		}),
		repT: text(130, 95, 'replication', { size: 16, tone: 'accent' }),
		note: text(400, 320, 'Francis Crick called this flow the central dogma (1958)', {
			size: 17,
			bold: false
		}),
		note2: text(400, 360, 'this lesson: the first arrow', { size: 16, tone: 'muted' })
	};
}

// ── Step 3: parts of a gene ─────────────────────────────────────────────────
function gene(): Entities {
	return {
		bar: segment(60, 200, 740, 200, { tone: 'unknown', width: 8 }),
		pro: polygon([140, 185, 260, 185, 260, 215, 140, 215], { tone: 'error', fill: 0.4 }),
		cod: polygon([270, 185, 590, 185, 590, 215, 270, 215], { tone: 'unknown', fill: 0.35 }),
		ter: polygon([600, 185, 690, 185, 690, 215, 600, 215], { tone: 'blue', fill: 0.4 }),
		proT: text(200, 150, 'promoter', { size: 17, tone: 'error' }),
		proS: text(200, 250, 'start here', { size: 15, bold: false }),
		codT: text(430, 150, 'the gene itself', { size: 17, tone: 'unknown' }),
		codS: text(430, 250, 'copied into RNA', { size: 15, bold: false }),
		terT: text(645, 150, 'terminator', { size: 17, tone: 'blue' }),
		terS: text(645, 250, 'stop here', { size: 15, bold: false }),
		dir: segment(280, 300, 580, 300, { tone: 'accent', width: 3, arrow: 'end' }),
		dirT: text(430, 330, 'RNA polymerase travels this way', { size: 16, tone: 'accent' }),
		note: text(400, 395, 'a stretch of DNA from promoter to terminator: a transcription unit', {
			size: 15,
			bold: false,
			tone: 'muted'
		})
	};
}

// ── Steps 4–5: building the RNA ─────────────────────────────────────────────
function building(build: number, strands: boolean): Entities {
	const out: Entities = {
		d: dna(400, 205, 'ATGCCGTAATGC', { unzip: 1, mode: 'transcription', build }),
		t5: text(170, 129, '5′', { size: 16, tone: 'unknown' }),
		t3: text(630, 129, '3′', { size: 16, tone: 'unknown' }),
		b3: text(170, 281, '3′', { size: 16, tone: 'unknown' }),
		b5: text(630, 281, '5′', { size: 16, tone: 'unknown' })
	};
	if (!strands) {
		const x = 191 + build * 12 * 38 - 10;
		out.pol = circle(Math.min(x, 600), 230, 26, { tone: 'accent', filled: true });
		out.polT = text(400, 345, 'RNA polymerase reads the template and builds RNA 5′ → 3′', {
			size: 16,
			tone: 'accent'
		});
		out.note = text(400, 385, 'teal backbone: the new RNA; U pairs with A', {
			size: 15,
			bold: false
		});
	} else {
		out.cT = text(400, 95, 'coding strand: same letters as the RNA (T for U)', {
			size: 16,
			tone: 'unknown'
		});
		out.tT = text(400, 315, 'template strand: the one that is read', { size: 16, tone: 'unknown' });
		out.m = text(400, 365, 'mRNA:  5′– AUGCCGUAAUGC –3′', { size: 17, tone: 'teal' });
		out.c = text(400, 400, 'coding: 5′– ATGCCGTAATGC –3′', { size: 17, tone: 'unknown' });
	}
	return out;
}

// ── Step 6: three kinds of RNA ──────────────────────────────────────────────
function kinds(): Entities {
	return {
		tab: table(
			60,
			70,
			[
				['RNA', 'Job', 'Made by (eukaryotes)'],
				['mRNA (messenger)', 'carries the gene’s message', 'RNA polymerase II'],
				['tRNA (transfer)', 'brings amino acids', 'RNA polymerase III'],
				['rRNA (ribosomal)', 'builds ribosomes', 'mostly RNA polymerase I']
			],
			{ colW: [190, 260, 230], rowH: 52, size: 16 }
		),
		note: text(400, 330, 'Bacteria make all three with one RNA polymerase', {
			size: 17,
			bold: false
		}),
		note2: text(400, 370, 'Only mRNA is translated into protein', { size: 17, tone: 'teal' })
	};
}

// ── Step 7: processing ──────────────────────────────────────────────────────
function processing(): Entities {
	const ex: Tone = 'teal';
	const intr: Tone = 'muted';
	const seg = (id: string, x0: number, x1: number, y: number, tone: Tone) =>
		polygon([x0, y - 14, x1, y - 14, x1, y + 14, x0, y + 14], {
			tone,
			fill: tone === ex ? 0.45 : 0.15
		});
	return {
		r1: text(400, 70, 'first copy (pre-mRNA)', { size: 16 }),
		e1: seg('e1', 120, 220, 120, ex),
		i1: seg('i1', 220, 320, 120, intr),
		e2: seg('e2', 320, 440, 120, ex),
		i2: seg('i2', 440, 540, 120, intr),
		e3: seg('e3', 540, 660, 120, ex),
		e1T: text(170, 120, 'exon', { size: 14 }),
		i1T: text(270, 120, 'intron', { size: 14, tone: 'muted' }),
		e2T: text(380, 120, 'exon', { size: 14 }),
		i2T: text(490, 120, 'intron', { size: 14, tone: 'muted' }),
		e3T: text(600, 120, 'exon', { size: 14 }),
		arr: segment(400, 150, 400, 220, { tone: 'accent', width: 3, arrow: 'end' }),
		arrT: text(520, 185, 'cap, tail, splicing', { size: 16, tone: 'accent' }),
		cap: circle(205, 260, 14, { tone: 'accent', filled: true }),
		capT: text(205, 300, 'cap', { size: 15, tone: 'accent' }),
		f1: seg('f1', 220, 320, 260, ex),
		f2: seg('f2', 320, 440, 260, ex),
		f3: seg('f3', 440, 560, 260, ex),
		tail: text(625, 260, 'AAAA…A', { size: 16, tone: 'accent' }),
		tailT: text(625, 300, 'poly-A tail', { size: 15, tone: 'accent' }),
		r2: text(390, 300, 'mature mRNA: exons only', { size: 15, bold: false }),
		note: text(
			400,
			380,
			'In plant and animal cells this happens in the nucleus; then the mRNA leaves',
			{ size: 15, bold: false }
		)
	};
}

// ── Step 8: bacteria ────────────────────────────────────────────────────────
function bacteria(): Entities {
	const out: Entities = {
		bar: segment(80, 100, 720, 100, { tone: 'unknown', width: 7 }),
		barT: text(100, 70, 'bacterial DNA (no nucleus around it)', {
			size: 15,
			bold: false,
			anchor: 'start'
		})
	};
	[0, 1, 2, 3].forEach((i) => {
		const x = 180 + i * 140;
		const len = 60 + i * 60;
		out[`p${i}`] = circle(x, 100, 14, { tone: 'accent', filled: true });
		out[`m${i}`] = polygon(
			[x, 115, x - 20, 115 + len * 0.4, x + 10, 115 + len * 0.7, x - 10, 115 + len],
			{
				tone: 'teal',
				open: true,
				fill: 0,
				width: 3
			}
		);
		for (let k = 0; k < i + 1 && k < 3; k++)
			out[`r${i}${k}`] = circle(x - 6, 115 + len - 18 - k * 36, 10, {
				tone: 'given',
				filled: true
			});
	});
	out.k = panel(
		80,
		340,
		640,
		['rust: RNA polymerase   teal: mRNA   amber: ribosomes already reading it'],
		{ size: 15, lineH: 30 }
	);
	out.dir = segment(540, 60, 680, 60, { tone: 'accent', width: 2.5, arrow: 'end' });
	return out;
}

function recap(): Entities {
	return {
		d: dna(400, 160, 'ATGCCGTAATGC', { unzip: 1, mode: 'transcription', build: 1 }),
		t: table(
			150,
			300,
			[
				['Template strand', 'read 3′ → 5′'],
				['RNA', 'built 5′ → 3′, U for T']
			],
			{ colW: [220, 280], rowH: 42, size: 16, header: false }
		)
	};
}

const lesson: LessonInput = {
	id: 'transcription',
	title: 'Transcription: DNA to RNA',
	summary:
		'A library won’t lend its only recipe book, so you photocopy the page you need. Cells do the same with genes. See how RNA polymerase copies one gene, and how the copy is edited.',
	level: 'intermediate',
	minutes: 9,
	version: 1,
	requires: ['dna-replication'],
	metrics: [
		{ key: 'copy', label: 'The copy' },
		{ key: 'read', label: 'Strand read' }
	],
	goals: [
		{ text: 'State the central dogma', step: 2 },
		{ text: 'Name the parts of a transcription unit', step: 3 },
		{ text: 'Tell the template strand from the coding strand', step: 5 },
		{ text: 'Describe capping, tailing and splicing', step: 7 }
	],
	steps: [
		{
			short: 'The recipe book',
			chapter: 'problem',
			title: 'You can’t take the book home',
			body: [
				'A library won’t lend its only copy of a rare recipe book. So you photocopy the one page you need and take that to the kitchen.',
				'A plant cell’s chromosomes stay inside the nucleus, but proteins are made outside it, in the cytoplasm. How do the instructions get out?'
			],
			changes: ['+ nucleus with DNA', '+ the question'],
			metrics: { copy: '?', read: '?' },
			scene: { entities: library(false) }
		},
		{
			short: 'Central dogma',
			chapter: 'explore',
			title: 'DNA → RNA → protein',
			body: [
				'The cell makes a working copy of one gene in <b>RNA</b>. Making this copy is <b>transcription</b>. The copy is then used to build a protein: <b>translation</b>.',
				'Information flows DNA → RNA → protein. Francis Crick called this the <b>central dogma</b>.'
			],
			callout: {
				kind: 'warn',
				text: 'The flow is not one-way in every case. Some viruses, such as HIV, copy their RNA back into DNA (reverse transcription).'
			},
			changes: ['− nucleus', '+ DNA, RNA and protein boxes with arrows'],
			metrics: { copy: 'RNA', read: '?' },
			scene: { entities: dogma() }
		},
		{
			short: 'Parts of a gene',
			chapter: 'explore',
			title: 'Where to start and stop',
			body: [
				'A gene is a stretch of DNA with signposts. Before it sits a <b>promoter</b>, where the copying enzyme binds. After it comes a <b>terminator</b>, where copying stops.',
				'The copying enzyme is <b>RNA polymerase</b>. Unlike DNA polymerase, it needs no primer: it can start a new strand on its own.'
			],
			changes: ['− boxes', '+ a gene: promoter, coding stretch, terminator'],
			metrics: { copy: 'RNA', read: '?' },
			scene: { entities: gene() }
		},
		{
			short: 'Building RNA',
			chapter: 'explore',
			title: 'RNA polymerase at work',
			body: [
				'RNA polymerase opens a short stretch of the helix and reads <b>one strand</b> only. It links RNA nucleotides that pair with it: A opposite T, G opposite C, C opposite G, and <b>U opposite A</b>.',
				'Like DNA, RNA is built <b>5′ → 3′</b>. As the enzyme moves on, the DNA zips up again behind it and the RNA peels away.'
			],
			changes: ['− gene map', '+ open DNA', '+ RNA polymerase building RNA'],
			metrics: { copy: 'RNA, 5′ → 3′', read: '?' },
			scene: { entities: building(0.55, false) }
		},
		{
			short: 'Template, coding',
			chapter: 'insight',
			title: 'Which strand is read?',
			body: [
				'The strand that is read is the <b>template strand</b>, running 3′ → 5′ as the enzyme reads it. The other is the <b>coding strand</b>.',
				'Compare them: the RNA has the <b>same sequence as the coding strand</b>, with U wherever the coding strand has T. That is why gene sequences are usually written as the coding strand.'
			],
			changes: [
				'~ RNA finished',
				'+ labels: coding and template strands',
				'+ the two sequences compared'
			],
			metrics: { copy: 'RNA, 5′ → 3′', read: 'template' },
			scene: { entities: building(1, true) }
		},
		{
			short: 'Three RNAs',
			chapter: 'explore',
			title: 'Three kinds of RNA',
			body: [
				'Genes are copied into three main kinds of RNA. <b>Messenger RNA</b> (mRNA) carries a gene’s message to be made into protein. <b>Transfer RNA</b> (tRNA) brings amino acids. <b>Ribosomal RNA</b> (rRNA) forms the ribosomes that build proteins.',
				'Bacteria have one RNA polymerase. Plant and animal cells have three main ones, each copying different kinds of gene (plants also have two extra ones, used to silence genes).'
			],
			changes: ['− DNA', '+ table: mRNA, tRNA, rRNA'],
			metrics: { copy: 'mRNA, tRNA, rRNA', read: 'template' },
			scene: { entities: kinds() }
		},
		{
			short: 'Editing the copy',
			chapter: 'explore',
			title: 'Editing the copy',
			body: [
				'In plants and animals most genes are broken up. Coding stretches, <b>exons</b>, alternate with non-coding stretches, <b>introns</b>, and the first copy holds both.',
				'Before it leaves the nucleus, the copy gets a <b>cap</b> at its 5′ end and a <b>poly-A tail</b> (a long run of A) at its 3′ end, and the introns are cut out and the exons joined: <b>splicing</b>.'
			],
			changes: ['− table', '+ pre-mRNA with exons and introns', '+ mature mRNA with cap and tail'],
			metrics: { copy: 'mRNA, edited', read: 'template' },
			scene: { entities: processing() }
		},
		{
			short: 'In bacteria',
			chapter: 'insight',
			title: 'Bacteria don’t wait',
			body: [
				'A bacterium has no nucleus, and its genes usually have no introns. Ribosomes climb on to an mRNA and start making protein <b>while it is still being transcribed</b>.',
				'In plant cells the two jobs are kept apart: transcription in the nucleus, translation in the cytoplasm.'
			],
			changes: [
				'− splicing',
				'+ bacterial DNA with mRNAs growing off it',
				'+ ribosomes already on them'
			],
			metrics: { copy: 'mRNA', read: 'template' },
			scene: { entities: bacteria() }
		},
		{
			short: 'The photocopy',
			chapter: 'insight',
			title: 'Back to the library',
			body: [
				'Now the recipe book makes sense. The DNA is the book, kept safe in the nucleus. Transcription photocopies one gene into <b>mRNA</b>, which carries the message out to where proteins are made.',
				'A cell can make many copies of a gene it needs a lot of, and none of a gene it doesn’t need.'
			],
			changes: ['+ the RNA copy leaves the nucleus'],
			metrics: { copy: 'mRNA', read: 'template' },
			scene: { entities: library(true) }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Central dogma</b>: DNA → RNA (<b>transcription</b>) → protein (<b>translation</b>).</li><li><b>RNA polymerase</b> binds at the <b>promoter</b> and stops at the <b>terminator</b>; no primer needed.</li><li>It reads the <b>template strand</b>; the RNA matches the <b>coding strand</b>, with U for T. RNA grows 5′ → 3′.</li><li>mRNA, tRNA and rRNA. Bacteria: one RNA polymerase; eukaryotes: three main ones.</li><li>Eukaryotic mRNA gets a <b>cap</b>, a <b>poly-A tail</b>, and introns are removed by <b>splicing</b>.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: four letters, twenty amino acids. How the mRNA’s message is spelled.'
			},
			changes: ['+ summary of the two strands'],
			metrics: { copy: 'mRNA', read: 'template' },
			scene: { entities: recap() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'The coding strand of a gene reads 5′–ATGGCA–3′. What does its mRNA read?',
			choices: [
				{ text: '5′–UACCGU–3′' },
				{ text: '5′–AUGGCA–3′', correct: true },
				{ text: '5′–TACCGT–3′' },
				{ text: '5′–ACGGUA–3′' }
			],
			explain: 'mRNA has the same sequence as the coding strand, with U in place of T.'
		},
		{
			kind: 'choice',
			question: 'Where does RNA polymerase bind to start copying a gene?',
			choices: [
				{ text: 'The terminator' },
				{ text: 'An intron' },
				{ text: 'The promoter', correct: true }
			],
			explain: 'The promoter is the signpost before the gene where the enzyme attaches.'
		},
		{
			kind: 'choice',
			question: 'A pre-mRNA has three exons and two introns. What does splicing leave?',
			choices: [
				{ text: 'The two introns joined together' },
				{ text: 'The three exons joined together', correct: true },
				{ text: 'Only the first exon' },
				{ text: 'All five pieces, in a new order' }
			],
			explain: 'Introns are cut out and the exons joined to make the mature mRNA.'
		},
		{
			kind: 'choice',
			question: 'Why can a bacterium start translating an mRNA before transcription has finished?',
			choices: [
				{ text: 'Its mRNA is made of DNA' },
				{ text: 'It has no nucleus separating DNA from ribosomes', correct: true },
				{ text: 'Its ribosomes make RNA too' }
			],
			explain: 'With no nuclear envelope, ribosomes can reach the mRNA as it comes off the DNA.'
		}
	]
};

export default lesson;
