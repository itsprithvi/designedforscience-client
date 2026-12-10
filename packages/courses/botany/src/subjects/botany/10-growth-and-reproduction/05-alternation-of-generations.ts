import type { Entity, Tone } from '@dfs/engine';
import { lifeCycle } from '@dfs/kit-bio-2d';
import { circle, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/botany/README.md, module 10, alternation-of-generations.
 * Facts (NCERT Class 11 "Plant Kingdom", section on plant life cycles and
 * alternation of generations; Campbell ch. 13 and 29; Raven): plant life
 * cycles alternate a haploid (n) gametophyte, which makes gametes by
 * mitosis, and a diploid (2n) sporophyte, which makes haploid spores by
 * meiosis; in animals meiosis makes the gametes directly. NCERT's three
 * patterns: haplontic (dominant free-living gametophyte; the zygote is the
 * only 2n stage and undergoes meiosis): many algae such as Volvox,
 * Spirogyra and some species of Chlamydomonas; diplontic (dominant 2n
 * sporophyte; the gametophyte is single-celled or a few-celled stage): all
 * seed-bearing plants (gymnosperms and angiosperms) and the alga Fucus;
 * haplo-diplontic (both multicellular): bryophytes (dominant gametophyte,
 * the sporophyte attached to and dependent on it) and pteridophytes
 * (dominant sporophyte; small, free-living, photosynthetic gametophyte,
 * the prothallus); some algae such as Ectocarpus, Polysiphonia and kelps
 * are haplo-diplontic. In flowering plants the male gametophyte is the
 * 2- or 3-celled pollen grain and the female gametophyte the embryo sac
 * (7 cells, 8 nuclei in most species). Moss and fern sperm swim in a film
 * of water to the egg; pollen delivers sperm without free water. A 2n
 * body carries two copies of each gene, so a harmful recessive allele can
 * be masked (Campbell; offered as one suggested advantage).
 *
 * Built from generic shapes: the wall fern and prothalli, the cell
 * close-ups with chromosome bars, the n / 2n life bars, and the moss,
 * fern and flowering-plant comparison.
 */

type Entities = Record<string, Entity>;

const rad = (d: number) => (d * Math.PI) / 180;

function ellR(cx: number, cy: number, rx: number, ry: number, rot = 0, n = 20): number[] {
	const out: number[] = [];
	const c = Math.cos(rad(rot));
	const s = Math.sin(rad(rot));
	for (let i = 0; i < n; i++) {
		const a = (i / n) * Math.PI * 2;
		const ex = Math.cos(a) * rx;
		const ey = Math.sin(a) * ry;
		out.push(Math.round(cx + ex * c - ey * s), Math.round(cy + ex * s + ey * c));
	}
	return out;
}

/** A heart-shaped prothallus about `w` wide, centred at (cx, cy). */
function heart(cx: number, cy: number, w: number): number[] {
	const out: number[] = [];
	for (let i = 0; i < 28; i++) {
		const t = (i / 28) * Math.PI * 2;
		const x = 16 * Math.sin(t) ** 3;
		const y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
		out.push(Math.round(cx + (x * w) / 34), Math.round(cy - (y * w) / 34));
	}
	return out;
}

/** A fern frond: a midrib and pairs of leaflets, from (x, y) upward at `rot` degrees. */
function frond(id: string, x: number, y: number, len: number, rot: number, s = 1): Entities {
	const out: Entities = {};
	const ux = Math.sin(rad(rot));
	const uy = -Math.cos(rad(rot));
	out[`${id}r`] = segment(x, y, Math.round(x + ux * len), Math.round(y + uy * len), {
		tone: 'result',
		width: 3 * s
	});
	const n = 7;
	for (let i = 1; i <= n; i++) {
		const t = i / (n + 1);
		const px = x + ux * len * t;
		const py = y + uy * len * t;
		const l = (1 - t * 0.7) * 34 * s;
		[-1, 1].forEach((d) => {
			const a = rot + d * 70;
			out[`${id}${i}${d}`] = polygon(
				ellR(
					px + Math.sin(rad(a)) * l * 0.6,
					py - Math.cos(rad(a)) * l * 0.6,
					l * 0.6,
					6 * s,
					a - 90
				),
				{ tone: 'result', fill: 0.45, width: 1.2 }
			);
		});
	}
	return out;
}

// ── Step 1: the wall ────────────────────────────────────────────────────────
function wall(): Entities {
	const out: Entities = {};
	for (let r = 0; r < 6; r++) {
		for (let c = 0; c < 5; c++) {
			const x = 40 + c * 80 + (r % 2 ? 40 : 0);
			if (x + 76 > 470) continue;
			out[`br${r}${c}`] = rect(x, 40 + r * 42, 76, 38, { tone: 'accent', fill: 0.15, width: 1.2 });
		}
	}
	Object.assign(
		out,
		frond('fa', 250, 200, 150, -35),
		frond('fb', 255, 200, 160, 20),
		frond('fc', 252, 200, 130, 60)
	);
	out.soil = rect(40, 330, 430, 70, { tone: 'accent', fill: 0.3, width: 0 });
	out.h1 = polygon(heart(140, 345, 30), { tone: 'result', fill: 0.6, width: 1.5 });
	out.h2 = polygon(heart(330, 350, 26), { tone: 'result', fill: 0.6, width: 1.5 });
	out.h3 = polygon(heart(400, 342, 22), { tone: 'result', fill: 0.6, width: 1.5 });
	out.hT = text(310, 420, 'tiny green hearts on the damp soil, about half a centimetre across', {
		size: 15,
		bold: false
	});
	out.info = panel(
		500,
		110,
		275,
		['The fern on the wall', 'The hearts on the soil', 'Same species', 'Why two different bodies?'],
		{
			title: 'One fern, two forms',
			size: 15,
			lineH: 32,
			highlight: 3
		}
	);
	return out;
}

// ── Step 2: count the chromosome sets ───────────────────────────────────────
function miniCell(
	id: string,
	cx: number,
	cy: number,
	r: number,
	bars: { tone: Tone; len: number }[]
): Entities {
	const out: Entities = { [`${id}m`]: circle(cx, cy, r, { tone: 'teal', filled: true }) };
	const gap = (1.6 * r) / (bars.length + 1);
	bars.forEach((b, i) => {
		const x = cx - 0.8 * r + gap * (i + 1);
		out[`${id}c${i}`] = segment(x, cy - b.len / 2, x, cy + b.len / 2, { tone: b.tone, width: 6 });
	});
	return out;
}

function counts(): Entities {
	return {
		...frond('fa', 140, 330, 230, -10, 1.2),
		...miniCell('a', 330, 190, 70, [
			{ tone: 'error', len: 60 },
			{ tone: 'blue', len: 60 },
			{ tone: 'error', len: 34 },
			{ tone: 'blue', len: 34 }
		]),
		zA: segment(175, 200, 260, 190, { tone: 'muted', width: 1.2, dashed: true }),
		aT: text(330, 285, 'two sets: diploid, 2n', { size: 16, tone: 'unknown' }),
		h1: polygon(heart(510, 360, 70), { tone: 'result', fill: 0.6, width: 2 }),
		...miniCell('b', 660, 190, 70, [
			{ tone: 'error', len: 60 },
			{ tone: 'error', len: 34 }
		]),
		zB: segment(540, 330, 610, 250, { tone: 'muted', width: 1.2, dashed: true }),
		bT: text(660, 285, 'one set: haploid, n', { size: 16, tone: 'unknown' }),
		fT: text(140, 380, 'the fern plant', { size: 15 }),
		hT: text(510, 412, 'the heart', { size: 15 }),
		note: text(495, 60, 'one cell from each, simplified to 2 chromosome types', {
			size: 14,
			bold: false,
			tone: 'muted'
		})
	};
}

// ── Step 3: the cycle ───────────────────────────────────────────────────────
const STAGES = [
	'fern plant 2n',
	'spores n',
	'heart (prothallus) n',
	'sperm and egg n',
	'zygote 2n'
];
const RX = 250;
const RY = 135;
const CX = 400;
const CY = 222;

function arcLabel(i: number, n: number, txt: string, tone: Tone, out = 60): Entity {
	const a = -Math.PI / 2 + ((i + 0.5) / n) * Math.PI * 2;
	const x = CX + (RX + out) * Math.cos(a);
	const y = CY + (RY + out * 0.55) * Math.sin(a);
	return text(Math.round(x), Math.round(y), txt, { size: 15, tone });
}

function cycle(active: number): Entities {
	return {
		c: lifeCycle(CX, CY, STAGES, { title: 'a fern', active, rx: RX, ry: RY }),
		m: arcLabel(0, 5, 'meiosis', 'accent', 75),
		mi: arcLabel(1, 5, 'mitosis', 'muted', 70),
		mi2: arcLabel(2, 5, 'mitosis', 'muted', 40),
		f: arcLabel(3, 5, 'fertilisation', 'accent', 80),
		mi3: arcLabel(4, 5, 'mitosis', 'muted', 70)
	};
}

// ── Step 4: plants versus animals ───────────────────────────────────────────
function compare(): Entities {
	return {
		aT: text(400, 60, 'An animal', { size: 16 }),
		a: lifeCycle(400, 120, ['body 2n', 'egg, sperm n', 'zygote 2n'], { layout: 'row', rx: 260 }),
		am: text(270, 90, 'meiosis', { size: 15, tone: 'accent' }),
		af: text(530, 90, 'fertilisation', { size: 15, tone: 'accent' }),
		pT: text(400, 210, 'A plant', { size: 16 }),
		p: lifeCycle(
			400,
			280,
			['sporophyte 2n', 'spores n', 'gametophyte n', 'gametes n', 'zygote 2n'],
			{ layout: 'row', rx: 320 }
		),
		pm: text(160, 250, 'meiosis', { size: 15, tone: 'accent' }),
		pmi: text(320, 250, 'mitosis', { size: 15, tone: 'muted' }),
		pmi2: text(480, 250, 'mitosis', { size: 15, tone: 'muted' }),
		pf: text(640, 250, 'fertilisation', { size: 15, tone: 'accent' }),
		note: text(400, 360, 'In plants meiosis makes spores; gametes come later, by mitosis.', {
			size: 15,
			bold: false
		}),
		note2: text(400, 388, 'In animals meiosis makes the gametes themselves.', {
			size: 15,
			bold: false
		})
	};
}

// ── Step 5: three patterns ──────────────────────────────────────────────────
type Pattern = 'haplontic' | 'diplontic' | 'haplodiplontic';

function patterns(p: Pattern) {
	// Share of the life spent as n (the rest is 2n), and examples.
	const nShare = p === 'haplontic' ? 0.9 : p === 'diplontic' ? 0.1 : 0.5;
	const x0 = 100;
	const w = 600;
	const split = x0 + w * nShare;
	const info =
		p === 'haplontic'
			? [
					'Main body: n (haploid)',
					'Only the zygote is 2n',
					'Meiosis: in the zygote',
					'Many algae: $\\textit{Volvox}$, $\\textit{Spirogyra}$'
				]
			: p === 'diplontic'
				? [
						'Main body: 2n (diploid)',
						'n stage: a few cells only',
						'$\\textit{Fucus}$: meiosis makes gametes',
						'Seed plants: meiosis makes spores'
					]
				: [
						'Both stages are many-celled',
						'Mosses: n stage larger',
						'Ferns: 2n stage larger',
						'Meiosis: makes spores'
					];
	const name =
		p === 'haplontic' ? 'haplontic' : p === 'diplontic' ? 'diplontic' : 'haplo-diplontic';
	const out: Entities = {
		nBar: rect(x0, 100, split - x0, 60, { tone: 'result', fill: 0.35, width: 2 }),
		dBar: rect(split, 100, x0 + w - split, 60, { tone: 'unknown', fill: 0.3, width: 2 }),
		nT: text((x0 + split) / 2, 130, nShare > 0.2 ? 'n' : '', { size: 20, tone: 'result' }),
		dT: text((split + x0 + w) / 2, 130, nShare < 0.8 ? '2n' : '', { size: 20, tone: 'unknown' }),
		lab: text(400, 70, `A ${name} life, from start to end`, { size: 16 }),
		info: panel(200, 200, 400, info, { title: name, size: 15, lineH: 32 })
	};
	return { scene: { entities: out }, metrics: { pattern: name } };
}

// ── Step 6: moss, fern, flowering plant ─────────────────────────────────────
function scaling(): Entities {
	const out: Entities = {
		ground: segment(40, 330, 760, 330, { tone: 'accent', width: 3 }),
		// Moss: leafy n shoots, a 2n stalk and capsule on top.
		mg1: polygon([110, 330, 104, 290, 112, 250], { tone: 'result', width: 6, open: true }),
		mg2: polygon([135, 330, 140, 285, 134, 255], { tone: 'result', width: 6, open: true }),
		ms: segment(112, 250, 116, 150, { tone: 'unknown', width: 2.5 }),
		mc: polygon(ellR(117, 140, 7, 14, 10), { tone: 'unknown', fill: 0.5, width: 1.5 }),
		mT: text(125, 360, 'moss', { size: 16 }),
		mN: text(170, 268, 'n: green', { size: 15, anchor: 'start', tone: 'result' }),
		mN2: text(170, 290, 'shoots', { size: 15, anchor: 'start', bold: false }),
		m2: text(132, 120, '2n: capsule', { size: 15, anchor: 'start', tone: 'unknown' }),
		...frond('ff', 390, 330, 210, -15, 1.1),
		fh: polygon(heart(470, 318, 18), { tone: 'result', fill: 0.6, width: 1.5 }),
		fT: text(400, 360, 'fern', { size: 16 }),
		f2: text(330, 100, '2n: the plant', { size: 15, tone: 'unknown' }),
		fN: text(475, 290, 'n: the heart', { size: 15, anchor: 'start', tone: 'result' }),
		// Flowering plant: big 2n plant; n only inside pollen and ovule.
		ps: segment(640, 330, 640, 110, { tone: 'unknown', width: 5 }),
		pl1: polygon(ellR(612, 260, 26, 10, -20), { tone: 'result', fill: 0.45, width: 1.5 }),
		pl2: polygon(ellR(668, 210, 26, 10, 20), { tone: 'result', fill: 0.45, width: 1.5 }),
		pf: circle(640, 100, 16, { tone: 'error', filled: true }),
		pT: text(640, 360, 'flowering plant', { size: 16 }),
		p2: text(700, 170, '2n: the plant', { size: 15, tone: 'unknown' }),
		pN: text(640, 395, 'n: a pollen grain (2–3 cells),', { size: 15, tone: 'result', bold: false }),
		pN2: text(640, 418, 'an embryo sac (7 cells)', { size: 15, tone: 'result', bold: false })
	};
	return out;
}

// ── Step 7: why the 2n plant took over on land ──────────────────────────────
function land(): Entities {
	return {
		w1: rect(60, 260, 260, 40, { tone: 'blue', fill: 0.2, width: 0 }),
		wT: text(190, 330, 'moss, fern: sperm swim in', { size: 15, bold: false }),
		wT2: text(190, 352, 'a film of water to the egg', { size: 15, bold: false }),
		sp1: polygon([110, 275, 125, 268, 140, 280], { tone: 'blue', width: 2, open: true }),
		sp2: polygon([170, 285, 185, 276, 200, 286], { tone: 'blue', width: 2, open: true }),
		egg: circle(270, 280, 14, { tone: 'error', filled: true }),
		pg: circle(530, 280, 22, { tone: 'given', filled: true }),
		pt: polygon([530, 302, 528, 330, 536, 360, 532, 390], { tone: 'accent', width: 3, open: true }),
		pT: text(572, 330, 'seed plants: pollen', { size: 15, bold: false, anchor: 'start' }),
		pT2: text(572, 352, 'carries the sperm,', { size: 15, bold: false, anchor: 'start' }),
		pT3: text(572, 374, 'no outside water needed', { size: 15, bold: false, anchor: 'start' }),
		info: panel(
			140,
			50,
			520,
			[
				'The 2n plant can grow roots, xylem and height',
				'Two copies of each gene can hide a harmful one',
				'The n stage, which needs water for sperm, shrank',
				'until it hid inside pollen and ovule'
			],
			{
				title: 'Why the 2n generation took over on land (main ideas)',
				size: 15,
				lineH: 32
			}
		)
	};
}

const lesson: LessonInput = {
	id: 'alternation-of-generations',
	title: 'Two generations in one life',
	summary:
		'The fern on a wall and the tiny green hearts on the soil below are the same species in two different generations, one with one set of chromosomes and one with two. See how every plant alternates them, and how the one-set generation shrank to a few cells inside a pollen grain.',
	level: 'intermediate',
	minutes: 9,
	version: 1,
	requires: ['ferns', 'meiosis'],
	metrics: [
		{ key: 'gen', label: 'Generation' },
		{ key: 'pattern', label: 'Life cycle' }
	],
	goals: [
		{ text: 'Name the gametophyte (n) and sporophyte (2n)', step: 2 },
		{ text: 'Explain why plant meiosis makes spores, not gametes', step: 4 },
		{ text: 'Tell haplontic, diplontic and haplo-diplontic life cycles apart', step: 5 },
		{ text: 'Describe how the gametophyte shrinks from mosses to flowering plants', step: 6 }
	],
	steps: [
		{
			short: 'Fern and heart',
			chapter: 'problem',
			title: 'Two forms of one fern',
			body: [
				'A fern grows from a crack in an old wall. On the damp soil below are tiny, flat green hearts, each smaller than a fingernail. They look like a different plant altogether, perhaps a liverwort.',
				'They are not. They are the same fern species. <b>Why would one species have two such different bodies?</b>'
			],
			changes: [
				'+ a fern growing from a wall',
				'+ small green hearts on the soil',
				'+ panel: the puzzle'
			],
			metrics: { gen: '?', pattern: '?' },
			scene: { entities: wall() }
		},
		{
			short: 'Count the sets',
			chapter: 'explore',
			title: 'Count the chromosomes',
			body: [
				'Look inside a cell of each. A cell of the fern plant has <b>two sets</b> of chromosomes, one from each parent: it is <b>diploid (2n)</b>. A cell of the heart has <b>one set</b>: it is <b>haploid (n)</b>.',
				'The fern plant makes spores, so it is called the <b>sporophyte</b> (“spore plant”). The heart makes eggs and sperm, the gametes, so it is the <b>gametophyte</b> (“gamete plant”).'
			],
			changes: [
				'− wall',
				'+ a cell from the fern plant: two sets (2n)',
				'+ a cell from the heart: one set (n)'
			],
			metrics: { gen: 'sporophyte 2n, gametophyte n', pattern: '?' },
			scene: { entities: counts() }
		},
		{
			short: 'Round the cycle',
			chapter: 'explore',
			title: 'Taking turns',
			body: [
				'Follow one turn. The fern plant (2n) makes spores by <b>meiosis</b>, which halves the chromosomes: each spore is n. A spore lands on damp soil and divides by mitosis into a heart (n).',
				'The heart makes sperm and eggs by mitosis, so they are n too. After <b>fertilisation</b> the zygote is 2n again, and grows by mitosis into a new fern plant. The two generations take turns: <b>alternation of generations</b>.'
			],
			changes: [
				'− cells',
				'+ the fern life cycle: 2n stages and n stages, with meiosis, mitosis and fertilisation'
			],
			metrics: { gen: 'alternating', pattern: '?' },
			scene: { entities: cycle(0) }
		},
		{
			short: 'Unlike animals',
			chapter: 'insight',
			title: 'Where plants and animals differ',
			body: [
				'In most animals, meiosis makes the eggs and sperm directly. The only n cells are the gametes.',
				'In a plant, meiosis makes <b>spores</b>. Each spore grows into a whole many-celled n body before any gametes are made, and then the gametes come from it by <b>mitosis</b>. That extra n body is what animals lack.'
			],
			callout: {
				kind: 'warn',
				text: 'Spores and gametes are different. A spore grows into a new body on its own; a gamete must fuse with another gamete first.'
			},
			changes: ['− cycle', '+ two rows: an animal life cycle and a plant life cycle'],
			metrics: { gen: 'alternating', pattern: '?' },
			scene: { entities: compare() }
		},
		{
			short: 'Three patterns',
			chapter: 'explore',
			title: 'Three ways to divide a life',
			body: [
				'Living things differ in how much of the life is spent as n and as 2n. Switch between the three patterns NCERT names.',
				'<b>Haplontic</b>: the body is n and only the zygote is 2n, as in <i>Spirogyra</i> and <i>Volvox</i>. <b>Diplontic</b>: the body is 2n and the n stage is a few cells, as in seed plants and the brown alga <i>Fucus</i>. <b>Haplo-diplontic</b>: both are many-celled, as in mosses and ferns.'
			],
			callout: {
				kind: 'concept',
				text: 'NCERT calls seed plants diplontic because their n stage is only a few cells. They still alternate generations: those few cells are a tiny gametophyte.'
			},
			changes: [
				'− rows',
				'+ a bar of one life split into n and 2n',
				'+ switch: haplontic, diplontic, haplo-diplontic'
			],
			interact: {
				kind: 'toggle',
				key: 'p',
				label: 'Pattern',
				value: 'haplodiplontic',
				options: [
					{ value: 'haplontic', label: 'Haplontic' },
					{ value: 'haplodiplontic', label: 'Haplo-diplontic' },
					{ value: 'diplontic', label: 'Diplontic' }
				]
			},
			metrics: { gen: 'alternating', ...patterns('haplodiplontic').metrics },
			scene: patterns('haplodiplontic').scene,
			live: (v) => {
				const p = String(v.p);
				const r = patterns(p === 'haplontic' || p === 'diplontic' ? p : 'haplodiplontic');
				return { scene: r.scene, metrics: { gen: 'alternating', ...r.metrics } };
			}
		},
		{
			short: 'Who is bigger',
			chapter: 'explore',
			title: 'From moss to mango: the n generation shrinks',
			body: [
				'In a <b>moss</b>, the green leafy plant is the n gametophyte. The 2n sporophyte is only a stalk and capsule growing on top of it, fed by it. In a <b>fern</b> the roles swap: the 2n plant is large and the n heart is small but lives on its own.',
				'In <b>flowering plants</b> the n stage is tiny and hidden. The male gametophyte is a pollen grain of 2 or 3 cells. The female one, in most species, is the <b>embryo sac</b> of 7 cells inside the ovule. Everything else you see is sporophyte.'
			],
			changes: ['− bar', '+ a moss, a fern and a flowering plant, n and 2n parts labelled'],
			metrics: { gen: 'n shrinks', pattern: 'by group' },
			scene: { entities: scaling() }
		},
		{
			short: 'Why on land',
			chapter: 'insight',
			title: 'Why the 2n generation took over',
			body: [
				'Moss and fern sperm must swim through a film of water to reach the egg, so their n stage is tied to damp places. Pollen carries the sperm to the egg with no outside water needed.',
				'A 2n body has two copies of every gene, so a damaged copy can be hidden by a working one; this is one advantage biologists suggest. With roots and xylem, the sporophyte could also grow tall. Over time, land plants with ever smaller gametophytes spread across dry ground.'
			],
			changes: [
				'− plants',
				'+ swimming sperm in a film of water',
				'+ a pollen grain and its tube',
				'+ panel: main ideas'
			],
			metrics: { gen: 'n shrinks', pattern: '-' },
			scene: { entities: land() }
		},
		{
			short: 'The answer',
			chapter: 'insight',
			title: 'Back to the wall',
			body: [
				'The fern on the wall is the <b>sporophyte</b> (2n). The brown dots under its fronds release spores made by meiosis. Spores that land on damp soil grow into the green hearts, the <b>gametophytes</b> (n), or <b>prothalli</b>.',
				'Each heart makes eggs and sperm. After fertilisation, a new fern plant grows out of the heart, and the heart dies away. Two bodies, one species, taking turns.'
			],
			changes: ['− panel', '+ the wall fern and the hearts again'],
			metrics: { gen: 'sporophyte 2n, gametophyte n', pattern: 'haplo-diplontic' },
			scene: {
				entities: {
					...wall(),
					info: panel(
						500,
						110,
						275,
						[
							'Fern on the wall: sporophyte, 2n',
							'Its spores: n, by meiosis',
							'Hearts: gametophytes, n',
							'Zygote: a new fern, 2n'
						],
						{ title: 'One fern, two generations', size: 15, lineH: 32 }
					)
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Plants alternate a <b>sporophyte</b> (2n, makes spores) and a <b>gametophyte</b> (n, makes gametes): <b>alternation of generations</b>.</li><li>In plants, <b>meiosis makes spores</b>; gametes are made later by <b>mitosis</b>. In animals, meiosis makes gametes.</li><li><b>Haplontic</b> (<i>Spirogyra</i>, <i>Volvox</i>), <b>diplontic</b> (seed plants, <i>Fucus</i>), <b>haplo-diplontic</b> (mosses, ferns).</li><li>Moss: gametophyte dominant. Fern: sporophyte dominant. Flowering plant: gametophytes are the <b>pollen grain</b> and the <b>embryo sac</b>.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: inside the embryo sac, and why a flowering plant needs two sperm for one seed.'
			},
			changes: ['~ the fern life cycle again'],
			metrics: { gen: 'sporophyte 2n, gametophyte n', pattern: 'haplo-diplontic' },
			scene: { entities: cycle(-1) }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'In a fern, which cells are made by meiosis?',
			choices: [
				{ text: 'The sperm and eggs' },
				{ text: 'The spores', correct: true },
				{ text: 'The cells of the heart-shaped prothallus' },
				{ text: 'The zygote' }
			],
			explain:
				'In plants meiosis in the sporophyte makes spores; the gametes come later from the gametophyte by mitosis.'
		},
		{
			kind: 'choice',
			question: 'You pull up a green, leafy moss plant. Which generation are you holding?',
			choices: [
				{ text: 'The sporophyte, 2n' },
				{ text: 'A zygote' },
				{ text: 'The gametophyte, n', correct: true }
			],
			explain:
				'In mosses the leafy green plant is the haploid gametophyte; the sporophyte is the stalk and capsule on top.'
		},
		{
			kind: 'choice',
			question: 'In a mango tree, where is the female gametophyte?',
			choices: [
				{ text: 'It is the whole tree' },
				{ text: 'It is the embryo sac, a few cells inside each ovule', correct: true },
				{ text: 'It is the fruit' },
				{ text: 'Mango trees have no gametophyte' }
			],
			explain:
				'In flowering plants the female gametophyte has shrunk to the embryo sac, usually 7 cells, inside the ovule.'
		},
		{
			kind: 'choice',
			question:
				'A green alga spends almost its whole life with one set of chromosomes; only its zygote has two. What pattern is this?',
			choices: [
				{ text: 'Diplontic' },
				{ text: 'Haplo-diplontic' },
				{ text: 'Haplontic', correct: true }
			],
			explain:
				'In a haplontic cycle the body is haploid and the zygote is the only diploid stage, as in Spirogyra.'
		}
	]
};

export default lesson;
