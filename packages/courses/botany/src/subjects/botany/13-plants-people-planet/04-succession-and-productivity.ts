import type { Entity, Tone } from '@dfs/engine';
import { circle, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/botany/README.md, module 13, succession-and-productivity.
 * Facts (NCERT Class 12 "Ecosystem"; Campbell ch. 54–55; Whittaker & Likens):
 * - Krakatoa erupted in 1883 and buried the remaining islands in hot ash,
 *   killing all visible life. A botanist (Melchior Treub) visiting in 1886
 *   found films of cyanobacteria (blue-green algae) on the ash, and young
 *   ferns. Grasses, then trees followed; within a few decades much of the
 *   island was forested. Seeds and spores arrived by wind, sea, birds and bats.
 * - NCERT: succession = gradual, predictable change in species composition;
 *   pioneer species; seral stages (seres); climax community. Primary
 *   succession where no soil exists (bare rock, new lava, new pond);
 *   secondary where the community was removed but soil remains (abandoned
 *   farmland, burned or cut forest, flooded land), which is faster.
 *   Xerarch on rock: lichens (secrete acids, weather rock) → mosses →
 *   herbs → shrubs → trees. Hydrarch in water: phytoplankton → submerged
 *   rooted plants → floating plants → reed swamp → marsh-meadow → scrub →
 *   forest. Both lead towards mesic (medium-water) conditions.
 * - Productivity: GPP is the rate of production of organic matter by
 *   photosynthesis; NPP = GPP − R (plant respiration). Units g m⁻² yr⁻¹ or
 *   kcal m⁻² yr⁻¹. Secondary productivity: new organic matter made by
 *   consumers. NCERT: annual NPP of the whole biosphere about 170 billion
 *   tonnes (dry weight); oceans about 55 billion tonnes despite covering about
 *   70 % of the surface.
 * - NPP per area (Whittaker & Likens, rounded means, g dry mass m⁻² yr⁻¹):
 *   tropical rainforest ≈ 2200, swamp and marsh ≈ 2000, temperate forest
 *   ≈ 1200, cultivated land ≈ 650, temperate grassland ≈ 600, open ocean
 *   ≈ 125, desert scrub ≈ 90. Open ocean is low per area because nutrients
 *   are scarce in sunlit surface water.
 * Built from generic shapes: island, rock and soil profile, pond, bars.
 */

type Entities = Record<string, Entity>;

// ── Krakatoa island ─────────────────────────────────────────────────────────
function island(stage: number): Entities {
	const out: Entities = {
		sea: rect(20, 300, 760, 120, { tone: 'blue', fill: 0.25, width: 0 }),
		land: polygon([120, 300, 260, 170, 400, 120, 540, 170, 680, 300], {
			tone: 'muted',
			fill: 0.35,
			width: 2
		}),
		head: text(
			400,
			40,
			stage === 0 ? 'Krakatoa, 1883: bare ash' : 'Krakatoa, 1886: first arrivals',
			{
				size: 18
			}
		)
	};
	if (stage === 0) out.q = text(400, 220, '?', { size: 48, tone: 'unknown' });
	if (stage >= 1) {
		out.film = polygon([200, 226, 330, 150, 470, 150, 600, 226, 560, 232, 240, 232], {
			tone: 'teal',
			fill: 0.45,
			width: 0
		});
		out.filmT = text(400, 205, 'film of cyanobacteria', { size: 15, tone: 'teal' });
		for (let i = 0; i < 5; i++) {
			const x = 250 + i * 70;
			const y = i === 2 ? 128 : i % 4 === 0 ? 205 : 160;
			out[`fern${i}`] = polygon([x, y, x - 10, y - 22, x, y - 30, x + 10, y - 22], {
				tone: 'result',
				fill: 0.6,
				width: 1.2
			});
		}
		out.fernT = text(560, 110, 'young ferns', { size: 15, tone: 'result', anchor: 'start' });
		out.wind = segment(40, 90, 160, 120, { tone: 'muted', width: 2, arrow: 'end', dashed: true });
		out.windT = text(40, 75, 'spores on the wind', { size: 14, anchor: 'start', bold: false });
		out.bird = segment(760, 80, 640, 120, { tone: 'muted', width: 2, arrow: 'end', dashed: true });
		out.birdT = text(760, 65, 'later: seeds by sea, birds, bats', {
			size: 14,
			anchor: 'end',
			bold: false
		});
	}
	return out;
}

// ── Rock to forest ──────────────────────────────────────────────────────────
const ROCK = 330;
const STAGES = ['bare rock', 'lichens', 'mosses', 'grasses, herbs', 'shrubs', 'forest'];
function sere(stage: number, secondary = false): Entities {
	const out: Entities = {
		rock: rect(40, ROCK, 720, 80, { tone: 'muted', fill: 0.45, width: 2 }),
		rockT: text(400, 395, secondary ? 'soil already there' : 'rock', { size: 15, bold: false })
	};
	// soil depth grows with stage
	const soil = secondary ? 40 : [0, 3, 10, 22, 34, 46][stage]!;
	out.soil = rect(40, ROCK - soil, 720, soil, { tone: 'accent', fill: 0.35, width: 0 });
	const top = ROCK - soil;
	// row of stage labels along the top
	STAGES.forEach((name, i) => {
		const x = 90 + i * 124;
		const on = secondary ? i >= 3 && i <= stage : i <= stage;
		out[`st${i}`] = text(x, 60, name, {
			size: 15,
			tone: i === stage ? 'result' : on ? 'ink' : 'muted',
			bold: i === stage
		});
		if (i < STAGES.length - 1)
			out[`sa${i}`] = segment(x + 50, 85, x + 74, 85, { tone: 'muted', width: 1.5, arrow: 'end' });
	});
	if (stage >= 1 && !secondary)
		for (let i = 0; i < 9; i++)
			out[`li${i}`] = circle(70 + i * 80, top - 4, 6, { tone: 'given', filled: true });
	if (stage >= 2 && !secondary)
		for (let i = 0; i < 9; i++)
			out[`mo${i}`] = polygon([100 + i * 80, top, 108 + i * 80, top - 12, 116 + i * 80, top], {
				tone: 'result',
				fill: 0.6,
				width: 1
			});
	if (stage >= 3)
		for (let i = 0; i < 12; i++) {
			const x = 60 + i * 60;
			out[`gr${i}`] = polygon([x, top, x + 4, top - 30, x + 8, top], {
				tone: 'result',
				fill: 0.5,
				width: 1
			});
		}
	if (stage >= 4)
		for (let i = 0; i < 5; i++) {
			const x = 120 + i * 140;
			out[`sh${i}`] = circle(x, top - 30, 26, { tone: 'result', filled: false });
		}
	if (stage >= 5)
		for (let i = 0; i < 4; i++) {
			const x = 170 + i * 150;
			out[`tr${i}`] = segment(x, top, x, top - 90, { tone: 'accent', width: 6 });
			out[`tc${i}`] = circle(x, top - 125, 48, { tone: 'result', filled: true });
		}
	return out;
}

// ── Pond filling in ─────────────────────────────────────────────────────────
function pond(): Entities {
	const names = [
		'plankton',
		'submerged plants',
		'floating plants',
		'reed swamp',
		'marsh-meadow',
		'forest'
	];
	const out: Entities = {
		head: text(400, 40, 'Succession in water (hydrarch)', { size: 18 }),
		water: polygon([40, 200, 760, 200, 640, 330, 160, 330], { tone: 'blue', fill: 0.25, width: 2 }),
		mud: polygon([160, 330, 640, 330, 600, 360, 200, 360], {
			tone: 'accent',
			fill: 0.35,
			width: 0
		}),
		in1: segment(280, 380, 380, 300, { tone: 'accent', width: 2, arrow: 'end' }),
		in2: segment(520, 380, 420, 300, { tone: 'accent', width: 2, arrow: 'end' }),
		inT: text(400, 405, 'silt and dead plants build up; the pond grows shallower', {
			size: 15,
			bold: false
		})
	};
	names.forEach((n, i) => {
		const x = 80 + i * 128;
		out[`h${i}`] = text(x, 110, n, { size: 14, tone: i === 5 ? 'result' : 'blue' });
		if (i < 5)
			out[`ha${i}`] = segment(x + 46, 140, x + 82, 140, {
				tone: 'muted',
				width: 1.5,
				arrow: 'end'
			});
	});
	// plankton dots, submerged plants, floating leaves, reeds at the shallow edges
	for (let i = 0; i < 10; i++)
		out[`pk${i}`] = circle(230 + i * 36, 225 + (i % 3) * 12, 3, { tone: 'result', filled: true });
	for (let i = 0; i < 5; i++) {
		const x = 300 + i * 50;
		out[`sub${i}`] = polygon([x, 330, x - 8, 300, x + 4, 280, x - 4, 262], {
			tone: 'result',
			fill: 0,
			width: 2.5,
			open: true
		});
	}
	for (let i = 0; i < 3; i++)
		out[`pad${i}`] = polygon(
			[0, 1, 2, 3, 4, 5, 6, 7].flatMap((k) => {
				const a = (k / 8) * Math.PI * 2;
				return [Math.round(330 + i * 70 + 22 * Math.cos(a)), Math.round(200 + 5 * Math.sin(a))];
			}),
			{ tone: 'result', fill: 0.6, width: 1.2 }
		);
	for (const [k, x, y] of [
		['rl0', 75, 240],
		['rl1', 100, 265],
		['rr0', 700, 265],
		['rr1', 725, 240]
	] as const)
		out[k] = segment(x, y, x + 3, 190, { tone: 'given', width: 3 });
	out.mesic = text(400, 170, 'Both kinds of succession end in medium-wet, or mesic, ground', {
		size: 15,
		tone: 'result'
	});
	return out;
}

// ── Productivity ────────────────────────────────────────────────────────────
function productivity(): Entities {
	return {
		head: text(400, 40, 'What a field of plants makes in a year', { size: 18 }),
		gpp: rect(80, 110, 600, 60, { tone: 'result', fill: 0.3, width: 2 }),
		gppT: text(380, 140, 'gross primary productivity (GPP): all made by photosynthesis', {
			size: 15
		}),
		r: rect(80, 210, 240, 60, { tone: 'accent', fill: 0.3, width: 2 }),
		rT: text(200, 240, 'R: used in respiration', { size: 15 }),
		npp: rect(320, 210, 360, 60, { tone: 'given', fill: 0.4, width: 2 }),
		nppT: text(500, 240, 'NPP: left to build the plant', { size: 15 }),
		eq: panel(
			220,
			310,
			360,
			['$\\text{NPP} = \\text{GPP} - R$', 'units: g m⁻² yr⁻¹ or kcal m⁻² yr⁻¹'],
			{
				size: 16,
				lineH: 36
			}
		),
		note: text(400, 420, 'Bar lengths are for illustration.', {
			size: 14,
			bold: false,
			tone: 'muted'
		})
	};
}

function biomes(): Entities {
	const data: [string, number, Tone][] = [
		['tropical rainforest', 2200, 'result'],
		['swamp and marsh', 2000, 'teal'],
		['temperate forest', 1200, 'result'],
		['cropland', 650, 'given'],
		['grassland', 600, 'given'],
		['open ocean', 125, 'blue'],
		['desert scrub', 90, 'accent']
	];
	const out: Entities = {
		head: text(400, 36, 'Net primary productivity per square metre (rough averages)', { size: 17 }),
		axis: segment(240, 70, 240, 400, { tone: 'ink', width: 2 }),
		unit: text(520, 420, 'grams of dry plant matter per m² per year', { size: 14, bold: false })
	};
	data.forEach(([name, v, tone], i) => {
		const y = 75 + i * 46;
		const w = Math.round((v / 2200) * 440);
		out[`n${i}`] = text(230, y + 17, name, { size: 15, anchor: 'end', bold: false });
		out[`b${i}`] = rect(242, y, w, 34, { tone, fill: 0.5, width: 1.5 });
		out[`v${i}`] = text(250 + w, y + 17, `≈ ${v.toLocaleString('en-US')}`, {
			size: 14,
			anchor: 'start',
			tone
		});
	});
	return out;
}

function global(): Entities {
	return {
		head: text(400, 40, 'All the world’s plants in one year (NCERT, dry mass)', { size: 18 }),
		all: rect(100, 110, 600, 70, { tone: 'result', fill: 0.25, width: 2 }),
		allT: text(400, 145, 'whole biosphere: about 170 billion tonnes', { size: 16 }),
		sea: rect(100, 230, Math.round((55 / 170) * 600), 70, { tone: 'blue', fill: 0.4, width: 2 }),
		seaT: text(100 + Math.round((55 / 170) * 300), 265, 'oceans: 55', { size: 16 }),
		land: rect(100 + Math.round((55 / 170) * 600), 230, 600 - Math.round((55 / 170) * 600), 70, {
			tone: 'result',
			fill: 0.4,
			width: 2
		}),
		landT: text(100 + Math.round((55 / 170) * 600) + 203, 265, 'land: the rest', { size: 16 }),
		note: text(400, 350, 'Oceans cover about 70 % of the surface but make about a third.', {
			size: 16,
			tone: 'blue'
		}),
		note2: text(400, 380, 'Sunlit surface water is poor in nutrients.', { size: 15, bold: false })
	};
}

const lesson: LessonInput = {
	id: 'succession-and-productivity',
	title: 'From bare rock to forest',
	summary:
		'In 1883 the Krakatoa eruption left islands of bare ash. Within decades a forest was returning. Follow ecological succession from lichens to forest, then measure how much new plant matter different ecosystems make.',
	level: 'advanced',
	minutes: 10,
	version: 1,
	requires: ['forests-and-biodiversity', 'energy-pyramid', 'limiting-factors'],
	metrics: [
		{ key: 'stage', label: 'Stage' },
		{ key: 'soil', label: 'Soil' },
		{ key: 'npp', label: 'NPP' }
	],
	goals: [
		{ text: 'Describe primary succession from pioneers to climax', step: 5 },
		{ text: 'Compare succession in water and on rock', step: 6 },
		{ text: 'Explain why secondary succession is faster', step: 7 },
		{ text: 'Use NPP = GPP − R', step: 8 },
		{ text: 'Compare the productivity of ecosystems', step: 9 }
	],
	steps: [
		{
			short: 'Krakatoa',
			chapter: 'problem',
			title: 'An island wiped clean',
			body: [
				'In August 1883 the volcano Krakatoa, between Java and Sumatra, blew itself apart. What was left of the islands lay under a thick layer of hot ash. As far as anyone could tell, no plant or animal survived on them.',
				'Within a few decades, much of the largest island was forest again. <b>Where did it start, on ground with no soil at all?</b>'
			],
			changes: ['+ island of grey ash in the sea', '+ ?'],
			metrics: { stage: '?', soil: 'none', npp: '?' },
			scene: { entities: island(0) }
		},
		{
			short: 'First arrivals',
			chapter: 'prove',
			title: 'Three years later',
			body: [
				'A botanist who landed in 1886 found the ash coated in dark films of <b>cyanobacteria</b> (blue-green algae), which make their own food; many can also fix nitrogen from the air. Young ferns grew from spores carried by the wind.',
				'Seeds of grasses, then trees, followed, carried by wind, sea, birds and bats. The first living things to settle bare ground are <b>pioneer species</b>.'
			],
			changes: ['+ film of cyanobacteria', '+ young ferns', '+ arrows: spores and seeds arriving'],
			metrics: { stage: 'pioneers', soil: 'none', npp: '?' },
			scene: { entities: island(1) }
		},
		{
			short: 'Lichens',
			chapter: 'explore',
			title: 'Making soil from rock',
			body: [
				'On bare rock elsewhere, the usual pioneers are <b>lichens</b>, partnerships of a fungus with an alga or a cyanobacterium. They release acids that slowly break the rock surface. Their dead remains mix with rock dust to make the first thin soil.'
			],
			changes: ['− island', '+ bare rock', '+ lichens', '+ a thin layer of soil'],
			metrics: { stage: 'lichens', soil: 'a trace', npp: '?' },
			scene: { entities: sere(1) }
		},
		{
			short: 'Mosses, grasses',
			chapter: 'explore',
			title: 'Each stage prepares the next',
			body: [
				'Mosses grow in that thin soil and hold water and dust, so the soil deepens. Then grasses and herbs take root. Each group changes the place: more soil, more water held, more shade.',
				'Those changes let new species move in and crowd out the earlier ones. Each community in the series is a <b>seral stage</b>, and the whole series is a <b>sere</b>.'
			],
			changes: ['+ mosses', '+ grasses and herbs', '~ soil deeper'],
			metrics: { stage: 'grasses, herbs', soil: 'thin', npp: '?' },
			scene: { entities: sere(3) }
		},
		{
			short: 'Climax',
			chapter: 'explore',
			title: 'Shrubs, then forest',
			body: [
				'Shrubs shade out the grasses; trees shade out the shrubs. Over a long time, often centuries, the community changes less and less. It reaches a <b>climax community</b>, in balance with the local climate: forest in a wet climate, grassland in a drier one.',
				'This slow, fairly predictable change in which species live in a place is <b>ecological succession</b>. Starting from bare rock, with no soil, it is <b>primary succession</b>.'
			],
			changes: ['+ shrubs', '+ trees', '~ soil deepest'],
			metrics: { stage: 'climax', soil: 'deep', npp: '?' },
			scene: { entities: sere(5) }
		},
		{
			short: 'In water',
			chapter: 'explore',
			title: 'A pond becomes dry land',
			body: [
				'Succession also starts in water (<b>hydrarch</b>). Tiny floating algae (phytoplankton) come first, then rooted plants under water, then floating plants, reeds and marsh. Silt and dead plants slowly fill the pond in.',
				'On dry rock (<b>xerarch</b>) it starts with lichens. NCERT points out that both lead toward the same middle: ground neither too wet nor too dry, called <b>mesic</b>.'
			],
			changes: ['− rock', '+ pond with stages from plankton to forest'],
			metrics: { stage: 'hydrarch, xerarch', soil: 'builds up', npp: '?' },
			scene: { entities: pond() }
		},
		{
			short: 'Secondary',
			chapter: 'insight',
			title: 'When soil is left behind',
			body: [
				'A farm field left alone, a forest after a fire or after cutting: the plants are gone, but the <b>soil</b> and many seeds remain. Weeds and grasses arrive within a season.',
				'This is <b>secondary succession</b>. It is much faster than primary succession because it does not have to make soil first. Population growth and how species compete or help each other are taught in Zoology.'
			],
			changes: ['− pond', '+ ground with soil already in place', '~ starts at grasses'],
			metrics: { stage: 'grasses → forest', soil: 'already there', npp: '?' },
			scene: { entities: sere(4, true) }
		},
		{
			short: 'GPP and NPP',
			chapter: 'derive',
			title: 'How much do the plants make?',
			body: [
				'Ecologists measure how fast plants make new organic matter. All of it, made by photosynthesis, is <b>gross primary productivity</b> (GPP). Plants use part of it at once in respiration (R).',
				'What is left to build leaves, wood and roots, and to feed everything else, is <b>net primary productivity</b>: $\\text{NPP} = \\text{GPP} - R$. New matter made by consumers is <b>secondary productivity</b>.'
			],
			changes: ['− ground', '+ GPP bar', '+ split into R and NPP', '+ the equation'],
			metrics: { stage: 'climax', soil: 'deep', npp: 'GPP − R' },
			scene: { entities: productivity() }
		},
		{
			short: 'Which is richest?',
			chapter: 'explore',
			title: 'Rainforest, ocean, desert',
			body: [
				'Per square metre, a <b>tropical rainforest</b> makes roughly twenty times as much new plant matter in a year as open ocean or desert scrub. Light, warmth, water and nutrients all limit productivity, and the rainforest has plenty of light, warmth and water all year, with nutrients recycled fast.',
				'Open ocean has plenty of water and light at the surface, but little nitrogen or phosphorus. Deserts lack water.'
			],
			changes: ['− equation', '+ bars: NPP of seven ecosystems'],
			metrics: { stage: 'climax', soil: 'deep', npp: 'highest: rainforest' },
			scene: { entities: biomes() }
		},
		{
			short: 'The whole planet',
			chapter: 'insight',
			title: 'The planet’s yearly harvest',
			body: [
				'NCERT gives the net primary productivity of the whole biosphere as about <b>170 billion tonnes</b> of dry organic matter a year. The oceans cover about 70 % of the surface, yet make only about <b>55 billion tonnes</b> of it.',
				'Back to Krakatoa: as succession built soil and forest there, the island’s productivity rose from almost nothing toward that of a tropical forest.'
			],
			changes: ['− ecosystem bars', '+ the biosphere’s yearly NPP, split into ocean and land'],
			metrics: { stage: 'climax', soil: 'deep', npp: '≈ 170 billion t/yr' },
			scene: { entities: global() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Primary succession</b> starts with no soil: <b>pioneers</b> (lichens on rock, cyanobacteria on Krakatoa’s ash) → mosses → grasses → shrubs → trees.</li><li>Each <b>seral stage</b> makes way for the next; the end is a <b>climax community</b>.</li><li><b>Hydrarch</b> (water) and <b>xerarch</b> (dry rock) both head for <b>mesic</b> ground.</li><li><b>Secondary succession</b> is faster: the soil is already there.</li><li>$\\text{NPP} = \\text{GPP} - R$; rainforests make most per m²; biosphere ≈ 170 billion tonnes a year, oceans ≈ 55.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: if forests store so much carbon, can planting trees fix the climate?'
			},
			changes: ['~ the forest again'],
			metrics: { stage: 'climax', soil: 'deep', npp: '≈ 170 billion t/yr' },
			scene: { entities: sere(5) }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'A forest burns, but the soil survives. Compared with succession on new lava, the forest returns…',
			choices: [
				{ text: 'faster, because soil and many seeds are already there', correct: true },
				{ text: 'slower, because ash poisons the soil for ever' },
				{ text: 'at the same speed, starting again with lichens' }
			],
			explain: 'That is secondary succession; it skips the slow work of making soil.'
		},
		{
			kind: 'number',
			question:
				'A grassland’s plants make 2,500 g of organic matter per m² in a year by photosynthesis and use 1,000 g of it in respiration. What is its NPP, in g per m² per year?',
			answer: 1500,
			unit: 'g/m²/yr',
			explain: '$\\text{NPP} = \\text{GPP} - R = 2500 - 1000 = 1500$.'
		},
		{
			kind: 'choice',
			question: 'Why is the open ocean’s productivity per square metre so low?',
			choices: [
				{ text: 'There is no light in the ocean' },
				{ text: 'Ocean algae cannot photosynthesise' },
				{ text: 'Too much carbon dioxide' },
				{
					text: 'The sunlit surface water is short of nutrients such as nitrogen and phosphorus',
					correct: true
				}
			],
			explain: 'Light reaches the surface, but the nutrients plants need are scarce there.'
		},
		{
			kind: 'choice',
			question: 'Which organisms are typical pioneers on bare rock?',
			choices: [
				{ text: 'Large trees' },
				{ text: 'Lichens', correct: true },
				{ text: 'Grasses' },
				{ text: 'Floating water plants' }
			],
			explain: 'Lichens need no soil; their acids and remains start soil formation.'
		}
	]
};

export default lesson;
