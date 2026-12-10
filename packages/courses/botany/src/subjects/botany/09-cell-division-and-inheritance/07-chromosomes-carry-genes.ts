import type { Entity } from '@dfs/engine';
import { animal, chromosome } from '@dfs/kit-bio-2d';
import { panel, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/botany/README.md, module 09, chromosomes-carry-genes.
 * Facts (NCERT Class 12 "Principles of Inheritance and Variation"; Campbell
 * ch. 15): Mendel's work (1866) came before chromosomes were described
 * (Flemming's mitosis drawings, 1879–1882; the word "chromosome", 1888). In
 * 1902–1903 Walter Sutton (grasshopper cells) and Theodor Boveri (sea
 * urchin embryos) noted that chromosomes in meiosis behave like Mendel's
 * factors: the chromosomal theory of inheritance. Segregation = homologues
 * parting at anaphase I; independent assortment = independent orientation of
 * pairs at metaphase I. Thomas Hunt Morgan's work on the fruit fly
 * (Drosophila melanogaster) from 1910 (white-eyed male, a gene on the X
 * chromosome) gave experimental proof; Nobel Prize 1933. 2n: pea 14, onion
 * 16, maize 20, rice 24, bread wheat 42, human 46.
 * Built from generic shapes: the parallels table, the two metaphase I
 * arrangements and the gene bands on a long chromosome.
 */

type Entities = Record<string, Entity>;

// ── Step 1 ──────────────────────────────────────────────────────────────────
function opening(): Entities {
	return {
		info: panel(
			60,
			90,
			320,
			[
				'Come in pairs, one per parent',
				'Separate when gametes form',
				'Different factors sort',
				'independently'
			],
			{
				title: 'Mendel’s factors (1866)',
				size: 16,
				lineH: 36
			}
		),
		pr: chromosome(600, 220, 'duplicatedPair', { h: 170, label: 'a homologous pair' }),
		eq: text(470, 220, '= ?', { size: 34, tone: 'unknown' })
	};
}

// ── Step 2: the parallels ───────────────────────────────────────────────────
function parallels(): Entities {
	return {
		tab: table(
			60,
			70,
			[
				['Mendel’s factors (genes)', 'Chromosomes in meiosis'],
				['two of each in a plant', 'two of each (homologous pairs)'],
				['one from each parent', 'one of each pair from each parent'],
				['separate into gametes', 'pairs part at anaphase I'],
				['one per gamete', 'one of each pair per gamete'],
				['sort independently', 'pairs line up independently']
			],
			{ colW: [320, 360], rowH: 50, size: 16 }
		),
		who: text(400, 400, 'Sutton and Boveri, 1902–1903', { size: 17, tone: 'unknown' })
	};
}

// ── Steps 3–4: segregation ──────────────────────────────────────────────────
function segregation(apart: boolean): Entities {
	const out: Entities = {
		m: chromosome(apart ? 160 : 330, 200, 'duplicated', {
			h: 150,
			tone: 'error',
			genes: [{ at: 0.2, text: 'T' }]
		}),
		f: chromosome(apart ? 640 : 470, 200, 'duplicated', {
			h: 150,
			tone: 'blue',
			genes: [{ at: 0.2, text: 't' }]
		})
	};
	if (!apart) {
		out.eq = segment(400, 90, 400, 320, { tone: 'muted', width: 1.5, dashed: true });
		out.eqT = text(400, 345, 'metaphase I: the pair on the equator', { size: 16 });
	} else {
		out.ar1 = segment(330, 200, 230, 200, { tone: 'muted', width: 2.5, arrow: 'end' });
		out.ar2 = segment(470, 200, 570, 200, { tone: 'muted', width: 2.5, arrow: 'end' });
		out.gT = text(160, 345, 'gametes with T', { size: 17, tone: 'error' });
		out.gt = text(640, 345, 'gametes with t', { size: 17, tone: 'blue' });
		out.mid = text(400, 260, 'anaphase I', { size: 16 });
		out.law = text(400, 400, 'the law of segregation, seen in the cell', {
			size: 17,
			tone: 'unknown'
		});
	}
	return out;
}

// ── Step 5: independent assortment ──────────────────────────────────────────
function arrangement(id: string, cx: number, swap: boolean): Entities {
	const R = (x: number, tone: 'error' | 'blue', a: string) =>
		chromosome(x, 150, 'duplicated', { h: 110, tone, genes: [{ at: 0.2, text: a }], bands: false });
	const Y = (x: number, tone: 'error' | 'blue', a: string) =>
		chromosome(x, 290, 'duplicated', { h: 70, tone, genes: [{ at: 0.3, text: a }], bands: false });
	return {
		[`${id}box`]: rect(cx - 170, 50, 340, 330, { tone: 'muted', fill: 0.02, width: 1.5 }),
		[`${id}eq`]: segment(cx, 70, cx, 350, { tone: 'muted', width: 1.2, dashed: true }),
		[`${id}r1`]: R(cx - 65, 'error', 'R'),
		[`${id}r2`]: R(cx + 65, 'blue', 'r'),
		[`${id}y1`]: Y(cx - 65, swap ? 'blue' : 'error', swap ? 'y' : 'Y'),
		[`${id}y2`]: Y(cx + 65, swap ? 'error' : 'blue', swap ? 'Y' : 'y'),
		[`${id}g`]: text(cx, 405, swap ? 'gametes: Ry and rY' : 'gametes: RY and ry', {
			size: 17,
			tone: 'unknown'
		})
	};
}
function assortment(): Entities {
	return {
		...arrangement('a', 210, false),
		...arrangement('b', 590, true),
		or: text(400, 215, 'or', { size: 20 })
	};
}

// ── Step 6: Morgan's flies ──────────────────────────────────────────────────
function morgan(): Entities {
	return {
		fly: animal(200, 200, 'insect', { label: 'fruit fly (drawn simply)' }),
		info: panel(
			410,
			90,
			360,
			[
				'Breeds in about two weeks',
				'Hundreds of offspring per pair',
				'Only 4 pairs of chromosomes',
				'1910: a white-eyed male',
				'Eye colour followed one chromosome'
			],
			{
				title: 'Morgan’s fruit flies',
				size: 16,
				lineH: 34,
				highlight: 4
			}
		)
	};
}

// ── Step 7: chromosome numbers ──────────────────────────────────────────────
function numbers(): Entities {
	const rows: [string, number][] = [
		['garden pea', 14],
		['onion', 16],
		['maize', 20],
		['rice', 24],
		['bread wheat', 42]
	];
	const out: Entities = { base: segment(250, 60, 250, 380, { tone: 'ink', width: 2 }) };
	rows.forEach(([name, n], i) => {
		const y = 80 + i * 62;
		out[`b${i}`] = rect(250, y, n * 11, 40, { tone: 'result', fill: 0.45, width: 2 });
		out[`n${i}`] = text(240, y + 20, name, { size: 17, anchor: 'end' });
		out[`v${i}`] = text(262 + n * 11, y + 20, `2n = ${n}`, { size: 16, anchor: 'start' });
	});
	out.h = text(400, 415, 'for comparison, a human body cell has 46 (Zoology)', {
		size: 15,
		bold: false
	});
	return out;
}

// ── Step 8: many genes on one chromosome ────────────────────────────────────
function manyGenes(): Entities {
	return {
		c: chromosome(220, 225, 'single', {
			h: 330,
			tone: 'error',
			genes: 'ABCDEFGH'.split('').map((g, i) => ({ at: 0.08 + i * 0.12, text: g }))
		}),
		info: panel(
			370,
			110,
			380,
			[
				'Pea: 7 pairs of chromosomes',
				'but tens of thousands of genes',
				'So most genes share a',
				'chromosome with many others',
				'Do they still sort independently?'
			],
			{
				title: 'A puzzle',
				size: 16,
				lineH: 34,
				highlight: 4
			}
		)
	};
}

const lesson: LessonInput = {
	id: 'chromosomes-carry-genes',
	title: 'Genes live on chromosomes',
	summary:
		'Mendel never saw a chromosome. Soon after his rules were rediscovered, two biologists noticed that chromosomes in meiosis behave exactly like his factors. See how meiosis explains each of his laws.',
	level: 'intermediate',
	minutes: 8,
	version: 1,
	requires: ['beyond-dominance', 'meiosis'],
	metrics: [{ key: 'law', label: 'Mendel’s law' }],
	goals: [
		{ text: 'State the chromosomal theory of inheritance', step: 2 },
		{ text: 'Link segregation to anaphase I', step: 4 },
		{ text: 'Link independent assortment to metaphase I', step: 5 },
		{ text: 'Recall chromosome numbers of common crops', step: 7 }
	],
	steps: [
		{
			short: 'Factors = ?',
			chapter: 'problem',
			title: 'Where are Mendel’s factors?',
			body: [
				'Mendel worked out how his “factors” behave without ever seeing one. When he published in 1866, chromosomes had not yet been named or studied.',
				'By 1900, when his work was rediscovered, microscopes had shown chromosomes dividing in mitosis and halving in meiosis. Could the factors be carried on them?'
			],
			changes: ['+ panel: what Mendel’s factors do', '+ a homologous pair with a question'],
			metrics: { law: '?' },
			scene: { entities: opening() }
		},
		{
			short: 'Point by point',
			chapter: 'insight',
			title: 'They behave the same way',
			body: [
				'In 1902–1903 <b>Walter Sutton</b>, studying grasshopper cells, and <b>Theodor Boveri</b>, studying sea urchin embryos, set the two side by side. Point by point, chromosomes in meiosis do exactly what Mendel’s factors do.',
				'They proposed that genes are carried on chromosomes. This is the <b>chromosomal theory of inheritance</b>.'
			],
			changes: ['− pair', '+ table: factors and chromosomes, side by side'],
			metrics: { law: 'chromosomal theory' },
			scene: { entities: parallels() }
		},
		{
			short: 'A pair at metaphase I',
			chapter: 'explore',
			title: 'Follow one pair',
			body: [
				'Take a Tt pea plant. T sits on one chromosome of a pair (from one parent), t at the same place on the other.',
				'In meiosis the pair lines up together on the equator at metaphase I, one chromosome on each side.'
			],
			changes: ['− table', '+ one pair, T and t, on the equator'],
			metrics: { law: 'segregation' },
			scene: { entities: segregation(false) }
		},
		{
			short: 'Segregation',
			chapter: 'derive',
			title: 'Segregation is anaphase I',
			body: [
				'At anaphase I the two chromosomes of the pair are pulled to opposite poles. One cell receives T, the other t.',
				'That is Mendel’s <b>law of segregation</b>, happening in the cell: each gamete gets one allele of each gene, and half the gametes get each one.'
			],
			changes: ['~ the two chromosomes pulled apart'],
			metrics: { law: 'segregation' },
			scene: { entities: segregation(true) }
		},
		{
			short: 'Independent assortment',
			chapter: 'derive',
			title: 'Independent assortment is metaphase I',
			body: [
				'Now take an RrYy plant, with the two genes on different pairs. At metaphase I each pair lines up either way round, independently of the other.',
				'One arrangement sends R with Y and r with y; the other sends R with y and r with Y. Both are equally likely, so the four gametes are equally common: Mendel’s <b>law of independent assortment</b>.'
			],
			callout: {
				kind: 'warn',
				text: 'This works only for genes on different chromosome pairs, or far apart on the same one. The next lesson shows what happens to genes close together.'
			},
			changes: ['− one pair', '+ two pairs in two equally likely arrangements'],
			metrics: { law: 'independent assortment' },
			scene: { entities: assortment() }
		},
		{
			short: 'Morgan’s proof',
			chapter: 'prove',
			title: 'How do we know? Morgan’s flies',
			body: [
				'A neat match is not yet proof. <b>Thomas Hunt Morgan</b> bred fruit flies ($\\textit{Drosophila melanogaster}$) in his New York laboratory. They breed fast and have only four pairs of chromosomes.',
				'In 1910 he found a white-eyed male and followed the eye-colour gene for generations. Its inheritance tracked one particular chromosome, the X. A gene had been tied to a chromosome by experiment; Morgan received the Nobel Prize in 1933.'
			],
			changes: ['− chromosomes', '+ a fruit fly and the facts of Morgan’s work'],
			metrics: { law: 'proved' },
			scene: { entities: morgan() }
		},
		{
			short: 'How many chromosomes',
			chapter: 'explore',
			title: 'Chromosome numbers',
			body: [
				'Each species has its own number of chromosomes in its body cells. A garden pea has 14, onion 16, maize 20, rice 24 and bread wheat 42.',
				'The number says nothing about how complex a plant is. Bread wheat has many chromosomes for a reason you will meet at the end of this module.'
			],
			changes: ['− fly', '+ bar chart: 2n for five crops'],
			metrics: { law: '—' },
			scene: { entities: numbers() }
		},
		{
			short: 'Genes share a chromosome',
			chapter: 'insight',
			title: 'Many genes share a chromosome',
			body: [
				'A pea has only 7 pairs of chromosomes but tens of thousands of genes. So each chromosome carries a long row of genes, one after another.',
				'Genes on the same chromosome travel into the gamete together, unless something breaks them apart. Should they still assort independently?'
			],
			changes: ['− chart', '+ one chromosome carrying many genes'],
			metrics: { law: '?' },
			scene: { entities: manyGenes() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Chromosomal theory of inheritance</b> (<b>Sutton</b> and <b>Boveri</b>, 1902–1903): genes are carried on chromosomes.</li><li><b>Segregation</b> = the two chromosomes of a pair parting at <b>anaphase I</b>.</li><li><b>Independent assortment</b> = pairs lining up independently at <b>metaphase I</b> (genes on different pairs).</li><li><b>Morgan</b>’s fruit flies (a white-eyed male, 1910) tied a gene to the X chromosome by experiment.</li><li>2n: pea 14, onion 16, maize 20, rice 24, bread wheat 42. Each chromosome carries many genes.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: genes on the same chromosome, crossing over, and how it was used to draw the first gene map.'
			},
			changes: ['+ the two arrangements at metaphase I'],
			metrics: { law: 'both' },
			scene: { entities: assortment() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Which event in meiosis explains Mendel’s law of segregation?',
			choices: [
				{ text: 'Copying of DNA before meiosis' },
				{ text: 'Homologous chromosomes moving to opposite poles in anaphase I', correct: true },
				{ text: 'The cell plate forming in telophase' },
				{ text: 'Chromosomes uncoiling after division' }
			],
			explain:
				'The two alleles sit on the two chromosomes of a pair, which go to different cells at anaphase I.'
		},
		{
			kind: 'choice',
			question: 'Two genes are on different chromosome pairs. Why do they assort independently?',
			choices: [
				{
					text: 'Each pair lines up on the equator either way round, independently of other pairs',
					correct: true
				},
				{ text: 'Crossing over always separates them' },
				{ text: 'They are on the same chromosome' }
			],
			explain:
				'The random orientation of each pair at metaphase I makes every combination of the two genes equally likely.'
		},
		{
			kind: 'choice',
			question: 'Rice has 2n = 24. How many homologous pairs is that?',
			choices: [{ text: '6' }, { text: '12', correct: true }, { text: '24' }, { text: '48' }],
			explain: 'Diploid cells have two of each chromosome, so 24 chromosomes make 12 pairs.'
		}
	]
};

export default lesson;
