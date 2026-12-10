import type { Entity, Tone } from '@dfs/engine';
import { chart, circle, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/17-biomolecules-and-analysis/04-nucleic-acids.md
 * No DNA entity in the kits: a ladder is two `segment` rails with `rect`
 * bases (purines 58% of the gap, pyrimidines 42%, so every rung is the same
 * width), `text` letters, and short blue `segment`s for hydrogen bonds.
 * The helix is two open `polygon` sine curves with `segment` rungs.
 *
 * Numbers: A = 30% → T 30, G 20, C 20; H-bonds per 100 base pairs = 300 − 2A;
 * 6.4e9 bp × 0.34 nm = 2.18 m; codons 4² = 16 < 20, 4³ = 64.
 */

type Entities = Record<string, Entity>;
type Base = 'A' | 'T' | 'G' | 'C';

const PAIR: Record<Base, Base> = { A: 'T', T: 'A', G: 'C', C: 'G' };
const TONE: Record<Base, Tone> = { A: 'accent', T: 'blue', G: 'result', C: 'teal' };
const BIG = (b: Base) => b === 'A' || b === 'G';
const HB = (b: Base) => (b === 'A' || b === 'T' ? 2 : 3);

interface LadderOpts {
	/** Hide the bottom strand ('?' bases). */
	hidden?: boolean;
	/** Hide all letters (grey bases). */
	blank?: boolean;
	hbonds?: boolean;
	/** Tones for the strands' bases ('muted' = old strand, 'accent' = new). */
	topTone?: Tone;
	botTone?: Tone;
	size?: number;
}

/** A horizontal stretch of DNA: rails at yt and yb, rungs every `pitch` from x0. */
function ladder(
	id: string,
	x0: number,
	yt: number,
	yb: number,
	pitch: number,
	top: Base[],
	o: LadderOpts = {}
): Entities {
	const out: Entities = {};
	const n = top.length;
	const w = Math.min(34, pitch - 8);
	const inner = yb - yt - 14;
	const len = (b: Base) => (BIG(b) ? 0.58 : 0.42) * inner;
	const xEnd = x0 + (n - 1) * pitch;
	out[`${id}Rt`] = segment(x0 - w, yt, xEnd + w, yt, { width: 5, tone: o.topTone ?? 'ink' });
	out[`${id}Rb`] = segment(x0 - w, yb, xEnd + w, yb, { width: 5, tone: o.botTone ?? 'ink' });
	top.forEach((b, i) => {
		const x = x0 + i * pitch;
		const p = PAIR[b];
		const lt = len(b);
		const lb = o.hidden ? 0.5 * inner : len(p);
		const grey = o.blank;
		out[`${id}T${i}`] = rect(x - w / 2, yt, w, lt, {
			tone: grey ? 'muted' : (o.topTone ?? TONE[b]),
			fill: 0.45
		});
		out[`${id}B${i}`] = rect(x - w / 2, yb - lb, w, lb, {
			tone: grey || o.hidden ? 'muted' : (o.botTone ?? TONE[p]),
			fill: o.hidden ? 0.15 : 0.45
		});
		if (!grey) {
			out[`${id}t${i}`] = text(x, yt + lt / 2, b, { size: o.size ?? 18 });
			out[`${id}b${i}`] = text(x, yb - lb / 2, o.hidden ? '?' : p, {
				size: o.size ?? 18,
				...(o.hidden ? { tone: 'unknown' as Tone } : {})
			});
		}
		if (o.hbonds && !o.hidden) {
			const k = HB(b);
			const g0 = yt + lt + 2;
			const g1 = yb - lb - 2;
			for (let j = 0; j < k; j++) {
				const dx = (j - (k - 1) / 2) * 7;
				out[`${id}h${i}_${j}`] = segment(x + dx, g0, x + dx, g1, { tone: 'blue', width: 2 });
			}
		}
	});
	return out;
}

const PCT = (v: number) => `${v}%`;
const known = { a: '30%', t: '30%', g: '20%', c: '20%' };
const unknown = { a: '?', t: '?', g: '?', c: '?' };

// ── Nucleotide parts ───────────────────────────────────────────────────────
function pentagon(cx: number, cy: number, r: number): Entity {
	const pts: number[] = [];
	for (let k = 0; k < 5; k++) {
		const a = ((90 + 72 * k) * Math.PI) / 180;
		pts.push(cx + r * Math.cos(a), cy - r * Math.sin(a));
	}
	return polygon(pts, { tone: 'teal', fill: 0.3, width: 2 });
}

function strandScene(): Entities {
	const out: Entities = {};
	const seq: Base[] = ['A', 'T', 'G', 'C', 'A'];
	seq.forEach((b, i) => {
		const y = 90 + i * 68;
		out[`sp${i}`] = circle(150, y, 16, { tone: 'accent', filled: true });
		out[`spL${i}`] = text(150, y, 'P', { size: 15 });
		out[`ss${i}`] = pentagon(210, y + 20, 22);
		out[`sl${i}`] = segment(166, y + 6, 190, y + 14, { width: 2.5 });
		const w = BIG(b) ? 90 : 62;
		out[`sb${i}`] = rect(245, y + 6, w, 30, { tone: TONE[b], fill: 0.45 });
		out[`sbL${i}`] = text(245 + w / 2, y + 21, b, { size: 17 });
		out[`sk${i}`] = segment(232, y + 21, 245, y + 21, { width: 2.5 });
		if (i < 4) {
			out[`sn${i}`] = segment(205, y + 41, 158, y + 54, { width: 2.5 });
			out[`sw${i}`] = text(100, y + 50, '$\\ce{H2O}$', { size: 14, tone: 'accent' });
		}
	});
	out.work = panel(
		420,
		90,
		350,
		[
			'nucleotides join by condensation',
			'phosphate of one + sugar of the next',
			'one water per link',
			'backbone: sugar–phosphate',
			'read the bases: A T G C A'
		],
		{ size: 17, highlight: 4 }
	);
	return out;
}

// ── Width test ─────────────────────────────────────────────────────────────
function widthTest(): Entities {
	const out: Entities = {};
	const yt = 110;
	const yb = 250;
	const tests: [string, number, number, string, Tone, string][] = [
		['big + big', 0.62, 0.62, 'too wide', 'error', 'AG'],
		['small + small', 0.38, 0.38, 'too narrow', 'error', 'TC'],
		['big + small', 0.62, 0.38, 'fits', 'result', 'AT']
	];
	tests.forEach(([name, f1, f2, verdict, tone, pair], i) => {
		const cx = 80 + i * 125;
		out[`wr${i}t`] = segment(cx - 40, yt, cx + 40, yt, { width: 5 });
		out[`wr${i}b`] = segment(cx - 40, yb, cx + 40, yb, { width: 5 });
		const l1 = f1 * (yb - yt);
		const l2 = f2 * (yb - yt);
		out[`wb${i}a`] = rect(cx - 15, yt, 30, l1, { tone: TONE[pair[0] as Base], fill: 0.45 });
		out[`wb${i}b`] = rect(cx - 15, yb - l2, 30, l2, { tone: TONE[pair[1] as Base], fill: 0.45 });
		out[`wl${i}a`] = text(cx, yt + 18, pair[0]!, { size: 16 });
		out[`wl${i}b`] = text(cx, yb - 18, pair[1]!, { size: 16 });
		out[`wn${i}`] = text(cx, 85, name, { size: 14 });
		out[`wv${i}`] = text(cx, yb + 40, verdict, { size: 16, tone });
	});
	out.hbAT = text(210, 345, 'A–T: 2 H-bonds line up', { size: 16, tone: 'blue' });
	out.hbGC = text(210, 375, 'G–C: 3 H-bonds line up', { size: 16, tone: 'blue' });
	return out;
}

// ── Mix slider ─────────────────────────────────────────────────────────────
function mixScene(a: number) {
	const g = 50 - a;
	const at = 2 * a;
	const gc = 100 - at;
	return {
		scene: {
			entities: {
				bars: chart(80, 80, 300, 250, ['A', 'T', 'G', 'C'], [[a, a, g, g]], {
					max: 50,
					values: true,
					ticks: 10,
					catTones: ['accent', 'blue', 'result', 'teal'],
					yLabel: '% of bases'
				}),
				count: panel(
					430,
					90,
					340,
					[
						'in 100 base pairs:',
						`A–T pairs: ${at}`,
						`G–C pairs: ${gc}`,
						`H-bonds: 2 × ${at} + 3 × ${gc} = ${2 * at + 3 * gc}`
					],
					{ size: 17, highlight: 3 }
				),
				note: text(600, 330, 'more G–C pairs: harder to pull apart', { size: 16, tone: 'muted' })
			}
		},
		metrics: { a: PCT(a), t: PCT(a), g: PCT(g), c: PCT(g) }
	};
}

// ── Helix ──────────────────────────────────────────────────────────────────
function helixScene(): Entities {
	const out: Entities = {};
	const x0 = 100;
	const lam = 300;
	const amp = 70;
	const yc = 210;
	const s1: number[] = [];
	const s2: number[] = [];
	for (let i = 0; i <= 120; i++) {
		const x = x0 + (i / 120) * 2 * lam;
		const ph = (2 * Math.PI * (x - x0)) / lam;
		s1.push(x, yc + amp * Math.sin(ph));
		s2.push(x, yc + amp * Math.sin(ph + Math.PI * 0.75));
	}
	for (let k = 0; k < 20; k++) {
		const x = x0 + 15 + k * 30;
		const ph = (2 * Math.PI * (x - x0)) / lam;
		out[`r${k}`] = segment(
			x,
			yc + amp * Math.sin(ph),
			x,
			yc + amp * Math.sin(ph + Math.PI * 0.75),
			{
				tone: 'muted',
				width: 3
			}
		);
	}
	out.s1 = polygon(s1, { open: true, tone: 'accent', width: 5 });
	out.s2 = polygon(s2, { open: true, tone: 'blue', width: 5 });
	out.turn = segment(x0, 305, x0 + lam, 305, { arrow: 'both', width: 2 });
	out.turnL = text(x0 + lam / 2, 330, 'one turn: 10 base pairs, 3.4 nm', { size: 16 });
	out.wid = segment(740, yc - amp, 740, yc + amp, { arrow: 'both', width: 2 });
	out.widL = text(740, yc + amp + 22, '2 nm', { size: 16 });
	out.len = text(400, 395, '$6.4 \\times 10^{9}$ pairs × 0.34 nm = 2.2 m', { size: 19, w: 520 });
	return out;
}

// ── Copying ────────────────────────────────────────────────────────────────
const SEQ5: Base[] = ['A', 'T', 'G', 'C', 'A'];
function copyScene(): Entities {
	return {
		...ladder('o', 60, 70, 200, 36, SEQ5, { hbonds: true, size: 16 }),
		arrow: segment(245, 135, 290, 135, { width: 3, arrow: 'end' }),
		...ladder('n1', 330, 70, 200, 36, SEQ5, {
			hbonds: true,
			topTone: 'muted',
			botTone: 'accent',
			size: 16
		}),
		...ladder('n2', 590, 70, 200, 36, SEQ5, {
			hbonds: true,
			topTone: 'accent',
			botTone: 'muted',
			size: 16
		}),
		oldL: text(132, 235, 'original', { size: 16, tone: 'muted' }),
		newL: text(545, 235, 'two copies: grey = old strand, orange = new', {
			size: 16,
			tone: 'muted',
			w: 420
		}),
		code: panel(
			150,
			270,
			500,
			[
				'each old strand is a template for a new one',
				'2 bases per amino acid: $4^2 = 16$, too few',
				'3 bases per amino acid: $4^3 = 64$, enough for 20'
			],
			{ size: 17, highlight: 2 }
		)
	};
}

const SEQ6: Base[] = ['A', 'T', 'G', 'C', 'A', 'G'];

function pairScene(revealed: boolean): Entities {
	return {
		...ladder('L', 175, 130, 300, 90, SEQ6, { hidden: !revealed, hbonds: revealed }),
		s1: text(80, 165, 'strand 1', { size: 16, tone: 'muted' }),
		s2: text(80, 265, 'strand 2', { size: 16, tone: 'muted' }),
		...(revealed
			? { read: text(400, 360, 'strand 2: T A C G T C', { size: 19, tone: 'result' }) }
			: {})
	};
}

function proveScene(revealed: boolean): Entities {
	return {
		...widthTest(),
		work: panel(
			420,
			80,
			350,
			[
				'every A faces a T: A = T',
				'every G faces a C: G = C',
				'A = 30%, so T = 30%',
				'G + C = 100 − 60 = 40%',
				revealed ? 'G = C = 20%' : 'G = ?'
			],
			{ size: 17, highlight: revealed ? 4 : 3 }
		)
	};
}

const RECAP = [
	'Nucleotide: phosphate + sugar + base',
	'Backbone by condensation, bases inside',
	'A–T (2 H-bonds), G–C (3 H-bonds)',
	'So A = T and G = C',
	'3 bases code for one amino acid'
];

const lesson: LessonInput = {
	id: 'nucleic-acids',
	title: 'DNA: the chemistry of the double helix',
	summary:
		'A DNA sample is 30% adenine. Without measuring anything else you can say how much guanine it holds, because of how the two strands hold hands.',
	level: 'advanced',
	minutes: 9,
	version: 1,
	requires: ['hydrogen-bonding', 'amino-acids-and-proteins'],
	metrics: [
		{ key: 'a', label: 'Adenine A' },
		{ key: 't', label: 'Thymine T' },
		{ key: 'g', label: 'Guanine G' },
		{ key: 'c', label: 'Cytosine C' }
	],
	goals: [
		{ text: 'Describe a nucleotide: phosphate, deoxyribose sugar and one of four bases', step: 2 },
		{ text: 'Explain how nucleotides join into a strand with a sugar–phosphate backbone', step: 3 },
		{ text: 'Explain base pairing, A–T with 2 hydrogen bonds and G–C with 3', step: 4 },
		{ text: 'Use base pairing to find the percentages of all four bases', step: 5 },
		{
			text: 'Explain how the double helix is copied and why the code uses three bases per amino acid',
			step: 8
		}
	],
	steps: [
		{
			short: '2 metres inside',
			chapter: 'problem',
			title: 'One number tells you all four',
			body: [
				'Every cell in your body holds about <b>2 metres</b> of DNA, packed into a nucleus a few thousandths of a millimetre across. DNA is the recipe for every protein you make.',
				'DNA is built from four kinds of <b>base</b>, called A, T, G and C. A lab finds that 30% of the bases in a sample are A. <b>Without measuring again, what percentage are G?</b>'
			],
			callout: {
				kind: 'concept',
				text: 'DNA stands for deoxyribonucleic acid. It was first found in the nuclei of cells, and it is acidic because of its phosphate groups.'
			},
			changes: ['+ a stretch of DNA, bases hidden', '+ the question'],
			metrics: { ...unknown, a: '30%' },
			scene: {
				entities: {
					...ladder('L', 90, 120, 290, 42, ['A', 'T', 'G', 'C', 'A', 'G', 'T', 'A', 'C', 'G'], {
						blank: true
					}),
					q1: text(630, 130, 'about 2 m of DNA', { size: 19 }),
					q2: text(630, 160, 'in every cell', { size: 19 }),
					q3: text(630, 230, 'sample: A = 30%', { size: 20, tone: 'given' }),
					q4: text(630, 300, 'G = ?', { size: 32, tone: 'unknown' })
				}
			}
		},
		{
			short: 'A nucleotide',
			chapter: 'explore',
			title: 'The building block: a nucleotide',
			body: [
				'DNA is a chain of <b>nucleotides</b>. Each one has three parts: a <b>phosphate</b> group, a five-carbon sugar called <b>deoxyribose</b>, and a nitrogen-containing <b>base</b>.',
				'There are four bases. Adenine (A) and guanine (G) are big, with two rings of atoms. Thymine (T) and cytosine (C) are small, with one ring.'
			],
			callout: {
				kind: 'insight',
				text: 'Deoxyribose is a sugar like the ones in the carbohydrates lesson: “deoxy” means one oxygen fewer than ribose, $\\ce{C5H10O4}$ instead of $\\ce{C5H10O5}$. RNA, DNA’s working copy, uses ribose and swaps T for a base called uracil (U).'
			},
			changes: [
				'− ladder and question',
				'+ one nucleotide, labelled',
				'+ the four bases, big and small'
			],
			metrics: unknown,
			scene: {
				entities: {
					nP: circle(90, 200, 30, { tone: 'accent', filled: true }),
					nPL: text(90, 200, 'P', { size: 22 }),
					nL1: segment(120, 200, 158, 200, { width: 3 }),
					nS: pentagon(200, 205, 44),
					nSL: text(200, 210, 'sugar', { size: 16 }),
					nL2: segment(243, 200, 280, 200, { width: 3 }),
					nB: rect(280, 175, 110, 50, { tone: 'muted', fill: 0.3 }),
					nBL: text(335, 200, 'base', { size: 18 }),
					lP: text(90, 270, 'phosphate', { size: 16, tone: 'muted' }),
					lS1: text(200, 270, 'deoxyribose', { size: 16, tone: 'muted' }),
					lS2: text(200, 296, '$\\ce{C5H10O4}$', { size: 16, tone: 'muted' }),
					lB: text(335, 270, 'base', { size: 16, tone: 'muted' }),
					cA: rect(470, 90, 110, 40, { tone: 'accent', fill: 0.45 }),
					cAL: text(525, 110, 'A', { size: 18 }),
					cAn: text(680, 110, 'adenine', { size: 16 }),
					cG: rect(470, 145, 110, 40, { tone: 'result', fill: 0.45 }),
					cGL: text(525, 165, 'G', { size: 18 }),
					cGn: text(680, 165, 'guanine', { size: 16 }),
					cBig: text(600, 210, 'big: two rings', { size: 15, tone: 'muted' }),
					cT: rect(470, 250, 70, 40, { tone: 'blue', fill: 0.45 }),
					cTL: text(505, 270, 'T', { size: 18 }),
					cTn: text(680, 270, 'thymine', { size: 16 }),
					cC: rect(470, 305, 70, 40, { tone: 'teal', fill: 0.45 }),
					cCL: text(505, 325, 'C', { size: 18 }),
					cCn: text(680, 325, 'cytosine', { size: 16 }),
					cSmall: text(600, 370, 'small: one ring', { size: 15, tone: 'muted' })
				}
			}
		},
		{
			short: 'A strand',
			chapter: 'insight',
			title: 'A chain with letters sticking out',
			body: [
				'Nucleotides join by <b>condensation</b>, like sugars and amino acids: the phosphate of one links to the sugar of the next, and a water molecule leaves at every link.',
				'The result is a strand with a <b>sugar–phosphate backbone</b> and the bases sticking out to one side, like letters on a ribbon. The order of the bases, here A T G C A, is the information.'
			],
			callout: {
				kind: 'tip',
				text: 'Starch, proteins and DNA are all made the same way: small units joined by condensation, one water per link. Digestion runs the same reactions backwards, as hydrolysis.'
			},
			changes: ['− nucleotide and cards', '+ a strand of 5 nucleotides', '+ water tags', '+ panel'],
			metrics: unknown,
			scene: { entities: strandScene() }
		},
		{
			short: 'Find a partner',
			chapter: 'predict',
			title: 'Which base pairs with which?',
			body: [
				'In DNA, two strands lie side by side, their bases meeting in the middle like the rungs of a ladder. The bases hold on with <b>hydrogen bonds</b>.',
				'Strand 1 reads A T G C A G. Which base sits opposite each one?'
			],
			revealBody: [
				'<b>A always pairs with T, and G always with C.</b> So strand 2 reads T A C G T C. An A–T pair is held by 2 hydrogen bonds; a G–C pair by 3.'
			],
			callout: {
				kind: 'concept',
				text: 'Each strand fixes the other. If you know one strand, you know its partner: the strands are <b>complementary</b>.'
			},
			changes: [
				'− strand and panel',
				'+ a ladder, strand 2 hidden',
				'~ (after you answer) strand 2 fills in, with hydrogen bonds'
			],
			metrics: unknown,
			predict: {
				question: 'Which pairs form between the two strands?',
				choices: [
					{
						text: 'A with G, and T with C',
						hint: 'A and G are both big two-ring bases. Together they would be too wide for the ladder.'
					},
					{ text: 'A with T, and G with C', correct: true },
					{
						text: 'each base with the same base: A with A',
						hint: 'Two big bases are too wide and two small ones too narrow. The rungs must all be the same width.'
					},
					{
						text: 'any base with any base',
						hint: 'Then the rungs would have different widths and the hydrogen bonds would not line up. Only two pairings fit.'
					}
				]
			},
			scene: { entities: pairScene(false) },
			live: ({ revealed }) => (revealed ? { scene: { entities: pairScene(true) } } : {})
		},
		{
			short: 'Why A–T, G–C',
			chapter: 'prove',
			title: 'Proving the pairs, then solving the puzzle',
			body: [
				'Each rung must fit the same 2 nm gap between the backbones, so it needs <b>one big base and one small one</b>. Of those, only A with T and G with C have hydrogen-bonding atoms that line up. That is why the pairs are fixed.',
				'So in any double-stranded DNA, <b>A = T and G = C</b>. Now solve the puzzle: if A is 30%, what percentage is G?'
			],
			revealBody: [
				'<b>20%.</b> T equals A, so A + T = 60%. That leaves 40% for G and C, which are equal: 20% each.'
			],
			callout: {
				kind: 'warn',
				text: 'It is not $100 - 30 = 70\\%$. That 70% is shared by T, G and C. Pair the bases first: A with T, G with C.'
			},
			changes: [
				'− ladder',
				'+ three test rungs',
				'+ the pairing rules and the working',
				'~ (after you answer) G and C fill in'
			],
			metrics: { a: '30%', t: '30%', g: '?', c: '?' },
			interact: {
				kind: 'input',
				prompt: 'G = …%',
				answer: 20,
				tolerance: 0.5,
				hints: [
					{ values: [30], text: 'That is T. A pairs with T, so T is 30%; G pairs with C.' },
					{ values: [70], text: '70% is T, G and C together. Take away T’s 30% first.' },
					{ values: [40], text: '40% is G and C together, and they are equal.' }
				],
				otherHint: 'A = T, so A + T = 60%. Split what is left equally between G and C.'
			},
			scene: { entities: proveScene(false) },
			live: ({ revealed }) =>
				revealed ? { scene: { entities: proveScene(true) }, metrics: known } : {}
		},
		{
			short: 'Change the mix',
			chapter: 'explore',
			title: 'More G–C, a stronger zip',
			body: [
				'Drag the slider to change the share of A in a DNA sample. T always matches A, and G and C share what is left equally.',
				'Count the hydrogen bonds in 100 base pairs. Each A–T pair has 2 and each G–C pair has 3, so DNA rich in G and C is held together more strongly. It needs a higher temperature to separate its strands.'
			],
			callout: {
				kind: 'tip',
				text: 'In 100 base pairs there are $2A$ A–T pairs (A% plus the same T%), so the number of hydrogen bonds is $2(2A) + 3(100 - 2A) = 300 - 2A$.'
			},
			changes: ['− test rungs', '+ bar chart of the four bases', '+ hydrogen-bond count'],
			metrics: mixScene(30).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'a', label: 'Adenine A (%)', min: 10, max: 40, step: 1, value: 30 }]
			},
			scene: mixScene(30).scene,
			live: (v) => mixScene(Number(v.a))
		},
		{
			short: 'The double helix',
			chapter: 'insight',
			title: 'A twisted ladder, 2 metres long',
			body: [
				'The ladder is twisted into a <b>double helix</b>, discovered in 1953 using X-ray pictures taken by Rosalind Franklin. It is about 2 nm wide, and each base pair adds 0.34 nm to its length: one full turn every 10 base pairs.',
				'A human cell has about 6.4 billion base pairs. At 0.34 nm each, that is about <b>2.2 m</b> of DNA, wound tightly round proteins to fit in the nucleus.'
			],
			callout: {
				kind: 'warn',
				text: 'The two strands are not the same: they are <b>complementary</b>. Where one reads ATG, the other reads TAC. They also run in opposite directions, like the two lanes of a road.'
			},
			changes: [
				'− chart and panel',
				'+ the double helix with its sizes',
				'+ the length calculation'
			],
			metrics: known,
			scene: { entities: helixScene() }
		},
		{
			short: 'Copy and code',
			chapter: 'insight',
			title: 'Unzip to copy; read in threes',
			body: [
				'Hydrogen bonds are weak one at a time, so enzymes can <b>unzip</b> DNA without breaking the strands. Each old strand then acts as a template: new nucleotides pair A with T and G with C, and you end with <b>two identical double helices</b>.',
				'The base sequence is read in groups of three, called codons. Why three? Two bases give only $4 \\times 4 = 16$ combinations, too few for 20 amino acids. Three give $4^3 = 64$, more than enough.'
			],
			callout: {
				kind: 'insight',
				text: 'Millions of weak hydrogen bonds together make DNA stable, yet each pair can be opened when needed. Strong covalent bonds hold each strand; weak hydrogen bonds hold the two strands together. That mix is what makes copying possible.'
			},
			changes: ['− double helix', '+ a ladder unzipping into two copies', '+ code panel'],
			metrics: known,
			scene: { entities: copyScene() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>DNA is a chain of <b>nucleotides</b>: phosphate + deoxyribose + one of four bases, A, T, G or C.</li><li>Nucleotides join by <b>condensation</b> into a sugar–phosphate backbone with the bases sticking out.</li><li>Two strands pair through <b>hydrogen bonds</b>: A–T (2) and G–C (3), one big base with one small.</li><li>So <b>A = T and G = C</b>: if A is 30%, G is 20%.</li><li>The strands are <b>complementary</b> and twist into a double helix 2 nm wide, 0.34 nm per base pair.</li><li>Weak hydrogen bonds let DNA unzip and be copied; three bases code for each amino acid ($4^3 = 64$).</li></ul>'
			],
			callout: { kind: 'next', text: 'Next: fats and soaps, where long oily chains meet water.' },
			changes: ['− ladders and panel', '+ the ladder from step 4', '+ recap card'],
			metrics: known,
			scene: {
				entities: {
					...ladder('L', 80, 130, 300, 45, SEQ6, { hbonds: true }),
					rules: panel(360, 60, 410, RECAP, { title: 'Rules', size: 17 })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'In a sample of double-stranded DNA, 35% of the bases are G. What percentage are A?',
			answer: 15,
			unit: '%',
			explain: 'C = G = 35%, so G + C = 70%. The other 30% is shared equally by A and T: 15% each.'
		},
		{
			kind: 'choice',
			question: 'One strand of DNA reads A T G C. What does the strand opposite it read?',
			choices: [
				{ text: 'A T G C' },
				{ text: 'T A C G', correct: true },
				{ text: 'G C A T' },
				{ text: 'C G T A' }
			],
			explain: 'A always pairs with T, and G with C: A→T, T→A, G→C, C→G.'
		},
		{
			kind: 'number',
			question:
				'A short stretch of DNA has 4 A–T pairs and 6 G–C pairs. How many hydrogen bonds hold its two strands together?',
			answer: 26,
			unit: 'hydrogen bonds',
			explain:
				'Each A–T pair has 2 and each G–C pair has 3: $4 \\times 2 + 6 \\times 3 = 8 + 18 = 26$.'
		}
	]
};

export default lesson;
