import type { Entity } from '@dfs/engine';
import { organelle, plant } from '@dfs/kit-bio-2d';
import { panel, polygon, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/botany/README.md, module 03, photosynthesis-basics.
 *
 * Van Helmont's willow (published 1648; Campbell, Raven): a 5 lb willow grew
 * to 169 lb 3 oz in five years in 200 lb of dried soil, watered only with
 * rainwater; the soil lost about 2 oz. In kg (python3): 5 lb = 2.27 kg,
 * 169 lb 3 oz = 76.74 kg, gain 74.47 kg ≈ 74 kg; 200 lb = 90.7 kg;
 * 2 oz = 56.7 g ≈ 57 g. His fresh-mass figure includes the water in the wood.
 *
 * Balanced equation 6CO2 + 6H2O → C6H12O6 + 6O2: C 6 = 6, H 12 = 12,
 * O 12 + 6 = 18 = 6 + 12. Carbon in the sugar comes from CO2; the O2 given
 * off comes from water (taught later, in light-reactions: not stated here).
 * Dry plant matter is roughly half carbon (Raven: about 45 %).
 *
 * Trees and the pot are drawn from generic shapes.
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

/** A broad tree standing on y = `ground`, about 300 wide and 280 tall. */
function bigTree(x: number, ground: number): Entities {
	return {
		trunk: polygon([x - 16, ground, x + 16, ground, x + 10, ground - 130, x - 10, ground - 130], {
			tone: 'accent',
			fill: 0.45,
			width: 2
		}),
		br1: segment(x - 4, ground - 110, x - 60, ground - 160, { tone: 'accent', width: 6 }),
		br2: segment(x + 4, ground - 115, x + 66, ground - 165, { tone: 'accent', width: 6 }),
		crown1: polygon(ell(x - 70, ground - 190, 80, 60), { tone: 'result', fill: 0.35, width: 2 }),
		crown2: polygon(ell(x + 72, ground - 188, 80, 60), { tone: 'result', fill: 0.35, width: 2 }),
		crown3: polygon(ell(x, ground - 230, 95, 62), { tone: 'result', fill: 0.4, width: 2 })
	};
}

// ── Step 1: a stone and a tree ──────────────────────────────────────────────
function stoneAndTree(): Entities {
	return {
		stone: polygon(ell(150, 330, 34, 22), { tone: 'given', fill: 0.6, width: 2 }),
		stoneT: text(150, 380, 'a mango stone', { size: 17 }),
		stoneT2: text(150, 404, 'fits in your hand', { size: 15, bold: false }),
		grow: segment(210, 320, 400, 250, { tone: 'muted', width: 3, arrow: 'end', dashed: true }),
		growT: text(300, 250, 'years', { size: 16, tone: 'muted' }),
		...bigTree(590, 360),
		ground: segment(420, 360, 760, 360, { tone: 'accent', width: 2 }),
		treeT: text(590, 392, 'a mango tree: several tonnes', { size: 17 }),
		q: text(200, 80, 'Where did the mass come from?', { size: 22, tone: 'unknown' })
	};
}

// ── Steps 2–3: van Helmont's willow ─────────────────────────────────────────
function willow(grown: boolean): Entities {
	const x = 220;
	const rim = 290;
	const k = grown ? 1 : 0.25;
	const w = (e: Entity): Entity => ({ ...e, scale: k, origin: [x, rim] });
	return {
		pot: polygon([x - 100, rim, x + 100, rim, x + 78, rim + 120, x - 78, rim + 120], {
			tone: 'accent',
			fill: 0.12,
			width: 2.5
		}),
		soil: polygon([x - 96, rim + 12, x + 96, rim + 12, x + 78, rim + 116, x - 78, rim + 116], {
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
			grown ? 110 : 130,
			340,
			grown
				? ['Willow: about 76.7 kg', 'It gained about 74 kg', 'Dried soil: lost only about 57 g']
				: [
						'Willow sapling: about 2.3 kg',
						'Dried soil: about 90.7 kg',
						'Then 5 years of rainwater only'
					],
			{
				title: grown ? 'Five years later' : 'Van Helmont, 1600s',
				size: 17,
				highlight: grown ? 1 : undefined
			}
		)
	};
}

// ── Step 4: inputs ──────────────────────────────────────────────────────────
function inputs(phase: number): Entities {
	return {
		p: plant(330, 228, 'dicot', { arrows: ['light', 'co2', 'water', 'o2'], phase }),
		info: panel(
			590,
			110,
			190,
			['In: carbon dioxide', 'In: water', 'Energy: light', 'Out: oxygen'],
			{
				title: 'A leaf in sunlight',
				size: 16
			}
		)
	};
}

// ── Step 5: the chloroplast ─────────────────────────────────────────────────
function chloroplast(): Entities {
	return {
		c: organelle(420, 230, 'chloroplast', {
			labels: ['granum', 'stroma', 'starch'],
			names: {
				granum: 'stacks holding chlorophyll',
				stroma: 'stroma: sugar is built here',
				starch: 'starch grain'
			}
		}),
		scale: text(400, 400, 'One chloroplast, about 5–10 µm long; a leaf cell holds dozens', {
			size: 15,
			bold: false
		})
	};
}

// ── Step 6: word equation ───────────────────────────────────────────────────
function wordEquation(): Entities {
	return {
		eqIn: text(170, 190, 'carbon dioxide + water', { size: 24, tone: 'muted' }),
		eqArrow: segment(330, 190, 470, 190, { tone: 'result', width: 3, arrow: 'end' }),
		eqOver: text(400, 162, 'light', { size: 16, tone: 'given' }),
		eqUnder: text(400, 216, 'chlorophyll', { size: 16, tone: 'result' }),
		eqOut: text(620, 190, 'glucose + oxygen', { size: 24, tone: 'given' }),
		in1: text(170, 260, 'carbon dioxide: from the air', { size: 15, bold: false }),
		in2: text(170, 288, 'water: from the soil', { size: 15, bold: false }),
		out1: text(620, 260, 'glucose: a sugar, the plant’s food', { size: 15, bold: false }),
		out2: text(620, 288, 'oxygen: let out into the air', { size: 15, bold: false }),
		name: text(400, 380, 'photo = light, synthesis = putting together', {
			size: 17,
			tone: 'result'
		})
	};
}

// ── Step 7: balanced equation ───────────────────────────────────────────────
function balanced(): Entities {
	return {
		eq: text(400, 110, '$\\ce{6CO2 + 6H2O -> C6H12O6 + 6O2}$', { size: 28 }),
		count: table(
			180,
			180,
			[
				['Atom', 'Left side', 'Right side'],
				['carbon (C)', '6', '6'],
				['hydrogen (H)', '12', '12'],
				['oxygen (O)', '12 + 6 = 18', '6 + 12 = 18']
			],
			{ colW: [160, 140, 140], rowH: 44, header: true, size: 17 }
		),
		note: text(400, 400, 'Atoms are rearranged, never made or lost', { size: 17 })
	};
}

// ── Step 8: what glucose becomes ────────────────────────────────────────────
const FATES: [string, string, string, 'given' | 'result' | 'teal' | 'unknown' | 'accent'][] = [
	['starch', 'stored food', 'rice, potatoes', 'given'],
	['cellulose', 'cell walls', 'wood, cotton', 'result'],
	['sucrose', 'carried round', 'the plant', 'teal'],
	['proteins', 'need nitrogen', 'from the soil', 'unknown'],
	['fats and oils', 'stored in seeds', 'groundnut, mustard', 'accent']
];

function fates(): Entities {
	const out: Entities = {
		glu: text(400, 90, 'glucose', { size: 28, tone: 'given' }),
		gluT: text(400, 126, 'made in the leaves', { size: 15, bold: false })
	};
	FATES.forEach(([name, l1, l2, tone], i) => {
		const x = 90 + 155 * i;
		out[`a${i}`] = segment(400, 146, x, 262, { tone: 'muted', width: 2, arrow: 'end' });
		out[`n${i}`] = text(x, 290, name, { size: 18, tone });
		out[`l${i}`] = text(x, 322, l1, { size: 14, bold: false });
		out[`m${i}`] = text(x, 344, l2, { size: 14, bold: false });
	});
	out.note = text(400, 404, 'Almost everything in a plant is built from this sugar', { size: 17 });
	return out;
}

// ── Step 9: back to the mango tree ──────────────────────────────────────────
function answer(): Entities {
	return {
		...bigTree(250, 350),
		ground: segment(40, 350, 470, 350, { tone: 'accent', width: 2 }),
		soilBed: polygon([40, 350, 470, 350, 470, 425, 40, 425], {
			tone: 'accent',
			fill: 0.1,
			width: 0
		}),
		air: segment(660, 90, 380, 150, { tone: 'muted', width: 6, arrow: 'end' }),
		airT: text(560, 66, 'carbon dioxide from the air', { size: 17, tone: 'muted' }),
		airT2: text(600, 140, 'most of the dry mass', { size: 15, bold: false }),
		water: segment(450, 412, 274, 372, { tone: 'blue', width: 4, arrow: 'end' }),
		waterT: text(462, 412, 'water from the soil', { size: 16, tone: 'blue', anchor: 'start' }),
		min: segment(450, 378, 282, 360, { tone: 'accent', width: 1.5, arrow: 'end' }),
		minT: text(462, 378, 'minerals: a small part', { size: 16, tone: 'accent', anchor: 'start' })
	};
}

const lesson: LessonInput = {
	id: 'photosynthesis-basics',
	title: 'Photosynthesis: food from air and light',
	summary:
		'A mango stone fits in your hand; the tree it becomes weighs tonnes. The mass did not come from the soil. It came out of the air, built into sugar by light.',
	level: 'beginner',
	minutes: 9,
	version: 1,
	requires: ['roots-stems-leaves', 'organelles'],
	metrics: [
		{ key: 'gain', label: 'Willow gained' },
		{ key: 'soil', label: 'Soil lost' },
		{ key: 'source', label: 'Mass mostly from' }
	],
	goals: [
		{ text: 'Explain what van Helmont’s willow showed, and what he got wrong', step: 3 },
		{ text: 'Name what photosynthesis uses and makes', step: 6 },
		{ text: 'Check that the photosynthesis equation balances', step: 7 },
		{ text: 'Say what a plant builds from glucose', step: 8 }
	],
	steps: [
		{
			short: 'A stone, a tree',
			chapter: 'problem',
			title: 'Where does a tree’s mass come from?',
			body: [
				'A mango stone fits in your hand. Plant it, wait some decades, and you have a tree that weighs several tonnes: trunk, branches, thousands of leaves.',
				'All that mass came from somewhere. Most people guess the soil. <b>Where did it really come from?</b>'
			],
			changes: ['+ a mango stone', '+ a grown mango tree', '+ the question'],
			metrics: { gain: '?', soil: '?', source: '?' },
			scene: { entities: stoneAndTree() }
		},
		{
			short: 'A willow in a pot',
			chapter: 'prove',
			title: 'An experiment from the 1600s',
			body: [
				'The Flemish scientist Jan Baptist van Helmont tested the soil idea. He dried and weighed some soil, about 90.7 kg, and planted a willow sapling of about 2.3 kg in it.',
				'For five years he gave it nothing but rainwater, and kept the pot covered so no dust could fall in.'
			],
			changes: ['− stone and tree', '+ a pot of weighed soil', '+ a small willow'],
			metrics: { gain: '?', soil: '?', source: '?' },
			scene: { entities: willow(false) }
		},
		{
			short: 'Five years later',
			chapter: 'prove',
			title: 'The tree gained 74 kg; the soil lost 57 g',
			body: [
				'After five years the willow weighed about 76.7 kg: a gain of <b>about 74 kg</b>. He dried and weighed the soil again. It had lost only <b>about 57 g</b>.',
				'So the tree’s new mass did not come from the soil. Van Helmont concluded it came from the water. That was only partly right: he never thought of the air.'
			],
			callout: {
				kind: 'insight',
				text: 'Part of his 74 kg was water held inside the living wood. Dry a plant and weigh it again, and the dry mass that is left is roughly half carbon.'
			},
			changes: ['~ the willow grows', '~ the panel shows the new masses'],
			metrics: { gain: 'about 74 kg', soil: 'about 57 g', source: '?' },
			scene: { entities: willow(true) }
		},
		{
			short: 'Air, water, light',
			chapter: 'explore',
			title: 'The missing ingredient is in the air',
			body: [
				'Air contains a small amount of <b>carbon dioxide</b>, a gas made of carbon and oxygen. Leaves take it in through tiny pores. Roots take in <b>water</b>, which travels up the stem to the leaves.',
				'Inside the leaf, <b>light</b> gives the energy to join them into sugar. <b>Oxygen</b> is left over, and goes out into the air.'
			],
			callout: {
				kind: 'concept',
				text: 'Light is not an ingredient: it has no mass to add. It supplies the energy that builds the sugar.'
			},
			changes: ['− pot and willow', '+ a plant with arrows: light, CO₂ and water in, O₂ out'],
			metrics: { gain: 'about 74 kg', soil: 'about 57 g', source: 'the air' },
			scene: { entities: inputs(1) }
		},
		{
			short: 'Chloroplasts',
			chapter: 'explore',
			title: 'Where it happens: the chloroplast',
			body: [
				'The work is done inside <b>chloroplasts</b>, the green organelles packed into leaf cells. Their stacks of membranes hold <b>chlorophyll</b>, the green pigment that captures light energy.',
				'The sugar is built in the fluid around the stacks, the stroma. A chloroplast can store some of it on the spot as grains of starch.'
			],
			changes: ['− plant', '+ one chloroplast, enlarged'],
			metrics: { gain: 'about 74 kg', soil: 'about 57 g', source: 'the air' },
			scene: { entities: chloroplast() }
		},
		{
			short: 'In words',
			chapter: 'derive',
			title: 'Carbon dioxide + water → glucose + oxygen',
			body: [
				'Put it together. Using light energy captured by chlorophyll, a plant turns carbon dioxide and water into <b>glucose</b>, a sugar, and gives out oxygen.',
				'This is <b>photosynthesis</b>: <i>photo</i> means light, <i>synthesis</i> means putting together. Plants, algae and some bacteria do it, and almost all the food on Earth starts here.'
			],
			changes: [
				'− chloroplast',
				'+ the word equation',
				'+ where each substance comes from or goes'
			],
			metrics: { gain: 'about 74 kg', soil: 'about 57 g', source: 'the air' },
			scene: { entities: wordEquation() }
		},
		{
			short: 'Balance it',
			chapter: 'derive',
			title: 'The same atoms on both sides',
			body: [
				'In symbols: six carbon dioxide molecules and six water molecules make one glucose molecule and six oxygen molecules. $\\ce{6CO2 + 6H2O -> C6H12O6 + 6O2}$',
				'Count the atoms. Each side has 6 carbon, 12 hydrogen and 18 oxygen. Nothing is made from nothing: the atoms are only rearranged.'
			],
			callout: {
				kind: 'tip',
				text: 'Exams usually want this balanced equation, with “light” and “chlorophyll” written over the arrow.'
			},
			changes: ['~ the words become symbols', '+ a table counting atoms on each side'],
			metrics: { gain: 'about 74 kg', soil: 'about 57 g', source: 'the air' },
			scene: { entities: balanced() }
		},
		{
			short: 'From sugar to tree',
			chapter: 'explore',
			title: 'What a plant builds from glucose',
			body: [
				'Glucose is the starting point for almost everything a plant is made of. Linked into long chains it becomes <b>starch</b> (stored food) and <b>cellulose</b> (cell walls, and so wood and cotton).',
				'It travels round the plant as <b>sucrose</b>, the sugar in sugarcane. It is turned into fats and oils, and, with nitrogen and other minerals from the soil, into <b>proteins</b>.'
			],
			changes: ['− equation and table', '+ glucose with arrows to five products'],
			metrics: { gain: 'about 74 kg', soil: 'about 57 g', source: 'the air' },
			scene: { entities: fates() }
		},
		{
			short: 'The answer',
			chapter: 'insight',
			title: 'A mango tree is built mostly from air',
			body: [
				'Back to the mango tree. Its wood is mostly cellulose, and cellulose is made from glucose, which was made from carbon dioxide and water. The carbon in every branch <b>came out of the air</b>.',
				'The soil does matter. It supplies water and the minerals a plant cannot live without, such as nitrogen. But those minerals are only a small part of the tree’s mass.'
			],
			callout: {
				kind: 'warn',
				text: 'Plants do not “eat” soil. Fertiliser is not plant food in the way sugar is: it supplies minerals. The plant makes its own food by photosynthesis.'
			},
			changes: ['− glucose and products', '+ the mango tree', '+ arrows: air, water, minerals'],
			metrics: { gain: 'about 74 kg', soil: 'about 57 g', source: 'carbon dioxide in the air' },
			scene: { entities: answer() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Van Helmont’s willow gained about 74 kg while the soil lost about 57 g: plant mass does not come from the soil.</li><li><b>Photosynthesis</b>: carbon dioxide + water → glucose + oxygen, using <b>light</b> energy captured by <b>chlorophyll</b> in <b>chloroplasts</b>.</li><li>$\\ce{6CO2 + 6H2O -> C6H12O6 + 6O2}$ balances: 6 C, 12 H and 18 O on each side.</li><li>Glucose becomes <b>starch</b>, <b>cellulose</b>, <b>sucrose</b>, fats and oils, and (with minerals) proteins.</li><li>Most of a plant’s dry mass is built from carbon dioxide taken from the air.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: how can you prove that a leaf needs light, chlorophyll and carbon dioxide, with a leaf and some iodine?'
			},
			changes: ['~ the word equation again'],
			metrics: { gain: 'about 74 kg', soil: 'about 57 g', source: 'carbon dioxide in the air' },
			scene: { entities: wordEquation() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'A neem sapling grows into a large tree. Where did most of the extra dry mass come from?',
			choices: [
				{ text: 'Minerals taken from the soil' },
				{ text: 'Carbon dioxide taken from the air', correct: true },
				{ text: 'Sunlight turned into matter' },
				{ text: 'Rotting leaves around its roots' }
			],
			explain:
				'The carbon in a tree’s sugar, starch and cellulose all comes from carbon dioxide taken in from the air.'
		},
		{
			kind: 'choice',
			question: 'Which gas does a leaf give out while it is photosynthesising?',
			choices: [
				{ text: 'Carbon dioxide' },
				{ text: 'Nitrogen' },
				{ text: 'Oxygen', correct: true }
			],
			explain: 'Oxygen is the by-product of photosynthesis; carbon dioxide is taken in.'
		},
		{
			kind: 'number',
			question:
				'In $\\ce{6CO2 + 6H2O -> C6H12O6 + 6O2}$, how many oxygen atoms are there on the left-hand side?',
			answer: 18,
			explain:
				'Six $\\ce{CO2}$ hold 12 oxygen atoms and six $\\ce{H2O}$ hold 6 more: 18 in all, the same as on the right.'
		},
		{
			kind: 'choice',
			question: 'In which part of a leaf cell is glucose made?',
			choices: [
				{ text: 'The chloroplasts', correct: true },
				{ text: 'The nucleus' },
				{ text: 'The cell wall' },
				{ text: 'The vacuole' }
			],
			explain:
				'Chloroplasts hold the chlorophyll that captures light, and the sugar is built inside them.'
		}
	]
};

export default lesson;
