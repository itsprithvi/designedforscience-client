import type { Entity, Tone } from '@dfs/engine';
import { group, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/botany/hooks/README.md (hook-beginner).
 *
 * Van Helmont's willow (published 1648; Campbell, Raven), the same figures as
 * photosynthesis-basics: a 5 lb willow grew to 169 lb 3 oz in five years in
 * 200 lb of dried soil, watered only with rainwater; the soil lost about 2 oz.
 * In kg: 2.27 kg → 76.74 kg, a gain of about 74 kg; soil 90.7 kg, lost about
 * 57 g. His fresh-mass figure includes the water in the wood.
 *
 * Elements in a typical plant's dry matter (Epstein's table, in Raven's
 * Biology of Plants and Taiz & Zeiger): carbon 45 %, oxygen 45 %, hydrogen
 * 6 %, nitrogen 1.5 %, potassium 1 %, the other minerals well under 1 % each.
 * So about 96 % of the dry mass is C, H and O from carbon dioxide and water,
 * and about 4 % is nitrogen and minerals taken up from the soil (Campbell
 * gives the same split: about 96 % organic, 4 % inorganic).
 *
 * The tree, pot and arrows are drawn from generic shapes. The growing tree
 * is a picture, not a growth curve: no tonnes are computed from the slider.
 */

type Entities = Record<string, Entity>;

/** Points of an ellipse. */
function ell(cx: number, cy: number, rx: number, ry: number, n = 28): number[] {
	const out: number[] = [];
	for (let i = 0; i < n; i++) {
		const a = (i / n) * Math.PI * 2;
		out.push(Math.round(cx + Math.cos(a) * rx), Math.round(cy + Math.sin(a) * ry));
	}
	return out;
}

/**
 * A mango-like tree standing on y = `ground`, about 300 wide and 280 tall at
 * k = 1. `k` scales it about its foot, so the same ids grow smoothly.
 */
function tree(x: number, ground: number, k: number): Entities {
	const w = (e: Entity): Entity => ({ ...e, scale: k, origin: [x, ground] });
	return {
		trunk: w(
			polygon([x - 16, ground, x + 16, ground, x + 10, ground - 130, x - 10, ground - 130], {
				tone: 'accent',
				fill: 0.45,
				width: 2
			})
		),
		br1: w(segment(x - 4, ground - 110, x - 60, ground - 160, { tone: 'accent', width: 6 })),
		br2: w(segment(x + 4, ground - 115, x + 66, ground - 165, { tone: 'accent', width: 6 })),
		crown1: w(polygon(ell(x - 70, ground - 190, 80, 60), { tone: 'result', fill: 0.35, width: 2 })),
		crown2: w(polygon(ell(x + 72, ground - 188, 80, 60), { tone: 'result', fill: 0.35, width: 2 })),
		crown3: w(polygon(ell(x, ground - 230, 95, 62), { tone: 'result', fill: 0.4, width: 2 }))
	};
}

// ── Step 1: a stone and a tree ──────────────────────────────────────────────

const metricsUnknown = { willow: '?', soil: '?', air: '?', minerals: '?' };
const WILLOW = { willow: 'about 74 kg', soil: 'about 57 g' };
const ANSWER = { ...WILLOW, air: 'about 96 %', minerals: 'about 4 %' };

function puzzle(): Entities {
	return {
		stone: polygon(ell(140, 340, 34, 22), { tone: 'given', fill: 0.6, width: 2 }),
		stoneT: text(140, 386, 'a mango stone', { size: 17 }),
		stoneT2: text(140, 410, 'fits in your hand', { size: 15, bold: false }),
		grow: segment(200, 330, 380, 280, { tone: 'muted', width: 3, arrow: 'end', dashed: true }),
		growT: text(290, 278, 'many years', { size: 16, tone: 'muted' }),
		...tree(590, 360, 1),
		ground: segment(420, 360, 770, 360, { tone: 'accent', width: 2 }),
		soilBed: polygon([420, 360, 770, 360, 770, 400, 420, 400], {
			tone: 'accent',
			fill: 0.12,
			width: 0
		}),
		treeT: text(595, 420, 'a mango tree: several tonnes', { size: 17 }),
		q: text(200, 90, 'Where did the tonnes', { size: 24, tone: 'unknown' }),
		q2: text(200, 124, 'come from?', { size: 24, tone: 'unknown' }),
		qMark: text(200, 196, '?', { size: 56, tone: 'unknown' })
	};
}

// ── Step 2: van Helmont's willow (toggle) ───────────────────────────────────

function willow(after: boolean): Entities {
	const x = 220;
	const rim = 290;
	const k = after ? 1 : 0.25;
	const w = (e: Entity): Entity => ({ ...e, scale: k, origin: [x, rim] });
	return {
		pot: polygon([x - 100, rim, x + 100, rim, x + 78, rim + 120, x - 78, rim + 120], {
			tone: 'accent',
			fill: 0.12,
			width: 2.5
		}),
		soilPot: polygon([x - 96, rim + 12, x + 96, rim + 12, x + 78, rim + 116, x - 78, rim + 116], {
			tone: 'accent',
			fill: 0.35,
			width: 0
		}),
		wTrunk: w(segment(x, rim + 6, x, rim - 120, { tone: 'accent', width: 9 })),
		wCrown: w(polygon(ell(x, rim - 170, 110, 75), { tone: 'result', fill: 0.35, width: 2 })),
		wHang1: w(segment(x - 80, rim - 140, x - 96, rim - 60, { tone: 'result', width: 3 })),
		wHang2: w(segment(x - 40, rim - 110, x - 50, rim - 40, { tone: 'result', width: 3 })),
		wHang3: w(segment(x + 40, rim - 110, x + 50, rim - 40, { tone: 'result', width: 3 })),
		wHang4: w(segment(x + 80, rim - 140, x + 96, rim - 60, { tone: 'result', width: 3 })),
		info: panel(
			430,
			after ? 110 : 130,
			340,
			after
				? ['Willow: about 76.7 kg', 'It gained about 74 kg', 'Dried soil: lost only about 57 g']
				: [
						'Willow sapling: about 2.3 kg',
						'Dried soil: about 90.7 kg',
						'Then five years of rainwater only'
					],
			{
				title: after ? 'Five years later' : 'Van Helmont, 1600s',
				size: 17,
				highlight: after ? 2 : undefined
			}
		)
	};
}

// ── Step 3: the tree grows (slider) ─────────────────────────────────────────

const TX = 300; // tree foot
const GROUND = 330;

/** Tree size for a given age, 0.2 (sapling) to 1: a picture, not data. */
const sizeAt = (years: number) => 0.2 + 0.8 * (1 - Math.exp(-years / 9));

function flows(years: number): Entities {
	const k = sizeAt(years);
	const top = GROUND - 280 * k;
	const flowing = years > 0;
	return {
		...tree(TX, GROUND, k),
		ground: segment(40, GROUND, 560, GROUND, { tone: 'accent', width: 2 }),
		soilBed: polygon([40, GROUND, 560, GROUND, 560, 420, 40, 420], {
			tone: 'accent',
			fill: 0.12,
			width: 0
		}),
		roots: {
			...polygon([TX - 50, GROUND + 50, TX, GROUND + 4, TX + 50, GROUND + 50], {
				open: true,
				tone: 'muted',
				width: 3
			}),
			scale: k,
			origin: [TX, GROUND]
		},
		co2: segment(560, 70, TX + 40, top + 40, {
			tone: 'muted',
			width: flowing ? 5 : 2,
			arrow: 'end',
			dashed: !flowing
		}),
		co2T: text(640, 60, 'carbon dioxide in', { size: 16, tone: 'muted' }),
		o2: segment(TX - 40, top + 40, 120, 70, {
			tone: 'error',
			width: flowing ? 4 : 2,
			arrow: 'end',
			dashed: !flowing
		}),
		o2T: text(110, 50, 'oxygen out', { size: 16, tone: 'error' }),
		water: segment(TX + 18, GROUND + 70, TX + 18, GROUND - 60 * k, {
			tone: 'blue',
			width: flowing ? 4 : 2,
			arrow: 'end',
			dashed: !flowing
		}),
		waterT: text(TX + 30, GROUND + 72, 'water up from the roots', {
			size: 16,
			tone: 'blue',
			anchor: 'start'
		}),
		age: text(680, 160, years === 0 ? 'a young sapling' : `after ${years} years`, { size: 20 }),
		ageNote: text(680, 196, 'sizes: a picture, not data', {
			size: 14,
			tone: 'muted',
			bold: false
		}),
		soilNote: text(680, 260, 'the soil level:', { size: 16, bold: false }),
		soilNote2: text(680, 286, 'hardly changes', { size: 17, tone: 'result' })
	};
}

// ── Step 4: what a dry tree is made of ──────────────────────────────────────

/** [label, percent, tone, where from] for a plant's dry matter. */
const ELEMENTS: [string, number, Tone, string][] = [
	['carbon', 45, 'muted', 'from carbon dioxide (air)'],
	['oxygen', 45, 'error', 'from carbon dioxide and water'],
	['hydrogen', 6, 'blue', 'from water'],
	['N + minerals', 4, 'accent', 'from the soil']
];

function dryMass(): Entities {
	const x0 = 60;
	const W = 680;
	const out: Entities = {
		title: text(400, 50, '100 g of dried plant matter, by element', { size: 20 })
	};
	let x = x0;
	ELEMENTS.forEach(([name, pct, tone], i) => {
		const w = (W * pct) / 100;
		out[`bar${i}`] = rect(x, 90, w, 70, { tone, fill: 0.45, width: 1.5 });
		if (pct >= 10) out[`pct${i}`] = text(x + w / 2, 125, `${name} ${pct} g`, { size: 17 });
		x += w;
	});
	// The two small slices are named underneath, with pointers.
	out.hPtr = segment(x0 + W * 0.93, 162, 520, 196, { tone: 'blue', width: 1.5 });
	out.hT = text(520, 210, 'hydrogen 6 g', { size: 16, tone: 'blue', anchor: 'end' });
	out.mPtr = segment(x0 + W * 0.98, 162, 730, 196, { tone: 'accent', width: 1.5 });
	out.mT = text(740, 210, 'N + minerals 4 g', { size: 16, tone: 'accent', anchor: 'end' });
	out.from = panel(
		60,
		250,
		420,
		[
			'carbon: from carbon dioxide in the air',
			'hydrogen: from water',
			'oxygen: from both',
			'nitrogen and minerals: from the soil'
		],
		{ title: 'Where each part came from', size: 16, lineH: 32, highlight: 0 }
	);
	out.sum1 = text(640, 300, 'air + water:', { size: 18, bold: false });
	out.sum2 = text(640, 334, 'about 96 g', { size: 24, tone: 'result' });
	out.sum3 = text(640, 380, 'soil: about 4 g', { size: 18, tone: 'accent' });
	out.src = text(640, 418, 'typical values (Epstein; Raven)', {
		size: 14,
		tone: 'muted',
		bold: false
	});
	return out;
}

// ── Step 5: the answer, back on the mango tree ──────────────────────────────

function answer(): Entities {
	return {
		...tree(250, 350, 1),
		ground: segment(40, 350, 470, 350, { tone: 'accent', width: 2 }),
		soilBed: polygon([40, 350, 470, 350, 470, 425, 40, 425], {
			tone: 'accent',
			fill: 0.12,
			width: 0
		}),
		air: segment(680, 110, 380, 150, { tone: 'muted', width: 6, arrow: 'end' }),
		airT: text(600, 70, 'carbon dioxide from the air:', { size: 17, tone: 'muted' }),
		airT2: text(600, 94, 'the carbon in the tree', { size: 16, tone: 'muted', bold: false }),
		sun: segment(700, 200, 390, 200, { tone: 'given', width: 3, arrow: 'end', dashed: true }),
		sunT: text(620, 226, 'sunlight: energy, not mass', { size: 16, tone: 'given' }),
		water: segment(470, 392, 274, 372, { tone: 'blue', width: 4, arrow: 'end' }),
		waterT: text(482, 392, 'water from the soil', { size: 16, tone: 'blue', anchor: 'start' }),
		minT: text(482, 418, 'minerals: a few %', { size: 15, tone: 'accent', anchor: 'start' })
	};
}

// ── Step 6: the Beginner layer ──────────────────────────────────────────────

function moduleCard(
	id: string,
	cx: number,
	top: number,
	tone: Tone,
	num: string,
	title: string[]
): Entities {
	const w = 230;
	const h = 150;
	const out: Entities = {
		[`${id}box`]: group(cx, top + h / 2, w, h, { style: 'box', tone, filled: true }),
		[`${id}band`]: polygon(
			[cx - w / 2, top, cx + w / 2, top, cx + w / 2, top + 40, cx - w / 2, top + 40],
			{ tone, fill: 0.6, width: 0 }
		),
		[`${id}num`]: text(cx, top + 20, num, { size: 22 })
	};
	const y0 = top + 95 - (title.length - 1) * 11;
	title.forEach((t, i) => {
		out[`${id}t${i}`] = text(cx, y0 + i * 22, t, { size: 16 });
	});
	return out;
}

const MODULES: [string, Tone, string[]][] = [
	['00', 'unknown', ['The living world', 'what “alive” means']],
	['01', 'teal', ['The cell', 'what plants are built of']],
	['02', 'result', ['The plant kingdom', 'algae to flowers']],
	['03', 'blue', ['How a plant lives', 'food, water, breath']],
	['04', 'error', ['Flowers, seeds', 'and fruits']],
	['05', 'given', ['Plants in', 'ecosystems']]
];

function recap(): Entities {
	let out: Entities = {};
	MODULES.forEach(([num, tone, title], i) => {
		const cx = 150 + (i % 3) * 250;
		const top = i < 3 ? 30 : 205;
		out = { ...out, ...moduleCard(`m${num}`, cx, top, tone, num, title) };
	});
	out.oneLine = text(400, 405, 'A tree is mostly built from air, by light', {
		size: 20,
		tone: 'result'
	});
	return out;
}

// ── Lesson ──────────────────────────────────────────────────────────────────

const lesson: LessonInput = {
	id: 'hook-beginner',
	title: 'The tree made of air',
	summary:
		'A seed that fits in your hand becomes a tree of several tonnes, and the soil hardly goes down. Where did the tonnes come from?',
	level: 'beginner',
	minutes: 3,
	version: 1,
	requires: [],
	metrics: [
		{ key: 'willow', label: 'Willow gained' },
		{ key: 'soil', label: 'Soil lost' },
		{ key: 'air', label: 'Dry mass from air + water' },
		{ key: 'minerals', label: 'Dry mass from soil' }
	],
	steps: [
		{
			short: 'The puzzle',
			chapter: 'problem',
			title: 'A stone that becomes tonnes',
			body: [
				'Plant a mango stone, a seed that fits in your hand. Wait many years. It becomes a tree weighing <b>several tonnes</b>.',
				'Yet the ground around the tree has not sunk into a pit. So where did all that mass come from: the soil, the water, the air or the sunlight?'
			],
			changes: ['+ mango stone', '+ grown tree', '+ question'],
			metrics: metricsUnknown,
			scene: { entities: puzzle() }
		},
		{
			short: 'Weigh the soil',
			chapter: 'prove',
			title: 'A willow in a pot',
			body: [
				'In the 1600s, Jan Baptist van Helmont tested the soil idea. He dried and weighed the soil in a big pot, planted a willow sapling and gave it only rainwater for five years.',
				'Switch to <b>five years later</b>. The willow gained about 74 kg. The soil lost only about 57 g, about the mass of a hen’s egg.'
			],
			callout: {
				kind: 'insight',
				text: 'Van Helmont decided the mass came from the water. He was partly right: he weighed the willow fresh, and fresh wood holds a lot of water. He could not have known that a gas from the air was the main ingredient.'
			},
			changes: ['− mango tree', '+ pot of dried soil', '+ willow', '+ toggle'],
			metrics: metricsUnknown,
			interact: {
				kind: 'toggle',
				key: 'when',
				label: 'Willow',
				value: 'start',
				options: [
					{ value: 'start', label: 'At the start' },
					{ value: 'after', label: 'Five years later' }
				]
			},
			scene: { entities: willow(false) },
			live: (v) => {
				const after = String(v.when) === 'after';
				return {
					scene: { entities: willow(after) },
					metrics: after ? { ...metricsUnknown, ...WILLOW } : metricsUnknown
				};
			}
		},
		{
			short: 'Grow a tree',
			chapter: 'explore',
			title: 'What goes in and out',
			body: [
				'Drag the slider to grow a tree. Through tiny pores in its leaves, <b>carbon dioxide</b> from the air goes in and oxygen comes out. Water rises from the roots.',
				'The leaves use the energy in sunlight to join carbon dioxide and water into sugar. Almost everything in the tree is then built from that sugar.'
			],
			changes: ['− willow and pot', '+ tree on open ground', '+ gas and water arrows', '+ slider'],
			metrics: { ...metricsUnknown, ...WILLOW },
			interact: {
				kind: 'slider',
				controls: [{ key: 'years', label: 'Years', min: 0, max: 30, step: 1, value: 0 }]
			},
			scene: { entities: flows(0) },
			live: (v) => {
				const years = Math.min(30, Math.max(0, Math.round(Number(v.years))));
				return {
					scene: { entities: flows(years) },
					metrics: { ...metricsUnknown, ...WILLOW }
				};
			}
		},
		{
			short: 'Dry it, count it',
			chapter: 'derive',
			title: 'What a dried plant is made of',
			body: [
				'Dry a plant completely and sort its mass by element. About <b>45 % is carbon</b>, and almost all of that carbon came from carbon dioxide in the air (a tiny amount was in the seed).',
				'Add the hydrogen and oxygen from water and carbon dioxide, and about <b>96 %</b> of the dry mass came from air and water. Only about 4 % is nitrogen and minerals from the soil.'
			],
			changes: ['− tree', '+ bar of 100 g of dry plant matter', '+ where each part came from'],
			metrics: ANSWER,
			scene: { entities: dryMass() }
		},
		{
			short: 'The answer',
			chapter: 'insight',
			title: 'A tree is mostly air',
			body: [
				'So the mango tree is mostly <b>carbon dioxide and water</b>, joined together using the energy of sunlight. Water also makes up much of a living tree’s weight. The soil gives only a small share: minerals that matter, but weigh little.',
				'Sunlight is energy, not matter. It drives the building but adds no mass.'
			],
			callout: {
				kind: 'warn',
				text: '“Plants eat soil” is one of the most common wrong ideas in science, even among university graduates. Soil gives water and minerals; most of the dry mass comes out of the air.'
			},
			changes: ['− bar', '+ mango tree', '+ arrows for air, light, water and minerals'],
			metrics: ANSWER,
			scene: { entities: answer() }
		},
		{
			short: 'Your Beginner path',
			chapter: 'recap',
			title: 'What you’ll learn next',
			body: [
				'You just followed matter from the air into a tree. The Beginner layer shows how all of this works: what “alive” means, the cell, the groups of plants, how a plant feeds, drinks and breathes, flowers and seeds, and plants in food webs and cycles.',
				'<b>Plants build themselves from air and water, using light.</b>'
			],
			callout: {
				kind: 'next',
				text: 'Start with a puzzle: a fire grows and uses oxygen, a dry seed does nothing for years. Which one is alive?'
			},
			changes: ['− tree', '+ module cards'],
			metrics: ANSWER,
			scene: { entities: recap() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'A pumpkin grows from a small seed to 20 kg in one summer. Where did most of its dry mass come from?',
			choices: [
				{ text: 'Minerals in the soil' },
				{ text: 'Carbon dioxide from the air, plus water', correct: true },
				{ text: 'Sunlight turned into matter' },
				{ text: 'Compost the gardener added' }
			],
			explain:
				'About 96 % of a plant’s dry mass is carbon, hydrogen and oxygen built from carbon dioxide and water; soil gives only a few % as minerals.'
		},
		{
			kind: 'choice',
			question:
				'Van Helmont’s willow gained about 74 kg while its soil lost about 57 g. What does this show?',
			choices: [
				{ text: 'The willow did not get its mass from the soil', correct: true },
				{ text: 'Willows need no minerals at all' },
				{ text: 'The soil was not weighed carefully enough' }
			],
			explain:
				'A loss of grams against a gain of tens of kilograms rules out the soil as the main source; the small loss was minerals the willow really did need.'
		},
		{
			kind: 'choice',
			question: 'What does sunlight give a growing tree?',
			choices: [
				{ text: 'Most of its mass' },
				{ text: 'The carbon in its wood' },
				{ text: 'Nothing; trees grow the same in the dark' },
				{ text: 'The energy to join carbon dioxide and water into sugar', correct: true }
			],
			explain:
				'Light is energy, not matter: it powers photosynthesis, while the atoms come from carbon dioxide and water.'
		}
	]
};

export default lesson;
