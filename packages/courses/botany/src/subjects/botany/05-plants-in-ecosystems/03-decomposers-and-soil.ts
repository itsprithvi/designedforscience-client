import type { Entity } from '@dfs/engine';
import { animal, microbe } from '@dfs/kit-bio-2d';
import {
	axes,
	circle,
	panel,
	plot,
	polygon,
	rect,
	segment,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/botany/README.md, module 05, decomposers-and-soil.
 * Facts (NCERT Class 12 "Ecosystem", 14.3 Decomposition; Campbell):
 * detritus (dead leaves, bark, flowers, dead animals, faeces) is broken
 * down in steps: fragmentation by detritivores (e.g. earthworms) into small
 * pieces; leaching of water-soluble inorganic nutrients down into the soil,
 * where some are precipitated as unavailable salts; catabolism by bacterial
 * and fungal enzymes into simpler inorganic substances; humification
 * (dark, amorphous humus, very resistant to microbes, a reservoir of
 * nutrients); mineralisation (humus slowly broken down, releasing inorganic
 * nutrients). Decomposition is fast when warm and moist and when detritus is
 * rich in nitrogen and soluble sugars; slow when cold, dry or waterlogged
 * (no oxygen) and when rich in lignin and chitin. Litter bags (mesh bags of
 * weighed leaves, recovered and reweighed over time) are the standard
 * field method. Soil: mineral particles, organic matter, water, air and
 * organisms; the "roughly 45 / 5 / 25 / 25 %" split is the usual textbook
 * picture of a good loam, and it varies a lot.
 *
 * Trees, falling leaves, soil layers, the compost bin and the soil bar are
 * built from generic shapes; the litter-bag curves are illustrative shapes,
 * not data.
 */

type Entities = Record<string, Entity>;

/** A small leaf shape centred on (x, y), turned by `a` degrees. */
function leafBit(
	id: string,
	x: number,
	y: number,
	size: number,
	a: number,
	tone: 'result' | 'given' | 'accent' = 'given'
): Entities {
	const r = (Math.PI / 180) * a;
	const pts = [
		[0, -size],
		[size * 0.45, 0],
		[0, size],
		[-size * 0.45, 0]
	].flatMap(([px, py]) => [
		Math.round(x + px! * Math.cos(r) - py! * Math.sin(r)),
		Math.round(y + px! * Math.sin(r) + py! * Math.cos(r))
	]);
	return { [id]: polygon(pts, { tone, fill: 0.5, width: 1.5 }) };
}

/** Ground cross-section: litter on top, topsoil, subsoil. */
function ground(litter: number, humus = false): Entities {
	return {
		gLitter: rect(20, 220 - litter, 760, litter, { tone: 'given', fill: 0.35, width: 1.5 }),
		gTop: rect(20, 220, 760, 100, { tone: 'accent', fill: humus ? 0.4 : 0.18, width: 1.5 }),
		gSub: rect(20, 320, 760, 100, { tone: 'muted', fill: 0.15, width: 1.5 })
	};
}

// ── Step 1: the forest floor ────────────────────────────────────────────────
function floor(answer = false): Entities {
	const out: Entities = {
		...ground(8),
		trunk: rect(140, 70, 24, 142, { tone: 'accent', fill: 0.4, width: 2 }),
		crown: circle(152, 70, 50, { tone: 'result', filled: true }),
		lT: text(720, 205, 'leaf litter', { size: 15, anchor: 'end', tone: 'given' }),
		tT: text(720, 270, 'topsoil', { size: 15, anchor: 'end' }),
		sT: text(720, 370, 'subsoil', { size: 15, anchor: 'end' })
	};
	[
		[240, 90, 30],
		[300, 140, -40],
		[360, 60, 70],
		[420, 120, 10],
		[270, 190, 80]
	].forEach(([x, y, a], i) => Object.assign(out, leafBit(`fall${i}`, x!, y!, 14, a!)));
	if (!answer) out.q = text(560, 110, 'Where do the leaves go?', { size: 22, tone: 'unknown' });
	else {
		out.loop1 = segment(330, 205, 330, 280, { tone: 'accent', width: 3, arrow: 'end' });
		out.loop1T = text(345, 260, 'rotted into humus and minerals', {
			size: 16,
			anchor: 'start',
			tone: 'accent'
		});
		out.loop2 = segment(170, 290, 170, 140, { tone: 'blue', width: 3, arrow: 'end', dashed: true });
		out.loop2T = text(185, 300, 'minerals taken up by roots', {
			size: 16,
			anchor: 'start',
			tone: 'blue'
		});
		out.loop3 = text(560, 110, 'built into new leaves', { size: 18, tone: 'result' });
	}
	return out;
}

// ── Step 2: fragmentation ───────────────────────────────────────────────────
function fragmentation(): Entities {
	const out: Entities = {
		...leafBit('big', 110, 200, 70, 20),
		ar: segment(200, 200, 290, 200, { tone: 'muted', width: 3, arrow: 'end' }),
		worm: animal(410, 200, 'earthworm', { s: 0.8 }),
		ar2: segment(530, 200, 600, 200, { tone: 'muted', width: 3, arrow: 'end' }),
		bigT: text(110, 300, 'a fallen leaf', { size: 16 }),
		wormT: text(410, 300, 'earthworms, termites, millipedes', { size: 16 }),
		bitsT: text(690, 300, 'small pieces', { size: 16 }),
		head: text(400, 60, 'Step 1: fragmentation', { size: 20, tone: 'accent' }),
		note: text(400, 380, 'more surface for microbes to work on', { size: 16, bold: false })
	};
	[
		[650, 170, 10],
		[700, 190, 60],
		[740, 165, -30],
		[660, 225, 100],
		[720, 235, 30],
		[690, 150, -70]
	].forEach(([x, y, a], i) => Object.assign(out, leafBit(`bit${i}`, x!, y!, 12, a!)));
	return out;
}

// ── Step 3: leaching ────────────────────────────────────────────────────────
function leaching(): Entities {
	const out: Entities = {
		...ground(14),
		head: text(400, 50, 'Step 2: leaching', { size: 20, tone: 'accent' }),
		rainT: text(140, 110, 'rainwater', { size: 16, tone: 'blue' }),
		info: panel(
			470,
			80,
			300,
			['Dissolves soluble substances', 'Carries them into the soil', 'Some sink out of reach'],
			{
				size: 15,
				lineH: 32
			}
		)
	};
	[80, 140, 200, 260, 320].forEach((x, i) => {
		out[`rain${i}`] = segment(x, 130, x - 6, 175, { tone: 'blue', width: 2 });
		out[`drip${i}`] = segment(x, 230, x, i % 2 ? 300 : 380, {
			tone: 'blue',
			width: 2.5,
			arrow: 'end',
			dashed: true
		});
		out[`ion${i}`] = circle(x + 10, i % 2 ? 280 : 350, 6, { tone: 'given', filled: true });
	});
	return out;
}

// ── Step 4: catabolism by fungi and bacteria ────────────────────────────────
function catabolism(): Entities {
	return {
		head: text(400, 40, 'Step 3: chemical breakdown', { size: 20, tone: 'accent' }),
		fungus: microbe(220, 230, 'fungus', {
			s: 0.75,
			label: 'a mould (fungus): threads called hyphae'
		}),
		bact: microbe(600, 170, 'bacillus', { s: 0.6, label: 'bacteria' }),
		enz: text(600, 290, 'release enzymes onto the food', { size: 16, tone: 'given' }),
		enz2: text(600, 320, 'then absorb the dissolved pieces', { size: 16, tone: 'given' }),
		out: text(600, 380, 'complex remains → simple substances', { size: 16, tone: 'result' })
	};
}

// ── Step 5: humus and minerals ──────────────────────────────────────────────
function humus(): Entities {
	const out: Entities = {
		...ground(10, true),
		head: text(400, 40, 'Steps 4 and 5: humus, then minerals', { size: 20, tone: 'accent' }),
		hT: text(250, 100, 'humus: dark, spongy, rots very slowly', { size: 17 }),
		hL: segment(250, 115, 250, 232, { tone: 'muted', width: 1.2 }),
		mT: text(560, 180, 'minerals released a little at a time', { size: 17, tone: 'blue' }),
		root: polygon([620, 210, 625, 260, 610, 300, 630, 340, 620, 380], {
			tone: 'muted',
			open: true,
			width: 4
		}),
		root2: polygon([625, 260, 660, 290, 690, 300], { tone: 'muted', open: true, width: 3 }),
		rootT: text(700, 395, 'root', { size: 15, anchor: 'start' })
	};
	[
		[480, 250],
		[530, 290],
		[580, 260],
		[660, 330],
		[700, 270],
		[560, 350]
	].forEach(([x, y], i) => {
		out[`m${i}`] = circle(x!, y!, 6, { tone: 'blue', filled: true });
	});
	return out;
}

// ── Step 6: warm and wet versus cold or dry ─────────────────────────────────
function speed(): Entities {
	return {
		hL: text(200, 60, 'Warm, wet rainforest', { size: 18, tone: 'result' }),
		hR: text(600, 60, 'Cold pine forest', { size: 18, tone: 'blue' }),
		gL: rect(60, 300, 280, 90, { tone: 'accent', fill: 0.3, width: 1.5 }),
		lL: rect(60, 288, 280, 12, { tone: 'given', fill: 0.45, width: 1.5 }),
		gR: rect(460, 300, 280, 90, { tone: 'accent', fill: 0.15, width: 1.5 }),
		lR: rect(460, 240, 280, 60, { tone: 'given', fill: 0.45, width: 1.5 }),
		tL: text(200, 250, 'thin litter: gone within months', { size: 15 }),
		tR: text(600, 222, 'thick litter: takes years', { size: 15 }),
		fast: panel(40, 90, 320, ['warm and moist', 'soft leaves, rich in nitrogen'], {
			title: 'Faster',
			size: 15,
			lineH: 30
		}),
		slow: panel(440, 90, 320, ['cold, dry or waterlogged', 'tough, woody (lignin)'], {
			title: 'Slower',
			size: 15,
			lineH: 30
		}),
		why: text(400, 420, 'microbes work faster when warm, wet and well aired', {
			size: 15,
			bold: false
		})
	};
}

// ── Step 7: litter bags ─────────────────────────────────────────────────────
const F: Frame = { x: 330, y: 80, w: 400, h: 270, xmin: 0, xmax: 12, ymin: 0, ymax: 100 };
function curve(k: number): number[] {
	const pts: number[] = [];
	for (let m = 0; m <= 12; m += 0.5) pts.push(m, 100 * Math.exp(-k * m));
	return pts;
}
function litterBags(): Entities {
	return {
		bag: rect(60, 150, 160, 110, { tone: 'muted', fill: 0.08, width: 2, dashed: true }),
		...leafBit('bl0', 110, 200, 22, 30),
		...leafBit('bl1', 165, 210, 22, -40),
		bagT: text(140, 290, 'mesh bag of weighed leaves', { size: 15 }),
		bagT2: text(140, 314, 'dug up and reweighed', { size: 15, bold: false }),
		ax: axes(F, {
			xstep: 3,
			ystep: 25,
			xlabel: 'months on the forest floor',
			ylabel: '% of leaf mass left'
		}),
		warm: plot(F, curve(0.25), { tone: 'result', width: 3 }),
		cold: plot(F, curve(0.04), { tone: 'blue', width: 3 }),
		warmT: text(500, 300, 'warm, wet', { size: 15, tone: 'result' }),
		coldT: text(640, 130, 'cold', { size: 15, tone: 'blue' }),
		shape: text(530, 420, 'curve shapes only, not real data', { size: 14, bold: false })
	};
}

// ── Step 8: compost ─────────────────────────────────────────────────────────
function compost(): Entities {
	const out: Entities = {
		bin: polygon([80, 120, 300, 120, 290, 400, 90, 400], { tone: 'muted', fill: 0.05, width: 3 }),
		l1: rect(92, 340, 196, 58, { tone: 'accent', fill: 0.45, width: 1 }),
		l2: rect(92, 290, 196, 50, { tone: 'given', fill: 0.4, width: 1 }),
		l3: rect(92, 240, 196, 50, { tone: 'result', fill: 0.4, width: 1 }),
		l4: rect(92, 190, 196, 50, { tone: 'given', fill: 0.4, width: 1 }),
		t1: text(190, 370, 'finished compost', { size: 14 }),
		t2: text(190, 315, 'dry leaves (brown)', { size: 14 }),
		t3: text(190, 265, 'kitchen scraps (green)', { size: 14 }),
		t4: text(190, 215, 'dry leaves (brown)', { size: 14 }),
		tips: panel(
			360,
			110,
			410,
			[
				'Mix green scraps with dry brown leaves',
				'Keep it damp, like a wrung-out cloth',
				'Turn it to let air in',
				'Ready in a few weeks to a few months'
			],
			{ title: 'Home compost', size: 16, lineH: 40 }
		)
	};
	return out;
}

// ── Step 9: what soil is ────────────────────────────────────────────────────
function soilBar(): Entities {
	const parts: [string, number, 'muted' | 'accent' | 'blue' | 'teal'][] = [
		['rock grains', 45, 'muted'],
		['humus', 5, 'accent'],
		['water', 25, 'blue'],
		['air', 25, 'teal']
	];
	const out: Entities = {
		head: text(400, 70, 'A good garden soil, by volume (roughly)', { size: 18 })
	};
	let x = 60;
	parts.forEach(([name, pc, tone], i) => {
		const w = pc * 6.8;
		out[`sb${i}`] = rect(x, 140, w, 70, { tone, fill: 0.45, width: 1.5 });
		out[`sp${i}`] = text(x + w / 2, i === 1 ? 240 : 175, `${pc} %`, { size: 16 });
		out[`sn${i}`] = text(x + w / 2, i === 1 ? 265 : 120, name, { size: 15, tone });
		x += w;
	});
	out.sand = text(400, 320, 'grains: sand (coarse), silt, clay (finest), from weathered rock', {
		size: 15,
		bold: false
	});
	out.life = text(400, 360, 'plus life: roots, earthworms, insects, fungi and bacteria', {
		size: 15,
		bold: false
	});
	out.vary = text(400, 400, 'the shares vary a lot from soil to soil', { size: 15, tone: 'muted' });
	return out;
}

const lesson: LessonInput = {
	id: 'decomposers-and-soil',
	title: 'Rot: the planet’s recyclers',
	summary:
		'A forest drops a new layer of leaves every year, yet the floor never fills up. Follow a leaf as earthworms, rain, fungi and bacteria turn it into humus and minerals, and see what soil is really made of.',
	level: 'beginner',
	minutes: 9,
	version: 1,
	requires: ['food-chains-and-webs', 'fungi-and-lichens'],
	metrics: [{ key: 'stage', label: 'Stage of decomposition' }],
	goals: [
		{ text: 'Describe the steps of decomposition', step: 5 },
		{ text: 'Say what speeds up or slows down decomposition', step: 6 },
		{ text: 'Explain how a litter-bag study measures it', step: 7 },
		{ text: 'Name the parts of soil', step: 9 }
	],
	steps: [
		{
			short: 'Where do they go?',
			chapter: 'problem',
			title: 'Where do the leaves go?',
			body: [
				'A forest drops a fresh layer of leaves every year, some of them every day. After a hundred years, you might expect them to be piled higher than your head.',
				'Yet the leaf layer on a forest floor stays only a few centimetres deep. <b>Where do all the leaves go?</b>'
			],
			changes: ['+ a tree dropping leaves', '+ the ground cut open: litter, topsoil, subsoil'],
			metrics: { stage: '?' },
			scene: { entities: floor() }
		},
		{
			short: 'Fragmentation',
			chapter: 'explore',
			title: 'First, the leaf is torn up',
			body: [
				'Dead leaves, twigs, dead animals and dung are together called <b>detritus</b>. Earthworms, termites, millipedes and woodlice eat it. They are <b>detritivores</b>, detritus eaters.',
				'They chew it into tiny pieces and leave them in their droppings. This is <b>fragmentation</b>. Small pieces have far more surface for microbes to work on.'
			],
			callout: {
				kind: 'warn',
				text: 'Earthworms break leaves into pieces, but most of the chemical breakdown is done by fungi and bacteria.'
			},
			changes: ['− tree and ground', '+ a leaf, an earthworm and the small pieces'],
			metrics: { stage: 'fragmentation' },
			scene: { entities: fragmentation() }
		},
		{
			short: 'Leaching',
			chapter: 'explore',
			title: 'Rain washes some of it down',
			body: [
				'When it rains, water soaks through the litter and dissolves the substances that dissolve easily. It carries them down into the soil. This is <b>leaching</b>.',
				'Roots can take up some of what is washed down. Some sinks too deep, or forms salts that plants cannot use.'
			],
			changes: ['− earthworm', '+ the ground again', '+ rain carrying dissolved substances down'],
			metrics: { stage: 'leaching' },
			scene: { entities: leaching() }
		},
		{
			short: 'Catabolism',
			chapter: 'explore',
			title: 'Fungi and bacteria do the chemistry',
			body: [
				'The real decomposers are <b>fungi</b> and <b>bacteria</b>. They have no mouths. They release <b>enzymes</b> onto the dead material; the enzymes break it into small, simple substances, which the microbes absorb.',
				'Feeding on dead material this way is called <b>saprotrophic</b> nutrition. Breaking big molecules into simple ones is <b>catabolism</b>.'
			],
			changes: ['− ground', '+ a mould and some bacteria'],
			metrics: { stage: 'catabolism' },
			scene: { entities: catabolism() }
		},
		{
			short: 'Humus, minerals',
			chapter: 'explore',
			title: 'Humus, then minerals',
			body: [
				'What is left becomes <b>humus</b>: a dark, crumbly, spongy material. Humus rots only very slowly. It holds water and minerals in the soil like a sponge. Forming it is called <b>humification</b>.',
				'Microbes slowly break humus down too, releasing simple <b>minerals</b> (such as nitrate and phosphate) that roots take up. This last step is <b>mineralisation</b>.'
			],
			changes: [
				'− microbes',
				'+ the ground, its topsoil darkened with humus',
				'+ minerals and a root'
			],
			metrics: { stage: 'humus → minerals' },
			scene: { entities: humus() }
		},
		{
			short: 'Fast or slow',
			chapter: 'explore',
			title: 'Fast in the tropics, slow in the cold',
			body: [
				'Decomposers are living things, so they work fastest when it is <b>warm and moist</b> and there is air. In a tropical rainforest, fallen leaves can be gone within months.',
				'Cold, dryness and waterlogging (no oxygen) slow them down. So do tough leaves rich in <b>lignin</b>, the woody substance. In a cold pine forest, needles pile up for years.'
			],
			changes: ['− soil and root', '+ two forest floors side by side'],
			metrics: { stage: 'all five steps' },
			scene: { entities: speed() }
		},
		{
			short: 'Litter bags',
			chapter: 'prove',
			title: 'How do we know? Leaves in a bag',
			body: [
				'Ecologists measure rotting with <b>litter bags</b>. They weigh dry leaves, seal them in mesh bags, and leave the bags on the forest floor. Small animals and microbes can get in.',
				'Every few weeks they dig up some bags and weigh what is left. In warm, wet forests the mass falls much faster than in cold ones.'
			],
			changes: ['− the two forests', '+ a litter bag', '+ mass left against time, warm and cold'],
			metrics: { stage: 'all five steps' },
			scene: { entities: litterBags() }
		},
		{
			short: 'Compost',
			chapter: 'technique',
			title: 'Rot on purpose: compost',
			body: [
				'A compost heap is decomposition speeded up. Mix soft green kitchen scraps (rich in nitrogen) with dry brown leaves (rich in carbon), keep the heap damp, and turn it so air gets in.',
				'Fungi, bacteria and small animals do the rest. The dark, crumbly result is mostly humus, which gardeners dig into soil.'
			],
			callout: {
				kind: 'tip',
				text: 'Leave out plastic and metal: decomposers in a heap cannot break them down.'
			},
			changes: ['− graph', '+ a compost bin in layers', '+ the rules for good compost'],
			metrics: { stage: 'all five steps' },
			scene: { entities: compost() }
		},
		{
			short: 'What soil is',
			chapter: 'explore',
			title: 'So what is soil made of?',
			body: [
				'Soil is more than ground-up rock. It is <b>rock grains</b> (sand, silt and clay) mixed with <b>humus</b>, with <b>water</b> and <b>air</b> in the spaces between, and full of <b>life</b>.',
				'In a good garden soil, roughly half the volume is solid and half is spaces holding water and air. Roots need both: water to take up, and air to respire.'
			],
			changes: ['− compost bin', '+ a bar: rock grains, humus, water and air'],
			metrics: { stage: 'all five steps' },
			scene: { entities: soilBar() }
		},
		{
			short: 'The answer',
			chapter: 'insight',
			title: 'The leaves became the forest again',
			body: [
				'Back to the forest floor. The leaves did not vanish. They were torn up, washed, digested and turned into <b>humus</b> and <b>minerals</b>, and a lot of their carbon went into the air as carbon dioxide from the decomposers’ respiration.',
				'The roots take up the minerals and build them into new leaves. Decomposition is how the same atoms are used again and again.'
			],
			changes: [
				'− soil bar',
				'+ the forest floor again',
				'+ arrows: leaves to humus, minerals back to the tree'
			],
			metrics: { stage: 'all five steps' },
			scene: { entities: floor(true) }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Detritus</b> (dead remains and waste) is broken down in steps: <b>fragmentation</b>, <b>leaching</b>, <b>catabolism</b>, <b>humification</b>, <b>mineralisation</b>.</li><li><b>Detritivores</b> such as earthworms tear it up; <b>fungi and bacteria</b> digest it with enzymes.</li><li>Faster when warm, moist and airy; slower when cold, dry, waterlogged or full of lignin.</li><li><b>Humus</b> holds water and minerals; minerals return to roots.</li><li>Soil = rock grains + humus + water + air + living things.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: carbon dioxide in the air rises and falls every year, like the planet breathing. Why?'
			},
			changes: ['~ the forest floor'],
			metrics: { stage: 'all five steps' },
			scene: { entities: floor(true) }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'A gardener chops garden waste into small pieces before composting. Which step of decomposition is she copying?',
			choices: [
				{ text: 'Leaching' },
				{ text: 'Mineralisation' },
				{ text: 'Fragmentation', correct: true },
				{ text: 'Humification' }
			],
			explain:
				'Chopping does the job of detritivores: smaller pieces give microbes more surface to work on.'
		},
		{
			kind: 'choice',
			question: 'Where would a fallen leaf rot fastest?',
			choices: [
				{ text: 'In a warm, moist rainforest in Kerala', correct: true },
				{ text: 'In a cold, dry desert at high altitude' },
				{ text: 'At the bottom of a waterlogged bog' }
			],
			explain: 'Decomposers work fastest when it is warm, moist and there is oxygen.'
		},
		{
			kind: 'choice',
			question: 'Which is true of humus?',
			choices: [
				{ text: 'It is fresh leaf litter on top of the soil' },
				{ text: 'It is dark, rots slowly, and holds water and minerals', correct: true },
				{ text: 'It is made only of rock grains' },
				{ text: 'It is a kind of fungus' }
			],
			explain:
				'Humus is the dark, slow-rotting organic part of soil, and acts as a store of water and minerals.'
		}
	]
};

export default lesson;
