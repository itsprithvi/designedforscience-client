import type { Entity } from '@dfs/engine';
import { animal } from '@dfs/kit-bio-2d';
import { axes, panel, plot, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/zoology/README.md, module 10, `polygenic-traits-and-environment`.
 * Facts: NCD Risk Factor Collaboration 2016 (eLife): South Korean women
 * born in 1996 were about 20 cm taller on average than those born in 1896
 * (about 142 → 162 cm); Iranian men gained about 16.5 cm. Polygenic
 * inheritance (NCERT Class 12 ch. 4/5): human skin colour as three genes
 * A, B, C with additive alleles; AABBCC darkest, aabbcc lightest; AaBbCc ×
 * AaBbCc gives 7 classes in the ratio 1 : 6 : 15 : 20 : 15 : 6 : 1. With n
 * additive genes and two heterozygous parents, the number of "+" alleles
 * follows the binomial distribution with 2n trials and p = 1/2. Height
 * heritability about 0.8 in well-nourished populations (twin studies).
 * Yengo et al. 2022 (Nature): 12,111 independent variants associated
 * with height in 5.4 million people. The curves in the environment step
 * are schematic (mean shift about 8 cm, same spread).
 * Built here from generic shapes: the class bars and the effect-size row.
 */

type Entities = Record<string, Entity>;
const T = (x: number, y: number, s: string, size = 16, o: Record<string, unknown> = {}) =>
	text(x, y, s, { size, ...o });

const choose = (n: number, k: number): number => {
	let r = 1;
	for (let i = 1; i <= k; i++) r = (r * (n - k + i)) / i;
	return Math.round(r);
};

// ── Scenes ──────────────────────────────────────────────────────────────────
function opening(): Entities {
	return {
		base: segment(120, 380, 520, 380, { width: 2, tone: 'muted' }),
		p1: animal(240, 300, 'human', { s: 1.2 }),
		p1L: T(240, 410, 'born 1896', 16),
		p2: animal(400, 282, 'human', { s: 1.37 }),
		p2L: T(400, 410, 'born 1996', 16),
		gain: panel(560, 110, 215, ['South Korean women', 'about 20 cm taller', 'on average'], {
			title: 'In 100 years',
			size: 16,
			highlight: 1
		}),
		q: T(660, 320, 'Genes do not change', 16, { tone: 'unknown' }),
		q2: T(660, 345, 'that fast. So what did?', 16, { tone: 'unknown' })
	};
}

/** Bars of relative frequency, centred in [x0, x1], base at y = 340. */
function bars(counts: number[], labels: string[], x0 = 80, x1 = 520, hMax = 220): Entities {
	const out: Entities = { base: segment(x0 - 10, 340, x1 + 10, 340, { width: 2, tone: 'muted' }) };
	const n = counts.length;
	const w = (x1 - x0) / n;
	const max = Math.max(...counts);
	counts.forEach((c, i) => {
		const h = (c / max) * hMax;
		out[`b${i}`] = rect(x0 + i * w + w * 0.12, 340 - h, w * 0.76, h, {
			tone: 'accent',
			fill: 0.6,
			width: 1.5
		});
		out[`l${i}`] = T(x0 + i * w + w / 2, 362, labels[i]!, 14, { bold: false });
	});
	return out;
}

function twoKinds(): Entities {
	const out: Entities = {
		h1: T(190, 70, 'pea plants: tall or dwarf', 16),
		pa: rect(110, 140, 60, 200, { tone: 'result', fill: 0.6, width: 1.5 }),
		pb: rect(210, 273, 60, 67, { tone: 'result', fill: 0.6, width: 1.5 }),
		pl1: T(140, 362, 'tall', 15, { bold: false }),
		pl2: T(240, 362, 'dwarf', 15, { bold: false }),
		pbase: segment(90, 340, 290, 340, { width: 2, tone: 'muted' }),
		pn: T(190, 395, 'two separate classes', 15, { tone: 'result' }),
		h2: T(580, 70, 'adult heights in a town', 16),
		hbase: segment(390, 340, 770, 340, { width: 2, tone: 'muted' }),
		hn: T(580, 395, 'a smooth range: most in the middle', 15, { tone: 'accent' })
	};
	const hs = [3, 8, 18, 34, 55, 72, 80, 72, 55, 34, 18, 8, 3];
	hs.forEach((v, i) => {
		out[`h${i}`] = rect(400 + i * 28, 340 - v * 2.5, 26, v * 2.5, {
			tone: 'accent',
			fill: 0.55,
			width: 1
		});
	});
	out.hl1 = T(410, 362, 'short', 14, { bold: false });
	out.hl2 = T(760, 362, 'tall', 14, { bold: false });
	return out;
}

function genesModel(n: number) {
	const k = Math.max(1, Math.min(4, Math.round(n)));
	const counts = Array.from({ length: 2 * k + 1 }, (_, i) => choose(2 * k, i));
	const labels = counts.map((_, i) => String(i));
	return {
		scene: {
			entities: {
				...bars(counts, labels),
				ax: T(300, 395, 'number of “+” alleles a child gets', 15),
				info: panel(
					560,
					100,
					215,
					[
						`genes: ${k}`,
						`classes: ${2 * k + 1}`,
						k < 4 ? `ratio: ${counts.join(' : ')}` : 'middle classes most common'
					],
					{ title: 'Both parents heterozygous', size: 15 }
				)
			}
		},
		metrics: { genes: k, classes: 2 * k + 1 }
	};
}

function skin(): Entities {
	const counts = [1, 6, 15, 20, 15, 6, 1];
	return {
		...bars(counts, ['0', '1', '2', '3', '4', '5', '6']),
		g0: T(80 + 31, 395, 'aabbcc', 14, { tone: 'muted' }),
		g3: T(300, 395, 'e.g. AaBbCc', 14, { tone: 'muted' }),
		g6: T(520 - 31, 395, 'AABBCC', 14, { tone: 'muted' }),
		info: panel(
			560,
			100,
			215,
			[
				'3 genes: A, B, C',
				'each capital: a little',
				'more melanin',
				'1 : 6 : 15 : 20 : 15 : 6 : 1'
			],
			{
				title: 'NCERT’s skin-colour model',
				size: 14
			}
		)
	};
}

const F = { x: 80, y: 90, w: 440, h: 250, xmin: 130, xmax: 200, ymin: 0, ymax: 1.1 };
const bell = (mean: number, sd = 7) => {
	const pts: number[] = [];
	for (let x = 130; x <= 200.001; x += 1) pts.push(x, Math.exp(-((x - mean) ** 2) / (2 * sd * sd)));
	return pts;
};
function environment(diet: string) {
	const better = diet === 'better';
	const mean = better ? 168 : 160;
	return {
		scene: {
			entities: {
				ax: axes(F, { xstep: 10, ystep: 2, xlabel: 'height (cm)', grid: false }),
				ghost: plot(F, bell(160), { tone: 'muted', dashed: true, width: 2 }),
				c: plot(F, bell(mean), { tone: 'accent', width: 3 }),
				info: panel(
					560,
					100,
					215,
					[
						better ? 'Better food, fewer infections' : 'Poorer food, more infections',
						`Average: about ${mean} cm`,
						'Same genes in the population'
					],
					{ title: 'Same people, new conditions', size: 14 }
				)
			}
		},
		metrics: { genes: 'many', classes: 'continuous' }
	};
}

function heritability(): Entities {
	return {
		p: panel(
			110,
			80,
			580,
			[
				'Heritability: how much of the variation BETWEEN people',
				'in one population, in one environment, comes from their genes',
				'Height in well-fed populations: about 0.8 (80 %)',
				'It does NOT mean 80 % of your height comes from genes',
				'It does NOT stop the average changing with diet'
			],
			{ title: 'A careful word', size: 16, highlight: 2 }
		)
	};
}

function manyGenes(): Entities {
	const out: Entities = {
		t: T(400, 70, 'Height: thousands of DNA variants, each with a tiny effect', 17),
		base: segment(60, 260, 740, 260, { width: 2, tone: 'muted' })
	};
	for (let i = 0; i < 48; i++) {
		const h = 8 + ((i * 37) % 23) + ((i * 13) % 7);
		const up = i % 3 !== 1;
		out[`e${i}`] = rect(66 + i * 14, up ? 260 - h : 260, 10, h, {
			tone: up ? 'accent' : 'blue',
			fill: 0.6,
			width: 0.8
		});
	}
	out.l1 = T(250, 330, 'up: a little taller', 15, { tone: 'accent' });
	out.l2 = T(550, 330, 'down: a little shorter', 15, { tone: 'blue' });
	out.l3 = T(400, 380, '…more than 12,000 found so far. Plus food and health.', 16);
	return out;
}

function recapScene(): Entities {
	return {
		...bars([1, 6, 15, 20, 15, 6, 1], ['0', '1', '2', '3', '4', '5', '6'], 80, 420, 200),
		card: panel(
			470,
			100,
			300,
			[
				'Many genes, each adds a little',
				'gives a bell-shaped spread',
				'Environment shifts the curve',
				'Heritability: about groups'
			],
			{
				title: 'Polygenic traits',
				size: 15
			}
		)
	};
}

const lesson: LessonInput = {
	id: 'polygenic-traits-and-environment',
	title: 'Height, skin colour, and nature with nurture',
	summary:
		'Traits like height come from many genes each adding a little, giving a bell curve; food and health then shift the whole curve. What heritability does and does not mean.',
	level: 'advanced',
	minutes: 9,
	version: 1,
	requires: ['genetic-disorders'],
	metrics: [
		{ key: 'genes', label: 'Genes' },
		{ key: 'classes', label: 'Classes' }
	],
	goals: [
		{ text: 'Contrast single-gene traits with continuous, polygenic ones', step: 2 },
		{ text: 'Explain why many additive genes give a bell-shaped spread', step: 3 },
		{ text: 'Explain how the environment shifts a polygenic trait', step: 5 },
		{ text: 'Say what heritability does and does not mean', step: 6 }
	],
	steps: [
		{
			short: 'Taller every century',
			chapter: 'problem',
			title: 'If height is in your genes, why are we taller?',
			body: [
				'Tall parents tend to have tall children, so height is clearly inherited. Yet South Korean women born in 1996 were on average <b>about 20 cm taller</b> than those born a century earlier.',
				'A population’s genes barely change in four or five generations. So how can an inherited trait change so much, so fast?'
			],
			changes: ['+ two women, born 100 years apart', '+ the height gain'],
			metrics: { genes: '?', classes: '?' },
			scene: { entities: opening() }
		},
		{
			short: 'Two kinds of trait',
			chapter: 'explore',
			title: 'Classes or a smooth range',
			body: [
				'Mendel’s pea plants were tall or dwarf, with nothing in between: one gene, two clear classes. Mendel’s rules are taught in full in Botany.',
				'Human height is different. Measure a town and you get every height from short to tall, with <b>most people near the middle</b>. A trait like this, varying smoothly, is called a <b>continuous</b> or quantitative trait.'
			],
			changes: [
				'− the two women',
				'+ pea heights: two bars',
				'+ human heights: a bell-shaped spread'
			],
			metrics: { genes: '?', classes: '?' },
			scene: { entities: twoKinds() }
		},
		{
			short: 'Add more genes',
			chapter: 'derive',
			title: 'Many genes, each adding a little',
			body: [
				'Suppose each of several genes has a “+” allele that adds a little height, and a “−” allele that adds nothing. Two parents who each carry one of each pass on alleles by chance. Slide the number of genes up.',
				'With one gene there are 3 classes. With more genes the classes multiply, the middle ones become the most common, and the bars take on a <b>bell shape</b>. This is <b>polygenic inheritance</b>: one trait, many genes.'
			],
			changes: [
				'− the heights',
				'+ bars: how many “+” alleles a child gets',
				'+ a slider for the number of genes'
			],
			metrics: genesModel(1).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'n', label: 'Number of genes', min: 1, max: 4, step: 1, value: 1 }]
			},
			scene: genesModel(1).scene,
			live: (v) => genesModel(Number(v.n) || 1)
		},
		{
			short: 'Skin colour',
			chapter: 'technique',
			title: 'NCERT’s three-gene model of skin colour',
			body: [
				'NCERT models human skin colour with three genes, A, B and C. Each capital allele adds a little of the pigment melanin. <b>AABBCC</b> is the darkest, <b>aabbcc</b> the lightest, and AaBbCc in the middle.',
				'Two AaBbCc parents can have children across 7 shades in the ratio 1 : 6 : 15 : 20 : 15 : 6 : 1. Real skin colour involves more genes than three, and sunlight darkens skin too, but the model shows the idea.'
			],
			changes: ['~ the bars fixed at 3 genes', '+ genotypes at both ends and the middle'],
			metrics: { genes: 3, classes: 7 },
			scene: { entities: skin() }
		},
		{
			short: 'Food shifts it',
			chapter: 'explore',
			title: 'The environment moves the whole curve',
			body: [
				'Genes set a range of possible heights. Where a person ends up within it depends on food, illness and care in childhood. Switch between poorer and better conditions.',
				'Better nutrition and fewer childhood infections <b>shift the whole curve</b> to the right, without changing anyone’s genes. That is the answer to the opening question.'
			],
			callout: {
				kind: 'warn',
				text: 'The curves here are a sketch to show the idea, not measured data.'
			},
			changes: [
				'− the bars',
				'+ a height curve (schematic)',
				'+ a switch: poorer or better conditions'
			],
			metrics: environment('poorer').metrics,
			interact: {
				kind: 'toggle',
				key: 'diet',
				label: 'Childhood conditions',
				value: 'poorer',
				options: [
					{ value: 'poorer', label: 'Poorer' },
					{ value: 'better', label: 'Better' }
				]
			},
			scene: environment('poorer').scene,
			live: (v) => environment(String(v.diet))
		},
		{
			short: 'Heritability',
			chapter: 'derive',
			title: 'What “80 % heritable” really means',
			body: [
				'<b>Heritability</b> measures how much of the <b>differences between people</b> in one population, in one environment, comes from differences in their genes. For height in well-fed populations it is about 0.8.',
				'It is a statement about a group, not a person: it does not mean 80 % of your height came from your genes. And a highly heritable trait can still change on average, as height did when diets improved.'
			],
			changes: ['− the curve', '+ what heritability is, and two things it is not'],
			metrics: { genes: 'many', classes: 'continuous' },
			scene: { entities: heritability() }
		},
		{
			short: 'No single gene',
			chapter: 'insight',
			title: 'There is no “gene for” height',
			body: [
				'How we know: a 2022 study of 5.4 million people found <b>more than 12,000 DNA variants</b> linked to height. Each shifts height by only a tiny amount; together they explain much of the inherited part.',
				'The same is true of intelligence and many behaviours: many genes with small effects, strongly shaped by schooling, nutrition and health. A headline about “the gene for” such a trait is almost always misleading.'
			],
			callout: {
				kind: 'insight',
				text: 'Even a one-gene condition can depend on the environment: a child with phenylketonuria on a low-phenylalanine diet can develop well.'
			},
			changes: ['− the heritability card', '+ a row of tiny effects, up and down'],
			metrics: { genes: 'thousands', classes: 'continuous' },
			scene: { entities: manyGenes() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>One-gene traits fall into clear classes; <b>polygenic</b> traits like height and skin colour vary smoothly.</li><li>Many genes, each adding a little, give a <b>bell-shaped</b> spread (NCERT’s skin model: 1 : 6 : 15 : 20 : 15 : 6 : 1).</li><li>The <b>environment</b> (food, illness, sunlight) shifts the whole curve without changing genes.</li><li><b>Heritability</b> describes variation within a population, not how fixed a trait is in one person.</li><li>Exam terms: polygenic inheritance, continuous (quantitative) variation, additive alleles.</li></ul>',
				'So what: nature and nurture are not rivals; for most traits you are always looking at both.'
			],
			callout: {
				kind: 'next',
				text: 'Next: how a drop of blood can identify one person, and what reading the whole human genome has changed.'
			},
			changes: ['− the effects row', '+ the 3-gene bars and a summary card'],
			metrics: { genes: 'many', classes: 'continuous' },
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'With 4 genes, each with an additive “+” and “−” allele, how many classes (0 to 8 “+” alleles) can children of two heterozygous parents fall into?',
			answer: 9,
			explain: 'A child can get 0, 1, 2 … 8 “+” alleles: that is 2 × 4 + 1 = 9 classes.'
		},
		{
			kind: 'choice',
			question: 'Height heritability is about 0.8. A woman is 160 cm tall. What can you conclude?',
			choices: [
				{ text: '128 cm of her height comes from her genes' },
				{
					text: 'Nothing about her alone: heritability describes variation in a population',
					correct: true
				},
				{ text: 'Her diet could not have changed her height' }
			],
			explain:
				'Heritability is about differences between people in a group and setting; it cannot be split up inside one person.'
		},
		{
			kind: 'choice',
			question:
				'Average adult height in a country rises by 8 cm over 60 years. The most likely main cause is…',
			choices: [
				{ text: 'a new “tall” gene spreading' },
				{ text: 'better nutrition and health in childhood', correct: true },
				{ text: 'tall people having all the children' },
				{ text: 'height not being inherited at all' }
			],
			explain:
				'Gene frequencies change slowly; improved food and fewer childhood illnesses shift the whole height curve quickly.'
		}
	]
};

export default lesson;
