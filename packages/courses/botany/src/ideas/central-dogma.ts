import type { Entity, Tone } from '@dfs/engine';
import { cell, dna, mrna } from '@dfs/kit-bio-2d';
import { circle, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Big idea: the central dogma (a gene is a recipe, not a trait).
 * Uses transcription, translation, genetic-code.
 *
 * Facts checked: Crick stated the central dogma in 1958 (Symp. Soc. Exp.
 * Biol. 12: 138); it forbids transfer of sequence information from
 * protein back to nucleic acid, and RNA → DNA (reverse transcription,
 * retroviruses such as HIV, retrotransposons) is allowed in his 1970
 * restatement (Nature 227: 561). Some genes' final products are RNAs
 * (rRNA, tRNA). Mendel's tall/dwarf gene is LE, coding for gibberellin
 * 3β-hydroxylase (GA 3-oxidase), which converts GA20 to active GA1; the
 * le allele carries a single G → A change giving one amino-acid swap
 * (Ala → Thr) and a much less active enzyme, so le plants have less GA1
 * and short internodes (Lester et al. 1997, Plant Cell 9: 1435; Martin
 * et al. 1997, PNAS 94: 8907). UAA is a stop codon; AUG GCU AAA GGC =
 * Met Ala Lys Gly. Bigleaf hydrangea (H. macrophylla) is blue when
 * aluminium is available in acid soil (Al binds delphinidin-3-glucoside
 * in the sepals), pink in neutral to alkaline soil; the pH thresholds
 * (about 5.5 and 6.5) are rough horticultural figures.
 *
 * Built from generic shapes: the flow boxes, the pea stem with nodes,
 * the enzyme blob, gibberellin dots, the hydrangeas.
 */

type Entities = Record<string, Entity>;

function ell(cx: number, cy: number, rx: number, ry: number, n = 12): number[] {
	const out: number[] = [];
	for (let i = 0; i < n; i++) {
		const a = (i / n) * Math.PI * 2;
		out.push(Math.round(cx + Math.cos(a) * rx), Math.round(cy + Math.sin(a) * ry));
	}
	return out;
}

/** A pea stem with six nodes, each with a pair of leaves, internodes `gap` apart. */
function pea(p: string, x: number, base: number, gap: number, alpha = 1): Entities {
	const tone: Tone = 'result';
	const e: Entities = {
		[`${p}st`]: segment(x, base, x, base - gap * 6, { tone, width: 4, alpha })
	};
	for (let i = 0; i < 6; i++) {
		const y = base - gap * (i + 1);
		e[`${p}l${i}`] = polygon(ell(x - 14, y, 12, 5), { tone, fill: 0.5, width: 1.5, alpha });
		e[`${p}r${i}`] = polygon(ell(x + 14, y, 12, 5), { tone, fill: 0.5, width: 1.5, alpha });
	}
	return e;
}

const FLOW: [string, string, Tone][] = [
	['DNA', 'the recipe', 'unknown'],
	['RNA', 'a working copy', 'teal'],
	['protein', 'the worker', 'given'],
	['trait', 'what you see', 'result']
];
const ARROWS = ['transcription', 'translation', 'with the surroundings'];

/** DNA → RNA → protein → trait, big (mid-stage) or as a strip along the top. */
function flow(big: boolean, active = -1): Entities {
	const e: Entities = {};
	const w = big ? 130 : 104;
	const h = big ? 70 : 36;
	const y = big ? 165 : 25;
	const cx = (i: number) => (big ? 100 + i * 200 : 175 + i * 150);
	FLOW.forEach(([name, sub, tone], i) => {
		e[`fb${i}`] = rect(cx(i) - w / 2, y, w, h, {
			tone,
			fill: big || i === active ? 0.35 : 0.06,
			width: i === active ? 3 : 2
		});
		e[`ft${i}`] = text(cx(i), big ? y + 26 : y + h / 2, name, { size: big ? 20 : 16, tone });
		if (big) e[`fs${i}`] = text(cx(i), y + 52, sub, { size: 14, bold: false });
		if (i < 3) {
			e[`fa${i}`] = segment(cx(i) + w / 2 + 6, y + h / 2, cx(i + 1) - w / 2 - 6, y + h / 2, {
				tone: 'muted',
				width: big ? 3 : 2,
				arrow: 'end'
			});
			if (big) e[`fl${i}`] = text(cx(i) + 100, y + h + 30, ARROWS[i]!, { size: 14, tone: 'muted' });
		}
	});
	return e;
}

// ── Step 1 ───────────────────────────────────────────────────────────────────
function opening(): Entities {
	return {
		q: text(400, 50, 'How does a stretch of DNA make a pea plant tall?', { size: 18 }),
		d: dna(200, 220, 'ATGGCTAAAGGC', { step: 26 }),
		dL: text(200, 300, 'a gene: a stretch of DNA', { size: 15 }),
		arrow: segment(355, 220, 455, 220, { tone: 'error', width: 3, arrow: 'end', dashed: true }),
		qm: text(405, 195, '?', { size: 24, tone: 'unknown' }),
		soil: segment(470, 380, 580, 380, { tone: 'accent', width: 3 }),
		...pea('P', 525, 380, 38),
		pL: text(525, 405, 'tall stem', { size: 15 }),
		tagBox: rect(590, 115, 190, 190, { tone: 'error', fill: 0.06, width: 2, dashed: true }),
		tagHead: text(685, 139, 'COMMON IDEA', { size: 14, tone: 'error' }),
		tag0: text(685, 173, '“a gene for', { size: 15, bold: false }),
		tag1: text(685, 197, 'tallness” is a', { size: 15, bold: false }),
		tag2: text(685, 221, 'tiny plan of', { size: 15, bold: false }),
		tag3: text(685, 245, 'the trait and', { size: 15, bold: false }),
		tag4: text(685, 269, 'builds it', { size: 15, bold: false })
	};
}

// ── Step 3: transcription ────────────────────────────────────────────────────
function transcribe(): Entities {
	return {
		...flow(false, 1),
		c: cell(130, 250, 'plant', { s: 0.5, highlight: 'nucleus' }),
		cL: text(130, 330, 'a plant cell: the DNA', { size: 14, bold: false }),
		cL2: text(130, 352, 'stays in the nucleus', { size: 14, bold: false }),
		z1: segment(160, 235, 350, 160, { tone: 'unknown', width: 1.5, dashed: true }),
		z2: segment(160, 265, 350, 340, { tone: 'unknown', width: 1.5, dashed: true }),
		d: dna(545, 250, 'ATGGCTAAAGGCTAA', {
			step: 26,
			unzip: 1,
			mode: 'transcription',
			build: 1
		}),
		dT: text(545, 125, 'a gene, opened up (much magnified)', { size: 15 }),
		dB: text(545, 380, 'mRNA built along one strand: U in place of T', { size: 15, tone: 'teal' })
	};
}

// ── Step 4: translation ──────────────────────────────────────────────────────
const SEQ = 'AUGGCUAAAGGCUAA';
function translate(k: number) {
	const made = Math.min(k + 1, 4);
	return {
		scene: {
			entities: {
				...flow(false, 2),
				m: mrna(400, 290, SEQ, { ribosome: k, chain: true, aminoAcids: true }),
				mB: text(400, 385, 'the ribosome reads one codon (three letters) at a time', {
					size: 15
				}),
				fold: text(705, 190, made === 4 ? 'chain done:' : 'the chain grows', {
					size: 15,
					tone: 'given'
				}),
				fold2: text(705, 213, made === 4 ? 'it folds into' : 'one amino acid', {
					size: 15,
					bold: false
				}),
				fold3: text(705, 236, made === 4 ? 'a protein' : 'per codon', { size: 15, bold: false })
			}
		},
		metrics: {
			stage: 'translation',
			out: k >= 4 ? 'stop: 4 amino acids' : `${made} amino acid${made > 1 ? 's' : ''}`
		}
	};
}

// ── Step 5: LE or le ─────────────────────────────────────────────────────────
type Allele = 'LE' | 'le';
function gene(a: Allele) {
	const ok = a === 'LE';
	const e: Entities = {
		...flow(false, 3),
		gBox: rect(30, 160, 150, 80, { tone: 'unknown', fill: 0.2, width: 2 }),
		gT: text(105, 185, `${a} gene`, { size: 18, tone: 'unknown' }),
		gT2: text(105, 215, ok ? '…G…' : '…A… (one change)', { size: 14, tone: ok ? 'ink' : 'error' }),
		a1: segment(186, 200, 232, 200, { tone: 'muted', width: 3, arrow: 'end' }),
		enz: polygon([240, 175, 300, 160, 345, 185, 330, 205, 300, 200, 330, 222, 300, 245, 245, 230], {
			tone: 'given',
			fill: ok ? 0.5 : 0.15,
			width: 2,
			dashed: !ok
		}),
		enzL: text(292, 275, 'enzyme', { size: 15, tone: 'given' }),
		enzL2: text(292, 298, ok ? 'works well' : 'works poorly', {
			size: 14,
			tone: ok ? 'result' : 'error',
			bold: false
		}),
		a2: segment(355, 200, 405, 200, { tone: 'muted', width: 3, arrow: 'end' }),
		gaT: text(490, 150, 'GA20 → GA1', { size: 16, tone: 'teal' }),
		gaL: text(490, 300, ok ? 'plenty of active' : 'little active', { size: 14, bold: false }),
		gaL2: text(490, 322, 'gibberellin', { size: 14, bold: false }),
		a3: segment(570, 200, 620, 200, { tone: 'muted', width: 3, arrow: 'end' }),
		soil: segment(630, 370, 760, 370, { tone: 'accent', width: 3 }),
		...pea('P', 695, 370, ok ? 40 : 13),
		pL: text(695, 393, ok ? 'tall:' : 'dwarf:', { size: 14, tone: ok ? 'result' : 'given' }),
		pL2: text(695, 414, ok ? 'long internodes' : 'short internodes', {
			size: 14,
			tone: ok ? 'result' : 'given'
		})
	};
	const dots: [number, number][] = [
		[440, 190],
		[470, 175],
		[500, 195],
		[530, 180],
		[455, 225],
		[490, 240],
		[525, 220],
		[510, 260]
	];
	dots.forEach(([x, y], i) => {
		e[`ga${i}`] = circle(x, y, 8, { tone: 'teal', filled: true, alpha: ok || i < 2 ? 1 : 0 });
	});
	return {
		scene: { entities: e },
		metrics: { stage: 'protein → trait', out: ok ? 'tall' : 'dwarf' }
	};
}

// ── Step 6: hydrangeas ───────────────────────────────────────────────────────
function hydrangea(p: string, x: number, tone: Tone, fill: number): Entities {
	const e: Entities = {
		[`${p}st`]: segment(x, 330, x, 190, { tone: 'result', width: 5 }),
		[`${p}l`]: polygon(ell(x - 34, 270, 30, 12), { tone: 'result', fill: 0.5, width: 1.5 }),
		[`${p}r`]: polygon(ell(x + 34, 250, 30, 12), { tone: 'result', fill: 0.5, width: 1.5 })
	};
	const heads: [number, number][] = [
		[0, 0],
		[-28, -8],
		[28, -8],
		[-16, -30],
		[16, -30],
		[-20, 18],
		[20, 18],
		[0, -46]
	];
	heads.forEach(([dx, dy], i) => {
		e[`${p}h${i}`] = polygon(ell(x + dx, 160 + dy, 16, 16), { tone, fill, width: 1.8 });
	});
	return e;
}

function hydrangeas(): Entities {
	return {
		top: text(400, 50, 'Cuttings of one hydrangea in two soils', { size: 18 }),
		...hydrangea('A', 200, 'blue', 0.55),
		...hydrangea('B', 600, 'error', 0.3),
		sA: rect(60, 330, 280, 50, { tone: 'accent', fill: 0.15, width: 0 }),
		sB: rect(460, 330, 280, 50, { tone: 'accent', fill: 0.15, width: 0 }),
		sAL: text(200, 355, 'acid soil, below about pH 5.5', { size: 14 }),
		sBL: text(600, 355, 'about pH 6.5 or above', { size: 14 }),
		fA: text(200, 405, 'blue: aluminium reaches the flowers', { size: 14, tone: 'blue' }),
		fB: text(600, 405, 'pink: little aluminium taken up', { size: 14, tone: 'error' }),
		same: segment(320, 200, 480, 200, { tone: 'unknown', width: 3, arrow: 'both' }),
		sameL: text(400, 180, 'same genes', { size: 16, tone: 'unknown' })
	};
}

// ── Step 7: what it does not say ─────────────────────────────────────────────
function caveats(): Entities {
	return {
		...flow(true),
		back: segment(270, 150, 130, 150, { tone: 'error', width: 3, arrow: 'end', dashed: true }),
		backL: text(200, 102, 'RNA → DNA does happen:', { size: 14, tone: 'error' }),
		backL2: text(200, 124, 'reverse transcription (HIV)', { size: 14, bold: false }),
		never: polygon([500, 240, 500, 320, 100, 320, 100, 240], {
			tone: 'muted',
			width: 2,
			open: true,
			dashed: true
		}),
		neverX: text(300, 320, '✗', { size: 26, tone: 'error' }),
		neverL: text(300, 352, 'protein → DNA or RNA: never seen', { size: 15 }),
		rnaL: text(400, 400, 'some genes’ final product is RNA itself (e.g. in ribosomes)', {
			size: 15,
			bold: false
		})
	};
}

const RULES = [
	'DNA → RNA: transcription, in the nucleus',
	'RNA → protein: translation, at ribosomes',
	'A gene is a recipe for one product, usually a protein',
	'Traits come from many products plus the surroundings',
	'RNA → DNA can happen; protein → DNA never seen'
];

const idea: CaseStudyInput = {
	category: 'ideas',
	uses: ['transcription', 'translation', 'genetic-code'],
	lesson: {
		id: 'central-dogma',
		title: 'The central dogma: a gene is a recipe, not a trait',
		summary:
			'There is no gene that is “tallness”. Follow Mendel’s tall pea gene from DNA to RNA to protein to stem, and see why genes and traits are not the same thing.',
		level: 'intermediate',
		minutes: 7,
		version: 1,
		requires: [],
		goals: [
			{ text: 'State the flow DNA → RNA → protein', step: 2 },
			{ text: 'Follow a ribosome reading mRNA', step: 4 },
			{ text: 'Trace how one pea gene leads to a tall stem', step: 5 },
			{ text: 'Explain why a gene is not a trait', step: 7 }
		],
		metrics: [
			{ key: 'stage', label: 'Stage' },
			{ key: 'out', label: 'Result' }
		],
		steps: [
			{
				short: 'Common idea',
				chapter: 'problem',
				title: 'Genes: what most people think',
				body: [
					'You often read about “a gene for tallness” or “a gene for blue eyes”. The picture many people carry is that a gene is a tiny plan of the trait, and builds it directly.',
					'Mendel’s tall pea plants carry a tall version of a gene called <b>LE</b>. How does a stretch of DNA in a cell make a whole stem longer?'
				],
				changes: ['+ a gene', '+ a tall pea stem', '+ the common idea'],
				metrics: { stage: '?', out: '?' },
				scene: { entities: opening() }
			},
			{
				short: 'What it says',
				chapter: 'insight',
				title: 'What the central dogma actually says',
				body: [
					'<b>Information in a gene flows from DNA to RNA to protein, and proteins, together with the surroundings, shape the traits we see.</b>',
					'Francis Crick called this the <b>central dogma</b> in 1958. A gene is like a recipe for one product, usually a protein. A trait is what many such products, working together, end up making.'
				],
				callout: {
					kind: 'insight',
					text: 'Copying DNA into RNA is <b>transcription</b>. Reading RNA to build a protein is <b>translation</b>.'
				},
				changes: ['− the gene and the stem', '+ the flow DNA → RNA → protein → trait'],
				metrics: { stage: 'the whole flow', out: '?' },
				scene: { entities: flow(true) }
			},
			{
				short: 'Copy the recipe',
				chapter: 'explore',
				title: 'First, copy the recipe',
				body: [
					'In the nucleus of a plant cell, an enzyme opens a short stretch of DNA and builds a matching strand of <b>messenger RNA</b> (mRNA) along one side. RNA uses the letter U where DNA uses T.',
					'The DNA stays in the nucleus. The mRNA copy travels out into the cytoplasm, the jelly that fills the cell.'
				],
				changes: ['~ the flow shrinks to a strip', '+ a plant cell', '+ a gene being transcribed'],
				metrics: { stage: 'transcription', out: 'mRNA' },
				scene: { entities: transcribe() }
			},
			{
				short: 'Read the recipe',
				chapter: 'explore',
				title: 'Then, read the recipe',
				body: [
					'In the cytoplasm, a <b>ribosome</b> reads the mRNA three letters at a time. Each three-letter <b>codon</b> stands for one amino acid. Drag the slider to move the ribosome along.',
					'The amino acids join into a chain, which folds into a protein. A stop codon (here UAA) ends it. This short stretch is made up; real proteins are usually hundreds of amino acids long.'
				],
				changes: ['− the cell and the DNA', '+ an mRNA and a ribosome', '+ the growing chain'],
				interact: {
					kind: 'slider',
					controls: [{ key: 'k', label: 'Ribosome at codon', min: 0, max: 4, step: 1, value: 0 }]
				},
				metrics: translate(0).metrics,
				scene: translate(0).scene,
				live: (v) => translate(Math.max(0, Math.min(4, Math.round(Number(v.k) || 0))))
			},
			{
				short: 'Protein to stem',
				chapter: 'derive',
				title: 'From one protein to a tall stem',
				body: [
					'Mendel’s tall allele, <b>LE</b>, is the recipe for an enzyme. The enzyme turns an inactive form of the growth hormone <b>gibberellin</b> (GA20) into the active form (GA1), and GA1 makes the stem grow long between its leaves.',
					'Dwarf peas carry <b>le</b>: one DNA letter is changed, G to A, which swaps one amino acid in the enzyme. It works poorly, little GA1 is made, and the stem stays short. Switch between them.'
				],
				callout: {
					kind: 'insight',
					text: 'So “the gene for tallness” is shorthand. The gene makes an enzyme, the enzyme makes a hormone, and the hormone makes stem cells grow.'
				},
				changes: ['− the mRNA', '+ gene → enzyme → hormone → stem', '~ LE or le, as you choose'],
				interact: {
					kind: 'toggle',
					key: 'allele',
					label: 'Allele',
					value: 'LE',
					options: [
						{ value: 'LE', label: 'LE (tall)' },
						{ value: 'le', label: 'le (dwarf)' }
					]
				},
				metrics: gene('LE').metrics,
				scene: gene('LE').scene,
				live: (v) => gene(String(v.allele) === 'le' ? 'le' : 'LE')
			},
			{
				short: 'Same genes, two colours',
				chapter: 'explore',
				title: 'Same genes, different flowers',
				body: [
					'Cuttings from one bigleaf hydrangea (<i>Hydrangea macrophylla</i>) have identical genes. In acid soil, roughly below pH 5.5, the flower heads turn blue. In soil around pH 6.5 or above, they turn pink.',
					'In acid soil, aluminium dissolves, the roots take it up, and it binds the flowers’ pink pigment, turning it blue. The genes did not change; the surroundings changed what their products do.'
				],
				changes: ['− the pea pathway', '+ two hydrangeas from one plant', '+ two soils'],
				metrics: { stage: 'genes + surroundings', out: 'blue or pink' },
				scene: { entities: hydrangeas() }
			},
			{
				short: 'What it doesn’t say',
				chapter: 'insight',
				title: 'What the central dogma does not say',
				body: [
					'It does not say a gene <i>is</i> a trait. One gene can affect several traits, and most traits, such as the height of wheat or of people, depend on many genes and on the surroundings.',
					'Nor are the arrows strictly one-way. Some genes’ final product is RNA itself. Some viruses, such as HIV, copy RNA back into DNA: <b>reverse transcription</b>. What has never been seen is a protein’s sequence copied back into DNA or RNA.'
				],
				callout: {
					kind: 'warn',
					text: 'Myth: “a gene for tallness builds tallness”. Truth: a gene is a recipe for one product, usually a protein; traits come from many products working together, shaped by the surroundings. And Crick’s dogma never ruled out RNA → DNA: what it forbids is information flowing back out of a protein.'
				},
				changes: [
					'− the hydrangeas',
					'+ the full flow',
					'+ RNA → DNA',
					'+ protein → DNA: never seen'
				],
				metrics: { stage: 'the whole flow', out: '—' },
				scene: { entities: caveats() }
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>The <b>central dogma</b>: information flows DNA → RNA (<b>transcription</b>) → protein (<b>translation</b>).</li><li>A gene is a recipe for one product, usually a protein, not a little copy of a trait.</li><li>Pea height: LE → an enzyme → active gibberellin → long stems; le works poorly → dwarf.</li><li>Traits come from many genes plus the surroundings; RNA → DNA (reverse transcription) also happens; protein → DNA or RNA has never been seen.</li></ul>'
				],
				changes: ['~ the flow shrinks to a strip', '+ the rules'],
				metrics: { stage: 'the whole flow', out: '—' },
				scene: {
					entities: {
						...flow(false),
						rules: panel(115, 110, 570, RULES, { title: 'The central dogma', size: 16 })
					}
				}
			}
		],
		quiz: [
			{
				kind: 'choice',
				question:
					'People call LE in peas “the gene for tallness”. What does the LE gene actually code for?',
				choices: [
					{ text: 'A small model of a tall stem' },
					{ text: 'An enzyme that helps make the active form of a growth hormone', correct: true },
					{ text: 'A message telling the stem to keep growing, read directly by stem cells' },
					{ text: 'Extra copies of itself, placed in the stem' }
				],
				explain:
					'LE codes for an enzyme that makes active gibberellin; the hormone, not the gene itself, makes the stem cells grow.'
			},
			{
				kind: 'choice',
				question: 'In which order does genetic information usually flow in a cell?',
				choices: [
					{ text: 'Protein → RNA → DNA' },
					{ text: 'DNA → protein → RNA' },
					{ text: 'DNA → RNA → protein', correct: true },
					{ text: 'RNA → protein → DNA' }
				],
				explain:
					'DNA is transcribed into RNA, and RNA is translated into protein; information has never been seen to flow from protein back.'
			},
			{
				kind: 'choice',
				question:
					'Cuttings of one hydrangea give blue flowers in acid soil and pink ones in neutral or alkaline soil. What does this show?',
				choices: [
					{
						text: 'The same genes can give different traits in different surroundings',
						correct: true
					},
					{ text: 'The soil rewrote the plant’s genes' },
					{ text: 'Flower colour has nothing to do with genes' }
				],
				explain:
					'The genes are identical; aluminium from acid soil changes the colour of the pigment their products make.'
			}
		]
	}
};

export default idea;
