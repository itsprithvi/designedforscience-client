import type { Entity, Tone } from '@dfs/engine';
import { circle, panel, polygon, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/botany/README.md, module 13, crop-domestication.
 * Facts (Campbell; Raven's Biology of Plants; Zohary, Hopf & Weiss,
 * "Domestication of Plants in the Old World"; Matsuoka et al. 2002 for maize;
 * Fuller and others for rice):
 * - Wild wheats and barley have a brittle rachis: when ripe, the ear breaks
 *   into spikelets that fall and sow themselves. Domesticated forms carry
 *   mutations giving a tough rachis. Archaeological grain shows the tough
 *   form spread slowly, over many centuries.
 * - Farming with wheat and barley began in the Fertile Crescent (SW Asia)
 *   roughly 10,000 years ago or a little more.
 * - Maize was domesticated once, from teosinte, in southern Mexico about
 *   9,000 years ago (DNA study, Matsuoka et al. 2002). Teosinte ears carry
 *   a few kernels each sealed in a hard case; a few genes of large effect
 *   (e.g. tb1, plant branching; tga1, the hard case) explain much of the change.
 * - Asian rice (Oryza sativa) comes from wild Oryza rufipogon; the first
 *   domestication is placed by most researchers in China's Yangtze valley;
 *   whether indica rice in South Asia was domesticated separately or arose by
 *   crossing with local wild rice is still debated.
 * - Polyploidy: einkorn 2n = 14 (AA); emmer and durum wheat 2n = 28 (AABB);
 *   bread wheat 2n = 42 (AABBDD), from emmer × goat grass Aegilops tauschii
 *   (DD) in farmers' fields after farming began.
 * - Nikolai Vavilov (1887–1943) proposed centres of origin of crops where
 *   their diversity is greatest; he died in a Soviet prison in 1943. Staff of
 *   his seed bank in Leningrad guarded the collection during the wartime siege.
 * - Seed banks: India's National Gene Bank at ICAR-NBPGR, New Delhi; Svalbard
 *   Global Seed Vault, opened 2008.
 * - A US company was granted a patent on basmati rice lines in 1997
 *   (taught in biosafety-and-biopiracy).
 * Built from generic shapes: wheat ears, field of plants, teosinte and maize,
 * the rough centres diagram.
 */

type Entities = Record<string, Entity>;

const GROUND = 385;

/** An ellipse as a polygon, tilted by `rot` radians. */
function oval(cx: number, cy: number, rx: number, ry: number, rot = 0): number[] {
	const pts: number[] = [];
	for (let k = 0; k < 10; k++) {
		const a = (k / 10) * Math.PI * 2;
		const x = rx * Math.cos(a);
		const y = ry * Math.sin(a);
		pts.push(
			Math.round((cx + x * Math.cos(rot) - y * Math.sin(rot)) * 10) / 10,
			Math.round((cy + x * Math.sin(rot) + y * Math.cos(rot)) * 10) / 10
		);
	}
	return pts;
}

/**
 * A wheat ear of `n` spikelets on a stem. `fall` 0 → 1 drops each spikelet
 * (grain + its piece of rachis) to the ground: the brittle wild ear.
 */
function ear(
	id: string,
	x: number,
	top: number,
	o: { n?: number; fall?: number; g?: number; tone?: Tone; stem?: boolean } = {}
): Entities {
	const n = o.n ?? 8;
	const fall = o.fall ?? 0;
	const g = o.g ?? 1;
	const tone = o.tone ?? 'given';
	const out: Entities = {};
	const gap = 15 * g;
	const bottom = top + n * gap;
	if (o.stem !== false)
		out[`${id}Stem`] = segment(x, bottom, x, GROUND, { tone: 'result', width: 3 });
	for (let i = 0; i < n; i++) {
		const side = i % 2 === 0 ? -1 : 1;
		const hx = x + side * 7 * g;
		const hy = top + i * gap + gap / 2;
		const gx = x + side * (40 + 14 * i);
		const gy = GROUND - 8;
		const cx = hx + (gx - hx) * fall;
		const cy = hy + (gy - hy) * fall;
		const rot = side * 0.45 * (1 - fall) + side * 1.2 * fall;
		out[`${id}R${i}`] = segment(cx - side * 7 * g, cy - gap / 2, cx - side * 7 * g, cy + gap / 2, {
			tone: 'accent',
			width: 2.5
		});
		out[`${id}G${i}`] = polygon(oval(cx, cy, 6 * g, 10 * g, rot), { tone, fill: 0.6, width: 1.4 });
	}
	return out;
}

// ── Step 1–2: wild and farm wheat ───────────────────────────────────────────
function twoEars(wildFall: number, labelled: boolean, q: boolean): Entities {
	const out: Entities = {
		ground: segment(40, GROUND, 760, GROUND, { tone: 'accent', width: 2 }),
		...ear('w', 220, 110, { fall: wildFall }),
		...ear('f', 580, 110, { g: 1.15 }),
		wT: text(220, 415, 'wild wheat', { size: 17 }),
		fT: text(580, 415, 'farm wheat', { size: 17 })
	};
	if (q) {
		out.q = text(400, 200, '?', { size: 52, tone: 'unknown' });
		out.qT = text(400, 60, 'Wild wheat drops its grain; farm wheat holds on', { size: 18 });
	}
	if (labelled) {
		out.wNote = text(220, 60, 'brittle rachis: snaps when ripe', { size: 16, tone: 'accent' });
		out.fNote = text(580, 60, 'tough rachis: stays whole', { size: 16, tone: 'result' });
		out.ptr = segment(355, 322, 278, 288, { tone: 'muted', width: 1.5, arrow: 'end' });
		out.ptrT = text(362, 330, 'each piece: a grain', { size: 15, anchor: 'start', bold: false });
		out.ptrT2 = text(362, 352, 'with a bit of stalk', { size: 15, anchor: 'start', bold: false });
	}
	return out;
}

// ── Step 3: selection without meaning to ────────────────────────────────────
function selection(rowsShown: number): Entities {
	const rows: [string, number][] = [
		['first harvests', 1],
		['centuries later', 5],
		['much later', 12]
	];
	const out: Entities = {
		head: text(400, 40, 'Grain kept for sowing, generation after generation', { size: 18 }),
		keyT: circle(250, 400, 9, { tone: 'result', filled: true }),
		keyTT: text(266, 400, 'tough rachis (mutant)', { size: 15, anchor: 'start', bold: false }),
		keyB: circle(480, 400, 9, { tone: 'muted' }),
		keyBT: text(496, 400, 'brittle (wild type)', { size: 15, anchor: 'start', bold: false })
	};
	rows.slice(0, rowsShown).forEach(([name, tough], r) => {
		const y = 110 + r * 95;
		out[`row${r}`] = text(150, y, name, { size: 16, anchor: 'end' });
		for (let i = 0; i < 12; i++) {
			const t = i < tough;
			out[`p${r}_${i}`] = circle(185 + i * 38, y, 13, {
				tone: t ? 'result' : 'muted',
				filled: t
			});
		}
		out[`frac${r}`] = text(660, y, `${tough} in 12`, { size: 16, anchor: 'start', tone: 'result' });
		if (r > 0)
			out[`arr${r}`] = segment(400, y - 72, 400, y - 22, { tone: 'given', width: 2, arrow: 'end' });
	});
	if (rowsShown > 1)
		out.why = text(420, 158, 'harvest gathers grain still on the plant', {
			size: 14,
			anchor: 'start',
			tone: 'given',
			bold: false
		});
	return out;
}

// ── Step 4: where and when ──────────────────────────────────────────────────
function whereWhen(): Entities {
	return {
		tab: table(
			40,
			60,
			[
				['Crop', 'Wild ancestor', 'Where first', 'Roughly when'],
				['wheat, barley', 'wild wheats, wild barley', 'Fertile Crescent', '≈10,000 years ago'],
				['maize', 'teosinte', 'southern Mexico', '≈9,000 years ago'],
				['Asian rice', 'wild rice', 'Yangtze valley, China', 'over 8,000 years ago'],
				['potato', 'wild Andean potatoes', 'Andes, South America', '7,000–10,000 years ago']
			],
			{ colW: [130, 200, 200, 190], rowH: 48, size: 15 }
		),
		note: text(400, 340, 'Dates are rough, from grains and pollen dug up by archaeologists.', {
			size: 15,
			bold: false
		}),
		note2: text(400, 370, 'Farming started separately in several places, not in one.', {
			size: 15,
			bold: false,
			tone: 'result'
		})
	};
}

// ── Step 5: domestication syndrome ──────────────────────────────────────────
function syndrome(): Entities {
	return {
		...ear('w', 120, 120, { n: 6, g: 0.8 }),
		...ear('f', 680, 100, { n: 8, g: 1.25 }),
		ground: segment(40, GROUND, 760, GROUND, { tone: 'accent', width: 2 }),
		tab: table(
			200,
			70,
			[
				['Wild plant', 'Crop'],
				['ear shatters', 'ear holds its grain'],
				['small grains', 'bigger grains'],
				['seeds stay dormant', 'seeds sprout together'],
				['ripens bit by bit', 'ripens all at once'],
				['many side branches', 'compact plant']
			],
			{ colW: [200, 200], rowH: 44, size: 15 }
		),
		wT: text(120, 415, 'wild', { size: 16 }),
		fT: text(680, 415, 'crop', { size: 16 })
	};
}

// ── Step 6: teosinte and maize ──────────────────────────────────────────────
function maize(): Entities {
	const out: Entities = {
		tT: text(220, 60, 'teosinte', { size: 18 }),
		mT: text(560, 60, 'maize', { size: 18 }),
		tCap: text(220, 370, 'about 5–12 kernels,', { size: 15, bold: false }),
		tCap2: text(220, 393, 'each in a hard case', { size: 15, bold: false }),
		mCap: text(560, 370, 'hundreds of bare kernels', { size: 15, bold: false }),
		mCap2: text(560, 393, 'in many rows on a cob', { size: 15, bold: false }),
		arrow: segment(300, 220, 440, 220, { tone: 'muted', width: 2.5, arrow: 'end' }),
		arrowT: text(370, 200, 'farmers', { size: 15, tone: 'muted' }),
		arrowT2: text(370, 245, 'in Mexico', { size: 15, tone: 'muted' })
	};
	for (let i = 0; i < 8; i++) {
		const side = i % 2 === 0 ? -1 : 1;
		out[`tk${i}`] = polygon(oval(220 + side * 5, 110 + i * 28, 11, 14, side * 0.3), {
			tone: 'accent',
			fill: 0.5,
			width: 1.5
		});
	}
	out.cob = polygon(oval(560, 220, 55, 130), { tone: 'given', fill: 0.25, width: 2 });
	for (let r = 0; r < 11; r++)
		for (let c = 0; c < 5; c++) {
			const y = 120 + r * 20;
			const half = 46 * Math.sqrt(Math.max(0, 1 - ((y - 220) / 130) ** 2));
			const x = 560 - half + (c + 0.5) * ((2 * half) / 5);
			out[`k${r}_${c}`] = circle(x, y, 7, { tone: 'given', filled: true });
		}
	return out;
}

// ── Step 7: polyploid bread wheat ───────────────────────────────────────────
function boxT(
	id: string,
	x: number,
	y: number,
	w: number,
	l1: string,
	l2: string,
	tone: Tone
): Entities {
	return {
		[`${id}B`]: rect(x, y, w, 64, { tone, fill: 0.15, width: 2 }),
		[`${id}T`]: text(x + w / 2, y + 22, l1, { size: 16 }),
		[`${id}S`]: text(x + w / 2, y + 46, l2, { size: 15, bold: false })
	};
}
function polyploid(): Entities {
	return {
		...boxT('a', 40, 60, 200, 'wild wheat', 'AA, 2n = 14', 'given'),
		...boxT('b', 40, 170, 200, 'wild grass', 'BB, 2n = 14', 'muted'),
		...boxT('e', 300, 115, 210, 'emmer (pasta wheat)', 'AABB, 2n = 28', 'given'),
		...boxT('d', 300, 260, 210, 'goat grass', 'DD, 2n = 14', 'muted'),
		...boxT('w', 570, 185, 200, 'bread wheat', 'AABBDD, 2n = 42', 'result'),
		l1: segment(240, 92, 298, 140, { tone: 'muted', width: 2, arrow: 'end' }),
		l2: segment(240, 202, 298, 160, { tone: 'muted', width: 2, arrow: 'end' }),
		l3: segment(510, 150, 568, 205, { tone: 'muted', width: 2, arrow: 'end' }),
		l4: segment(510, 290, 568, 232, { tone: 'muted', width: 2, arrow: 'end' }),
		n1: text(400, 380, 'After each cross the chromosomes doubled: polyploidy.', { size: 16 }),
		n2: text(400, 408, 'The last cross happened in farmers’ fields.', {
			size: 15,
			bold: false,
			tone: 'result'
		})
	};
}

// ── Step 8: Vavilov's centres ───────────────────────────────────────────────
function centres(): Entities {
	const spots: [string, number, number, string, string][] = [
		['mx', 130, 150, 'Mexico, Central America', 'maize, beans'],
		['an', 170, 300, 'Andes', 'potato'],
		['sw', 390, 130, 'South-West Asia', 'wheat, barley, lentil'],
		['et', 360, 300, 'Ethiopia', 'teff, coffee'],
		['in', 560, 250, 'India', 'rice, mung bean, mango'],
		['cn', 660, 120, 'China', 'soybean, millets']
	];
	const out: Entities = {
		head: text(400, 40, 'Some of Vavilov’s centres of crop diversity', { size: 18 }),
		note: text(400, 405, 'Positions are rough; this is not a map.', {
			size: 14,
			bold: false,
			tone: 'muted'
		})
	};
	for (const [id, x, y, name, crops] of spots) {
		out[`${id}C`] = circle(x, y, 34, { tone: 'result', filled: false, dashed: true });
		out[`${id}N`] = text(x, y - 46, name, { size: 15 });
		out[`${id}K`] = text(x, y + 52, crops, { size: 14, bold: false, tone: 'result' });
	}
	return out;
}

// ── Step 9: narrowed gene pool ──────────────────────────────────────────────
function genePool(stage: number): Entities {
	const out: Entities = {
		head: text(400, 40, 'Variety in the genes (each colour: a different allele)', { size: 17 }),
		wild: circle(220, 210, 120, { tone: 'muted', dashed: true }),
		wildT: text(220, 360, 'wild population', { size: 16 }),
		crop: circle(560, 210, 70, { tone: 'result', dashed: true }),
		cropT: text(560, 360, 'crop', { size: 16 })
	};
	const tones: Tone[] = ['error', 'blue', 'given', 'result', 'unknown', 'accent', 'teal'];
	for (let i = 0; i < 21; i++) {
		const a = i * 2.399;
		const r = 22 * Math.sqrt(i + 0.5);
		out[`wd${i}`] = circle(220 + r * Math.cos(a), 210 + r * Math.sin(a), 8, {
			tone: tones[i % 7],
			filled: true
		});
	}
	for (let i = 0; i < 6; i++) {
		const a = i * 2.399;
		const r = 20 * Math.sqrt(i + 0.5);
		out[`cd${i}`] = circle(560 + r * Math.cos(a), 210 + r * Math.sin(a), 8, {
			tone: i % 2 ? 'result' : 'given',
			filled: true
		});
	}
	if (stage > 0) {
		out.back = segment(345, 165, 485, 165, { tone: 'blue', width: 2.5, arrow: 'end' });
		out.backT = text(415, 140, 'breeders cross', { size: 14, tone: 'blue' });
		out.backT2 = text(415, 192, 'genes back in', { size: 14, tone: 'blue' });
		out.bank = panel(470, 300, 300, ['disease resistance', 'drought or salt tolerance'], {
			title: 'Genes found in wild relatives',
			size: 14,
			lineH: 26
		});
		out.cropT = text(560, 290, 'crop', { size: 16 });
	}
	return out;
}

const lesson: LessonInput = {
	id: 'crop-domestication',
	title: 'How a wild grass became wheat',
	summary:
		'Wild wheat drops its grain the moment it ripens; farm wheat waits for the harvest. See how early farmers, without meaning to, picked out rare mutant plants, and how wheat, maize and rice became crops.',
	level: 'advanced',
	minutes: 10,
	version: 1,
	requires: ['mutation-and-polyploidy'],
	metrics: [
		{ key: 'change', label: 'Key change' },
		{ key: 'how', label: 'How' },
		{ key: 'cost', label: 'Cost' }
	],
	goals: [
		{ text: 'Explain why wild grasses shatter and crops do not', step: 2 },
		{ text: 'Explain how harvesting selected mutant plants', step: 3 },
		{ text: 'List the traits of the domestication syndrome', step: 5 },
		{ text: 'Explain how polyploidy produced bread wheat', step: 7 },
		{ text: 'Explain why wild relatives matter to breeders', step: 9 }
	],
	steps: [
		{
			short: 'Who held the grain?',
			chapter: 'problem',
			title: 'Wheat that waits for you',
			body: [
				'Walk through a patch of wild wheat in the hills of Turkey or Syria when it ripens. Touch an ear and it falls apart, scattering its grains on the ground.',
				'The wheat in a farmer’s field does not. Its ears stay whole until the harvest, so the grain can be cut, carried home and threshed. <b>Who changed wheat, and how?</b>'
			],
			changes: ['+ wild wheat dropping its grains', '+ farm wheat holding them'],
			metrics: { change: '?', how: '?', cost: '?' },
			scene: { entities: twoEars(1, false, true) }
		},
		{
			short: 'Shattering',
			chapter: 'explore',
			title: 'Why wild wheat falls apart',
			body: [
				'The stalk that runs up through a wheat ear is the <b>rachis</b>. In wild wheat it is brittle. When the ear ripens it snaps into pieces, each piece carrying a grain, and the pieces fall and sow themselves.',
				'For a wild plant, that is how its seeds reach the soil. Now and then a mutation makes the rachis tough. In the wild, a plant whose ear never breaks leaves few seedlings, so the mutation stays rare.'
			],
			changes: ['~ the wild ear snaps into pieces', '+ labels: brittle and tough rachis'],
			metrics: { change: 'tough rachis', how: '?', cost: '?' },
			scene: { entities: twoEars(0.55, true, false) }
		},
		{
			short: 'Harvest selects',
			chapter: 'derive',
			title: 'Farmers chose without knowing',
			body: [
				'Early farmers cut or pulled up ripe wheat. Grain from brittle ears had already fallen, so the grain they carried home came mostly from the rare <b>tough-rachis</b> plants. They sowed some of it the next year.',
				'Year after year, the tough mutants made up more of each field. Grains dug up by archaeologists show the change took <b>many centuries</b>. Choosing which plants breed, even without meaning to, is <b>artificial selection</b>.'
			],
			changes: ['− ears', '+ three rows of plants: tough mutants grow from 1 in 12 to all'],
			metrics: { change: 'tough rachis', how: 'selection by harvest', cost: '?' },
			scene: { entities: selection(3) }
		},
		{
			short: 'Where and when',
			chapter: 'explore',
			title: 'Farming began in several places',
			body: [
				'Wheat and barley were first farmed in the <b>Fertile Crescent</b>, the arc of land from Israel and Jordan through Syria and south-east Turkey to Iraq and Iran, roughly 10,000 years ago.',
				'Other peoples domesticated other plants on their own: maize in Mexico, rice in China, potatoes in the Andes. Indian farmers domesticated crops too, among them mung bean (green gram).'
			],
			changes: ['− rows of plants', '+ table: crop, wild ancestor, where, when'],
			metrics: { change: 'tough rachis', how: 'selection by harvest', cost: '?' },
			scene: { entities: whereWhen() }
		},
		{
			short: 'Same changes',
			chapter: 'insight',
			title: 'The domestication syndrome',
			body: [
				'Crops from different continents changed in the same few ways. The ear or pod stopped shattering. Grains grew bigger. Seeds lost their <b>dormancy</b>, so they sprouted together when sown. Plants ripened at once and grew more compact.',
				'This shared set of changes is the <b>domestication syndrome</b>. Each change helped a farmer: grain that could be harvested, a field that came up evenly.'
			],
			callout: {
				kind: 'warn',
				text: 'Early farmers did not design crops or know about genes. They kept seed from plants that suited them, and the mutations those plants carried spread.'
			},
			changes: ['− table', '+ wild and crop ears', '+ the five shared changes'],
			metrics: { change: 'tough rachis, bigger seeds', how: 'selection by harvest', cost: '?' },
			scene: { entities: syndrome() }
		},
		{
			short: 'Maize',
			chapter: 'prove',
			title: 'Maize hides its ancestor well',
			body: [
				'Maize has no wild plant that looks like it. Its ancestor is <b>teosinte</b>, a bushy wild grass of Mexico whose small ear holds a handful of kernels, each sealed in a hard case.',
				'DNA from maize and teosinte across the Americas points to a single domestication in <b>southern Mexico about 9,000 years ago</b>. A few genes with big effects explain much of the change, among them one that makes a single main stalk and one that frees the kernel from its case.'
			],
			changes: ['− wheat', '+ teosinte ear', '+ maize cob'],
			metrics: { change: 'tough rachis, bigger seeds', how: 'selection by harvest', cost: '?' },
			scene: { entities: maize() }
		},
		{
			short: 'Polyploid wheat',
			chapter: 'explore',
			title: 'Bread wheat has six sets of chromosomes',
			body: [
				'Wild wheat crossed with another wild grass long ago, and the chromosome number doubled, giving <b>emmer</b> (2n = 28), the ancestor of pasta wheat. Farmers grew emmer.',
				'In their fields, emmer crossed with a wild <b>goat grass</b> (2n = 14), and the chromosomes doubled again. The result was <b>bread wheat</b>, with six sets of chromosomes (2n = 42). Polyploidy, the doubling of whole sets, made it.'
			],
			changes: ['− maize', '+ boxes and arrows: AA × BB → AABB; AABB × DD → AABBDD'],
			metrics: { change: 'tough rachis, bigger seeds', how: 'selection, polyploidy', cost: '?' },
			scene: { entities: polyploid() }
		},
		{
			short: 'Vavilov',
			chapter: 'explore',
			title: 'Where the variety is greatest',
			body: [
				'In the 1920s and 1930s the Russian botanist <b>Nikolai Vavilov</b> collected seeds of crops around the world. Where he found the most varieties of a crop, he argued, was probably where it began: a <b>centre of origin</b>.',
				'Later DNA work moved some of his centres. Rice is one case: most researchers now place its first domestication in China, though India’s rice has its own long history. Vavilov died in a Soviet prison in 1943; staff of his seed bank guarded the seeds through the wartime siege of Leningrad.'
			],
			changes: ['− wheat boxes', '+ six centres of crop diversity, with crops'],
			metrics: { change: 'tough rachis, bigger seeds', how: 'selection, polyploidy', cost: '?' },
			scene: { entities: centres() }
		},
		{
			short: 'Gene pool',
			chapter: 'insight',
			title: 'What domestication left behind',
			body: [
				'A crop began from a few wild plants, so it carries only part of the wild species’ genetic variety: domestication <b>narrowed the gene pool</b>. A crop with little variety can fall to one new disease.',
				'The <b>wild relatives</b> still hold genes for disease resistance and drought or salt tolerance. Breeders cross them back in, and seed banks, such as India’s National Gene Bank in New Delhi, keep them safe.'
			],
			callout: {
				kind: 'tip',
				text: 'Farmers’ own varieties, such as basmati rice, are a store of variety too. Who may patent them is taught in “Who owns a plant?”.'
			},
			changes: [
				'− centres',
				'+ wild gene pool with many alleles',
				'+ the crop’s smaller one',
				'+ arrow: genes crossed back'
			],
			metrics: {
				change: 'tough rachis, bigger seeds',
				how: 'selection, polyploidy',
				cost: 'narrow gene pool'
			},
			scene: { entities: genePool(1) }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Wild grasses have a <b>brittle rachis</b>; harvesting picked out rare <b>tough-rachis</b> mutants, over centuries.</li><li>This unplanned <b>artificial selection</b> gave the <b>domestication syndrome</b>: no shattering, bigger seeds, no dormancy, even ripening, compact plants.</li><li>Wheat and barley in the <b>Fertile Crescent</b>, maize from <b>teosinte</b> in Mexico, rice in China, potato in the Andes.</li><li><b>Polyploidy</b> made bread wheat (2n = 42).</li><li><b>Vavilov</b>: centres of origin; crops have a <b>narrow gene pool</b>, so wild relatives matter.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: in the 1960s India was importing wheat. How did short wheat change that?'
			},
			changes: ['~ the two ears again'],
			metrics: {
				change: 'tough rachis, bigger seeds',
				how: 'selection, polyploidy',
				cost: 'narrow gene pool'
			},
			scene: { entities: twoEars(1, false, false) }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'A field of wild wheat is harvested only after the ears are fully ripe. Which plants contribute most of the grain that gets sown next year?',
			choices: [
				{ text: 'The plants with the biggest leaves' },
				{ text: 'Rare plants whose ears do not shatter', correct: true },
				{ text: 'Plants whose ears shattered first' },
				{ text: 'All plants equally' }
			],
			explain:
				'Shattering ears have already dropped their grain, so the harvest is mostly from tough-rachis mutants.'
		},
		{
			kind: 'choice',
			question: 'Why is losing seed dormancy useful in a crop but harmful in a wild plant?',
			choices: [
				{
					text: 'Sown seeds come up together for the farmer; in the wild, all seeds sprouting at once risk dying in one bad season',
					correct: true
				},
				{ text: 'Dormant seeds are poisonous to people' },
				{ text: 'Dormancy makes grains smaller' }
			],
			explain:
				'Staggered sprouting spreads the risk for a wild plant; a farmer wants an even field.'
		},
		{
			kind: 'number',
			question:
				'Bread wheat has 2n = 42 chromosomes made of six sets. How many chromosomes are in one set?',
			answer: 7,
			explain:
				'Six sets make 42, so each set (each of A, A, B, B, D, D) has $42 \\div 6 = 7$ chromosomes.'
		},
		{
			kind: 'choice',
			question:
				'A new fungus attacks a crop grown from very few original plants. Where are breeders most likely to find resistance genes?',
			choices: [
				{ text: 'In the most popular modern variety' },
				{ text: 'Nowhere: crops cannot gain resistance' },
				{ text: 'In wild relatives and old farmers’ varieties', correct: true }
			],
			explain:
				'Domestication narrowed the gene pool; wild relatives kept the variety the crop lost.'
		}
	]
};

export default lesson;
