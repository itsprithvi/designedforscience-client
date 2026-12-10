import type { Entity, Tone } from '@dfs/engine';
import { leafSection } from '@dfs/kit-bio-2d';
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
 * Course map: curriculum/botany/README.md, module 13, plants-and-climate.
 * Facts (Campbell; IPCC AR6 WG1 ch. 5; Global Carbon Project, Global Carbon
 * Budget 2023–2024):
 * - Dry wood is roughly half carbon by mass. Each tonne of carbon in CO₂
 *   corresponds to 44/12 ≈ 3.67 tonnes of CO₂. So 1 t dry wood ≈ 0.5 t C
 *   ≈ 1.8 t CO₂ taken from the air.
 * - Worldwide, soils hold more carbon than all living plants.
 * - How much CO₂ a tree takes up in a year varies hugely with species, age,
 *   climate, soil and water: no single figure is given.
 * - Forest carbon stock rises fast in young forest and levels off with age
 *   (curve drawn as shape only).
 * - Higher CO₂ raises photosynthesis more in C3 plants (rubisco fixes more,
 *   less photorespiration) than in C4 plants, which already concentrate CO₂
 *   round rubisco. Heat and drought close stomata; drought, heat and fire can
 *   turn forests from sinks into sources. Curves are shape only.
 * - Mangroves and peatlands store carbon in waterlogged, low-oxygen soils
 *   where decay is slow, built up over very long times; draining or clearing
 *   releases it. The Sundarbans (India and Bangladesh) is one of the largest
 *   mangrove forests in the world.
 * - Fossil CO₂ emissions about 37 billion tonnes a year in the mid-2020s
 *   (Global Carbon Project). Of all CO₂ people release, roughly half stays in
 *   the air, about a quarter is taken up by the oceans and about a quarter to
 *   a third by land plants and soils (decade averages, rounded).
 * - A widely reported 2019 study estimated room for roughly a trillion more
 *   trees; other scientists judged its carbon estimate too high. Its numbers
 *   are not used.
 * Built from generic shapes: tree, carbon pools, graphs, peat profile, scale
 * bars. The leaf section is from the bio kit.
 */

type Entities = Record<string, Entity>;

function tree(id: string, x: number, base: number, s: number, tone: Tone = 'result'): Entities {
	return {
		[`${id}T`]: rect(x - 8 * s, base - 110 * s, 16 * s, 110 * s, {
			tone: 'accent',
			fill: 0.6,
			width: 1.5
		}),
		[`${id}C`]: circle(x, base - 150 * s, 60 * s, { tone, filled: true })
	};
}

function opening(): Entities {
	const out: Entities = {
		ground: segment(40, 380, 470, 380, { tone: 'accent', width: 2 }),
		head: text(400, 40, '“Plant a trillion trees”', { size: 20 }),
		q: text(620, 210, '?', { size: 60, tone: 'unknown' }),
		qT: text(620, 290, 'how much CO₂', { size: 16 }),
		qT2: text(620, 315, 'can they take back?', { size: 16 }),
		co2: text(620, 130, 'CO₂ from fuels', { size: 16, tone: 'muted' })
	};
	for (let i = 0; i < 5; i++)
		Object.assign(out, tree(`t${i}`, 80 + i * 85, 380, 0.75 + (i % 2) * 0.2));
	return out;
}

function woodMaths(shown: number): Entities {
	return {
		...tree('big', 180, 390, 1.6),
		ground: segment(40, 390, 330, 390, { tone: 'accent', width: 2 }),
		sun: circle(60, 70, 24, { tone: 'given', filled: true }),
		co2in: segment(330, 110, 240, 140, { tone: 'muted', width: 2.5, arrow: 'end' }),
		co2T: text(335, 100, 'CO₂ in', { size: 15, anchor: 'start', tone: 'muted' }),
		calc: panel(
			400,
			110,
			370,
			[
				'1 tonne of dry wood',
				'≈ 0.5 tonne of carbon',
				'$\\times \\tfrac{44}{12}$ (mass of $\\ce{CO2}$ per carbon)',
				'≈ 1.8 tonnes of $\\ce{CO2}$ from the air'
			],
			{
				title: 'Carbon locked in wood',
				size: 16,
				lineH: 36,
				shown,
				highlight: shown >= 4 ? 3 : undefined
			}
		)
	};
}

function pools(): Entities {
	const lab = (
		id: string,
		x: number,
		y: number,
		tx: number,
		ty: number,
		t: string,
		tone: Tone
	): Entities => ({
		[`${id}L`]: segment(tx, ty, x, y, { tone: 'muted', width: 1.5 }),
		[`${id}T`]: text(tx + (tx > 400 ? 8 : -8), ty, t, {
			size: 15,
			anchor: tx > 400 ? 'start' : 'end',
			tone
		})
	});
	return {
		...tree('big', 400, 260, 1),
		soil: rect(40, 260, 720, 150, { tone: 'accent', fill: 0.3, width: 0 }),
		surface: segment(40, 260, 760, 260, { tone: 'accent', width: 2 }),
		r1: segment(400, 260, 340, 330, { tone: 'accent', width: 4 }),
		r2: segment(400, 260, 460, 340, { tone: 'accent', width: 4 }),
		r3: segment(400, 260, 400, 350, { tone: 'accent', width: 4 }),
		litter: rect(250, 252, 300, 8, { tone: 'given', fill: 0.6, width: 0 }),
		...lab('lv', 440, 100, 560, 80, 'leaves', 'result'),
		...lab('wd', 408, 205, 560, 190, 'trunk and branches', 'accent'),
		...lab('li', 300, 256, 220, 220, 'fallen leaves', 'given'),
		...lab('rt', 345, 325, 220, 330, 'roots', 'accent'),
		...lab('sl', 560, 380, 600, 395, 'soil carbon', 'accent'),
		note: text(400, 30, 'Worldwide, soils hold more carbon than all living plants.', { size: 15 })
	};
}

const G: Frame = { x: 110, y: 80, w: 560, h: 270, xmin: 0, xmax: 100, ymin: 0, ymax: 100 };
function growth(): Entities {
	const pts: number[] = [];
	for (let t = 0; t <= 100; t += 2)
		pts.push(t, Math.round((100 / (1 + Math.exp(-(t - 30) / 9))) * 10) / 10);
	return {
		ax: axes(G, { xstep: 20, ystep: 20, xlabel: 'forest age (years)', ylabel: 'carbon stored' }),
		curve: plot(G, pts, { tone: 'result', width: 3 }),
		head: text(400, 28, 'Carbon stored in a growing forest (shape only)', { size: 18 }),
		fast: text(330, 200, 'young forest: stores fast', {
			size: 15,
			tone: 'result',
			anchor: 'start'
		}),
		slow: text(560, 110, 'old forest: holds a lot,', { size: 15, tone: 'given' }),
		slow2: text(560, 132, 'adds less each year', { size: 15, tone: 'given', bold: false })
	};
}

const P: Frame = { x: 110, y: 80, w: 560, h: 270, xmin: 0, xmax: 1000, ymin: 0, ymax: 45 };
function co2Curves(): Entities {
	const c3: number[] = [];
	const c4: number[] = [];
	for (let c = 0; c <= 1000; c += 20) {
		c3.push(c, c < 50 ? 0 : Math.round(40 * (1 - Math.exp(-(c - 50) / 350)) * 10) / 10);
		c4.push(c, c < 10 ? 0 : Math.round(30 * (1 - Math.exp(-(c - 10) / 80)) * 10) / 10);
	}
	const nowX = P.x + (420 / 1000) * P.w;
	return {
		ax: axes(P, {
			xstep: 200,
			ystep: 10,
			xlabel: 'CO₂ in the air (ppm)',
			ylabel: 'photosynthesis rate'
		}),
		c3: plot(P, c3, { tone: 'result', width: 3 }),
		c4: plot(P, c4, { tone: 'given', width: 3, dashed: true }),
		c3T: text(600, 110, 'C3: wheat, rice, most trees', { size: 15, tone: 'result' }),
		c4T: text(560, 205, 'C4: maize, sugarcane', { size: 15, tone: 'given' }),
		now: segment(nowX, 80, nowX, 350, { tone: 'muted', width: 1.5, dashed: true }),
		nowT: text(nowX - 6, 95, 'today ≈ 420', { size: 14, anchor: 'end', bold: false }),
		head: text(400, 28, 'More CO₂, more photosynthesis? (shape only)', { size: 18 })
	};
}

function drought(open: number): Entities {
	return {
		ls: leafSection(225, 230, {
			stomaOpen: open,
			gases: open > 0.5,
			labels: ['stoma', 'guardCell']
		}),
		h1: text(665, 140, open > 0.5 ? 'cool, moist day' : 'hot, dry spell', {
			size: 17,
			tone: open > 0.5 ? 'blue' : 'error'
		}),
		h2: text(665, 175, open > 0.5 ? 'stomata open' : 'stomata close', { size: 15, bold: false }),
		h3: text(665, 205, open > 0.5 ? 'CO₂ flows in' : 'little CO₂ gets in', {
			size: 15,
			bold: false
		}),
		h4: text(665, 300, 'drought, heat, fire:', { size: 15, tone: 'error' }),
		h5: text(665, 325, 'forests can release carbon', { size: 15, bold: false, tone: 'error' })
	};
}

function blueCarbon(): Entities {
	const layer = (id: string, x: number, y: number, h: number, tone: Tone, f: number): Entities => ({
		[id]: rect(x, y, 300, h, { tone, fill: f, width: 0 })
	});
	const out: Entities = {
		head: text(400, 36, 'Carbon kept in wet, airless soil', { size: 18 }),
		mT: text(210, 75, 'mangrove (Sundarbans)', { size: 16 }),
		pT: text(590, 75, 'peatland', { size: 16 }),
		...layer('mWater', 60, 230, 30, 'blue', 0.3),
		...layer('mMud', 60, 260, 130, 'accent', 0.55),
		...layer('pBog', 440, 230, 20, 'result', 0.5),
		...layer('pPeat', 440, 250, 140, 'accent', 0.7),
		mudT: text(210, 330, 'carbon-rich mud', { size: 15 }),
		peatT: text(590, 325, 'peat: plants that never rotted', { size: 15 }),
		why: text(
			400,
			420,
			'little oxygen → decomposers work slowly → carbon builds up for centuries',
			{
				size: 15,
				tone: 'given'
			}
		)
	};
	for (let i = 0; i < 3; i++) {
		const x = 110 + i * 100;
		out[`mS${i}`] = segment(x, 230, x, 140, { tone: 'accent', width: 5 });
		out[`mC${i}`] = circle(x, 130, 30, { tone: 'result', filled: true });
		out[`mR${i}`] = polygon([x - 25, 260, x, 205, x + 25, 260], {
			tone: 'accent',
			fill: 0,
			width: 2,
			open: true
		});
	}
	for (let i = 0; i < 8; i++)
		out[`pM${i}`] = polygon([460 + i * 36, 230, 470 + i * 36, 212, 480 + i * 36, 230], {
			tone: 'result',
			fill: 0.7,
			width: 1
		});
	return out;
}

function scale(): Entities {
	const W = 640;
	return {
		head: text(400, 40, 'Where the CO₂ people release each year ends up (rough shares)', {
			size: 17
		}),
		all: rect(80, 90, W, 60, { tone: 'muted', fill: 0.3, width: 2 }),
		allT: text(400, 120, 'released by fuels and forest clearing', { size: 16 }),
		air: rect(80, 200, W / 2, 60, { tone: 'error', fill: 0.35, width: 2 }),
		airT: text(80 + W / 4, 230, 'about half: stays in the air', { size: 15 }),
		sea: rect(80 + W / 2, 200, W / 4, 60, { tone: 'blue', fill: 0.4, width: 2 }),
		seaT: text(80 + (5 * W) / 8, 230, 'oceans ≈ ¼', { size: 15 }),
		land: rect(80 + (3 * W) / 4, 200, W / 4, 60, { tone: 'result', fill: 0.4, width: 2 }),
		landT: text(80 + (7 * W) / 8, 230, 'land plants ≈ ¼', { size: 15 }),
		fuel: text(400, 320, 'Fossil fuels alone: about 37 billion tonnes of CO₂ a year (mid-2020s)', {
			size: 16,
			tone: 'error'
		}),
		note: text(400, 360, 'New trees can enlarge the green share, slowly, over decades.', {
			size: 16,
			tone: 'result'
		})
	};
}

function balance(): Entities {
	return {
		...tree('a', 120, 300, 0.9),
		...tree('b', 210, 300, 1.1),
		ground: segment(40, 300, 300, 300, { tone: 'accent', width: 2 }),
		list: panel(
			340,
			70,
			430,
			[
				'1. keep existing forests, mangroves, peat',
				'2. plant the right tree in the right place',
				'3. cut fossil-fuel emissions',
				'trees help; they cannot do it alone'
			],
			{ title: 'What the evidence supports', size: 16, lineH: 40, highlight: 3 }
		)
	};
}

const lesson: LessonInput = {
	id: 'plants-and-climate',
	title: 'Can trees save the climate?',
	summary:
		'Campaigns promise to fix the climate by planting a trillion trees. Work out how much carbon wood holds, where forests keep it, how heat and extra CO₂ change photosynthesis, and why trees help but cannot do it alone.',
	level: 'advanced',
	minutes: 10,
	version: 1,
	requires: ['succession-and-productivity', 'carbon-cycle', 'c4-and-cam'],
	metrics: [
		{ key: 'store', label: 'Stored in' },
		{ key: 'limit', label: 'Limits' },
		{ key: 'verdict', label: 'Verdict' }
	],
	goals: [
		{ text: 'Calculate the CO₂ locked in a mass of wood', step: 2 },
		{ text: 'Name where forest carbon is stored', step: 3 },
		{ text: 'Compare how C3 and C4 plants respond to more CO₂', step: 5 },
		{ text: 'Explain why mangroves and peat store carbon so long', step: 7 },
		{ text: 'Judge what trees can and cannot do', step: 9 }
	],
	steps: [
		{
			short: 'A trillion trees?',
			chapter: 'problem',
			title: 'Plant our way out?',
			body: [
				'In 2019 a widely reported study suggested the world had room for about a trillion more trees, and campaigns took up the idea. Other scientists replied that the carbon it promised was overestimated.',
				'Every tree takes carbon dioxide from the air as it grows. <b>How much can trees really take back?</b>'
			],
			changes: ['+ a row of trees', '+ CO₂ from fuels, ?'],
			metrics: { store: '?', limit: '?', verdict: '?' },
			scene: { entities: opening() }
		},
		{
			short: 'Wood is carbon',
			chapter: 'derive',
			title: 'Weighing the carbon in wood',
			body: [
				'A tree builds its wood from sugar made in photosynthesis, and that carbon came from the air. Dry wood is <b>roughly half carbon</b> by mass.',
				'Each carbon atom (mass 12) came from one molecule of $\\ce{CO2}$ (mass 44). So a tonne of dry wood holds about 0.5 tonne of carbon, which was taken out of the air as $0.5 \\times \\frac{44}{12} \\approx$ <b>1.8 tonnes of carbon dioxide</b>.'
			],
			changes: ['− row of trees', '+ one big tree', '+ the calculation, line by line'],
			metrics: { store: 'wood', limit: '?', verdict: '?' },
			scene: { entities: woodMaths(4) }
		},
		{
			short: 'Where it’s kept',
			chapter: 'explore',
			title: 'Not only in the trunk',
			body: [
				'A forest stores carbon in leaves, trunks, branches and roots, in fallen leaves, and in the <b>soil</b>, where dead roots and leaf litter turn into dark organic matter. Worldwide, soils hold more carbon than all living plants.',
				'Cutting or burning a forest releases carbon from all of these, not only the wood.'
			],
			changes: ['− calculation', '+ tree with roots and soil', '+ five labelled carbon stores'],
			metrics: { store: 'wood, roots, soil', limit: '?', verdict: '?' },
			scene: { entities: pools() }
		},
		{
			short: 'How fast?',
			chapter: 'explore',
			title: 'No single number per tree',
			body: [
				'How much a tree takes up in a year depends on its species, age, climate, soil and water: a fast-growing tropical tree and a slow tree on a cold mountain differ hugely, so beware of any one figure.',
				'A young forest stores carbon fast for a few decades. An old forest adds less each year but <b>holds a great deal</b>, built up over centuries.'
			],
			changes: ['− tree', '+ graph: carbon stored as a forest ages (shape only)'],
			metrics: { store: 'wood, roots, soil', limit: 'decades to grow', verdict: '?' },
			scene: { entities: growth() }
		},
		{
			short: 'More CO₂',
			chapter: 'explore',
			title: 'Does extra CO₂ feed plants?',
			body: [
				'Carbon dioxide can be a <b>limiting factor</b> for photosynthesis. In <b>C3 plants</b> (wheat, rice, most trees) rubisco fixes more CO₂ when there is more of it, and wastes less in photorespiration, so photosynthesis speeds up.',
				'<b>C4 plants</b> (maize, sugarcane) already concentrate CO₂ around rubisco, so extra CO₂ in the air helps them much less. Other limits soon take over: water, nitrogen, temperature.'
			],
			changes: ['− forest graph', '+ photosynthesis rate against CO₂ for C3 and C4 plants'],
			metrics: { store: 'wood, roots, soil', limit: 'water, nitrogen, heat', verdict: '?' },
			scene: { entities: co2Curves() }
		},
		{
			short: 'Heat and drought',
			chapter: 'insight',
			title: 'When the leaf shuts its doors',
			body: [
				'In heat and drought, guard cells lose water and the <b>stomata close</b>, saving the plant’s water but shutting out carbon dioxide. Photosynthesis slows.',
				'Severe droughts, heat waves and fires can kill trees, and then the forest gives carbon back to the air. A warmer world can make forests weaker stores, not stronger ones.'
			],
			changes: ['− graph', '+ leaf in section with its stomata closed'],
			metrics: { store: 'wood, roots, soil', limit: 'drought, heat, fire', verdict: '?' },
			scene: { entities: drought(0) }
		},
		{
			short: 'Mangroves and peat',
			chapter: 'explore',
			title: 'Carbon in wet ground',
			body: [
				'In <b>mangroves</b>, such as the Sundarbans shared by India and Bangladesh, one of the largest mangrove forests in the world, the mud is waterlogged and low in oxygen. Decomposers work slowly, so dead roots and leaves pile up as carbon-rich mud.',
				'<b>Peatlands</b> are bogs where dead plants have built up undecayed for thousands of years. Draining peat or clearing mangroves lets oxygen in, and the stored carbon returns to the air.'
			],
			changes: ['− leaf', '+ mangrove and peat soils', '+ why their carbon stays'],
			metrics: { store: 'wood, soil, mud, peat', limit: 'drought, heat, fire', verdict: '?' },
			scene: { entities: blueCarbon() }
		},
		{
			short: 'The scale',
			chapter: 'prove',
			title: 'Trees against the exhausts',
			body: [
				'Burning fossil fuels releases about <b>37 billion tonnes</b> of carbon dioxide a year (mid-2020s figures). Of all the carbon dioxide people release, roughly half stays in the air, about a quarter dissolves in the oceans, and land plants and soils take up roughly a quarter.',
				'New forests could raise the land’s share, but they take decades to grow, need land that also grows food, and can burn.'
			],
			changes: ['− soils', '+ bar: CO₂ released each year, split into air, oceans and land'],
			metrics: {
				store: 'wood, soil, mud, peat',
				limit: 'drought, heat, fire',
				verdict: 'helps, not enough'
			},
			scene: { entities: scale() }
		},
		{
			short: 'The verdict',
			chapter: 'insight',
			title: 'What trees can and cannot do',
			body: [
				'Keeping forests, mangroves and peat that exist already protects carbon stored over centuries. Planting helps where trees belong, with local species, but planting trees on natural grassland or draining peat to plant them can do harm.',
				'Trees are part of the answer. The rest is cutting the emissions themselves.'
			],
			callout: {
				kind: 'warn',
				text: 'Planting trees alone cannot cancel fossil-fuel emissions: the carbon in coal and oil took millions of years to bury, and today’s land plants already take up only about a quarter of what people release.'
			},
			changes: ['− bars', '+ two trees', '+ what the evidence supports'],
			metrics: {
				store: 'wood, soil, mud, peat',
				limit: 'drought, heat, fire',
				verdict: 'helps, not enough'
			},
			scene: { entities: balance() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Dry wood is about half carbon: 1 tonne ≈ 1.8 tonnes of $\\ce{CO2}$ taken from the air.</li><li>Forests store carbon in wood, roots, litter and <b>soil</b>; uptake per tree varies hugely.</li><li>More $\\ce{CO2}$ speeds <b>C3</b> photosynthesis more than <b>C4</b>; drought and heat <b>close stomata</b>.</li><li><b>Mangroves</b> and <b>peatlands</b> keep carbon in waterlogged, low-oxygen soil.</li><li>Land plants take up roughly a quarter of what people release: trees help, but <b>emissions must fall</b>.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: Mendel counted 5,474 round and 1,850 wrinkled peas. Is that really 3 : 1?'
			},
			changes: ['~ the trees again'],
			metrics: {
				store: 'wood, soil, mud, peat',
				limit: 'drought, heat, fire',
				verdict: 'helps, not enough'
			},
			scene: { entities: opening() }
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'A felled tree contains 4 tonnes of dry wood. Taking wood as half carbon, about how many tonnes of CO₂ did it take from the air? (CO₂ = 44, C = 12)',
			answer: 7.3,
			tolerance: 0.15,
			unit: 'tonnes',
			explain:
				'$4 \\times 0.5 = 2$ tonnes of carbon; $2 \\times \\frac{44}{12} \\approx 7.3$ tonnes of $\\ce{CO2}$.'
		},
		{
			kind: 'choice',
			question:
				'CO₂ in the air rises further. Which crop’s photosynthesis is likely to gain the most?',
			choices: [
				{ text: 'Maize, a C4 plant' },
				{ text: 'Wheat, a C3 plant', correct: true },
				{ text: 'Both gain equally' }
			],
			explain:
				'C4 plants already concentrate CO₂ around rubisco, so extra CO₂ helps C3 plants more.'
		},
		{
			kind: 'choice',
			question: 'Why does draining a peat bog release carbon dioxide?',
			choices: [
				{ text: 'Water contains carbon dioxide' },
				{ text: 'Peat plants start photosynthesising' },
				{
					text: 'Oxygen gets in, and decomposers break down the stored dead plants',
					correct: true
				},
				{ text: 'The bog dries and turns into coal' }
			],
			explain: 'Waterlogging kept oxygen out and decay slow; draining lets decay resume.'
		},
		{
			kind: 'choice',
			question:
				'A company says planting trees makes its coal power station carbon neutral. What is the strongest objection?',
			choices: [
				{
					text: 'Trees store carbon only slowly and can burn or die, while the coal’s carbon was locked away for millions of years',
					correct: true
				},
				{ text: 'Trees give out more CO₂ than they take in' },
				{ text: 'Trees do not contain carbon' }
			],
			explain:
				'Tree carbon is slow to build and easily lost; fossil carbon was stored on a far longer timescale.'
		}
	]
};

export default lesson;
