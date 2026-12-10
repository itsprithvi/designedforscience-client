import type { Entity } from '@dfs/engine';
import { animal, plant } from '@dfs/kit-bio-2d';
import { circle, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/botany/README.md, module 05, energy-pyramid.
 * Facts (NCERT Class 12 "Ecosystem"; Campbell "Ecosystems and Restoration
 * Ecology"): plants fix only 2–10 % of the photosynthetically active
 * radiation (PAR), and PAR is less than half of incoming sunlight (NCERT).
 * The 10 % law comes from Raymond Lindeman (1942), who measured energy flow
 * through the levels of Cedar Bog Lake, Minnesota (his own lake values were
 * roughly 13–22 %, so the panel says only "a fraction"). Real trophic
 * efficiencies range from about 5 % to 20 % (Campbell); 10 % is a rule of
 * thumb. Energy is lost as heat in respiration, in parts not eaten, and in
 * undigested food (faeces). Pyramid of energy is always upright; pyramid
 * of numbers can be inverted or spindle-shaped (one tree, many insects);
 * pyramid of biomass in the sea is usually inverted (phytoplankton have a
 * small standing crop but reproduce fast).
 *
 * The trees, the deer, the energy bars and all the pyramids are built from
 * generic shapes.
 */

type Entities = Record<string, Entity>;

/** A simple tree: trunk and round crown, base at (x, y). */
function tree(id: string, x: number, y: number, s = 1): Entities {
	return {
		[`${id}T`]: rect(x - 6 * s, y - 40 * s, 12 * s, 40 * s, {
			tone: 'accent',
			fill: 0.4,
			width: 1.5
		}),
		[`${id}C`]: circle(x, y - 62 * s, 30 * s, { tone: 'result', filled: true })
	};
}

/** A simple deer facing right, centred on (x, y). */
function deer(id: string, x: number, y: number, s = 1): Entities {
	const p = (pts: number[]) => pts.map((v, i) => Math.round(i % 2 ? y + v * s : x + v * s));
	return {
		[`${id}B`]: polygon(p([-34, -14, 26, -16, 32, 2, -30, 4]), {
			tone: 'given',
			fill: 0.45,
			width: 2
		}),
		[`${id}N`]: polygon(p([18, -14, 30, -40, 38, -38, 30, -10]), {
			tone: 'given',
			fill: 0.45,
			width: 2
		}),
		[`${id}H`]: polygon(p([28, -40, 50, -34, 34, -28]), { tone: 'given', fill: 0.45, width: 2 }),
		[`${id}A`]: polygon(p([32, -40, 28, -56, 22, -62, 28, -56, 36, -62]), {
			tone: 'accent',
			open: true,
			width: 2
		}),
		[`${id}L1`]: segment(x - 28 * s, y + 3 * s, x - 30 * s, y + 34 * s, {
			tone: 'given',
			width: 3
		}),
		[`${id}L2`]: segment(x - 18 * s, y + 3 * s, x - 16 * s, y + 34 * s, {
			tone: 'given',
			width: 3
		}),
		[`${id}L3`]: segment(x + 18 * s, y + 3 * s, x + 20 * s, y + 34 * s, {
			tone: 'given',
			width: 3
		}),
		[`${id}L4`]: segment(x + 28 * s, y + 2 * s, x + 30 * s, y + 34 * s, { tone: 'given', width: 3 })
	};
}

// ── Step 1: the forest ──────────────────────────────────────────────────────
function forest(): Entities {
	const out: Entities = {};
	[60, 130, 200, 270].forEach((x, i) => Object.assign(out, tree(`t${i}`, x, 330, 1)));
	[95, 165, 235].forEach((x, i) => Object.assign(out, tree(`u${i}`, x, 250, 0.8)));
	Object.assign(out, deer('d0', 380, 300), deer('d1', 470, 340), deer('d2', 430, 230, 0.8));
	out.tiger = animal(660, 300, 'tiger', { s: 0.7 });
	out.nT = text(165, 370, 'thousands of trees', { size: 16 });
	out.nD = text(430, 400, 'hundreds of deer', { size: 16 });
	out.nTi = text(660, 370, 'a few tigers', { size: 16 });
	out.q = text(400, 70, 'Why can a forest hold so few tigers?', { size: 22, tone: 'unknown' });
	return out;
}

// ── Step 2: light into a plant ──────────────────────────────────────────────
function light(): Entities {
	return {
		sun: circle(70, 70, 30, { tone: 'given', filled: true }),
		ray: segment(105, 95, 165, 150, { tone: 'given', width: 3, arrow: 'end' }),
		p: plant(200, 270, 'dicot', { s: 0.6 }),
		barAll: rect(360, 150, 400, 44, { tone: 'given', fill: 0.15, width: 2 }),
		barAllT: text(560, 130, 'light a leaf can use', { size: 16 }),
		barIn: rect(360, 240, 24, 44, { tone: 'result', fill: 0.7, width: 2 }),
		barInT: text(400, 262, 'stored as sugar: 2–10 %', {
			size: 16,
			anchor: 'start',
			tone: 'result'
		}),
		note: text(560, 340, 'the rest is reflected, passes through,', { size: 15, bold: false }),
		note2: text(560, 364, 'or is lost as heat', { size: 15, bold: false })
	};
}

// ── Step 3: where a deer's food energy goes ─────────────────────────────────
function deerLosses(): Entities {
	return {
		...deer('d0', 400, 230, 1.8),
		food: rect(80, 200, 150, 50, { tone: 'result', fill: 0.3, width: 2 }),
		foodT: text(155, 225, 'leaves eaten', { size: 16 }),
		fIn: segment(232, 225, 330, 225, { tone: 'result', width: 4, arrow: 'end' }),
		heat: segment(420, 150, 520, 70, { tone: 'accent', width: 4, arrow: 'end' }),
		heatT: text(530, 60, 'heat from respiration', { size: 16, tone: 'accent', anchor: 'start' }),
		dung: segment(330, 260, 250, 340, { tone: 'muted', width: 4, arrow: 'end' }),
		dungT: text(240, 365, 'undigested food (dung)', { size: 16, tone: 'muted' }),
		uneaten: text(175, 140, 'roots, bark and wood: never eaten', { size: 15, bold: false }),
		body: segment(470, 250, 560, 300, { tone: 'result', width: 4, arrow: 'end' }),
		bodyT: text(600, 325, 'new deer body: a small part', { size: 16, tone: 'result' })
	};
}

// ── Steps 5, 9: energy passed along, bars to scale ──────────────────────────
const LEVELS: [string, number][] = [
	['plants', 10000],
	['deer', 1000],
	['tiger', 100],
	['level 4', 10],
	['level 5', 1],
	['level 6', 0.1]
];
const fmt = (v: number) => (v >= 1000 ? v.toLocaleString('en-US') : String(v));

function bars(n: number, title = true, rows = 6): Entities {
	const out: Entities = {};
	if (title) out.head = text(400, 40, 'Energy at each level (bars to scale)', { size: 18 });
	LEVELS.slice(0, rows).forEach(([name, kj], i) => {
		const y = 70 + i * 58;
		const on = i < n;
		out[`bn${i}`] = text(110, y + 18, name, { size: 16, anchor: 'end', alpha: on ? 1 : 0.25 });
		out[`b${i}`] = rect(125, y, Math.max(1, (kj / 10000) * 520), 36, {
			tone: i === 0 ? 'result' : 'given',
			fill: on ? 0.6 : 0.08,
			width: 1.5,
			alpha: on ? 1 : 0.25
		});
		out[`bv${i}`] = text(Math.max(140, 135 + (kj / 10000) * 520), y + 18, `${fmt(kj)} kJ`, {
			size: 16,
			anchor: 'start',
			tone: on ? 'ink' : 'muted',
			alpha: on ? 1 : 0.25
		});
	});
	return out;
}

// ── Step 4: Lindeman's lake ─────────────────────────────────────────────────
function lindeman(): Entities {
	return {
		lake: polygon([60, 250, 120, 210, 260, 200, 380, 230, 400, 300, 320, 360, 160, 370, 70, 320], {
			tone: 'blue',
			fill: 0.2,
			width: 2
		}),
		lakeT: text(230, 285, 'Cedar Bog Lake', { size: 17, tone: 'blue' }),
		lakeT2: text(230, 395, 'Minnesota, USA', { size: 15, bold: false }),
		info: panel(
			440,
			120,
			330,
			[
				'Water plants and algae',
				'→ plant-eaters',
				'→ meat-eaters',
				'Each level kept only a fraction',
				'Real range: about 5–20 %'
			],
			{ title: 'Lindeman, 1942', size: 16, lineH: 38 }
		)
	};
}

// ── Pyramids: centred stacked blocks, bottom up ─────────────────────────────
function pyramid(
	id: string,
	cx: number,
	widths: number[],
	names: string[],
	tone: 'given' | 'result' | 'blue',
	h = 56,
	base = 380
): Entities {
	const out: Entities = {};
	widths.forEach((w, i) => {
		const y = base - (i + 1) * h;
		out[`${id}${i}`] = rect(cx - w / 2, y, w, h - 4, {
			tone: i === 0 ? 'result' : tone,
			fill: 0.35,
			width: 2
		});
		out[`${id}t${i}`] = text(cx, y + h / 2 - 2, names[i]!, { size: 15 });
	});
	return out;
}

function energyPyramid(): Entities {
	return {
		...pyramid(
			'e',
			400,
			[560, 420, 280, 160],
			['producers: 10,000 kJ', 'herbivores: 1,000 kJ', 'carnivores: 100 kJ', 'top: 10 kJ'],
			'given'
		),
		head: text(400, 70, 'Pyramid of energy (not to scale)', { size: 18 }),
		up: text(400, 410, 'always upright', { size: 16, tone: 'result' })
	};
}

function numbers(): Entities {
	return {
		hL: text(200, 70, 'Grassland', { size: 18 }),
		...pyramid(
			'g',
			200,
			[320, 220, 130, 60],
			['grass plants', 'grasshoppers', 'frogs', 'snakes'],
			'given',
			52
		),
		hR: text(600, 70, 'One big tree', { size: 18 }),
		...pyramid(
			'n',
			600,
			[70, 330, 190, 80],
			['1 tree', 'thousands of insects', 'small birds', 'hawk'],
			'given',
			52
		),
		up: text(200, 410, 'upright', { size: 16, tone: 'result' }),
		inv: text(600, 410, 'not upright', { size: 16, tone: 'error' })
	};
}

function biomass(): Entities {
	return {
		hL: text(200, 70, 'A forest', { size: 18 }),
		...pyramid('f', 200, [320, 200, 100], ['trees', 'herbivores', 'carnivores'], 'given', 70),
		hR: text(600, 70, 'The open sea', { size: 18 }),
		...pyramid('s', 600, [130, 270, 340], ['phytoplankton', 'zooplankton', 'fish'], 'blue', 70),
		up: text(200, 410, 'upright', { size: 16, tone: 'result' }),
		inv: text(600, 410, 'upside down', { size: 16, tone: 'error' })
	};
}

// ── Step 10: back to the tiger ──────────────────────────────────────────────
function answer(): Entities {
	return {
		...bars(3, false, 3),
		head: text(400, 40, 'One forest, three levels', { size: 18 }),
		tiger: animal(650, 300, 'tiger', { s: 0.7 }),
		note: text(400, 410, 'tigers get about 1 % of the plants’ energy', { size: 16, tone: 'accent' })
	};
}

const lesson: LessonInput = {
	id: 'energy-pyramid',
	title: 'Why there are so few tigers',
	summary:
		'A forest can feed hundreds of deer but only a few tigers. Follow sunlight into plants and up the food chain, lose about nine tenths at every step, and draw the pyramids of energy, numbers and biomass.',
	level: 'beginner',
	minutes: 9,
	version: 1,
	requires: ['food-chains-and-webs'],
	metrics: [
		{ key: 'stored', label: 'Light stored by plants' },
		{ key: 'passed', label: 'Passed to the next level' }
	],
	goals: [
		{ text: 'Say how much light energy plants store', step: 2 },
		{ text: 'Explain where energy is lost between levels', step: 3 },
		{ text: 'Use the 10 % rule along a food chain', step: 5 },
		{ text: 'Draw pyramids of energy, numbers and biomass', step: 8 },
		{ text: 'Explain why food chains are short', step: 9 }
	],
	steps: [
		{
			short: 'So few tigers',
			chapter: 'problem',
			title: 'Why can’t a forest hold more tigers?',
			body: [
				'A tiger needs a large stretch of forest, full of deer, to stay alive. A forest with thousands of trees holds hundreds of deer, but only a handful of tigers.',
				'The tigers are not short of space to stand in. <b>So what runs out first?</b>'
			],
			changes: ['+ trees, deer and a tiger'],
			metrics: { stored: '?', passed: '?' },
			scene: { entities: forest() }
		},
		{
			short: 'Light to sugar',
			chapter: 'explore',
			title: 'Plants keep only a little of the light',
			body: [
				'All the food in a forest starts as sunlight caught by leaves. Most of that light is never stored: it is reflected, passes through the leaf, or warms it up.',
				'NCERT puts the share plants store as sugar at only <b>2–10 % of the light they can use</b> for photosynthesis. Even so, that small share feeds everything else in the forest.'
			],
			changes: ['− forest', '+ sunlight on a plant', '+ bars: light used and light stored'],
			metrics: { stored: '2–10 %', passed: '?' },
			scene: { entities: light() }
		},
		{
			short: 'Where it goes',
			chapter: 'explore',
			title: 'A deer keeps only a little of its food',
			body: [
				'A deer never eats every part of a plant: roots and wood stay behind. Part of what it does eat passes out undigested as dung.',
				'Most of the rest is used in <b>respiration</b> to keep the deer warm, moving and alive, and leaves its body as <b>heat</b>. Only a small part becomes new deer, which is all a tiger can eat.'
			],
			changes: ['− plant and bars', '+ a deer', '+ arrows: food in; heat, dung and growth out'],
			metrics: { stored: '2–10 %', passed: '?' },
			scene: { entities: deerLosses() }
		},
		{
			short: 'Lindeman',
			chapter: 'prove',
			title: 'How do we know? Measuring a lake',
			body: [
				'In 1942 the American ecologist <b>Raymond Lindeman</b> measured the energy at each feeding level of Cedar Bog Lake, a small lake in Minnesota.',
				'He found that each level kept only a small fraction of the energy in the level below. Later work gave the rule of thumb that about <b>10 %</b> passes on. Real values vary, from about 5 % to 20 %.'
			],
			changes: ['− deer', '+ the lake', '+ what Lindeman found'],
			metrics: { stored: '2–10 %', passed: 'about 10 %' },
			scene: { entities: lindeman() }
		},
		{
			short: 'The 10 % rule',
			chapter: 'insight',
			title: 'Nine tenths gone at every step',
			body: [
				'Suppose the plants in a forest store <b>10,000 kJ</b> (kilojoules, a unit of energy) in a year. Deer eating them build about 1,000 kJ into their bodies. Tigers eating the deer build about 100 kJ.',
				'This is the <b>10 % law</b>. Drawn to scale, the bars shrink so fast that the tiger’s is hard to see.'
			],
			changes: ['− lake', '+ energy bars for plants, deer and tiger, to scale'],
			metrics: { stored: '2–10 %', passed: 'about 10 %' },
			scene: { entities: bars(3) }
		},
		{
			short: 'Energy pyramid',
			chapter: 'explore',
			title: 'The pyramid of energy',
			body: [
				'Stack the levels with the producers at the bottom and each block sized by its energy. The shape is a <b>pyramid of energy</b>.',
				'Energy is lost at every step and never comes back up the chain, so each level always has less than the one below. A pyramid of energy is <b>always upright</b>.'
			],
			callout: {
				kind: 'warn',
				text: 'Energy is not recycled. Minerals go round and round through decomposers, but energy leaves as heat and is replaced by new sunlight.'
			},
			changes: ['− bars', '+ a pyramid of energy, four levels'],
			metrics: { stored: '2–10 %', passed: 'about 10 %' },
			scene: { entities: energyPyramid() }
		},
		{
			short: 'Numbers pyramid',
			chapter: 'explore',
			title: 'Counting heads gives a different shape',
			body: [
				'Count the living things at each level instead and you get a <b>pyramid of numbers</b>. In a grassland it is upright: many grass plants, fewer grasshoppers, fewer frogs, a few snakes.',
				'Now count on one big tree. One tree feeds thousands of insects, which feed fewer birds. The base is a single plant, so the pyramid is <b>not upright</b>. Numbers ignore size; energy does not.'
			],
			changes: ['− energy pyramid', '+ two pyramids of numbers: grassland and one tree'],
			metrics: { stored: '2–10 %', passed: 'about 10 %' },
			scene: { entities: numbers() }
		},
		{
			short: 'Biomass pyramid',
			chapter: 'explore',
			title: 'Weighing each level',
			body: [
				'<b>Biomass</b> is the mass of living material at a level, usually dried and weighed. In a forest the trees far outweigh the animals, so the <b>pyramid of biomass</b> is upright.',
				'In the open sea it is usually <b>upside down</b>. The producers are tiny drifting algae, <b>phytoplankton</b>. At any moment there is little of them, but they divide so fast that they feed a larger mass of animals.'
			],
			changes: ['− pyramids of numbers', '+ pyramids of biomass: a forest and the open sea'],
			metrics: { stored: '2–10 %', passed: 'about 10 %' },
			scene: { entities: biomass() }
		},
		{
			short: 'Add a level',
			chapter: 'technique',
			title: 'How long can a chain be?',
			body: [
				'Drag the slider to add levels to the chain, starting from 10,000 kJ in the plants.',
				'By level 5 only about 1 kJ is left, too little to feed a population of large animals. This is why food chains rarely have more than <b>four or five links</b>.'
			],
			changes: ['− biomass pyramids', '+ energy bars and a slider for the number of levels'],
			metrics: { stored: '2–10 %', passed: 'about 10 %' },
			interact: {
				kind: 'slider',
				controls: [{ key: 'n', label: 'Levels in the chain', min: 1, max: 6, step: 1, value: 4 }]
			},
			scene: { entities: bars(4) },
			live: (v) => {
				const n = Math.max(1, Math.min(6, Math.round(Number(v.n) || 4)));
				return { scene: { entities: bars(n) } };
			}
		},
		{
			short: 'The answer',
			chapter: 'insight',
			title: 'Tigers run out of energy, not space',
			body: [
				'Back to the forest. A tiger is at least two steps from the plants. With about 10 % passed on at each step, tigers get only about <b>1 %</b> of the energy the plants stored.',
				'So a forest has energy enough for many deer but only a few tigers. To feed more tigers, you need more deer, and so more forest. This is why protecting tigers means protecting <b>large forests</b>.'
			],
			changes: ['~ three bars: plants, deer, tiger', '+ the tiger'],
			metrics: { stored: '2–10 %', passed: 'about 10 %' },
			scene: { entities: answer() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Plants store only <b>2–10 %</b> of the light they can use (NCERT).</li><li>About <b>10 %</b> of the energy at one level reaches the next (<b>Lindeman</b>, 1942); the rest goes in respiration as heat, in dung, or is never eaten.</li><li><b>Pyramid of energy</b>: always upright.</li><li><b>Pyramid of numbers</b>: can be inverted (one tree, many insects). <b>Pyramid of biomass</b>: upside down in the sea.</li><li>Food chains rarely have more than four or five links.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: a forest drops its leaves every year, yet the floor never fills up. Where do they go?'
			},
			changes: ['~ the pyramid of energy'],
			metrics: { stored: '2–10 %', passed: 'about 10 %' },
			scene: { entities: energyPyramid() }
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'Grass in a field stores 50,000 kJ. Using the 10 % rule, how many kJ reach the snakes in grass → grasshopper → frog → snake?',
			answer: 50,
			unit: 'kJ',
			explain: 'Three steps of 10 %: 50,000 → 5,000 → 500 → 50 kJ.'
		},
		{
			kind: 'choice',
			question: 'Where does most of the energy in the food a cow eats end up?',
			choices: [
				{ text: 'As heat, after it is used in respiration', correct: true },
				{ text: 'In the cow’s muscles and fat' },
				{ text: 'Back in the grass, through the cow’s dung' },
				{ text: 'Stored in the cow’s bones' }
			],
			explain:
				'Most food energy is used for staying alive and leaves the body as heat; only a small part becomes new body.'
		},
		{
			kind: 'choice',
			question: 'Which pyramid can never be upside down?',
			choices: [
				{ text: 'Pyramid of numbers' },
				{ text: 'Pyramid of biomass' },
				{ text: 'Pyramid of energy', correct: true }
			],
			explain:
				'Each level always has less energy than the one below, because energy is lost at every step.'
		},
		{
			kind: 'choice',
			question:
				'A person says: “Eating plants directly can feed more people from the same field than eating animals fed on those plants.” Is this right?',
			choices: [
				{ text: 'No, meat always holds more energy than the plants it came from' },
				{ text: 'No, energy is recycled, so it makes no difference' },
				{ text: 'Yes, because each extra step loses most of the energy', correct: true }
			],
			explain:
				'Feeding crops to animals first adds a trophic level, and roughly nine tenths of the energy is lost at that step.'
		}
	]
};

export default lesson;
