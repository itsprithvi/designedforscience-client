import type { Entity, Tone } from '@dfs/engine';
import { cellDivision, chromosome, lifeCycle } from '@dfs/kit-bio-2d';
import { circle, panel, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/botany/README.md, module 09, meiosis.
 * Facts (NCERT Class 11 "Cell Cycle and Cell Division", Class 12 "Sexual
 * Reproduction in Flowering Plants"; Campbell ch. 13; Raven): one round of
 * DNA copying, two divisions. Prophase I: homologous chromosomes pair
 * (synapsis, zygotene), non-sister chromatids exchange segments (crossing
 * over, pachytene), the crossover points show as chiasmata (diplotene).
 * Metaphase I: pairs (bivalents) on the equator, each pair's orientation is
 * independent of the others. Anaphase I: homologues part, sister chromatids
 * stay joined (the reduction division). No DNA copying between the two
 * divisions. Meiosis II separates sister chromatids, like mitosis. Result:
 * four haploid cells. Pea 2n = 14, n = 7, 2^7 = 128. In flowering plants
 * meiosis in the anther makes microspores, which become pollen grains; in
 * the ovule a megaspore mother cell makes four megaspores, usually only one
 * survives and grows by mitosis into the embryo sac (most flowering plants).
 * Built from generic shapes: the doubling picture, the small cells of the
 * overview and gamete combinations, and the anther/ovule flow labels.
 */

type Entities = Record<string, Entity>;

const PLANT = { hide: ['centrioles'] };

/** A small round cell with chromosomes drawn as short bars (two bars = a duplicated chromosome). */
function miniCell(
	id: string,
	cx: number,
	cy: number,
	r: number,
	chroms: { tone: Tone; len: number; dup: boolean }[]
): Entities {
	const out: Entities = { [`${id}m`]: circle(cx, cy, r, { tone: 'teal', filled: true }) };
	const gap = (2 * r) / (chroms.length + 1);
	chroms.forEach((c, i) => {
		const x = cx - r + gap * (i + 1);
		const offs = c.dup ? [-3, 3] : [0];
		offs.forEach((o, k) => {
			out[`${id}c${i}${k}`] = segment(x + o, cy - c.len / 2, x + o, cy + c.len / 2, {
				tone: c.tone,
				width: 5
			});
		});
	});
	return out;
}

// ── Step 1: what if nothing halved? ─────────────────────────────────────────
function doubling(): Entities {
	const out: Entities = {};
	const node = (
		id: string,
		x: number,
		y: number,
		n: string,
		who: string,
		tone: Tone = 'unknown'
	) => {
		out[id] = circle(x, y, 34, { tone, filled: true });
		out[`${id}n`] = text(x, y, n, { size: 20, tone });
		out[`${id}w`] = text(x, y + 52, who, { size: 15, bold: false });
	};
	node('p1', 110, 110, '14', 'pollen', 'blue');
	node('e1', 260, 110, '14', 'egg', 'error');
	node('s1', 450, 110, '28', 'seedling');
	node('p2', 110, 290, '28', 'pollen', 'blue');
	node('e2', 260, 290, '28', 'egg', 'error');
	node('s2', 450, 290, '56', 'next seedling');
	out.plus1 = text(185, 110, '+', { size: 26 });
	out.plus2 = text(185, 290, '+', { size: 26 });
	out.ar1 = segment(305, 110, 405, 110, { tone: 'muted', width: 2.5, arrow: 'end' });
	out.ar2 = segment(305, 290, 405, 290, { tone: 'muted', width: 2.5, arrow: 'end' });
	out.down = segment(450, 170, 300, 245, { tone: 'muted', width: 1.5, dashed: true, arrow: 'end' });
	out.info = panel(
		540,
		80,
		230,
		[
			'A pea body cell: 14',
			'If pollen and egg',
			'each kept all 14…',
			'Pollen and egg',
			'must carry only ?'
		],
		{
			title: 'Something must halve',
			size: 15,
			lineH: 32,
			highlight: 4
		}
	);
	out.real = text(
		400,
		410,
		'This never happens: the number stays 14, generation after generation',
		{ size: 15, bold: false }
	);
	return out;
}

// ── Step 2: homologous pairs ────────────────────────────────────────────────
function homologues(): Entities {
	return {
		pr: chromosome(250, 200, 'pair', {
			h: 200,
			genes: [
				{ at: 0.15, text: 'T' },
				{ at: 0.7, text: 'r' }
			],
			genes2: ['t', 'r'],
			labels: ['pair']
		}),
		mum: text(160, 60, 'from the egg', { size: 16, tone: 'error' }),
		dad: text(340, 60, 'from the pollen', { size: 16, tone: 'blue' }),
		info: panel(
			470,
			90,
			300,
			[
				'Same length and shape',
				'Same genes in the same places',
				'Versions of a gene may differ',
				'Pea: 7 pairs, 14 in all'
			],
			{
				title: 'A homologous pair',
				size: 15,
				lineH: 32
			}
		)
	};
}

// ── Step 3: overview ────────────────────────────────────────────────────────
const L = 34;
const S = 20;
function overview(): Entities {
	const out: Entities = {
		...miniCell('a', 110, 225, 58, [
			{ tone: 'error', len: L, dup: true },
			{ tone: 'blue', len: L, dup: true },
			{ tone: 'error', len: S, dup: true },
			{ tone: 'blue', len: S, dup: true }
		]),
		...miniCell('b', 340, 130, 44, [
			{ tone: 'error', len: L, dup: true },
			{ tone: 'blue', len: S, dup: true }
		]),
		...miniCell('c', 340, 320, 44, [
			{ tone: 'blue', len: L, dup: true },
			{ tone: 'error', len: S, dup: true }
		]),
		...miniCell('d', 600, 70, 32, [
			{ tone: 'error', len: L, dup: false },
			{ tone: 'blue', len: S, dup: false }
		]),
		...miniCell('e', 600, 175, 32, [
			{ tone: 'error', len: L, dup: false },
			{ tone: 'blue', len: S, dup: false }
		]),
		...miniCell('f', 600, 275, 32, [
			{ tone: 'blue', len: L, dup: false },
			{ tone: 'error', len: S, dup: false }
		]),
		...miniCell('g', 600, 380, 32, [
			{ tone: 'blue', len: L, dup: false },
			{ tone: 'error', len: S, dup: false }
		]),
		a1: segment(172, 205, 290, 145, { tone: 'muted', width: 2, arrow: 'end' }),
		a2: segment(172, 245, 290, 305, { tone: 'muted', width: 2, arrow: 'end' }),
		b1: segment(388, 120, 562, 75, { tone: 'muted', width: 2, arrow: 'end' }),
		b2: segment(388, 140, 562, 170, { tone: 'muted', width: 2, arrow: 'end' }),
		c1: segment(388, 310, 562, 280, { tone: 'muted', width: 2, arrow: 'end' }),
		c2: segment(388, 330, 562, 375, { tone: 'muted', width: 2, arrow: 'end' }),
		m1: text(225, 225, 'meiosis I', { size: 16, tone: 'accent' }),
		m2: text(470, 225, 'meiosis II', { size: 16, tone: 'accent' }),
		ta: text(110, 310, '2n = 4, copied', { size: 15, bold: false }),
		tb: text(340, 225, 'n = 2', { size: 15, bold: false }),
		td: text(700, 225, '4 cells, n = 2', { size: 15, bold: false })
	};
	return out;
}

// ── Steps 4–6: meiosis I ────────────────────────────────────────────────────
function meiosis1(t: number): Entities {
	return {
		cd: cellDivision(400, 240, 'interphase', {
			...PLANT,
			process: 'meiosis1',
			crossover: true,
			t,
			labels: true
		}),
		note: text(400, 425, 'simplified: 2 pairs shown (a pea cell has 7)', {
			size: 14,
			bold: false,
			tone: 'muted'
		})
	};
}

// ── Step 7: meiosis II in both cells ────────────────────────────────────────
function meiosis2(t: number): Entities {
	return {
		l: cellDivision(210, 230, 'interphase', { ...PLANT, process: 'meiosis2', t, s: 0.75 }),
		r: cellDivision(590, 230, 'interphase', {
			...PLANT,
			process: 'meiosis2',
			t,
			s: 0.75,
			tones: ['blue', 'error']
		}),
		note: text(
			400,
			410,
			'two cells from meiosis I, each dividing again (crossover colours left out)',
			{ size: 14, bold: false, tone: 'muted' }
		)
	};
}

// ── Step 8: many kinds of gamete ────────────────────────────────────────────
function variety(): Entities {
	const combos: [Tone, Tone][] = [
		['error', 'error'],
		['error', 'blue'],
		['blue', 'error'],
		['blue', 'blue']
	];
	const out: Entities = {};
	combos.forEach(([a, b], i) => {
		Object.assign(
			out,
			miniCell(`g${i}`, 90 + i * 110, 120, 38, [
				{ tone: a, len: L, dup: false },
				{ tone: b, len: S, dup: false }
			])
		);
	});
	out.gT = text(255, 190, '2 pairs: 2 × 2 = 4 kinds of gamete', { size: 16 });
	out.tab = table(
		70,
		235,
		[
			['Pairs (n)', 'Kinds of gamete', 'Example'],
			['2', '2 × 2 = 4', 'the drawing'],
			['7', '2⁷ = 128', 'pea'],
			['10', '2¹⁰ = 1024', 'maize']
		],
		{ colW: [120, 170, 140], rowH: 40, size: 15 }
	);
	out.info = panel(
		540,
		90,
		240,
		[
			'Each pair lines up',
			'either way round,',
			'independently of',
			'the others',
			'Crossing over adds',
			'far more variety'
		],
		{
			title: 'Why so many',
			size: 15,
			lineH: 30
		}
	);
	return out;
}

// ── Step 9: in plants, meiosis makes spores ─────────────────────────────────
function spores(): Entities {
	return {
		an: lifeCycle(400, 130, ['mother cell, 2n', '4 microspores, n', 'pollen grain'], {
			layout: 'row',
			rx: 270,
			closed: false
		}),
		ov: lifeCycle(400, 310, ['mother cell, 2n', '1 of 4 megaspores, n', 'embryo sac'], {
			layout: 'row',
			rx: 270,
			closed: false
		}),
		aT: text(400, 55, 'In the anther', { size: 17, tone: 'given' }),
		oT: text(400, 235, 'In the ovule', { size: 17, tone: 'unknown' }),
		m1: text(265, 100, 'meiosis', { size: 15, tone: 'accent' }),
		m2: text(535, 100, 'mitosis', { size: 15, tone: 'accent' }),
		m3: text(265, 280, 'meiosis', { size: 15, tone: 'accent' }),
		m4: text(535, 280, 'mitosis', { size: 15, tone: 'accent' }),
		gam: text(400, 405, 'the male gametes and the egg are made later, by mitosis', {
			size: 16,
			tone: 'unknown'
		})
	};
}

function compare(): Entities {
	return {
		tab: table(
			90,
			70,
			[
				['', 'Mitosis', 'Meiosis'],
				['Divisions', '1', '2'],
				['Cells made', '2', '4'],
				['Chromosomes', 'same (2n → 2n)', 'halved (2n → n)'],
				['New cells', 'identical', 'genetically different'],
				['In a plant', 'growth, meristems', 'making spores']
			],
			{ colW: [170, 220, 230], rowH: 48, size: 16 }
		)
	};
}

const lesson: LessonInput = {
	id: 'meiosis',
	title: 'Meiosis: halving the chromosomes',
	summary:
		'If pollen and egg each carried a full set of chromosomes, the number would double every generation. Watch the special division that halves it, and see why no two pollen grains are quite the same.',
	level: 'intermediate',
	minutes: 9,
	version: 1,
	requires: ['cell-cycle-and-mitosis'],
	metrics: [
		{ key: 'count', label: 'Chromosomes per cell (pea)' },
		{ key: 'cells', label: 'Cells' }
	],
	goals: [
		{ text: 'Explain why chromosome number must be halved', step: 1 },
		{ text: 'Describe homologous pairs and crossing over', step: 4 },
		{ text: 'Explain how meiosis I halves the number', step: 6 },
		{ text: 'Work out the kinds of gamete from n pairs', step: 8 },
		{ text: 'Say where meiosis happens in a flowering plant', step: 9 }
	],
	steps: [
		{
			short: 'Doubling problem',
			chapter: 'problem',
			title: 'Why doesn’t the number double?',
			body: [
				'Every body cell of a pea plant has 14 chromosomes. A new pea plant starts when a male cell from pollen fuses with an egg.',
				'If each brought all 14, the seedling would have 28, its offspring 56, and so on. Yet peas have had 14 for as far back as anyone has counted. <b>Somewhere the number must be halved.</b>'
			],
			changes: [
				'+ pollen and egg adding up, generation after generation',
				'+ panel: something must halve'
			],
			metrics: { count: 14, cells: 1 },
			scene: { entities: doubling() }
		},
		{
			short: 'Chromosomes in pairs',
			chapter: 'explore',
			title: 'Chromosomes come in pairs',
			body: [
				'Look closely and a pea’s 14 chromosomes are really <b>7 pairs</b>. In each pair, one came from the egg and one from the pollen. The two match in length, shape and the genes they carry: they are a <b>homologous pair</b>.',
				'A cell with both of every pair is <b>diploid</b> (2n = 14). A cell with one of each is <b>haploid</b> (n = 7). The halving division must hand out exactly one of each pair.'
			],
			changes: [
				'− doubling picture',
				'+ a homologous pair, red from the egg, blue from the pollen'
			],
			metrics: { count: '14 (7 pairs)', cells: 1 },
			scene: { entities: homologues() }
		},
		{
			short: 'Two divisions',
			chapter: 'explore',
			title: 'Copy once, divide twice',
			body: [
				'The halving division is <b>meiosis</b>. As before mitosis, every chromosome is first copied into two sister chromatids. Then the cell divides twice, with no copying in between.',
				'<b>Meiosis I</b> separates the pairs, so each cell gets one of each. <b>Meiosis II</b> separates the sister chromatids. One diploid cell becomes four haploid cells.'
			],
			changes: ['− pair', '+ one cell → two cells → four cells'],
			metrics: { count: '14 → 7', cells: '1 → 4' },
			scene: { entities: overview() }
		},
		{
			short: 'Prophase I',
			chapter: 'explore',
			title: 'Prophase I: partners pair up and swap',
			body: [
				'In <b>prophase I</b> each chromosome finds its partner and the two lie side by side along their whole length (<b>synapsis</b>). This is the long, busy stage of meiosis.',
				'While paired, non-sister chromatids (one from each partner) break and swap matching pieces: <b>crossing over</b>. The points where they cross show as <b>chiasmata</b> (singular chiasma). Now each chromosome carries a mix of genes from both of the plant’s parents.'
			],
			callout: {
				kind: 'concept',
				text: 'NCERT splits prophase I into five sub-stages: leptotene, zygotene (pairing), pachytene (crossing over), diplotene (chiasmata seen) and diakinesis.'
			},
			changes: ['~ one cell in prophase I: pairs side by side, ends swapped'],
			metrics: { count: 14, cells: 1 },
			scene: { entities: meiosis1(1) }
		},
		{
			short: 'Metaphase I',
			chapter: 'explore',
			title: 'Metaphase I: pairs line up',
			body: [
				'In <b>metaphase I</b> the partners line up across the equator <b>as pairs</b>, one on each side. (In mitosis the chromosomes lined up one by one.)',
				'Which partner faces which pole is a matter of chance, and each pair lines up independently of the others. Keep that in mind: it matters for inheritance.'
			],
			changes: ['~ pairs line up across the equator'],
			metrics: { count: 14, cells: 1 },
			scene: { entities: meiosis1(2) }
		},
		{
			short: 'Anaphase I',
			chapter: 'insight',
			title: 'Anaphase I: the halving',
			body: [
				'In <b>anaphase I</b> the partners of each pair are pulled to opposite poles. The centromeres do not split, so sister chromatids stay together.',
				'Each pole receives one chromosome of every pair: 7 in a pea, each still made of two chromatids. This is why meiosis I is called the <b>reduction division</b>.'
			],
			callout: {
				kind: 'warn',
				text: 'A common slip: in anaphase I it is whole chromosomes of a pair that separate, not sister chromatids. Chromatids part only in meiosis II (and in mitosis).'
			},
			changes: ['~ partners pulled to opposite poles'],
			metrics: { count: '7 at each pole', cells: '1 → 2' },
			scene: { entities: meiosis1(3) }
		},
		{
			short: 'Meiosis II',
			chapter: 'explore',
			title: 'Meiosis II: chromatids part',
			body: [
				'Each of the two new cells now divides again. <b>Meiosis II</b> looks like mitosis: chromosomes line up singly, the centromeres split and sister chromatids go to opposite poles.',
				'The result is <b>four haploid cells</b>, each with one chromosome of every pair: 7 in a pea.'
			],
			changes: ['~ two cells, each in anaphase II'],
			metrics: { count: 7, cells: 4 },
			scene: { entities: meiosis2(3) }
		},
		{
			short: 'No two alike',
			chapter: 'derive',
			title: 'Why no two pollen grains are alike',
			body: [
				'Each pair lines up either way round at metaphase I, independently. With 2 pairs there are $2 \\times 2 = 4$ kinds of cell. With n pairs there are $2^n$.',
				'A pea, with 7 pairs, can make $2^7 = 128$ kinds of gamete from this shuffling alone. Crossing over mixes genes within each chromosome too, so the real number is far larger.'
			],
			changes: [
				'− dividing cells',
				'+ the four kinds of cell from 2 pairs',
				'+ table: kinds of gamete = 2ⁿ'
			],
			metrics: { count: 7, cells: 4 },
			scene: { entities: variety() }
		},
		{
			short: 'Spores in plants',
			chapter: 'insight',
			title: 'In plants, meiosis makes spores',
			body: [
				'In a flower, meiosis happens in the anther and in the ovule. It makes haploid <b>spores</b>, not gametes. In the anther, each mother cell gives four <b>microspores</b>, and each grows into a pollen grain.',
				'In the ovule of most flowering plants, one mother cell gives four <b>megaspores</b>; usually only one survives and grows, by mitosis, into the embryo sac. The male cells and the egg are made later, by mitosis.'
			],
			changes: ['− gametes and table', '+ two flows: anther and ovule'],
			metrics: { count: 'n = 7', cells: 4 },
			scene: { entities: spores() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Meiosis</b> halves the chromosome number, so fertilisation restores it: pea 2n = 14, n = 7.</li><li>Chromosomes come in <b>homologous pairs</b>, one from each parent.</li><li><b>Prophase I</b>: pairing (synapsis) and <b>crossing over</b> at <b>chiasmata</b>.</li><li><b>Meiosis I</b> separates the pairs (<b>reduction division</b>); <b>meiosis II</b> separates sister chromatids. Result: four haploid cells.</li><li>Pairs line up independently: $2^n$ kinds of gamete (128 for a pea), and crossing over adds more.</li><li>In flowering plants meiosis makes <b>spores</b>; gametes come later by mitosis.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: a monk in a monastery garden who worked out the rules of inheritance by counting peas, before anyone had seen meiosis.'
			},
			changes: ['+ table: mitosis and meiosis compared'],
			metrics: { count: 'n = 7', cells: 4 },
			scene: { entities: compare() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Rice has 2n = 24. How many chromosomes are in a rice pollen grain’s cells?',
			choices: [{ text: '24' }, { text: '12', correct: true }, { text: '48' }, { text: '6' }],
			explain: 'Pollen comes from spores made by meiosis, so its cells are haploid: n = 12.'
		},
		{
			kind: 'choice',
			question: 'What separates in anaphase I?',
			choices: [
				{ text: 'Sister chromatids of each chromosome' },
				{ text: 'The two chromosomes of each homologous pair', correct: true },
				{ text: 'Nothing; the cell only grows' }
			],
			explain:
				'Meiosis I parts the homologous pairs; sister chromatids stay joined until meiosis II.'
		},
		{
			kind: 'number',
			question:
				'A plant has 3 pairs of chromosomes. Ignoring crossing over, how many kinds of gamete can it make?',
			answer: 8,
			explain: 'Each pair lines up either way independently: $2^3 = 8$.'
		},
		{
			kind: 'choice',
			question: 'Why are two pollen grains from the same flower genetically different?',
			choices: [
				{ text: 'Mutations happen in every pollen grain' },
				{ text: 'Pollen grains come from different flowers' },
				{ text: 'Independent assortment of pairs and crossing over in meiosis', correct: true },
				{ text: 'Mitosis shuffles the chromosomes' }
			],
			explain:
				'The random line-up of pairs and the swapping of pieces make each meiosis product a new mix.'
		}
	]
};

export default lesson;
