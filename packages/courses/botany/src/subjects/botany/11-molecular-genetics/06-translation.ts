import type { Entity, Tone } from '@dfs/engine';
import { complement, mrna } from '@dfs/kit-bio-2d';
import { circle, panel, polygon, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/botany/README.md, module 11, translation.
 * Facts (NCERT Class 12 "Molecular Basis of Inheritance" 6.7; Campbell
 * ch. 17): tRNA is the adapter: anticodon loop pairs with the codon, the
 * amino acid is attached at its 3′ end (cloverleaf in two dimensions,
 * L-shaped in three). Aminoacyl-tRNA synthetases, one for each amino acid,
 * load ("charge") tRNAs using ATP. Ribosome: large and small subunits;
 * bacteria 70S (50S + 30S), eukaryotic cytoplasm 80S (60S + 40S),
 * chloroplasts and mitochondria 70S. Sites A (incoming aminoacyl-tRNA),
 * P (tRNA holding the chain), E (exit). Initiation at AUG with the
 * initiator tRNA carrying Met (formyl-Met in bacteria) in the P site;
 * elongation; peptide bond formed by the rRNA of the large subunit
 * (peptidyl transferase, a ribozyme); termination: stop codon in the A
 * site, a release factor frees the chain. Polysome. Rate: roughly 15–20
 * amino acids a second in fast-growing E. coli, slower in eukaryotes.
 * Built from generic shapes: tRNA, synthetase, ribosome with E/P/A sites,
 * release factor, polysome.
 */

type Entities = Record<string, Entity>;

const SEQ = 'AUGGCUAAAGGCUAA';
const MY = 330;
/** Centre x of codon c on the mRNA drawn at x = 400. */
const cx = (c: number) => 400 - (SEQ.length * 30) / 2 + (c * 3 + 1.5) * 30;

/** A tRNA standing on codon c: anticodon at the bottom, amino-acid end at the top. */
function trna(
	id: string,
	c: number,
	opts: { aa?: string; tone?: Tone; lift?: number } = {}
): Entities {
	const x = cx(c);
	const lift = opts.lift ?? 0;
	const tone = opts.tone ?? 'teal';
	const codon = SEQ.slice(c * 3, c * 3 + 3);
	const anti = complement(codon).replace(/T/g, 'U');
	const yb = MY - 30 - lift;
	const out: Entities = {
		[`${id}a`]: polygon([x - 42, yb - 22, x + 42, yb - 22, x + 42, yb, x - 42, yb], {
			tone,
			fill: 0.3
		}),
		[`${id}at`]: text(x, yb - 11, anti, { size: 14 }),
		[`${id}s`]: segment(x, yb - 22, x, yb - 95, { tone, width: 5 }),
		[`${id}l1`]: circle(x - 17, yb - 58, 10, { tone }),
		[`${id}l2`]: circle(x + 17, yb - 58, 10, { tone })
	};
	if (opts.aa) {
		out[`${id}x`] = circle(x, yb - 112, 17, { tone: 'given', filled: true });
		out[`${id}xt`] = text(x, yb - 112, opts.aa, { size: 14 });
	}
	return out;
}

/** The ribosome with its sites over codons p−1 (E), p (P), p+1 (A). */
function ribosome(p: number, sites = true): Entities {
	const x = cx(p);
	const big: number[] = [];
	const small: number[] = [];
	for (let i = 0; i < 28; i++) {
		const a = (i / 28) * Math.PI * 2;
		big.push(Math.round(x + 150 * Math.cos(a)), Math.round(225 + 85 * Math.sin(a)));
		small.push(Math.round(x + 140 * Math.cos(a)), Math.round(MY + 40 + 22 * Math.sin(a)));
	}
	const out: Entities = {
		rbL: polygon(big, { tone: 'muted', fill: 0.12 }),
		rbS: polygon(small, { tone: 'muted', fill: 0.2 })
	};
	if (sites)
		(['E', 'P', 'A'] as const).forEach((s, i) => {
			out[`site${s}`] = text(cx(p - 1 + i), 160, s, { size: 18, tone: 'accent' });
		});
	return out;
}

function strandRow(): Entities {
	return {
		m: mrna(400, MY, SEQ),
		m5: text(150, MY, '5′', { size: 16, tone: 'teal' }),
		m3: text(650, MY, '3′', { size: 16, tone: 'teal' })
	};
}

/** Amino acids already joined, hanging from the P-site tRNA top (chain grows up and left). */
function chain(c: number, names: string[], lift = 0): Entities {
	const out: Entities = {};
	const x = cx(c);
	const y0 = MY - 30 - lift - 112;
	names.forEach((n, i) => {
		const k = names.length - 1 - i;
		const px = x - k * 30;
		const py = y0 - k * 20;
		out[`ch${i}`] = circle(px, py, 17, { tone: 'given', filled: true });
		out[`ch${i}t`] = text(px, py, n, { size: 14 });
		if (k > 0)
			out[`ch${i}b`] = segment(px + 13, py + 9, px + 18, py + 12, { tone: 'ink', width: 3 });
	});
	return out;
}

// ── Step 1 ──────────────────────────────────────────────────────────────────
function opening(r: number): Entities {
	return {
		m: mrna(400, 300, SEQ, { ribosome: r }),
		q: text(
			400,
			410,
			r === 0 ? 'How does the ribosome turn codons into a chain?' : 'Met–Ala–Lys–Gly, then stop',
			{
				size: 17,
				tone: r === 0 ? 'ink' : 'given'
			}
		),
		qq: text(150, 110, r === 0 ? '?' : '', { size: 30, tone: 'unknown' })
	};
}

// ── Step 2: tRNA ────────────────────────────────────────────────────────────
function adapter(): Entities {
	return {
		...strandRow(),
		...trna('t', 0, { aa: 'Met' }),
		aaT: text(250, 188, 'amino acid (3′ end)', { size: 15, anchor: 'start', tone: 'given' }),
		acT: text(270, 288, 'anticodon UAC', { size: 15, anchor: 'start', tone: 'teal' }),
		cT: text(cx(0), 380, 'codon AUG', { size: 15, tone: 'teal' }),
		info: panel(
			470,
			80,
			300,
			[
				'One end pairs with a codon',
				'The other end carries',
				'the matching amino acid',
				'Flat: a cloverleaf',
				'In 3D: an L shape'
			],
			{
				title: 'Transfer RNA: the adapter',
				size: 15,
				lineH: 30
			}
		)
	};
}

// ── Step 3: charging ────────────────────────────────────────────────────────
function charging(): Entities {
	const blob: number[] = [];
	for (let i = 0; i < 20; i++) {
		const a = (i / 20) * Math.PI * 2;
		const r = 70 + 8 * Math.sin(a * 3);
		blob.push(Math.round(210 + r * Math.cos(a)), Math.round(210 + r * 0.8 * Math.sin(a)));
	}
	return {
		enz: polygon(blob, { tone: 'accent', fill: 0.2 }),
		enzT: text(210, 100, 'aminoacyl-tRNA synthetase', { size: 16, tone: 'accent' }),
		in1: circle(170, 200, 17, { tone: 'given', filled: true }),
		in1t: text(170, 200, 'Met', { size: 14 }),
		in2: text(250, 210, 'tRNA', { size: 16, tone: 'teal' }),
		atp: text(210, 330, '+ ATP for energy', { size: 16, bold: false }),
		arr: segment(310, 210, 420, 210, { tone: 'muted', width: 3, arrow: 'end' }),
		out1: circle(560, 120, 17, { tone: 'given', filled: true }),
		out1t: text(560, 120, 'Met', { size: 14 }),
		outS: segment(560, 137, 560, 230, { tone: 'teal', width: 5 }),
		outL1: circle(543, 190, 10, { tone: 'teal' }),
		outL2: circle(577, 190, 10, { tone: 'teal' }),
		outA: polygon([518, 230, 602, 230, 602, 252, 518, 252], { tone: 'teal', fill: 0.3 }),
		outAt: text(560, 241, 'UAC', { size: 14 }),
		outT: text(560, 290, 'a charged tRNA', { size: 16 }),
		n: text(400, 395, 'one synthetase for each of the 20 amino acids', { size: 16, tone: 'accent' })
	};
}

// ── Step 4: the ribosome ────────────────────────────────────────────────────
function machine(): Entities {
	return {
		...strandRow(),
		...ribosome(1),
		lT: text(cx(1), 245, 'large subunit', { size: 16, tone: 'muted' }),
		sT: text(cx(1), 405, 'small subunit', { size: 16, tone: 'muted' }),
		k: panel(570, 40, 210, ['E: exit', 'P: holds the chain', 'A: next tRNA enters'], {
			size: 15,
			lineH: 30
		})
	};
}

// ── Steps 5–8 ───────────────────────────────────────────────────────────────
function initiation(): Entities {
	return {
		...strandRow(),
		...ribosome(0),
		...trna('t0', 0, { aa: 'Met' }),
		n: text(620, 120, 'start codon AUG in the P site', { size: 15, tone: 'accent' })
	};
}

function elongation(bonded: boolean): Entities {
	return {
		...strandRow(),
		...ribosome(0),
		...trna('t0', 0, { aa: bonded ? undefined : 'Met' }),
		...trna('t1', 1, { aa: bonded ? undefined : 'Ala' }),
		...(bonded ? chain(1, ['Met', 'Ala']) : {}),
		n: text(
			620,
			100,
			bonded ? 'peptide bond made: Met joins Ala' : 'Ala-tRNA arrives in the A site',
			{
				size: 15,
				tone: 'accent'
			}
		)
	};
}

function translocation(): Entities {
	return {
		...strandRow(),
		...ribosome(1),
		...trna('t0', 0, { lift: 40 }),
		...trna('t1', 1),
		...chain(1, ['Met', 'Ala']),
		n: text(640, 100, 'ribosome moves one codon;', { size: 15, tone: 'accent' }),
		n2: text(640, 125, 'empty tRNA leaves from E', { size: 15, tone: 'accent' })
	};
}

function termination(): Entities {
	return {
		...strandRow(),
		...ribosome(3),
		...trna('t3', 3),
		...chain(3, ['Met', 'Ala', 'Lys', 'Gly']),
		rf: polygon([cx(4) - 34, 200, cx(4) + 34, 200, cx(4) + 34, 300, cx(4) - 34, 300], {
			tone: 'error',
			fill: 0.3
		}),
		rfT: text(cx(4) + 50, 120, 'release factor', { size: 15, tone: 'error' }),
		n: text(250, 420, 'stop codon UAA: the chain is set free', { size: 15, tone: 'error' })
	};
}

// ── Step 9: polysome ────────────────────────────────────────────────────────
function polysome(): Entities {
	const out: Entities = {
		m: polygon([60, 260, 200, 240, 340, 270, 480, 245, 620, 265, 740, 250], {
			tone: 'teal',
			open: true,
			fill: 0,
			width: 5
		}),
		m5: text(45, 260, '5′', { size: 16, tone: 'teal' }),
		m3: text(760, 250, '3′', { size: 16, tone: 'teal' })
	};
	const xs = [150, 290, 430, 570, 700];
	const ys = [247, 258, 254, 258, 256];
	xs.forEach((x, i) => {
		out[`rb${i}`] = circle(x, ys[i]! - 12, 26, { tone: 'muted', filled: true });
		const len = 20 + i * 22;
		out[`c${i}`] = polygon(
			[x, ys[i]! - 38, x - 10, ys[i]! - 38 - len * 0.5, x + 8, ys[i]! - 38 - len],
			{
				tone: 'given',
				open: true,
				fill: 0,
				width: 4
			}
		);
	});
	out.dir = segment(300, 340, 520, 340, { tone: 'muted', width: 2.5, arrow: 'end' });
	out.dirT = text(410, 370, 'ribosomes move 5′ → 3′; those nearer 3′ have longer chains', {
		size: 16,
		bold: false
	});
	out.t = text(400, 60, 'a polysome: many ribosomes on one mRNA', { size: 18 });
	return out;
}

function recap(): Entities {
	return {
		tab: table(
			90,
			60,
			[
				['Stage', 'What happens'],
				['initiation', 'subunits meet at AUG; Met-tRNA in P'],
				['elongation', 'tRNA enters A; rRNA makes the bond; move on'],
				['termination', 'stop codon in A; release factor frees the chain']
			],
			{ colW: [170, 450], rowH: 54, size: 16 }
		),
		n: text(400, 330, 'tRNA = adapter; synthetases load the right amino acid', { size: 16 }),
		n2: text(400, 370, 'ribosome sites: E, P, A', { size: 16, tone: 'accent' })
	};
}

const lesson: LessonInput = {
	id: 'translation',
	title: 'Translation: building a protein',
	summary:
		'A ribosome reads an mRNA codon by codon and strings amino acids into a protein, many each second. Meet the adapter molecule, the machine and the three stages of the build.',
	level: 'intermediate',
	minutes: 10,
	version: 1,
	requires: ['genetic-code'],
	metrics: [
		{ key: 'chain', label: 'Chain' },
		{ key: 'stage', label: 'Stage' }
	],
	goals: [
		{ text: 'Explain how tRNA links codons to amino acids', step: 2 },
		{ text: 'Name the ribosome’s subunits and sites', step: 4 },
		{ text: 'Describe initiation, elongation and termination', step: 8 },
		{ text: 'Explain what a polysome is', step: 9 }
	],
	steps: [
		{
			short: 'A fast reader',
			chapter: 'problem',
			title: 'Reading a message into a chain',
			body: [
				'In a fast-growing bacterium, a ribosome adds roughly 15 to 20 amino acids to a protein every second; in plant and animal cells it is slower.',
				'But a codon is three bases and an amino acid is a different kind of molecule altogether. Nothing about UUU looks like phenylalanine. How does the ribosome match them?'
			],
			changes: ['+ an mRNA with a ribosome at the start', '+ the question'],
			metrics: { chain: '?', stage: '?' },
			scene: { entities: opening(0) }
		},
		{
			short: 'The adapter',
			chapter: 'explore',
			title: 'Transfer RNA, the adapter',
			body: [
				'The match is made by <b>transfer RNA</b> (tRNA), a short RNA folded on itself. At one end are three bases, the <b>anticodon</b>, which pair with a codon. At the other end, its 3′ end, it carries one amino acid.',
				'A tRNA with anticodon UAC pairs with the codon AUG, and carries methionine.'
			],
			changes: ['− ribosome', '+ a tRNA standing on the codon AUG'],
			metrics: { chain: '?', stage: '?' },
			scene: { entities: adapter() }
		},
		{
			short: 'Loading tRNA',
			chapter: 'explore',
			title: 'Loading the right amino acid',
			body: [
				'Who puts the right amino acid on each tRNA? A family of enzymes, the <b>aminoacyl-tRNA synthetases</b>, one for each amino acid. Each fits only its own amino acid and its own tRNAs.',
				'Using energy from ATP, the enzyme attaches the amino acid: the tRNA is now <b>charged</b>. These enzymes are where the code is really “read”.'
			],
			changes: ['− mRNA', '+ synthetase joining methionine to its tRNA'],
			metrics: { chain: '?', stage: 'charging' },
			scene: { entities: charging() }
		},
		{
			short: 'The ribosome',
			chapter: 'explore',
			title: 'The ribosome: two parts, three sites',
			body: [
				'A <b>ribosome</b> is made of rRNA and proteins, in a <b>large</b> and a <b>small subunit</b>. The mRNA runs between them.',
				'Inside are three places for tRNAs: the <b>A site</b>, where each new tRNA arrives; the <b>P site</b>, which holds the tRNA carrying the growing chain; and the <b>E site</b>, where empty tRNAs exit.'
			],
			callout: {
				kind: 'concept',
				text: 'Bacterial ribosomes are 70S (50S + 30S); those in the cytoplasm of plant cells are 80S (60S + 40S). Chloroplasts and mitochondria have 70S ribosomes, like bacteria. S (svedberg) measures how fast a particle settles when spun, so the numbers do not simply add up.'
			},
			changes: ['− synthetase', '+ ribosome on the mRNA with sites E, P, A'],
			metrics: { chain: '?', stage: '?' },
			scene: { entities: machine() }
		},
		{
			short: 'Initiation',
			chapter: 'explore',
			title: 'Initiation: finding the start',
			body: [
				'The small subunit binds the mRNA near its 5′ end and finds the <b>start codon AUG</b>. The first tRNA, carrying methionine, pairs with it.',
				'Then the large subunit joins, with the methionine tRNA sitting in the <b>P site</b>. The A site now faces the next codon, GCU.'
			],
			changes: ['~ ribosome at the start codon', '+ Met-tRNA in the P site'],
			metrics: { chain: 'Met', stage: 'initiation' },
			scene: { entities: initiation() }
		},
		{
			short: 'Elongation',
			chapter: 'explore',
			title: 'Elongation: a new tRNA arrives',
			body: [
				'A charged tRNA whose anticodon matches the codon in the A site, here CGA for GCU, slips in. It carries alanine.',
				'Now two amino acids sit side by side: methionine in the P site and alanine in the A site.'
			],
			changes: ['+ Ala-tRNA in the A site'],
			metrics: { chain: 'Met', stage: 'elongation' },
			scene: { entities: elongation(false) }
		},
		{
			short: 'The bond',
			chapter: 'insight',
			title: 'The bond, made by RNA',
			body: [
				'The methionine is moved on to the alanine and joined to it by a <b>peptide bond</b>. The chain now hangs from the tRNA in the A site.',
				'The catalyst is not a protein. It is the <b>rRNA</b> of the large subunit: an RNA that works as an enzyme, a <b>ribozyme</b>.'
			],
			callout: {
				kind: 'warn',
				text: 'A common belief is that every enzyme is a protein. The ribosome’s peptide-bond maker is RNA, a hint that RNA may have done many jobs in early life.'
			},
			changes: ['~ Met joined to Ala by a peptide bond'],
			metrics: { chain: 'Met–Ala', stage: 'elongation' },
			scene: { entities: elongation(true) }
		},
		{
			short: 'Move and repeat',
			chapter: 'explore',
			title: 'Move one codon, repeat',
			body: [
				'The ribosome shifts one codon toward the 3′ end. The empty tRNA moves to the <b>E site</b> and leaves; the tRNA holding the chain moves to the <b>P site</b>; the A site is free for the next codon, AAA.',
				'Arrive, bond, move: the cycle repeats once for every codon.'
			],
			changes: [
				'~ ribosome one codon along',
				'~ empty tRNA in E, leaving',
				'~ chain-holding tRNA in P'
			],
			metrics: { chain: 'Met–Ala', stage: 'elongation' },
			scene: { entities: translocation() }
		},
		{
			short: 'Termination',
			chapter: 'explore',
			title: 'Termination: the stop codon',
			body: [
				'When a <b>stop codon</b> (here UAA) reaches the A site, no tRNA matches it. A protein called a <b>release factor</b> binds there instead.',
				'The finished chain is released, and the two subunits separate, ready to start again. The chain folds into its working shape.'
			],
			changes: [
				'~ ribosome at the stop codon',
				'+ release factor in the A site',
				'~ chain Met–Ala–Lys–Gly'
			],
			metrics: { chain: 'Met–Ala–Lys–Gly', stage: 'termination' },
			scene: { entities: termination() }
		},
		{
			short: 'Polysomes',
			chapter: 'insight',
			title: 'Many ribosomes, one message',
			body: [
				'A cell rarely waits for one ribosome to finish. As soon as the start codon is free, another ribosome begins. One mRNA may carry many ribosomes at once: a <b>polysome</b>.',
				'So each mRNA copy makes many protein molecules, and the speed of a single ribosome is multiplied many times over.'
			],
			changes: ['− close-up', '+ a polysome: five ribosomes on one mRNA'],
			metrics: { chain: 'many at once', stage: 'polysome' },
			scene: { entities: polysome() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>tRNA</b> is the adapter: <b>anticodon</b> pairs with the codon; the amino acid rides at its 3′ end.</li><li><b>Aminoacyl-tRNA synthetases</b> load the right amino acid, using ATP.</li><li>Ribosome: large and small subunits; <b>A</b>, <b>P</b> and <b>E</b> sites; 70S in bacteria, 80S in the plant cytoplasm.</li><li><b>Initiation</b> at AUG; <b>elongation</b> (peptide bond made by rRNA, a <b>ribozyme</b>); <b>termination</b> at a stop codon with a <b>release factor</b>.</li><li>Many ribosomes on one mRNA form a <b>polysome</b>.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: every cell has every gene, so why is a leaf cell not a root cell? Switching genes on and off.'
			},
			changes: ['+ table of the three stages'],
			metrics: { chain: 'protein', stage: 'done' },
			scene: { entities: recap() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'An mRNA codon reads 5′–GGC–3′. Which anticodon (written 3′ to 5′) pairs with it?',
			choices: [
				{ text: '3′–CCG–5′', correct: true },
				{ text: '3′–GGC–5′' },
				{ text: '3′–CCU–5′' },
				{ text: '3′–GCC–5′' }
			],
			explain: 'G pairs with C and C with G, base by base, so the anticodon reads CCG.'
		},
		{
			kind: 'choice',
			question: 'Which site of the ribosome holds the tRNA carrying the growing chain?',
			choices: [{ text: 'A site' }, { text: 'E site' }, { text: 'P site', correct: true }],
			explain: 'The P site holds the chain; new tRNAs enter at A and empty ones leave from E.'
		},
		{
			kind: 'number',
			question:
				'An mRNA has a start codon, then 99 more codons for amino acids, then a stop codon. How many amino acids are in the chain made?',
			answer: 100,
			explain:
				'The start codon adds methionine, the next 99 codons add one each, and the stop codon adds none.'
		},
		{
			kind: 'choice',
			question: 'What makes the peptide bond between amino acids on the ribosome?',
			choices: [
				{ text: 'The tRNA in the E site' },
				{ text: 'The rRNA of the large subunit', correct: true },
				{ text: 'The release factor' },
				{ text: 'The mRNA itself' }
			],
			explain: 'Ribosomal RNA acts as the catalyst: the ribosome is a ribozyme.'
		}
	]
};

export default lesson;
