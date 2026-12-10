import type { Entity } from '@dfs/engine';
import { burner, glass } from '@dfs/kit-chem-2d';
import { counter, panel, polygon, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/05-acids-bases-salts/07-everyday-salts.md
 * Equations checked atom by atom and for charge (see the storyboard):
 * 2NaHCO3 → Na2CO3 + H2O + CO2; NaHCO3 + H⁺ → Na⁺ + H2O + CO2;
 * CaSO4·2H2O → CaSO4·½H2O + 3/2 H2O; Ca²⁺ + CO3²⁻ → CaCO3.
 * Gypsum model: 2 CaSO4 with 4 waters (w0…w3); as plaster only w0 stays and
 * w1…w3 float up as steam; on setting all four come back (same ids).
 * No kit entity for a cake slice or a wide ion: polygons.
 */

type Entities = Record<string, Entity>;

const POWDER = '#d4d4d4';
const BLUE = '#3d7cc9';
const WATER = '#d8e6ec';

// ── Step 1 and 8: three jars ───────────────────────────────────────────────
const JARS = [
	{
		x: 150,
		name: 'baking soda',
		where: 'in the kitchen',
		formula: '$\\ce{NaHCO3}$',
		job: 'gives off $\\ce{CO2}$'
	},
	{
		x: 400,
		name: 'washing soda',
		where: 'in the laundry',
		formula: '$\\ce{Na2CO3.10H2O}$',
		job: 'softens water'
	},
	{
		x: 650,
		name: 'plaster of Paris',
		where: 'in a hospital',
		formula: '$\\ce{CaSO4.1/2H2O}$',
		job: 'sets with water'
	}
];

function jars(final: boolean): Entities {
	const out: Entities = {};
	JARS.forEach((j, i) => {
		out[`j${i}`] = glass('jar', j.x, 300, {
			w: 110,
			h: 130,
			solid: 0.5,
			solidColor: POWDER,
			label: j.name
		});
		out[`jw${i}`] = final
			? text(j.x, 350, j.formula, { size: 18, w: 220 })
			: text(j.x, 348, j.where, { size: 16, bold: false });
		if (final) out[`jj${i}`] = text(j.x, 130, j.job, { size: 18, w: 220, tone: 'result' });
	});
	return out;
}

// ── Step 2: what makes it fizz? ─────────────────────────────────────────────
type Case = 'cold' | 'heat' | 'powder';
const CASES: Record<Case, { lines: string[]; eq: [string, string] }> = {
	cold: {
		lines: ['Bubbles: none', 'Gas: none', 'Why: no acid, and not hot'],
		eq: ['baking soda + cold water', '→ no gas']
	},
	heat: {
		lines: ['Bubbles: lots', 'Gas: carbon dioxide', 'Why: heat breaks it up'],
		eq: ['baking soda + heat →', 'carbon dioxide + ?']
	},
	powder: {
		lines: ['Bubbles: lots', 'Gas: carbon dioxide', 'Why: an acid reacts with it'],
		eq: ['baking soda + acid →', 'salt + water + carbon dioxide']
	}
};

function fizz(c: Case) {
	const d = CASES[c];
	const ents: Entities = {
		cap: text(200, 100, 'baking soda', { size: 17 }),
		tube: glass('tube', 200, 325, {
			w: 60,
			h: 200,
			fill: c === 'heat' ? 0 : 0.5,
			liquid: WATER,
			liquidAlpha: 0.5,
			solid: 0.1,
			solidColor: POWDER,
			bubbles: c === 'powder' ? 10 : 0,
			phase: 0.4
		}),
		facts: panel(400, 60, 370, d.lines, { title: 'What happens', size: 18, highlight: 2 }),
		eq1: text(585, 265, d.eq[0], { size: 18 }),
		eq2: text(585, 300, d.eq[1], { size: 18 })
	};
	if (c === 'heat') {
		ents.lamp = burner('lamp', 200, 420, { flame: 0.6 });
		ents.g0 = counter(186, 150, { r: 6, tone: 'muted' });
		ents.g1 = counter(212, 136, { r: 6, tone: 'muted' });
		ents.g2 = counter(196, 112, { r: 6, tone: 'muted' });
		ents.cap = text(90, 130, 'baking soda', { size: 17 });
	}
	return {
		scene: { entities: ents },
		metrics: { salt: 'baking soda', formula: '$\\ce{NaHCO3}$', use: 'making things rise' }
	};
}

// ── Step 3: two cakes ───────────────────────────────────────────────────────
function cake(cx: number): Entities {
	return {
		[`cake${cx}`]: polygon([cx - 110, 290, cx + 110, 290, cx + 110, 205, cx - 110, 205], {
			tone: 'given',
			fill: 0.45,
			width: 2
		}),
		[`icing${cx}`]: polygon([cx - 110, 205, cx + 110, 205, cx + 110, 188, cx - 110, 188], {
			tone: 'accent',
			fill: 0.35,
			width: 2
		})
	};
}

function cakes(revealed: boolean): Entities {
	const out: Entities = {
		...cake(210),
		...cake(590),
		la: text(210, 320, 'baking soda only', { size: 17 }),
		lb: text(590, 320, 'baking powder (soda + acid)', { size: 17 })
	};
	if (revealed) {
		out.ta = text(210, 360, 'bitter, soapy: sodium carbonate left', { size: 16, tone: 'error' });
		out.tb = text(590, 360, 'not bitter: the acid used up the soda', { size: 16, tone: 'result' });
	} else {
		out.qa = text(210, 140, '?', { size: 40, tone: 'unknown' });
		out.qb = text(590, 140, '?', { size: 40, tone: 'unknown' });
	}
	return out;
}

// ── Step 6: gypsum and plaster of Paris ─────────────────────────────────────
/** A rounded pill with a label: room for a wide formula such as CaSO₄. */
function pill(cx: number, cy: number, value: string) {
	const w = 32;
	const h = 19;
	const c = 9;
	return polygon(
		[
			cx - w + c,
			cy - h,
			cx + w - c,
			cy - h,
			cx + w,
			cy - h + c,
			cx + w,
			cy + h - c,
			cx + w - c,
			cy + h,
			cx - w + c,
			cy + h,
			cx - w,
			cy + h - c,
			cx - w,
			cy - h + c
		],
		{ tone: 'muted', fill: 0.55, width: 2, label: value }
	);
}

type Stage = 'gypsum' | 'heated' | 'set';
const PACKED: [number, number][] = [
	[90, 190],
	[170, 190],
	[250, 190],
	[330, 190]
];
const STEAM: [number, number][] = [
	[210, 190],
	[130, 95],
	[210, 80],
	[290, 95]
];
const STAGES: Record<
	Stage,
	{ per: string; name: string; feels: string; eq: string; metrics: Record<string, string> }
> = {
	gypsum: {
		per: '2',
		name: 'gypsum',
		feels: 'soft rock',
		eq: '$\\ce{CaSO4.2H2O}$ (gypsum)',
		metrics: { salt: 'gypsum', formula: '$\\ce{CaSO4.2H2O}$', use: 'making plaster' }
	},
	heated: {
		per: '½',
		name: 'plaster of Paris',
		feels: 'fine white powder',
		eq: '$\\ce{CaSO4.2H2O -> CaSO4.1/2H2O + 3/2H2O}$',
		metrics: { salt: 'plaster of Paris', formula: '$\\ce{CaSO4.1/2H2O}$', use: 'casts, statues' }
	},
	set: {
		per: '2',
		name: 'gypsum again',
		feels: 'sets hard',
		eq: '$\\ce{CaSO4.1/2H2O + 3/2H2O -> CaSO4.2H2O}$',
		metrics: { salt: 'plaster of Paris', formula: '$\\ce{CaSO4.1/2H2O}$', use: 'casts, statues' }
	}
};

function plaster(s: Stage) {
	const d = STAGES[s];
	const ents: Entities = {
		ca0: pill(130, 270, '$\\ce{CaSO4}$'),
		ca1: pill(290, 270, '$\\ce{CaSO4}$'),
		facts: panel(
			420,
			60,
			350,
			[`Water per $\\ce{CaSO4}$: ${d.per}`, `Name: ${d.name}`, `Feels: ${d.feels}`],
			{ title: 'In the model', size: 18, highlight: 2 }
		),
		eq: text(400, 395, d.eq, { size: 20, w: 740 })
	};
	for (let i = 0; i < 4; i++) {
		const [x, y] = s === 'heated' ? STEAM[i]! : PACKED[i]!;
		ents[`w${i}`] = counter(x, y, {
			r: 20,
			tone: 'teal',
			text: '$\\ce{H2O}$',
			alpha: s === 'heated' && i > 0 ? 0.4 : 1
		});
	}
	if (s === 'heated') ents.steam = text(370, 80, 'steam', { size: 16, tone: 'muted' });
	if (s === 'set') {
		ents.box = rect(55, 160, 310, 140, { tone: 'accent', fill: 0, width: 3 });
		ents.boxL = text(210, 330, 'a hard solid', { size: 17, tone: 'accent' });
	}
	return { scene: { entities: ents }, metrics: d.metrics };
}

const asStage = (v: unknown): Stage => (v === 'heated' || v === 'set' ? v : 'gypsum');
const asCase = (v: unknown): Case => (v === 'heat' || v === 'powder' ? v : 'cold');

const lesson: LessonInput = {
	id: 'everyday-salts',
	title: 'Baking soda, washing soda and plaster of Paris',
	summary:
		'Three white powders from the kitchen, the laundry and the hospital. Why does one make dhokla rise, one clean clothes and one set as hard as stone?',
	level: 'beginner',
	minutes: 9,
	version: 1,
	requires: ['making-salts'],
	metrics: [
		{ key: 'salt', label: 'Salt' },
		{ key: 'formula', label: 'Formula' },
		{ key: 'use', label: 'Used for' }
	],
	goals: [
		{
			text: 'Say why baking soda gives off carbon dioxide when heated or mixed with an acid',
			step: 2
		},
		{ text: 'Explain why too much baking soda makes a cake taste bitter', step: 4 },
		{
			text: 'Describe water of crystallisation and read a formula such as $\\ce{CuSO4.5H2O}$',
			step: 5
		},
		{ text: 'Explain how plaster of Paris is made from gypsum and why it sets', step: 6 },
		{ text: 'Match everyday salts to their uses', step: 7 }
	],
	steps: [
		{
			short: 'Three white powders',
			chapter: 'problem',
			title: 'Three white powders, three very different jobs',
			body: [
				'Here are three white powders. <b>Baking soda</b> makes dhokla and cakes rise. <b>Washing soda</b> cleans clothes and softens hard water. <b>Plaster of Paris</b>, mixed with water, sets as hard as stone around a broken arm.',
				'All three are salts, the kind of compound you learned to make last lesson. They look alike, so why do they behave so differently?'
			],
			callout: {
				kind: 'concept',
				text: 'Never taste a powder to find out what it is. These three are common, but many white powders are harmful.'
			},
			changes: ['+ three jars of white powder', '+ where each is used'],
			metrics: { salt: '?', formula: '?', use: '?' },
			scene: {
				entities: {
					...jars(false),
					ask: text(400, 400, 'Why does each do a different job?', { size: 22, tone: 'unknown' })
				}
			}
		},
		{
			short: 'What makes it fizz?',
			chapter: 'explore',
			title: 'Baking soda gives off carbon dioxide',
			body: [
				'Baking soda is <b>sodium hydrogencarbonate</b>, $\\ce{NaHCO3}$, also called sodium bicarbonate. Switch between the three cases. In cold water nothing fizzes. Heat it, or mix it with an acid, and it gives off <b>carbon dioxide</b>.',
				'In a dhokla batter or a cake, the bubbles of carbon dioxide get trapped and grow in the heat of cooking. That is what makes it light and fluffy. <b>Baking powder</b> is baking soda mixed with a dry acid, such as tartaric acid.'
			],
			callout: {
				kind: 'tip',
				text: 'This is the acid + carbonate reaction from two lessons ago. A hydrogencarbonate reacts the same way as a carbonate.'
			},
			changes: [
				'− jars',
				'+ test tube of baking soda',
				'+ what happens',
				'+ switch: cold water, heated, baking powder'
			],
			metrics: fizz('cold').metrics,
			interact: {
				kind: 'toggle',
				key: 'case',
				label: 'Baking soda',
				value: 'cold',
				options: [
					{ value: 'cold', label: 'In cold water' },
					{ value: 'heat', label: 'Heated' },
					{ value: 'powder', label: 'Baking powder in water' }
				]
			},
			scene: fizz('cold').scene,
			live: (v) => fizz(asCase(v.case))
		},
		{
			short: 'The bitter cake',
			chapter: 'predict',
			title: 'A cake made with baking soda and no acid tastes…',
			body: [
				'Someone bakes a cake with baking soda but forgets any acid, like curd or lemon juice. The oven heat still makes it rise. How will it taste?'
			],
			revealBody: [
				'<b>Bitter and soapy.</b> Heat breaks up only part of the baking soda into gas. The rest of its atoms stay behind as <b>sodium carbonate</b>, a stronger base, and bases taste bitter.',
				'Baking powder avoids this. Its acid reacts with the soda, so what is left is a harmless salt and water, not a base.'
			],
			changes: [
				'− tube, lamp and panel',
				'+ two cake slices',
				'~ (after you answer) how each tastes'
			],
			metrics: { salt: 'baking soda', formula: '$\\ce{NaHCO3}$', use: 'making things rise' },
			predict: {
				question: 'The cake with baking soda and no acid tastes…',
				choices: [
					{
						text: 'the same: all the soda escapes as gas',
						hint: 'Only part of it becomes gas. Atoms can’t vanish: where does the sodium go?'
					},
					{
						text: 'sour',
						hint: 'Sour tastes come from acids. There is no acid here, and what is left is a base.'
					},
					{ text: 'bitter and soapy', correct: true }
				]
			},
			scene: { entities: cakes(false) },
			live: ({ revealed }) => (revealed ? { scene: { entities: cakes(true) } } : {})
		},
		{
			short: 'Where the atoms go',
			chapter: 'derive',
			title: 'Count the atoms: sodium carbonate must be left',
			body: [
				'Write the reaction as an equation and count. Two $\\ce{NaHCO3}$ hold 2 Na, 2 H, 2 C and 6 O. Carbon dioxide and steam carry away only some of them. The <b>sodium can’t escape</b>, so it stays as sodium carbonate, $\\ce{Na2CO3}$.',
				'Sodium carbonate is a stronger base than baking soda, so a cake full of it tastes bitter. The same reaction is used in some fire extinguishers: the carbon dioxide smothers a small fire.'
			],
			callout: {
				kind: 'concept',
				text: 'With an acid instead, every sodium ends up in a neutral salt: $\\ce{NaHCO3 + H+ -> Na+ + H2O + CO2}$. This is also how baking soda works as an <b>antacid</b>.'
			},
			changes: [
				'− cake slices',
				'+ the balanced equation',
				'+ atom count',
				'+ where each product goes'
			],
			metrics: { salt: 'baking soda', formula: '$\\ce{NaHCO3}$', use: 'baking, antacids' },
			scene: {
				entities: {
					eq: text(400, 60, '$\\ce{2NaHCO3 -> Na2CO3 + H2O + CO2}$', { size: 26, w: 640 }),
					count: table(
						40,
						120,
						[
							['Atom', 'Left', 'Right'],
							['Na', '2', '2'],
							['H', '2', '2'],
							['C', '2', '2'],
							['O', '6', '6']
						],
						{ colW: [110, 100, 100], rowH: 44, size: 18 }
					),
					oven: panel(
						420,
						120,
						350,
						[
							'$\\ce{CO2}$ gas: makes the bubbles',
							'$\\ce{H2O}$: escapes as steam',
							'$\\ce{Na2CO3}$: stays in the cake'
						],
						{ title: 'In the oven', size: 18, highlight: 2 }
					),
					ph: text(400, 390, 'baking soda water: pH about 8; sodium carbonate: more alkaline', {
						size: 17,
						bold: false
					})
				}
			}
		},
		{
			short: 'Water in crystals',
			chapter: 'insight',
			title: 'Some crystals have water locked inside',
			body: [
				'Heat the blue copper sulfate crystals from last lesson in a dry test tube. They turn into a <b>white powder</b>, and drops of water appear at the cool top of the tube. Add a few drops of water back and the powder turns blue again and gets hot.',
				'The water was part of the crystal: five water molecules for each $\\ce{CuSO4}$, written $\\ce{CuSO4.5H2O}$. This is called <b>water of crystallisation</b>. Washing soda crystals hold ten: $\\ce{Na2CO3.10H2O}$.'
			],
			callout: {
				kind: 'warn',
				text: '“Water of crystallisation” doesn’t mean the crystals are wet. They feel completely dry: each water molecule is locked into the crystal pattern, and the dot in the formula counts them.'
			},
			changes: [
				'− equation, table and panel',
				'+ blue crystals and white powder',
				'+ heat and add water arrows',
				'+ three formulas with water'
			],
			metrics: {
				salt: 'washing soda',
				formula: '$\\ce{Na2CO3.10H2O}$',
				use: 'cleaning, softening water'
			},
			scene: {
				entities: {
					blue: glass('tube', 130, 330, {
						w: 60,
						h: 180,
						solid: 0.45,
						solidColor: BLUE,
						label: '$\\ce{CuSO4.5H2O}$'
					}),
					blueL: text(130, 380, 'blue', { size: 16, bold: false }),
					white: glass('tube', 330, 330, {
						w: 60,
						h: 180,
						solid: 0.3,
						solidColor: POWDER,
						label: '$\\ce{CuSO4}$'
					}),
					whiteL: text(330, 380, 'white', { size: 16, bold: false }),
					d0: counter(318, 172, { r: 6, tone: 'teal' }),
					d1: counter(342, 186, { r: 6, tone: 'teal' }),
					d2: counter(324, 202, { r: 6, tone: 'teal' }),
					heat: segment(172, 185, 288, 185, {
						arrow: 'end',
						width: 3,
						tone: 'error',
						label: 'heat'
					}),
					back: segment(288, 255, 172, 255, {
						arrow: 'end',
						width: 3,
						tone: 'blue',
						label: 'add water'
					}),
					list: panel(
						430,
						90,
						340,
						[
							'copper sulfate: $\\ce{CuSO4.5H2O}$',
							'washing soda: $\\ce{Na2CO3.10H2O}$',
							'gypsum: $\\ce{CaSO4.2H2O}$'
						],
						{ title: 'Water of crystallisation', size: 18 }
					)
				}
			}
		},
		{
			short: 'Plaster of Paris',
			chapter: 'explore',
			title: 'Plaster of Paris sets by taking water back',
			body: [
				'Gypsum is a soft rock, calcium sulfate with two water molecules each: $\\ce{CaSO4.2H2O}$. Switch between the stages. Heat it to 373 K (100 °C) and it loses most of its water, becoming the fine powder <b>plaster of Paris</b>, $\\ce{CaSO4.1/2H2O}$: half a water for each $\\ce{CaSO4}$, or one for every two.',
				'Mix the powder with water and it takes the water back in. The crystals of gypsum grow and lock together into a <b>hard solid</b>. So plaster sets by gaining water, not by drying out.'
			],
			callout: {
				kind: 'tip',
				text: 'Keep plaster of Paris in an airtight tin. Damp air slowly gives it water, and it sets into a useless lump.'
			},
			changes: [
				'− tubes and panel',
				'+ model: two CaSO₄ and their water',
				'+ switch: gypsum, heated, mixed with water'
			],
			metrics: plaster('gypsum').metrics,
			interact: {
				kind: 'toggle',
				key: 'stage',
				label: 'Stage',
				value: 'gypsum',
				options: [
					{ value: 'gypsum', label: 'Gypsum' },
					{ value: 'heated', label: 'Heated to 373 K' },
					{ value: 'set', label: 'Mixed with water' }
				]
			},
			scene: plaster('gypsum').scene,
			live: (v) => plaster(asStage(v.stage))
		},
		{
			short: 'Salts at home',
			chapter: 'insight',
			title: 'Everyday salts and their jobs',
			body: [
				'Common salt is the starting point for many others: passing electricity through salt water makes sodium hydroxide and chlorine, and chlorine makes bleaching powder. Salt is also the raw material for baking soda and washing soda. Bleaching powder kills germs in drinking water.',
				'Hard water holds calcium ions, $\\ce{Ca^2+}$, which stop soap from lathering. Washing soda’s carbonate ions join them to make solid calcium carbonate, so the calcium can’t spoil the soap any more. The water is <b>softened</b>.'
			],
			callout: {
				kind: 'concept',
				text: 'Washing soda and bleaching powder are irritants. Wear gloves when using them, and keep them away from children.'
			},
			changes: [
				'− model and toggle',
				'+ table of everyday salts',
				'+ how washing soda softens water'
			],
			metrics: {
				salt: 'washing soda',
				formula: '$\\ce{Na2CO3.10H2O}$',
				use: 'softening hard water'
			},
			scene: {
				entities: {
					uses: table(
						20,
						40,
						[
							['Salt', 'Formula', 'Used for'],
							['common salt', '$\\ce{NaCl}$', 'food, and making chlorine'],
							['baking soda', '$\\ce{NaHCO3}$', 'baking, antacids, fire extinguishers'],
							['washing soda', '$\\ce{Na2CO3.10H2O}$', 'cleaning, softening hard water, glass'],
							['plaster of Paris', '$\\ce{CaSO4.1/2H2O}$', 'casts for broken bones, statues'],
							['bleaching powder', '$\\ce{CaOCl2}$', 'killing germs in drinking water']
						],
						{ colW: [190, 210, 360], rowH: 50, size: 16 }
					),
					soft: text(400, 385, '$\\ce{Ca^2+ + CO3^2- -> CaCO3}$', { size: 22, w: 400 })
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Baking soda</b>, $\\ce{NaHCO3}$, gives off carbon dioxide when heated or mixed with an acid; that makes cakes and dhokla rise.</li><li>Heated alone it leaves bitter sodium carbonate; baking powder adds an acid to stop this.</li><li><b>Water of crystallisation</b> is water locked into a crystal: $\\ce{CuSO4.5H2O}$, $\\ce{Na2CO3.10H2O}$.</li><li><b>Washing soda</b> softens hard water by turning calcium ions into calcium carbonate.</li><li>Heating gypsum to 373 K makes <b>plaster of Paris</b>, $\\ce{CaSO4.1/2H2O}$; with water it sets back into hard gypsum.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: titration, the careful way to find exactly how much alkali an acid needs.'
			},
			changes: ['− table', '+ the three jars, with formulas and jobs'],
			metrics: { salt: 'all three', formula: 'see the jars', use: 'rise, clean, set' },
			scene: { entities: jars(true) }
		}
	],
	quiz: [
		{
			kind: 'number',
			question: 'How many oxygen atoms are in one $\\ce{Na2CO3.10H2O}$, washing soda?',
			answer: 13,
			unit: 'atoms',
			explain:
				'3 oxygen atoms in $\\ce{Na2CO3}$ plus 1 in each of the 10 water molecules: $3 + 10 = 13$.'
		},
		{
			kind: 'choice',
			question: 'Why does plaster of Paris set hard?',
			choices: [
				{ text: 'It dries out in the air' },
				{ text: 'It takes water back in and grows into gypsum crystals', correct: true },
				{ text: 'It reacts with carbon dioxide in the air' },
				{ text: 'It melts and then freezes' }
			],
			explain:
				'Plaster of Paris is gypsum that lost most of its water. Mixed with water, it takes the water back and the crystals lock together.'
		}
	]
};

export default lesson;
