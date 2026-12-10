import type { Entity, Tone } from '@dfs/engine';
import { punnett } from '@dfs/kit-bio-2d';
import { circle, panel, polygon, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/botany/README.md, module 09, beyond-dominance.
 * Facts (NCERT Class 12 "Principles of Inheritance and Variation"; Campbell
 * ch. 14; Raven): incomplete dominance in snapdragon (Antirrhinum): RR red,
 * Rr pink, rr white; F2 1 : 2 : 1 in genotype and colour; also the four
 * o'clock plant (Mirabilis jalapa). Codominance and multiple alleles: human
 * ABO blood groups (I^A, I^B, i), taught in Zoology. Self-incompatibility
 * (S) genes have many alleles in a population (dozens in wild tobacco,
 * Nicotiana alata, and relatives); in this gametophytic type, a pollen tube
 * whose S allele matches either S allele of the pistil is stopped. NCERT's
 * pea starch gene (B/b): BB round seeds with large starch grains, bb
 * wrinkled with small grains, Bb round seeds but intermediate starch grains.
 * One gene affecting several traits = pleiotropy (NCERT's own pleiotropy
 * example is phenylketonuria). Polygenic: wheat kernel colour (Nilsson-Ehle,
 * 1909), three genes give an F2 of 1 : 6 : 15 : 20 : 15 : 6 : 1 (64).
 * Environment: Hydrangea macrophylla flowers blue in acid soil (aluminium
 * available to the plant), pink in neutral to alkaline soil.
 * Built from generic shapes: flower icons, pigment bars, the pistil and
 * pollen picture, the wheat bar chart and the soil picture.
 */

type Entities = Record<string, Entity>;

function ell(cx: number, cy: number, rx: number, ry: number, rot = 0, n = 16): number[] {
	const out: number[] = [];
	for (let i = 0; i < n; i++) {
		const a = (i / n) * Math.PI * 2;
		const x = Math.cos(a) * rx;
		const y = Math.sin(a) * ry;
		out.push(
			Math.round(cx + x * Math.cos(rot) - y * Math.sin(rot)),
			Math.round(cy + x * Math.sin(rot) + y * Math.cos(rot))
		);
	}
	return out;
}

/** A five-petal flower seen from the front. */
function bloom(id: string, x: number, y: number, tone: Tone, fill: number, r = 30): Entities {
	const out: Entities = {};
	for (let i = 0; i < 5; i++) {
		const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
		out[`${id}p${i}`] = polygon(
			ell(x + Math.cos(a) * r * 0.62, y + Math.sin(a) * r * 0.62, r * 0.5, r * 0.34, a),
			{
				tone,
				fill,
				width: 1.8
			}
		);
	}
	out[`${id}c`] = circle(x, y, r * 0.2, { tone: 'given', filled: true });
	return out;
}

const RED = (id: string, x: number, y: number, r?: number) => bloom(id, x, y, 'error', 0.85, r);
const PINK = (id: string, x: number, y: number, r?: number) => bloom(id, x, y, 'error', 0.3, r);
const WHITE = (id: string, x: number, y: number, r?: number) => bloom(id, x, y, 'muted', 0.04, r);

// ── Step 1: red × white = pink ──────────────────────────────────────────────
function opening(): Entities {
	return {
		...RED('r', 150, 150, 50),
		...WHITE('w', 400, 150, 50),
		...PINK('p', 275, 330, 50),
		x: text(275, 150, '×', { size: 30 }),
		rT: text(150, 225, 'red', { size: 17 }),
		wT: text(400, 225, 'white', { size: 17 }),
		pT: text(275, 405, 'F1: all pink', { size: 17 }),
		ar: segment(275, 200, 275, 260, { tone: 'muted', width: 2.5, arrow: 'end' }),
		info: panel(
			530,
			110,
			240,
			['Snapdragon', '(dog flower)', 'Neither red nor', 'white “wins”', 'Was Mendel wrong?'],
			{
				title: 'A surprise',
				size: 16,
				lineH: 32,
				highlight: 4
			}
		)
	};
}

// ── Step 2: the F2 ──────────────────────────────────────────────────────────
function f2(): Entities {
	return {
		ps: punnett(230, 235, ['Rr', 'Rr'], { titles: ['pink F1', 'pink F1'], s: 1.3 }),
		...RED('a', 500, 150, 30),
		...PINK('b', 600, 150, 30),
		...WHITE('c', 700, 150, 30),
		aT: text(500, 205, 'RR: 1', { size: 17 }),
		bT: text(600, 205, 'Rr: 2', { size: 17 }),
		cT: text(700, 205, 'rr: 1', { size: 17 }),
		ratio: text(600, 270, '1 red : 2 pink : 1 white', { size: 19, tone: 'unknown' }),
		note: text(600, 305, 'colour ratio = genotype ratio', { size: 15, bold: false })
	};
}

// ── Step 3: dose of pigment ─────────────────────────────────────────────────
function dose(): Entities {
	const out: Entities = {
		...RED('a', 170, 110, 40),
		...PINK('b', 400, 110, 40),
		...WHITE('c', 630, 110, 40),
		base: segment(90, 340, 710, 340, { tone: 'ink', width: 2 }),
		ba: rect(130, 200, 80, 140, { tone: 'error', fill: 0.6, width: 2 }),
		bb: rect(360, 270, 80, 70, { tone: 'error', fill: 0.6, width: 2 }),
		bc: rect(590, 336, 80, 4, { tone: 'error', fill: 0.6, width: 2 }),
		ga: text(170, 370, 'RR: two working copies', { size: 15 }),
		gb: text(400, 370, 'Rr: one working copy', { size: 15 }),
		gc: text(630, 370, 'rr: none', { size: 15 }),
		yl: text(40, 180, 'red pigment', { size: 15, tone: 'error', anchor: 'start' }),
		note: text(400, 415, 'simplified: one copy of R makes too little pigment for full red', {
			size: 14,
			bold: false,
			tone: 'muted'
		})
	};
	return out;
}

// ── Step 4: codominance ─────────────────────────────────────────────────────
function codominance(): Entities {
	const out: Entities = {
		...PINK('p', 170, 150, 45),
		pT: text(170, 225, 'incomplete dominance:', { size: 15 }),
		pT2: text(170, 248, 'an in-between', { size: 15, bold: false }),
		cell: circle(560, 150, 70, { tone: 'error', filled: true }),
		cT: text(560, 250, 'codominance:', { size: 15 }),
		cT2: text(560, 273, 'both show in full', { size: 15, bold: false }),
		tab: table(
			300,
			320,
			[
				['Alleles', 'Blood group'],
				['$I^A I^B$', 'AB: both A and B']
			],
			{ colW: [120, 200], rowH: 40, size: 15 }
		)
	};
	[0, 1, 2, 3, 4, 5].forEach((i) => {
		const a = (i / 6) * Math.PI * 2;
		out[`m${i}`] = text(560 + Math.cos(a) * 45, 150 + Math.sin(a) * 45, i % 2 ? 'B' : 'A', {
			size: 18,
			tone: i % 2 ? 'blue' : 'unknown'
		});
	});
	out.cellT = text(560, 60, 'a red blood cell (Zoology)', { size: 14, bold: false });
	return out;
}

// ── Step 5: many alleles, self-incompatibility ──────────────────────────────
function selfIncompatible(): Entities {
	return {
		stig: polygon(ell(400, 90, 60, 22), { tone: 'result', fill: 0.3, width: 2 }),
		style: rect(375, 110, 50, 240, { tone: 'result', fill: 0.12, width: 2 }),
		ovary: polygon(ell(400, 385, 70, 35), { tone: 'result', fill: 0.25, width: 2 }),
		pistT: text(400, 430, 'pistil: S1 S2', { size: 16, tone: 'result' }),
		g1: circle(370, 62, 12, { tone: 'given', filled: true }),
		t1: segment(375, 72, 390, 140, { tone: 'given', width: 3 }),
		x1: text(392, 160, '×', { size: 24, tone: 'error' }),
		g1T: text(250, 62, 'pollen S1: stopped', { size: 16, tone: 'error' }),
		g2: circle(430, 62, 12, { tone: 'given', filled: true }),
		t2: polygon([425, 72, 412, 140, 405, 220, 410, 300, 400, 370], {
			tone: 'given',
			width: 3,
			open: true
		}),
		g2T: text(560, 62, 'pollen S3: grows', { size: 16, tone: 'result' }),
		info: panel(
			530,
			150,
			240,
			['One plant: 2 alleles', 'Population: dozens', 'Matching pollen fails', 'Selfing is blocked'],
			{
				title: 'The S gene',
				size: 15,
				lineH: 32
			}
		)
	};
}

// ── Step 6: one gene, several effects ───────────────────────────────────────
function pleiotropy(): Entities {
	return {
		tab: table(
			140,
			80,
			[
				['Genotype', 'Seed shape', 'Starch grains'],
				['BB', 'round', 'large'],
				['Bb', 'round', 'medium'],
				['bb', 'wrinkled', 'small']
			],
			{ colW: [160, 180, 180], rowH: 50, size: 16, highlightRow: 2 }
		),
		note1: text(400, 320, 'Seed shape: B looks dominant. Starch grains: in between.', { size: 16 }),
		note2: text(400, 352, 'Whether an allele is “dominant” depends on which trait you look at.', {
			size: 15,
			bold: false
		})
	};
}

// ── Step 7: many genes, one trait ───────────────────────────────────────────
const WHEAT = [1, 6, 15, 20, 15, 6, 1];
function polygenic(): Entities {
	const out: Entities = { base: segment(80, 340, 580, 340, { tone: 'ink', width: 2 }) };
	WHEAT.forEach((n, i) => {
		const h = n * 12;
		out[`b${i}`] = rect(95 + i * 68, 340 - h, 56, h, {
			tone: 'error',
			fill: 0.05 + i * 0.14,
			width: 2
		});
		out[`n${i}`] = text(123 + i * 68, 340 - h - 16, String(n), { size: 15 });
		out[`x${i}`] = text(123 + i * 68, 362, String(i), { size: 15, bold: false });
	});
	out.xT = text(330, 392, 'number of “red” alleles (out of 6)', { size: 15 });
	out.lo = text(123, 420, 'white', { size: 14, bold: false });
	out.hi = text(531, 420, 'dark red', { size: 14, bold: false, tone: 'error' });
	out.info = panel(
		600,
		90,
		180,
		['Wheat grain', 'colour', '3 genes', 'F2 of 64:', '1:6:15:20:', '15:6:1'],
		{
			title: 'Nilsson-Ehle',
			size: 15,
			lineH: 30
		}
	);
	return out;
}

// ── Step 8: the environment ─────────────────────────────────────────────────
function hydrangea(): Entities {
	const out: Entities = {
		soilA: rect(80, 300, 280, 90, { tone: 'accent', fill: 0.2, width: 2 }),
		soilB: rect(440, 300, 280, 90, { tone: 'accent', fill: 0.2, width: 2 }),
		sA: text(220, 345, 'acid soil', { size: 16 }),
		sB: text(580, 345, 'neutral or alkaline soil', { size: 16 }),
		stA: segment(220, 300, 220, 200, { tone: 'result', width: 4 }),
		stB: segment(580, 300, 580, 200, { tone: 'result', width: 4 }),
		cap: text(400, 420, 'Hydrangea: the same plant moved to different soil', {
			size: 15,
			bold: false
		})
	};
	[
		[0, 0],
		[-40, 20],
		[40, 20],
		[-22, -32],
		[22, -32]
	].forEach(([dx, dy], i) => {
		Object.assign(out, bloom(`a${i}`, 220 + dx!, 150 + dy!, 'blue', 0.6, 22));
		Object.assign(out, bloom(`b${i}`, 580 + dx!, 150 + dy!, 'error', 0.3, 22));
	});
	return out;
}

const lesson: LessonInput = {
	id: 'beyond-dominance',
	title: 'When Mendel’s rules bend',
	summary:
		'A red snapdragon crossed with a white one gives pink flowers. Was Mendel wrong? Meet incomplete dominance, codominance, genes with many alleles, one gene with many effects, many genes with one effect, and the part the soil plays.',
	level: 'intermediate',
	minutes: 9,
	version: 1,
	requires: ['dihybrid-cross'],
	metrics: [
		{ key: 'pattern', label: 'Pattern' },
		{ key: 'ratio', label: 'F2 colours' }
	],
	goals: [
		{ text: 'Explain incomplete dominance and its 1 : 2 : 1 ratio', step: 3 },
		{ text: 'Tell codominance from incomplete dominance', step: 4 },
		{ text: 'Describe multiple alleles and pleiotropy', step: 6 },
		{ text: 'Explain why many genes give a smooth range', step: 7 },
		{ text: 'Show that the environment shapes the phenotype', step: 8 }
	],
	steps: [
		{
			short: 'Pink from red + white',
			chapter: 'problem',
			title: 'Red and white make pink?',
			body: [
				'Cross a true-breeding red snapdragon (dog flower, $\\textit{Antirrhinum}$) with a true-breeding white one. Every F1 flower is <b>pink</b>.',
				'That looks like blending, the very idea Mendel’s peas ruled out. Was Mendel wrong?'
			],
			changes: ['+ a red and a white snapdragon', '+ their F1: pink'],
			metrics: { pattern: '?', ratio: '?' },
			scene: { entities: opening() }
		},
		{
			short: 'The F2 answers',
			chapter: 'prove',
			title: 'Let the pink plants breed',
			body: [
				'Cross the pink F1 plants with each other. The F2 has <b>1 red : 2 pink : 1 white</b>. Pure red and pure white come back, unchanged.',
				'So the alleles were never blended; they separated exactly as Mendel said. Only the heterozygote looks different: RR is red, <b>Rr is pink</b>, rr is white. Here the colour ratio is the same as the genotype ratio.'
			],
			changes: ['− parents', '+ Punnett square Rr × Rr', '+ red, pink, white: 1 : 2 : 1'],
			metrics: { pattern: '?', ratio: '1 : 2 : 1' },
			scene: { entities: f2() }
		},
		{
			short: 'Half the pigment',
			chapter: 'insight',
			title: 'Incomplete dominance',
			body: [
				'A simple picture: the R allele makes red pigment and r makes none. Two R copies make enough for full red; one copy makes less, so the petals look pink.',
				'When the heterozygote is in between, the alleles show <b>incomplete dominance</b>. The four o’clock plant ($\\textit{Mirabilis jalapa}$) behaves the same way.'
			],
			callout: {
				kind: 'insight',
				text: 'Mendel’s law of segregation still holds. What changes is only how the two alleles together show in the phenotype.'
			},
			changes: ['− square', '+ bars: amount of red pigment for RR, Rr, rr'],
			metrics: { pattern: 'incomplete dominance', ratio: '1 : 2 : 1' },
			scene: { entities: dose() }
		},
		{
			short: 'Codominance',
			chapter: 'explore',
			title: 'Both alleles at full strength',
			body: [
				'Sometimes a heterozygote shows <b>both</b> alleles fully, not an in-between. This is <b>codominance</b>.',
				'The classic case is human ABO blood groups: a person with the alleles $I^A$ and $I^B$ carries both the A and the B markers on their red blood cells, and has group AB. Blood groups are taught in full in Zoology.'
			],
			changes: ['− bars', '+ pink (in-between) beside a cell with both markers'],
			metrics: { pattern: 'codominance', ratio: '—' },
			scene: { entities: codominance() }
		},
		{
			short: 'Many alleles',
			chapter: 'explore',
			title: 'Genes with dozens of versions',
			body: [
				'One plant can hold only two alleles of a gene, but a whole population can hold many. That is <b>multiple alleles</b>.',
				'Many plants, wild tobacco and its relatives among them, have a self-incompatibility gene, S, with dozens of alleles. A pollen tube whose S allele matches one of the pistil’s is stopped. So a plant cannot fertilise itself, and pollen from a plant with different alleles succeeds.'
			],
			changes: ['− blood cell', '+ a pistil (S1 S2) with S1 pollen stopped and S3 pollen growing'],
			metrics: { pattern: 'multiple alleles', ratio: '—' },
			scene: { entities: selfIncompatible() }
		},
		{
			short: 'One gene, many effects',
			chapter: 'explore',
			title: 'One gene, several traits',
			body: [
				'NCERT’s pea starch gene (B, b) is Mendel’s seed-shape gene (R in the last lesson). It changes seed shape, the size of the starch grains and how much sugar the seed holds. One gene affecting several traits is called <b>pleiotropy</b>. (NCERT uses this gene to show that dominance depends on the trait; its own pleiotropy example is phenylketonuria in people.)',
				'Look at Bb seeds: round like BB, so B seems dominant; but their starch grains are medium-sized, so for that trait the alleles show incomplete dominance.'
			],
			changes: ['− pistil', '+ table: one gene, three traits'],
			metrics: { pattern: 'pleiotropy', ratio: '—' },
			scene: { entities: pleiotropy() }
		},
		{
			short: 'Many genes, one trait',
			chapter: 'explore',
			title: 'Many genes, one smooth range',
			body: [
				'Some traits do not fall into two or three neat classes. Around 1909 Herman Nilsson-Ehle crossed wheat with dark red grains and wheat with white grains. In one cross, <b>three genes</b> each added a little red.',
				'The F2 grains ran from white to dark red in 7 shades, in the ratio 1 : 6 : 15 : 20 : 15 : 6 : 1, most of them in the middle. Traits controlled by many genes are <b>polygenic</b>; with more genes the steps blur into a smooth bell-shaped curve.'
			],
			changes: ['− table', '+ bar chart: F2 wheat grains in 7 shades'],
			metrics: { pattern: 'polygenic', ratio: '1:6:15:20:15:6:1' },
			scene: { entities: polygenic() }
		},
		{
			short: 'The soil has a say',
			chapter: 'insight',
			title: 'Same genes, different colour',
			body: [
				'A garden hydrangea ($\\textit{Hydrangea macrophylla}$) often has blue flowers in acid soil and pink flowers in neutral or alkaline soil. Move the plant and its colour changes: aluminium in acid soil reaches the petals and turns the pigment blue.',
				'The phenotype comes from genes <b>and</b> environment together. Height, yield and leaf size all depend on water, light and nutrients as well as genes.'
			],
			callout: {
				kind: 'warn',
				text: 'There is no single “gene for” most traits. Many traits depend on several genes, and the same genes can give different results in different conditions.'
			},
			changes: ['− chart', '+ the same hydrangea in acid and alkaline soil'],
			metrics: { pattern: 'environment', ratio: '—' },
			scene: { entities: hydrangea() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Incomplete dominance</b>: the heterozygote is in between (snapdragon Rr pink); F2 <b>1 : 2 : 1</b> in genotype and colour.</li><li><b>Codominance</b>: both alleles show fully (ABO blood group AB, in Zoology).</li><li><b>Multiple alleles</b>: a population holds many alleles of one gene (the S gene of self-incompatible plants).</li><li><b>Pleiotropy</b>: one gene, several traits (the pea starch gene: shape, starch grains, sugar).</li><li><b>Polygenic</b> traits: many genes add up to a smooth range (wheat grain colour).</li><li>The <b>environment</b> shapes the phenotype too (hydrangea colour). Segregation still holds in every case.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: where genes actually sit, and how chromosomes in meiosis explain every one of Mendel’s rules.'
			},
			changes: ['+ the snapdragon F2: red, pink, white'],
			metrics: { pattern: 'all six', ratio: '1 : 2 : 1' },
			scene: { entities: f2() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'A pink four o’clock plant (Rr) is crossed with a white one (rr). What colours do you expect among the offspring?',
			choices: [
				{ text: 'All pink' },
				{ text: 'Half pink, half white', correct: true },
				{ text: '3 pink : 1 white' },
				{ text: '1 red : 2 pink : 1 white' }
			],
			explain:
				'Rr gives R and r gametes equally and rr gives only r, so half are Rr (pink) and half rr (white).'
		},
		{
			kind: 'choice',
			question: 'Which observation would show that snapdragon colour is NOT blending inheritance?',
			choices: [
				{ text: 'The F1 flowers are pink' },
				{ text: 'Pure red and pure white flowers reappear in the F2', correct: true },
				{ text: 'Snapdragons are pollinated by bees' }
			],
			explain:
				'Blended colours could never separate again, but the original alleles come back unchanged in the F2.'
		},
		{
			kind: 'choice',
			question:
				'A gardener’s blue hydrangea turns pink after she adds lime, making the soil alkaline. What does this show?',
			choices: [
				{ text: 'Its genes mutated' },
				{
					text: 'The environment can change the phenotype without changing the genotype',
					correct: true
				},
				{ text: 'Pink is dominant over blue' },
				{ text: 'Hydrangeas show codominance' }
			],
			explain: 'The plant’s genes are the same; the soil changes how its flower pigment looks.'
		},
		{
			kind: 'choice',
			question:
				'Wheat grain colour shows many shades from white to dark red in an F2. What is the best explanation?',
			choices: [
				{ text: 'One gene with incomplete dominance' },
				{ text: 'Several genes, each adding a little colour', correct: true },
				{ text: 'Codominance of two alleles' },
				{ text: 'The grains blend their parents’ colours' }
			],
			explain:
				'Polygenic traits come from several genes adding their effects, giving a range of in-between classes.'
		}
	]
};

export default lesson;
