import type { Entity } from '@dfs/engine';
import { circle, counter, panel, pie, polygon, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/zoology/README.md, module 01, vitamins-and-deficiency.
 * Picture: a picture band on top (ship, Lind's trial, an orange, legs, an eye,
 * blood and salt), and from step 3 a table of deficiencies that grows one
 * row per step underneath.
 *
 * Facts: Lind's trial (HMS Salisbury, 1747): 12 sailors with scurvy in 6
 * pairs; the pair given two oranges and a lemon a day recovered fastest, one
 * fit for duty in about six days. Vitamin C isolated around 1928–1932.
 * An orange (about 130 g) has roughly 50–70 mg vitamin C. NFHS-5 (2019–21):
 * 57 % of Indian women aged 15–49 anaemic. National Goitre Control
 * Programme 1962.
 */

type Entities = Record<string, Entity>;

const ROWS = [
	['Vitamin C', 'scurvy: bleeding gums', 'amla, guava, citrus fruit'],
	['Vitamin D', 'rickets: soft, bent bones', 'sunlight on skin, fish, eggs'],
	['Vitamin A', 'night blindness', 'carrots, greens, mango, milk'],
	['Iron', 'anaemia: tired, breathless', 'green leaves, dal, meat'],
	['Iodine', 'goitre: swollen thyroid', 'iodised salt, seafood']
];

function deficiencyTable(n: number, hi?: number): Entities {
	return {
		tbl: table(60, 248, [['Nutrient', 'Lack of it causes', 'Found in'], ...ROWS.slice(0, n)], {
			colW: [150, 260, 270],
			rowH: 30,
			size: 15,
			highlightRow: hi
		})
	};
}

// ── Step 1: a ship at sea ───────────────────────────────────────────────────
function ship(): Entities {
	return {
		sea: polygon([40, 330, 110, 318, 180, 330, 250, 318, 320, 330, 390, 318, 420, 330], {
			open: true,
			tone: 'blue',
			width: 3
		}),
		hull: polygon([80, 270, 380, 270, 350, 325, 110, 325], { tone: 'accent', fill: 0.5 }),
		mast: segment(230, 270, 230, 100, { width: 4 }),
		sail: polygon([236, 110, 236, 250, 340, 250], { tone: 'muted', fill: 0.25 }),
		sail2: polygon([224, 120, 224, 250, 140, 250], { tone: 'muted', fill: 0.25 }),
		months: text(230, 370, 'months at sea', { size: 17 }),
		food: text(230, 400, 'ship’s biscuit and salted meat', { size: 15, bold: false }),
		signs: panel(
			470,
			80,
			290,
			['bleeding, swollen gums', 'loose teeth', 'old wounds reopening', 'deep tiredness'],
			{
				title: 'What the sailors got',
				size: 16,
				lineH: 32
			}
		),
		q: text(615, 300, '?', { size: 44, tone: 'unknown' }),
		qL: text(615, 345, 'What was missing?', { size: 16 })
	};
}

// ── Step 2: Lind's trial ────────────────────────────────────────────────────
const TRIAL = [
	'cider',
	'dilute sulfuric acid',
	'vinegar',
	'sea water',
	'2 oranges and 1 lemon a day',
	'a spicy paste and barley water'
];

function lind(done: boolean): Entities {
	const out: Entities = {
		title: text(400, 40, '12 sailors with scurvy, 6 pairs, 6 treatments (1747)', { size: 17 })
	};
	TRIAL.forEach((t, i) => {
		const y = 90 + 52 * i;
		const win = done && i === 4;
		out[`s${i}a`] = counter(150, y, { r: 15, tone: win ? 'result' : 'muted' });
		out[`s${i}b`] = counter(190, y, { r: 15, tone: win ? 'result' : 'muted' });
		out[`t${i}`] = text(230, y, t, { size: 16, anchor: 'start', bold: win });
	});
	if (done)
		out.res = text(560, 298, '← recovered fastest', { size: 16, anchor: 'start', tone: 'result' });
	return out;
}

// ── Picture band (top) for steps 3–7 ────────────────────────────────────────
function orange(): Entities {
	return {
		slice: pie(170, 125, 90, 10, { shaded: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9], tone: 'given' }),
		vc: panel(
			320,
			40,
			430,
			[
				'builds collagen for gums, skin and vessels',
				'adults need about 65–90 mg a day',
				'one orange has roughly 50–70 mg'
			],
			{
				title: 'Vitamin C',
				size: 15,
				lineH: 30
			}
		)
	};
}

function legs(): Entities {
	const leg = (x: number, bow: number, k: number) =>
		polygon([x, 50, x + k * bow, 130, x, 210], { open: true, tone: 'muted', width: 12 });
	return {
		l1: leg(130, 0, -1),
		l2: leg(180, 0, 1),
		l3: leg(330, 26, -1),
		l4: leg(380, 26, 1),
		lA: text(155, 230, 'straight', { size: 15 }),
		lB: text(355, 230, 'bowed (rickets)', { size: 15 }),
		sun: circle(560, 90, 36, { tone: 'given', filled: true }),
		sunL: text(560, 150, 'sunlight on skin makes vitamin D', { size: 15 }),
		sunL2: text(560, 175, 'vitamin D lets the gut take in calcium', { size: 15, bold: false })
	};
}

function eye(): Entities {
	return {
		lid: polygon([110, 130, 170, 80, 250, 70, 330, 80, 390, 130, 330, 180, 250, 190, 170, 180], {
			tone: 'ink',
			fill: 0
		}),
		iris: circle(250, 130, 45, { tone: 'teal', filled: true }),
		pupil: circle(250, 130, 18, { tone: 'ink', filled: true }),
		eyeL: text(250, 222, 'rods in the eye see in dim light', { size: 15 }),
		va: panel(
			450,
			50,
			310,
			[
				'rods need vitamin A to make',
				'their light-catching pigment',
				'too little: poor sight at dusk'
			],
			{
				title: 'Vitamin A',
				size: 15,
				lineH: 30
			}
		)
	};
}

function bloodAndSalt(): Entities {
	const out: Entities = {};
	[
		[90, 90],
		[140, 70],
		[190, 100],
		[110, 150],
		[165, 160],
		[220, 150]
	].forEach(([x, y], i) => {
		out[`rbc${i}`] = circle(x!, y!, 22, { tone: 'error', filled: true });
	});
	out.rbcL = text(155, 210, 'iron is in their haemoglobin', { size: 15 });
	out.salt = rect(470, 60, 110, 130, { tone: 'blue', fill: 0.2 });
	out.salt1 = text(525, 110, 'iodised', { size: 16 });
	out.salt2 = text(525, 134, 'salt', { size: 16 });
	out.saltL = text(640, 210, 'iodine goes into thyroid hormones', { size: 15 });
	return out;
}

function solubility(): Entities {
	return {
		w: panel(60, 40, 320, ['B group and C', 'little is stored', 'extra mostly leaves in urine'], {
			title: 'Dissolve in water',
			size: 15,
			lineH: 30
		}),
		f: panel(
			420,
			40,
			320,
			['A, D, E and K', 'stored in the liver and body fat', 'too much can build up'],
			{
				title: 'Dissolve in fat',
				size: 15,
				lineH: 30,
				highlight: 2
			}
		)
	};
}

const lesson: LessonInput = {
	id: 'vitamins-and-deficiency',
	title: 'Scurvy, rickets and goitre: vitamins and minerals',
	summary:
		'Sailors on long voyages bled from the gums until citrus fruit cured them. How tiny amounts of vitamins and minerals keep the body working, and what happens without them.',
	level: 'beginner',
	minutes: 8,
	version: 1,
	requires: ['what-food-is-for'],
	metrics: [],
	goals: [
		{ text: 'Explain what a vitamin is and why tiny amounts matter', step: 3 },
		{ text: 'Link vitamins C, D and A to scurvy, rickets and night blindness', step: 5 },
		{ text: 'Link iron to anaemia and iodine to goitre', step: 6 },
		{ text: 'Explain why too much of some vitamins is harmful', step: 7 }
	],
	steps: [
		{
			short: 'Sailors’ disease',
			chapter: 'problem',
			title: 'Why did sailors’ gums bleed?',
			body: [
				'For centuries, sailors on long voyages fell ill after a few months at sea. Their gums swelled and bled, teeth came loose, and old wounds that had healed years before opened again. Many died.',
				'They had food and water. <b>So what were they missing?</b>'
			],
			changes: ['+ a ship at sea', '+ the signs of the disease', '+ “?”'],
			scene: { entities: ship() }
		},
		{
			short: 'Lind’s test',
			chapter: 'prove',
			title: 'A fair test on board, 1747',
			body: [
				'In 1747 the naval surgeon James Lind took 12 sailors with this disease, <b>scurvy</b>, and split them into six pairs. All ate the same meals, but each pair also got one extra treatment.',
				'The pair given oranges and lemons recovered fastest: one was fit for duty within about a week. It is one of the first controlled trials in medicine.'
			],
			callout: {
				kind: 'insight',
				text: 'Comparing groups that differ in one thing only is still how new medicines are tested today.'
			},
			changes: [
				'− ship',
				'+ six pairs of sailors and their treatments',
				'~ the citrus pair turns green'
			],
			scene: { entities: lind(true) }
		},
		{
			short: 'Vitamin C',
			chapter: 'explore',
			title: 'A substance needed in tiny amounts',
			body: [
				'The missing substance, <b>vitamin C</b>, was isolated between 1928 and 1932. Your body uses it to build collagen, the protein that holds gums, skin and the walls of blood vessels together. Without it, they slowly fall apart.',
				'A <b>vitamin</b> is a substance your body needs in tiny amounts and cannot make enough of, so it must come from food. Most mammals make their own vitamin C; humans, apes and monkeys, guinea pigs and some bats cannot.'
			],
			callout: {
				kind: 'tip',
				text: 'Amla (Indian gooseberry) and guava are far richer in vitamin C than oranges. Long cooking destroys much of it.'
			},
			changes: ['− the trial', '+ an orange and a vitamin C card', '+ table: the first deficiency'],
			scene: { entities: { ...orange(), ...deficiencyTable(1, 1) } }
		},
		{
			short: 'Vitamin D',
			chapter: 'explore',
			title: 'Rickets: the sunshine vitamin',
			body: [
				'In children who get too little <b>vitamin D</b>, bones stay soft and bend under the body’s weight: <b>rickets</b>. Vitamin D lets the gut absorb calcium, the mineral that hardens bone.',
				'Few foods contain much of it. Most comes from your own skin, which makes vitamin D when sunlight falls on it. That is the main exception to the rule that vitamins must come from food.'
			],
			callout: {
				kind: 'concept',
				text: 'In adults, the same lack softens bones too; it is then called osteomalacia (osteo = bone, malacia = softening).'
			},
			changes: ['− orange', '+ straight and bowed legs', '+ the sun', '+ table: vitamin D'],
			scene: { entities: { ...legs(), ...deficiencyTable(2, 2) } }
		},
		{
			short: 'Vitamin A',
			chapter: 'explore',
			title: 'Night blindness',
			body: [
				'A person short of <b>vitamin A</b> first notices they cannot see well at dusk: <b>night blindness</b>. The rod cells of the eye, which work in dim light, use vitamin A to make their light-catching pigment.',
				'Severe, long-lasting lack damages the eye itself. Worldwide, it is a leading cause of preventable blindness in children. Orange and green vegetables and fruit (carrots, spinach, mango, papaya) contain a substance the body turns into vitamin A.'
			],
			changes: ['− legs and sun', '+ an eye and a vitamin A card', '+ table: vitamin A'],
			scene: { entities: { ...eye(), ...deficiencyTable(3, 3) } }
		},
		{
			short: 'Iron and iodine',
			chapter: 'explore',
			title: 'Two minerals: iron and iodine',
			body: [
				'<b>Minerals</b> are chemical elements such as iron, calcium and iodine. Iron sits in haemoglobin, which carries oxygen in red blood cells. Too little iron means too little haemoglobin: <b>anaemia</b>, felt as tiredness and breathlessness. More than half of Indian women aged 15–49 were anaemic in the NFHS-5 survey (2019–21).',
				'Iodine is built into the hormones of the thyroid gland in the neck. Without enough, the gland swells into a <b>goitre</b>. Soils in mountains and flood plains are often low in iodine, so India began iodising salt in 1962, and since the 1980s almost all salt sold for eating must be iodised, because everyone eats salt.'
			],
			callout: {
				kind: 'tip',
				text: 'Vitamin C eaten in the same meal helps the gut absorb iron from plant foods such as dal and greens.'
			},
			changes: [
				'− eye',
				'+ red blood cells',
				'+ a packet of iodised salt',
				'+ table: iron and iodine'
			],
			scene: { entities: { ...bloodAndSalt(), ...deficiencyTable(5, 5) } }
		},
		{
			short: 'Too much',
			chapter: 'insight',
			title: 'More is not better',
			body: [
				'Vitamins split into two families. Vitamins <b>B and C dissolve in water</b>; the body stores little of most of them, and extra mostly leaves in urine, so you need them regularly.',
				'Vitamins <b>A, D, E and K dissolve in fat</b>. They are stored in the liver and body fat, so large doses can build up to harmful levels. Too much vitamin A can damage the liver and harm an unborn baby; too much vitamin D raises calcium in the blood.'
			],
			callout: {
				kind: 'warn',
				text: 'Arctic explorers who ate polar bear liver fell seriously ill: it holds so much vitamin A that a small amount is poisonous. Supplements are medicines; take them on a doctor’s advice.'
			},
			changes: ['− blood and salt', '+ two cards: water-soluble and fat-soluble vitamins'],
			scene: { entities: { ...solubility(), ...deficiencyTable(5) } }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A <b>vitamin</b> is needed in tiny amounts and must (mostly) come from food; <b>minerals</b> are elements such as iron, calcium and iodine.</li><li>Lack of vitamin C → <b>scurvy</b>; D → <b>rickets</b>; A → <b>night blindness</b>; iron → <b>anaemia</b>; iodine → <b>goitre</b>.</li><li>Lind’s 1747 trial showed citrus fruit cures scurvy.</li><li>B and C are water-soluble; A, D, E and K are fat-soluble and stored, so too much can harm.</li></ul>',
				'Iodised salt and vitamin A drops for children are two of the cheapest health measures ever: tiny amounts, huge effects.'
			],
			callout: {
				kind: 'next',
				text: 'Next: why chewed rice starts to taste sweet, and what your mouth does to food.'
			},
			changes: ['− cards', '+ heading over the full table'],
			scene: {
				entities: {
					head: text(400, 120, 'Deficiency diseases: what tiny amounts prevent', { size: 20 }),
					sub: text(
						400,
						170,
						'Needed in milligrams or micrograms a day, but nothing replaces them',
						{
							size: 16,
							bold: false
						}
					),
					...deficiencyTable(5)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'A young child who rarely goes outdoors and drinks little milk has legs that bow outwards. Which vitamin is most likely lacking?',
			choices: [
				{ text: 'Vitamin C' },
				{ text: 'Vitamin D', correct: true },
				{ text: 'Vitamin A' },
				{ text: 'Vitamin B' }
			],
			explain:
				'Without vitamin D, made in skin in sunlight, the gut cannot absorb enough calcium, and growing bones stay soft and bend: rickets.'
		},
		{
			kind: 'choice',
			question:
				'Why can high daily doses of vitamin A be dangerous when extra vitamin C usually is not?',
			choices: [
				{ text: 'Vitamin A is stored in fat and the liver, so it builds up', correct: true },
				{ text: 'Vitamin A is a mineral, not a vitamin' },
				{ text: 'Vitamin C is destroyed in the stomach' },
				{ text: 'The body makes its own vitamin A, so any extra is too much' }
			],
			explain:
				'Fat-soluble vitamins (A, D, E, K) are stored and can build up; extra vitamin C mostly leaves in urine.'
		},
		{
			kind: 'choice',
			question:
				'Someone feels tired and breathless, and a blood test shows low haemoglobin. Which mineral are they most likely short of?',
			choices: [{ text: 'Iodine' }, { text: 'Calcium' }, { text: 'Iron', correct: true }],
			explain:
				'Haemoglobin contains iron; too little iron means too little haemoglobin to carry oxygen: anaemia.'
		},
		{
			kind: 'choice',
			question: 'Why does India add iodine to salt rather than to, say, fruit?',
			choices: [
				{ text: 'Salt is eaten by almost everyone, every day, in small amounts', correct: true },
				{ text: 'Iodine only dissolves in salt' },
				{ text: 'Salt is the natural source of iodine' },
				{ text: 'Fruit already contains too much iodine' }
			],
			explain:
				'Iodine is needed in tiny amounts every day, and salt reaches nearly everyone in steady small doses, preventing goitre.'
		}
	]
};

export default lesson;
