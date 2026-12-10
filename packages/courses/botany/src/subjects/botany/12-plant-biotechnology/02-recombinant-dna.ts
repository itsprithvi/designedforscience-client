import type { Entity, Tone } from '@dfs/engine';
import { BASE_TONES, dna, microbe } from '@dfs/kit-bio-2d';
import { circle, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/botany/README.md, module 12, recombinant-dna.
 * The cut DNA with sticky ends is built from text letters and segments (the
 * kit's `dna` ladder is always fully paired), so the two pieces can move
 * apart with the same ids. The plasmid map, petri dishes and the phage are
 * generic shapes too.
 *
 * Facts (NCERT Class 12, ch. 9; Campbell): Cohen and Boyer's plasmid
 * experiment was published in 1973 (NCERT gives 1972, when it began).
 * EcoRI: E = Escherichia, co = coli, R = strain RY13, I = first enzyme found
 * in it. Site 5′-GAATTC-3′, cut between G and A on both strands, leaving
 * 5′-AATT overhangs (sticky ends). Bacteria protect their own DNA by
 * methylating the sites. pBR322: ori, rop, ampR, tetR; inserting at the BamHI
 * site in tetR inactivates it. Transformation: Ca²⁺, ice, 42 °C heat shock,
 * ice. Blue-white: lacZ (β-galactosidase) disrupted by the insert, so
 * recombinant colonies stay white on a chromogenic substrate (X-gal).
 */

type Entities = Record<string, Entity>;

const STEP = 38;
const X0 = 400 - 4.5 * STEP;
const TOP = 190;
const BOT = 270;

const COMP: Record<string, string> = { A: 'T', T: 'A', G: 'C', C: 'G' };

/**
 * One piece of double-stranded DNA drawn letter by letter. `top` and `bot`
 * are the index ranges [from, to] (inclusive) of bases on each strand; pairs
 * present on both strands get a hydrogen-bond line.
 */
function piece(
	p: string,
	seq: string,
	top: [number, number],
	bot: [number, number],
	dx: number,
	tone: Tone,
	hl = false
): Entities {
	const out: Entities = {};
	const X = (i: number) => X0 + i * STEP + dx;
	for (let i = top[0]; i <= top[1]; i++)
		out[`${p}t${i}`] = text(X(i), TOP, seq[i]!, {
			size: 20,
			tone: hl && i >= 2 && i <= 7 ? 'ink' : BASE_TONES[seq[i] as 'A']
		});
	for (let i = bot[0]; i <= bot[1]; i++) {
		const b = COMP[seq[i]!]!;
		out[`${p}b${i}`] = text(X(i), BOT, b, {
			size: 20,
			tone: hl && i >= 2 && i <= 7 ? 'ink' : BASE_TONES[b as 'A']
		});
	}
	for (let i = Math.max(top[0], bot[0]); i <= Math.min(top[1], bot[1]); i++)
		out[`${p}h${i}`] = segment(X(i), TOP + 16, X(i), BOT - 16, {
			width: 1.5,
			dashed: true,
			tone: 'muted'
		});
	out[`${p}bt`] = segment(X(top[0]) - 14, TOP - 20, X(top[1]) + 14, TOP - 20, { width: 5, tone });
	out[`${p}bb`] = segment(X(bot[0]) - 14, BOT + 20, X(bot[1]) + 14, BOT + 20, { width: 5, tone });
	return out;
}

const SEQ = 'TAGAATTCGA';

function ends(dxL: number, dxR: number): Entities {
	return {
		e5: text(X0 + dxL - 40, TOP - 20, '5′', { size: 16, tone: 'muted' }),
		e3: text(X0 + 9 * STEP + dxR + 40, TOP - 20, '3′', { size: 16, tone: 'muted' }),
		e3b: text(X0 + dxL - 40, BOT + 20, '3′', { size: 16, tone: 'muted' }),
		e5b: text(X0 + 9 * STEP + dxR + 40, BOT + 20, '5′', { size: 16, tone: 'muted' })
	};
}

// ── Step 1 ───────────────────────────────────────────────────────────────────
function opening(): Entities {
	return {
		d1: dna(200, 110, 'ATGGAATTCCTA', {
			s: 1,
			step: 28,
			letters: false,
			label: 'DNA from one source'
		}),
		d2: dna(600, 110, 'GCAGAATTCTTG', {
			s: 1,
			step: 28,
			letters: false,
			label: 'DNA from another'
		}),
		a1: segment(250, 190, 360, 270, { arrow: 'end', width: 2.5, tone: 'muted' }),
		a2: segment(550, 190, 440, 270, { arrow: 'end', width: 2.5, tone: 'muted' }),
		q: text(400, 250, '?', { size: 44, tone: 'unknown' }),
		bac: microbe(400, 345, 'bacillus', { s: 0.45, hide: ['flagellum', 'pili'] }),
		bacL: text(400, 412, 'one bacterium, 1973', { size: 15, bold: false })
	};
}

// ── Step 2: bacteria vs viruses ──────────────────────────────────────────────
function phage(x: number, y: number): Entities {
	return {
		phH: polygon(
			[x, y - 30, x + 22, y - 18, x + 22, y + 6, x, y + 18, x - 22, y + 6, x - 22, y - 18],
			{
				tone: 'unknown',
				fill: 0.3,
				width: 2
			}
		),
		phT: rect(x - 5, y + 18, 10, 36, { tone: 'muted', fill: 0.4, width: 1.5 }),
		phL1: segment(x, y + 54, x - 20, y + 74, { width: 2, tone: 'muted' }),
		phL2: segment(x, y + 54, x + 20, y + 74, { width: 2, tone: 'muted' })
	};
}

function defence(): Entities {
	return {
		bac: microbe(330, 260, 'bacillus', { s: 0.9, hide: ['flagellum', 'pili', 'plasmids'] }),
		...phage(330, 90),
		phLab: text(190, 90, 'virus (phage)', { size: 16, tone: 'unknown' }),
		inj: segment(330, 168, 330, 215, { arrow: 'end', width: 2.5, tone: 'unknown', dashed: true }),
		vd1: segment(290, 245, 315, 260, { width: 4, tone: 'unknown' }),
		vd2: segment(345, 262, 370, 248, { width: 4, tone: 'unknown' }),
		cutL: text(330, 375, 'viral DNA cut to pieces', { size: 16, tone: 'error' }),
		own: panel(
			560,
			110,
			215,
			['enzyme cuts at one', 'short sequence', 'own DNA: marked with', 'methyl groups, not cut'],
			{
				title: 'Restriction enzyme',
				size: 15,
				lineH: 32
			}
		)
	};
}

// ── Step 3–4: EcoRI ──────────────────────────────────────────────────────────
function site(cut: number, hl: boolean): Entities {
	const dx = cut * 55;
	const base: Entities =
		cut > 0
			? {
					...piece('L', SEQ, [0, 2], [0, 6], -dx, 'teal'),
					...piece('R', SEQ, [3, 9], [7, 9], dx, 'teal')
				}
			: piece('L', SEQ, [0, 9], [0, 9], 0, 'teal', hl);
	return {
		...base,
		...ends(cut > 0 ? -dx : 0, cut > 0 ? dx : 0),
		box:
			hl && cut === 0
				? rect(X0 + 2 * STEP - 18, TOP - 34, 6 * STEP - 2, BOT - TOP + 68, {
						tone: 'accent',
						width: 2,
						dashed: true
					})
				: rect(0, 0, 0, 0, { alpha: 0 }),
		head: text(
			400,
			70,
			cut > 0
				? 'EcoRI cuts between G and A on each strand'
				: 'EcoRI site: GAATTC on both strands, read 5′ → 3′',
			{
				size: 18,
				tone: 'accent'
			}
		),
		foot: text(
			400,
			380,
			cut > 0
				? 'single-stranded AATT tails: sticky ends'
				: 'top: GAATTC left to right · bottom: GAATTC right to left',
			{ size: 16, tone: cut > 0 ? 'result' : 'ink' }
		)
	};
}

// ── Step 5: paste ────────────────────────────────────────────────────────────
const GENE = 'TAGAATTCTG';

function paste(join: number): Entities {
	const dx = (1 - join) * 70;
	return {
		...piece('L', SEQ, [0, 2], [0, 6], -dx, 'teal'),
		...piece('G', GENE, [3, 9], [7, 9], dx, 'unknown'),
		...ends(-dx, dx),
		head: text(
			400,
			70,
			join > 0 ? 'sticky ends pair up; DNA ligase seals the gaps' : 'same enzyme, same sticky ends',
			{
				size: 18,
				tone: 'accent'
			}
		),
		pL: text(X0 + 1 * STEP - dx, 345, 'plasmid DNA', { size: 16, tone: 'teal' }),
		gL: text(X0 + 7 * STEP + dx, 345, 'new gene', { size: 16, tone: 'unknown' }),
		lig1: circle(X0 + 2.5 * STEP, TOP - 20, join > 0 ? 9 : 0.1, {
			tone: 'result',
			filled: true,
			alpha: join
		}),
		lig2: circle(X0 + 6.5 * STEP, BOT + 20, join > 0 ? 9 : 0.1, {
			tone: 'result',
			filled: true,
			alpha: join
		}),
		ligL: text(400, 395, join > 0 ? 'green dots: joints sealed by ligase' : ' ', {
			size: 15,
			tone: 'result'
		})
	};
}

// ── Step 6: the vector ───────────────────────────────────────────────────────
function arcPts(cx: number, cy: number, r: number, a0: number, a1: number): number[] {
	const out: number[] = [];
	for (let k = 0; k <= 16; k++) {
		const a = ((a0 + ((a1 - a0) * k) / 16) * Math.PI) / 180;
		out.push(cx + Math.cos(a) * r, cy - Math.sin(a) * r);
	}
	return out;
}

function plasmid(cx: number, cy: number, r: number, insert: boolean): Entities {
	return {
		ring: circle(cx, cy, r, { tone: 'teal' }),
		ori: polygon(arcPts(cx, cy, r, 200, 240), { open: true, width: 10, tone: 'unknown' }),
		amp: polygon(arcPts(cx, cy, r, 280, 340), { open: true, width: 10, tone: 'error' }),
		tet: polygon(arcPts(cx, cy, r, 30, 100), { open: true, width: 10, tone: 'blue' }),
		ins: polygon(arcPts(cx, cy, r, 55, insert ? 75 : 56), {
			open: true,
			width: 14,
			tone: 'given',
			alpha: insert ? 1 : 0
		})
	};
}

function vector(): Entities {
	const cx = 260;
	const cy = 225;
	const r = 110;
	return {
		...plasmid(cx, cy, r, false),
		oriL: text(cx - 150, cy + 85, 'ori: origin of', { size: 15, tone: 'unknown' }),
		oriL2: text(cx - 150, cy + 107, 'replication', { size: 15, tone: 'unknown' }),
		ampL: text(cx + 105, cy + 125, 'ampR', { size: 16, tone: 'error' }),
		tetL: text(cx + 115, cy - 110, 'tetR', { size: 16, tone: 'blue' }),
		siteM: segment(cx + 64, cy - 92, cx + 80, cy - 114, { width: 2, tone: 'ink' }),
		siteL: text(cx - 20, cy - 140, 'BamHI site', { size: 15 }),
		name: text(cx, cy, 'pBR322', { size: 18, tone: 'teal' }),
		info: panel(
			470,
			90,
			300,
			[
				'ori: copied inside the cell',
				'marker: shows which cells',
				'took it (ampR, tetR)',
				'cloning site: one cut by',
				'a chosen enzyme'
			],
			{ title: 'A good vector has', size: 15, lineH: 34 }
		)
	};
}

// ── Step 7: transformation ───────────────────────────────────────────────────
function transform(): Entities {
	return {
		bac: microbe(220, 230, 'bacillus', { s: 0.8, hide: ['flagellum', 'pili', 'plasmids'] }),
		pin: circle(220, 140, 26, { tone: 'teal' }),
		pinG: polygon(arcPts(220, 140, 26, 40, 100), { open: true, width: 6, tone: 'given' }),
		pinA: segment(220, 168, 220, 205, { arrow: 'end', width: 2.5, tone: 'teal' }),
		pinL: text(220, 100, 'recombinant plasmid', { size: 15, tone: 'teal' }),
		steps: panel(
			450,
			100,
			320,
			[
				'1. soak cells in calcium salt',
				'2. add DNA, keep on ice',
				'3. 42 °C for a moment (heat shock)',
				'4. back on ice'
			],
			{ title: 'Making E. coli take up DNA', size: 15, lineH: 36 }
		),
		few: text(400, 380, 'Only a small fraction of the cells take a plasmid in', {
			size: 15,
			bold: false
		})
	};
}

// ── Steps 8–9: plates ────────────────────────────────────────────────────────
function dish(p: string, cx: number, cy: number, cols: [number, number, Tone][]): Entities {
	const out: Entities = { [`${p}d`]: circle(cx, cy, 95, { tone: 'muted' }) };
	cols.forEach(([x, y, t], i) => {
		out[`${p}c${i}`] = circle(cx + x, cy + y, 11, { tone: t, filled: p !== 'B' || t === 'blue' });
	});
	return out;
}

const SPOTS: [number, number][] = [
	[-40, -40],
	[20, -55],
	[50, -10],
	[-10, 5],
	[-55, 20],
	[25, 45],
	[-20, 55],
	[60, 35]
];

function select(): Entities {
	return {
		...dish(
			'A',
			230,
			220,
			SPOTS.map(([x, y]) => [x, y, 'muted'] as [number, number, Tone])
		),
		aL: text(230, 340, 'ampicillin plate', { size: 16, tone: 'error' }),
		aL2: text(230, 365, 'all 8 took the plasmid', { size: 15, bold: false }),
		arr: segment(345, 220, 450, 220, { arrow: 'end', width: 2.5, tone: 'muted' }),
		arrL: text(398, 195, 'copy', { size: 14, bold: false }),
		...dish(
			'T',
			570,
			220,
			SPOTS.map(([x, y]) => [x, y, 'muted'] as [number, number, Tone]).filter((_, i) => i % 3 === 0)
		),
		tL: text(570, 340, 'tetracycline plate', { size: 16, tone: 'blue' }),
		tL2: text(570, 365, 'missing ones: gene inside tetR', { size: 15, bold: false }),
		head: text(400, 70, 'Colonies that grow on ampicillin but die on tetracycline carry the gene', {
			size: 16
		})
	};
}

function blueWhite(): Entities {
	const tones: Tone[] = ['blue', 'muted', 'blue', 'blue', 'muted', 'blue', 'muted', 'blue'];
	return {
		...dish(
			'B',
			230,
			230,
			SPOTS.map(([x, y], i) => [x, y, tones[i]!] as [number, number, Tone])
		),
		bL: text(230, 350, 'plate with a colourless dye (X-gal)', { size: 15, bold: false }),
		k1: circle(470, 150, 12, { tone: 'blue', filled: true }),
		k1L: text(495, 150, 'blue: lacZ works, no insert', { size: 16, anchor: 'start' }),
		k2: circle(470, 210, 12, { tone: 'muted', filled: false }),
		k2L: text(495, 210, 'white: insert broke lacZ', { size: 16, anchor: 'start' }),
		k3L: text(495, 240, 'these carry the new gene', { size: 15, anchor: 'start', tone: 'result' }),
		bW: text(590, 330, 'pick the white colonies', { size: 17, tone: 'result' })
	};
}

function recapScene(): Entities {
	return {
		...plasmid(230, 225, 100, true),
		name: text(230, 225, 'vector + gene', { size: 16, tone: 'teal' }),
		arr: segment(350, 225, 440, 225, { arrow: 'end', width: 3, tone: 'muted' }),
		bac: microbe(600, 225, 'bacillus', { s: 0.6, hide: ['flagellum', 'pili'] }),
		lab: text(400, 395, 'cut → paste → put in a host → select the ones that took it', { size: 16 })
	};
}

const lesson: LessonInput = {
	id: 'recombinant-dna',
	title: 'Cut, paste, copy: recombinant DNA',
	summary:
		'How biologists cut DNA at exact sequences with restriction enzymes, join pieces with ligase, carry them into bacteria on plasmids and pick out the cells that took them.',
	level: 'advanced',
	minutes: 10,
	version: 1,
	requires: ['genomes-and-fingerprinting', 'bacteria-everywhere'],
	metrics: [
		{ key: 'tool', label: 'Tool' },
		{ key: 'site', label: 'Cut site' }
	],
	goals: [
		{ text: 'Explain what restriction enzymes do in bacteria and how EcoRI is named', step: 2 },
		{ text: 'Show how EcoRI cuts a palindrome and leaves sticky ends', step: 4 },
		{ text: 'Describe how ligase joins DNA and what a vector needs', step: 6 },
		{ text: 'Explain how transformed and recombinant cells are picked out', step: 9 }
	],
	steps: [
		{
			short: '1973',
			chapter: 'problem',
			title: 'Cut and paste a molecule you can’t see',
			body: [
				'In 1973 Stanley Cohen and Herbert Boyer joined a gene for antibiotic resistance into a small ring of bacterial DNA and put it into the bacterium <i>E. coli</i>. The bacteria copied it every time they divided. (NCERT dates the work to 1972, when it began.)',
				'DNA is two nanometres wide. No knife or glue works at that size. <b>How do you cut one molecule at exactly the right place, and join it to another?</b>'
			],
			changes: ['+ DNA from two sources', '+ a bacterium and a question mark'],
			metrics: { tool: '?', site: '?' },
			scene: { entities: opening() }
		},
		{
			short: 'Bacterial scissors',
			chapter: 'explore',
			title: 'The scissors come from bacteria',
			body: [
				'Bacteria are attacked by viruses called phages, which inject their DNA. Many bacteria defend themselves with enzymes that cut DNA wherever a particular short sequence appears, chopping the viral DNA apart. The bacterium marks the same sequences in its own DNA with methyl groups, so its own DNA is spared.',
				'Because they restrict virus growth, these are <b>restriction enzymes</b>. Each is named after its source: <b>EcoRI</b> is from <i>Escherichia</i> (E) <i>coli</i> (co), strain RY13 (R), the first found in it (I).'
			],
			changes: ['− two DNAs', '+ a phage injecting DNA', '+ the enzyme cuts it'],
			metrics: { tool: 'restriction enzyme', site: '?' },
			scene: { entities: defence() }
		},
		{
			short: 'GAATTC',
			chapter: 'derive',
			title: 'A word that reads the same both ways',
			body: [
				'EcoRI recognises six base pairs: <b>GAATTC</b>. Read the top strand left to right, from its 5′ end. Now read the bottom strand right to left, also from its 5′ end. It says GAATTC too.',
				'A sequence that reads the same on both strands, each read 5′ → 3′, is a <b>palindrome</b>. Most restriction enzymes recognise palindromes four to eight base pairs long.'
			],
			changes: ['− bacterium and phage', '+ ten base pairs, letter by letter', '+ the site boxed'],
			metrics: { tool: 'EcoRI', site: 'GAATTC' },
			scene: { entities: site(0, true) }
		},
		{
			short: 'Sticky ends',
			chapter: 'derive',
			title: 'A staggered cut',
			body: [
				'EcoRI cuts each strand between the <b>G</b> and the <b>A</b>. The two cuts are four bases apart, so the four base pairs between them let go and the pieces separate.',
				'Each piece is left with a short single-stranded tail, 5′-AATT. The tails can pair again with any end cut by the same enzyme: they are <b>sticky ends</b>.'
			],
			callout: {
				kind: 'tip',
				text: 'Not every restriction enzyme leaves sticky ends. Some cut straight across both strands at the same point and leave <b>blunt ends</b>.'
			},
			changes: ['~ the DNA splits into two pieces', '+ single-stranded AATT tails'],
			metrics: { tool: 'EcoRI', site: 'G^AATTC' },
			scene: { entities: site(1, false) }
		},
		{
			short: 'Paste',
			chapter: 'explore',
			title: 'Glue made of matching bases',
			body: [
				'Now cut a plasmid and a gene from another organism with the same EcoRI. Both carry AATT tails, so the plasmid’s tail pairs with the gene’s tail: A with T, T with A.',
				'Base pairing only holds them loosely. The enzyme <b>DNA ligase</b> then seals the sugar-phosphate backbone of each strand. The result, DNA from two sources joined into one molecule, is <b>recombinant DNA</b>.'
			],
			changes: [
				'~ the right piece is now a new gene (violet)',
				'~ the pieces join',
				'+ ligase seals'
			],
			metrics: { tool: 'DNA ligase', site: 'G^AATTC' },
			scene: { entities: paste(1) }
		},
		{
			short: 'The vector',
			chapter: 'explore',
			title: 'A ring that carries the gene in',
			body: [
				'A gene on its own is not copied in a cell. It rides in a <b>vector</b>, usually a <b>plasmid</b>: a small ring of DNA that bacteria copy apart from their main DNA.',
				'A useful vector has an <b>origin of replication</b> (ori), where copying starts; a <b>selectable marker</b>, such as a gene for resistance to the antibiotic ampicillin; and a <b>cloning site</b> that a chosen enzyme cuts only once. NCERT’s example is <b>pBR322</b>.'
			],
			changes: ['− letters', '+ the plasmid pBR322 with ori, ampR, tetR and a cutting site'],
			metrics: { tool: 'vector', site: 'BamHI' },
			scene: { entities: vector() }
		},
		{
			short: 'Into the cell',
			chapter: 'technique',
			title: 'Getting bacteria to take it in',
			body: [
				'DNA is charged and cannot pass a cell membrane on its own. Cells of <i>E. coli</i> soaked in a calcium salt, chilled with the DNA, given a brief <b>heat shock</b> at 42 °C and chilled again take some plasmids in.',
				'A cell that takes up outside DNA is <b>transformed</b>. Even so, most cells take nothing in. The next job is finding the few that did.'
			],
			changes: [
				'− plasmid map',
				'+ a bacterium and a recombinant plasmid',
				'+ the heat-shock recipe'
			],
			metrics: { tool: 'heat shock', site: 'BamHI' },
			scene: { entities: transform() }
		},
		{
			short: 'Selection',
			chapter: 'prove',
			title: 'Let antibiotics do the sorting',
			body: [
				'Spread the cells on a plate with <b>ampicillin</b>. Cells without a plasmid die; every colony that grows carries pBR322. But did its plasmid get the gene?',
				'The gene was put into the <b>tetR</b> gene at its BamHI site, which breaks tetR. So copy the colonies onto a <b>tetracycline</b> plate. Colonies that die there carry the insert. Losing a gene’s function by putting DNA inside it is <b>insertional inactivation</b>.'
			],
			changes: [
				'− bacterium',
				'+ an ampicillin plate',
				'+ a tetracycline copy with some colonies missing'
			],
			metrics: { tool: 'antibiotic marker', site: 'BamHI' },
			scene: { entities: select() }
		},
		{
			short: 'Blue or white',
			chapter: 'technique',
			title: 'A faster check by colour',
			body: [
				'Two plates is slow. Many vectors instead carry <b>lacZ</b>, the gene for the enzyme β-galactosidase, with the cloning site inside it. On a plate with a colourless dye, X-gal, the working enzyme turns colonies <b>blue</b>.',
				'If the new gene went in, lacZ is broken: no enzyme, so the colony stays <b>white</b>. White colonies are the recombinants. This is <b>blue-white screening</b>.'
			],
			callout: {
				kind: 'warn',
				text: 'Blue does not mean “has the gene”. It is the other way round: the insert breaks lacZ, so the cells with the gene are the white ones.'
			},
			changes: ['− two plates', '+ one plate of blue and white colonies', '+ a key'],
			metrics: { tool: 'lacZ, X-gal', site: 'in lacZ' },
			scene: { entities: blueWhite() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Restriction enzymes</b> defend bacteria against viruses; each cuts at one short sequence, often a <b>palindrome</b>.</li><li><b>EcoRI</b> cuts G^AATTC and leaves 5′-AATT <b>sticky ends</b>; pieces cut by the same enzyme pair up.</li><li><b>DNA ligase</b> seals the backbone, giving <b>recombinant DNA</b>.</li><li>A <b>vector</b> (plasmid) needs an <b>ori</b>, a <b>selectable marker</b> and a <b>cloning site</b>; pBR322 has ampR and tetR.</li><li>Calcium and heat shock <b>transform</b> cells; antibiotics, <b>insertional inactivation</b> and <b>blue-white screening</b> pick out the recombinants.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: PCR, which copies one stretch of DNA a billion times without any bacteria, and gels that sort DNA by size.'
			},
			changes: ['− plate', '+ vector with its gene, going into a bacterium'],
			metrics: { tool: 'recombinant DNA', site: 'in lacZ' },
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'A bacterium makes EcoRI, yet EcoRI does not chop up the bacterium’s own DNA, which contains GAATTC many times. Why?',
			choices: [
				{ text: 'Its own GAATTC sites are marked with methyl groups', correct: true },
				{ text: 'EcoRI only works outside the cell' },
				{ text: 'Bacterial DNA contains no palindromes' },
				{ text: 'EcoRI only cuts RNA' }
			],
			explain:
				'The bacterium methylates its own recognition sites, so its restriction enzyme cuts only unmarked, foreign DNA.'
		},
		{
			kind: 'choice',
			question:
				'Which of these double-stranded sites is a palindrome in the restriction-enzyme sense?',
			choices: [
				{ text: '5′-GAATTG-3′' },
				{ text: '5′-AAGGCC-3′' },
				{ text: '5′-GGATCC-3′', correct: true }
			],
			explain:
				'The complement of GGATCC, read 5′ → 3′ on the other strand, is also GGATCC (it is the BamHI site).'
		},
		{
			kind: 'choice',
			question:
				'A plasmid has its cloning site inside lacZ. After transformation on an X-gal plate, which colonies should you pick?',
			choices: [
				{ text: 'Blue ones, because they make β-galactosidase' },
				{ text: 'Any colony, since all of them have the gene' },
				{ text: 'White ones, because the insert broke lacZ', correct: true },
				{ text: 'None: colonies with the gene cannot grow' }
			],
			explain:
				'A gene inserted into lacZ stops the enzyme being made, so recombinant colonies stay white.'
		},
		{
			kind: 'choice',
			question: 'Why are the gene and the plasmid usually cut with the same restriction enzyme?',
			choices: [
				{ text: 'So the enzyme can also join the pieces' },
				{ text: 'So their sticky ends match and can pair up', correct: true },
				{ text: 'So the plasmid loses its origin of replication' },
				{ text: 'Because a second enzyme would destroy the antibiotic marker' }
			],
			explain:
				'Ends cut by the same enzyme have complementary single-stranded tails; ligase, not the restriction enzyme, then seals them.'
		}
	]
};

export default lesson;
