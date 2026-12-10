import type { Entity, Tone } from '@dfs/engine';
import { cellDivision, chromosome, punnett } from '@dfs/kit-bio-2d';
import { panel, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/zoology/README.md, module 10, `chromosomes-and-karyotype`.
 * Facts: humans have 46 chromosomes in body cells, 23 pairs: 22 pairs of
 * autosomes and one pair of sex chromosomes (XX or XY) (NCERT Class 12
 * ch. 4/5). Eggs and sperm carry 23. A karyotype is made from cells
 * stopped in metaphase (often with colchicine), stained and arranged by
 * size and centromere position; each chromosome then has two sister
 * chromatids. Tjio and Levan (Lund, 1956) counted 46; 48 had been the
 * accepted number before. Lejeune, Gautier and Turpin (1959) found the
 * extra chromosome 21 in Down syndrome. Albinism (oculocutaneous albinism)
 * is autosomal recessive.
 * The karyotype is built here from the kit's `chromosome` entity, one
 * duplicated pair per number, lengths roughly proportional to real sizes
 * (Mb) and centromere positions roughly right (13, 14, 15, 21, 22, Y
 * acrocentric). Colours mark mother (red) and father (blue); a real
 * stained karyotype cannot show that.
 */

type Entities = Record<string, Entity>;
const T = (x: number, y: number, s: string, size = 16, o: Record<string, unknown> = {}) =>
	text(x, y, s, { size, ...o });
const arrow = (x1: number, y1: number, x2: number, y2: number, tone: Tone = 'ink', width = 3) =>
	segment(x1, y1, x2, y2, { arrow: 'end', width, tone });

// ── Karyotype ───────────────────────────────────────────────────────────────
/** Approximate length (Mb) and centromere position (0 top … 1 bottom). */
const CHR: Record<string, [number, number]> = {
	'1': [248, 0.48],
	'2': [242, 0.39],
	'3': [198, 0.46],
	'4': [190, 0.27],
	'5': [181, 0.27],
	'6': [171, 0.35],
	'7': [159, 0.37],
	'8': [145, 0.31],
	'9': [138, 0.33],
	'10': [134, 0.3],
	'11': [135, 0.39],
	'12': [133, 0.27],
	'13': [114, 0.14],
	'14': [107, 0.14],
	'15': [102, 0.15],
	'16': [90, 0.42],
	'17': [83, 0.3],
	'18': [80, 0.2],
	'19': [59, 0.45],
	'20': [64, 0.43],
	'21': [47, 0.18],
	'22': [51, 0.18],
	X: [156, 0.39],
	Y: [57, 0.2]
};
const ROWS = [
	['1', '2', '3', '4', '5'],
	['6', '7', '8', '9', '10', '11', '12'],
	['13', '14', '15', '16', '17', '18'],
	['19', '20', '21', '22', 'sex']
];

interface KaryoOpts {
	s?: number;
	sex?: 'XX' | 'XY';
	extra21?: boolean;
	mark?: string[];
	/** Colour pairs by parent (red mother, blue father); otherwise all violet. */
	parents?: boolean;
}

function karyotype(x0: number, y0: number, o: KaryoOpts = {}): Entities {
	const s = o.s ?? 0.42;
	const k = s / 0.42;
	const rowY = [30, 100, 155, 215].map((v) => y0 + v * k);
	const numY = [76, 138, 189, 249].map((v) => y0 + v * k);
	const [t1, t2]: [Tone, Tone] = o.parents ? ['error', 'blue'] : ['unknown', 'unknown'];
	const out: Entities = {};
	ROWS.forEach((row, r) => {
		const pitch = 66 * k * (r === 3 ? 1.25 : 1);
		row.forEach((n, i) => {
			const x = x0 + i * pitch;
			const y = rowY[r]!;
			if (n === 'sex') {
				const second = o.sex === 'XY' ? 'Y' : 'X';
				const [hx, cx] = CHR.X!;
				const [h2, c2] = CHR[second]!;
				out.kXa = chromosome(x - 14 * k, y, 'duplicated', {
					s,
					h: hx * 0.5,
					centromere: cx,
					tone: t1
				});
				out.kXb = chromosome(x + 14 * k, y, 'duplicated', {
					s,
					h: h2 * 0.5,
					centromere: c2,
					tone: t2
				});
				out.nsex = T(x, numY[r]!, o.sex ?? 'XX', 14, { tone: 'accent' });
			} else {
				const [h, c] = CHR[n]!;
				out[`k${n}`] = chromosome(x, y, 'duplicatedPair', {
					s,
					h: h * 0.5,
					centromere: c,
					tone: t1,
					tone2: t2
				});
				out[`n${n}`] = T(x, numY[r]!, n, 14, { bold: false });
				if (n === '21' && o.extra21)
					out.k21x = chromosome(x + 40 * k, y, 'duplicated', {
						s,
						h: h * 0.5,
						centromere: c,
						tone: 'accent'
					});
			}
			if (o.mark?.includes(n)) {
				const [h, c] = n === 'sex' ? CHR.X! : CHR[n]!;
				const top = y - h * 0.5 * c * s - 8;
				const bot = y + h * 0.5 * (1 - c) * s + 6;
				const wide = n === '21' && o.extra21 ? 54 : 32;
				out[`m${n}`] = rect(x - 32 * k, top, (32 + wide) * k, bot - top, {
					tone: 'accent',
					fill: 0.08,
					width: 2,
					dashed: true
				});
			}
		});
	});
	return out;
}

// ── Scenes ──────────────────────────────────────────────────────────────────
function sample(t: number): Entities {
	return {
		tube: rect(60, 150, 44, 170, { tone: 'muted', fill: 0.05, width: 2.5 }),
		blood: rect(62, 250, 40, 68, { tone: 'error', fill: 0.45, width: 0 }),
		tubeL: T(82, 345, 'a few cells', 15),
		a1: arrow(118, 230, 168, 230, 'muted'),
		cd: cellDivision(300, 225, 'interphase', { t, pairs: 3, s: 0.75 }),
		a2: arrow(470, 230, 540, 230, 'muted'),
		q: T(630, 200, '?', 54, { tone: 'unknown' }),
		q1: T(630, 265, 'boy or girl?', 16),
		q2: T(630, 292, 'an extra chromosome?', 16)
	};
}

function stopped(): Entities {
	return {
		cd: cellDivision(230, 235, 'metaphase', { t: 2, pairs: 3 }),
		how: panel(
			470,
			110,
			300,
			[
				'1. Grow the cells for a few days',
				'2. Stop them mid-division',
				'3. Stain the chromosomes',
				'4. Photograph and sort them'
			],
			{ title: 'Making a karyotype', size: 16 }
		)
	};
}

function sorted(extra: Entities = {}, o: KaryoOpts = {}): Entities {
	return {
		title: T(270, 50, 'A karyotype: 46 chromosomes sorted into pairs', 17),
		...karyotype(70, 80, o),
		...extra
	};
}

function genesOnPair(): Entities {
	return {
		pair: chromosome(230, 215, 'pair', {
			h: 230,
			centromere: 0.4,
			genes: [
				{ at: 0.18, text: 'A' },
				{ at: 0.72, text: 'B' }
			],
			genes2: ['a', 'B'],
			labels: ['pair']
		}),
		mum: T(165, 70, 'from mother', 15, { tone: 'error' }),
		dad: T(300, 70, 'from father', 15, { tone: 'blue' }),
		words: panel(
			430,
			95,
			340,
			[
				'gene: a stretch of DNA with one job',
				'allele: one version of a gene',
				'A and a: heterozygous (different)',
				'B and B: homozygous (the same)'
			],
			{ title: 'Same place, two copies', size: 16 }
		)
	};
}

function cross(fill: number): Entities {
	return {
		p: punnett(250, 240, ['Aa', 'Aa'], {
			fill,
			titles: ['mother Aa', 'father Aa'],
			shade: fill >= 1 ? ['aa'] : [],
			ratio: fill >= 1
		}),
		key: panel(
			450,
			110,
			320,
			[
				'A: makes the pigment melanin',
				'a: does not (albinism)',
				'Aa parents: typical pigment',
				'Each child: 1 in 4 chance of aa'
			],
			{ title: 'Two carrier parents', size: 16, highlight: fill >= 1 ? 3 : undefined }
		)
	};
}

function down(): Entities {
	return {
		title: T(270, 50, 'Three copies of chromosome 21', 17, { tone: 'accent' }),
		...karyotype(70, 80, { extra21: true, mark: ['21'] }),
		note: panel(560, 110, 215, ['47 chromosomes', 'trisomy 21', 'Down syndrome'], {
			title: 'What the lab sees',
			size: 16
		})
	};
}

function recapScene(): Entities {
	return {
		...karyotype(60, 60, { sex: 'XY', s: 0.4, mark: ['sex'] }),
		t1: T(250, 345, '22 pairs of autosomes + XY: a male karyotype, 46,XY', 16),
		card: panel(
			540,
			70,
			235,
			['46 = 23 pairs', '22 autosome pairs', '1 sex pair: XX or XY', 'egg 23 + sperm 23'],
			{
				title: 'Remember',
				size: 16
			}
		)
	};
}

const lesson: LessonInput = {
	id: 'chromosomes-and-karyotype',
	title: '46 chromosomes: reading a karyotype',
	summary:
		'From a few cells a lab can count and sort your chromosomes. What a karyotype shows, and the one-page version of Mendel in human terms.',
	level: 'advanced',
	minutes: 9,
	version: 1,
	requires: ['inheritance-basics'],
	metrics: [
		{ key: 'count', label: 'Chromosomes' },
		{ key: 'pairs', label: 'Pairs' },
		{ key: 'sex', label: 'Sex chromosomes' }
	],
	goals: [
		{ text: 'Describe how a karyotype is made and read', step: 3 },
		{ text: 'Tell autosomes from sex chromosomes', step: 5 },
		{
			text: 'Use gene, allele, dominant, recessive, homozygous and heterozygous correctly',
			step: 6
		},
		{ text: 'Work out a one-gene cross with a Punnett square', step: 7 }
	],
	steps: [
		{
			short: 'A few cells',
			chapter: 'problem',
			title: 'What can a lab read from a few cells?',
			body: [
				'A lab can take a few cells from a blood sample, or from the fluid around a baby before birth, and tell whether the cells are male or female. It can also spot <b>Down syndrome</b>.',
				'It does this without looking at the person at all. What is it reading inside those cells?'
			],
			changes: ['+ a sample tube', '+ one cell, its DNA loose in the nucleus', '+ two questions'],
			metrics: { count: '?', pairs: '?', sex: '?' },
			scene: { entities: sample(0) }
		},
		{
			short: 'Stop mid-division',
			chapter: 'explore',
			title: 'Catch the cells as they divide',
			body: [
				'Most of the time your DNA lies loose in the nucleus as thin threads. When a cell divides, each thread coils up tight into a short, thick <b>chromosome</b> that you can see under a light microscope.',
				'So the lab grows the cells, adds a chemical that stops them halfway through division, stains them and photographs them. Each chromosome has already copied itself, so it looks like an X: two identical halves held at a pinch.'
			],
			callout: {
				kind: 'concept',
				text: 'The two identical halves are sister chromatids; the pinch joining them is the centromere. Cell division is taught in full in Botany.'
			},
			changes: [
				'~ the cell divides: the threads coil into chromosomes',
				'+ how a karyotype is made'
			],
			metrics: { count: '?', pairs: '?', sex: '?' },
			scene: { entities: stopped() }
		},
		{
			short: 'Sort by size',
			chapter: 'explore',
			title: 'Cut them out and line them up',
			body: [
				'The chromosomes in the photo lie in a jumble. Sorted by size and by where the pinch sits, they fall into <b>23 pairs</b>: 46 in all.',
				'The two of a pair match in length, pinch position and the pattern of stained bands. This sorted picture is a <b>karyotype</b>. Pairs are numbered 1 to 22, roughly from largest to smallest; the last pair has letters instead.'
			],
			callout: {
				kind: 'tip',
				text: 'The numbering follows size only roughly: chromosome 21 is in fact a little smaller than 22. The names were fixed before that was measured.'
			},
			changes: ['− the dividing cell', '+ the karyotype: 23 pairs'],
			metrics: { count: 46, pairs: 23, sex: '?' },
			scene: { entities: sorted() }
		},
		{
			short: 'One from each parent',
			chapter: 'insight',
			title: 'Why they come in pairs',
			body: [
				'An egg carries 23 chromosomes, one of each kind. A sperm carries 23 as well. At fertilisation they join, and the first cell of a new person has <b>46: one of every pair from each parent</b>.',
				'That cell copies itself again and again, so nearly every cell in your body carries the same 46.'
			],
			callout: {
				kind: 'warn',
				text: 'The colours here mark mother and father. A real stained karyotype cannot show which chromosome came from whom; both look alike.'
			},
			changes: ['~ each pair: one red (from mother), one blue (from father)', '+ egg + sperm = 46'],
			metrics: { count: 46, pairs: 23, sex: '?' },
			scene: {
				entities: sorted(
					{
						sum: panel(560, 110, 215, ['egg: 23', 'sperm: 23', 'first cell: 46'], {
							title: 'Fertilisation',
							size: 16,
							highlight: 2
						})
					},
					{ parents: true }
				)
			}
		},
		{
			short: 'Autosomes and X, Y',
			chapter: 'derive',
			title: 'The odd pair out',
			body: [
				'Pairs 1 to 22 look alike in males and females. They are the <b>autosomes</b>. The 23rd pair, the <b>sex chromosomes</b>, differs: two X chromosomes in most females, one X and one small Y in most males.',
				'So the lab answers "boy or girl?" by looking at pair 23. A male karyotype is written <b>46,XY</b>, a female one 46,XX.'
			],
			changes: ['~ pair 23 becomes X and Y', '+ a box round the sex chromosomes'],
			metrics: { count: 46, pairs: 23, sex: 'XY' },
			scene: {
				entities: sorted(
					{
						sum: panel(
							560,
							110,
							215,
							['22 pairs: autosomes', '1 pair: sex chromosomes', 'XX or XY'],
							{
								title: 'Two kinds',
								size: 16,
								highlight: 1
							}
						)
					},
					{ parents: true, sex: 'XY', mark: ['sex'] }
				)
			}
		},
		{
			short: 'Genes and alleles',
			chapter: 'technique',
			title: 'Two copies of every gene',
			body: [
				'A chromosome is one very long DNA molecule carrying dozens to thousands of <b>genes</b>. Because chromosomes come in pairs, you carry two copies of each gene on the autosomes, at the same place on both.',
				'The two copies can be the same version or different versions. The versions are called <b>alleles</b>. One allele is <b>dominant</b> if one copy is enough for it to show; the other is <b>recessive</b> if it shows only when both copies are that version.'
			],
			callout: {
				kind: 'warn',
				text: 'Dominant does not mean common or stronger. It only means one copy is enough to show. Some dominant alleles are rare.'
			},
			changes: ['− the karyotype', '+ one homologous pair with two genes marked', '+ the words'],
			metrics: { count: 46, pairs: 23, sex: 'XY' },
			scene: { entities: genesOnPair() }
		},
		{
			short: 'Punnett square',
			chapter: 'technique',
			title: "Mendel's rules, in one picture",
			body: [
				"Mendel's rules are taught in Botany with peas. The one-line version: each parent passes on <b>one of its two alleles</b>, chosen by chance, and the child gets one from each.",
				'Take albinism, where the body makes little or no melanin pigment. Two parents with typical pigment can each carry one albinism allele (Aa). A <b>Punnett square</b> lists the eggs along the top and the sperm down the side. One square in four is aa.'
			],
			callout: {
				kind: 'warn',
				text: '"1 in 4" is a chance for each child, like a fresh toss each time. Having one child with albinism does not make the next three free of it.'
			},
			changes: [
				'− the chromosome pair',
				'+ a Punnett square for Aa × Aa, filling in',
				'~ aa shaded'
			],
			metrics: { count: 46, pairs: 23, sex: 'XY' },
			scene: { entities: cross(1) }
		},
		{
			short: 'How we know',
			chapter: 'prove',
			title: 'From 48 to 46, and the extra 21',
			body: [
				'For about thirty years textbooks said humans had 48 chromosomes. In 1956 Joe Hin Tjio and Albert Levan, with better ways to spread and stain cells, counted <b>46</b> again and again.',
				'Three years later Jérôme Lejeune and colleagues found that children with Down syndrome have <b>three copies of chromosome 21</b>: 47 in all. That is what the lab in the opening question sees.'
			],
			changes: ['~ the karyotype returns', '+ a third chromosome 21, boxed'],
			metrics: { count: 47, pairs: '22 + 1 trio', sex: 'XX' },
			scene: { entities: down() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Body cells carry <b>46 chromosomes in 23 pairs</b>; eggs and sperm carry 23, one of each pair.</li><li>A <b>karyotype</b> is a photo of the chromosomes of a dividing cell, sorted into pairs by size, pinch position and bands.</li><li>Pairs 1–22 are <b>autosomes</b>; the 23rd pair are the <b>sex chromosomes</b>, XX or XY.</li><li>Two copies of each gene: same alleles is <b>homozygous</b>, different is <b>heterozygous</b>; a <b>dominant</b> allele shows with one copy, a <b>recessive</b> one needs two.</li><li>Exam terms: chromosome, chromatid, centromere, karyotype, autosome, allele, Punnett square, trisomy.</li></ul>',
				'So what: this is the test behind many prenatal and cancer diagnoses, and the reason a geneticist asks about both sides of your family.'
			],
			callout: {
				kind: 'next',
				text: 'Next: if the father gives X or Y, who decides whether a baby is a boy or a girl?'
			},
			changes: ['~ a male karyotype as a revision card'],
			metrics: { count: 46, pairs: 23, sex: 'XY' },
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'number',
			question: 'How many autosomes does a normal human sperm cell carry?',
			answer: 22,
			explain:
				'A sperm carries 23 chromosomes, one of each pair: 22 autosomes and one sex chromosome (X or Y).'
		},
		{
			kind: 'choice',
			question:
				'A person has one allele for brown eyes and one for blue at the same gene. This person is…',
			choices: [
				{ text: 'homozygous, because both alleles are for eye colour' },
				{ text: 'heterozygous, because the two alleles are different', correct: true },
				{ text: 'a mutant, because blue is recessive' },
				{ text: 'impossible: one person can have only one allele' }
			],
			explain:
				'Heterozygous means the two copies of a gene are different alleles; homozygous means they are the same.'
		},
		{
			kind: 'choice',
			question:
				'Albinism is recessive. A parent with albinism (aa) and a parent who is not a carrier (AA) have a child. What is the chance the child has albinism?',
			choices: [
				{ text: '1 in 2' },
				{ text: '1 in 4' },
				{ text: 'Almost none: every child gets an A from the AA parent', correct: true }
			],
			explain:
				'Every child receives A from the AA parent and a from the other, so every child is Aa: a carrier with typical pigment.'
		},
		{
			kind: 'choice',
			question: 'A karyotype is usually made from cells that are…',
			choices: [
				{ text: 'resting, because the DNA is easiest to see then' },
				{ text: 'dead red blood cells, which are full of DNA' },
				{
					text: 'stopped partway through division, when chromosomes are coiled tight',
					correct: true
				},
				{ text: 'sperm or eggs only' }
			],
			explain:
				'Chromosomes are visible as separate bodies only while a cell divides; mature red blood cells have no nucleus at all.'
		}
	]
};

export default lesson;
