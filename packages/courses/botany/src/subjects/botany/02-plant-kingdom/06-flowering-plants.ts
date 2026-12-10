import type { Entity, Tone } from '@dfs/engine';
import { animal, flower, leaf, plant, seed } from '@dfs/kit-bio-2d';
import { card, counter, polygon, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/botany/README.md, module 02, flowering-plants.
 * Uses the bio kit's flower, plant, leaf and seed; the share bar, a mango
 * cut open, a cone scale, Wolffia and the floral diagrams (parts in threes
 * and fives) are drawn from generic shapes.
 *
 * Facts: Campbell (ch. 30): angiosperms are about 90% of living plant
 * species; ovules enclosed in an ovary that becomes the fruit. NCERT Class
 * 11 ch. 3: angiosperms range from the tiny, almost microscopic Wolffia to
 * Eucalyptus trees over 100 m; dicots have two cotyledons, monocots one.
 * Monocot/dicot contrasts (Raven; NCERT ch. 5–6): parallel / reticulate
 * venation, floral parts in threes / fours or fives, fibrous / tap roots,
 * scattered / ring of vascular bundles; “most”, not all. Wolffia fronds are
 * well under 2 mm. Banana's “trunk” is a pseudostem of leaf sheaths.
 * Angiosperm: Greek angeion, vessel + sperma, seed.
 */

type Entities = Record<string, Entity>;
type Pt = [number, number];
type Kind = 'monocot' | 'dicot';

const GREEN: Tone = 'result';
const PETAL: Tone = 'error';

function ell(cx: number, cy: number, rx: number, ry: number, n = 22): number[] {
	const out: number[] = [];
	for (let i = 0; i < n; i++) {
		const a = (i / n) * Math.PI * 2;
		out.push(cx + rx * Math.cos(a), cy + ry * Math.sin(a));
	}
	return out;
}

function lens(b: Pt, t: Pt, w: number): number[] {
	const dx = t[0] - b[0];
	const dy = t[1] - b[1];
	const len = Math.hypot(dx, dy) || 1;
	const nx = (-dy / len) * (w / 2);
	const ny = (dx / len) * (w / 2);
	const pts: number[] = [];
	for (let i = 0; i <= 8; i++) {
		const s = Math.sin((Math.PI * i) / 8);
		pts.push(b[0] + (dx * i) / 8 + nx * s, b[1] + (dy * i) / 8 + ny * s);
	}
	for (let i = 7; i >= 1; i--) {
		const s = Math.sin((Math.PI * i) / 8);
		pts.push(b[0] + (dx * i) / 8 - nx * s, b[1] + (dy * i) / 8 - ny * s);
	}
	return pts;
}

// ── Step 1: nine in ten ─────────────────────────────────────────────────────
function share(): Entities {
	const out: Entities = {
		title: text(400, 70, 'Every 10 plant species alive today', { size: 18 }),
		flL: text(355, 260, 'about 9 have flowers', { size: 18, tone: PETAL }),
		otL: text(690, 260, 'about 1 does not', { size: 16, tone: GREEN }),
		otS: text(690, 284, 'mosses, ferns, pines…', { size: 15, bold: false, tone: 'muted' }),
		q: text(400, 360, '?', { size: 40, tone: 'unknown' }),
		qL: text(400, 405, 'Why did flowers win?', { size: 18, tone: 'accent' })
	};
	for (let i = 0; i < 10; i++) {
		const x = 50 + i * 70;
		out[`sq${i}`] = rect(x, 120, 60, 100, { tone: i < 9 ? PETAL : GREEN, fill: 0.3, width: 1.6 });
		if (i < 9)
			for (let p = 0; p < 5; p++) {
				const a = (p / 5) * Math.PI * 2 - Math.PI / 2;
				out[`pt${i}_${p}`] = counter(x + 30 + 12 * Math.cos(a), 170 + 12 * Math.sin(a), {
					r: 7,
					tone: PETAL
				});
			}
		else
			out.lf = polygon(lens([x + 30, 205], [x + 30, 135], 26), {
				tone: GREEN,
				fill: 0.6,
				width: 1.3
			});
	}
	return out;
}

// ── Step 2: ovules shut away ────────────────────────────────────────────────
function enclosed(): Entities {
	return {
		f: flower(270, 205, 'insect', {
			s: 0.9,
			highlight: ['ovary', 'ovule'],
			labels: ['ovary', 'ovule', 'stigma', 'anther'],
			label: 'flower, cut in half'
		}),
		sc: polygon([560, 300, 585, 210, 630, 180, 680, 180, 725, 210, 750, 300, 655, 320], {
			tone: 'accent',
			fill: 0.3,
			width: 2
		}),
		ov0: polygon(ell(625, 275, 12, 9, 14), { tone: 'unknown', fill: 0.6, width: 1.2 }),
		ov1: polygon(ell(685, 275, 12, 9, 14), { tone: 'unknown', fill: 0.6, width: 1.2 }),
		scL: text(655, 360, 'pine scale: ovules open', { size: 16 }),
		flL: text(270, 410, 'ovules shut inside the ovary', { size: 16, tone: 'unknown' })
	};
}

// ── Step 3: ovary to fruit ──────────────────────────────────────────────────
function fruit(): Entities {
	return {
		f: flower(150, 220, 'insect', {
			s: 0.6,
			show: ['stalk', 'receptacle', 'sepal', 'carpel'],
			highlight: ['ovary'],
			label: 'ovary'
		}),
		ar: segment(250, 220, 330, 220, { arrow: 'end', width: 3, tone: 'muted' }),
		arL: text(290, 196, 'grows', { size: 15, tone: 'muted' }),
		skin: polygon(ell(440, 220, 100, 140, 32), { tone: 'given', fill: 0.25, width: 2.5 }),
		flesh: polygon(ell(440, 222, 88, 126, 32), { tone: 'given', fill: 0.35, width: 1 }),
		stone: polygon(ell(440, 225, 46, 82, 28), { tone: 'accent', fill: 0.35, width: 2 }),
		sd: polygon(ell(440, 225, 28, 58, 24), { tone: 'muted', fill: 0.3, width: 1.4 }),
		fL: text(440, 395, 'a mango cut open', { size: 16 }),
		...lab('fw', [510, 140], [565, 110], 'flesh: ovary wall'),
		...lab('sw', [455, 250], [565, 220], 'seed: from the ovule'),
		bird: animal(680, 330, 'bird', { s: 0.4, facing: 'left' })
	};
}

function lab(id: string, from: Pt, to: Pt, s: string): Entities {
	return {
		[`${id}Ln`]: segment(from[0], from[1], to[0], to[1], { width: 1.3, tone: 'muted' }),
		[`${id}L`]: text(to[0] + 6, to[1], s, { size: 16, anchor: 'start' })
	};
}

// ── Step 4: pollinators (toggle) ────────────────────────────────────────────
function pollinators(kind: 'insect' | 'wind') {
	const out: Entities = {
		f: flower(260, 215, kind, {
			s: 1,
			pollen: true,
			labels: kind === 'insect' ? ['petal', 'nectary', 'anther'] : ['anther', 'stigma']
		})
	};
	if (kind === 'insect') {
		out.bee = animal(620, 150, 'insect', { s: 0.45, facing: 'left' });
		out.n0 = text(640, 250, 'big bright petals, scent, nectar', { size: 15 });
		out.n1 = text(640, 276, 'pollen sticks to visiting insects', { size: 15 });
		out.n2 = text(640, 302, 'e.g. mustard, sunflower, mango', { size: 15, tone: 'muted' });
	} else {
		out.wind = segment(520, 150, 720, 150, { arrow: 'end', width: 3, tone: 'muted' });
		out.windL = text(620, 126, 'wind', { size: 16, tone: 'muted' });
		out.n0 = text(640, 250, 'small dull flowers, no nectar', { size: 15 });
		out.n1 = text(640, 276, 'masses of light, dry pollen', { size: 15 });
		out.n2 = text(640, 302, 'e.g. maize and many grasses', { size: 15, tone: 'muted' });
	}
	return { scene: { entities: out } };
}

// ── Step 5: size range ──────────────────────────────────────────────────────
function sizes(): Entities {
	const out: Entities = {
		lens: polygon(ell(200, 210, 120, 120, 36), { tone: 'muted', fill: 0.04, width: 2.5 }),
		// Water filling the lower part of the lens circle (below y = 230).
		water: polygon(
			Array.from({ length: 21 }, (_, i) => {
				const t = 0.168 + (i / 20) * (Math.PI - 0.336);
				return [200 + 118 * Math.cos(t), 210 + 118 * Math.sin(t)];
			}).flat(),
			{ tone: 'blue', fill: 0.15, width: 0 }
		),
		real: counter(200, 395, { r: 2, tone: GREEN }),
		realL: text(200, 370, 'real size:', { size: 15, tone: 'muted' }),
		wL: text(200, 70, 'Wolffia, enlarged', { size: 16 }),
		wS: text(200, 420, 'less than 2 mm', { size: 15, tone: 'muted' }),
		ground: segment(420, 400, 760, 400, { tone: 'accent', width: 2 }),
		trunk: polygon([585, 400, 605, 400, 598, 90, 592, 90], {
			tone: 'accent',
			fill: 0.45,
			width: 1.4
		}),
		crown: polygon(lens([595, 200], [595, 40], 110), { tone: GREEN, fill: 0.4, width: 1.5 }),
		person: counter(690, 394, { r: 6, style: 'person' }),
		personL: text(690, 372, 'person', { size: 15, tone: 'muted' }),
		eL: text(500, 250, 'Eucalyptus', { size: 16 }),
		eS: text(500, 274, 'about 100 m', { size: 15, tone: 'muted' })
	};
	[
		[160, 228, 34, 22],
		[225, 222, 40, 26],
		[190, 252, 28, 18]
	].forEach(([x, y, rx, ry], i) => {
		out[`w${i}`] = polygon(ell(x!, y!, rx!, ry!), { tone: GREEN, fill: 0.55, width: 1.5 });
	});
	return out;
}

// ── Step 6: monocot or dicot (toggle) ───────────────────────────────────────
const TRAITS: [string, string, string][] = [
	['Seed leaves', 'one', 'two'],
	['Leaf veins', 'parallel', 'net'],
	['Flower parts', 'threes', 'fours or fives'],
	['Roots', 'fibrous', 'tap root'],
	['Stem bundles', 'scattered', 'in a ring']
];

function twoGroups(kind: Kind) {
	const col = kind === 'monocot' ? 1 : 2;
	return {
		scene: {
			entities: {
				p: plant(140, 228, kind, { s: 0.7 }),
				l: leaf(355, 215, 'simple', {
					s: 0.75,
					venation: kind === 'monocot' ? 'parallel' : 'reticulate'
				}),
				t: table(440, 110, [['', 'Monocot', 'Dicot'], ...TRAITS.map((r) => [...r])], {
					colW: [120, 100, 120],
					rowH: 44,
					size: 15,
					highlightCol: col
				}),
				note: text(610, 395, 'true of most, not all', { size: 15, tone: 'muted' })
			} as Entities
		},
		metrics: { share: 'about 9 in 10', seeds: 'inside a fruit', groups: 'monocots, dicots' }
	};
}

// ── Step 7: count the parts ─────────────────────────────────────────────────
function floralDiagram(id: string, cx: number, cy: number, n: number, whorls: number): Entities {
	const out: Entities = {};
	for (let w = 0; w < whorls; w++)
		for (let i = 0; i < n; i++) {
			const a = ((i + (w ? 0.5 : 0)) / n) * Math.PI * 2 - Math.PI / 2;
			const r = w ? 46 : 70;
			out[`${id}${w}_${i}`] = polygon(
				lens(
					[cx + 10 * Math.cos(a), cy + 10 * Math.sin(a)],
					[cx + r * Math.cos(a), cy + r * Math.sin(a)],
					w ? 26 : 34
				),
				{ tone: PETAL, fill: w ? 0.45 : 0.3, width: 1.3 }
			);
		}
	out[`${id}c`] = counter(cx, cy, { r: 9, tone: 'given' });
	return out;
}

function countParts(): Entities {
	return {
		...floralDiagram('m', 210, 120, 3, 2),
		mL: text(210, 215, 'lily: 3 + 3 petals', { size: 16 }),
		...floralDiagram('d', 590, 120, 5, 1),
		dL: text(590, 215, 'hibiscus: 5 petals', { size: 16 }),
		ms: seed(210, 285, 'monocot', { s: 1 }),
		ds: seed(590, 285, 'dicot', { s: 1 }),
		msL: text(210, 395, 'maize grain: one seed leaf,', { size: 15, tone: 'muted' }),
		msL2: text(210, 418, 'food in the endosperm', { size: 15, tone: 'muted' }),
		dsL: text(590, 395, 'bean: two seed leaves', { size: 15, tone: 'muted' }),
		dsL2: text(590, 418, 'that hold its food', { size: 15, tone: 'muted' })
	};
}

// ── Step 8: sort the crops ──────────────────────────────────────────────────
const MONO = ['rice', 'maize', 'banana', 'onion'];
const DI = ['mango', 'pea', 'neem', 'sunflower'];

function sortCrops(): Entities {
	const out: Entities = {
		mH: text(220, 70, 'Monocots', { size: 20, tone: GREEN }),
		dH: text(580, 70, 'Dicots', { size: 20, tone: PETAL }),
		mid: segment(400, 50, 400, 400, { tone: 'muted', width: 1.5, dashed: true })
	};
	MONO.forEach((n, i) => {
		out[`m${i}`] = card(220, 130 + i * 70, n, { w: 200, h: 50, size: 17, tone: GREEN });
	});
	DI.forEach((n, i) => {
		out[`d${i}`] = card(580, 130 + i * 70, n, { w: 200, h: 50, size: 17, tone: PETAL });
	});
	return out;
}

// ── Step 9: why flowers won ─────────────────────────────────────────────────
function whyWon(): Entities {
	return {
		f: flower(140, 200, 'insect', { s: 0.6 }),
		bee: animal(240, 120, 'insect', { s: 0.3, facing: 'left' }),
		c0: text(160, 340, 'animals carry pollen', { size: 16 }),
		c0b: text(160, 364, 'straight to the next flower', { size: 15, bold: false }),
		ov: flower(400, 200, 'insect', {
			s: 0.6,
			show: ['carpel', 'receptacle'],
			highlight: ['ovary']
		}),
		c1: text(400, 340, 'ovules kept safe', { size: 16 }),
		c1b: text(400, 364, 'inside the ovary', { size: 15, bold: false }),
		mango: polygon(ell(640, 220, 46, 60, 24), { tone: 'given', fill: 0.4, width: 2 }),
		bird: animal(650, 120, 'bird', { s: 0.35, facing: 'left' }),
		c2: text(640, 340, 'fruits get animals', { size: 16 }),
		c2b: text(640, 364, 'to spread the seeds', { size: 15, bold: false })
	};
}

// ── Step 10: recap ──────────────────────────────────────────────────────────
function recapScene(): Entities {
	return {
		pm: plant(200, 228, 'monocot', { s: 0.75, label: 'monocot' }),
		pd: plant(560, 228, 'dicot', { s: 0.75, label: 'dicot' })
	};
}

const DONE = { share: 'about 9 in 10', seeds: 'inside a fruit', groups: 'monocots, dicots' };

const lesson: LessonInput = {
	id: 'flowering-plants',
	title: 'Flowering plants: monocots and dicots',
	summary:
		'About nine in ten plant species alive today have flowers. See what a flower and a fruit do that a pine cone cannot, and learn to tell the two big groups apart.',
	level: 'beginner',
	minutes: 10,
	version: 1,
	requires: ['gymnosperms'],
	metrics: [
		{ key: 'share', label: 'Share of plant species' },
		{ key: 'seeds', label: 'Seeds sit' },
		{ key: 'groups', label: 'Two big groups' }
	],
	goals: [
		{ text: 'Explain how angiosperm seeds differ from gymnosperm seeds', step: 3 },
		{ text: 'Compare insect- and wind-pollinated flowers', step: 4 },
		{ text: 'Tell monocots from dicots by five features', step: 6 },
		{ text: 'Sort familiar crops into monocots and dicots', step: 8 }
	],
	steps: [
		{
			short: 'Nine in ten',
			chapter: 'problem',
			title: 'Why did flowers win?',
			body: [
				'Grass, rice, mango, neem, roses, cactus, banana, lotus: all of them flower. Of every ten kinds of plant alive today, about <b>nine</b> are flowering plants.',
				'Flowering plants appeared long after mosses, ferns and conifers, and yet they now outnumber all of them put together. <b>What made flowers so successful?</b>'
			],
			changes: ['+ ten squares: nine flowering, one not', '+ a “?”'],
			metrics: { share: 'about 9 in 10', seeds: '?', groups: '?' },
			scene: { entities: share() }
		},
		{
			short: 'Ovules shut away',
			chapter: 'explore',
			title: 'The ovules are locked inside',
			body: [
				'Cut a flower down the middle. At its centre is the <b>carpel</b>, and at the base of the carpel is a swollen chamber, the <b>ovary</b>. The <b>ovules</b>, which hold the eggs, sit inside it.',
				'In a pine the ovules lie open on a cone scale. In a flowering plant they are shut away. Pollen lands on the sticky <b>stigma</b> on top, and a pollen tube grows down to the ovules.'
			],
			changes: [
				'− the squares',
				'+ a flower cut in half, ovary highlighted',
				'+ a pine scale for comparison'
			],
			metrics: { share: 'about 9 in 10', seeds: '?', groups: '?' },
			scene: { entities: enclosed() }
		},
		{
			short: 'Ovary to fruit',
			chapter: 'explore',
			title: 'The ovary becomes a fruit',
			body: [
				'After fertilisation, each ovule becomes a <b>seed</b>, and the ovary around it grows into a <b>fruit</b>. A mango’s flesh grew from the ovary wall; the hard stone holds the seed.',
				'So the seeds of flowering plants are always enclosed. That is what their name means: <b>angiosperm</b>, from Greek <i>angeion</i>, a vessel, and <i>sperma</i>, seed.'
			],
			callout: {
				kind: 'insight',
				text: 'Sweet, coloured fruits are eaten by birds, bats, monkeys and people, who carry the seeds away and drop them far from the parent plant.'
			},
			changes: ['− the cut flower and pine scale', '+ an ovary growing into a mango', '+ a bird'],
			metrics: { share: 'about 9 in 10', seeds: 'inside a fruit', groups: '?' },
			scene: { entities: fruit() }
		},
		{
			short: 'Hiring animals',
			chapter: 'explore',
			title: 'Flowers that hire animals, flowers that use wind',
			body: [
				'Switch between the two flowers. Many flowers attract insects, birds or bats with bright petals, scent and sweet <b>nectar</b>. A visiting bee gets dusted with pollen and carries it to the next flower of the same kind.',
				'This delivers pollen far more precisely than the wind. Yet many grasses, such as maize, are <b>wind-pollinated</b>: their flowers are small and dull, but make huge amounts of light pollen. (Rice and wheat have the same small grass flowers but mostly pollinate themselves.)'
			],
			changes: ['− mango and bird', '+ a flower with a switch: insect or wind'],
			metrics: { share: 'about 9 in 10', seeds: 'inside a fruit', groups: '?' },
			interact: {
				kind: 'toggle',
				key: 'kind',
				label: 'Pollinated by',
				value: 'insect',
				options: [
					{ value: 'insect', label: 'Insects' },
					{ value: 'wind', label: 'Wind' }
				]
			},
			scene: pollinators('insect').scene,
			live: (v) => pollinators(String(v.kind) === 'wind' ? 'wind' : 'insect')
		},
		{
			short: 'Tiny to towering',
			chapter: 'explore',
			title: 'From a speck to a giant',
			body: [
				'Flowering plants come in every size. The smallest is <i>Wolffia</i>, a floating water plant less than 2 mm across: a green speck you might mistake for a crumb. It can flower, but its flowers are almost too small to see.',
				'At the other end are mountain ash trees, a kind of <i>Eucalyptus</i> in Australia, which grow to about 100 m. Most flowering plants lie between: herbs, shrubs, climbers and trees.'
			],
			changes: ['− the flower', '+ Wolffia under a lens', '+ a Eucalyptus tree next to a person'],
			metrics: { share: 'about 9 in 10', seeds: 'inside a fruit', groups: '?' },
			scene: { entities: sizes() }
		},
		{
			short: 'Two big groups',
			chapter: 'explore',
			title: 'Monocots and dicots',
			body: [
				'Flowering plants fall into two big groups. Switch between them. <b>Monocots</b> such as grasses have one seed leaf, long leaves with <b>parallel veins</b> and a tuft of <b>fibrous roots</b>.',
				'<b>Dicots</b> such as beans have two seed leaves, leaves with a <b>net of veins</b> and usually a main <b>tap root</b>. Their flower parts usually come in fours or fives, a monocot’s in threes.'
			],
			callout: {
				kind: 'concept',
				text: 'A seed leaf is called a <b>cotyledon</b>. Monocot = one cotyledon, dicot = two. Modern botanists split the dicots into true dicots (eudicots) and a few older groups such as water lilies; Indian boards and NEET still use monocot and dicot.'
			},
			changes: [
				'− Wolffia and tree',
				'+ a whole plant and a leaf with a switch',
				'+ a table of five differences'
			],
			metrics: DONE,
			interact: {
				kind: 'toggle',
				key: 'kind',
				label: 'Group',
				value: 'monocot',
				options: [
					{ value: 'monocot', label: 'Monocot' },
					{ value: 'dicot', label: 'Dicot' }
				]
			},
			scene: twoGroups('monocot').scene,
			live: (v) => twoGroups(String(v.kind) === 'dicot' ? 'dicot' : 'monocot')
		},
		{
			short: 'Count the parts',
			chapter: 'technique',
			title: 'Count petals, count seed leaves',
			body: [
				'Two quick checks. Count the petals: a lily has six petal-like parts in two rings of three, while a hibiscus has five petals. Then soak a seed and open it.',
				'A maize grain has one cotyledon pressed against a large food store, the <b>endosperm</b>. A bean splits into two fat cotyledons that hold its food.'
			],
			changes: [
				'− plant, leaf and table',
				'+ a lily and a hibiscus seen from above',
				'+ a maize grain and a bean cut open'
			],
			metrics: DONE,
			scene: { entities: countParts() }
		},
		{
			short: 'Sort the crops',
			chapter: 'technique',
			title: 'Sort your kitchen',
			body: [
				'Rice, maize, wheat, sugarcane, banana and onion are monocots: look at their long, parallel-veined leaves. Mango, pea, neem, sunflower, potato and tomato are dicots, with net-veined leaves.',
				'Most of the world’s grain harvest comes from just three monocots: rice, wheat and maize.'
			],
			callout: {
				kind: 'warn',
				text: 'A banana plant is not a tree. It has no wood: its “trunk” is a false stem made of leaf bases rolled tightly together.'
			},
			changes: ['− seeds and flowers', '+ crops sorted into monocots and dicots'],
			metrics: DONE,
			scene: { entities: sortCrops() }
		},
		{
			short: 'Why they won',
			chapter: 'insight',
			title: 'Back to the question',
			body: [
				'Botanists think several things together explain the success of flowering plants. Flowers recruit animals that carry pollen straight to the next flower of the same kind. Ovules sit safely inside an ovary.',
				'Fruits recruit animals again, this time to spread the seeds. And many flowering plants grow from seed to seed in a single season, so they can spread and change quickly.'
			],
			changes: ['− the crops', '+ a flower and bee, an ovary, a fruit and bird'],
			metrics: DONE,
			scene: { entities: whyWon() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Angiosperms</b> (flowering plants) are about 9 in 10 plant species alive today.</li><li>Their <b>ovules</b> are enclosed in an <b>ovary</b>; after fertilisation the ovules become seeds and the ovary becomes the <b>fruit</b>.</li><li>Flowers are pollinated by animals (petals, scent, nectar) or by wind (small dull flowers, much light pollen).</li><li>Sizes range from <i>Wolffia</i>, the smallest, to <i>Eucalyptus</i> about 100 m tall.</li><li><b>Monocots</b>: one cotyledon and usually parallel veins, parts in threes, fibrous roots. <b>Dicots</b>: two cotyledons and usually net veins, parts in fours or fives, a tap root.</li></ul>'
			],
			callout: { kind: 'next', text: 'Next: fungi and lichens, which are not plants at all.' },
			changes: ['− the four pictures', '+ a monocot and a dicot side by side'],
			metrics: DONE,
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'What is the main difference between a pine seed and a mango seed?',
			choices: [
				{ text: 'The pine seed has no embryo' },
				{ text: 'The mango seed formed inside an ovary, which became a fruit', correct: true },
				{ text: 'The mango seed formed without pollination' },
				{ text: 'The pine seed is made by a flower' }
			],
			explain:
				'Both seeds hold an embryo; only in angiosperms is the ovule enclosed in an ovary that becomes the fruit.'
		},
		{
			kind: 'choice',
			question:
				'A plant has leaves with parallel veins and flower parts in threes. It is most likely…',
			choices: [
				{ text: 'a dicot' },
				{ text: 'a gymnosperm' },
				{ text: 'a monocot', correct: true },
				{ text: 'a fern' }
			],
			explain: 'Parallel veins and flower parts in threes are typical monocot features.'
		},
		{
			kind: 'choice',
			question: 'Maize is pollinated by the wind. What would you expect its male flowers to have?',
			choices: [
				{ text: 'Masses of light pollen, and no showy petals', correct: true },
				{ text: 'Big bright petals and sweet nectar' },
				{ text: 'A strong scent to attract bees' }
			],
			explain:
				'Wind-pollinated flowers need no advertising; they make huge amounts of light, dry pollen instead.'
		},
		{
			kind: 'choice',
			question: 'Which of these is a dicot?',
			choices: [
				{ text: 'Rice' },
				{ text: 'Onion' },
				{ text: 'Banana' },
				{ text: 'Neem', correct: true }
			],
			explain: 'Neem has net-veined leaves and two cotyledons; rice, onion and banana are monocots.'
		}
	]
};

export default lesson;
