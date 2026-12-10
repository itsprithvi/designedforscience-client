import type { Entity, Tone } from '@dfs/engine';
import { chromosome } from '@dfs/kit-bio-2d';
import { circle, panel, polygon, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/botany/README.md, module 09, linkage-and-maps.
 * Facts (NCERT Class 12 "Principles of Inheritance and Variation"; Campbell
 * ch. 15; Griffiths): Bateson, Saunders and Punnett (report of 1905) crossed
 * sweet peas (Lathyrus odoratus) differing in flower colour (purple P / red
 * p) and pollen shape (long L / round l). F2: 4831 purple long, 390 purple
 * round, 393 red long, 1338 red round (6952); 9 : 3 : 3 : 1 would give about
 * 3911 : 1304 : 1304 : 435. Morgan coined "linkage" and "recombination".
 * Crossing over between non-sister chromatids makes recombinant chromatids.
 * Recombination frequency = recombinants / total × 100; 1% = 1 map unit =
 * 1 centimorgan (cM). Alfred Sturtevant, a student in Morgan's lab, made the
 * first genetic map (fruit fly X chromosome) in 1913. Recombination
 * frequency cannot exceed about 50%. Marker-assisted selection: e.g. the
 * flood-tolerance gene SUB1 was bred into the rice variety Swarna this way
 * (Swarna-Sub1, released in India in 2009).
 * The test-cross numbers in steps 5–7 are invented examples, labelled so.
 * Built from generic shapes: the four chromatids with swapped ends, the
 * crossover diagram, the map line and the seedling tray.
 */

type Entities = Record<string, Entity>;

// ── Step 1: Bateson and Punnett's numbers ───────────────────────────────────
function opening(): Entities {
	return {
		tab: table(
			90,
			70,
			[
				['F2 sweet peas', 'Expected (9 : 3 : 3 : 1)', 'Counted'],
				['purple, long pollen', '3911', '4831'],
				['purple, round pollen', '1304', '390'],
				['red, long pollen', '1304', '393'],
				['red, round pollen', '435', '1338']
			],
			{ colW: [230, 250, 140], rowH: 50, size: 16 }
		),
		q: text(400, 370, 'Far too many of the parents’ combinations. Why?', {
			size: 18,
			tone: 'unknown'
		}),
		src: text(400, 405, 'Bateson, Saunders and Punnett, 1905: 6952 plants', {
			size: 14,
			bold: false
		})
	};
}

// ── Step 2: genes on one chromosome ─────────────────────────────────────────
function linked(): Entities {
	return {
		pr: chromosome(220, 215, 'pair', {
			h: 240,
			genes: [
				{ at: 0.15, text: 'P' },
				{ at: 0.75, text: 'L' }
			],
			genes2: ['p', 'l'],
			bands: false,
			label: 'F1: PpLl, genes on one pair'
		}),
		a1: segment(330, 170, 460, 130, { tone: 'muted', width: 2, arrow: 'end' }),
		a2: segment(330, 260, 460, 300, { tone: 'muted', width: 2, arrow: 'end' }),
		g1: circle(520, 120, 34, { tone: 'error', filled: true }),
		g1T: text(520, 120, 'PL', { size: 20, tone: 'error' }),
		g2: circle(520, 310, 34, { tone: 'blue', filled: true }),
		g2T: text(520, 310, 'pl', { size: 20, tone: 'blue' }),
		n1: text(660, 120, 'mostly these', { size: 16 }),
		n2: text(660, 310, 'and these', { size: 16 })
	};
}

// ── Steps 3–4: crossing over ────────────────────────────────────────────────
/** One chromatid as two rectangles (top and bottom of the break point) with allele letters. */
function chromatid(id: string, x: number, top: Tone, bottom: Tone, a: string, b: string): Entities {
	return {
		[`${id}t`]: rect(x - 8, 60, 16, 150, { tone: top, fill: 0.5, width: 1.8 }),
		[`${id}b`]: rect(x - 8, 210, 16, 130, { tone: bottom, fill: 0.5, width: 1.8 }),
		[`${id}a`]: text(x, 45, a, { size: 18, tone: top }),
		[`${id}c`]: text(x, 360, b, { size: 18, tone: bottom })
	};
}
function crossing(after: boolean): Entities {
	const out: Entities = {
		...chromatid('k1', 120, 'error', 'error', 'P', 'L'),
		...chromatid('k2', 150, 'error', after ? 'blue' : 'error', 'P', after ? 'l' : 'L'),
		...chromatid('k3', 210, 'blue', after ? 'error' : 'blue', 'p', after ? 'L' : 'l'),
		...chromatid('k4', 240, 'blue', 'blue', 'p', 'l'),
		cen1: circle(135, 120, 7, { tone: 'ink', filled: true }),
		cen2: circle(225, 120, 7, { tone: 'ink', filled: true })
	};
	if (!after) {
		out.xl = polygon([150, 190, 210, 230], { tone: 'accent', width: 3, open: true });
		out.xr = polygon([210, 190, 150, 230], { tone: 'accent', width: 3, open: true });
		out.xT = text(330, 210, 'chiasma: inner chromatids break and rejoin', {
			size: 16,
			anchor: 'start',
			tone: 'accent'
		});
		out.yT = text(330, 250, 'one from each partner', { size: 15, anchor: 'start', bold: false });
	} else {
		const g: [string, string, string][] = [
			['PL', 'parental', 'ink'],
			['Pl', 'recombinant', 'accent'],
			['pL', 'recombinant', 'accent'],
			['pl', 'parental', 'ink']
		];
		g.forEach(([name, kind, tone], i) => {
			const y = 80 + i * 80;
			out[`g${i}`] = text(420, y, name, { size: 22 });
			out[`gk${i}`] = text(470, y, kind, { size: 17, anchor: 'start', tone: tone as Tone });
		});
		out.note = text(560, 400, 'the four gametes from this one cell', { size: 15, bold: false });
	}
	return out;
}

// ── Step 5: recombination frequency ─────────────────────────────────────────
function frequency(): Entities {
	return {
		par: rect(80, 120, 558, 60, { tone: 'muted', fill: 0.25, width: 2 }),
		rec: rect(638, 120, 42, 60, { tone: 'accent', fill: 0.6, width: 2 }),
		parT: text(359, 150, 'parental types: 930', { size: 17 }),
		recT: text(690, 95, 'recombinants: 70', { size: 16, tone: 'accent', anchor: 'end' }),
		ex: text(380, 215, 'an example test cross: 1000 offspring', { size: 15, bold: false }),
		info: panel(
			170,
			250,
			460,
			['recombination frequency = recombinants ÷ total × 100', '= 70 ÷ 1000 × 100 = 7%'],
			{
				title: 'Recombination frequency',
				size: 16,
				lineH: 36,
				highlight: 1
			}
		)
	};
}

// ── Step 6: distance and crossovers ─────────────────────────────────────────
function distance(): Entities {
	const out: Entities = {
		bar: rect(80, 160, 640, 30, { tone: 'error', fill: 0.35, width: 2 }),
		gA: segment(130, 152, 130, 198, { tone: 'ink', width: 4 }),
		gB: segment(190, 152, 190, 198, { tone: 'ink', width: 4 }),
		gC: segment(640, 152, 640, 198, { tone: 'ink', width: 4 }),
		tA: text(130, 135, 'A', { size: 20 }),
		tB: text(190, 135, 'B', { size: 20 }),
		tC: text(640, 135, 'C', { size: 20 }),
		cap: text(400, 260, 'dashed lines: where crossovers happened in different cells', {
			size: 15,
			bold: false
		}),
		ab: text(160, 330, 'A–B: close, rarely split', { size: 17, tone: 'result' }),
		ac: text(560, 330, 'A–C: far apart, often split', { size: 17, tone: 'accent' })
	};
	[260, 330, 410, 470, 540, 600, 165].forEach((x, i) => {
		out[`x${i}`] = segment(x, 145, x, 205, { tone: 'accent', width: 2, dashed: true });
	});
	return out;
}

// ── Step 7: a map ───────────────────────────────────────────────────────────
function geneMap(): Entities {
	const x = (cm: number) => 120 + cm * 30;
	return {
		line: segment(100, 160, 700, 160, { tone: 'error', width: 10 }),
		mA: segment(x(0), 140, x(0), 180, { tone: 'ink', width: 3 }),
		mB: segment(x(5), 140, x(5), 180, { tone: 'ink', width: 3 }),
		mC: segment(x(17), 140, x(17), 180, { tone: 'ink', width: 3 }),
		lA: text(x(0), 120, 'A', { size: 20 }),
		lB: text(x(5), 120, 'B', { size: 20 }),
		lC: text(x(17), 120, 'C', { size: 20 }),
		dAB: text(x(2.5), 205, '5 cM', { size: 16, tone: 'unknown' }),
		dBC: text(x(11), 205, '12 cM', { size: 16, tone: 'unknown' }),
		tab: table(
			220,
			250,
			[
				['Genes', 'Recombination'],
				['A and B', '5%'],
				['B and C', '12%'],
				['A and C', '17%']
			],
			{ colW: [170, 190], rowH: 38, size: 16 }
		),
		ex: text(400, 420, 'example data: only the order A – B – C fits all three', {
			size: 15,
			bold: false
		})
	};
}

// ── Step 8: breeders’ markers ───────────────────────────────────────────────
function markers(): Entities {
	const out: Entities = {
		bar: rect(80, 80, 360, 28, { tone: 'error', fill: 0.35, width: 2 }),
		mk: segment(220, 72, 220, 116, { tone: 'unknown', width: 4 }),
		gn: segment(250, 72, 250, 116, { tone: 'result', width: 4 }),
		mkT: text(200, 140, 'DNA marker', { size: 16, tone: 'unknown', anchor: 'end' }),
		gnT: text(270, 140, 'flood-tolerance gene', { size: 16, tone: 'result', anchor: 'start' }),
		info: panel(
			480,
			60,
			290,
			[
				'Marker sits very close',
				'to the gene: they are',
				'almost always inherited',
				'together. Test a leaf',
				'snip, keep the seedlings',
				'that carry the marker.'
			],
			{
				title: 'Marker-assisted selection',
				size: 15,
				lineH: 30
			}
		),
		tray: rect(70, 290, 400, 90, { tone: 'accent', fill: 0.15, width: 2 }),
		trayT: text(270, 410, 'seedlings tested weeks before they flower', { size: 15, bold: false })
	};
	[0, 1, 2, 3, 4, 5].forEach((i) => {
		const x = 110 + i * 64;
		const keep = [0, 2, 3, 5].includes(i);
		out[`s${i}`] = segment(x, 290, x, 230, { tone: 'result', width: 3 });
		out[`lf${i}`] = polygon([x, 245, x + 14, 232, x + 4, 250], {
			tone: 'result',
			fill: 0.5,
			width: 1.4
		});
		out[`m${i}`] = text(x, 205, keep ? '✓' : '×', { size: 20, tone: keep ? 'result' : 'error' });
	});
	return out;
}

const lesson: LessonInput = {
	id: 'linkage-and-maps',
	title: 'Linked genes and gene maps',
	summary:
		'Two genes in sweet peas refused to give 9 : 3 : 3 : 1. Find out why genes on the same chromosome travel together, how crossing over splits them, and how counting those splits gave the first map of genes.',
	level: 'intermediate',
	minutes: 9,
	version: 1,
	requires: ['chromosomes-carry-genes'],
	metrics: [{ key: 'rf', label: 'Recombination frequency' }],
	goals: [
		{ text: 'Explain why linked genes break the 9 : 3 : 3 : 1 rule', step: 2 },
		{ text: 'Describe how crossing over makes recombinants', step: 4 },
		{ text: 'Calculate a recombination frequency', step: 5 },
		{ text: 'Use recombination frequencies to order genes on a map', step: 7 },
		{ text: 'Describe how breeders use linked DNA markers', step: 8 }
	],
	steps: [
		{
			short: 'Sweet pea surprise',
			chapter: 'problem',
			title: 'Numbers that don’t fit',
			body: [
				'In 1905 William Bateson, Edith Saunders and Reginald Punnett crossed sweet peas ($\\textit{Lathyrus odoratus}$) for two genes: flower colour (purple or red) and pollen shape (long or round). They expected Mendel’s 9 : 3 : 3 : 1 in the F2.',
				'Instead, far too many plants were like the original parents, purple with long pollen or red with round pollen, and far too few were mixtures. <b>Why?</b>'
			],
			changes: ['+ table: expected and counted F2 sweet peas'],
			metrics: { rf: '?' },
			scene: { entities: opening() }
		},
		{
			short: 'Travelling together',
			chapter: 'insight',
			title: 'Genes on the same chromosome',
			body: [
				'The answer: the two genes sit on the <b>same chromosome</b>. One chromosome of the pair carries P and L, the other p and l. Whole chromosomes go into gametes, so P and L usually go in together, and so do p and l.',
				'Genes that are inherited together like this are <b>linked</b>; Morgan named it <b>linkage</b>. Independent assortment does not apply to them.'
			],
			changes: ['− table', '+ an F1 pair with both genes on it', '+ the two common gametes'],
			metrics: { rf: '?' },
			scene: { entities: linked() }
		},
		{
			short: 'Crossing over',
			chapter: 'explore',
			title: 'But sometimes they split',
			body: [
				'Yet the sweet peas had some mixtures too. Remember prophase I of meiosis: partner chromosomes pair up and <b>cross over</b>, swapping matching pieces.',
				'Here a chromatid of each partner breaks between the two genes and the pieces rejoin the other way.'
			],
			changes: ['− gametes', '+ four chromatids of a paired homologue, crossing between P and L'],
			metrics: { rf: '?' },
			scene: { entities: crossing(false) }
		},
		{
			short: 'Recombinants',
			chapter: 'explore',
			title: 'New combinations',
			body: [
				'After the swap, two chromatids still carry the parents’ combinations, PL and pl: <b>parental types</b>. The other two carry new ones, Pl and pL: <b>recombinants</b>. Making new combinations is called <b>recombination</b>.',
				'A crossover happens between two particular genes in only some cells, so recombinants are the minority.'
			],
			changes: [
				'~ the inner chromatids swap ends',
				'+ the four gametes: two parental, two recombinant'
			],
			metrics: { rf: 'some' },
			scene: { entities: crossing(true) }
		},
		{
			short: 'Count the recombinants',
			chapter: 'derive',
			title: 'Recombination frequency',
			body: [
				'To measure linkage, do a test cross (with the double recessive) and count. Say that of 1000 offspring, 70 are recombinants.',
				'The <b>recombination frequency</b> is recombinants ÷ total × 100 = <b>7%</b>. Genes on different chromosomes give 50%, because then half the offspring are new combinations.'
			],
			changes: ['− chromatids', '+ bar: 930 parental, 70 recombinant', '+ the calculation'],
			metrics: { rf: '7%' },
			scene: { entities: frequency() }
		},
		{
			short: 'Farther = more often',
			chapter: 'insight',
			title: 'Distance decides',
			body: [
				'Crossovers can happen at many points along a chromosome. Two genes far apart have lots of places between them where a crossover can fall, so they are split often. Two genes close together are rarely split.',
				'So the recombination frequency works as a <b>measure of distance</b> between genes on a chromosome.'
			],
			changes: [
				'− bar',
				'+ a chromosome with genes A, B (close) and C (far)',
				'+ crossover points in different cells'
			],
			metrics: { rf: 'tracks distance' },
			scene: { entities: distance() }
		},
		{
			short: 'The first map',
			chapter: 'technique',
			title: 'Drawing a gene map',
			body: [
				'In 1913 <b>Alfred Sturtevant</b>, a student in Morgan’s fly lab, used this idea to draw the first <b>gene map</b>, of genes on the fruit fly’s X chromosome. A recombination frequency of 1% is <b>1 map unit</b>, now called a <b>centimorgan</b> (cM).',
				'With three genes, the distances must add up. If A–B is 5%, B–C 12% and A–C 17%, B must lie between A and C.'
			],
			callout: {
				kind: 'tip',
				text: 'A recombination frequency never goes above about 50%. Genes very far apart on one chromosome look as if they assort independently; they are mapped through genes in between.'
			},
			changes: [
				'− chromosome',
				'+ a map line: A, B, C at 0, 5 and 17 cM',
				'+ table of example frequencies'
			],
			metrics: { rf: '1% = 1 cM' },
			scene: { entities: geneMap() }
		},
		{
			short: 'Markers for breeders',
			chapter: 'insight',
			title: 'Linkage in the field',
			body: [
				'Plant breeders use linkage every day. A <b>DNA marker</b> is a short, easily tested stretch of DNA. If it lies very close to a useful gene, the two are almost always inherited together.',
				'So breeders test a leaf snip from each seedling and keep only those with the marker, long before the plants flower or meet a flood. Flood-tolerant rice for India, Swarna-Sub1, was bred this way. This is <b>marker-assisted selection</b>.'
			],
			changes: ['− map', '+ a marker next to a flood-tolerance gene', '+ seedlings with ✓ and ×'],
			metrics: { rf: 'marker close: under 1%' },
			scene: { entities: markers() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Genes on the same chromosome are <b>linked</b>: they tend to be inherited together, so they break 9 : 3 : 3 : 1 (Bateson and Punnett’s sweet peas).</li><li><b>Crossing over</b> in prophase I makes <b>recombinants</b> alongside <b>parental types</b>.</li><li><b>Recombination frequency</b> = recombinants ÷ total × 100; it is at most about 50%.</li><li>Farther apart = more recombination. 1% = <b>1 map unit</b> = 1 <b>centimorgan</b>; <b>Sturtevant</b> drew the first gene map in 1913.</li><li>Breeders use linked <b>DNA markers</b> to choose seedlings early.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: changes to genes and chromosomes themselves, and why bread wheat has six sets of chromosomes.'
			},
			changes: ['+ the crossover and its four gametes'],
			metrics: { rf: 'distance' },
			scene: { entities: crossing(true) }
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'In a test cross, 400 offspring include 36 recombinants. What is the recombination frequency?',
			answer: 9,
			unit: '%',
			explain: '$36 \\div 400 \\times 100 = 9\\%$.'
		},
		{
			kind: 'choice',
			question: 'Genes X and Y show 2% recombination; X and Z show 30%. Which is true?',
			choices: [
				{ text: 'Y is much closer to X than Z is', correct: true },
				{ text: 'Z is closer to X than Y is' },
				{ text: 'X, Y and Z must be on different chromosomes' },
				{ text: 'Y and Z are the same gene' }
			],
			explain:
				'Lower recombination means fewer crossovers between the genes, so they are closer together.'
		},
		{
			kind: 'choice',
			question: 'Why did Bateson and Punnett see too many parental-type sweet peas?',
			choices: [
				{ text: 'The two genes were on different chromosomes' },
				{
					text: 'The two genes were on the same chromosome and mostly inherited together',
					correct: true
				},
				{ text: 'Sweet peas cannot cross over' },
				{ text: 'They counted too few plants' }
			],
			explain: 'Linked genes go into gametes together unless a crossover falls between them.'
		},
		{
			kind: 'choice',
			question: 'Where do recombinant chromatids come from?',
			choices: [
				{
					text: 'Crossing over between non-sister chromatids of paired homologous chromosomes in prophase I',
					correct: true
				},
				{ text: 'Sister chromatids separating in mitosis' },
				{ text: 'DNA copying in S phase' }
			],
			explain:
				'Crossing over swaps pieces between partner chromosomes, making new combinations of alleles.'
		}
	]
};

export default lesson;
