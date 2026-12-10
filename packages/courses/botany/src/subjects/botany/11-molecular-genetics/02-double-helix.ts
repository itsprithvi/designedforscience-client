import type { Entity } from '@dfs/engine';
import { BASE_TONES, dna } from '@dfs/kit-bio-2d';
import { circle, panel, polygon, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/botany/README.md, module 11, double-helix.
 * Facts (NCERT Class 12 "Molecular Basis of Inheritance" 6.1; Campbell
 * ch. 16): nucleotide = deoxyribose + phosphate + nitrogenous base; purines
 * adenine and guanine (two rings), pyrimidines cytosine and thymine (one
 * ring; uracil in RNA). Phosphodiester bonds join the 3′ carbon of one sugar
 * to the 5′ carbon of the next through a phosphate. Chargaff (around 1950):
 * A = T and G = C in amount. X-ray diffraction pictures by Rosalind Franklin
 * (with Raymond Gosling) at King's College London, where Maurice Wilkins
 * also worked, 1952. Watson and Crick, Nature, April 1953. Nobel 1962:
 * Watson, Crick, Wilkins; Franklin had died in 1958 (no posthumous awards).
 * Two antiparallel strands, right-handed, A–T two hydrogen bonds, G–C three;
 * 0.34 nm between pairs, about 10 pairs and 3.4 nm per turn, about 2 nm wide.
 * RNA: ribose, uracil, usually single-stranded.
 * Built from generic shapes: nucleotide, single strand, Chargaff bars,
 * X-ray pattern, the two base pairs with their hydrogen bonds.
 */

type Entities = Record<string, Entity>;

const PURINE = new Set(['A', 'G']);

function pentagon(cx: number, cy: number, r: number): number[] {
	const out: number[] = [];
	for (let i = 0; i < 5; i++) {
		const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
		out.push(Math.round(cx + r * Math.cos(a)), Math.round(cy + r * Math.sin(a)));
	}
	return out;
}

/** A base as a coloured block: purines (two rings) are wider than pyrimidines. */
function baseBlock(
	id: string,
	x: number,
	y: number,
	b: string,
	dir: 1 | -1 = 1,
	unit = 1
): Entities {
	const w = (PURINE.has(b) ? 96 : 64) * unit;
	const h = 30 * unit;
	const x0 = dir > 0 ? x : x - w;
	return {
		[id]: polygon([x0, y - h / 2, x0 + w, y - h / 2, x0 + w, y + h / 2, x0, y + h / 2], {
			tone: BASE_TONES[b]!,
			fill: 0.45
		}),
		[`${id}L`]: text(x0 + w / 2, y, b, { size: 16 })
	};
}

/** One nucleotide: phosphate (P) joined to a sugar, base sticking out to the right. */
function nucleotide(id: string, x: number, y: number, b: string): Entities {
	return {
		[`${id}p`]: circle(x - 70, y - 40, 16, { tone: 'given', filled: true }),
		[`${id}pL`]: text(x - 70, y - 40, 'P', { size: 15 }),
		[`${id}ps`]: segment(x - 56, y - 32, x - 22, y - 12, { tone: 'muted', width: 2.5 }),
		[`${id}s`]: polygon(pentagon(x, y, 26), { tone: 'unknown', fill: 0.3 }),
		[`${id}bs`]: segment(x + 25, y, x + 50, y, { tone: 'muted', width: 2.5 }),
		...baseBlock(`${id}b`, x + 50, y, b)
	};
}

// ── Step 1: the question ────────────────────────────────────────────────────
function question(): Entities {
	return {
		d: dna(400, 190, 'ATGCCGTAATGC', { form: 'helix', step: 36, twist: 0 }),
		q1: text(400, 300, 'How can one molecule store a whole plant’s instructions…', {
			size: 17,
			bold: false
		}),
		q2: text(400, 335, '…and also copy itself?', { size: 17, bold: false }),
		q: text(400, 390, '?', { size: 34, tone: 'unknown' })
	};
}

// ── Step 2: a nucleotide and the four bases ─────────────────────────────────
function parts(): Entities {
	const out: Entities = {
		...nucleotide('n', 200, 170, 'A'),
		pT: text(130, 95, 'phosphate', { size: 15, tone: 'given' }),
		sT: text(200, 225, 'sugar: deoxyribose', { size: 15, tone: 'unknown' }),
		bT: text(298, 128, 'base', { size: 15 }),
		title: text(200, 50, 'one nucleotide', { size: 18 })
	};
	const bases: [string, string][] = [
		['A', 'adenine'],
		['G', 'guanine'],
		['T', 'thymine'],
		['C', 'cytosine']
	];
	bases.forEach(([b, name], i) => {
		const y = 110 + i * 62;
		Object.assign(out, baseBlock(`k${i}`, 470, y, b));
		out[`k${i}n`] = text(650, y, name, { size: 16, bold: false, anchor: 'start' });
	});
	out.pur = text(600, 380, 'A and G: two rings (purines)', { size: 15, bold: false });
	out.pyr = text(600, 410, 'T and C: one ring (pyrimidines)', { size: 15, bold: false });
	return out;
}

// ── Step 3: a strand ────────────────────────────────────────────────────────
function strand(): Entities {
	const out: Entities = {};
	const seq = 'GATC';
	seq.split('').forEach((b, i) => {
		const y = 90 + i * 85;
		out[`p${i}`] = circle(250, y - 32, 14, { tone: 'given', filled: true });
		out[`pL${i}`] = text(250, y - 32, 'P', { size: 14 });
		out[`ps${i}`] = segment(256, y - 20, 266, y - 14, { tone: 'muted', width: 2.5 });
		out[`s${i}`] = polygon(pentagon(285, y, 22), { tone: 'unknown', fill: 0.3 });
		if (i < seq.length - 1)
			out[`sp${i}`] = segment(278, y + 20, 256, y + 41, { tone: 'muted', width: 2.5 });
		out[`bs${i}`] = segment(307, y, 330, y, { tone: 'muted', width: 2.5 });
		Object.assign(out, baseBlock(`b${i}`, 330, y, b));
	});
	out.top = text(150, 58, '5′ end', { size: 17, tone: 'unknown' });
	out.bot = text(150, 345, '3′ end', { size: 17, tone: 'unknown' });
	out.arr = segment(180, 90, 180, 320, { tone: 'unknown', width: 2.5, arrow: 'end' });
	out.info = panel(
		500,
		90,
		270,
		[
			'Sugar–phosphate–sugar…',
			'forms the backbone',
			'Bases stick out sideways',
			'The order of bases',
			'is the message'
		],
		{
			title: 'A strand of DNA',
			size: 15,
			lineH: 32,
			highlight: 4
		}
	);
	out.note = text(
		400,
		410,
		'5′ and 3′ name two carbon atoms of the sugar, so a strand has a direction',
		{
			size: 15,
			bold: false,
			tone: 'muted'
		}
	);
	return out;
}

// ── Step 4: Chargaff ────────────────────────────────────────────────────────
function chargaff(): Entities {
	const out: Entities = {};
	const data: [string, number][] = [
		['A', 30],
		['T', 30],
		['G', 20],
		['C', 20]
	];
	data.forEach(([b, v], i) => {
		const x = 100 + i * 80;
		const top = 360 - v * 8;
		out[`bar${i}`] = polygon([x, top, x + 56, top, x + 56, 360, x, 360], {
			tone: BASE_TONES[b]!,
			fill: 0.5
		});
		out[`v${i}`] = text(x + 28, top - 18, `${v}%`, { size: 16 });
		out[`l${i}`] = text(x + 28, 385, b, { size: 18 });
	});
	out.axis = segment(85, 360, 430, 360, { tone: 'muted', width: 2 });
	out.ex = text(258, 60, 'an example sample of DNA', { size: 16, bold: false, tone: 'muted' });
	out.info = panel(
		480,
		110,
		290,
		['A = T', 'G = C', 'A + G = T + C', 'but A : G differs', 'from species to species'],
		{
			title: 'Chargaff’s rules',
			size: 17,
			lineH: 34
		}
	);
	return out;
}

// ── Step 5: Franklin's X-ray photograph ─────────────────────────────────────
function xray(): Entities {
	const out: Entities = {
		plate: circle(230, 225, 140, { tone: 'muted', filled: true })
	};
	for (let k = 1; k <= 4; k++) {
		for (const sy of [-1, 1]) {
			for (const sx of [-1, 1]) {
				const x = 230 + sx * k * 20;
				const y = 225 + sy * k * 25;
				out[`d${k}${sy}${sx}`] = segment(x - 7, y, x + 7, y, { tone: 'ink', width: 5 });
			}
		}
	}
	out.t1 = segment(230, 85, 230, 100, { tone: 'ink', width: 6 });
	out.t2 = segment(230, 350, 230, 365, { tone: 'ink', width: 6 });
	out.cap = text(230, 410, 'the X-shaped pattern (sketch)', {
		size: 15,
		bold: false,
		tone: 'muted'
	});
	out.info = panel(
		420,
		80,
		350,
		[
			'The X: the molecule is a helix',
			'Spacing: it repeats every 3.4 nm',
			'Width: about 2 nm, so',
			'probably two strands',
			'Backbone on the outside'
		],
		{
			title: 'What the photograph said',
			size: 16,
			lineH: 34
		}
	);
	out.who = text(595, 330, 'Rosalind Franklin, 1952', { size: 17, tone: 'unknown' });
	out.who2 = text(595, 360, 'King’s College London', { size: 15, bold: false });
	return out;
}

// ── Step 6: the double helix with its sizes ─────────────────────────────────
function helix(twist: number, sizes: boolean): Entities {
	const out: Entities = {
		d: dna(400, 200, 'ATGCCGTAATGC', { form: 'helix', step: 36, twist })
	};
	if (sizes) {
		out.turn = segment(202, 140, 562, 140, { tone: 'accent', width: 2, arrow: 'both' });
		out.turnT = text(382, 115, 'one full turn: about 10 base pairs, 3.4 nm', {
			size: 16,
			tone: 'accent'
		});
		out.wid = segment(170, 166, 170, 234, { tone: 'accent', width: 2, arrow: 'both' });
		out.widT = text(120, 200, '2 nm', { size: 16, tone: 'accent' });
		out.step = segment(562, 262, 598, 262, { tone: 'accent', width: 2, arrow: 'both' });
		out.stepT = text(640, 290, '0.34 nm between pairs', { size: 15, tone: 'accent' });
	}
	out.who = text(400, 360, 'Watson and Crick’s model, 1953', { size: 18, tone: 'unknown' });
	out.who2 = text(400, 395, 'two strands wind round each other; bases inside, backbones outside', {
		size: 15,
		bold: false
	});
	return out;
}

// ── Step 7: the two kinds of pair ───────────────────────────────────────────
function pairs(): Entities {
	const out: Entities = {};
	const row = (id: string, y: number, a: string, b: string, bonds: number) => {
		const left = 170;
		const right = 630;
		out[`${id}l`] = segment(left, y - 40, left, y + 40, { tone: 'unknown', width: 6 });
		out[`${id}r`] = segment(right, y - 40, right, y + 40, { tone: 'unknown', width: 6 });
		const wa = PURINE.has(a) ? 192 : 128;
		Object.assign(out, baseBlock(`${id}a`, left, y, a, 1, 2));
		Object.assign(out, baseBlock(`${id}b`, right, y, b, -1, 2));
		const gx0 = left + wa;
		const gx1 = right - (PURINE.has(b) ? 192 : 128);
		for (let k = 0; k < bonds; k++) {
			const yy = y + (k - (bonds - 1) / 2) * 16;
			out[`${id}h${k}`] = segment(gx0 + 6, yy, gx1 - 6, yy, {
				tone: 'ink',
				width: 2,
				dashed: true
			});
		}
		out[`${id}n`] = text(700, y, `${bonds} H-bonds`, { size: 16, tone: 'accent' });
	};
	row('at', 120, 'A', 'T', 2);
	row('gc', 260, 'G', 'C', 3);
	out.w = segment(170, 340, 630, 340, { tone: 'muted', width: 2, arrow: 'both' });
	out.wT = text(400, 365, 'every pair is the same width: one two-ring base + one one-ring base', {
		size: 15,
		bold: false
	});
	out.bb = text(400, 405, 'violet bars: the two backbones', {
		size: 15,
		bold: false,
		tone: 'muted'
	});
	return out;
}

// ── Step 8: antiparallel ────────────────────────────────────────────────────
function antiparallel(unzip: number): Entities {
	const off = unzip > 0 ? 46 : 0;
	return {
		d: dna(400, 220, 'ATGCCGTAAT', { unzip }),
		t5: text(200, 190 - off, '5′', { size: 18, tone: 'unknown' }),
		t3: text(600, 190 - off, '3′', { size: 18, tone: 'unknown' }),
		b3: text(200, 250 + off, '3′', { size: 18, tone: 'unknown' }),
		b5: text(600, 250 + off, '5′', { size: 18, tone: 'unknown' }),
		ta: segment(260, 140 - off, 540, 140 - off, { tone: 'unknown', width: 2.5, arrow: 'end' }),
		ba: segment(540, 300 + off, 260, 300 + off, { tone: 'unknown', width: 2.5, arrow: 'end' }),
		note: text(
			400,
			405,
			unzip > 0
				? 'each strand fixes the other: A faces T, G faces C'
				: 'the two strands run in opposite directions',
			{
				size: 17,
				tone: unzip > 0 ? 'unknown' : 'ink'
			}
		)
	};
}

// ── Step 10: DNA and RNA ────────────────────────────────────────────────────
function rna(): Entities {
	return {
		tab: table(
			110,
			90,
			[
				['', 'DNA', 'RNA'],
				['Sugar', 'deoxyribose', 'ribose'],
				['Bases', 'A, T, G, C', 'A, U, G, C'],
				['Strands', 'two (double helix)', 'usually one'],
				['Job', 'stores genes', 'copies and helpers']
			],
			{ colW: [140, 220, 220], rowH: 50, size: 17 }
		),
		u: text(400, 380, 'U (uracil) takes the place of T and pairs with A', {
			size: 17,
			tone: 'accent'
		})
	};
}

function recap(): Entities {
	return {
		d: dna(400, 140, 'ATGCCGTAATGC', { form: 'helix', step: 36, twist: 180 }),
		tab: table(
			150,
			250,
			[
				['Pair', 'H-bonds'],
				['A – T', '2'],
				['G – C', '3']
			],
			{ colW: [150, 150], rowH: 40, size: 17 }
		),
		s: panel(500, 250, 220, ['0.34 nm per pair', '10 pairs per turn', '2 nm wide'], {
			size: 16,
			lineH: 32
		})
	};
}

const lesson: LessonInput = {
	id: 'double-helix',
	title: 'The double helix',
	summary:
		'How can one molecule hold a whole plant’s instructions and also copy itself? Build DNA from its parts, follow the clues of Chargaff and Rosalind Franklin, and see the answer in its shape.',
	level: 'intermediate',
	minutes: 9,
	version: 1,
	requires: ['search-for-genetic-material', 'water-and-life'],
	metrics: [
		{ key: 'strands', label: 'Strands' },
		{ key: 'pairing', label: 'Pairing' }
	],
	goals: [
		{ text: 'Name the three parts of a nucleotide', step: 2 },
		{ text: 'Use Chargaff’s rules', step: 4 },
		{ text: 'Describe the double helix and its sizes', step: 6 },
		{ text: 'Explain base pairing and antiparallel strands', step: 8 },
		{ text: 'Say how RNA differs from DNA', step: 10 }
	],
	steps: [
		{
			short: 'Store and copy',
			chapter: 'problem',
			title: 'A molecule with two jobs',
			body: [
				'By 1952 DNA was known to carry genes. That made it a puzzle. It must hold the instructions for a whole plant, from root hair to petal.',
				'And every time a cell divides, it must be copied, letter for letter. What shape could do both?'
			],
			changes: ['+ a stretch of DNA', '+ the question'],
			metrics: { strands: '?', pairing: '?' },
			scene: { entities: question() }
		},
		{
			short: 'Nucleotides',
			chapter: 'explore',
			title: 'The building block: a nucleotide',
			body: [
				'DNA is a chain of units called <b>nucleotides</b>. Each has three parts: a <b>phosphate</b>, a sugar called <b>deoxyribose</b>, and a <b>base</b>.',
				'There are four bases: <b>adenine</b> (A), <b>guanine</b> (G), <b>thymine</b> (T) and <b>cytosine</b> (C). A and G are bigger, with two rings (<b>purines</b>); T and C have one ring (<b>pyrimidines</b>).'
			],
			changes: ['− helix', '+ one nucleotide', '+ the four bases'],
			metrics: { strands: '?', pairing: '?' },
			scene: { entities: parts() }
		},
		{
			short: 'A strand',
			chapter: 'explore',
			title: 'A strand with a direction',
			body: [
				'Nucleotides join sugar to phosphate to sugar, making a long <b>sugar–phosphate backbone</b>. The bases stick out to one side, in any order.',
				'One end of a strand has a free phosphate on the sugar’s 5′ carbon (“five prime”); the other has a free –OH group on its 3′ carbon. So a strand has a direction, from its <b>5′ end</b> to its <b>3′ end</b>. The order of the bases is the message.'
			],
			changes: [
				'− single nucleotide and key',
				'+ four nucleotides joined into a strand',
				'+ 5′ and 3′ ends'
			],
			metrics: { strands: '?', pairing: '?' },
			scene: { entities: strand() }
		},
		{
			short: 'Chargaff’s rules',
			chapter: 'prove',
			title: 'A clue in the counting',
			body: [
				'Around 1950 Erwin Chargaff measured the four bases in DNA from many species. The amounts differed from species to species, yet in every sample <b>A equalled T</b> and <b>G equalled C</b>.',
				'Nobody knew why. The rule hinted that A and T, and G and C, belong together in pairs.'
			],
			changes: ['− strand', '+ bars for A, T, G and C in one sample', '+ Chargaff’s rules'],
			metrics: { strands: '?', pairing: 'A = T, G = C' },
			scene: { entities: chargaff() }
		},
		{
			short: 'Franklin’s X-ray',
			chapter: 'prove',
			title: 'A photograph of a helix',
			body: [
				'At King’s College London, <b>Rosalind Franklin</b> shone X-rays through fibres of DNA. The rays scattered into a pattern on film. Her best picture (1952) showed a clear <b>X</b>, the signature of a helix.',
				'Its spacings gave sizes: a repeat every 3.4 nm and a width of about 2 nm. Her colleague <b>Maurice Wilkins</b> worked on DNA in the same lab.'
			],
			changes: ['− bars', '+ sketch of the X-ray pattern', '+ what it showed'],
			metrics: { strands: '2?', pairing: 'A = T, G = C' },
			scene: { entities: xray() }
		},
		{
			short: 'The model',
			chapter: 'insight',
			title: 'Watson and Crick put it together',
			body: [
				'In 1953 <b>James Watson</b> and <b>Francis Crick</b> in Cambridge combined these clues into a model: two strands twisted into a <b>double helix</b>, like a ladder twisted into a spiral staircase.',
				'The backbones run along the outside. The bases point inward and meet in the middle as the rungs. Each turn holds about 10 base pairs and is 3.4 nm long, so pairs are 0.34 nm apart.'
			],
			callout: {
				kind: 'concept',
				text: 'Watson, Crick and Wilkins shared the 1962 Nobel Prize. Franklin had died in 1958, aged 37, and Nobel Prizes are not given after death. Her data were essential to the model.'
			},
			changes: ['− X-ray sketch', '+ the double helix', '+ its sizes'],
			metrics: { strands: 2, pairing: 'A = T, G = C' },
			scene: { entities: helix(40, true) }
		},
		{
			short: 'Base pairs',
			chapter: 'explore',
			title: 'Why A meets T and G meets C',
			body: [
				'Each rung is one two-ring base paired with a one-ring base, so every rung is the same width. A fits T, held by <b>two hydrogen bonds</b>; G fits C, held by <b>three</b>.',
				'This is <b>complementary base pairing</b>, and it explains Chargaff’s rule: every A has a T opposite it, so there must be as many of each.'
			],
			callout: {
				kind: 'warn',
				text: 'Hydrogen bonds are weak one by one. That is what lets the two strands be pulled apart when DNA is copied or read, while millions of them together hold the helix firmly.'
			},
			changes: ['− helix', '+ an A–T pair with 2 hydrogen bonds', '+ a G–C pair with 3'],
			metrics: { strands: 2, pairing: 'A–T, G–C' },
			scene: { entities: pairs() }
		},
		{
			short: 'Antiparallel',
			chapter: 'explore',
			title: 'Two strands, opposite ways',
			body: [
				'Flatten the helix into a ladder. The two strands run in <b>opposite directions</b>: one goes 5′ → 3′ from left to right, its partner 5′ → 3′ from right to left. They are <b>antiparallel</b>.',
				'Read one strand and you know the other: opposite ATGCCG must sit TACGGC.'
			],
			changes: [
				'− pair diagrams',
				'+ the ladder with its 5′ and 3′ ends',
				'+ arrows for each strand’s direction'
			],
			metrics: { strands: '2, antiparallel', pairing: 'A–T, G–C' },
			scene: { entities: antiparallel(0) }
		},
		{
			short: 'The answer',
			chapter: 'insight',
			title: 'How the shape answers both questions',
			body: [
				'<b>Storing:</b> the bases can come in any order along a strand, so the order can spell any message. A plant’s DNA runs to millions of bases per chromosome.',
				'<b>Copying:</b> pull the strands apart and each one tells you its partner. Watson and Crick saw it at once, writing that the pairing “suggests a possible copying mechanism”.'
			],
			changes: ['~ the ladder unzips from the left'],
			metrics: { strands: 2, pairing: 'A–T, G–C' },
			scene: { entities: antiparallel(0.5) }
		},
		{
			short: 'RNA',
			chapter: 'explore',
			title: 'RNA, DNA’s cousin',
			body: [
				'<b>RNA</b> is built the same way, with three differences. Its sugar is <b>ribose</b>. In place of thymine it has <b>uracil</b> (U), which pairs with A. And it is usually <b>single-stranded</b>.',
				'Cells use RNA mostly as working copies and helpers, as the next lessons show.'
			],
			changes: ['− ladder', '+ table: DNA and RNA compared'],
			metrics: { strands: '2 (RNA: 1)', pairing: 'A–T, G–C' },
			scene: { entities: rna() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A <b>nucleotide</b> = phosphate + deoxyribose + base (A, T, G or C).</li><li><b>Chargaff</b>: A = T and G = C. <b>Franklin</b>’s X-ray photograph showed a helix.</li><li><b>Watson and Crick</b> (1953): a <b>double helix</b> of two <b>antiparallel</b> strands, backbones outside, bases inside.</li><li><b>A–T</b> (2 hydrogen bonds), <b>G–C</b> (3). Pairs 0.34 nm apart, about 10 per turn, 2 nm wide.</li><li>The order of bases stores the message; pairing lets each strand rebuild the other.</li><li><b>RNA</b>: ribose, uracil, usually single-stranded.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: how a cell really copies its DNA, and the experiment with heavy nitrogen that proved how.'
			},
			changes: ['+ the helix and its numbers'],
			metrics: { strands: 2, pairing: 'A–T, G–C' },
			scene: { entities: recap() }
		}
	],
	quiz: [
		{
			kind: 'number',
			question: 'A sample of DNA is 22% adenine. What percentage of it is cytosine?',
			answer: 28,
			unit: '%',
			explain: 'T = A = 22%, so G + C = 56%, and C is half of that: 28%.'
		},
		{
			kind: 'choice',
			question:
				'One strand reads 5′–AGTC–3′. What does the strand opposite it read, written 5′ to 3′?',
			choices: [
				{ text: '5′–TCAG–3′' },
				{ text: '5′–GACT–3′', correct: true },
				{ text: '5′–AGTC–3′' },
				{ text: '5′–UCAG–3′' }
			],
			explain: 'The partner is TCAG running 3′ → 5′; read from its own 5′ end it is GACT.'
		},
		{
			kind: 'choice',
			question: 'Why is every rung of the DNA ladder the same width?',
			choices: [
				{ text: 'All four bases are the same size' },
				{ text: 'Each pair has one two-ring base and one one-ring base', correct: true },
				{ text: 'Hydrogen bonds stretch to fit' }
			],
			explain:
				'A purine always pairs with a pyrimidine (A with T, G with C), so each pair spans the same distance.'
		},
		{
			kind: 'choice',
			question: 'Which of these is found in RNA but not in DNA?',
			choices: [
				{ text: 'Thymine' },
				{ text: 'Deoxyribose' },
				{ text: 'Phosphate' },
				{ text: 'Uracil', correct: true }
			],
			explain: 'RNA has uracil in place of thymine, and ribose in place of deoxyribose.'
		}
	]
};

export default lesson;
