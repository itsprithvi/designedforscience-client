import type { Entity, Tone } from '@dfs/engine';
import { flower, punnett } from '@dfs/kit-bio-2d';
import { circle, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/botany/README.md, module 10, outbreeding-and-apomixis.
 * Facts (NCERT Class 12 "Sexual Reproduction in Flowering Plants";
 * Campbell ch. 38; Raven): continued self-pollination results in
 * inbreeding depression; selfing a heterozygote (Aa) gives 1/4 aa, so
 * hidden harmful recessive alleles show; with continued selfing the
 * proportion of heterozygotes halves each generation. NCERT's outbreeding
 * devices: (1) pollen release and stigma receptivity not synchronised
 * (e.g. the protandrous disc florets of sunflower and its relatives);
 * (2) anther and stigma placed at different positions (e.g. the pin and
 * thrum flowers of primrose, heterostyly); (3) self-incompatibility, a
 * genetic mechanism that stops pollen of the same plant germinating on
 * the stigma or growing its tube in the style (e.g. apple, which is why
 * orchards plant a second, compatible variety); (4) unisexual flowers:
 * monoecious plants such as castor and maize prevent autogamy but not
 * geitonogamy (pollen from another flower of the same plant); dioecious
 * plants such as papaya prevent both. Artificial hybridisation: anthers
 * removed from the bud before they dehisce (emasculation), the flower
 * covered with a bag of butter paper (bagging), pollen from the chosen
 * male parent dusted on the receptive stigma, and the flower rebagged.
 * Apomixis: seeds without fertilisation, e.g. some Asteraceae and grasses;
 * either a diploid egg formed without reduction division develops without
 * fertilisation, or, as in many Citrus and mango varieties, nucellar cells
 * grow into the embryo sac and become embryos; several embryos in one
 * seed is polyembryony. Hybrid (F1) seed must be bought each year because
 * the F2 segregates; apomictic hybrids would breed true (NCERT). In 2019
 * researchers (Khanday et al., Nature) engineered hybrid rice that set a
 * proportion of clonal seed in the laboratory.
 *
 * Built from generic shapes: sunflower florets, pin and thrum primroses,
 * the pistil with growing and stopped pollen tubes, maize and papaya,
 * the bag, the polyembryonic seed and the hybrid rows. The flowers in
 * steps 1 and 8 are the bio-kit flower; the Punnett square is the kit's.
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

// ── Step 1 ──────────────────────────────────────────────────────────────────
function opening(): Entities {
	return {
		f: flower(270, 215, 'insect', {
			pollen: true,
			labels: ['anther', 'stigma'],
			highlight: ['anther', 'stigma']
		}),
		q: text(270, 405, 'Pollen and stigma, millimetres apart. ?', { size: 16, tone: 'unknown' }),
		info: panel(
			530,
			110,
			245,
			[
				'Own pollen sits right',
				'next to the stigma',
				'Many flowers still go to',
				'great lengths to avoid it',
				'Why?'
			],
			{
				title: 'So close, yet…',
				size: 15,
				lineH: 30,
				highlight: 4
			}
		)
	};
}

// ── Step 2: selfing reveals hidden alleles ──────────────────────────────────
function selfing(): Entities {
	return {
		p: punnett(230, 225, ['Aa', 'Aa'], {
			shade: ['aa'],
			shadeTone: 'error',
			titles: ['flower Aa', 'its own pollen Aa']
		}),
		info: panel(
			440,
			100,
			335,
			[
				'A: working allele',
				'a: harmful, hidden when paired',
				'with A (recessive)',
				'Selfing Aa: 1 in 4 offspring aa',
				'and the harm shows'
			],
			{
				title: 'A hidden fault',
				size: 15,
				lineH: 32,
				highlight: 3
			}
		)
	};
}

// ── Step 3: heterozygotes halve each generation ─────────────────────────────
function halving(): Entities {
	const out: Entities = {
		base: segment(80, 360, 560, 360, { tone: 'ink', width: 2 }),
		yT: text(80, 45, '% of plants still Aa', { size: 15, anchor: 'start' }),
		xT: text(320, 420, 'generations of selfing', { size: 15, bold: false })
	};
	[100, 50, 25, 12.5, 6.25].forEach((v, i) => {
		const h = 2.6 * v;
		const x = 110 + i * 90;
		out[`b${i}`] = rect(x, 360 - h, 60, h, { tone: 'unknown', fill: 0.35, width: 2 });
		out[`v${i}`] = text(x + 30, 360 - h - 16, `${v}%`, { size: 15 });
		out[`g${i}`] = text(x + 30, 385, `${i}`, { size: 15, bold: false });
	});
	out.info = panel(590, 110, 185, ['Weaker plants', 'Fewer seeds', 'Lower yield'], {
		title: 'Inbreeding depression',
		size: 15,
		lineH: 30
	});
	return out;
}

// ── Step 4: timing ──────────────────────────────────────────────────────────
function floret(id: string, x: number, stigmaOpen: boolean, pollen: boolean): Entities {
	const out: Entities = {
		[`${id}c`]: polygon([x - 20, 360, x - 22, 230, x + 22, 230, x + 20, 360], {
			tone: 'given',
			fill: 0.35,
			width: 2
		}),
		[`${id}an`]: rect(x - 10, 180, 20, 60, { tone: 'accent', fill: 0.4, width: 2 }),
		[`${id}st`]: segment(x, 360, x, stigmaOpen ? 140 : 190, { tone: 'result', width: 4 })
	};
	if (stigmaOpen) {
		out[`${id}s1`] = polygon([x, 140, x - 18, 118, x - 26, 124], {
			tone: 'result',
			width: 4,
			open: true
		});
		out[`${id}s2`] = polygon([x, 140, x + 18, 118, x + 26, 124], {
			tone: 'result',
			width: 4,
			open: true
		});
	} else {
		out[`${id}tip`] = circle(x, 188, 5, { tone: 'result', filled: true });
	}
	if (pollen)
		[
			[-14, 168],
			[10, 160],
			[-4, 150],
			[16, 176]
		].forEach(([dx, y], i) => {
			out[`${id}p${i}`] = circle(x + dx!, y!, 5, { tone: 'given', filled: true });
		});
	return out;
}

function timing(): Entities {
	return {
		...floret('a', 180, false, true),
		aT: text(180, 395, 'day 1: pollen out,', { size: 15 }),
		aT2: text(180, 417, 'stigma closed', { size: 15, bold: false }),
		ar: segment(260, 260, 320, 260, { tone: 'muted', width: 2.5, arrow: 'end' }),
		...floret('b', 400, true, false),
		bT: text(400, 395, 'a day or two later:', { size: 15 }),
		bT2: text(400, 417, 'stigma opens, pollen gone', { size: 15, bold: false }),
		cap: text(290, 60, 'One small flower (floret) of a sunflower head, simplified', {
			size: 15,
			bold: false
		}),
		info: panel(
			540,
			110,
			235,
			['Anthers ripen first:', 'protandry', 'Stigma ripens first:', 'protogyny'],
			{
				title: 'Out of step',
				size: 15,
				lineH: 30
			}
		)
	};
}

// ── Step 5: pin and thrum ───────────────────────────────────────────────────
function primrose(id: string, x: number, longStyle: boolean): Entities {
	const sy = longStyle ? 120 : 240;
	const ay = longStyle ? 240 : 120;
	return {
		[`${id}t`]: polygon(
			[x - 26, 360, x - 22, 110, x - 60, 80, x + 60, 80, x + 22, 110, x + 26, 360],
			{ tone: 'given', fill: 0.15, width: 2 }
		),
		[`${id}o`]: polygon(ellR(x, 340, 14, 16), { tone: 'result', fill: 0.4, width: 2 }),
		[`${id}st`]: segment(x, 325, x, sy + 8, { tone: 'result', width: 3 }),
		[`${id}sg`]: circle(x, sy, 8, { tone: 'result', filled: true }),
		[`${id}a1`]: polygon(ellR(x - 13, ay, 5, 12), { tone: 'accent', fill: 0.6, width: 1.5 }),
		[`${id}a2`]: polygon(ellR(x + 13, ay, 5, 12), { tone: 'accent', fill: 0.6, width: 1.5 })
	};
}

function position(): Entities {
	return {
		...primrose('p', 160, true),
		...primrose('t', 400, false),
		pT: text(160, 395, '“pin”: stigma high,', { size: 15 }),
		pT2: text(160, 417, 'anthers low', { size: 15, bold: false }),
		tT: text(400, 395, '“thrum”: anthers high,', { size: 15 }),
		tT2: text(400, 417, 'stigma low', { size: 15, bold: false }),
		hi: segment(205, 120, 368, 120, { tone: 'given', width: 2, dashed: true, arrow: 'both' }),
		lo: segment(205, 240, 368, 240, { tone: 'given', width: 2, dashed: true, arrow: 'both' }),
		bee: text(286, 100, 'same height', { size: 14, tone: 'given', bold: false }),
		bee2: text(286, 220, 'same height', { size: 14, tone: 'given', bold: false }),
		cap: text(280, 45, 'Primrose flowers cut open (simplified)', { size: 15, bold: false }),
		info: panel(
			530,
			120,
			245,
			[
				'A bee’s body picks up',
				'pollen at one height',
				'and leaves it on the',
				'stigma of the other form'
			],
			{
				title: 'Two forms',
				size: 15,
				lineH: 30
			}
		)
	};
}

// ── Step 6: self-incompatibility ────────────────────────────────────────────
function incompatible(): Entities {
	const out: Entities = {
		ov: polygon(ellR(250, 340, 70, 55), { tone: 'result', fill: 0.15, width: 2.5 }),
		ovl: polygon(ellR(250, 345, 16, 20), { tone: 'unknown', fill: 0.4, width: 1.5 }),
		sty: polygon([238, 290, 236, 120, 264, 120, 262, 290], { tone: 'result', fill: 0.1, width: 2 }),
		stg: polygon(ellR(250, 110, 46, 16), { tone: 'result', fill: 0.35, width: 2 }),
		pistT: text(250, 425, 'pistil: S1 S2', { size: 16, tone: 'result' }),
		gA: circle(222, 88, 12, { tone: 'error', filled: true }),
		gAT: text(150, 70, 'pollen S1', { size: 15, tone: 'error' }),
		tA: polygon([224, 100, 240, 130, 244, 165], { tone: 'error', width: 3, open: true }),
		xA: text(258, 175, '×', { size: 24, tone: 'error' }),
		gB: circle(278, 88, 12, { tone: 'blue', filled: true }),
		gBT: text(350, 70, 'pollen S3', { size: 15, tone: 'blue' }),
		tB: polygon([276, 100, 258, 140, 254, 200, 252, 260, 250, 330], {
			tone: 'blue',
			width: 3,
			open: true
		}),
		aT: text(320, 175, 'S1 matches: stopped', { size: 15, anchor: 'start', tone: 'error' }),
		bT: text(320, 270, 'S3 differs: reaches the ovule', {
			size: 15,
			anchor: 'start',
			tone: 'blue'
		}),
		info: panel(520, 320, 255, ['Apple orchards plant a', 'second variety to pollinate'], {
			title: 'On the farm',
			size: 15,
			lineH: 30
		})
	};
	return out;
}

// ── Step 7: separate sexes ──────────────────────────────────────────────────
function tree(id: string, x: number, flowers: 'male' | 'female'): Entities {
	const out: Entities = {
		[`${id}t`]: segment(x, 380, x, 150, { tone: 'muted', width: 9 })
	};
	[-60, -30, 0, 30, 60].forEach((a, i) => {
		const ex = Math.round(x + Math.sin(rad(a)) * 90);
		const ey = Math.round(150 - Math.cos(rad(a)) * 70);
		out[`${id}l${i}`] = polygon([x, 150, ex, ey], { tone: 'result', width: 4, open: true });
		out[`${id}lb${i}`] = polygon(ellR(ex, ey, 22, 12, a), {
			tone: 'result',
			fill: 0.45,
			width: 1.5
		});
	});
	if (flowers === 'female')
		[-14, 14].forEach((d, i) => {
			out[`${id}f${i}`] = polygon(ellR(x + d, 200 + i * 30, 12, 22), {
				tone: 'given',
				fill: 0.6,
				width: 1.5
			});
		});
	else
		[0, 1, 2].forEach((i) => {
			out[`${id}m${i}`] = segment(x + 6, 170 + i * 26, x + 46, 200 + i * 26, {
				tone: 'given',
				width: 2
			});
			out[`${id}mf${i}`] = circle(x + 48, 202 + i * 26, 5, { tone: 'given', filled: true });
		});
	return out;
}

function sexes(): Entities {
	return {
		ground: segment(40, 380, 760, 380, { tone: 'accent', width: 3 }),
		mz: segment(130, 380, 130, 120, { tone: 'result', width: 6 }),
		tas: polygon([130, 120, 115, 80, 130, 95, 145, 80], { tone: 'given', width: 3, open: true }),
		cob: polygon(ellR(146, 250, 10, 30, 20), { tone: 'given', fill: 0.5, width: 1.5 }),
		silk: polygon([150, 222, 160, 200, 170, 195], { tone: 'given', width: 2, open: true }),
		mzL1: segment(160, 85, 210, 85, { tone: 'muted', width: 1.2 }),
		mzT1: text(215, 85, 'male flowers', { size: 15, anchor: 'start' }),
		mzL2: segment(160, 255, 210, 255, { tone: 'muted', width: 1.2 }),
		mzT2: text(215, 255, 'female flowers', { size: 15, anchor: 'start' }),
		mzT: text(130, 405, 'maize: one plant, both kinds', { size: 15 }),
		...tree('m', 470, 'male'),
		...tree('f', 660, 'female'),
		mT: text(470, 405, 'male papaya', { size: 15 }),
		fT: text(660, 405, 'female papaya', { size: 15 }),
		note: text(565, 50, 'papaya: separate male and female plants', { size: 15, tone: 'result' })
	};
}

// ── Step 8: making hybrid seed ──────────────────────────────────────────────
function hybrid(): Entities {
	const xs = [110, 300, 490, 680];
	const out: Entities = {};
	xs.forEach((x, i) => {
		out[`f${i}`] = flower(x, 200, 'insect', {
			s: 0.5,
			hide: i === 0 ? [] : ['anther', 'filament'],
			pollen: i === 2
		});
		out[`n${i}`] = text(
			x,
			300,
			['1. bud', '2. remove anthers', '3. dust chosen pollen', '4. bag again'][i]!,
			{ size: 15 }
		);
		if (i > 0)
			out[`a${i}`] = segment(x - 120, 200, x - 75, 200, {
				tone: 'muted',
				width: 2.5,
				arrow: 'end'
			});
	});
	out.bag1 = polygon([215, 95, 385, 95, 395, 265, 205, 265], {
		tone: 'muted',
		fill: 0.08,
		width: 2,
		dashed: true
	});
	out.bag2 = polygon([595, 95, 765, 95, 775, 265, 585, 265], {
		tone: 'muted',
		fill: 0.08,
		width: 2,
		dashed: true
	});
	out.bagT = text(300, 325, 'and bag it', { size: 15, bold: false });
	out.e = text(300, 360, 'emasculation', { size: 15, tone: 'accent' });
	out.b = text(680, 325, 'bagging', { size: 15, tone: 'accent' });
	out.cap = text(400, 410, 'A paper bag keeps out stray pollen; the seed made is a known cross', {
		size: 15,
		bold: false
	});
	return out;
}

// ── Step 9: polyembryony ────────────────────────────────────────────────────
function poly(): Entities {
	const out: Entities = {
		seed: polygon(ellR(220, 330, 70, 40), { tone: 'accent', fill: 0.3, width: 2.5 }),
		soil: segment(60, 330, 380, 330, { tone: 'accent', width: 2, dashed: true }),
		sT: text(220, 400, 'one orange seed, three seedlings', { size: 15 })
	};
	[
		[180, 120, -15],
		[225, 90, 0],
		[265, 130, 15]
	].forEach(([x, top, rot], i) => {
		out[`sh${i}`] = polygon([220 + (i - 1) * 25, 320, x!, top! + 20], {
			tone: 'result',
			width: 4,
			open: true
		});
		out[`lf${i}a`] = polygon(ellR(x! - 12, top! + 10, 14, 6, rot! - 30), {
			tone: 'result',
			fill: 0.5,
			width: 1.5
		});
		out[`lf${i}b`] = polygon(ellR(x! + 12, top! + 10, 14, 6, rot! + 30), {
			tone: 'result',
			fill: 0.5,
			width: 1.5
		});
	});
	out.l1 = segment(300, 140, 360, 140, { tone: 'muted', width: 1.2 });
	out.l1T = text(366, 140, 'from nucellus cells: copies', {
		size: 15,
		anchor: 'start',
		tone: 'result'
	});
	out.l1T2 = text(366, 162, 'of the mother tree', { size: 15, anchor: 'start', bold: false });
	out.info = panel(
		420,
		220,
		355,
		[
			'Seeds formed without fertilisation',
			'Embryo from a 2n egg made',
			'without meiosis, or from',
			'nucellus cells (citrus, mango)'
		],
		{
			title: 'Apomixis',
			size: 15,
			lineH: 30
		}
	);
	return out;
}

// ── Step 10: hybrid seed every year ─────────────────────────────────────────
function rowPlants(id: string, y: number, hs: number[], tone: Tone): Entities {
	const out: Entities = {};
	hs.forEach((h, i) => {
		const x = 230 + i * 55;
		out[`${id}${i}`] = segment(x, y, x, y - h, { tone, width: 5 });
		out[`${id}h${i}`] = polygon(ellR(x, y - h - 10, 6, 14), {
			tone: 'given',
			fill: 0.6,
			width: 1.5
		});
	});
	return out;
}

function rows(): Entities {
	return {
		r1T: text(214, 110, 'F1 hybrid seed (bought)', { size: 15, anchor: 'end' }),
		...rowPlants('a', 130, [80, 80, 80, 80, 80, 80], 'result'),
		r2T: text(214, 235, 'farmer saves its seed', { size: 15, anchor: 'end' }),
		...rowPlants('b', 255, [80, 40, 65, 80, 30, 70], 'given'),
		r2n: text(720, 235, 'mixed: traits segregate', { size: 15, tone: 'given', anchor: 'end' }),
		r3T: text(214, 360, 'if it were apomictic', { size: 15, anchor: 'end' }),
		...rowPlants('c', 380, [80, 80, 80, 80, 80, 80], 'result'),
		r3n: text(720, 400, 'same as the parent: breeds true', {
			size: 15,
			tone: 'result',
			anchor: 'end'
		})
	};
}

const lesson: LessonInput = {
	id: 'outbreeding-and-apomixis',
	title: 'Avoiding self, and seeds without sex',
	summary:
		'Many flowers could pollinate themselves, yet they go to great lengths not to. See why inbreeding is risky, the tricks flowers use to avoid it, how breeders make hybrid seed by hand, and why seed companies dream of plants that make seed with no sex at all.',
	level: 'intermediate',
	minutes: 10,
	version: 1,
	requires: ['double-fertilisation', 'monohybrid-cross'],
	metrics: [{ key: 'devices', label: 'Outbreeding devices' }],
	goals: [
		{ text: 'Explain inbreeding depression', step: 3 },
		{ text: 'Describe four ways flowers avoid self-pollination', step: 7 },
		{ text: 'Describe emasculation and bagging', step: 8 },
		{
			text: 'Explain apomixis, polyembryony and why hybrids that breed true would help farmers',
			step: 10
		}
	],
	steps: [
		{
			short: 'So close',
			chapter: 'problem',
			title: 'Why not use your own pollen?',
			body: [
				'In a typical flower the anthers sit millimetres from the stigma. Pollinating itself would be easy and sure: no bee needed, no wasted pollen.',
				'Yet many flowers have ways to stop exactly that. Some set no seed at all when planted alone, with no partner nearby. <b>Why would a flower avoid its own pollen?</b>'
			],
			changes: ['+ a flower: anthers and stigma side by side', '+ panel: the puzzle'],
			metrics: { devices: '?' },
			scene: { entities: opening() }
		},
		{
			short: 'Hidden faults',
			chapter: 'explore',
			title: 'Selfing uncovers hidden faults',
			body: [
				'Most plants carry a few harmful <b>recessive</b> alleles, hidden because a working allele sits beside each one. Call the working allele A and the faulty one a: an Aa plant is healthy.',
				'Self-pollinate it and, as in any Aa × Aa cross, about <b>1 in 4</b> offspring are aa. The fault shows, and those seedlings may be weak or die.'
			],
			changes: [
				'− flower',
				'+ a Punnett square: Aa × its own pollen, aa shaded',
				'+ panel: a hidden fault'
			],
			metrics: { devices: '?' },
			scene: { entities: selfing() }
		},
		{
			short: 'Inbreeding',
			chapter: 'insight',
			title: 'Each generation, fewer hybrids',
			body: [
				'Keep selfing, and each generation half of the remaining Aa plants are replaced by AA or aa. The share of Aa plants halves: 100%, 50%, 25%, 12.5%…',
				'Hidden faults come out into the open, and the plants become weaker, with fewer seeds. This is <b>inbreeding depression</b>. That is why so many flowers avoid their own pollen: cross-pollinated offspring keep hiding their faults.'
			],
			callout: {
				kind: 'insight',
				text: 'Some crops, such as wheat, rice and pea, self-pollinate as a rule and do well. Generations of selfing have already removed many of their harmful alleles.'
			},
			changes: ['− Punnett square', '+ bars: % of Aa plants halving each generation'],
			metrics: { devices: '?' },
			scene: { entities: halving() }
		},
		{
			short: 'Bad timing',
			chapter: 'explore',
			title: 'Trick 1: ripen at different times',
			body: [
				'In a sunflower head, each tiny flower sheds its pollen first. Only a day or so later does its stigma open, by which time its own pollen has been carried away by bees. Pollen arriving then comes from other flowers.',
				'When anthers ripen first it is called <b>protandry</b>; when the stigma ripens first, <b>protogyny</b>.'
			],
			changes: ['− bars', '+ a sunflower floret on day 1 and later'],
			metrics: { devices: '1: timing' },
			scene: { entities: timing() }
		},
		{
			short: 'Different heights',
			chapter: 'explore',
			title: 'Trick 2: keep them apart',
			body: [
				'Some plants place anthers and stigma at different positions. Primroses go further: each plant has one of two flower forms. In “pin” flowers the stigma is high and the anthers low; in “thrum” flowers it is the other way round.',
				'A bee probing a pin flower picks up pollen low on its body, just where a thrum stigma will touch it. Pollen moves mostly between the two forms, so between different plants.'
			],
			changes: ['− florets', '+ pin and thrum primroses cut open'],
			metrics: { devices: '2: position' },
			scene: { entities: position() }
		},
		{
			short: 'Rejecting self',
			chapter: 'explore',
			title: 'Trick 3: the pistil recognises its own pollen',
			body: [
				'Many plants carry <b>self-incompatibility</b> genes, often called S genes, with many versions. In one common system, a pollen tube carrying the same S version as the pistil is stopped in the style. Different versions pass.',
				'Own pollen always matches, so it fails. Apple trees work this way, which is why orchards plant a second, compatible variety among the main one.'
			],
			changes: [
				'− primroses',
				'+ a pistil S1 S2: pollen S1 stopped, pollen S3 reaches the ovule',
				'+ panel: on the farm'
			],
			metrics: { devices: '3: self-incompatibility' },
			scene: { entities: incompatible() }
		},
		{
			short: 'Separate sexes',
			chapter: 'explore',
			title: 'Trick 4: separate male and female flowers',
			body: [
				'Maize and castor have separate male and female flowers on one plant. That stops a flower pollinating itself, but pollen can still pass between flowers of the same plant, called <b>geitonogamy</b>, which is genetically the same as selfing.',
				'Papaya usually goes all the way: male and female flowers grow on different plants. Then every seed on a female plant has two parents.'
			],
			changes: [
				'− pistil',
				'+ a maize plant with tassel and cob',
				'+ male and female papaya trees'
			],
			metrics: { devices: '4: separate sexes' },
			scene: { entities: sexes() }
		},
		{
			short: 'Hybrid seed',
			chapter: 'technique',
			title: 'How breeders make hybrid seed',
			body: [
				'To cross two chosen parents, a breeder removes the anthers from a bud of the mother plant before they shed pollen, called <b>emasculation</b>, and covers the flower with a paper bag, called <b>bagging</b>.',
				'When the stigma is ready, pollen from the chosen father is dusted on, and the flower is bagged again. Every seed it sets is a known cross. Cotton, tomato and many vegetable hybrids are made this way.'
			],
			changes: [
				'− plants',
				'+ four steps: bud, anthers removed and bagged, pollen dusted, bagged again'
			],
			metrics: { devices: 'by hand' },
			scene: { entities: hybrid() }
		},
		{
			short: 'Seeds without sex',
			chapter: 'explore',
			title: 'Seeds with no fertilisation',
			body: [
				'Some plants make seeds without fertilisation at all: <b>apomixis</b>. In some, an egg with two sets of chromosomes forms without meiosis and grows into an embryo on its own. In many citrus and mango varieties, cells of the <b>nucellus</b>, the tissue round the embryo sac, push in and grow into extra embryos.',
				'So one seed can hold several embryos: <b>polyembryony</b>. Sow one orange seed and two or three seedlings may come up. Those from nucellus cells are genetic copies of the mother tree.'
			],
			changes: [
				'− hybrid steps',
				'+ one orange seed sprouting three seedlings',
				'+ panel: apomixis'
			],
			metrics: { devices: '-' },
			scene: { entities: poly() }
		},
		{
			short: 'Why it matters',
			chapter: 'insight',
			title: 'Why seed companies want apomixis',
			body: [
				'Hybrid (F1) crops are uniform and vigorous. But if a farmer saves their seed, the next generation segregates, as in any Aa × Aa cross, and the field becomes uneven. So hybrid seed must be bought again every year.',
				'If a hybrid could make its seed by apomixis, every seed would be a copy of the hybrid, and it would <b>breed true</b> year after year. In 2019 researchers made hybrid rice that set some such clonal seed in the laboratory; it is not yet a farm crop.'
			],
			changes: [
				'− orange seed',
				'+ three rows: F1 hybrids, mixed offspring of saved seed, true-breeding apomictic offspring'
			],
			metrics: { devices: '-' },
			scene: { entities: rows() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Selfing reveals hidden recessive alleles: <b>inbreeding depression</b>.</li><li>Four outbreeding devices: anthers and stigma ripen at <b>different times</b>; sit in <b>different positions</b>; <b>self-incompatibility</b>; <b>unisexual flowers</b> (castor and maize stop selfing within a flower but not <b>geitonogamy</b>; dioecious papaya stops both).</li><li>Hybrid seed by hand: <b>emasculation</b>, <b>bagging</b>, chosen pollen, rebagging.</li><li><b>Apomixis</b>: seeds without fertilisation. <b>Polyembryony</b>: several embryos in one seed (citrus, mango).</li><li>Apomictic hybrids would breed true, so farmers would not need new seed each year.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next module: how DNA carries the instructions that all these cells follow.'
			},
			changes: ['~ the flower again, its anthers and stigma'],
			metrics: { devices: '4 + hybrids by hand' },
			scene: { entities: opening() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'A maize plant has separate male and female flowers. Which kind of self-pollination can it still have?',
			choices: [
				{ text: 'None at all' },
				{ text: 'Pollen moving from its tassel to its own silks (geitonogamy)', correct: true },
				{ text: 'Pollen reaching the stigma of the same flower (autogamy)' }
			],
			explain:
				'Monoecious plants stop autogamy but not geitonogamy, which is genetically like selfing.'
		},
		{
			kind: 'choice',
			question: 'Why do breeders remove the anthers from a bud before making a cross?',
			choices: [
				{ text: 'To stop the flower pollinating itself', correct: true },
				{ text: 'To let more light reach the stigma' },
				{ text: 'To collect pollen for the next season' },
				{ text: 'To make the flower produce more nectar' }
			],
			explain:
				'Emasculation removes the flower’s own pollen so only the chosen pollen can fertilise it.'
		},
		{
			kind: 'number',
			question:
				'A plant is Aa. After 3 generations of selfing, what percentage of the plants are still Aa?',
			answer: 12.5,
			tolerance: 0.1,
			unit: '%',
			explain: 'The share of heterozygotes halves each generation: 100 → 50 → 25 → 12.5%.'
		},
		{
			kind: 'choice',
			question:
				'Two seedlings grow from one mango seed. One came from nucellus cells. What is true of it?',
			choices: [
				{ text: 'It is a cross between the mother and the pollen parent' },
				{ text: 'It has only one set of chromosomes' },
				{ text: 'It is a genetic copy of the mother tree', correct: true }
			],
			explain:
				'Nucellar embryos grow from the mother’s own tissue without fertilisation, so they are clones of the mother.'
		}
	]
};

export default lesson;
