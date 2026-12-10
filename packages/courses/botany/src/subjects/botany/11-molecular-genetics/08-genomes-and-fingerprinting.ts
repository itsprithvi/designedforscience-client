import type { Entity, Tone } from '@dfs/engine';
import { chromosome, plant } from '@dfs/kit-bio-2d';
import { panel, polygon, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/botany/README.md, module 11, genomes-and-fingerprinting.
 * Facts (NCERT Class 12 "Molecular Basis of Inheritance" 6.9–6.10; Campbell
 * ch. 21; primary papers): Arabidopsis thaliana genome, Arabidopsis Genome
 * Initiative, Nature, December 2000: about 125 million base pairs, about
 * 25 500 genes; first plant genome. Rice (japonica, Nipponbare):
 * International Rice Genome Sequencing Project, Nature 2005, about 389
 * million base pairs; India among the member countries (sequenced part of
 * chromosome 11). Rice 2n = 24 (12 per set). Genome sizes (one set):
 * human about 3.1 billion; onion about 16 billion; bread wheat about 16
 * billion, more than 80% repeated (transposable) sequences; Paris japonica
 * about 150 billion (Pellicer and colleagues 2010), roughly 50 times human,
 * one of the largest known. Human Genome Project 1990–2003; about 20 000
 * protein-coding genes (NCERT gives the older estimate of about 30 000);
 * under 2% of human DNA codes for protein. DNA fingerprinting: Alec
 * Jeffreys, Leicester, 1984, using VNTRs (minisatellites); in India Lalji
 * Singh (CCMB, Hyderabad) developed DNA fingerprinting in the late 1980s.
 * Gel electrophoresis: DNA is negatively charged, moves toward the positive
 * electrode, short pieces farther. Plant uses: variety identity and purity
 * (e.g. Basmati authentication), DNA barcoding with chloroplast genes rbcL
 * and matK; Sub1 marker in flood-tolerant rice such as Swarna-Sub1.
 * Built from generic shapes: sequence strip, genome-size bars, repeat
 * blocks, gels.
 */

type Entities = Record<string, Entity>;

// ── Step 1: rice chromosomes ────────────────────────────────────────────────
function rice(q: boolean): Entities {
	const out: Entities = {};
	for (let i = 0; i < 12; i++)
		out[`c${i}`] = chromosome(95 + i * 55, 170, 'single', {
			h: 120 - i * 5,
			bands: false,
			centromere: 0.4
		});
	out.t = text(400, 60, 'one set of rice chromosomes: 12', { size: 18, tone: 'unknown' });
	out.n = text(400, 290, 'about 390 million base pairs, nearly all read by 2005', { size: 17 });
	out.q = text(
		400,
		345,
		q ? 'What do you do with a genome?' : 'a complete parts list, used to breed better rice',
		{
			size: 18,
			tone: q ? 'ink' : 'result'
		}
	);
	if (q) out.qq = text(400, 395, '?', { size: 28, tone: 'unknown' });
	return out;
}

// ── Step 2: what a genome is ────────────────────────────────────────────────
function reading(): Entities {
	const seq = 'ATGGCTAAAGGCTGGTAACCGATTGC';
	const out: Entities = {
		c: chromosome(110, 210, 'single', { h: 220, bands: false }),
		z1: segment(125, 150, 200, 120, { tone: 'muted', width: 1.5, dashed: true }),
		z2: segment(125, 170, 200, 170, { tone: 'muted', width: 1.5, dashed: true })
	};
	const T: Record<string, Tone> = { A: 'error', T: 'given', G: 'result', C: 'blue' };
	seq.split('').forEach((b, i) => {
		const x = 215 + i * 21;
		out[`b${i}`] = polygon([x - 9, 128, x + 9, 128, x + 9, 162, x - 9, 162], {
			tone: T[b]!,
			fill: 0.45
		});
		out[`l${i}`] = text(x, 145, b, { size: 14 });
	});
	out.info = panel(
		200,
		220,
		560,
		[
			'Genome: one complete set of an organism’s DNA',
			'Sequencing: reading the order of its bases',
			'Rice: about 390 million letters per set'
		],
		{
			size: 16,
			lineH: 36
		}
	);
	out.n = text(470, 400, 'each body cell holds two sets: one from each parent', {
		size: 15,
		bold: false,
		tone: 'muted'
	});
	return out;
}

// ── Step 3: Arabidopsis ─────────────────────────────────────────────────────
function arabidopsis(): Entities {
	return {
		p: plant(200, 230, 'dicot', { s: 0.8, petalTone: 'muted' }),
		pT: text(200, 420, 'thale cress ($\\textit{Arabidopsis thaliana}$)', { size: 15, bold: false }),
		info: panel(
			420,
			80,
			350,
			[
				'A small weed of the mustard family',
				'Seed to seed in about 6 weeks',
				'A tiny genome: about 125 million',
				'base pairs, about 25 000 genes',
				'Read in full: 2000'
			],
			{
				title: 'The first plant genome',
				size: 15,
				lineH: 32,
				highlight: 4
			}
		)
	};
}

// ── Step 4: genome sizes ────────────────────────────────────────────────────
function sizes(): Entities {
	const rows: [string, string, number][] = [
		['thale cress', '0.13', 0.13],
		['rice', '0.39', 0.39],
		['human', '3.1', 3.1],
		['onion', '16', 16],
		['bread wheat', '16', 16],
		['$\\textit{Paris japonica}$', '150', 150]
	];
	const out: Entities = {
		h1: text(130, 50, 'organism', { size: 16 }),
		h2: text(290, 50, 'billion bp', { size: 16 }),
		h3: text(550, 50, 'size (each step right = 10 times more)', {
			size: 15,
			bold: false,
			tone: 'muted'
		})
	};
	rows.forEach(([name, v, n], i) => {
		const y = 95 + i * 50;
		// log scale: 0.1 → 360, 1000 → 760 (100 per tenfold)
		const w = Math.max(8, (Math.log10(n) + 1) * 100);
		out[`n${i}`] = text(130, y, name, { size: 16, bold: false });
		out[`v${i}`] = text(290, y, v, { size: 16 });
		out[`b${i}`] = polygon([360, y - 14, 360 + w, y - 14, 360 + w, y + 14, 360, y + 14], {
			tone: name === 'human' ? 'muted' : 'result',
			fill: 0.45
		});
	});
	out.n = text(400, 410, 'genome size does not follow how complex an organism is', {
		size: 17,
		tone: 'accent'
	});
	return out;
}

// ── Step 5: what fills a genome ─────────────────────────────────────────────
function filling(): Entities {
	return {
		w: polygon([80, 120, 720, 120, 720, 180, 80, 180], { tone: 'muted', fill: 0.3 }),
		g: polygon([80, 120, 180, 120, 180, 180, 80, 180], { tone: 'result', fill: 0.5 }),
		wT: text(400, 90, 'bread wheat: one genome as a strip', { size: 17 }),
		gT: text(130, 210, 'genes and the rest', { size: 15, tone: 'result' }),
		rT: text(450, 210, 'over 80%: repeated sequences', { size: 15, tone: 'muted' }),
		info: panel(
			110,
			250,
			580,
			[
				'Most of a large plant genome is repeats: the same',
				'short or long stretches copied over and over',
				'Under 2% of human DNA codes for proteins'
			],
			{
				size: 16,
				lineH: 34
			}
		)
	};
}

// ── Step 6: repeats differ between individuals ──────────────────────────────
function repeats(): Entities {
	const out: Entities = {};
	const row = (id: string, y: number, n: number, label: string, tone: Tone) => {
		out[`${id}bar`] = segment(160, y, 740, y, { tone: 'unknown', width: 5 });
		out[`${id}L`] = text(90, y, label, { size: 16, tone });
		for (let k = 0; k < n; k++)
			out[`${id}r${k}`] = polygon(
				[260 + k * 34, y - 14, 288 + k * 34, y - 14, 288 + k * 34, y + 14, 260 + k * 34, y + 14],
				{
					tone,
					fill: 0.5
				}
			);
		out[`${id}n`] = text(260 + n * 34 + 50, y - 30, `${n} repeats`, { size: 15, tone });
	};
	row('a', 110, 4, 'plant A', 'error');
	row('b', 200, 9, 'plant B', 'blue');
	row('c', 290, 6, 'plant C', 'given');
	out.n = text(400, 360, 'same place on the same chromosome, different number of repeats', {
		size: 16,
		bold: false
	});
	out.n2 = text(400, 400, 'so the stretch has a different length in each', {
		size: 17,
		tone: 'unknown'
	});
	return out;
}

// ── Steps 7, 9: gels ────────────────────────────────────────────────────────
function gel(
	lanes: { label: string; bands: number[]; tone?: Tone }[],
	x0: number,
	w: number
): Entities {
	const out: Entities = {
		bg: polygon([x0, 80, x0 + w, 80, x0 + w, 380, x0, 380], { tone: 'muted', fill: 0.15 }),
		minus: text(x0 - 25, 95, '−', { size: 24, tone: 'ink' }),
		plus: text(x0 - 25, 365, '+', { size: 24, tone: 'ink' })
	};
	const lw = w / lanes.length;
	lanes.forEach((ln, i) => {
		const cx = x0 + lw * (i + 0.5);
		out[`w${i}`] = polygon([cx - 22, 88, cx + 22, 88, cx + 22, 98, cx - 22, 98], {
			tone: 'ink',
			fill: 0.6
		});
		out[`t${i}`] = text(cx, 55, ln.label, { size: 15, tone: ln.tone ?? 'ink' });
		ln.bands.forEach((y, k) => {
			out[`b${i}_${k}`] = segment(cx - 22, y, cx + 22, y, { tone: ln.tone ?? 'unknown', width: 6 });
		});
	});
	return out;
}

function electrophoresis(): Entities {
	return {
		...gel(
			[
				{ label: 'ladder', bands: [130, 170, 210, 250, 290, 330], tone: 'muted' },
				{ label: 'A', bands: [300], tone: 'error' },
				{ label: 'B', bands: [150], tone: 'blue' },
				{ label: 'C', bands: [220], tone: 'given' }
			],
			90,
			380
		),
		arr: segment(500, 120, 500, 340, { tone: 'muted', width: 2.5, arrow: 'end' }),
		info: panel(
			530,
			110,
			240,
			[
				'DNA is negatively',
				'charged: it moves',
				'toward +',
				'Short pieces move',
				'farther through the gel'
			],
			{
				size: 15,
				lineH: 30
			}
		),
		n: text(400, 415, 'B has the most repeats: its piece is longest and moved least', {
			size: 15,
			bold: false
		})
	};
}

function basmati(): Entities {
	return {
		...gel(
			[
				{ label: 'Basmati', bands: [140, 230, 300], tone: 'result' },
				{ label: 'bag 1', bands: [140, 230, 300], tone: 'unknown' },
				{ label: 'bag 2', bands: [140, 190, 230, 260, 300], tone: 'unknown' }
			],
			110,
			330
		),
		info: panel(
			480,
			90,
			290,
			[
				'Bag 1 matches the true',
				'Basmati pattern',
				'Bag 2 has extra bands:',
				'mixed with other rice'
			],
			{
				title: 'Checking a rice variety',
				size: 15,
				lineH: 30,
				highlight: 2
			}
		),
		bc: text(625, 330, 'DNA barcodes (rbcL, matK)', { size: 15, tone: 'result' }),
		bc2: text(625, 360, 'name a plant from a scrap', { size: 15, bold: false })
	};
}

// ── Step 8: history ─────────────────────────────────────────────────────────
function history(): Entities {
	return {
		tab: table(
			80,
			80,
			[
				['When', 'Who', 'What'],
				['1984', 'Alec Jeffreys, UK', 'first DNA fingerprints, from repeats'],
				['late 1980s', 'Lalji Singh, CCMB Hyderabad', 'DNA fingerprinting in India'],
				['1990–2003', 'Human Genome Project', 'the human genome read'],
				['2000, 2005', 'international teams', 'thale cress, then rice']
			],
			{ colW: [120, 250, 270], rowH: 52, size: 15 }
		),
		n: text(400, 385, 'in people: paternity and crime cases (more in Zoology)', {
			size: 16,
			bold: false,
			tone: 'muted'
		})
	};
}

function recap(): Entities {
	return {
		...gel(
			[
				{ label: 'A', bands: [300], tone: 'error' },
				{ label: 'B', bands: [150], tone: 'blue' },
				{ label: 'C', bands: [220], tone: 'given' }
			],
			110,
			260
		),
		info: panel(
			440,
			90,
			330,
			[
				'Genome = one full set of DNA',
				'Size ≠ complexity',
				'Repeats differ in number',
				'Gel sorts DNA by length'
			],
			{
				size: 16,
				lineH: 34
			}
		)
	};
}

const lesson: LessonInput = {
	id: 'genomes-and-fingerprinting',
	title: 'Reading whole genomes',
	summary:
		'The rice genome was read in full in 2005 by an international team that included India. Find out what a genome is, why size is not complexity, and how repeats give every plant a DNA fingerprint.',
	level: 'intermediate',
	minutes: 10,
	version: 1,
	requires: ['gene-regulation'],
	metrics: [
		{ key: 'genome', label: 'Genome' },
		{ key: 'tool', label: 'Tool' }
	],
	goals: [
		{ text: 'Say what a genome and sequencing are', step: 2 },
		{ text: 'Explain why genome size does not follow complexity', step: 4 },
		{ text: 'Explain how repeats make a DNA fingerprint', step: 7 },
		{ text: 'Give plant uses of DNA fingerprints', step: 9 }
	],
	steps: [
		{
			short: 'The rice genome',
			chapter: 'problem',
			title: 'A finished genome',
			body: [
				'Rice is the main food of more than half the world’s people. In 2005 an international team, India among its members, finished a high-quality reading of its DNA, chromosome by chromosome.',
				'That took years and many laboratories. What do you do with a genome once you have it?'
			],
			changes: ['+ the 12 chromosomes of one rice set', '+ the question'],
			metrics: { genome: '?', tool: '?' },
			scene: { entities: rice(true) }
		},
		{
			short: 'A genome',
			chapter: 'explore',
			title: 'What a genome is',
			body: [
				'An organism’s <b>genome</b> is one complete set of its DNA: for rice, the DNA of its 12 chromosomes. Each body cell has two sets, one from each parent.',
				'<b>Sequencing</b> means reading the order of the bases. Machines read short pieces; computers fit the overlapping pieces together like a jigsaw.'
			],
			changes: ['− rice set', '+ a chromosome zoomed to its bases'],
			metrics: { genome: 'one full set', tool: 'sequencing' },
			scene: { entities: reading() }
		},
		{
			short: 'First plant',
			chapter: 'explore',
			title: 'The first plant genome',
			body: [
				'The first plant genome read in full, in 2000, was that of <b>thale cress</b> (<i>Arabidopsis thaliana</i>), a small weed of the mustard family. Its genome is tiny for a plant and it goes from seed to seed in about six weeks.',
				'That made it the laboratory “model plant”: much of what is known about plant genes was first found in it.'
			],
			changes: ['− sequence', '+ thale cress', '+ its genome facts'],
			metrics: { genome: 'about 125 million bp', tool: 'sequencing' },
			scene: { entities: arabidopsis() }
		},
		{
			short: 'Size',
			chapter: 'insight',
			title: 'Bigger is not more complex',
			body: [
				'Genome sizes vary enormously. Onion and bread wheat each have about five times as much DNA per set as a human. A Japanese woodland plant, <i>Paris japonica</i>, has about 150 billion base pairs, about 50 times a human’s, one of the largest genomes known.',
				'So genome size does not follow how complex an organism is.'
			],
			callout: {
				kind: 'warn',
				text: 'A common belief is that humans must have the biggest genome or the most genes. Rice has more protein-coding genes than people do (people have about 20 000; older books, NCERT included, say about 30 000).'
			},
			changes: ['− plant', '+ genome sizes on a tenfold scale'],
			metrics: { genome: '0.13 to 150 billion bp', tool: 'sequencing' },
			scene: { entities: sizes() }
		},
		{
			short: 'Mostly repeats',
			chapter: 'explore',
			title: 'What fills a big genome',
			body: [
				'Big genomes are big mostly because of <b>repetitive DNA</b>: stretches copied over and over. In bread wheat, more than 80% of the genome is repeats.',
				'Only a small part of most large genomes is genes. In people, under 2% of the DNA codes for proteins.'
			],
			changes: ['− size bars', '+ the wheat genome as a strip: genes and repeats'],
			metrics: { genome: 'mostly repeats', tool: 'sequencing' },
			scene: { entities: filling() }
		},
		{
			short: 'Repeat counts',
			chapter: 'insight',
			title: 'Repeats differ from plant to plant',
			body: [
				'Some repeats are short sequences lined up end to end at one place on a chromosome. The number of copies at that place often differs from one individual to the next.',
				'These are <b>variable number tandem repeats</b> (VNTRs); very short ones, a few bases long, are also called microsatellites or STRs. Different numbers of repeats make the stretch a different length in each plant or person.'
			],
			changes: ['− strip', '+ the same place in three plants, with 4, 9 and 6 repeats'],
			metrics: { genome: 'mostly repeats', tool: 'VNTRs' },
			scene: { entities: repeats() }
		},
		{
			short: 'Gel',
			chapter: 'technique',
			title: 'Sorting DNA by length',
			body: [
				'To compare lengths, the repeat stretches are cut out or copied, then placed in wells at one end of a jelly-like slab, a <b>gel</b>, and an electric current is passed through.',
				'DNA is negatively charged, so it moves toward the positive end. Short pieces slip through faster and travel farther. Each length ends as a <b>band</b>; a set of bands from many repeat sites is a <b>DNA fingerprint</b>.'
			],
			callout: {
				kind: 'tip',
				text: 'A “ladder” lane of pieces of known length runs beside the samples, like a ruler.'
			},
			changes: ['− repeat rows', '+ a gel: plants A, B and C beside a ladder'],
			metrics: { genome: 'mostly repeats', tool: 'gel electrophoresis' },
			scene: { entities: electrophoresis() }
		},
		{
			short: 'Who found it',
			chapter: 'prove',
			title: 'From Leicester to Hyderabad',
			body: [
				'In 1984 <b>Alec Jeffreys</b> in Leicester, UK, saw that repeat patterns differ between almost all people and called them DNA fingerprints.',
				'In India, <b>Lalji Singh</b> at the Centre for Cellular and Molecular Biology (CCMB), Hyderabad, developed the technique in the late 1980s. The Human Genome Project (1990–2003) later read the whole human genome.'
			],
			changes: ['− gel', '+ timeline table'],
			metrics: { genome: 'mostly repeats', tool: 'DNA fingerprinting' },
			scene: { entities: history() }
		},
		{
			short: 'Plant uses',
			chapter: 'insight',
			title: 'Fingerprints for plants',
			body: [
				'Breeders and food testers fingerprint plants too: to prove that a bag sold as <b>Basmati</b> really is Basmati, to check seed purity, and to protect a new variety.',
				'Short standard stretches of chloroplast genes, <b>DNA barcodes</b> (rbcL and matK), can name a plant from a scrap of leaf, so herbal products can be checked for the plant on the label.'
			],
			changes: ['− table', '+ a gel: true Basmati beside two bags', '+ DNA barcodes'],
			metrics: { genome: 'mostly repeats', tool: 'fingerprints, barcodes' },
			scene: { entities: basmati() }
		},
		{
			short: 'Using a genome',
			chapter: 'insight',
			title: 'What a genome is for',
			body: [
				'Back to rice. With its genome read, scientists can find the gene behind a trait and a DNA <b>marker</b> next to it. Breeders then test seedlings for the marker instead of waiting for the trait to show.',
				'Flood-tolerant rice such as Swarna-Sub1, which survives about two weeks under water, was bred this way, using a marker for its Sub1 gene.'
			],
			changes: ['− gel', '+ the rice chromosomes again'],
			metrics: { genome: 'a parts list', tool: 'markers' },
			scene: { entities: rice(false) }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A <b>genome</b> is one complete set of DNA; <b>sequencing</b> reads its bases.</li><li>First plant genome: <b><i>Arabidopsis</i></b> (2000); rice in 2005, with India in the team.</li><li>Genome size does not follow complexity: <i>Paris japonica</i> has about 50 times a human’s DNA.</li><li>Much DNA is <b>repetitive</b>; <b>VNTRs</b> differ in length between individuals.</li><li><b>Gel electrophoresis</b> sorts DNA by length (short pieces farther, toward +): a <b>DNA fingerprint</b>. Jeffreys (1984); Lalji Singh in India.</li><li>Plant uses: checking varieties, seed purity, <b>DNA barcoding</b>, marker-assisted breeding.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next module: plant biotechnology. A whole plant from a speck of leaf, and cutting and pasting genes.'
			},
			changes: ['+ fingerprint and summary'],
			metrics: { genome: 'one full set', tool: 'fingerprints' },
			scene: { entities: recap() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'On a gel, which DNA piece travels farthest from the wells?',
			choices: [
				{ text: 'The longest' },
				{ text: 'The shortest', correct: true },
				{ text: 'They all travel the same distance' }
			],
			explain:
				'Short pieces slip through the gel faster, so they end up farthest toward the positive end.'
		},
		{
			kind: 'choice',
			question: 'Onion has about five times as much DNA per set as a human. What does this show?',
			choices: [
				{ text: 'Onions are more complex than people' },
				{ text: 'Genome size does not follow complexity', correct: true },
				{ text: 'Onions have five times as many genes' },
				{ text: 'Human DNA has no repeats' }
			],
			explain:
				'Much of a large genome is repeated DNA, so size says little about complexity or gene number.'
		},
		{
			kind: 'choice',
			question: 'Why do DNA fingerprints differ between two rice varieties?',
			choices: [
				{ text: 'They use different genetic codes' },
				{ text: 'One has DNA and the other RNA' },
				{
					text: 'The number of copies at repeat sites differs, so the pieces differ in length',
					correct: true
				}
			],
			explain:
				'Different repeat counts give pieces of different lengths, which end up as different bands.'
		},
		{
			kind: 'choice',
			question: 'Which way does DNA move in gel electrophoresis, and why?',
			choices: [
				{ text: 'Toward the negative end, because DNA is positive' },
				{ text: 'Toward the positive end, because DNA is negatively charged', correct: true },
				{ text: 'Downward, pulled by gravity' }
			],
			explain: 'The phosphate groups in its backbone give DNA a negative charge.'
		}
	]
};

export default lesson;
