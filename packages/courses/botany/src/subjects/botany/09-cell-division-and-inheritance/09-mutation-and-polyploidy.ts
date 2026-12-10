import type { Entity, Tone } from '@dfs/engine';
import { cellDivision, dna } from '@dfs/kit-bio-2d';
import { circle, panel, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/botany/README.md, module 09, mutation-and-polyploidy.
 * Facts (NCERT Class 12 "Principles of Inheritance and Variation" and the
 * older "Strategies for Enhancement in Food Production"; Campbell ch. 15, 17;
 * Raven): gene (point) mutations change the DNA sequence; chromosomal
 * changes: deletion, duplication, inversion, translocation. Aneuploidy =
 * one or a few chromosomes gained or lost (2n + 1 trisomy, 2n − 1 monosomy);
 * polyploidy = whole extra sets. Colchicine (from the autumn crocus) stops
 * the spindle forming, so copied chromosomes stay in one nucleus and the set
 * doubles. Triploids are usually sterile: three copies of each chromosome
 * cannot share out evenly in meiosis. Cultivated banana (e.g. Cavendish)
 * 3x = 33; seedless watermelon = tetraploid (4x) × diploid (2x) → triploid;
 * cultivated strawberry (Fragaria × ananassa) 8x = 56. Bread wheat (Triticum
 * aestivum) AABBDD, 2n = 6x = 42: A from wild einkorn-type wheat (T. urartu),
 * B from a goat grass related to Aegilops speltoides, giving tetraploid
 * AABB (emmer, durum, 2n = 28); emmer then crossed with the goat grass
 * Aegilops tauschii (DD, 2n = 14) in farmers' fields about 8,000–10,000
 * years ago, and the hybrid's chromosomes doubled. Mutation breeding: NCERT,
 * mung bean resistance to yellow mosaic virus and powdery mildew induced by
 * mutations; the IAEA's database lists over 3,000 officially released
 * mutant crop varieties.
 * Built from generic shapes: the chromosome-set dot grids, the banded
 * chromosome changes, the set diagrams, the doubled nucleus and the wheat
 * family tree.
 */

type Entities = Record<string, Entity>;

// ── Step 1: sets of chromosomes as rows of dots ─────────────────────────────
function sets(
	id: string,
	cx: number,
	top: number,
	rows: number,
	per: number,
	tone: Tone
): Entities {
	const out: Entities = {};
	for (let r = 0; r < rows; r++)
		for (let c = 0; c < per; c++)
			out[`${id}${r}-${c}`] = circle(cx - ((per - 1) * 12) / 2 + c * 12, top + r * 14, 4, {
				tone,
				filled: true
			});
	return out;
}
function opening(): Entities {
	return {
		...sets('w', 140, 120, 6, 7, 'given'),
		...sets('b', 400, 120, 3, 11, 'result'),
		...sets('s', 660, 120, 8, 7, 'error'),
		wT: text(140, 80, 'bread wheat', { size: 18 }),
		bT: text(400, 80, 'banana', { size: 18 }),
		sT: text(660, 80, 'strawberry', { size: 18 }),
		wN: text(140, 260, '6 sets of 7 = 42', { size: 16 }),
		bN: text(400, 260, '3 sets of 11 = 33', { size: 16 }),
		sN: text(660, 260, '8 sets of 7 = 56', { size: 16 }),
		key: text(400, 320, 'each row = one full set of chromosomes', { size: 15, bold: false }),
		q: text(400, 380, 'Most animals and many plants have 2 sets. How did these get more?', {
			size: 18,
			tone: 'unknown'
		})
	};
}

// ── Step 2: a gene mutation ─────────────────────────────────────────────────
function geneMutation(): Entities {
	return {
		a: dna(400, 120, 'ATGCCGTAATGC'),
		b: dna(400, 310, 'ATGCAGTAATGC'),
		aT: text(400, 40, 'original', { size: 16 }),
		bT: text(400, 230, 'after a mutation: one base pair changed', { size: 16, tone: 'error' }),
		ring: circle(343, 310, 30, { tone: 'error' })
	};
}

// ── Step 3: chromosome changes ──────────────────────────────────────────────
function banded(id: string, x: number, y: number, letters: string, other = ''): Entities {
	const out: Entities = {};
	letters.split('').forEach((l, i) => {
		const tone: Tone = other.includes(l) ? 'blue' : 'error';
		out[`${id}${i}`] = rect(x + i * 40, y - 16, 40, 32, { tone, fill: 0.3, width: 1.6 });
		out[`${id}t${i}`] = text(x + i * 40 + 20, y, l, { size: 16, tone });
	});
	return out;
}
function chromosomeChanges(): Entities {
	return {
		...banded('n', 300, 70, 'ABCDEFG'),
		...banded('d', 300, 140, 'ABDEFG'),
		...banded('u', 300, 210, 'ABCCDEFG'),
		...banded('i', 300, 280, 'ADCBEFG'),
		...banded('t', 300, 350, 'ABCDxyz', 'xyz'),
		nT: text(280, 70, 'normal', { size: 16, anchor: 'end' }),
		dT: text(280, 140, 'deletion: C lost', { size: 16, anchor: 'end' }),
		uT: text(280, 210, 'duplication: C twice', { size: 16, anchor: 'end' }),
		iT: text(280, 280, 'inversion: BCD flipped', { size: 16, anchor: 'end' }),
		tT: text(280, 350, 'translocation:', { size: 16, anchor: 'end' }),
		tT2: text(280, 374, 'piece from another', { size: 14, anchor: 'end', bold: false }),
		tT3: text(280, 394, 'chromosome', { size: 14, anchor: 'end', bold: false })
	};
}

// ── Step 4: aneuploidy and polyploidy ───────────────────────────────────────
const LENS = [70, 50, 32];
const TONES: Tone[] = ['error', 'blue', 'result'];
function karyo(id: string, cx: number, counts: number[], title: string, sub: string): Entities {
	const out: Entities = {
		[`${id}b`]: rect(cx - 115, 90, 230, 230, { tone: 'muted', fill: 0.04, width: 1.5 }),
		[`${id}t`]: text(cx, 60, title, { size: 17 }),
		[`${id}s`]: text(cx, 350, sub, { size: 15, bold: false })
	};
	counts.forEach((n, k) => {
		for (let j = 0; j < n; j++) {
			const x = cx - 90 + k * 75 + j * 14;
			out[`${id}${k}-${j}`] = segment(x, 280, x, 280 - LENS[k]!, { tone: TONES[k], width: 7 });
		}
	});
	return out;
}
function aneuploidy(): Entities {
	return {
		...karyo('a', 140, [2, 2, 2], 'diploid, 2n', '2 of each'),
		...karyo('b', 400, [2, 3, 2], 'trisomic, 2n + 1', 'one chromosome extra'),
		...karyo('c', 660, [3, 3, 3], 'triploid, 3n', 'a whole extra set'),
		aT: text(400, 400, 'aneuploidy (middle) versus polyploidy (right)', {
			size: 16,
			tone: 'unknown'
		})
	};
}

// ── Step 5: colchicine doubles the set ──────────────────────────────────────
function colchicine(): Entities {
	const out: Entities = {
		cd: cellDivision(200, 230, 'interphase', {
			t: 1.6,
			hide: ['centrioles', 'spindle', 'equator'],
			s: 0.8,
			names: { metaphase: 'no spindle' }
		}),
		cT: text(200, 345, 'colchicine stops the spindle', { size: 16, tone: 'accent' }),
		ar: segment(355, 230, 445, 230, { tone: 'muted', width: 2.5, arrow: 'end' }),
		cell: circle(600, 230, 110, { tone: 'teal', filled: true }),
		nuc: circle(600, 230, 70, { tone: 'unknown', filled: true }),
		nT: text(600, 365, 'one nucleus, chromosomes doubled', { size: 16, tone: 'unknown' }),
		nT2: text(600, 390, '2n = 4 becomes 4n = 8', { size: 15, bold: false })
	};
	const bars: [number, Tone][] = [
		[40, 'error'],
		[40, 'error'],
		[40, 'blue'],
		[40, 'blue'],
		[24, 'error'],
		[24, 'error'],
		[24, 'blue'],
		[24, 'blue']
	];
	bars.forEach(([len, tone], i) => {
		const x = 551 + i * 14;
		out[`k${i}`] = segment(x, 230 - len / 2, x, 230 + len / 2, { tone, width: 6 });
	});
	return out;
}

// ── Step 6: seedless triploids ──────────────────────────────────────────────
function box(
	id: string,
	x: number,
	y: number,
	w: number,
	line1: string,
	line2: string,
	tone: Tone
): Entities {
	return {
		[`${id}b`]: rect(x - w / 2, y - 32, w, 64, { tone, fill: 0.15, width: 2 }),
		[`${id}1`]: text(x, y - 11, line1, { size: 16, tone }),
		[`${id}2`]: text(x, y + 13, line2, { size: 14, bold: false })
	};
}
function seedless(): Entities {
	return {
		...box('t', 170, 90, 220, 'tetraploid, 4x', 'made with colchicine', 'unknown'),
		...box('d', 630, 90, 220, 'diploid, 2x', 'ordinary watermelon', 'result'),
		x: text(400, 90, '×', { size: 28 }),
		a1: segment(250, 125, 370, 190, { tone: 'muted', width: 2, arrow: 'end' }),
		a2: segment(550, 125, 430, 190, { tone: 'muted', width: 2, arrow: 'end' }),
		...box('h', 400, 225, 260, 'triploid seed, 3x', 'grows into a seedless melon', 'given'),
		why: panel(
			130,
			290,
			540,
			[
				'In meiosis, three copies of each chromosome cannot',
				'pair and share out evenly, so almost no working',
				'gametes form: few or no seeds. Banana is 3x = 33.'
			],
			{
				title: 'Why triploids are sterile',
				size: 15,
				lineH: 30
			}
		)
	};
}

// ── Step 7: bread wheat's family tree ───────────────────────────────────────
function wheat(): Entities {
	return {
		...box('wa', 120, 60, 200, 'AA, 2n = 14', 'wild wheat', 'error'),
		...box('wb', 380, 60, 200, 'BB, 2n = 14', 'a wild goat grass', 'blue'),
		a1: segment(150, 95, 230, 145, { tone: 'muted', width: 2, arrow: 'end' }),
		a2: segment(350, 95, 280, 145, { tone: 'muted', width: 2, arrow: 'end' }),
		...box('wab', 250, 180, 260, 'AABB, 2n = 28', 'hybrid, doubled: emmer', 'unknown'),
		...box('wd', 580, 180, 220, 'DD, 2n = 14', 'goat grass, $\\textit{Ae. tauschii}$', 'result'),
		a3: segment(280, 215, 370, 275, { tone: 'muted', width: 2, arrow: 'end' }),
		a4: segment(560, 215, 450, 275, { tone: 'muted', width: 2, arrow: 'end' }),
		...box('ww', 410, 310, 300, 'AABBDD, 2n = 6x = 42', 'hybrid, doubled: bread wheat', 'given'),
		t1: text(572, 300, 'about 8,000–10,000', { size: 14, bold: false, anchor: 'start' }),
		t2: text(572, 320, 'years ago,', { size: 14, bold: false, anchor: 'start' }),
		t2b: text(572, 340, 'in farmers’ fields', { size: 14, bold: false, anchor: 'start' }),
		t3: text(400, 405, 'two crosses between species, each followed by doubling', {
			size: 15,
			tone: 'unknown'
		})
	};
}

// ── Step 8: mutation breeding ───────────────────────────────────────────────
function breeding(): Entities {
	const out: Entities = {
		...box('s', 120, 120, 180, 'seeds', 'thousands', 'given'),
		a1: segment(215, 120, 300, 120, { tone: 'muted', width: 2.5, arrow: 'end' }),
		...box('r', 400, 120, 180, 'gamma rays', 'or chemicals', 'error'),
		a2: segment(495, 120, 580, 120, { tone: 'muted', width: 2.5, arrow: 'end' }),
		...box('p', 680, 120, 180, 'grow and test', 'keep rare useful ones', 'result'),
		info: panel(
			140,
			220,
			520,
			[
				'Mung bean: resistance to yellow mosaic virus',
				'and powdery mildew was induced by mutation (NCERT)',
				'Over 3,000 mutant crop varieties have been released',
				'worldwide (IAEA count)'
			],
			{
				title: 'Mutation breeding',
				size: 15,
				lineH: 32
			}
		)
	};
	return out;
}

const lesson: LessonInput = {
	id: 'mutation-and-polyploidy',
	title: 'Mutations and extra sets of chromosomes',
	summary:
		'Bread wheat has six sets of chromosomes, a banana three, a cultivated strawberry eight. See how genes and chromosomes change, why a banana has no hard seeds, and how two crosses between wild grasses made the wheat in your bread.',
	level: 'intermediate',
	minutes: 9,
	version: 1,
	requires: ['linkage-and-maps'],
	metrics: [{ key: 'sets', label: 'Chromosome sets' }],
	goals: [
		{ text: 'Define a gene mutation', step: 2 },
		{ text: 'Name four kinds of chromosome change', step: 3 },
		{ text: 'Tell aneuploidy from polyploidy', step: 4 },
		{ text: 'Explain why triploid plants are seedless', step: 6 },
		{ text: 'Describe how bread wheat became hexaploid', step: 7 }
	],
	steps: [
		{
			short: 'Six sets in wheat?',
			chapter: 'problem',
			title: 'Six sets of chromosomes?',
			body: [
				'Many plants, like you, have <b>two sets</b> of chromosomes, one from each parent. Bread wheat has <b>six</b>. A supermarket banana has three, and a cultivated strawberry eight.',
				'How does a plant end up with extra whole sets? And what has that to do with a banana having no hard seeds?'
			],
			changes: ['+ chromosome sets of wheat, banana and strawberry as rows of dots'],
			metrics: { sets: '6, 3, 8 ?' },
			scene: { entities: opening() }
		},
		{
			short: 'Gene mutations',
			chapter: 'explore',
			title: 'A change in the DNA',
			body: [
				'Start small. Any change in the DNA of a gene is a <b>mutation</b>. It may be one base pair swapped for another, or a stretch added or lost. Mendel’s wrinkled-pea allele came from an extra piece of DNA inside a gene.',
				'Mutations happen at random: copying mistakes, radiation, some chemicals. Many make no difference, some are harmful and a few turn out useful. How DNA codes for a protein comes later, in <b>molecular genetics</b>.'
			],
			changes: ['− dot grids', '+ two DNA ladders, one with a changed base pair'],
			metrics: { sets: '—' },
			scene: { entities: geneMutation() }
		},
		{
			short: 'Chromosome changes',
			chapter: 'explore',
			title: 'Changes to whole pieces',
			body: [
				'Bigger changes affect the structure of a chromosome. A piece can be lost (<b>deletion</b>), copied twice (<b>duplication</b>), turned back to front (<b>inversion</b>) or moved onto a different chromosome (<b>translocation</b>).',
				'These often happen when chromosomes break and rejoin wrongly. Duplications matter in evolution: a spare copy of a gene can change without the original being lost.'
			],
			changes: ['− DNA', '+ a lettered chromosome and four kinds of change'],
			metrics: { sets: '—' },
			scene: { entities: chromosomeChanges() }
		},
		{
			short: 'Extra chromosomes',
			chapter: 'explore',
			title: 'One extra, or a whole set extra',
			body: [
				'Sometimes meiosis goes wrong and a gamete gets one chromosome too many or too few. The offspring then has, say, 2n + 1. A gain or loss of single chromosomes is <b>aneuploidy</b>; it usually upsets development. (Down syndrome in people is one example, taught in Zoology.)',
				'Having whole extra <b>sets</b>, 3n, 4n, 6n, is <b>polyploidy</b>. It is rare in animals but common in plants, which often cope well with it.'
			],
			changes: ['− lettered chromosomes', '+ three cells: diploid, trisomic, triploid'],
			metrics: { sets: '2, 2 + 1, 3' },
			scene: { entities: aneuploidy() }
		},
		{
			short: 'Doubling the set',
			chapter: 'explore',
			title: 'How sets double',
			body: [
				'A polyploid can form when cell division fails after the chromosomes have been copied: everything stays in one nucleus, and the set doubles. In nature this happens now and then in meristems or in making gametes.',
				'Breeders can cause it. <b>Colchicine</b>, a chemical from the autumn crocus, stops the spindle forming. The copied chromosomes cannot be pulled apart, so the cell ends up with twice the sets.'
			],
			changes: [
				'− cells',
				'+ a cell in division with no spindle',
				'+ the result: one nucleus with doubled chromosomes'
			],
			metrics: { sets: '2 → 4' },
			scene: { entities: colchicine() }
		},
		{
			short: 'Seedless triploids',
			chapter: 'insight',
			title: 'Why a banana has no hard seeds',
			body: [
				'Cross a tetraploid (4x) watermelon, made with colchicine, with an ordinary diploid (2x) one. The seeds are <b>triploid</b> (3x), and they grow into seedless watermelons.',
				'A triploid is nearly sterile: in meiosis, three copies of each chromosome cannot pair up and share out evenly. Most cultivated bananas are triploid (3x = 33) too, which is why they have no hard seeds and are grown from suckers.'
			],
			changes: [
				'− cell',
				'+ tetraploid × diploid → triploid seedless watermelon',
				'+ panel: why triploids are sterile'
			],
			metrics: { sets: 3 },
			scene: { entities: seedless() }
		},
		{
			short: 'Wheat’s family tree',
			chapter: 'prove',
			title: 'How bread wheat got six sets',
			body: [
				'Bread wheat ($\\textit{Triticum aestivum}$) is a hybrid of three wild grasses. Long before farming, a wild wheat (AA) crossed with a goat grass (BB) and the hybrid’s sets doubled: <b>AABB</b>, emmer wheat (2n = 28), the ancestor of pasta wheat.',
				'About 8,000–10,000 years ago, emmer growing in farmers’ fields crossed with another goat grass (DD), and again the sets doubled: <b>AABBDD</b>, 2n = 6x = 42. Scientists traced each set by comparing wheat’s chromosomes and DNA with the wild grasses.'
			],
			changes: ['− watermelons', '+ wheat’s family tree: AA × BB → AABB, × DD → AABBDD'],
			metrics: { sets: 6 },
			scene: { entities: wheat() }
		},
		{
			short: 'Mutation breeding',
			chapter: 'technique',
			title: 'Breeding with mutations',
			body: [
				'Breeders also make mutations on purpose. They treat thousands of seeds with gamma rays or chemicals, grow them, and search for the rare plant with a useful change: <b>mutation breeding</b>.',
				'NCERT’s example is mung bean, where resistance to yellow mosaic virus and powdery mildew was produced this way. Worldwide, over 3,000 crop varieties bred with induced mutations have been released.'
			],
			changes: ['− family tree', '+ seeds → radiation → selection', '+ panel: examples'],
			metrics: { sets: '—' },
			scene: { entities: breeding() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A <b>mutation</b> is a change in DNA; many are neutral, some harmful, a few useful.</li><li>Chromosome structure changes: <b>deletion</b>, <b>duplication</b>, <b>inversion</b>, <b>translocation</b>.</li><li><b>Aneuploidy</b>: single chromosomes extra or missing (2n ± 1). <b>Polyploidy</b>: whole extra sets, common in plants.</li><li><b>Colchicine</b> stops the spindle and doubles the sets. <b>Triploids</b> are nearly sterile and seedless (banana 3x = 33, seedless watermelon).</li><li><b>Bread wheat</b> = AABBDD, 2n = 6x = 42, from two crosses between species, each doubled. Strawberry is 8x = 56.</li><li><b>Mutation breeding</b> with radiation or chemicals (mung bean disease resistance).</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next module: how plants grow, respond to light and gravity, and reproduce.'
			},
			changes: ['+ the three crops’ chromosome sets'],
			metrics: { sets: '6, 3, 8' },
			scene: { entities: opening() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'A plant normally has 2n = 20 but one seedling has 21 chromosomes. What is this?',
			choices: [
				{ text: 'Polyploidy' },
				{ text: 'Aneuploidy (trisomy)', correct: true },
				{ text: 'A translocation' },
				{ text: 'Linkage' }
			],
			explain: 'One extra chromosome, not a whole extra set, is aneuploidy: 2n + 1.'
		},
		{
			kind: 'number',
			question:
				'Bread wheat has 6 sets of 7 chromosomes in its body cells. How many chromosomes are in its pollen grains’ cells?',
			answer: 21,
			explain: 'Meiosis halves 42 to 21: three sets of 7 in each pollen cell.'
		},
		{
			kind: 'choice',
			question: 'Why are triploid watermelons seedless?',
			choices: [
				{ text: 'Colchicine kills the seeds' },
				{
					text: 'Three copies of each chromosome cannot share out evenly in meiosis, so almost no working gametes form',
					correct: true
				},
				{ text: 'Triploid plants have no flowers' },
				{ text: 'The seeds are removed by growers' }
			],
			explain:
				'Uneven sharing of three chromosome copies in meiosis leaves the plant nearly sterile.'
		},
		{
			kind: 'choice',
			question: 'How does colchicine double a plant cell’s chromosome sets?',
			choices: [
				{ text: 'It copies the DNA twice' },
				{
					text: 'It stops the spindle forming, so copied chromosomes stay in one nucleus',
					correct: true
				},
				{ text: 'It fuses two cells together' }
			],
			explain:
				'Without a spindle the chromatids are not pulled apart, so the nucleus keeps them all.'
		}
	]
};

export default lesson;
