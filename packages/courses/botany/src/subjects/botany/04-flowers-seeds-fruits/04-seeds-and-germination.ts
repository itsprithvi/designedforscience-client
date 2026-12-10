import type { Entity } from '@dfs/engine';
import { seed } from '@dfs/kit-bio-2d';
import { circle, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/botany/README.md, module 04, seeds-and-germination.
 * Facts (NCERT Class 11 "Morphology of Flowering Plants", Class 12
 * "Sexual Reproduction in Flowering Plants"; Raven): a dicot seed has a seed
 * coat (testa), hilum (scar where it was attached), micropyle, and an embryo
 * of radicle, plumule and two cotyledons that store the food in bean, gram
 * and pea. A maize grain is a fruit whose wall is fused to the seed coat;
 * food is in the endosperm; one cotyledon (scutellum). Dry seeds are alive
 * with very low metabolism (dormancy). Germination needs water, oxygen and a
 * suitable temperature; some seeds (e.g. some lettuce) also need light.
 * Water uptake (imbibition) swells the seed and activates enzymes such as
 * amylase, which turns starch into sugar. The radicle emerges first.
 * Hypogeal (cotyledons stay below ground): pea, gram (chana), maize. Epigeal
 * (cotyledons lifted above ground): bean, castor, gourds. A date palm seed
 * about 2,000 years old, from Masada (Israel), germinated in 2005 (Sallon et
 * al., Science 2008).
 *
 * Built from generic shapes: the jar and bowl of chana (steps 1, 10), the
 * four test tubes (step 6), the bean seedling (step 9).
 */

type Entities = Record<string, Entity>;

function ell(cx: number, cy: number, rx: number, ry: number, n = 16): number[] {
	const out: number[] = [];
	for (let i = 0; i < n; i++) {
		const a = (i / n) * Math.PI * 2;
		out.push(Math.round(cx + Math.cos(a) * rx), Math.round(cy + Math.sin(a) * ry));
	}
	return out;
}

/** A pointed leaf from (x0, y0) to (x1, y1). */
function blade(x0: number, y0: number, x1: number, y1: number, w: number): number[] {
	const dx = x1 - x0;
	const dy = y1 - y0;
	const len = Math.hypot(dx, dy);
	const nx = -dy / len;
	const ny = dx / len;
	const side: number[][] = [];
	for (let i = 0; i <= 8; i++) {
		const t = i / 8;
		side.push([x0 + dx * t, y0 + dy * t, w * Math.sin(Math.PI * t) * (1 - 0.3 * t)]);
	}
	const pts: number[] = [];
	for (const [x, y, h] of side) pts.push(Math.round(x! + nx * h!), Math.round(y! + ny * h!));
	for (const [x, y, h] of [...side].reverse())
		pts.push(Math.round(x! - nx * h!), Math.round(y! - ny * h!));
	return pts;
}

// ── Steps 1 and 10: a jar of dry chana and a bowl of sprouts ────────────────
function jarAndBowl(answer: boolean): Entities {
	const out: Entities = {
		jar: polygon([140, 120, 140, 370, 300, 370, 300, 120], {
			tone: 'muted',
			width: 2.5,
			open: true
		}),
		lid: rect(130, 104, 180, 16, { tone: 'muted', fill: 0.4, width: 2 }),
		bowl: polygon([470, 270, 490, 340, 540, 370, 640, 370, 690, 340, 710, 270], {
			tone: 'blue',
			width: 2.5,
			open: true
		}),
		water: polygon([480, 300, 700, 300, 690, 340, 640, 368, 540, 368, 490, 340], {
			tone: 'blue',
			fill: 0.15,
			width: 0
		}),
		jarT: text(
			220,
			405,
			answer ? 'dry: no water, so no germination' : 'dry chana: unchanged for years',
			{ size: 16 }
		),
		bowlT: text(
			590,
			405,
			answer ? 'water + air + warmth: sprouts' : 'soaked chana: sprouting in a day',
			{ size: 16 }
		)
	};
	for (let r = 0; r < 4; r++)
		for (let c = 0; c < 6; c++)
			out[`d${r}${c}`] = circle(158 + 22 * c + (r % 2) * 10, 355 - 22 * r, 10, {
				tone: 'given',
				filled: true
			});
	const sprouts: [number, number, number][] = [
		[520, 300, 30],
		[560, 292, -20],
		[600, 302, 40],
		[640, 290, -35],
		[675, 298, 15],
		[540, 320, -10],
		[620, 322, 25]
	];
	sprouts.forEach(([x, y, deg], i) => {
		out[`s${i}`] = circle(x, y, 12, { tone: 'given', filled: true });
		const a = ((90 + deg) * Math.PI) / 180;
		out[`r${i}`] = segment(x, y - 12, x + 30 * Math.cos(a), y - 12 - 30 * Math.sin(a), {
			tone: 'muted',
			width: 3
		});
	});
	if (!answer) out.q = text(400, 240, '?', { size: 48, tone: 'unknown' });
	return out;
}

// ── Steps 2-4: the seed itself ──────────────────────────────────────────────
function outside(): Entities {
	return {
		g: seed(400, 170, 'dicot', {
			s: 1.2,
			show: ['testa', 'hilum', 'micropyle'],
			labels: true,
			label: 'a gram (chana) seed, cut in half'
		})
	};
}

function inside(): Entities {
	return {
		g: seed(400, 170, 'dicot', {
			s: 1.2,
			labels: ['cotyledon', 'plumule', 'radicle', 'testa'],
			highlight: ['cotyledon', 'plumule', 'radicle'],
			names: { cotyledon: 'cotyledon (food)' },
			label: 'embryo: radicle + plumule + cotyledons'
		})
	};
}

function twoSeeds(kind: 'dicot' | 'monocot') {
	return {
		scene: {
			entities: {
				g: seed(400, 170, kind, {
					s: 1.2,
					labels: true,
					names: {
						cotyledon: 'cotyledon (food)',
						testa: kind === 'dicot' ? 'seed coat (testa)' : 'fruit wall + coat',
						endosperm: 'endosperm (food)'
					},
					label:
						kind === 'dicot'
							? 'gram or bean: two cotyledons hold the food'
							: 'maize grain: endosperm holds the food'
				})
			}
		}
	};
}

// ── Step 5: alive but asleep ────────────────────────────────────────────────
function asleep(): Entities {
	return {
		g: seed(200, 170, 'dicot', { s: 1, label: 'a dry seed: alive, working very slowly' }),
		info: panel(
			420,
			90,
			350,
			[
				'Found at Masada, Israel',
				'About 2,000 years old',
				'Planted in 2005',
				'It germinated and grew'
			],
			{
				title: 'An ancient date palm seed',
				size: 16,
				lineH: 32
			}
		)
	};
}

// ── Step 6: four tubes ──────────────────────────────────────────────────────
function testTube(x: number, top: number, w: number, h: number): number[] {
	const pts = [x - w / 2, top];
	for (let i = 0; i <= 8; i++) {
		const a = Math.PI - (Math.PI * i) / 8;
		pts.push(
			Math.round(x + (w / 2) * Math.cos(a)),
			Math.round(top + h - w / 2 + (w / 2) * Math.sin(a))
		);
	}
	pts.push(x + w / 2, top);
	return pts;
}

const TUBES = [
	{ name: 'A', set: 'dry cotton', lack: 'no water', ok: false },
	{ name: 'B', set: 'damp cotton, warm', lack: 'has all three', ok: true },
	{ name: 'C', set: 'under boiled water + oil', lack: 'no oxygen', ok: false },
	{ name: 'D', set: 'damp cotton, fridge', lack: 'too cold', ok: false }
];

function fourTubes(): Entities {
	const out: Entities = {};
	TUBES.forEach((t, i) => {
		const x = 130 + 180 * i;
		out[`tube${i}`] = polygon(testTube(x, 90, 56, 200), { tone: 'muted', width: 2.5, open: true });
		out[`name${i}`] = text(x, 70, t.name, { size: 20 });
		if (i === 0 || i === 1 || i === 3)
			out[`cot${i}`] = rect(x - 24, 230, 48, 46, {
				tone: i === 0 ? 'muted' : 'blue',
				fill: 0.2,
				width: 1
			});
		if (i === 2) {
			out.cwater = rect(x - 26, 160, 52, 120, { tone: 'blue', fill: 0.2, width: 0 });
			out.oil = rect(x - 26, 150, 52, 12, { tone: 'given', fill: 0.6, width: 0 });
		}
		const sy = i === 2 ? 266 : 222;
		out[`seed${i}`] = circle(x, sy, 11, { tone: 'given', filled: true });
		if (t.ok) {
			out.shoot = segment(x, sy - 11, x + 4, sy - 70, { tone: 'result', width: 4 });
			out.root = segment(x, sy + 11, x - 3, sy + 50, { tone: 'muted', width: 3 });
		}
		out[`set${i}`] = text(x, 320, t.set, { size: 14, bold: false });
		out[`lack${i}`] = text(x, 346, t.lack, { size: 15, tone: t.ok ? 'result' : 'error' });
		out[`res${i}`] = text(x, 378, t.ok ? 'germinates' : 'no germination', {
			size: 16,
			tone: t.ok ? 'result' : 'muted'
		});
	});
	out.warm = text(400, 418, 'A, B and C are kept warm; D is in a fridge', {
		size: 15,
		bold: false
	});
	return out;
}

// ── Step 7: water wakes it up ───────────────────────────────────────────────
function wakeUp(): Entities {
	return {
		g: seed(300, 200, 'dicot', {
			stage: 1,
			labels: ['radicle', 'micropyle'],
			names: { radicle: 'radicle' }
		}),
		w1: segment(200, 320, 270, 268, { tone: 'blue', width: 3, arrow: 'end' }),
		w2: segment(220, 360, 280, 290, { tone: 'blue', width: 3, arrow: 'end' }),
		wT: text(200, 390, 'water in', { size: 15, tone: 'blue' }),
		info: panel(
			520,
			100,
			250,
			[
				'Water soaks in; seed swells',
				'Seed coat splits',
				'Enzymes start work',
				'Amylase: starch → sugar',
				'Sugar feeds the embryo'
			],
			{
				title: 'Waking up',
				size: 15,
				lineH: 30,
				highlight: 3
			}
		)
	};
}

// ── Step 8: the seedling grows ──────────────────────────────────────────────
function seedling(stage: number) {
	const st = Math.max(0, Math.min(3, stage));
	return {
		scene: {
			entities: {
				g: seed(400, 228, 'dicot', {
					stage: st,
					labels:
						st < 0.1 ? ['radicle', 'plumule'] : ['radicle', 'shoot', 'leaves', 'cotyledon', 'soil']
				})
			}
		},
		metrics: { food: st < 0.5 ? 'full' : st < 2 ? 'being used' : 'mostly used' }
	};
}

// ── Step 9: bean (epigeal) and pea (hypogeal) ───────────────────────────────
function bean(): Entities {
	const sx = 400;
	const soil = 300;
	return {
		soil: rect(230, soil, 340, 120, { tone: 'accent', fill: 0.09, width: 0 }),
		surface: segment(230, soil, 570, soil, { tone: 'accent', width: 2.4 }),
		stem: segment(sx, 410, sx, 150, { tone: 'result', width: 5 }),
		cotL: polygon(ell(sx - 30, 190, 28, 14), { tone: 'given', fill: 0.45, width: 2 }),
		cotR: polygon(ell(sx + 30, 190, 28, 14), { tone: 'given', fill: 0.45, width: 2 }),
		leafL: polygon(blade(sx, 150, sx - 80, 90, 18), { tone: 'result', fill: 0.35, width: 1.8 }),
		leafR: polygon(blade(sx, 150, sx + 80, 90, 18), { tone: 'result', fill: 0.35, width: 1.8 }),
		root1: segment(sx, 410, sx - 30, 425, { tone: 'muted', width: 2 }),
		root2: segment(sx, 380, sx + 34, 400, { tone: 'muted', width: 2 }),
		cotLine: segment(sx + 58, 190, 576, 190, { tone: 'muted', width: 1.2 }),
		cotT: text(584, 190, 'cotyledons above ground', { size: 15, anchor: 'start' }),
		soilT: text(584, 300, 'soil surface', { size: 15, anchor: 'start' }),
		soilL: segment(570, 300, 576, 300, { tone: 'muted', width: 1.2 }),
		cap: text(40, 60, 'bean: epigeal', { size: 18, tone: 'accent', anchor: 'start' })
	};
}

function pea(): Entities {
	return {
		g: seed(400, 228, 'dicot', {
			stage: 3,
			labels: ['cotyledon', 'soil', 'shoot'],
			names: { cotyledon: 'cotyledons (below)' }
		}),
		cap: text(40, 60, 'pea, gram, maize: hypogeal', { size: 18, tone: 'accent', anchor: 'start' })
	};
}

function twoWays(which: 'bean' | 'pea') {
	return { scene: { entities: which === 'bean' ? bean() : pea() } };
}

const lesson: LessonInput = {
	id: 'seeds-and-germination',
	title: 'Inside a seed, and how it wakes up',
	summary:
		'Soaked chana sprout in a day, yet dry chana can sit in a jar for years. Open a seed to see the baby plant and its packed lunch, and find out exactly what switches it on.',
	level: 'beginner',
	minutes: 9,
	version: 1,
	requires: ['fertilisation-in-flowers'],
	metrics: [
		{ key: 'water', label: 'Water' },
		{ key: 'oxygen', label: 'Oxygen' },
		{ key: 'warmth', label: 'Warmth' },
		{ key: 'food', label: 'Food store' }
	],
	goals: [
		{ text: 'Name the parts of a seed and the embryo', step: 3 },
		{ text: 'Compare a bean seed with a maize grain', step: 4 },
		{ text: 'List what a seed needs to germinate, and show it by experiment', step: 6 },
		{ text: 'Tell epigeal from hypogeal germination', step: 9 }
	],
	steps: [
		{
			short: 'Dry and soaked',
			chapter: 'problem',
			title: 'What switches a seed on?',
			body: [
				'Soak a handful of chana (chickpeas) overnight, drain them, and in a day or two tiny white tails poke out. Leave the same chana dry in a jar and they can stay unchanged for years.',
				'Same seeds, same kitchen. <b>What switches a seed on?</b>'
			],
			changes: ['+ a jar of dry chana', '+ a bowl of sprouting chana', '+ a “?”'],
			metrics: { water: '?', oxygen: '?', warmth: '?', food: 'full' },
			scene: { entities: jarAndBowl(false) }
		},
		{
			short: 'Outside a seed',
			chapter: 'explore',
			title: 'The outside of a seed',
			body: [
				'A seed is wrapped in a tough <b>seed coat</b> (the <b>testa</b>). It keeps the inside from drying out and from damage.',
				'Look closely at a chana or a bean and you find a small scar, the <b>hilum</b>, where the seed was attached to the pod. Next to it is a tiny hole, the <b>micropyle</b>, the same gap the pollen tube once entered.'
			],
			changes: ['− jar and bowl', '+ a seed’s outline: seed coat, hilum, micropyle'],
			scene: { entities: outside() }
		},
		{
			short: 'Inside a seed',
			chapter: 'explore',
			title: 'A baby plant with a packed lunch',
			body: [
				'Peel off the coat of a soaked chana and it splits into two thick halves. These are the <b>cotyledons</b>, the seed leaves. In gram, pea and bean they are full of stored food, mostly starch and protein.',
				'Tucked between them is a tiny plant: a <b>radicle</b> (the first root) and a <b>plumule</b> (the first shoot). Radicle, plumule and cotyledons together are the <b>embryo</b>, which grew from the zygote.'
			],
			changes: ['+ inside: two cotyledons, radicle, plumule', '~ the embryo highlighted'],
			scene: { entities: inside() }
		},
		{
			short: 'Bean and maize',
			chapter: 'explore',
			title: 'Two ways to pack the food',
			body: [
				'Gram and bean are <b>dicots</b>: two cotyledons, which hold the food. A maize grain is a <b>monocot</b>: it has one cotyledon, and most of its food is in a separate store, the <b>endosperm</b>.',
				'Strictly, a maize grain is a whole fruit: its thin fruit wall is fused to the seed coat. Switch between the two.'
			],
			changes: ['+ switch: dicot seed or maize grain', '~ labels for each'],
			interact: {
				kind: 'toggle',
				key: 'seed',
				label: 'Seed',
				value: 'dicot',
				options: [
					{ value: 'dicot', label: 'Gram / bean' },
					{ value: 'monocot', label: 'Maize grain' }
				]
			},
			scene: twoSeeds('dicot').scene,
			live: (v) => twoSeeds(String(v.seed) === 'monocot' ? 'monocot' : 'dicot')
		},
		{
			short: 'Alive but asleep',
			chapter: 'insight',
			title: 'A dry seed is alive',
			body: [
				'A dry seed holds very little water. Its cells are alive, but they work extremely slowly, using almost no food. This resting state is called <b>dormancy</b>, and it lets a seed wait for good conditions.',
				'Some seeds wait a very long time. A date palm seed about 2,000 years old, found at Masada in Israel, was planted in 2005 and grew into a young palm.'
			],
			callout: {
				kind: 'warn',
				text: 'Dry seeds are not dead until watered. A dead seed never germinates however much you water it. Dry seeds are alive, but their cells slowly build up damage, which is why very old seed often fails.'
			},
			changes: ['~ a dry seed', '+ panel: the 2,000-year-old date palm seed'],
			scene: { entities: asleep() }
		},
		{
			short: 'Four tubes',
			chapter: 'prove',
			title: 'How do we know what a seed needs?',
			body: [
				'Set up four tubes of seeds, each missing one thing. A: dry cotton. B: damp cotton in a warm room. C: seeds under water that was boiled (to drive out the air) and cooled, with a layer of oil on top to keep air out. D: damp cotton in a fridge.',
				'After a few days only B has germinated. A seed needs <b>water</b>, <b>oxygen</b> and <b>warmth</b>. Some seeds, such as some lettuces, also need light.'
			],
			callout: {
				kind: 'tip',
				text: 'A fair test changes one thing at a time. Each tube lacks a single condition, so the result points to that condition.'
			},
			changes: ['− seed', '+ four test tubes: A, B, C, D', '+ results under each'],
			metrics: { water: 'needed', oxygen: 'needed', warmth: 'needed' },
			scene: { entities: fourTubes() }
		},
		{
			short: 'Water wakes it',
			chapter: 'explore',
			title: 'Water wakes the seed',
			body: [
				'A dry seed soaks up water, often through the micropyle first, and swells until the coat splits. Water switches on the seed’s <b>enzymes</b>, proteins that speed up chemical changes.',
				'One of them, <b>amylase</b>, turns stored starch into sugar. The embryo uses the sugar, with oxygen, for energy and building material. The <b>radicle</b> comes out first and anchors the seed.'
			],
			changes: [
				'− tubes',
				'+ a swollen seed with its radicle out',
				'+ water arrows',
				'+ panel: waking up'
			],
			scene: { entities: wakeUp() }
		},
		{
			short: 'A seedling grows',
			chapter: 'explore',
			title: 'From seed to seedling',
			body: [
				'The root grows down and grows root hairs. The shoot grows up, bent over in a hook that protects its tip as it pushes through the soil, then straightens in the light and opens its first leaves.',
				'All this time the cotyledons empty as their food is used. Once the leaves make food from light, the seedling can feed itself. Drag the slider to grow it.'
			],
			changes: [
				'~ the seed grows into a seedling',
				'+ slider: growth stage',
				'+ the food store shrinks'
			],
			metrics: seedling(3).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'stage', label: 'Growth', min: 0, max: 3, step: 0.5, value: 3 }]
			},
			scene: seedling(3).scene,
			live: (v) => seedling(Number(v.stage))
		},
		{
			short: 'Up or stay down',
			chapter: 'explore',
			title: 'Cotyledons up, or cotyledons down',
			body: [
				'In a bean (French or kidney bean), the stem just below the cotyledons stretches and lifts them out of the soil, where they turn green. This is <b>epigeal</b> germination (<i>epi</i> = above, <i>geo</i> = earth). Castor and gourds do it too.',
				'In pea, gram and maize, only the stem above the cotyledons stretches, so the cotyledons stay underground. This is <b>hypogeal</b> germination (<i>hypo</i> = below). Switch between them.'
			],
			changes: ['+ switch: bean (epigeal) or pea (hypogeal)'],
			interact: {
				kind: 'toggle',
				key: 'kind',
				label: 'Seedling',
				value: 'bean',
				options: [
					{ value: 'bean', label: 'Bean' },
					{ value: 'pea', label: 'Pea / gram' }
				]
			},
			scene: twoWays('bean').scene,
			live: (v) => twoWays(String(v.kind) === 'pea' ? 'pea' : 'bean')
		},
		{
			short: 'The answer',
			chapter: 'insight',
			title: 'Why the jar of chana stays asleep',
			body: [
				'Back to the kitchen. The chana in the jar have air and warmth, but no water, so their enzymes stay almost idle and nothing happens.',
				'Soaked chana take in water, their enzymes start turning stored food into sugar, and with oxygen and warmth the radicle pushes out within a day or two.'
			],
			changes: ['~ jar and bowl, now explained'],
			metrics: { water: 'needed', oxygen: 'needed', warmth: 'needed', food: 'being used' },
			scene: { entities: jarAndBowl(true) }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A seed has a <b>seed coat (testa)</b>, a <b>hilum</b> and a <b>micropyle</b>.</li><li>The <b>embryo</b> is a <b>radicle</b>, a <b>plumule</b> and one or two <b>cotyledons</b>. Food is in the cotyledons (bean, gram) or the <b>endosperm</b> (maize).</li><li>Dry seeds are alive but <b>dormant</b>.</li><li><b>Germination</b> needs <b>water, oxygen and warmth</b> (and light for some seeds). Water wakes enzymes such as <b>amylase</b>: starch → sugar.</li><li><b>Epigeal</b>: cotyledons above ground (bean). <b>Hypogeal</b>: they stay below (pea, gram, maize).</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: the ovary around the seeds becomes a fruit. Why is a tomato a fruit, and a strawberry not quite?'
			},
			changes: ['~ the full seedling'],
			metrics: { water: 'needed', oxygen: 'needed', warmth: 'needed', food: 'mostly used' },
			scene: seedling(3).scene
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'Seeds sown in waterlogged, flooded soil often rot instead of germinating. What are they most likely short of?',
			choices: [
				{ text: 'Water' },
				{ text: 'Oxygen', correct: true },
				{ text: 'Light' },
				{ text: 'Minerals' }
			],
			explain:
				'Water fills the air spaces in flooded soil, so the seeds cannot get the oxygen they need.'
		},
		{
			kind: 'choice',
			question: 'In a maize grain, where is most of the stored food?',
			choices: [
				{ text: 'In two thick cotyledons' },
				{ text: 'In the plumule' },
				{ text: 'In the endosperm', correct: true }
			],
			explain:
				'Maize is a monocot; its food is stored in the endosperm, not in its single cotyledon.'
		},
		{
			kind: 'choice',
			question:
				'You sow bean seeds and a few days later see two thick, rounded leaves pushing up out of the soil. What are they?',
			choices: [
				{ text: 'The cotyledons, lifted up in epigeal germination', correct: true },
				{ text: 'The first true leaves, which are always thick' },
				{ text: 'The radicle, which grows up first' },
				{ text: 'The seed coat, split in two' }
			],
			explain: 'In a bean the stem below the cotyledons stretches and carries them above ground.'
		},
		{
			kind: 'choice',
			question: 'Which part of the embryo usually comes out of the seed first?',
			choices: [
				{ text: 'The plumule' },
				{ text: 'The radicle', correct: true },
				{ text: 'The first leaves' }
			],
			explain: 'The radicle, the first root, emerges first and anchors the seed and takes in water.'
		}
	]
};

export default lesson;
