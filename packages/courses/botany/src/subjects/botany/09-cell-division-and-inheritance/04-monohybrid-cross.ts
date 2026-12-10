import type { Entity, Tone } from '@dfs/engine';
import { chromosome, punnett } from '@dfs/kit-bio-2d';
import { circle, panel, polygon, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/botany/README.md, module 09, monohybrid-cross.
 * Facts (NCERT Class 12 "Principles of Inheritance and Variation"; Campbell
 * ch. 14): a gene sits at a locus on a chromosome; alleles are its versions
 * (T tall, t dwarf); dominant allele shows in the heterozygote, recessive
 * only when homozygous; genotype vs phenotype; law of segregation (the two
 * alleles separate into different gametes, each gamete gets one). Tt × Tt:
 * 1 TT : 2 Tt : 1 tt, 3 tall : 1 dwarf. Test cross with the homozygous
 * recessive: TT × tt → all tall, Tt × tt → 1 : 1. Mendel's 787 : 277 of 1064
 * vs expected 798 : 266. Punnett square after Reginald Punnett.
 * Dominance is not frequency: human polydactyly is usually caused by a
 * dominant allele yet is rare.
 * Built from generic shapes: the pea plants and the gamete pictures.
 */

type Entities = Record<string, Entity>;

function pea(id: string, x: number, base: number, h: number, tone: Tone = 'result'): Entities {
	const out: Entities = {
		[`${id}s`]: segment(x, base, x, base - h, { tone, width: 3 }),
		[`${id}f`]: circle(x, base - h - 6, 7, { tone: 'unknown', filled: true })
	};
	const pairs = Math.max(1, Math.round(h / 45));
	for (let i = 0; i < pairs; i++) {
		const y = base - ((i + 0.6) * h) / pairs;
		for (const s of [-1, 1])
			out[`${id}l${i}${s}`] = polygon(
				[x, y, x + s * 9, y - 9, x + s * 18, y - 4, x + s * 9, y + 3],
				{
					tone,
					fill: 0.45,
					width: 1.4
				}
			);
	}
	return out;
}

// ── Step 1: a trait that vanishes and returns ───────────────────────────────
function vanish(): Entities {
	const B = 330;
	return {
		...pea('pt', 90, B, 200),
		...pea('pd', 180, B, 70),
		...pea('f1a', 330, B, 200),
		...pea('f1b', 420, B, 200),
		...pea('f2a', 570, B, 200),
		...pea('f2b', 625, B, 200),
		...pea('f2c', 680, B, 200),
		...pea('f2d', 740, B, 70),
		ground: segment(40, B, 775, B, { tone: 'accent', width: 2 }),
		ring1: circle(180, 290, 50, { tone: 'given', dashed: true }),
		ring2: circle(740, 290, 50, { tone: 'given', dashed: true }),
		gone: text(375, 80, 'dwarf: gone?', { size: 17, tone: 'given' }),
		gP: text(135, 380, 'P', { size: 18 }),
		gF1: text(375, 380, 'F1', { size: 18 }),
		gF2: text(655, 380, 'F2', { size: 18 }),
		a1: segment(215, 200, 300, 200, { tone: 'muted', width: 2, arrow: 'end' }),
		a2: segment(455, 200, 540, 200, { tone: 'muted', width: 2, arrow: 'end' })
	};
}

// ── Step 2: one gene, two alleles ───────────────────────────────────────────
function alleles(): Entities {
	return {
		pr: chromosome(230, 210, 'pair', {
			h: 220,
			genes: [{ at: 0.2, text: 'T' }],
			genes2: ['t'],
			labels: ['pair']
		}),
		locL: segment(275, 168, 330, 120, { tone: 'muted', width: 1.2 }),
		locT: text(338, 110, 'the height gene: same place on both', { size: 15, anchor: 'start' }),
		info: panel(
			440,
			170,
			330,
			[
				'Gene: a piece of DNA for one character',
				'Allele: one version of the gene',
				'T = tall allele, t = dwarf allele',
				'One copy from each parent'
			],
			{
				title: 'Words',
				size: 15,
				lineH: 32
			}
		)
	};
}

// ── Steps 3–4: three genotypes ──────────────────────────────────────────────
const KINDS: [string, string, boolean][] = [
	['T', 'T', true],
	['T', 't', true],
	['t', 't', false]
];
function genotypes(zyg: boolean): Entities {
	const out: Entities = {};
	KINDS.forEach(([a, b, tall], i) => {
		const x = 160 + i * 240;
		Object.assign(out, pea(`p${i}`, x, 190, tall ? 150 : 55));
		out[`c${i}`] = chromosome(x, 280, 'pair', {
			h: 110,
			genes: [{ at: 0.25, text: a }],
			genes2: [b],
			bands: false
		});
		out[`g${i}`] = text(x, 372, `${a}${b}: ${tall ? 'tall' : 'dwarf'}`, {
			size: 18,
			tone: tall ? 'result' : 'given'
		});
		if (zyg)
			out[`z${i}`] = text(x, 402, i === 1 ? 'heterozygous' : 'homozygous', {
				size: 16,
				tone: 'unknown'
			});
	});
	out.ground = segment(60, 190, 740, 190, { tone: 'accent', width: 2 });
	return out;
}

// ── Step 5: segregation into gametes ────────────────────────────────────────
function segregation(): Entities {
	return {
		pr: chromosome(170, 220, 'pair', {
			h: 160,
			genes: [{ at: 0.2, text: 'T' }],
			genes2: ['t'],
			label: 'an F1 plant: Tt'
		}),
		a1: segment(250, 190, 420, 130, { tone: 'muted', width: 2, arrow: 'end' }),
		a2: segment(250, 250, 420, 310, { tone: 'muted', width: 2, arrow: 'end' }),
		g1: circle(500, 120, 62, { tone: 'error', filled: true }),
		c1: chromosome(500, 120, 'single', {
			h: 80,
			tone: 'error',
			genes: [{ at: 0.2, text: 'T' }],
			bands: false
		}),
		g2: circle(500, 320, 62, { tone: 'blue', filled: true }),
		c2: chromosome(500, 320, 'single', {
			h: 80,
			tone: 'blue',
			genes: [{ at: 0.2, text: 't' }],
			bands: false
		}),
		h1: text(660, 120, '½ of gametes: T', { size: 17 }),
		h2: text(660, 320, '½ of gametes: t', { size: 17 })
	};
}

// ── Steps 6–8: the Punnett square ───────────────────────────────────────────
function square(fill: number, done: boolean, extra?: string[]): Entities {
	const out: Entities = {
		ps: punnett(260, 235, ['Tt', 'Tt'], {
			fill,
			shade: done ? ['tt'] : [],
			shadeTone: 'given',
			ratio: done,
			titles: ['pollen (Tt)', 'eggs (Tt)'],
			s: 1.3
		})
	};
	if (extra)
		out.info = panel(470, 100, 300, extra, {
			title: done ? 'Count the boxes' : 'Fill each box',
			size: 15,
			lineH: 32
		});
	return out;
}

// ── Step 9: the test cross ──────────────────────────────────────────────────
function testCross(): Entities {
	return {
		l: punnett(220, 200, ['TT', 'tt'], { titles: ['tall plant', 'tt'] }),
		r: punnett(580, 200, ['Tt', 'tt'], {
			shade: ['tt'],
			shadeTone: 'given',
			titles: ['tall plant', 'tt']
		}),
		lT: text(205, 320, 'all tall', { size: 17, tone: 'result' }),
		lT2: text(205, 348, 'so the parent was TT', { size: 15, bold: false }),
		rT: text(565, 320, '1 tall : 1 dwarf', { size: 17, tone: 'given' }),
		rT2: text(565, 348, 'so the parent was Tt', { size: 15, bold: false }),
		q: text(400, 405, 'Cross a tall plant of unknown genotype with a dwarf (tt) plant', {
			size: 15,
			bold: false
		})
	};
}

const lesson: LessonInput = {
	id: 'monohybrid-cross',
	title: 'One gene, two versions: dominant and recessive',
	summary:
		'How can a trait vanish for a generation and come back unchanged? Name Mendel’s factors as genes and alleles, fill a Punnett square, and see where 3 : 1 comes from.',
	level: 'intermediate',
	minutes: 9,
	version: 1,
	requires: ['mendels-peas'],
	metrics: [
		{ key: 'geno', label: 'Genotypes' },
		{ key: 'pheno', label: 'Phenotypes' }
	],
	goals: [
		{ text: 'Use the words gene, allele, dominant and recessive', step: 3 },
		{ text: 'Tell genotype from phenotype, homozygous from heterozygous', step: 4 },
		{ text: 'State the law of segregation', step: 5 },
		{ text: 'Use a Punnett square to get 1 : 2 : 1 and 3 : 1', step: 7 },
		{ text: 'Use a test cross to find an unknown genotype', step: 9 }
	],
	steps: [
		{
			short: 'Vanish and return',
			chapter: 'problem',
			title: 'A trait that skips a generation',
			body: [
				'Tall crossed with dwarf gave all tall plants. Their offspring were 3 tall to 1 dwarf, and those dwarf plants were as short as the dwarf grandparent.',
				'So “dwarf” was not lost or diluted in the F1. It was there, unseen, and came back <b>unchanged</b>. What kind of thing can do that?'
			],
			changes: ['+ P, F1 and F2 pea plants', '+ the dwarf plants circled'],
			metrics: { geno: '?', pheno: '?' },
			scene: { entities: vanish() }
		},
		{
			short: 'Genes and alleles',
			chapter: 'explore',
			title: 'Genes and their versions',
			body: [
				'Mendel’s “factors” are <b>genes</b>: stretches of DNA on a chromosome, each affecting a character. The height gene sits at the same place on both chromosomes of a pair.',
				'A gene can come in different versions, called <b>alleles</b>. Write the tall allele <b>T</b> and the dwarf allele <b>t</b>. Each plant has two copies of the gene, one from each parent, so two alleles.'
			],
			changes: [
				'− plants',
				'+ a homologous pair with T on one and t on the other',
				'+ panel: the words'
			],
			metrics: { geno: '?', pheno: '?' },
			scene: { entities: alleles() }
		},
		{
			short: 'Dominant, recessive',
			chapter: 'explore',
			title: 'Which allele shows?',
			body: [
				'A plant can have TT, Tt or tt. TT plants are tall and tt plants are dwarf. Tt plants are <b>tall</b>: one T is enough.',
				'An allele that shows even when there is only one copy is <b>dominant</b> (capital letter). One that shows only when there are two copies is <b>recessive</b> (small letter). The F1 plants were all Tt: dwarf was hiding as a recessive allele.'
			],
			callout: {
				kind: 'warn',
				text: '“Dominant” does not mean more common, stronger or better. It only means it shows in a Tt plant. In people, extra fingers (polydactyly) is usually caused by a dominant allele, yet it is rare.'
			},
			changes: ['~ three plants with their chromosome pairs: TT, Tt, tt'],
			metrics: { geno: 'TT, Tt, tt', pheno: 'tall, tall, dwarf' },
			scene: { entities: genotypes(false) }
		},
		{
			short: 'Genotype, phenotype',
			chapter: 'explore',
			title: 'What it has, what it shows',
			body: [
				'The alleles a plant carries are its <b>genotype</b> (TT, Tt or tt). What you can see or measure is its <b>phenotype</b> (tall or dwarf). Two different genotypes, TT and Tt, give the same phenotype.',
				'Two identical alleles (TT or tt) make a plant <b>homozygous</b>. Two different ones (Tt) make it <b>heterozygous</b>. Mendel’s true-breeding lines were homozygous.'
			],
			changes: ['+ homozygous and heterozygous under each plant'],
			metrics: { geno: 'TT, Tt, tt', pheno: 'tall, tall, dwarf' },
			scene: { entities: genotypes(true) }
		},
		{
			short: 'Segregation',
			chapter: 'insight',
			title: 'The two alleles separate',
			body: [
				'When a Tt plant makes pollen or eggs, the two alleles separate, so each gamete gets <b>one</b> allele: half get T, half get t. Neither allele is changed by having sat next to the other.',
				'This is Mendel’s <b>law of segregation</b>. Meiosis, the division that makes pollen and eggs possible, explains why: the two chromosomes of a pair go to different cells.'
			],
			changes: ['~ one Tt plant’s pair', '+ its gametes: half T, half t'],
			metrics: { geno: 'Tt', pheno: 'tall' },
			scene: { entities: segregation() }
		},
		{
			short: 'Punnett square',
			chapter: 'technique',
			title: 'A table of chances',
			body: [
				'To see what the F1 cross Tt × Tt gives, draw a <b>Punnett square</b>, named after the geneticist Reginald Punnett. Write one parent’s gametes along the top and the other’s down the side.',
				'Each box joins one pollen allele with one egg allele: one possible offspring. Fill the boxes one at a time.'
			],
			changes: [
				'− chromosomes',
				'+ an empty Punnett square with the gametes',
				'+ panel: how to fill it'
			],
			metrics: { geno: '?', pheno: '?' },
			scene: {
				entities: square(0, false, [
					'Top: gametes from pollen',
					'Side: gametes from eggs',
					'Box = top + side',
					'Dominant letter first'
				])
			}
		},
		{
			short: '1 : 2 : 1 and 3 : 1',
			chapter: 'derive',
			title: 'Count the boxes',
			body: [
				'The four boxes are TT, Tt, Tt and tt. Genotypes: <b>1 TT : 2 Tt : 1 tt</b>.',
				'Three boxes have at least one T, so three are tall; one is tt, dwarf. Phenotypes: <b>3 tall : 1 dwarf</b>, Mendel’s ratio.'
			],
			changes: ['~ the boxes fill in', '~ the tt box shaded', '+ ratio 3 : 1'],
			metrics: { geno: '1 : 2 : 1', pheno: '3 : 1' },
			scene: {
				entities: square(1, true, [
					'TT: 1 box, tall',
					'Tt: 2 boxes, tall',
					'tt: 1 box, dwarf',
					'3 tall : 1 dwarf'
				])
			}
		},
		{
			short: 'Chances, not counts',
			chapter: 'insight',
			title: 'A square of probabilities',
			body: [
				'Each box is one chance in four, because a pollen grain has a ½ chance of carrying T and an egg a ½ chance: $\\tfrac{1}{2} \\times \\tfrac{1}{2} = \\tfrac{1}{4}$.',
				'So the square predicts proportions, not exact numbers. Of Mendel’s 1064 F2 plants, 3 : 1 predicts 798 tall and 266 dwarf. He got 787 and 277: close, with the wobble chance always gives.'
			],
			changes: ['~ panel: each box is a ¼ chance; expected and real counts'],
			metrics: { geno: '1 : 2 : 1', pheno: '3 : 1' },
			scene: {
				entities: square(1, true, [
					'Each box: ½ × ½ = ¼',
					'Expected of 1064: 798 : 266',
					'Mendel counted: 787 : 277'
				])
			}
		},
		{
			short: 'The test cross',
			chapter: 'technique',
			title: 'Is this tall plant TT or Tt?',
			body: [
				'A tall plant could be TT or Tt; you cannot tell by looking. Cross it with a dwarf plant (tt), which can only give t gametes. This is a <b>test cross</b>.',
				'If all the offspring are tall, the plant was TT. If about half are dwarf, <b>1 : 1</b>, it was Tt. Breeders still use this to check that a line breeds true.'
			],
			changes: ['− one Punnett square', '+ two small ones: TT × tt and Tt × tt'],
			metrics: { geno: 'TT or Tt?', pheno: 'tall' },
			scene: { entities: testCross() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A <b>gene</b> comes in versions called <b>alleles</b>; each plant has two, one from each parent.</li><li>A <b>dominant</b> allele shows with one copy; a <b>recessive</b> one only with two. Dominant does not mean common or better.</li><li><b>Genotype</b> = the alleles (TT, Tt, tt); <b>phenotype</b> = what shows. <b>Homozygous</b> = two alike, <b>heterozygous</b> = two different.</li><li><b>Law of segregation</b>: the two alleles separate, one into each gamete.</li><li>Tt × Tt: <b>1 TT : 2 Tt : 1 tt</b>, <b>3 : 1</b> phenotypes. <b>Test cross</b> with tt: all dominant (TT) or 1 : 1 (Tt).</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: Mendel followed two genes at once, and found 9 : 3 : 3 : 1.'
			},
			changes: ['~ the filled Punnett square'],
			metrics: { geno: '1 : 2 : 1', pheno: '3 : 1' },
			scene: { entities: square(1, true) }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'A heterozygous tall pea (Tt) is crossed with a dwarf pea (tt). What fraction of the offspring do you expect to be dwarf?',
			choices: [
				{ text: 'None' },
				{ text: 'A quarter' },
				{ text: 'Half', correct: true },
				{ text: 'Three quarters' }
			],
			explain: 'Tt gives T and t gametes equally and tt gives only t, so half the offspring are tt.'
		},
		{
			kind: 'choice',
			question: 'Two F1 plants (Tt × Tt) produce 400 offspring. About how many are heterozygous?',
			choices: [{ text: '100' }, { text: '200', correct: true }, { text: '300' }],
			explain: 'Half the boxes of the square are Tt: half of 400 is 200.'
		},
		{
			kind: 'choice',
			question: 'A seed company wants to know if its tall pea line is TT. Which cross tells them?',
			choices: [
				{
					text: 'Cross it with a dwarf (tt) plant and look for any dwarf offspring',
					correct: true
				},
				{ text: 'Cross it with another tall plant from the same line' },
				{ text: 'Measure how tall the plants grow' },
				{ text: 'Let it pollinate itself once and count only the tall plants' }
			],
			explain:
				'In a test cross with tt, any dwarf offspring shows the tall parent carried a t allele.'
		},
		{
			kind: 'choice',
			question: 'Which statement about a dominant allele is correct?',
			choices: [
				{ text: 'It is always the most common allele in a population' },
				{ text: 'It is always better for the plant' },
				{ text: 'It shows its effect even when only one copy is present', correct: true },
				{ text: 'It changes the recessive allele into a dominant one' }
			],
			explain:
				'Dominance only describes which allele shows in a heterozygote, not how common or useful it is.'
		}
	]
};

export default lesson;
