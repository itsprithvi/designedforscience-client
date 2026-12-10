import type { Entity, Tone } from '@dfs/engine';
import { cell, microbe, plant } from '@dfs/kit-bio-2d';
import { card, circle, panel, polygon, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/botany/README.md, module 12, gm-crops.
 * Cotton bolls, the bollworm, Cry crystals, gut cells, rice grains and the
 * resistance dots are generic shapes; the kit has no insect gut or crop
 * entities beyond `plant`.
 *
 * Facts (NCERT Class 12 ch. 10–11; Campbell; Raven):
 * - Agrobacterium tumefaciens causes crown gall; its Ti plasmid's T-DNA is
 *   transferred and joined into the plant's DNA; disarmed Ti plasmids are
 *   vectors. Gene gun: gold or tungsten particles coated with DNA.
 * - Bt Cry proteins are inactive protoxin crystals; the alkaline insect gut
 *   dissolves them, gut proteases activate them, the toxin binds receptors on
 *   midgut cells and makes pores; cells swell and burst (NCERT wording).
 *   NCERT genes: cryIAc and cryIIAb (cotton bollworms), cryIAb (corn borer);
 *   modern names cry1Ac, cry2Ab, cry1Ab.
 * - India approved Bt cotton (Bollgard, cry1Ac) in 2002 and Bollgard II
 *   (cry1Ac + cry2Ab) in 2006; Bt hybrids now cover over 90% of the cotton
 *   area. Pink bollworm resistance to Cry1Ac was reported from Gujarat in
 *   2009–2010 and to Bollgard II widely by about 2015.
 * - Golden Rice: psy (daffodil in the first version, maize in Golden Rice 2)
 *   and crtI from the soil bacterium Pantoea ananatis (formerly Erwinia);
 *   beta-carotene in the endosperm. Approved for growing in the Philippines
 *   in 2021; a Philippine court halted it in 2024.
 * - Flavr Savr tomato, 1994 (USA). RNAi against Meloidogyne incognita in
 *   tobacco (NCERT).
 * - India: Bt brinjal moratorium February 2010; GEAC approved environmental
 *   release of GM mustard DMH-11 in October 2022 (case then in the Supreme
 *   Court). Bangladesh has grown Bt brinjal since 2014.
 * - US National Academies of Sciences report (2016): no substantiated
 *   evidence that approved GM foods are less safe to eat than conventional
 *   ones. The resistance dots in step 7 are illustrative, not data.
 */

type Entities = Record<string, Entity>;

/** A cotton boll: white lint lobes on a green bract. */
function boll(p: string, x: number, y: number): Entities {
	return {
		[`${p}br`]: polygon([x - 30, y + 18, x, y + 34, x + 30, y + 18, x, y + 4], {
			tone: 'result',
			fill: 0.5,
			width: 1.5
		}),
		[`${p}l0`]: circle(x - 16, y - 4, 17, { tone: 'muted' }),
		[`${p}l1`]: circle(x + 16, y - 4, 17, { tone: 'muted' }),
		[`${p}l2`]: circle(x, y - 20, 17, { tone: 'muted' })
	};
}

/** A caterpillar (bollworm larva), head on the right. */
function larva(p: string, x: number, y: number, s = 1, tone: Tone = 'error'): Entities {
	const out: Entities = {};
	for (let i = 0; i < 6; i++)
		out[`${p}s${i}`] = circle(x + (i - 2.5) * 13 * s, y + (i % 2 ? -2 : 2) * s, 8 * s, {
			tone,
			filled: true,
			alpha: 0.6
		});
	out[`${p}h`] = circle(x + 3.5 * 13 * s, y - 3 * s, 8 * s, { tone: 'ink', filled: true });
	return out;
}

// ── Step 1 ───────────────────────────────────────────────────────────────────
function opening(): Entities {
	return {
		cot: plant(200, 230, 'dicot', { s: 0.8, flower: false }),
		...boll('b1', 160, 105),
		...boll('b2', 248, 130),
		cotL: text(200, 415, 'Bt cotton', { size: 16, tone: 'result' }),
		...larva('lv', 540, 200, 1.6),
		lvL: text(540, 250, 'pink bollworm', { size: 16, tone: 'error' }),
		q: text(540, 120, '?', { size: 44, tone: 'unknown' }),
		foot: text(540, 320, 'the pest it was meant to kill', { size: 15, bold: false }),
		foot2: text(540, 345, 'is feeding on it again', { size: 15, bold: false })
	};
}

// ── Step 2: Agrobacterium ────────────────────────────────────────────────────
function agro(): Entities {
	return {
		bac: microbe(170, 200, 'bacillus', {
			s: 0.6,
			hide: ['flagellum', 'pili', 'plasmids']
		}),
		bacL: text(170, 120, '$\\textit{Agrobacterium tumefaciens}$', { size: 16 }),
		ti: circle(170, 300, 34, { tone: 'teal' }),
		tiT: polygon(
			Array.from({ length: 9 }, (_, k) => {
				const a = ((40 + k * 8) * Math.PI) / 180;
				return [170 + Math.cos(a) * 34, 300 - Math.sin(a) * 34];
			}).flat(),
			{ open: true, width: 8, tone: 'unknown' }
		),
		tiL: text(170, 360, 'Ti plasmid', { size: 15, tone: 'teal' }),
		tiL2: text(170, 385, 'violet: T-DNA', { size: 15, tone: 'unknown' }),
		arr: segment(290, 260, 420, 230, { arrow: 'end', width: 3, tone: 'unknown' }),
		arrL: text(355, 280, 'T-DNA moves in', { size: 14, bold: false }),
		pc: cell(590, 225, 'plant', {
			s: 0.75,
			detail: 'simple',
			highlight: ['nucleus'],
			labels: ['nucleus']
		}),
		pcL: text(590, 370, 'joined into the plant cell’s own DNA', { size: 15, tone: 'unknown' }),
		gall: text(590, 400, 'in nature: a tumour, crown gall', { size: 15, bold: false })
	};
}

// ── Step 3: making a GM plant ────────────────────────────────────────────────
function pipeline(): Entities {
	const row1 = 120;
	const row2 = 300;
	return {
		c1: card(120, row1, 'new gene', { w: 150, h: 50, size: 15, tone: 'unknown' }),
		a1: segment(200, row1, 250, row1, { arrow: 'end', width: 2.5, tone: 'muted' }),
		c2: card(370, row1 - 35, 'disarmed Ti plasmid', { w: 220, h: 46, size: 15, tone: 'teal' }),
		or: text(370, row1 + 2, 'or', { size: 14, bold: false }),
		c2b: card(370, row1 + 38, 'gene gun (gold particles)', {
			w: 220,
			h: 46,
			size: 15,
			tone: 'given'
		}),
		a2: segment(485, row1, 535, row1, { arrow: 'end', width: 2.5, tone: 'muted' }),
		c3: card(650, row1, 'plant cells', { w: 200, h: 50, size: 15, tone: 'result' }),
		a3: segment(650, row1 + 30, 650, row2 - 30, { arrow: 'end', width: 2.5, tone: 'muted' }),
		c4: card(650, row2, 'select: marker', { w: 200, h: 50, size: 15, tone: 'error' }),
		a4: segment(545, row2, 495, row2, { arrow: 'end', width: 2.5, tone: 'muted' }),
		c5: card(390, row2, 'tissue culture', { w: 200, h: 50, size: 15, tone: 'given' }),
		a5: segment(285, row2, 235, row2, { arrow: 'end', width: 2.5, tone: 'muted' }),
		c6: card(140, row2, 'whole plant', { w: 180, h: 50, size: 15, tone: 'result' }),
		chk: text(140, 355, 'PCR: is the gene there?', { size: 15, tone: 'accent' }),
		foot: text(400, 410, 'the gene and its marker go into the DNA of every cell of the new plant', {
			size: 15,
			bold: false
		})
	};
}

// ── Step 4: Bt crystals ──────────────────────────────────────────────────────
function crystal(p: string, x: number, y: number, s = 1): Entity {
	return polygon([x, y - 14 * s, x + 9 * s, y, x, y + 14 * s, x - 9 * s, y], {
		tone: 'given',
		fill: 0.7,
		width: 1.5
	});
}

function btBug(): Entities {
	return {
		bt: microbe(260, 220, 'bacillus', { s: 0.9, hide: ['flagellum', 'pili', 'plasmids'] }),
		cr0: crystal('a', 330, 225),
		cr1: crystal('b', 200, 215),
		crL: text(260, 330, 'diamond: Cry protein crystal', { size: 15, tone: 'given' }),
		btL: text(260, 110, '$\\textit{Bacillus thuringiensis}$ (Bt)', { size: 17 }),
		info: panel(
			480,
			130,
			290,
			[
				'made as an inactive crystal',
				'harmless until switched on',
				'each Cry type kills only',
				'some insect groups'
			],
			{ title: 'Cry protein (Bt toxin)', size: 15, lineH: 34 }
		),
		use: text(400, 400, 'Bt sprays have been used on crops for decades, by organic farmers too', {
			size: 15,
			bold: false
		})
	};
}

// ── Step 5: inside the gut ───────────────────────────────────────────────────
type Gut = 'insect' | 'human';

function gut(g: Gut) {
	const insect = g === 'insect';
	const out: Entities = {
		head: text(
			400,
			60,
			insect ? 'bollworm gut: alkaline, with receptors' : 'human gut: acidic stomach, no receptors',
			{
				size: 18,
				tone: insect ? 'error' : 'blue'
			}
		)
	};
	for (let i = 0; i < 6; i++) {
		const x = 130 + i * 95;
		const swell = insect && (i === 2 || i === 3);
		out[`gc${i}`] = rect(x, swell ? 250 : 270, 85, swell ? 110 : 90, {
			tone: 'teal',
			fill: swell ? 0.35 : 0.2,
			width: 2
		});
		if (insect) {
			out[`rc${i}`] = polygon([x + 42, 270, x + 42, 258, x + 34, 250, x + 42, 258, x + 50, 250], {
				open: true,
				width: 2.5,
				tone: 'result'
			});
		}
	}
	out.gL = text(400, 395, 'cells lining the gut', { size: 15, bold: false });
	if (insect) {
		[2, 3].forEach((i) => {
			const x = 130 + i * 95 + 42;
			out[`tx${i}`] = rect(x - 8, 228, 16, 18, { tone: 'given', fill: 0.9, width: 1.5 });
			out[`pore${i}`] = segment(x, 250, x, 290, { width: 5, tone: 'error', dashed: true });
		});
		out.cr = crystal('c', 200, 150, 1.4);
		out.crA = segment(225, 150, 290, 180, { arrow: 'end', width: 2, tone: 'given' });
		out.crL = text(200, 110, 'crystal dissolves', { size: 15, tone: 'given' });
		out.acL = text(470, 150, 'active toxin binds, punches pores', { size: 15, tone: 'error' });
		out.acL2 = text(470, 175, 'cells swell and burst', { size: 15, tone: 'error' });
	} else {
		[180, 260, 340, 430, 520, 600].forEach((x, i) => {
			out[`frag${i}`] = circle(x, 180 + (i % 2) * 30, 5, { tone: 'given', filled: true });
		});
		out.crL = text(400, 130, 'protein broken down like any other protein', {
			size: 15,
			tone: 'blue'
		});
		out.acL = text(400, 240, 'no receptors to bind to', { size: 15, tone: 'blue' });
	}
	return {
		scene: { entities: out },
		metrics: { gene: 'cry', status: insect ? 'toxic to bollworm' : 'no effect found' }
	};
}

// ── Step 6: Bt cotton in India ───────────────────────────────────────────────
function india(): Entities {
	return {
		tl: segment(90, 160, 710, 160, { width: 3, tone: 'muted' }),
		y1: circle(160, 160, 8, { tone: 'result', filled: true }),
		y1L: text(160, 125, '2002', { size: 18, tone: 'result' }),
		y1T: text(160, 195, 'Bt cotton approved', { size: 15 }),
		y1T2: text(160, 220, 'one gene: cry1Ac', { size: 15, bold: false }),
		y2: circle(400, 160, 8, { tone: 'result', filled: true }),
		y2L: text(400, 125, '2006', { size: 18, tone: 'result' }),
		y2T: text(400, 195, 'Bollgard II', { size: 15 }),
		y2T2: text(400, 220, 'two genes: cry1Ac + cry2Ab', { size: 15, bold: false }),
		y3: circle(640, 160, 8, { tone: 'result', filled: true }),
		y3L: text(640, 125, 'today', { size: 18, tone: 'result' }),
		y3T: text(640, 195, 'over 90% of', { size: 15 }),
		y3T2: text(640, 220, 'India’s cotton area', { size: 15, bold: false }),
		...boll('b1', 400, 330),
		ncert: text(400, 410, 'NCERT writes the genes cryIAc and cryIIAb (cotton), cryIAb (maize)', {
			size: 15,
			bold: false
		})
	};
}

// ── Step 7: resistance ───────────────────────────────────────────────────────
function resistance(): Entities {
	const out: Entities = {
		h1: text(210, 75, 'Bt plants only', { size: 17, tone: 'error' }),
		h2: text(590, 75, 'Bt plants + non-Bt refuge', { size: 17, tone: 'result' }),
		key: text(400, 415, 'filled dot: a resistant bollworm (illustration, not data)', {
			size: 15,
			bold: false
		})
	};
	const noRef = [0, 1, 3, 6, 9];
	const ref = [0, 0, 1, 1, 1];
	for (let g = 0; g < 5; g++) {
		const y = 120 + g * 55;
		out[`gl${g}`] = text(400, y, `gen ${g + 1}`, { size: 14, bold: false });
		for (let i = 0; i < 10; i++) {
			out[`n${g}_${i}`] = circle(90 + i * 26, y, 9, { tone: 'error', filled: i < noRef[g]! });
			out[`r${g}_${i}`] = circle(470 + i * 26, y, 9, { tone: 'result', filled: i < ref[g]! });
		}
	}
	return out;
}

// ── Step 8: Golden Rice ──────────────────────────────────────────────────────
function grain(p: string, x: number, y: number, tone: Tone, fill: number): Entities {
	return {
		[p]: polygon(
			Array.from({ length: 16 }, (_, k) => {
				const a = (k / 16) * Math.PI * 2;
				return [x + Math.cos(a) * 22, y + Math.sin(a) * 50];
			}).flat(),
			{ tone, fill, width: 2 }
		)
	};
}

function golden(): Entities {
	return {
		...grain('w', 130, 200, 'muted', 0.08),
		wL: text(130, 280, 'ordinary rice', { size: 15, bold: false }),
		...grain('g', 260, 200, 'given', 0.6),
		gL: text(260, 280, 'Golden Rice', { size: 15, tone: 'given' }),
		gL2: text(195, 320, 'beta-carotene colours the grain', { size: 15, bold: false }),
		genes: panel(
			390,
			90,
			380,
			[
				'psy: from daffodil (first version),',
				'later from maize',
				'crtI: from a bacterium (Pantoea)',
				'body turns beta-carotene into vitamin A'
			],
			{ title: 'Two genes added', size: 15, lineH: 34 }
		),
		status: text(580, 340, 'Philippines: approved 2021,', { size: 15 }),
		status2: text(580, 365, 'halted by a court in 2024', { size: 15 })
	};
}

// ── Step 9: Flavr Savr and RNAi ──────────────────────────────────────────────
function others(): Entities {
	return {
		tom: circle(150, 180, 55, { tone: 'error', filled: true, alpha: 0.6 }),
		tomS: polygon([130, 128, 150, 118, 170, 128], { open: true, width: 3, tone: 'result' }),
		tomL: text(150, 265, 'Flavr Savr tomato, 1994', { size: 16 }),
		tomL2: text(150, 290, 'softened more slowly', { size: 15, bold: false }),
		root: polygon([500, 90, 500, 200, 470, 300, 500, 200, 540, 300], {
			open: true,
			width: 6,
			tone: 'muted'
		}),
		...larva('nem', 470, 250, 0.6, 'muted'),
		rootL: text(420, 110, 'tobacco root', { size: 15, bold: false }),
		nemL: text(650, 210, 'root-knot nematode', { size: 15 }),
		nemL2: text(650, 235, '$\\textit{Meloidogyne incognita}$', { size: 15, bold: false }),
		rnai: panel(
			350,
			350,
			420,
			['tobacco makes double-stranded RNA from a', 'nematode gene → silences it in the worm'],
			{ size: 15, lineH: 30 }
		)
	};
}

// ── Step 10: the debate ──────────────────────────────────────────────────────
function debate(): Entities {
	return {
		t: table(
			30,
			60,
			[
				['Question', 'What the evidence shows', 'Still argued'],
				['Safe to eat?', 'Major reviews: approved GM foods', 'long-term, case by case'],
				['', 'no less safe than non-GM', ''],
				['Environment?', 'pests evolve resistance;', 'gene flow to wild'],
				['', 'fewer bollworm sprays at first', 'relatives, biodiversity'],
				['Farmers?', 'hybrid seed bought every year', 'cost, control by seed'],
				['', '', 'companies']
			],
			{ colW: [130, 330, 280], rowH: 40, size: 15 }
		),
		ind: text(400, 375, 'India: Bt brinjal on hold since 2010; GM mustard DMH-11', { size: 15 }),
		ind2: text(400, 400, 'approved for environmental release in 2022, then challenged in court', {
			size: 15
		})
	};
}

function recapScene(): Entities {
	return {
		cot: plant(180, 230, 'dicot', { s: 0.8, flower: false }),
		...boll('b1', 140, 105),
		...boll('b2', 228, 130),
		gene: card(470, 140, 'cry gene → Cry toxin', { w: 260, h: 50, size: 16, tone: 'given' }),
		...larva('lv', 470, 240, 1.2),
		lvX: segment(420, 215, 520, 265, { width: 3, tone: 'error' }),
		ref: text(500, 340, 'refuges slow resistance', { size: 16, tone: 'result' })
	};
}

const lesson: LessonInput = {
	id: 'gm-crops',
	title: 'GM crops: Bt cotton, Golden Rice and the debate',
	summary:
		'How a gene is put into a crop, how the Bt toxin kills some insects and not others, why the pink bollworm came back, and what the evidence says on safety, ecology and farmers.',
	level: 'advanced',
	minutes: 11,
	version: 1,
	requires: ['pcr-and-gels', 'tissue-culture'],
	metrics: [
		{ key: 'gene', label: 'Gene added' },
		{ key: 'status', label: 'Effect' }
	],
	goals: [
		{ text: 'Explain how Agrobacterium and the gene gun put genes into plants', step: 3 },
		{ text: 'Explain how Bt toxin kills certain insects but not people', step: 5 },
		{ text: 'Explain why pink bollworm became resistant and what refuges do', step: 7 },
		{ text: 'Describe Golden Rice, Flavr Savr and RNAi crops', step: 9 },
		{ text: 'Separate evidence from argument in the GM debate', step: 10 }
	],
	steps: [
		{
			short: 'The bollworm',
			chapter: 'problem',
			title: 'A pest that came back',
			body: [
				'Bt cotton is grown on most of India’s cotton land. It was engineered to kill bollworms, caterpillars that eat their way into cotton bolls.',
				'Yet by the mid-2010s the pink bollworm was feeding on Bt cotton in many of India’s cotton-growing states. <b>What is “Bt”, how does a crop get it, and what went wrong?</b>'
			],
			changes: ['+ a cotton plant with bolls', '+ a pink bollworm and a question mark'],
			metrics: { gene: '?', status: '?' },
			scene: { entities: opening() }
		},
		{
			short: 'Agrobacterium',
			chapter: 'explore',
			title: 'Nature’s genetic engineer',
			body: [
				'The soil bacterium <i>Agrobacterium tumefaciens</i> causes lumps called <b>crown galls</b> on many broad-leaved plants. It carries a ring of DNA, the <b>Ti plasmid</b> (tumour-inducing).',
				'Part of it, the <b>T-DNA</b>, passes into the plant cell and is joined into the plant’s own DNA. Its genes make the cells grow into a gall and feed the bacterium. The bacterium does to plants what scientists want to do.'
			],
			changes: [
				'− cotton',
				'+ Agrobacterium with its Ti plasmid',
				'+ T-DNA moving into a plant cell'
			],
			metrics: { gene: 'T-DNA', status: 'gall' },
			scene: { entities: agro() }
		},
		{
			short: 'Making one',
			chapter: 'technique',
			title: 'How a GM plant is made',
			body: [
				'Remove the gall-causing genes from the T-DNA and put the wanted gene there instead: a <b>disarmed Ti plasmid</b>, now a vector. The bacterium delivers the gene but no longer causes galls. For cereals such as rice, a <b>gene gun</b> can instead fire tiny gold or tungsten particles coated with DNA into the cells.',
				'A marker gene lets only transformed cells survive on a selective medium. Tissue culture grows them into whole plants, and PCR confirms the gene is there. A plant carrying a gene from another source is <b>transgenic</b>, or <b>genetically modified</b> (GM).'
			],
			changes: [
				'− bacterium and cell',
				'+ the steps: gene, vector or gene gun, select, tissue culture, PCR'
			],
			metrics: { gene: 'any gene', status: 'transgenic' },
			scene: { entities: pipeline() }
		},
		{
			short: 'Bt',
			chapter: 'explore',
			title: 'A bacterium that poisons caterpillars',
			body: [
				'<i>Bacillus thuringiensis</i>, Bt for short, lives in soil. When it forms spores it also makes protein crystals. Caterpillars that eat them stop feeding and die.',
				'The crystals are made of <b>Cry proteins</b>, coded by <b>cry genes</b>. There are many kinds, each toxic to a narrow group of insects: some to caterpillars, some to beetles, some to flies and mosquitoes.'
			],
			changes: ['− the steps', '+ Bt with its crystals'],
			metrics: { gene: 'cry', status: '?' },
			scene: { entities: btBug() }
		},
		{
			short: 'Why only insects',
			chapter: 'derive',
			title: 'A toxin with a lock and key',
			body: [
				'Switch between a bollworm’s gut and ours. The Cry protein is an inactive <b>protoxin</b>. In the <b>alkaline</b> gut of a caterpillar the crystal dissolves and gut enzymes cut it into the active toxin. The toxin binds to <b>receptors</b> on the cells lining the gut and punches pores in them; the cells swell and burst.',
				'Our stomach is acidic, our gut cells lack these receptors, and the protein is digested like any other. Safety tests on Bt crops look for exactly this.'
			],
			callout: {
				kind: 'insight',
				text: 'Because the toxin needs matching receptors, each Cry protein kills a narrow range of insects. That is why Bt is far more targeted than most chemical insecticides.'
			},
			changes: ['− bacterium', '+ cells lining the gut', '+ a switch: bollworm or human'],
			...gut('insect'),
			interact: {
				kind: 'toggle',
				key: 'gut',
				label: 'Whose gut?',
				value: 'insect',
				options: [
					{ value: 'insect', label: 'bollworm' },
					{ value: 'human', label: 'human' }
				]
			},
			live: (v) => gut(String(v.gut) === 'human' ? 'human' : 'insect')
		},
		{
			short: 'Bt cotton',
			chapter: 'explore',
			title: 'The crop makes its own toxin',
			body: [
				'Put a cry gene into cotton and the plant makes the toxin in its own tissues. A bollworm that bores into a boll eats it with its first bites, with no spraying needed.',
				'India approved Bt cotton in 2002, with one gene, cry1Ac. A second version with two genes, cry1Ac and cry2Ab, followed in 2006. Bt hybrids now cover over 90 per cent of India’s cotton area.'
			],
			changes: ['− gut', '+ a timeline: 2002, 2006, today'],
			metrics: { gene: 'cry1Ac, cry2Ab', status: 'toxic to bollworms' },
			scene: { entities: india() }
		},
		{
			short: 'Resistance',
			chapter: 'insight',
			title: 'The answer: evolution caught up',
			body: [
				'A few bollworms happen to carry genes that let them survive the toxin. On fields of Bt plants only, they are the ones that live and breed, so each generation has more of them. This is natural selection.',
				'Pink bollworms resistant to Cry1Ac were reported in Gujarat around 2009–2010, and to two-gene cotton by about 2015. A <b>refuge</b>, a block of non-Bt plants, keeps many non-resistant bollworms alive to mate with the rare resistant ones, which slows the spread. Refuges were often not planted.'
			],
			callout: {
				kind: 'warn',
				text: 'The insects did not “learn” or “adapt on purpose”. Resistant individuals already existed; the Bt crop killed the others.'
			},
			changes: ['− timeline', '+ two bollworm populations over five generations'],
			metrics: { gene: 'cry1Ac, cry2Ab', status: 'resistance' },
			scene: { entities: resistance() }
		},
		{
			short: 'Golden Rice',
			chapter: 'explore',
			title: 'A crop made to carry vitamin A',
			body: [
				'Lack of vitamin A harms the eyes and immunity of many children where rice is the main food. Rice leaves make <b>beta-carotene</b> (provitamin A), but the grain does not.',
				'<b>Golden Rice</b> carries two added genes that complete the pathway in the grain, which turns yellow. The Philippines approved it for growing in 2021, but in 2024 a court there ordered it halted.'
			],
			changes: ['− bollworms', '+ white and golden rice grains', '+ the two genes'],
			metrics: { gene: 'psy, crtI', status: 'beta-carotene' },
			scene: { entities: golden() }
		},
		{
			short: 'Other traits',
			chapter: 'explore',
			title: 'Slower softening, and silenced worms',
			body: [
				'The <b>Flavr Savr</b> tomato, sold in the USA from 1994, was the first GM whole food sold in shops. A gene was added to slow its softening, so it could ripen longer on the plant.',
				'NCERT’s example of <b>RNA interference</b> (RNAi): the nematode <i>Meloidogyne incognita</i> attacks tobacco roots. Tobacco given nematode genes makes double-stranded RNA that silences the matching gene in the worm, and the worm cannot survive in the roots.'
			],
			changes: ['− rice', '+ a tomato', '+ a root, a nematode and RNAi'],
			metrics: { gene: 'nematode gene', status: 'RNAi' },
			scene: { entities: others() }
		},
		{
			short: 'The debate',
			chapter: 'insight',
			title: 'What is known, and what is argued',
			body: [
				'<b>Food safety:</b> large reviews, such as the US National Academies of Sciences in 2016, found no good evidence that approved GM foods are less safe to eat than non-GM ones. Each new crop is still tested case by case.',
				'<b>Ecology:</b> pests evolve resistance, as the bollworm showed; genes can pass to wild relatives where they grow nearby. <b>Farmers:</b> Bt cotton cut bollworm spraying at first, but hybrid seed must be bought every season, and how much of the rise in yields came from Bt is debated.'
			],
			callout: {
				kind: 'warn',
				text: 'Myth: eating GM food changes your DNA. All food contains DNA, and digestion breaks it down whatever its source; no study has found GM food changing the eater’s genes.'
			},
			changes: [
				'− tomato and nematode',
				'+ a table of evidence and open questions',
				'+ India’s decisions'
			],
			metrics: { gene: 'varies', status: 'debated' },
			scene: { entities: debate() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><i>Agrobacterium</i> moves <b>T-DNA</b> from its <b>Ti plasmid</b> into plant DNA; a <b>disarmed</b> Ti plasmid or a <b>gene gun</b> makes <b>transgenic</b> plants.</li><li><b>Cry proteins</b> from <i>Bacillus thuringiensis</i> are protoxins, activated in the <b>alkaline</b> insect gut and binding specific <b>receptors</b>.</li><li>Bt cotton in India since <b>2002</b> (cry1Ac; cry1Ac + cry2Ab from 2006). Pink bollworm evolved <b>resistance</b>; <b>refuges</b> slow it.</li><li><b>Golden Rice</b> makes beta-carotene; <b>Flavr Savr</b> (1994); <b>RNAi</b> against nematodes in tobacco.</li><li>Evidence: approved GM foods found as safe to eat; resistance and gene flow are real risks; seed costs are argued.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: CRISPR, which edits a plant’s own genes without adding any foreign DNA. Is that still GM?'
			},
			changes: ['− table', '+ Bt cotton and the bollworm once more'],
			metrics: { gene: 'cry1Ac, cry2Ab', status: 'debated' },
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'Why does the Bt toxin in Bt cotton harm bollworms but not the people who eat cottonseed oil or the cattle fed cottonseed?',
			choices: [
				{ text: 'People and cattle are too large for the toxin to affect' },
				{ text: 'The toxin is only made in the roots' },
				{
					text: 'It is activated only in the strongly alkaline insect gut and binds receptors that mammals lack',
					correct: true
				},
				{ text: 'Cooking always destroys the toxin before anyone eats it' }
			],
			explain:
				'The protoxin is switched on in the alkaline insect gut and binds receptors found in certain insects, not in mammals.'
		},
		{
			kind: 'choice',
			question:
				'A farmer plants only Bt cotton, year after year, with no refuge. What is the most likely long-term result?',
			choices: [
				{ text: 'Resistant bollworms become more common each generation', correct: true },
				{ text: 'The bollworms learn to avoid the cotton' },
				{ text: 'The cotton stops making the toxin' },
				{ text: 'The bollworm dies out for good' }
			],
			explain:
				'Bt plants kill the susceptible bollworms, so the rare resistant ones breed with each other and spread: natural selection.'
		},
		{
			kind: 'choice',
			question: 'What makes a disarmed Ti plasmid useful as a vector?',
			choices: [
				{ text: 'It kills the plant cells that do not take it up' },
				{
					text: 'It still moves its T-DNA into plant DNA, but no longer causes galls',
					correct: true
				},
				{ text: 'It makes the plant resistant to all insects' }
			],
			explain:
				'With the tumour genes swapped for a useful gene, Agrobacterium still delivers the T-DNA into the plant’s DNA.'
		},
		{
			kind: 'choice',
			question: 'Golden Rice is yellow because its grain makes:',
			choices: [
				{ text: 'Vitamin A itself' },
				{ text: 'Bt toxin' },
				{ text: 'Chlorophyll' },
				{ text: 'Beta-carotene, which the body converts to vitamin A', correct: true }
			],
			explain:
				'Two added genes complete the beta-carotene pathway in the grain; beta-carotene is provitamin A.'
		}
	]
};

export default lesson;
