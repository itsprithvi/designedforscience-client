import type { Entity, Tone } from '@dfs/engine';
import { chart, circle, panel, pie, rect, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/zoology/README.md, module 01, what-food-is-for.
 * Picture: a thali (plate of round bowls) on the left; on the right a list
 * of its foods whose jobs fill in step by step.
 *
 * Numbers: food energy per gram (standard label values, EU/Codex):
 * carbohydrate 17 kJ (4 kcal), protein 17 kJ (4 kcal), fat 37 kJ (9 kcal).
 * 1 kcal = 4.184 kJ. 380 kcal × 4.184 = 1590 kJ. 2000–2500 kcal ≈ 8400–10 500 kJ.
 * Ghee is nearly pure fat; a teaspoon ≈ 5 g → 45 kcal ≈ 188 kJ.
 */

type Entities = Record<string, Entity>;

const PLATE = { x: 260, y: 235, r: 160 };
interface Bowl {
	id: string;
	name: string;
	x: number;
	y: number;
	r: number;
	tone: Tone;
}
const BOWLS: Bowl[] = [
	{ id: 'curd', name: 'curd', x: 180, y: 150, r: 40, tone: 'teal' },
	{ id: 'dal', name: 'dal', x: 320, y: 160, r: 42, tone: 'given' },
	{ id: 'rice', name: 'rice', x: 190, y: 280, r: 58, tone: 'muted' },
	{ id: 'sabzi', name: 'sabzi', x: 370, y: 270, r: 38, tone: 'result' },
	{ id: 'ghee', name: 'ghee', x: 310, y: 360, r: 22, tone: 'accent' }
];

/** The jobs, in the order of the list on the right. */
const ROWS: { id: string; job: string }[] = [
	{ id: 'rice', job: 'fuel: carbohydrate' },
	{ id: 'dal', job: 'building: protein' },
	{ id: 'curd', job: 'protein, calcium' },
	{ id: 'ghee', job: 'stored fuel: fat' },
	{ id: 'sabzi', job: 'vitamins, minerals, fibre' }
];

function thali(known: string[], glow: string[] = [], water = false): Entities {
	const out: Entities = {
		plate: circle(PLATE.x, PLATE.y, PLATE.r, { tone: 'muted', filled: true })
	};
	for (const b of BOWLS) {
		const lit = glow.length === 0 || glow.includes(b.id);
		out[`b_${b.id}`] = circle(b.x, b.y, b.r, { tone: b.tone, filled: true, alpha: lit ? 1 : 0.35 });
		out[`n_${b.id}`] = text(b.x, b.y, b.name, { size: b.r < 30 ? 14 : 16, alpha: lit ? 1 : 0.4 });
	}
	ROWS.forEach((r, i) => {
		const y = 185 + 50 * i;
		const done = known.includes(r.id);
		out[`r_${r.id}`] = text(490, y, r.id, { size: 17, anchor: 'start' });
		out[`j_${r.id}`] = text(555, y, done ? r.job : '?', {
			size: 15,
			anchor: 'start',
			bold: false,
			tone: done ? 'ink' : 'unknown'
		});
	});
	if (water) {
		out.glass = rect(434, 330, 34, 56, { tone: 'blue', fill: 0.35 });
		out.glassL = text(451, 405, 'water', { size: 14 });
	}
	return out;
}

const JOBS = panel(
	470,
	25,
	300,
	['Fuel: energy', 'Building and repair', 'Keeping the body working'],
	{
		title: 'What food does',
		size: 16,
		lineH: 28
	}
);

function energyChart(): Entity {
	return chart(540, 55, 210, 80, ['carbs', 'protein', 'fat'], [[17, 17, 37]], {
		max: 40,
		values: true,
		catTones: ['muted', 'given', 'accent'],
		yLabel: 'kJ per gram'
	});
}

function gheeEnergy(n: number) {
	const k = Math.max(0, Math.min(6, Math.round(n)));
	const kcal = 45 * k;
	const kj = Math.round(kcal * 4.184);
	return {
		scene: {
			entities: {
				label: table(
					40,
					70,
					[
						['Nutrition information', 'per 100 g'],
						['Energy', '1590 kJ'],
						['', '380 kcal']
					],
					{ colW: [200, 140], rowH: 44, size: 16 }
				),
				conv: panel(
					40,
					220,
					340,
					['$1\\ \\text{kcal} = 4.184\\ \\text{kJ}$', '“Calorie” on a label = 1 kcal'],
					{
						title: 'Two units, one quantity',
						size: 16,
						lineH: 34
					}
				),
				...Object.fromEntries(
					Array.from({ length: 6 }, (_, i) => [
						`tsp${i}`,
						circle(470 + 48 * i, 120, 18, {
							tone: 'accent',
							filled: i < k,
							dashed: i >= k
						})
					])
				),
				tspL: text(590, 75, 'teaspoons of ghee (about 5 g each)', { size: 15 }),
				sum: panel(
					440,
					170,
					320,
					[`${k} tsp ≈ ${5 * k} g of fat`, `$${5 * k} \\times 9 = ${kcal}$ kcal`, `≈ ${kj} kJ`],
					{ title: 'Energy in the ghee', size: 17, lineH: 36, highlight: 2 }
				)
			}
		},
		metrics: { carb: '17 kJ/g', protein: '17 kJ/g', fat: '37 kJ/g' }
	};
}

function balancedPlate(): Entities {
	return {
		plate: pie(PLATE.x, PLATE.y, 150, 4, { shaded: [0, 1], tone: 'result' }),
		veg1: text(335, 222, 'vegetables', { size: 16 }),
		veg2: text(335, 246, 'and fruit', { size: 16 }),
		grain: text(200, 175, 'grains', { size: 16 }),
		prot1: text(200, 290, 'protein', { size: 16 }),
		prot2: text(200, 312, 'foods', { size: 16 }),
		fat: text(PLATE.x, 410, '+ a little fat, milk or curd, and water', { size: 15, bold: false }),
		why: panel(
			470,
			70,
			300,
			[
				'No food is banned',
				'Proportions matter',
				'Too little of a group harms',
				'So does too much'
			],
			{ title: 'A balanced diet', size: 16, lineH: 32 }
		)
	};
}

function recapTable(): Entities {
	return {
		groups: table(
			35,
			50,
			[
				['Nutrient', 'Main job', 'Found in'],
				['Carbohydrates', 'main fuel', 'rice, roti, potato'],
				['Fats', 'concentrated fuel, stored', 'ghee, oil, nuts'],
				['Proteins', 'building and repair', 'dal, curd, egg, fish'],
				['Vitamins', 'keep body chemistry working', 'fruit, vegetables'],
				['Minerals', 'bones, blood, nerves', 'milk, greens, salt'],
				['Water', 'carries substances, cools', 'drinks, food'],
				['Fibre', 'keeps the gut moving', 'whole grains, vegetables']
			],
			{ colW: [170, 300, 260], rowH: 40, size: 16 }
		),
		so: text(400, 405, 'Energy on labels: kJ and kcal ("Calories"). 1 kcal = 4.184 kJ', {
			size: 15,
			bold: false
		})
	};
}

const Q = { carb: '?', protein: '?', fat: '?' };

const lesson: LessonInput = {
	id: 'what-food-is-for',
	title: 'What food is for: fuel, building, repair',
	summary:
		'A thali holds rice, dal, sabzi, curd and a little ghee. Each does a different job: fuel, building and repair, or keeping the body working. Plus how food energy is measured.',
	level: 'beginner',
	minutes: 8,
	version: 1,
	requires: ['what-makes-an-animal'],
	metrics: [
		{ key: 'carb', label: 'Carbohydrate' },
		{ key: 'protein', label: 'Protein' },
		{ key: 'fat', label: 'Fat' }
	],
	goals: [
		{ text: 'Name the seven groups of nutrients and the main job of each', step: 6 },
		{ text: 'Compare the energy in a gram of carbohydrate, protein and fat', step: 5 },
		{ text: 'Convert food energy between kilocalories and kilojoules', step: 7 },
		{ text: 'Describe a balanced diet as proportions, not forbidden foods', step: 8 }
	],
	steps: [
		{
			short: 'A thali',
			chapter: 'problem',
			title: 'What is each part of a thali for?',
			body: [
				'A simple thali: rice, dal, a vegetable sabzi, a bowl of curd and a spoon of ghee. People have eaten meals like this for centuries without knowing any biology.',
				'Yet each part does a different job inside you. <b>Why do you need all five, and not five bowls of rice?</b>'
			],
			changes: ['+ a thali with five bowls', '+ a list of the foods, each with a “?”'],
			metrics: Q,
			scene: { entities: thali([]) }
		},
		{
			short: 'Three jobs',
			chapter: 'explore',
			title: 'Food does three jobs',
			body: [
				'Your body uses food in three ways. It burns some as <b>fuel</b>, for the energy to move, think, and keep warm at about 37 °C.',
				'It uses some as <b>building material</b>, to grow and to repair and replace worn-out cells. And it needs small amounts of other substances to <b>keep its chemistry working</b>.',
				'The substances in food that do these jobs are called <b>nutrients</b>.'
			],
			changes: ['+ a card: the three jobs of food'],
			metrics: Q,
			scene: { entities: { ...thali([]), jobs: JOBS } }
		},
		{
			short: 'Carbohydrates',
			chapter: 'explore',
			title: 'Rice and roti: the main fuel',
			body: [
				'Rice, roti, potatoes and sugar are mostly <b>carbohydrates</b>. Starch, the main one, is a long chain of glucose units. Your gut breaks it down to glucose, the sugar your cells burn for energy.',
				'For most people in the world, carbohydrates supply most of the day’s energy.'
			],
			callout: {
				kind: 'tip',
				text: 'Carbo-hydrate: made of carbon, hydrogen and oxygen, with hydrogen and oxygen usually in the same 2 : 1 ratio as in water.'
			},
			changes: ['~ rice glows', '~ rice: fuel, carbohydrate'],
			metrics: Q,
			scene: { entities: { ...thali(['rice'], ['rice']), jobs: JOBS } }
		},
		{
			short: 'Proteins',
			chapter: 'explore',
			title: 'Dal and curd: building and repair',
			body: [
				'Dal, curd, milk, eggs, fish and meat are rich in <b>proteins</b>. A protein is a long chain of smaller units called amino acids.',
				'Your gut breaks the proteins in food into amino acids. Your cells then link them in a new order to build <b>your own</b> proteins: muscle, skin, hair, the haemoglobin in your blood, and the enzymes that run your chemistry.'
			],
			callout: {
				kind: 'concept',
				text: 'Real foods are mixtures. Dal also gives carbohydrate and fibre; curd also gives fat and calcium, a mineral for bones and teeth.'
			},
			changes: ['~ dal and curd glow', '~ dal and curd: protein'],
			metrics: Q,
			scene: { entities: { ...thali(['rice', 'dal', 'curd'], ['dal', 'curd']), jobs: JOBS } }
		},
		{
			short: 'Fats',
			chapter: 'explore',
			title: 'Ghee: the most concentrated fuel',
			body: [
				'Ghee, oil, butter and nuts are rich in <b>fats</b>. A gram of fat gives about <b>37 kJ</b> of energy, more than twice as much as a gram of carbohydrate or protein (about 17 kJ each).',
				'That is why your body stores spare energy as fat. Fats also help build the membranes around every cell, and carry vitamins A, D, E and K into the body.'
			],
			callout: {
				kind: 'warn',
				text: 'Fat is not an enemy. You need some every day. The problem is a long-term habit of eating more energy than you use, from any nutrient.'
			},
			changes: [
				'~ ghee glows',
				'~ ghee: stored fuel, fat',
				'− jobs card',
				'+ chart: energy per gram'
			],
			metrics: { carb: '17 kJ/g', protein: '17 kJ/g', fat: '37 kJ/g' },
			scene: {
				entities: { ...thali(['rice', 'dal', 'curd', 'ghee'], ['ghee']), energy: energyChart() }
			}
		},
		{
			short: 'The rest',
			chapter: 'explore',
			title: 'Sabzi and water: small amounts, big effects',
			body: [
				'The sabzi brings three more groups. <b>Vitamins</b> and <b>minerals</b> (such as iron, calcium and iodine) are needed in tiny amounts, but without them body chemistry goes wrong. <b>Fibre</b>, the tough plant material you cannot digest, keeps your gut moving.',
				'The seventh group is <b>water</b>, roughly 50–60 % of an adult’s body mass. It carries substances round the body and cools you as sweat.'
			],
			callout: {
				kind: 'next',
				text: 'What goes wrong without particular vitamins and minerals is the next lesson. Fibre gets its own lesson later in this module.'
			},
			changes: ['~ every bowl glows', '~ sabzi: vitamins, minerals, fibre', '+ a glass of water'],
			metrics: { carb: '17 kJ/g', protein: '17 kJ/g', fat: '37 kJ/g' },
			scene: {
				entities: {
					...thali(['rice', 'dal', 'curd', 'ghee', 'sabzi'], [], true),
					energy: energyChart()
				}
			}
		},
		{
			short: 'kJ and kcal',
			chapter: 'technique',
			title: 'Reading the energy on a food label',
			body: [
				'Food energy is measured in <b>kilojoules (kJ)</b>, the scientific unit, or in <b>kilocalories (kcal)</b>. One kilocalorie is 4.184 kJ, so 380 kcal is about 1590 kJ.',
				'The “Calories” on a menu or a fitness app are kilocalories, sometimes written with a capital C. Adults typically need roughly 2000–2500 kcal (about 8400–10 500 kJ) a day, depending on body size, age and activity.',
				'Drag the slider to add teaspoons of ghee.'
			],
			callout: {
				kind: 'tip',
				text: 'To turn kcal into kJ, multiply by about 4.2. To go back, divide by about 4.2.'
			},
			changes: ['− thali', '+ a food label', '+ teaspoons of ghee, with a slider'],
			metrics: gheeEnergy(1).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'tsp', label: 'Teaspoons of ghee', min: 0, max: 6, step: 1, value: 1 }]
			},
			scene: gheeEnergy(1).scene,
			live: (v) => gheeEnergy(Number(v.tsp) || 0)
		},
		{
			short: 'Balanced diet',
			chapter: 'insight',
			title: 'A balanced diet is about proportions',
			body: [
				'A <b>balanced diet</b> gives every nutrient in roughly the right amounts. It does not ban any food. Dietary guides, including India’s ICMR–NIN guidelines and the US MyPlate, fill about half the plate with vegetables and fruit.',
				'Too little of a group causes deficiency. Too much energy, over months, is stored as body fat. Both are a matter of amounts, not of “good” and “bad” foods.'
			],
			changes: ['− label and ghee', '+ a plate divided into proportions'],
			metrics: { carb: '17 kJ/g', protein: '17 kJ/g', fat: '37 kJ/g' },
			scene: { entities: balancedPlate() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Food is <b>fuel</b>, <b>building material</b>, and the small substances that keep body chemistry working.</li><li>Seven nutrient groups: carbohydrates, fats, proteins, vitamins, minerals, water and fibre.</li><li>Energy per gram: carbohydrate and protein about 17 kJ (4 kcal); fat about 37 kJ (9 kcal).</li><li>1 kcal = 4.184 kJ; a label’s “Calorie” is a kilocalorie.</li><li>A <b>balanced diet</b> is about proportions, not forbidden foods.</li></ul>',
				'Next time you read a food label, you will know what every line is for.'
			],
			callout: {
				kind: 'next',
				text: 'Next: why sailors got scurvy, and what tiny amounts of vitamins and minerals do.'
			},
			changes: ['− plate', '+ table: the seven nutrient groups'],
			metrics: { carb: '17 kJ/g', protein: '17 kJ/g', fat: '37 kJ/g' },
			scene: { entities: recapTable() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Gram for gram, which of these gives your body the most energy?',
			choices: [
				{ text: 'Sugar' },
				{ text: 'Dal protein' },
				{ text: 'Cooking oil', correct: true },
				{ text: 'Fibre' }
			],
			explain:
				'Oil is almost pure fat, about 37 kJ per gram, more than twice the energy of a gram of sugar or protein.'
		},
		{
			kind: 'number',
			question:
				'A snack bar’s label says 250 kcal. About how many kilojoules is that? (1 kcal = 4.184 kJ)',
			answer: 1046,
			tolerance: 15,
			unit: 'kJ',
			explain: '$250 \\times 4.184 \\approx 1046$ kJ.'
		},
		{
			kind: 'choice',
			question:
				'After an injury, which nutrient does your body mainly use to rebuild the damaged tissue?',
			choices: [
				{ text: 'Protein', correct: true },
				{ text: 'Carbohydrate' },
				{ text: 'Fibre' },
				{ text: 'Water' }
			],
			explain:
				'Proteins are digested into amino acids, which your cells use to build new tissue; carbohydrate is mainly fuel.'
		},
		{
			kind: 'choice',
			question: 'Which statement about a balanced diet is right?',
			choices: [
				{ text: 'It cuts out all fat and sugar' },
				{ text: 'It is mostly protein, since protein builds the body' },
				{ text: 'It gives every nutrient in roughly the right proportions', correct: true }
			],
			explain:
				'A balanced diet bans nothing; it is about getting each nutrient group in roughly the right amounts.'
		}
	]
};

export default lesson;
