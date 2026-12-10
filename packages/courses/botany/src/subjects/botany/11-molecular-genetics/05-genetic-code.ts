import type { Entity } from '@dfs/engine';
import { mrna } from '@dfs/kit-bio-2d';
import { circle, panel, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/botany/README.md, module 11, genetic-code.
 * Facts (NCERT Class 12 "Molecular Basis of Inheritance" 6.6; Campbell
 * ch. 17): 4^1 = 4, 4^2 = 16, 4^3 = 64. Triplet code, read without commas
 * from a fixed start (Crick, Brenner and colleagues, 1961, frameshifts in
 * phage). Nirenberg and Matthaei 1961: poly-U in a cell-free E. coli extract
 * made polyphenylalanine (UUU = Phe). Khorana made RNAs with known repeats
 * (e.g. UCUCUC… gives Ser–Leu–Ser…: UCU = Ser, CUC = Leu). Nobel 1968:
 * Holley, Khorana, Nirenberg. Khorana: born 1922 in Raipur, Punjab, British
 * India (now in Pakistan). 61 codons for amino acids, 3 stop codons UAA,
 * UAG, UGA; AUG = Met and start. Degenerate (Leu, Ser, Arg 6 codons each;
 * Met and Trp 1 each), unambiguous, nearly universal (exceptions: some
 * mitochondria, e.g. UGA = Trp in animal and fungal mitochondria, and a few
 * single-celled organisms; plant mitochondria use the standard code).
 * Mutations: silent, missense, nonsense, frameshift.
 * Built from generic shapes: the counting table, the codon table, markers.
 */

type Entities = Record<string, Entity>;

// ── Steps 1–2: counting words ───────────────────────────────────────────────
function counting(rows: number): Entities {
	const data = [
		['Letters per word', 'Different words', 'Enough for 20?'],
		['1', '4', 'no'],
		['2', '4 × 4 = 16', 'no'],
		['3', '4 × 4 × 4 = 64', 'yes']
	];
	return {
		tab: table(
			140,
			80,
			rows === 0 ? [data[0]!, ['1', '?', '?'], ['2', '?', '?'], ['3', '?', '?']] : data,
			{
				colW: [180, 200, 150],
				rowH: 52,
				size: 17,
				highlightRow: rows === 0 ? undefined : 3
			}
		),
		a: text(400, 330, '4 bases (A, U, G, C) must spell 20 amino acids', { size: 18 }),
		b: text(
			400,
			375,
			rows === 0 ? 'How long must each “word” be?' : 'two letters fall short; three give plenty',
			{
				size: 17,
				tone: rows === 0 ? 'unknown' : 'result'
			}
		)
	};
}

// ── Step 3: triplets in a fixed frame ───────────────────────────────────────
function frame(): Entities {
	return {
		m: mrna(400, 150, 'AUGGCUAAAGGCUGGUAA'),
		w: text(400, 260, 'THE FAT CAT ATE THE RAT', { size: 22, tone: 'unknown' }),
		w2: text(400, 300, 'HEF ATC ATA TET HER AT', { size: 22, tone: 'muted' }),
		n: text(400, 345, 'start one letter late and every word is wrong', { size: 16, bold: false }),
		n2: text(400, 395, 'each group of three bases is a codon', { size: 17, tone: 'teal' })
	};
}

// ── Steps 4–5: cracking the code ────────────────────────────────────────────
function crack(which: 'poly-U' | 'repeat'): Entities {
	if (which === 'poly-U')
		return {
			m: mrna(400, 170, 'UUUUUUUUUUUU', { aminoAcids: true }),
			t: text(400, 80, 'man-made RNA: only U', { size: 18, tone: 'teal' }),
			r: text(400, 270, 'protein made: Phe–Phe–Phe–Phe…', { size: 18, tone: 'given' }),
			c: text(400, 320, 'so UUU means phenylalanine', { size: 18 }),
			who: text(
				400,
				385,
				'Nirenberg and Matthaei, 1961, in a cell-free extract of $\\textit{E. coli}$',
				{
					size: 15,
					bold: false,
					tone: 'unknown'
				}
			)
		};
	return {
		m: mrna(400, 170, 'UCUCUCUCUCUC', { aminoAcids: true }),
		t: text(400, 80, 'made-to-order RNA: UC repeated', { size: 18, tone: 'teal' }),
		r: text(400, 270, 'protein made: Ser–Leu–Ser–Leu…', { size: 18, tone: 'given' }),
		c: text(400, 320, 'UCU and CUC must code Ser and Leu', { size: 18 }),
		who: text(400, 385, 'Har Gobind Khorana: RNAs with known repeats', {
			size: 16,
			tone: 'unknown'
		})
	};
}

// ── Step 6: the code's landmarks ────────────────────────────────────────────
function landmarks(): Entities {
	return {
		tab: table(
			60,
			60,
			[
				['Codon(s)', 'Meaning'],
				['AUG', 'methionine (Met), and START'],
				['UAA, UAG, UGA', 'STOP: no amino acid'],
				['UUU, UUC', 'phenylalanine (Phe)'],
				['UUA, UUG, CUU, CUC, CUA, CUG', 'leucine (Leu): 6 codons'],
				['UGG', 'tryptophan (Trp): 1 codon']
			],
			{ colW: [330, 330], rowH: 46, size: 16 }
		),
		s: panel(160, 350, 480, ['64 codons = 61 for amino acids + 3 stops'], { size: 18, lineH: 36 })
	};
}

// ── Step 7: properties ──────────────────────────────────────────────────────
function properties(): Entities {
	return {
		tab: table(
			60,
			60,
			[
				['Property', 'Meaning'],
				['triplet', 'three bases per codon'],
				['degenerate', 'most amino acids have several codons'],
				['unambiguous', 'each codon means one thing only'],
				['comma-less', 'read straight on, no gaps'],
				['nearly universal', 'same in bacteria, plants and people']
			],
			{ colW: [210, 470], rowH: 50, size: 17, highlightRow: 5 }
		),
		n: text(400, 395, 'exceptions: some mitochondria and a few single-celled organisms', {
			size: 15,
			bold: false,
			tone: 'muted'
		})
	};
}

// ── Step 8: mutations (toggle) ──────────────────────────────────────────────
const NORMAL = 'AUGGCUAAAGGCUGGUAA';
const MUT: Record<string, { seq: string; at: number; note: string; result: string }> = {
	silent: {
		seq: 'AUGGCCAAAGGCUGGUAA',
		at: 5,
		note: 'GCU → GCC: still alanine',
		result: 'protein unchanged'
	},
	missense: {
		seq: 'AUGGCUGAAGGCUGGUAA',
		at: 6,
		note: 'AAA → GAA: lysine becomes glutamate',
		result: 'one amino acid changed'
	},
	nonsense: {
		seq: 'AUGGCUUAAGGCUGGUAA',
		at: 6,
		note: 'AAA → UAA: a stop codon',
		result: 'protein cut short: Met–Ala'
	},
	frameshift: {
		seq: 'AUGAGCUAAAGGCUGGUAA',
		at: 3,
		note: 'one extra A: every codon after it shifts',
		result: 'Met–Ser, then a stop'
	}
};

function mutation(kind: string): Entities {
	const m = MUT[kind] ?? MUT.silent!;
	const W = m.seq.length * 30;
	return {
		nT: text(400, 45, 'normal gene: Met–Ala–Lys–Gly–Trp, stop', { size: 16 }),
		n: mrna(400, 100, NORMAL, { aminoAcids: true }),
		mT: text(400, 210, `${kind} mutation`, { size: 18, tone: 'error' }),
		m: mrna(400, 265, m.seq, { aminoAcids: true }),
		mark: circle(400 - W / 2 + (m.at + 0.5) * 30, 265, 20, { tone: 'error' }),
		note: text(400, 355, m.note, { size: 17 }),
		res: text(400, 395, m.result, { size: 17, tone: 'error' })
	};
}

function recap(): Entities {
	return {
		m: mrna(400, 110, 'AUGGCUAAAGGCUAA', { aminoAcids: true }),
		tab: table(
			150,
			200,
			[
				['Start', 'AUG (Met)'],
				['Stops', 'UAA, UAG, UGA'],
				['Codons', '64 = 61 + 3']
			],
			{ colW: [200, 300], rowH: 44, size: 17, header: false }
		)
	};
}

const lesson: LessonInput = {
	id: 'genetic-code',
	title: 'The genetic code: three letters per word',
	summary:
		'Four bases must spell twenty amino acids. Work out why the words are three letters long, see how the code was cracked, and what a one-letter change can do.',
	level: 'intermediate',
	minutes: 10,
	version: 1,
	requires: ['transcription'],
	metrics: [
		{ key: 'codons', label: 'Codons' },
		{ key: 'stops', label: 'Stop codons' }
	],
	goals: [
		{ text: 'Explain why codons are three bases long', step: 2 },
		{ text: 'Describe how the code was cracked', step: 5 },
		{ text: 'Use the start and stop codons', step: 6 },
		{ text: 'State the properties of the code', step: 7 },
		{ text: 'Tell silent, missense, nonsense and frameshift mutations apart', step: 8 }
	],
	steps: [
		{
			short: 'Four for twenty',
			chapter: 'problem',
			title: 'Four letters, twenty meanings',
			body: [
				'An mRNA is written with four letters: A, U, G and C. A protein is a chain of up to twenty kinds of amino acid.',
				'So the message must use a code, with some number of bases standing for each amino acid. How many?'
			],
			changes: ['+ empty counting table', '+ the question'],
			metrics: { codons: '?', stops: '?' },
			scene: { entities: counting(0) }
		},
		{
			short: 'Counting words',
			chapter: 'derive',
			title: 'How long must a word be?',
			body: [
				'If one base stood for one amino acid, there would be only 4 words. Two bases give $4 \\times 4 = 16$: still short of 20.',
				'Three bases give $4^3 = 64$ different words, more than enough. In 1961 Francis Crick, Sydney Brenner and colleagues showed by experiment that the code really is read three bases at a time. Each three-letter word is a <b>codon</b>.'
			],
			changes: ['~ table filled: 4, 16, 64'],
			metrics: { codons: 64, stops: '?' },
			scene: { entities: counting(3) }
		},
		{
			short: 'Reading frame',
			chapter: 'explore',
			title: 'No commas, fixed start',
			body: [
				'Codons sit end to end with no gaps, and are read from a fixed starting point. Think of a sentence of three-letter words with the spaces removed.',
				'Start one letter late and every word after that turns to nonsense. The way the bases are grouped is the <b>reading frame</b>.'
			],
			changes: [
				'− table',
				'+ an mRNA with its codons bracketed',
				'+ a sentence read in and out of frame'
			],
			metrics: { codons: 64, stops: '?' },
			scene: { entities: frame() }
		},
		{
			short: 'Poly-U',
			chapter: 'prove',
			title: 'The first word: UUU',
			body: [
				'Which codon means which amino acid? In 1961 Marshall Nirenberg and Heinrich Matthaei made an artificial RNA of only U, and added it to a soup of broken <i>E. coli</i> cells, which still had their ribosomes, plus amino acids.',
				'The soup made a chain of one amino acid only: <b>phenylalanine</b>. So <b>UUU</b> codes for phenylalanine.'
			],
			changes: ['− sentence', '+ poly-U RNA and the chain it makes'],
			metrics: { codons: 64, stops: '?' },
			scene: { entities: crack('poly-U') }
		},
		{
			short: 'Khorana',
			chapter: 'prove',
			title: 'Khorana’s made-to-order RNA',
			body: [
				'<b>Har Gobind Khorana</b>, born in 1922 in Raipur, a village in Punjab in British India, found ways to make RNA with chosen repeating patterns. UCUCUC… gives alternating serine and leucine.',
				'Experiments like these decoded all 64 codons by 1966. Khorana, Nirenberg and Robert Holley shared the 1968 Nobel Prize.'
			],
			changes: ['~ RNA: UC repeated', '~ the chain: Ser and Leu alternate'],
			metrics: { codons: 64, stops: '?' },
			scene: { entities: crack('repeat') }
		},
		{
			short: 'Start and stop',
			chapter: 'explore',
			title: 'Start, stop and synonyms',
			body: [
				'Of the 64 codons, 61 stand for amino acids. <b>AUG</b> codes for methionine and is also the usual <b>start codon</b>. Three codons, <b>UAA, UAG and UGA</b>, code for no amino acid: they are <b>stop codons</b>.',
				'With 61 codons for 20 amino acids, most amino acids have several codons: leucine has six. Only methionine and tryptophan have one each.'
			],
			changes: ['− RNA', '+ table of landmark codons'],
			metrics: { codons: '61 + 3', stops: 'UAA, UAG, UGA' },
			scene: { entities: landmarks() }
		},
		{
			short: 'Properties',
			chapter: 'insight',
			title: 'Properties of the code',
			body: [
				'The code is <b>degenerate</b> (several codons can mean one amino acid) but <b>unambiguous</b> (one codon never means two). It is read without commas.',
				'And it is <b>nearly universal</b>: a codon means the same in a bacterium, a rice plant and a person, with a few exceptions, mostly in mitochondria. That is why bacteria can read a gene taken from a plant.'
			],
			callout: {
				kind: 'warn',
				text: '“Degenerate” here means “more than one word for the same thing”, not “faulty”. Some books say “redundant”.'
			},
			changes: ['− codon table', '+ table of properties'],
			metrics: { codons: '61 + 3', stops: 'UAA, UAG, UGA' },
			scene: { entities: properties() }
		},
		{
			short: 'Mutations',
			chapter: 'explore',
			title: 'When one letter changes',
			body: [
				'A <b>mutation</b> is a change in the DNA, so in the mRNA copied from it. Switch between four kinds. A <b>silent</b> change gives a synonym codon; a <b>missense</b> change swaps one amino acid; a <b>nonsense</b> change creates a stop codon.',
				'A <b>frameshift</b>, from adding or losing one or two bases, shifts the reading frame, so every codon after it is misread.'
			],
			callout: {
				kind: 'tip',
				text: 'One famous missense mutation in a human blood-protein gene (GAG → GUG, glutamate to valine) causes sickle-cell anaemia; it is taught in Zoology.'
			},
			changes: [
				'− properties',
				'+ normal and mutated mRNA, with a switch for the kind of mutation'
			],
			metrics: { codons: '61 + 3', stops: 'UAA, UAG, UGA' },
			interact: {
				kind: 'toggle',
				key: 'kind',
				label: 'Mutation',
				value: 'silent',
				options: [
					{ value: 'silent', label: 'Silent' },
					{ value: 'missense', label: 'Missense' },
					{ value: 'nonsense', label: 'Nonsense' },
					{ value: 'frameshift', label: 'Frameshift' }
				]
			},
			scene: { entities: mutation('silent') },
			live: (v) => ({ scene: { entities: mutation(String(v.kind)) } })
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Three bases per <b>codon</b>: $4^3 = 64$ codons for 20 amino acids.</li><li><b>AUG</b> = start (methionine); <b>UAA, UAG, UGA</b> = stop. 61 codons code for amino acids.</li><li>The code is <b>triplet</b>, <b>degenerate</b>, <b>unambiguous</b>, <b>comma-less</b> and <b>nearly universal</b>.</li><li><b>Nirenberg and Matthaei</b> (1961): UUU = Phe. <b>Khorana</b> decoded more with repeating RNAs; Nobel 1968.</li><li>Mutations: <b>silent</b>, <b>missense</b>, <b>nonsense</b>, <b>frameshift</b>.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: the ribosome, the machine that reads the codons and links the amino acids.'
			},
			changes: ['+ mRNA read codon by codon', '+ start and stop codons'],
			metrics: { codons: '61 + 3', stops: 'UAA, UAG, UGA' },
			scene: { entities: recap() }
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'Suppose a planet’s life used 3 kinds of base and codons of 3 bases. How many different codons would there be?',
			answer: 27,
			explain: '$3 \\times 3 \\times 3 = 27$.'
		},
		{
			kind: 'choice',
			question:
				'A base change turns the codon UCU into UCC; both code for serine. What kind of mutation is it?',
			choices: [
				{ text: 'Nonsense' },
				{ text: 'Frameshift' },
				{ text: 'Silent', correct: true },
				{ text: 'Missense' }
			],
			explain: 'The amino acid does not change, so the protein is the same.'
		},
		{
			kind: 'choice',
			question: 'Which change is most likely to wreck the whole protein after it?',
			choices: [
				{ text: 'Deleting one base near the start of the gene', correct: true },
				{ text: 'Swapping one base for another near the end' },
				{ text: 'Deleting three bases in a row' }
			],
			explain:
				'Losing one base shifts the reading frame, so every later codon is read wrongly; losing three removes one amino acid but keeps the frame.'
		},
		{
			kind: 'choice',
			question: 'What does “the code is degenerate” mean?',
			choices: [
				{ text: 'The code makes many mistakes' },
				{ text: 'One codon can stand for several amino acids' },
				{ text: 'Several codons can stand for the same amino acid', correct: true }
			],
			explain:
				'Degenerate means synonyms exist; the code is still unambiguous, since each codon has one meaning.'
		}
	]
};

export default lesson;
