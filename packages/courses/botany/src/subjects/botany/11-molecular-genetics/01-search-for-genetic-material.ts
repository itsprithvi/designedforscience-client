import type { Entity, Tone } from '@dfs/engine';
import { dna } from '@dfs/kit-bio-2d';
import { circle, panel, polygon, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/botany/README.md, module 11, search-for-genetic-material.
 * Facts (NCERT Class 12 "Molecular Basis of Inheritance" 6.2; Campbell ch. 16):
 * Griffith 1928, Streptococcus pneumoniae, S strain (smooth, capsule,
 * virulent) and R strain (rough, no capsule); heat-killed S + live R killed
 * the mice and live S was recovered ("transforming principle"). Avery,
 * MacLeod and McCarty 1944: protease and RNase did not stop transformation,
 * DNase did. Hershey and Chase 1952: T2 bacteriophage on E. coli; 32P labels
 * DNA (DNA has phosphorus, protein has almost none), 35S labels protein
 * (sulfur in the amino acids cysteine and methionine; DNA has none);
 * radioactive P went into the bacteria (pellet), S stayed outside
 * (supernatant). TMV: RNA genome. Criteria (NCERT): replicate, stable,
 * room for slow change (mutation), express itself as characters.
 * Built from generic shapes: mice, bacteria, phages, tubes, TMV rod.
 */

type Entities = Record<string, Entity>;

/** Points of an ellipse as a flat list. */
function ellipse(cx: number, cy: number, rx: number, ry: number, n = 24): number[] {
	const out: number[] = [];
	for (let i = 0; i < n; i++) {
		const a = (i / n) * Math.PI * 2;
		out.push(Math.round(cx + rx * Math.cos(a)), Math.round(cy + ry * Math.sin(a)));
	}
	return out;
}

/** A simple mouse seen from the side; dead mice lie grey with the word "dies". */
function mouse(id: string, x: number, y: number, alive: boolean): Entities {
	const tone: Tone = alive ? 'teal' : 'muted';
	return {
		[`${id}b`]: polygon(ellipse(x, y, 34, 18), { tone, fill: 0.3 }),
		[`${id}h`]: circle(x + 36, y - 6, 13, { tone, filled: true }),
		[`${id}e`]: circle(x + 28, y - 19, 7, { tone, filled: true }),
		[`${id}t`]: polygon([x - 33, y + 4, x - 50, y - 6, x - 62, y + 4], {
			tone,
			open: true,
			fill: 0,
			width: 2
		}),
		[`${id}w`]: text(x, y + 40, alive ? 'lives' : 'dies', {
			size: 16,
			tone: alive ? 'result' : 'error'
		})
	};
}

/** A pair of round bacteria; S cells wear a capsule (dashed ring); dead cells are grey. */
function cocci(id: string, x: number, y: number, kind: 'S' | 'R', dead = false, r = 9): Entities {
	const tone: Tone = dead ? 'muted' : kind === 'S' ? 'error' : 'blue';
	const out: Entities = {
		[`${id}1`]: circle(x - r, y, r, { tone, filled: true }),
		[`${id}2`]: circle(x + r, y, r, { tone, filled: true })
	};
	if (kind === 'S') out[`${id}c`] = circle(x, y, r * 2.6, { tone, dashed: true });
	return out;
}

/** A rod bacterium (E. coli) as a rounded box. */
function rod(id: string, x: number, y: number, w = 150, h = 56): Entities {
	const r = h / 2;
	const pts: number[] = [];
	for (let i = 0; i <= 8; i++) {
		const a = -Math.PI / 2 + (i / 8) * Math.PI;
		pts.push(Math.round(x + w / 2 - r + r * Math.cos(a)), Math.round(y + r * Math.sin(a)));
	}
	for (let i = 0; i <= 8; i++) {
		const a = Math.PI / 2 + (i / 8) * Math.PI;
		pts.push(Math.round(x - w / 2 + r + r * Math.cos(a)), Math.round(y + r * Math.sin(a)));
	}
	return { [id]: polygon(pts, { tone: 'teal', fill: 0.18 }) };
}

/** A bacteriophage: hexagonal protein head, tail and legs, standing on (x, foot). */
function phage(
	id: string,
	x: number,
	foot: number,
	coat: Tone,
	dnaTone: Tone,
	inside = true
): Entities {
	const hy = foot - 64;
	const hex: number[] = [];
	for (let i = 0; i < 6; i++) {
		const a = Math.PI / 6 + (i * Math.PI) / 3;
		hex.push(Math.round(x + 20 * Math.cos(a)), Math.round(hy + 20 * Math.sin(a)));
	}
	const out: Entities = {
		[`${id}h`]: polygon(hex, { tone: coat, fill: 0.25, width: 3 }),
		[`${id}t`]: polygon([x - 4, hy + 20, x + 4, hy + 20, x + 4, foot - 14, x - 4, foot - 14], {
			tone: coat,
			fill: 0.4
		}),
		[`${id}l1`]: segment(x, foot - 14, x - 16, foot, { tone: coat, width: 2 }),
		[`${id}l2`]: segment(x, foot - 14, x + 16, foot, { tone: coat, width: 2 })
	};
	if (inside)
		out[`${id}d`] = polygon(
			[x - 9, hy - 6, x + 6, hy - 9, x - 6, hy - 1, x + 9, hy + 3, x - 7, hy + 8, x + 5, hy + 10],
			{
				tone: dnaTone,
				open: true,
				fill: 0,
				width: 2.5
			}
		);
	return out;
}

/** A test tube (top-left at x, y), with an optional pellet at the bottom and a liquid line. */
function tube(id: string, x: number, y: number, h = 150, pellet?: Tone, liquid?: Tone): Entities {
	const w = 44;
	// Outline: left wall, round bottom, right wall (open at the top).
	const pts = [x, y];
	for (let i = 0; i <= 8; i++) {
		const a = Math.PI - (i / 8) * Math.PI;
		pts.push(
			Math.round(x + w / 2 + (w / 2) * Math.cos(a)),
			Math.round(y + h + (w / 2) * Math.sin(a))
		);
	}
	pts.push(x + w, y);
	const out: Entities = { [id]: polygon(pts, { tone: 'muted', open: true, fill: 0, width: 2.5 }) };
	if (liquid)
		out[`${id}q`] = polygon([x + 3, y + 30, x + w - 3, y + 30, x + w - 3, y + h, x + 3, y + h], {
			tone: liquid,
			fill: 0.25,
			width: 0
		});
	if (pellet)
		out[`${id}p`] = polygon(ellipse(x + w / 2, y + h + 10, 16, 9, 16), { tone: pellet, fill: 0.7 });
	return out;
}

// ── Step 1: protein or DNA? ─────────────────────────────────────────────────
function bet(won: boolean): Entities {
	const tones: Tone[] = ['error', 'blue', 'result', 'given', 'accent', 'teal', 'unknown', 'muted'];
	const out: Entities = {};
	for (let i = 0; i < 10; i++) {
		const x = 70 + i * 30;
		const y = 170 + (i % 2 ? 14 : -14);
		out[`aa${i}`] = circle(x, y, 13, { tone: tones[(i * 3) % tones.length]!, filled: true });
		if (i)
			out[`ab${i}`] = segment(x - 30, 170 + (i % 2 ? -14 : 14), x, y, { tone: 'muted', width: 2 });
	}
	out.pT = text(205, 95, 'Protein', { size: 20, tone: 'given' });
	out.pS = text(205, 245, '20 kinds of amino acid', { size: 16, bold: false });
	out.d = dna(590, 170, 'ATGCATGC', { step: 36 });
	out.dT = text(590, 95, 'DNA', { size: 20, tone: 'unknown' });
	out.dS = text(590, 245, '4 kinds of base', { size: 16, bold: false });
	out.vs = text(400, 170, 'or', { size: 20, tone: 'muted' });
	out.q = text(400, 330, won ? 'Genes are made of DNA' : 'Which one carries the genes?', {
		size: 22,
		tone: won ? 'unknown' : 'ink'
	});
	out.note = text(
		400,
		385,
		won ? 'the experiments of 1928–1952 settled it' : 'in 1940 most scientists bet on protein',
		{
			size: 16,
			bold: false,
			tone: 'muted'
		}
	);
	return out;
}

// ── Step 2: what genetic material must do ───────────────────────────────────
function jobs(): Entities {
	return {
		d: dna(200, 225, 'ATGCCGTA', { form: 'helix', step: 36, twist: 40 }),
		dT: text(200, 320, 'whatever genes are made of…', { size: 16, bold: false }),
		info: panel(
			380,
			85,
			380,
			[
				'1. Copy itself exactly',
				'2. Stay stable, cell after cell',
				'3. Change rarely (mutation)',
				'4. Show itself as characters'
			],
			{
				title: 'The material of genes must',
				size: 17,
				lineH: 40
			}
		)
	};
}

// ── Step 3: Griffith's two strains ──────────────────────────────────────────
function strains(): Entities {
	return {
		...cocci('s', 220, 190, 'S', false, 22),
		...cocci('r', 580, 190, 'R', false, 22),
		sT: text(220, 80, 'S strain', { size: 20, tone: 'error' }),
		rT: text(580, 80, 'R strain', { size: 20, tone: 'blue' }),
		sa: text(220, 290, 'slimy capsule (dashed ring)', { size: 16, bold: false }),
		sb: text(220, 320, 'smooth, shiny colonies', { size: 16, bold: false }),
		sc3: text(220, 350, 'causes deadly pneumonia', { size: 16, tone: 'error' }),
		ra: text(580, 290, 'no capsule', { size: 16, bold: false }),
		rb: text(580, 320, 'rough colonies', { size: 16, bold: false }),
		rc3: text(580, 350, 'harmless', { size: 16, tone: 'result' }),
		sp: text(400, 410, '$\\textit{Streptococcus pneumoniae}$: one species, two strains', {
			size: 16,
			bold: false,
			tone: 'muted'
		})
	};
}

// ── Steps 4–5: Griffith's four injections ───────────────────────────────────
const COLS = [110, 300, 490, 680];
function griffith(fourth: boolean): Entities {
	const out: Entities = {};
	const heads = ['live S', 'live R', 'heat-killed S', 'heat-killed S + live R'];
	const alive = [false, true, true, false];
	COLS.forEach((x, i) => {
		if (i === 3 && !fourth) return;
		out[`h${i}`] = text(x, 50, heads[i]!, { size: 16 });
		if (i === 0) Object.assign(out, cocci('g0', x, 110, 'S'));
		if (i === 1) Object.assign(out, cocci('g1', x, 110, 'R'));
		if (i === 2) Object.assign(out, cocci('g2', x, 110, 'S', true));
		if (i === 3) {
			Object.assign(out, cocci('g3a', x - 34, 110, 'S', true), cocci('g3b', x + 34, 110, 'R'));
		}
		out[`a${i}`] = segment(x, 150, x, 205, { tone: 'muted', width: 2, arrow: 'end' });
		Object.assign(out, mouse(`m${i}`, x, 245, alive[i]!));
	});
	out.inj = text(400, 330, 'injected into mice', { size: 15, bold: false, tone: 'muted' });
	if (fourth) {
		Object.assign(out, cocci('found', 680, 380, 'S', false, 8));
		out.foundT = text(520, 380, 'live S cells found:', { size: 16, tone: 'error' });
	}
	return out;
}

// ── Step 6: Avery, MacLeod and McCarty ──────────────────────────────────────
function avery(): Entities {
	const out: Entities = {};
	const rows = [
		{ x: 110, enz: 'protease', hits: 'destroys protein', ok: true },
		{ x: 355, enz: 'RNase', hits: 'destroys RNA', ok: true },
		{ x: 600, enz: 'DNase', hits: 'destroys DNA', ok: false }
	];
	rows.forEach((r, i) => {
		Object.assign(out, tube(`t${i}`, r.x, 120, 130, undefined, 'unknown'));
		out[`e${i}`] = text(r.x + 22, 60, `extract + ${r.enz}`, {
			size: 16,
			tone: i === 2 ? 'unknown' : 'ink'
		});
		out[`k${i}`] = text(r.x + 22, 88, r.hits, { size: 14, bold: false, tone: 'muted' });
		out[`r${i}`] = text(r.x + 22, 325, r.ok ? 'R → S: transformed' : 'stays R: no change', {
			size: 16,
			tone: r.ok ? 'result' : 'error'
		});
	});
	out.note = text(400, 380, 'extract = purified chemicals from heat-killed S, added to live R', {
		size: 15,
		bold: false,
		tone: 'muted'
	});
	out.when = text(400, 410, 'Avery, MacLeod and McCarty, 1944', { size: 16, tone: 'unknown' });
	return out;
}

// ── Steps 7–8: Hershey and Chase ────────────────────────────────────────────
function hersheySetup(): Entities {
	return {
		...phage('pa', 200, 210, 'given', 'muted'),
		...phage('pb', 600, 210, 'muted', 'unknown'),
		aT: text(200, 70, 'coat labelled with $^{35}$S', { size: 18, tone: 'given' }),
		aS: text(200, 100, 'sulfur: in protein, not DNA', { size: 15, bold: false }),
		bT: text(600, 70, 'DNA labelled with $^{32}$P', { size: 18, tone: 'unknown' }),
		bS: text(600, 100, 'phosphorus: in DNA, hardly any in protein', { size: 15, bold: false }),
		...rod('ba', 200, 262),
		...rod('bb', 600, 262),
		baT: text(200, 315, '$\\textit{E. coli}$', { size: 16, bold: false }),
		bbT: text(600, 315, '$\\textit{E. coli}$', { size: 16, bold: false }),
		how: text(400, 380, 'A phage is a virus of bacteria: protein coat outside, DNA inside', {
			size: 16,
			bold: false
		}),
		when: text(400, 412, 'Hershey and Chase, 1952', { size: 16, tone: 'unknown' })
	};
}

function hersheyResult(): Entities {
	return {
		...tube('ta', 120, 110, 170, 'teal', 'given'),
		...tube('tb', 470, 110, 170, 'unknown', 'teal'),
		aT: text(142, 60, '$^{35}$S (protein)', { size: 17, tone: 'given' }),
		bT: text(492, 60, '$^{32}$P (DNA)', { size: 17, tone: 'unknown' }),
		aL: text(270, 180, 'radioactive liquid:', { size: 15, tone: 'given' }),
		aL2: text(270, 205, 'empty coats', { size: 15, bold: false }),
		aP: text(270, 300, 'bacteria: not radioactive', { size: 15, bold: false }),
		bL: text(620, 180, 'liquid: hardly', { size: 15, bold: false }),
		bL2: text(620, 205, 'radioactive', { size: 15, bold: false }),
		bP: text(620, 300, 'bacteria: radioactive', { size: 15, tone: 'unknown' }),
		steps: text(
			400,
			360,
			'infect → shake in a blender → spin: bacteria sink, coats stay in the liquid',
			{
				size: 15,
				bold: false,
				tone: 'muted'
			}
		),
		end: text(400, 405, 'Only the DNA went into the bacteria, and new phages were made', {
			size: 17,
			tone: 'unknown'
		})
	};
}

// ── Step 9: RNA viruses ─────────────────────────────────────────────────────
function tmv(): Entities {
	const coil: number[] = [];
	for (let x = 120; x <= 480; x += 10) coil.push(x, 200 + 16 * Math.sin((x - 120) / 14));
	return {
		rod: polygon([110, 170, 490, 170, 490, 230, 110, 230], { tone: 'result', fill: 0.18 }),
		rna: polygon(coil, { tone: 'accent', open: true, fill: 0, width: 3 }),
		rT: text(300, 130, 'Tobacco mosaic virus (TMV)', { size: 18, tone: 'result' }),
		r1: text(300, 260, 'protein coat around one strand of RNA', { size: 15, bold: false }),
		tab: table(
			530,
			120,
			[
				['Genetic material', 'In'],
				['DNA', 'cells, most viruses'],
				['RNA', 'TMV, some viruses']
			],
			{ colW: [120, 130], rowH: 40, size: 15 }
		),
		note: text(400, 340, 'RNA is less stable than DNA, so it changes faster', {
			size: 16,
			bold: false
		}),
		note2: text(400, 375, 'DNA is the better store for long-lived organisms', {
			size: 16,
			tone: 'unknown'
		})
	};
}

function summary(): Entities {
	return {
		tab: table(
			70,
			70,
			[
				['Year', 'Who', 'What it showed'],
				['1928', 'Griffith', 'something in dead S cells transforms R'],
				['1944', 'Avery, MacLeod, McCarty', 'that something is DNA'],
				['1952', 'Hershey and Chase', 'phage DNA, not protein, enters'],
				['later', 'TMV studies', 'some viruses use RNA']
			],
			{ colW: [80, 230, 350], rowH: 52, size: 16 }
		)
	};
}

const lesson: LessonInput = {
	id: 'search-for-genetic-material',
	title: 'Is it protein or DNA?',
	summary:
		'In 1940 most scientists bet that genes were made of protein. Follow three experiments, with pneumonia bacteria, enzymes and viruses, that proved them wrong.',
	level: 'intermediate',
	minutes: 9,
	version: 1,
	requires: ['chromosomes-carry-genes', 'proteins', 'viruses-on-the-edge'],
	metrics: [
		{ key: 'bet', label: 'Genes are made of' },
		{ key: 'year', label: 'Year' }
	],
	goals: [
		{ text: 'List what genetic material must be able to do', step: 2 },
		{ text: 'Explain Griffith’s transformation experiment', step: 5 },
		{ text: 'Explain how Avery’s enzymes pointed to DNA', step: 6 },
		{ text: 'Explain the Hershey–Chase experiment', step: 8 }
	],
	steps: [
		{
			short: 'The bet',
			chapter: 'problem',
			title: 'What are genes made of?',
			body: [
				'By 1940 biologists knew genes sit on chromosomes, and chromosomes are made of DNA and protein. So which one carries the genes?',
				'Most bet on <b>protein</b>. Proteins are built from 20 kinds of amino acid, enough variety to spell anything. DNA has only four kinds of building block and looked too dull. They were wrong.'
			],
			changes: [
				'+ a protein chain of many kinds of bead',
				'+ a short stretch of DNA',
				'+ the question'
			],
			metrics: { bet: 'protein?', year: 1940 },
			scene: { entities: bet(false) }
		},
		{
			short: 'Four jobs',
			chapter: 'explore',
			title: 'What genetic material must do',
			body: [
				'Before testing, ask what the material of genes must be able to do. It must <b>copy itself</b> exactly each time a cell divides, and <b>stay stable</b> so the copies keep working.',
				'It must also <b>change, but rarely</b>, because evolution needs new variety. And it must <b>show itself</b>: its instructions must turn into the characters you see, like flower colour.'
			],
			changes: ['− protein chain', '+ the four jobs'],
			metrics: { bet: 'protein?', year: 1940 },
			scene: { entities: jobs() }
		},
		{
			short: 'Two strains',
			chapter: 'explore',
			title: 'A deadly strain and a harmless one',
			body: [
				'The first clue came from pneumonia bacteria, <i>Streptococcus pneumoniae</i>. One strain, <b>S</b>, wraps itself in a slimy capsule and grows smooth colonies. It causes deadly pneumonia in mice.',
				'Another strain, <b>R</b>, has no capsule and grows rough colonies. The mouse’s defences destroy it, so it is harmless.'
			],
			changes: ['− list', '+ S cells with a capsule', '+ R cells without one'],
			metrics: { bet: 'protein?', year: 1928 },
			scene: { entities: strains() }
		},
		{
			short: 'Griffith, 1928',
			chapter: 'prove',
			title: 'Griffith’s injections',
			body: [
				'In 1928 Frederick Griffith, a British bacteriologist, injected mice. Live S killed them. Live R did not.',
				'S cells killed by heating did not harm the mice either. So far, nothing surprising: only living S cells cause disease.'
			],
			changes: ['− strain descriptions', '+ three injections and their mice'],
			metrics: { bet: 'protein?', year: 1928 },
			scene: { entities: griffith(false) }
		},
		{
			short: 'Transformation',
			chapter: 'insight',
			title: 'Dead S plus live R',
			body: [
				'Then Griffith mixed <b>heat-killed S</b> with <b>live R</b>. Neither could harm a mouse alone, yet the mice died, and their blood held <b>live S cells</b> with capsules.',
				'Something from the dead S cells had turned R cells into S cells, and the change was passed on when they divided. Griffith called it <b>transformation</b>. He did not know what the “transforming principle” was.'
			],
			callout: {
				kind: 'insight',
				text: 'Heat killed the S cells but did not destroy whatever carried the instructions for making a capsule.'
			},
			changes: ['+ fourth injection: heat-killed S with live R', '+ live S cells recovered'],
			metrics: { bet: '?', year: 1928 },
			scene: { entities: griffith(true) }
		},
		{
			short: 'Avery, 1944',
			chapter: 'prove',
			title: 'Destroy one chemical at a time',
			body: [
				'Oswald Avery, Colin MacLeod and Maclyn McCarty purified the chemicals from heat-killed S cells. Then they destroyed one kind at a time with enzymes, and added what was left to live R cells.',
				'Destroying protein (with protease) or RNA (with RNase) changed nothing: R still became S. Destroying <b>DNA</b> (with DNase) stopped transformation. The transforming principle was DNA.'
			],
			callout: {
				kind: 'warn',
				text: 'Many scientists still doubted it in 1944: perhaps a trace of protein had slipped through the purification. A second, very different test was needed.'
			},
			changes: ['− mice', '+ three tubes, each with one enzyme', '+ which ones still transform'],
			metrics: { bet: 'DNA?', year: 1944 },
			scene: { entities: avery() }
		},
		{
			short: 'Labelled phages',
			chapter: 'explore',
			title: 'A virus made of two things',
			body: [
				'Alfred Hershey and Martha Chase used a <b>bacteriophage</b>, a virus that infects bacteria such as <i>E. coli</i>. It is made of a protein coat with DNA inside, nothing else.',
				'Protein contains sulfur, DNA does not; DNA contains phosphorus, protein has almost none. So they grew one batch of phages with radioactive sulfur ($^{35}$S) and another with radioactive phosphorus ($^{32}$P).'
			],
			changes: ['− tubes', '+ two phages: one with a labelled coat, one with labelled DNA'],
			metrics: { bet: 'DNA?', year: 1952 },
			scene: { entities: hersheySetup() }
		},
		{
			short: 'Hershey–Chase',
			chapter: 'prove',
			title: 'What goes inside the bacterium?',
			body: [
				'Each batch infected bacteria. A kitchen blender then shook the empty coats off, and a centrifuge spun the heavy bacteria to the bottom of the tube.',
				'The <b>$^{32}$P went inside the bacteria</b>; the $^{35}$S stayed outside, in the coats. Only the DNA entered, yet the bacteria went on to make complete new phages, coats included. <b>DNA carries the instructions.</b>'
			],
			changes: ['− phages', '+ two spun tubes', '~ where the radioactivity ends up'],
			metrics: { bet: 'DNA', year: 1952 },
			scene: { entities: hersheyResult() }
		},
		{
			short: 'RNA viruses',
			chapter: 'insight',
			title: 'Some viruses use RNA',
			body: [
				'DNA is the genetic material of every cell and of most viruses. But some viruses, such as <b>tobacco mosaic virus</b> (TMV), which mottles tobacco and tomato leaves, carry their genes as <b>RNA</b>.',
				'RNA, DNA’s close chemical cousin, is less stable and changes faster. That suits a virus that must change quickly, but DNA is the safer store for a long-lived plant.'
			],
			changes: ['− tubes', '+ a TMV rod with its RNA', '+ table: who uses which'],
			metrics: { bet: 'DNA (RNA in some viruses)', year: 1952 },
			scene: { entities: tmv() }
		},
		{
			short: 'Back to the bet',
			chapter: 'insight',
			title: 'Why the protein bet lost',
			body: [
				'Four building blocks turned out to be plenty. Like the dots and dashes of Morse code, a few symbols can spell anything if the message is long enough, and DNA molecules are millions of letters long.',
				'How four bases spell a message, and how the molecule copies itself, came next: from the shape of DNA.'
			],
			changes: ['~ the answer: DNA'],
			metrics: { bet: 'DNA', year: 1952 },
			scene: { entities: bet(true) }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Genetic material must <b>copy itself</b>, <b>stay stable</b>, <b>change rarely</b> and <b>express itself</b> as characters.</li><li><b>Griffith</b> (1928): heat-killed S cells <b>transformed</b> live R cells into S.</li><li><b>Avery, MacLeod and McCarty</b> (1944): only DNase stopped transformation, so the transforming principle is <b>DNA</b>.</li><li><b>Hershey and Chase</b> (1952): $^{32}$P (DNA) entered the bacteria; $^{35}$S (protein) stayed outside.</li><li>Some viruses, like <b>TMV</b>, use <b>RNA</b>.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: an X-ray photograph, a cardboard model and the shape that explained how DNA copies itself.'
			},
			changes: ['+ table of the experiments'],
			metrics: { bet: 'DNA', year: '1928–1952' },
			scene: { entities: summary() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'In Griffith’s experiment, which injection killed the mice although neither part could do so alone?',
			choices: [
				{ text: 'Live R cells' },
				{ text: 'Heat-killed S cells mixed with live R cells', correct: true },
				{ text: 'Heat-killed S cells' },
				{ text: 'Heat-killed R cells' }
			],
			explain: 'Something from the dead S cells transformed the live R cells into deadly S cells.'
		},
		{
			kind: 'choice',
			question:
				'Avery’s team treated the S-cell extract with three enzymes. Which result pointed to DNA?',
			choices: [
				{ text: 'Protease stopped transformation' },
				{ text: 'RNase stopped transformation' },
				{ text: 'DNase stopped transformation', correct: true }
			],
			explain: 'Only destroying DNA stopped R cells from becoming S cells.'
		},
		{
			kind: 'choice',
			question: 'Why did Hershey and Chase use radioactive sulfur to follow the phage’s protein?',
			choices: [
				{ text: 'Sulfur is in protein but not in DNA', correct: true },
				{ text: 'Sulfur is in DNA but not in protein' },
				{ text: 'Sulfur is heavier than phosphorus' },
				{ text: 'Bacteria cannot take up sulfur' }
			],
			explain:
				'Two amino acids, cysteine and methionine, contain sulfur; DNA has none, so $^{35}$S marks only protein.'
		},
		{
			kind: 'choice',
			question: 'After the blender and the centrifuge, where was most of the $^{32}$P found?',
			choices: [
				{ text: 'In the liquid, with the empty coats' },
				{ text: 'Spread evenly through the tube' },
				{ text: 'Inside the bacteria at the bottom', correct: true }
			],
			explain: 'Phosphorus labels DNA, and the phage’s DNA had gone into the bacteria.'
		}
	]
};

export default lesson;
